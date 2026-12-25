var lh="180";var ch=0,Rl=1,dh=2;var Pl=1,hh=2,Bn=3,Ss=0,Sn=1,un=2,yi=0,dr=1,Il=2,Ll=3,Dl=4,uh=5,Ms=100,ph=101,fh=102,mh=103,gh=104,yh=200,_h=201,vh=202,xh=203,bh=204,Sh=205,Mh=206,wh=207,Eh=208,Th=209,Ah=210,Ch=211,Rh=212,Ph=213,Ih=214,Ua=0,Fa=1,ka=2,hr=3,Oa=4,Ba=5,za=6,Ha=7,Lh=0,Dh=1,Nh=2,Qn=0,Uh=1,Fh=2,kh=3,Ga=4,Oh=5,Bh=6,zh=7;var ws=301,Bi=302,Es=303,Wa=304,ur=306,Hh=1000,Gh=1001,Wh=1002,Ts=1003,Vh=1004;var pr=1005;var zi=1006,Va=1007;var As=1008;var _i=1009,$h=1010,Xh=1011,fr=1012,Nl=1013,Cs=1014,vi=1015,mr=1016,Ul=1017,Fl=1018,Rs=1020,qh=35902,Yh=35899,Zh=1021,Jh=1022,zn=1023,$a=1026,gr=1027,Kh=1028,kl=1029,jh=1030,Ol=1031;var Bl=1033,Xa=33776,qa=33777,Ya=33778,Za=33779,zl=35840,Hl=35841,Gl=35842,Wl=35843,Vl=36196,$l=37492,Xl=37496,ql=37808,Yl=37809,Zl=37810,Jl=37811,Kl=37812,jl=37813,Ql=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,ac=37821,oc=36492,lc=36494,cc=36495,dc=36283,hc=36284,uc=36285,pc=36286;var Qh=3201;var eu=0,tu=1,Hi="",xi="srgb",yr="srgb-linear",fc="linear",Et="srgb";var nu=512,iu=513,su=514,mc=515,ru=516,au=517,ou=518,lu=519;var gc="300 es",yc=2000;class bi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nl=Math.PI/180,Na=180/Math.PI;function _r(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[e&255]+Kt[e>>8&255]+Kt[e>>16&255]+Kt[e>>24&255]+"-"+Kt[t&255]+Kt[t>>8&255]+"-"+Kt[t>>16&15|64]+Kt[t>>24&255]+"-"+Kt[n&63|128]+Kt[n>>8&255]+"-"+Kt[n>>16&255]+Kt[n>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function ct(e,t,n){return Math.max(t,Math.min(n,e))}function hf(e,t){return(e%t+t)%t}function il(e,t,n){return(1-n)*e+n*t}function ir(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function dn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}class at{constructor(e=0,t=0){at.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Si{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],g=s[r+2],b=s[r+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=g,e[t+3]=b;return}if(h!==b||o!==d||l!==u||c!==g){let v=1-a,p=o*d+l*u+c*g+h*b,f=p>=0?1:-1,P=1-p*p;if(P>Number.EPSILON){let T=Math.sqrt(P),N=Math.atan2(T,p*f);v=Math.sin(v*N)/T,a=Math.sin(a*N)/T}let S=a*f;if(o=o*v+d*S,l=l*v+u*S,c=c*v+g*S,h=h*v+b*S,v===1-a){let T=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=T,l*=T,c*=T,h*=T}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],g=s[r+3];return e[t]=a*g+c*h+o*u-l*d,e[t+1]=o*g+c*d+l*h-a*u,e[t+2]=l*g+c*u+a*d-o*h,e[t+3]=c*g-a*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),g=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h-d*u*g;break;case"YXZ":this._x=d*c*h+l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h+d*u*g;break;case"ZXY":this._x=d*c*h-l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h-d*u*g;break;case"ZYX":this._x=d*c*h-l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h+d*u*g;break;case"YZX":this._x=d*c*h+l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h-d*u*g;break;case"XZY":this._x=d*c*h-l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,a),h=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var sl=new k,Od=new Si;class Qe{constructor(e,t,n,i,s,r,a,o,l){if(Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],g=n[8],b=i[0],v=i[3],p=i[6],f=i[1],P=i[4],S=i[7],T=i[2],N=i[5],C=i[8];return s[0]=r*b+a*f+o*T,s[3]=r*v+a*P+o*N,s[6]=r*p+a*S+o*C,s[1]=l*b+c*f+h*T,s[4]=l*v+c*P+h*N,s[7]=l*p+c*S+h*C,s[2]=d*b+u*f+g*T,s[5]=d*v+u*P+g*N,s[8]=d*p+u*S+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,g=t*h+n*d+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(i*l-c*n)*b,e[2]=(a*n-i*r)*b,e[3]=d*b,e[4]=(c*t-i*o)*b,e[5]=(i*s-a*t)*b,e[6]=u*b,e[7]=(n*o-l*t)*b,e[8]=(r*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rl.makeScale(e,t)),this}rotate(e){return this.premultiply(rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(rl.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var rl=new Qe;function _c(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function cr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function cu(){let e=cr("canvas");return e.style.display="block",e}var Bd={};function bs(e){if(e in Bd)return;Bd[e]=!0,console.warn(e)}function du(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var zd=new Qe().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Hd=new Qe().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function uf(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:zd,fromXYZ:Hd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:zd,fromXYZ:Hd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ft=uf();function jn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function xs(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var ls;class vc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(ls===void 0)ls=cr("canvas");ls.width=e.width,ls.height=e.height;let i=ls.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=jn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(jn(t[n]/255)*255);else t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var pf=0;class vr{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(al(i[r].image));else s.push(al(i[r]))}else s=al(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function al(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return vc.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var ff=0,ol=new k;class en extends bi{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=en.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=_r(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=300;en.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,n=0,i=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],g=o[9],b=o[2],v=o[6],p=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-b)<0.01&&Math.abs(g-v)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+b)<0.1&&Math.abs(g+v)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,S=(u+1)/2,T=(p+1)/2,N=(c+d)/4,C=(h+b)/4,D=(g+v)/4;if(P>S&&P>T)if(P<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(P),i=N/n,s=C/n;else if(S>T)if(S<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(S),n=N/i,s=D/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=C/s,i=D/s;return this.set(n,i,s,t),this}let f=Math.sqrt((v-g)*(v-g)+(h-b)*(h-b)+(d-c)*(d-c));if(Math.abs(f)<0.001)f=1;return this.x=(v-g)/f,this.y=(h-b)/f,this.z=(d-c)/f,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xc extends bi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new en(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends xc{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Ja extends en{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bc extends en{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Ln);else Ln.fromBufferAttribute(s,r);Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();fa.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();fa.copy(n.boundingBox)}fa.applyMatrix4(e.matrixWorld),this.union(fa)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sr),ma.subVectors(this.max,sr),cs.subVectors(e.a,sr),ds.subVectors(e.b,sr),hs.subVectors(e.c,sr),hi.subVectors(ds,cs),ui.subVectors(hs,ds),Ui.subVectors(cs,hs);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ui.z,Ui.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ui.z,0,-Ui.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ui.y,Ui.x,0];if(!ll(t,cs,ds,hs,ma))return!1;if(t=[1,0,0,0,1,0,0,0,1],!ll(t,cs,ds,hs,ma))return!1;return ga.crossVectors(hi,ui),t=[ga.x,ga.y,ga.z],ll(t,cs,ds,hs,ma)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Ln).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Xn=[new k,new k,new k,new k,new k,new k,new k,new k],Ln=new k,fa=new Gi,cs=new k,ds=new k,hs=new k,hi=new k,ui=new k,Ui=new k,sr=new k,ma=new k,ga=new k,Fi=new k;function ll(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Fi.fromArray(e,r);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=t.dot(Fi),c=n.dot(Fi),h=i.dot(Fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mf=new Gi,rr=new k,cl=new k;class Ps{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else mf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(rr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(cl)),this.expandByPoint(rr.copy(e.center).sub(cl));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var qn=new k,dl=new k,ya=new k,pi=new k,hl=new k,_a=new k,ul=new k;class xr{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){dl.copy(e).add(t).multiplyScalar(0.5),ya.copy(t).sub(e).normalize(),pi.copy(this.origin).sub(dl);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(ya),a=pi.dot(this.direction),o=-pi.dot(ya),l=pi.lengthSq(),c=Math.abs(1-r*r),h,d,u,g;if(c>0)if(h=r*o-a,d=r*a-o,g=s*c,h>=0)if(d>=-g)if(d<=g){let b=1/c;h*=b,d*=b,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-g)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=g)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(dl).addScaledVector(ya,d);return u}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),i=qn.dot(qn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,i,s){hl.subVectors(t,e),_a.subVectors(n,e),ul.crossVectors(hl,_a);let r=this.direction.dot(ul),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;pi.subVectors(this.origin,e);let o=a*this.direction.dot(_a.crossVectors(pi,_a));if(o<0)return null;let l=a*this.direction.dot(hl.cross(pi));if(l<0)return null;if(o+l>r)return null;let c=-a*pi.dot(ul);if(c<0)return null;return this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(e,t,n,i,s,r,a,o,l,c,h,d,u,g,b,v){if(Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,d,u,g,b,v)}set(e,t,n,i,s,r,a,o,l,c,h,d,u,g,b,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=h,p[14]=d,p[3]=u,p[7]=g,p[11]=b,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/us.setFromMatrixColumn(e,0).length(),s=1/us.setFromMatrixColumn(e,1).length(),r=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,g=a*c,b=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+g*l,t[5]=d-b*l,t[9]=-a*o,t[2]=b-d*l,t[6]=g+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,g=l*c,b=l*h;t[0]=d+b*a,t[4]=g*a-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=u*a-g,t[6]=b+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,g=l*c,b=l*h;t[0]=d-b*a,t[4]=-r*h,t[8]=g+u*a,t[1]=u+g*a,t[5]=r*c,t[9]=b-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,u=r*h,g=a*c,b=a*h;t[0]=o*c,t[4]=g*l-u,t[8]=d*l+b,t[1]=o*h,t[5]=b*l+d,t[9]=u*l-g,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,g=a*o,b=a*l;t[0]=o*c,t[4]=b-d*h,t[8]=g*h+u,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*h+g,t[10]=d-b*h}else if(e.order==="XZY"){let d=r*o,u=r*l,g=a*o,b=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+b,t[5]=r*c,t[9]=u*h-g,t[2]=g*h-u,t[6]=a*c,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gf,e,yf)}lookAt(e,t,n){let i=this.elements;if(xn.subVectors(e,t),xn.lengthSq()===0)xn.z=1;if(xn.normalize(),fi.crossVectors(n,xn),fi.lengthSq()===0){if(Math.abs(n.z)===1)xn.x+=0.0001;else xn.z+=0.0001;xn.normalize(),fi.crossVectors(n,xn)}return fi.normalize(),va.crossVectors(xn,fi),i[0]=fi.x,i[4]=va.x,i[8]=xn.x,i[1]=fi.y,i[5]=va.y,i[9]=xn.y,i[2]=fi.z,i[6]=va.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],g=n[2],b=n[6],v=n[10],p=n[14],f=n[3],P=n[7],S=n[11],T=n[15],N=i[0],C=i[4],D=i[8],G=i[12],w=i[1],M=i[5],R=i[9],W=i[13],H=i[2],V=i[6],te=i[10],Z=i[14],oe=i[3],X=i[7],ge=i[11],Se=i[15];return s[0]=r*N+a*w+o*H+l*oe,s[4]=r*C+a*M+o*V+l*X,s[8]=r*D+a*R+o*te+l*ge,s[12]=r*G+a*W+o*Z+l*Se,s[1]=c*N+h*w+d*H+u*oe,s[5]=c*C+h*M+d*V+u*X,s[9]=c*D+h*R+d*te+u*ge,s[13]=c*G+h*W+d*Z+u*Se,s[2]=g*N+b*w+v*H+p*oe,s[6]=g*C+b*M+v*V+p*X,s[10]=g*D+b*R+v*te+p*ge,s[14]=g*G+b*W+v*Z+p*Se,s[3]=f*N+P*w+S*H+T*oe,s[7]=f*C+P*M+S*V+T*X,s[11]=f*D+P*R+S*te+T*ge,s[15]=f*G+P*W+S*Z+T*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],g=e[3],b=e[7],v=e[11],p=e[15];return g*(+s*o*h-i*l*h-s*a*d+n*l*d+i*a*u-n*o*u)+b*(+t*o*u-t*l*d+s*r*d-i*r*u+i*l*c-s*o*c)+v*(+t*l*h-t*a*u-s*r*h+n*r*u+s*a*c-n*l*c)+p*(-i*a*c-t*o*h+t*a*d+i*r*h-n*r*d+n*o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],g=e[12],b=e[13],v=e[14],p=e[15],f=h*v*l-b*d*l+b*o*u-a*v*u-h*o*p+a*d*p,P=g*d*l-c*v*l-g*o*u+r*v*u+c*o*p-r*d*p,S=c*b*l-g*h*l+g*a*u-r*b*u-c*a*p+r*h*p,T=g*h*o-c*b*o-g*a*d+r*b*d+c*a*v-r*h*v,N=t*f+n*P+i*S+s*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/N;return e[0]=f*C,e[1]=(b*d*s-h*v*s-b*i*u+n*v*u+h*i*p-n*d*p)*C,e[2]=(a*v*s-b*o*s+b*i*l-n*v*l-a*i*p+n*o*p)*C,e[3]=(h*o*s-a*d*s-h*i*l+n*d*l+a*i*u-n*o*u)*C,e[4]=P*C,e[5]=(c*v*s-g*d*s+g*i*u-t*v*u-c*i*p+t*d*p)*C,e[6]=(g*o*s-r*v*s-g*i*l+t*v*l+r*i*p-t*o*p)*C,e[7]=(r*d*s-c*o*s+c*i*l-t*d*l-r*i*u+t*o*u)*C,e[8]=S*C,e[9]=(g*h*s-c*b*s-g*n*u+t*b*u+c*n*p-t*h*p)*C,e[10]=(r*b*s-g*a*s+g*n*l-t*b*l-r*n*p+t*a*p)*C,e[11]=(c*a*s-r*h*s-c*n*l+t*h*l+r*n*u-t*a*u)*C,e[12]=T*C,e[13]=(c*b*i-g*h*i+g*n*d-t*b*d-c*n*v+t*h*v)*C,e[14]=(g*a*i-r*b*i-g*n*o+t*b*o+r*n*v-t*a*v)*C,e[15]=(r*h*i-c*a*i+c*n*o-t*h*o-r*n*d+t*a*d)*C,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,g=s*h,b=r*c,v=r*h,p=a*h,f=o*l,P=o*c,S=o*h,{x:T,y:N,z:C}=n;return i[0]=(1-(b+p))*T,i[1]=(u+S)*T,i[2]=(g-P)*T,i[3]=0,i[4]=(u-S)*N,i[5]=(1-(d+p))*N,i[6]=(v+f)*N,i[7]=0,i[8]=(g+P)*C,i[9]=(v-f)*C,i[10]=(1-(d+b))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=us.set(i[0],i[1],i[2]).length(),r=us.set(i[4],i[5],i[6]).length(),a=us.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],Dn.copy(this);let l=1/s,c=1/r,h=1/a;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=c,Dn.elements[5]*=c,Dn.elements[6]*=c,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,t.setFromRotationMatrix(Dn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),g,b;if(o)g=s/(r-s),b=r*s/(r-s);else if(a===2000)g=-(r+s)/(r-s),b=-2*r*s/(r-s);else if(a===2001)g=-r/(r-s),b=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),g,b;if(o)g=1/(r-s),b=r/(r-s);else if(a===2000)g=-2/(r-s),b=-(r+s)/(r-s);else if(a===2001)g=-1/(r-s),b=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var us=new k,Dn=new Tt,gf=new k(0,0,0),yf=new k(1,1,1),fi=new k,va=new k,xn=new k,Gd=new Tt,Wd=new Si;class Un{constructor(e=0,t=0,n=0,i=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ct(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ct(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-ct(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class br{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var _f=0,Vd=new k,ps=new Si,Yn=new Tt,xa=new k,ar=new k,vf=new k,xf=new Si,$d=new k(1,0,0),Xd=new k(0,1,0),qd=new k(0,0,1),Yd={type:"added"},bf={type:"removed"},fs={type:"childadded",child:null},pl={type:"childremoved",child:null};class $t extends bi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();let e=new k,t=new Un,n=new Si,i=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Qe}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis($d,e)}rotateY(e){return this.rotateOnAxis(Xd,e)}rotateZ(e){return this.rotateOnAxis(qd,e)}translateOnAxis(e,t){return Vd.copy(e).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($d,e)}translateY(e){return this.translateOnAxis(Xd,e)}translateZ(e){return this.translateOnAxis(qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)xa.copy(e);else xa.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Yn.lookAt(ar,xa,this.up);else Yn.lookAt(xa,ar,this.up);if(this.quaternion.setFromRotationMatrix(Yn),i)Yn.extractRotation(i.matrixWorld),ps.setFromRotationMatrix(Yn),this.quaternion.premultiply(ps.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yd),fs.child=e,this.dispatchEvent(fs),fs.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(bf),pl.child=e,this.dispatchEvent(pl),pl.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yd),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,xf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),g=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(g.length>0)n.nodes=g}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}$t.DEFAULT_UP=new k(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new k,Zn=new k,fl=new k,Jn=new k,ms=new k,gs=new k,Zd=new k,ml=new k,gl=new k,yl=new k,_l=new xt,vl=new xt,xl=new xt;class En{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Nn.subVectors(e,t),i.cross(Nn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Nn.subVectors(i,t),Zn.subVectors(n,t),fl.subVectors(e,t);let r=Nn.dot(Nn),a=Nn.dot(Zn),o=Nn.dot(fl),l=Zn.dot(Zn),c=Zn.dot(fl),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,g=(r*c-a*o)*d;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Jn)===null)return!1;return Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Jn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Jn.x),o.addScaledVector(r,Jn.y),o.addScaledVector(a,Jn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return _l.setScalar(0),vl.setScalar(0),xl.setScalar(0),_l.fromBufferAttribute(e,t),vl.fromBufferAttribute(e,n),xl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(_l,s.x),r.addScaledVector(vl,s.y),r.addScaledVector(xl,s.z),r}static isFrontFacing(e,t,n,i){return Nn.subVectors(n,t),Zn.subVectors(e,t),Nn.cross(Zn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Nn.cross(Zn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return En.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;ms.subVectors(i,n),gs.subVectors(s,n),ml.subVectors(e,n);let o=ms.dot(ml),l=gs.dot(ml);if(o<=0&&l<=0)return t.copy(n);gl.subVectors(e,i);let c=ms.dot(gl),h=gs.dot(gl);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0)return r=o/(o-c),t.copy(n).addScaledVector(ms,r);yl.subVectors(e,s);let u=ms.dot(yl),g=gs.dot(yl);if(g>=0&&u<=g)return t.copy(s);let b=u*l-o*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(gs,a);let v=c*g-u*h;if(v<=0&&h-c>=0&&u-g>=0)return Zd.subVectors(s,i),a=(h-c)/(h-c+(u-g)),t.copy(i).addScaledVector(Zd,a);let p=1/(v+b+d);return r=b*p,a=d*p,t.copy(n).addScaledVector(ms,r).addScaledVector(gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},ba={h:0,s:0,l:0};function bl(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class rt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=hf(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=bl(r,s,e+0.3333333333333333),this.g=bl(r,s,e),this.b=bl(r,s,e-0.3333333333333333)}return ft.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=hu[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ft.workingToColorSpace(jt.copy(this),e),Math.round(ct(jt.r*255,0,255))*65536+Math.round(ct(jt.g*255,0,255))*256+Math.round(ct(jt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(jt.copy(this),t);let{r:n,g:i,b:s}=jt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e="srgb"){ft.workingToColorSpace(jt.copy(this),e);let{r:t,g:n,b:i}=jt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(ba);let n=il(mi.h,ba.h,t),i=il(mi.s,ba.s,t),s=il(mi.l,ba.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var jt=new rt;rt.NAMES=hu;var Sf=0;class Mi extends bi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Lt extends Mi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var kt=new k,Sa=new at,Mf=0;class hn{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=ir(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=dn(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=ir(t,this.array);return t}setX(e,t){if(this.normalized)t=dn(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=ir(t,this.array);return t}setY(e,t){if(this.normalized)t=dn(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=ir(t,this.array);return t}setZ(e,t){if(this.normalized)t=dn(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=ir(t,this.array);return t}setW(e,t){if(this.normalized)t=dn(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=dn(t,this.array),n=dn(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=dn(t,this.array),n=dn(n,this.array),i=dn(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=dn(t,this.array),n=dn(n,this.array),i=dn(i,this.array),s=dn(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class Ka extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ja extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ut extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}}var wf=0,wn=new Tt,Sl=new $t,ys=new k,bn=new Gi,or=new Gi,Vt=new k;class an extends bi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((_c(e))?ja:Ka)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Sl.lookAt(e),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Gi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(bn.setFromBufferAttribute(s),this.morphTargetsRelative)Vt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Vt);else this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ps;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(or.setFromBufferAttribute(a),this.morphTargetsRelative)Vt.addVectors(bn.min,or.min),bn.expandByPoint(Vt),Vt.addVectors(bn.max,or.max),bn.expandByPoint(Vt);else bn.expandByPoint(or.min),bn.expandByPoint(or.max)}bn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Vt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Vt));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Vt.fromBufferAttribute(a,l),o)ys.fromBufferAttribute(e,l),Vt.add(ys);i=Math.max(i,n.distanceToSquared(Vt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let D=0;D<n.count;D++)a[D]=new k,o[D]=new k;let l=new k,c=new k,h=new k,d=new at,u=new at,g=new at,b=new k,v=new k;function p(D,G,w){l.fromBufferAttribute(n,D),c.fromBufferAttribute(n,G),h.fromBufferAttribute(n,w),d.fromBufferAttribute(s,D),u.fromBufferAttribute(s,G),g.fromBufferAttribute(s,w),c.sub(l),h.sub(l),u.sub(d),g.sub(d);let M=1/(u.x*g.y-g.x*u.y);if(!isFinite(M))return;b.copy(c).multiplyScalar(g.y).addScaledVector(h,-u.y).multiplyScalar(M),v.copy(h).multiplyScalar(u.x).addScaledVector(c,-g.x).multiplyScalar(M),a[D].add(b),a[G].add(b),a[w].add(b),o[D].add(v),o[G].add(v),o[w].add(v)}let f=this.groups;if(f.length===0)f=[{start:0,count:e.count}];for(let D=0,G=f.length;D<G;++D){let w=f[D],{start:M,count:R}=w;for(let W=M,H=M+R;W<H;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let P=new k,S=new k,T=new k,N=new k;function C(D){T.fromBufferAttribute(i,D),N.copy(T);let G=a[D];P.copy(G),P.sub(T.multiplyScalar(T.dot(G))).normalize(),S.crossVectors(N,G);let M=S.dot(o[D])<0?-1:1;r.setXYZW(D,P.x,P.y,P.z,M)}for(let D=0,G=f.length;D<G;++D){let w=f[D],{start:M,count:R}=w;for(let W=M,H=M+R;W<H;W+=3)C(e.getX(W+0)),C(e.getX(W+1)),C(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new k,s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),b=e.getX(d+1),v=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,v),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,g),o.fromBufferAttribute(n,b),l.fromBufferAttribute(n,v),a.add(c),o.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,g=0;for(let b=0,v=o.length;b<v;b++){if(a.isInterleavedBufferAttribute)u=o[b]*a.data.stride+a.offset;else u=o[b]*c;for(let p=0;p<c;p++)d[g++]=l[u++]}return new hn(d,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new an,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Jd=new Tt,ki=new xr,Ma=new Ps,Kd=new k,wa=new k,Ea=new k,Ta=new k,Ml=new k,Aa=new k,jd=new k,Ca=new k;class ze extends $t{constructor(e=new an,t=new Lt){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Aa.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=a[o],h=s[o];if(c===0)continue;if(Ml.fromBufferAttribute(h,e),r)Aa.addScaledVector(Ml,c);else Aa.addScaledVector(Ml.sub(t),c)}t.add(Aa)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),ki.copy(e.ray).recast(e.near),Ma.containsPoint(ki.origin)===!1){if(ki.intersectSphere(Ma,Kd)===null)return;if(ki.origin.distanceToSquared(Kd)>(e.far-e.near)**2)return}if(Jd.copy(s).invert(),ki.copy(e.ray).applyMatrix4(Jd),n.boundingBox!==null){if(ki.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ki)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let g=0,b=d.length;g<b;g++){let v=d[g],p=r[v.materialIndex],f=Math.max(v.start,u.start),P=Math.min(a.count,Math.min(v.start+v.count,u.start+u.count));for(let S=f,T=P;S<T;S+=3){let N=a.getX(S),C=a.getX(S+1),D=a.getX(S+2);if(i=Ra(this,p,e,n,l,c,h,N,C,D),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),b=Math.min(a.count,u.start+u.count);for(let v=g,p=b;v<p;v+=3){let f=a.getX(v),P=a.getX(v+1),S=a.getX(v+2);if(i=Ra(this,r,e,n,l,c,h,f,P,S),i)i.faceIndex=Math.floor(v/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,b=d.length;g<b;g++){let v=d[g],p=r[v.materialIndex],f=Math.max(v.start,u.start),P=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let S=f,T=P;S<T;S+=3){let N=S,C=S+1,D=S+2;if(i=Ra(this,p,e,n,l,c,h,N,C,D),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),b=Math.min(o.count,u.start+u.count);for(let v=g,p=b;v<p;v+=3){let f=v,P=v+1,S=v+2;if(i=Ra(this,r,e,n,l,c,h,f,P,S),i)i.faceIndex=Math.floor(v/3),t.push(i)}}}}function Ef(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Ca.copy(o),Ca.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ca);if(c<n.near||c>n.far)return null;return{distance:c,point:Ca.clone(),object:e}}function Ra(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,wa),e.getVertexPosition(l,Ea),e.getVertexPosition(c,Ta);let h=Ef(e,t,n,i,wa,Ea,Ta,jd);if(h){let d=new k;if(En.getBarycoord(jd,wa,Ea,Ta,d),s)h.uv=En.getInterpolatedAttribute(s,o,l,c,d,new at);if(r)h.uv1=En.getInterpolatedAttribute(r,o,l,c,d,new at);if(a){if(h.normal=En.getInterpolatedAttribute(a,o,l,c,d,new k),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new k,materialIndex:0};En.getNormal(wa,Ea,Ta,u.normal),h.face=u,h.barycoord=d}return h}class ti extends an{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2));function g(b,v,p,f,P,S,T,N,C,D,G){let w=S/C,M=T/D,R=S/2,W=T/2,H=N/2,V=C+1,te=D+1,Z=0,oe=0,X=new k;for(let ge=0;ge<te;ge++){let Se=ge*M-W;for(let Ve=0;Ve<V;Ve++){let st=Ve*w-R;X[b]=st*f,X[v]=Se*P,X[p]=H,l.push(X.x,X.y,X.z),X[b]=0,X[v]=0,X[p]=N>0?1:-1,c.push(X.x,X.y,X.z),h.push(Ve/C),h.push(1-ge/D),Z+=1}}for(let ge=0;ge<D;ge++)for(let Se=0;Se<C;Se++){let Ve=d+Se+V*ge,st=d+Se+V*(ge+1),Rt=d+(Se+1)+V*(ge+1),ot=d+(Se+1)+V*ge;o.push(Ve,st,ot),o.push(st,Rt,ot),oe+=6}a.addGroup(u,oe,G),u+=oe,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Wi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function tn(e){let t={};for(let n=0;n<e.length;n++){let i=Wi(e[n]);for(let s in i)t[s]=i[s]}return t}function Tf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Sc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ft.workingColorSpace}var uu={clone:Wi,merge:tn},Af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends Mi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Af,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=Tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class Qa extends $t{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var gi=new k,Qd=new at,eh=new at;class Qt extends Qa{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nl*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(nl*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,Qd,eh),t.subVectors(eh,Qd)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nl*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var _s=-90,vs=1;class Mc extends $t{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qt(_s,vs,e,t);i.layers=this.layers,this.add(i);let s=new Qt(_s,vs,e,t);s.layers=this.layers,this.add(s);let r=new Qt(_s,vs,e,t);r.layers=this.layers,this.add(r);let a=new Qt(_s,vs,e,t);a.layers=this.layers,this.add(a);let o=new Qt(_s,vs,e,t);o.layers=this.layers,this.add(o);let l=new Qt(_s,vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class eo extends en{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wc extends ei{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new eo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ti(5,5,5),s=new Hn({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new ze(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Mc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Ot extends $t{constructor(){super();this.isGroup=!0,this.type="Group"}}var Rf={type:"move"};class Sr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let b of e.hand.values()){let v=t.getJointPose(b,n),p=this._getHandJoint(l,b);if(v!==null)p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius;p.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,g=0.005;if(l.inputState.pinching&&d>u+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Rf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Mr{constructor(e,t=1,n=1000){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new Mr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class to extends $t{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}var wl=new k,Pf=new k,If=new Qe;class Kn{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=wl.subVectors(n,t).cross(Pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wl),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||If.getNormalMatrix(e),i=this.coplanarPoint(wl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Oi=new Ps,Lf=new at(0.5,0.5),Pa=new k;class wr{constructor(e=new Kn,t=new Kn,n=new Kn,i=new Kn,s=new Kn,r=new Kn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],g=s[8],b=s[9],v=s[10],p=s[11],f=s[12],P=s[13],S=s[14],T=s[15];if(i[0].setComponents(l-r,u-c,p-g,T-f).normalize(),i[1].setComponents(l+r,u+c,p+g,T+f).normalize(),i[2].setComponents(l+a,u+h,p+b,T+P).normalize(),i[3].setComponents(l-a,u-h,p-b,T-P).normalize(),n)i[4].setComponents(o,d,v,S).normalize(),i[5].setComponents(l-o,u-d,p-v,T-S).normalize();else if(i[4].setComponents(l-o,u-d,p-v,T-S).normalize(),t===2000)i[5].setComponents(l+o,u+d,p+v,T+S).normalize();else if(t===2001)i[5].setComponents(o,d,v,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);let t=Lf.distanceTo(e.center);return Oi.radius=0.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Pa.x=i.normal.x>0?e.max.x:e.min.x,Pa.y=i.normal.y>0?e.max.y:e.min.y,Pa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Er extends Mi{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var th=new Tt,Al=new xr,Ia=new Ps,La=new k;class no extends $t{constructor(e=new an,t=new Er){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ia.copy(n.boundingSphere),Ia.applyMatrix4(i),Ia.radius+=s,e.ray.intersectsSphere(Ia)===!1)return;th.copy(i).invert(),Al.copy(e.ray).applyMatrix4(th);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let g=d,b=u;g<b;g++){let v=l.getX(g);La.fromBufferAttribute(h,v),nh(La,v,o,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let g=d,b=u;g<b;g++)La.fromBufferAttribute(h,g),nh(La,g,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function nh(e,t,n,i,s,r,a){let o=Al.distanceSqToPoint(e);if(o<n){let l=new k;Al.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class wi extends en{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class io extends en{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class so extends en{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Is extends an{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new k,c=new at;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(a,3)),this.setAttribute("uv",new Ut(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class qt extends an{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],g=0,b=[],v=n/2,p=0;if(f(),r===!1){if(e>0)P(!0);if(t>0)P(!1)}this.setIndex(c),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(u,2));function f(){let S=new k,T=new k,N=0,C=(t-e)/n;for(let D=0;D<=s;D++){let G=[],w=D/s,M=w*(t-e)+e;for(let R=0;R<=i;R++){let W=R/i,H=W*o+a,V=Math.sin(H),te=Math.cos(H);T.x=M*V,T.y=-w*n+v,T.z=M*te,h.push(T.x,T.y,T.z),S.set(V,C,te).normalize(),d.push(S.x,S.y,S.z),u.push(W,1-w),G.push(g++)}b.push(G)}for(let D=0;D<i;D++)for(let G=0;G<s;G++){let w=b[G][D],M=b[G+1][D],R=b[G+1][D+1],W=b[G][D+1];if(e>0||G!==0)c.push(w,M,W),N+=3;if(t>0||G!==s-1)c.push(M,R,W),N+=3}l.addGroup(p,N,0),p+=N}function P(S){let T=g,N=new at,C=new k,D=0,G=S===!0?e:t,w=S===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,v*w,0),d.push(0,w,0),u.push(0.5,0.5),g++;let M=g;for(let R=0;R<=i;R++){let H=R/i*o+a,V=Math.cos(H),te=Math.sin(H);C.x=G*te,C.y=v*w,C.z=G*V,h.push(C.x,C.y,C.z),d.push(0,w,0),N.x=V*0.5+0.5,N.y=te*0.5*w+0.5,u.push(N.x,N.y),g++}for(let R=0;R<i;R++){let W=T+R,H=M+R;if(S===!0)c.push(H,H+1,W);else c.push(H+1,H,W);D+=3}l.addGroup(p,D,S===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vi extends qt{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Vi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class on extends an{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,d=t/o,u=[],g=[],b=[],v=[];for(let p=0;p<c;p++){let f=p*d-r;for(let P=0;P<l;P++){let S=P*h-s;g.push(S,-f,0),b.push(0,0,1),v.push(P/a),v.push(1-p/o)}}for(let p=0;p<o;p++)for(let f=0;f<a;f++){let P=f+l*p,S=f+l*(p+1),T=f+1+l*(p+1),N=f+1+l*p;u.push(P,S,N),u.push(S,T,N)}this.setIndex(u),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(b,3)),this.setAttribute("uv",new Ut(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ei extends an{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new k,d=new k,u=[],g=[],b=[],v=[];for(let p=0;p<=n;p++){let f=[],P=p/n,S=0;if(p===0&&r===0)S=0.5/t;else if(p===n&&o===Math.PI)S=-0.5/t;for(let T=0;T<=t;T++){let N=T/t;h.x=-e*Math.cos(i+N*s)*Math.sin(r+P*a),h.y=e*Math.cos(r+P*a),h.z=e*Math.sin(i+N*s)*Math.sin(r+P*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),v.push(N+S,1-P),f.push(l++)}c.push(f)}for(let p=0;p<n;p++)for(let f=0;f<t;f++){let P=c[p][f+1],S=c[p][f],T=c[p+1][f],N=c[p+1][f+1];if(p!==0||r>0)u.push(P,S,N);if(p!==n-1||o<Math.PI)u.push(S,T,N)}this.setIndex(u),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(b,3)),this.setAttribute("uv",new Ut(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Tn extends an{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],a=[],o=[],l=[],c=new k,h=new k,d=new k;for(let u=0;u<=n;u++)for(let g=0;g<=i;g++){let b=g/i*s,v=u/n*Math.PI*2;h.x=(e+t*Math.cos(v))*Math.cos(b),h.y=(e+t*Math.cos(v))*Math.sin(b),h.z=t*Math.sin(v),a.push(h.x,h.y,h.z),c.x=e*Math.cos(b),c.y=e*Math.sin(b),d.subVectors(h,c).normalize(),o.push(d.x,d.y,d.z),l.push(g/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=i;g++){let b=(i+1)*u+g-1,v=(i+1)*(u-1)+g-1,p=(i+1)*(u-1)+g,f=(i+1)*u+g;r.push(b,v,f),r.push(v,p,f)}this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ni extends Mi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ec extends Mi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Tc extends Mi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Da(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Df(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class Ls{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Ac extends Ls{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),b=g*g,v=b*g,p=-d*v+2*d*b-d*g,f=(1+d)*v+(-1.5-2*d)*b+(-0.5+d)*g+1,P=(-1-u)*v+(1.5+u)*b+0.5*g,S=u*v-u*b;for(let T=0;T!==a;++T)s[T]=p*r[c+T]+f*r[l+T]+P*r[o+T]+S*r[h+T];return s}}class Cc extends Ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class Rc extends Ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class An{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Df(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[d+g]||b!==t[u+g]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=2301;class $i extends An{constructor(e,t,n){super(e,t,n)}}$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=2300;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;class Pc extends An{constructor(e,t,n,i){super(e,t,n,i)}}Pc.prototype.ValueTypeName="color";class Ic extends An{constructor(e,t,n,i){super(e,t,n,i)}}Ic.prototype.ValueTypeName="number";class Lc extends Ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Si.slerpFlat(s,0,r,l-a,r,l,o);return s}}class ro extends An{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}}ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;class Xi extends An{constructor(e,t,n){super(e,t,n)}}Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=2300;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;class Dc extends An{constructor(e,t,n,i){super(e,t,n,i)}}Dc.prototype.ValueTypeName="vector";class Nc{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],g=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var pu=new Nc;class Uc{constructor(e){this.manager=e!==void 0?e:pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Uc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Tr extends $t{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}var El=new Tt,ih=new k,sh=new k;class Fc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;if(ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(ih),sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sh),t.updateMatrixWorld(),El.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El,t.coordinateSystem,t.reversedDepth),t.reversedDepth)n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);n.multiply(El)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};if(this.intensity!==1)e.intensity=this.intensity;if(this.bias!==0)e.bias=this.bias;if(this.normalBias!==0)e.normalBias=this.normalBias;if(this.radius!==1)e.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)e.mapSize=this.mapSize.toArray();return e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var rh=new Tt,lr=new k,Tl=new k;class fu extends Fc{constructor(){super(new Qt(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;if(s!==n.far)n.far=s,n.updateProjectionMatrix();lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(lr),Tl.copy(n.position),Tl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Tl),n.updateMatrixWorld(),i.makeTranslation(-lr.x,-lr.y,-lr.z),rh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh,n.coordinateSystem,n.reversedDepth)}}class Ar extends Tr{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ao extends Qa{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class mu extends Fc{constructor(){super(new ao(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Cr extends Tr{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new mu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class oo extends Tr{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class kc extends Qt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var Oc="\\[\\]\\.:\\/",Nf=new RegExp("["+Oc+"]","g"),Bc="[^"+Oc+"]",Uf="[^"+Oc.replace("\\.","")+"]",Ff=/((?:WC+[\/:])*)/.source.replace("WC",Bc),kf=/(WCOD+)?/.source.replace("WCOD",Uf),Of=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),Bf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),zf=new RegExp("^"+Ff+kf+Of+Bf+"$"),Hf=["material","materials","bones","map"];class gu{constructor(e,t,n){let i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class vt{constructor(e,t,n){this.path=t,this.parsedPath=n||vt.parseTrackName(t),this.node=vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new vt(e,t,n);else return new vt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nf,"")}static parseTrackName(e){let t=zf.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Hf.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=vt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=gu;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H_=new Float32Array(1);var ah=new Tt;class lo{constructor(e,t,n=0,i=1/0){this.ray=new xr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ah),this}intersectObject(e,t=!0,n=[]){return Cl(e,this,n,t),n.sort(oh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Cl(e[i],this,n,t);return n.sort(oh),n}}function oh(e,t){return e.distance-t.distance}function Cl(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Cl(r[a],t,n,!0)}}function zc(e,t,n,i){let s=Gf(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Gf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function zu(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Wf(e){let t=new WeakMap;function n(o,l){let{array:c,usage:h}=o,d=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),o.onUploadCallback();let g;if(c instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=e.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)g=e.HALF_FLOAT;else g=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=e.SHORT;else if(c instanceof Uint32Array)g=e.UNSIGNED_INT;else if(c instanceof Int32Array)g=e.INT;else if(c instanceof Int8Array)g=e.BYTE;else if(c instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let{array:h,updateRanges:d}=l;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((g,b)=>g.start-b.start);let u=0;for(let g=1;g<d.length;g++){let b=d[u],v=d[g];if(v.start<=b.start+b.count+1)b.count=Math.max(b.count,v.start+v.count-b.start);else++u,d[u]=v}d.length=u+1;for(let g=0,b=d.length;g<b;g++){let v=d[g];e.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let h=t.get(o);if(!h||h.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$f=`#ifdef USE_ALPHAHASH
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
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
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
#endif`,Kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pm=`#define PI 3.141592653589793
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
} // validated`,fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mm=`vec3 transformedNormal = objectNormal;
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
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Im=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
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
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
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
#endif`,Gm=`struct PhysicalMaterial {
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
}`,Wm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qm=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ig=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ug=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
}`,Kg=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`;var a0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,d0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,u0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,f0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,y0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Vf,alphahash_pars_fragment:$f,alphamap_fragment:Xf,alphamap_pars_fragment:qf,alphatest_fragment:Yf,alphatest_pars_fragment:Zf,aomap_fragment:Jf,aomap_pars_fragment:Kf,batching_pars_vertex:jf,batching_vertex:Qf,begin_vertex:em,beginnormal_vertex:tm,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:om,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:dm,color_pars_vertex:hm,color_vertex:um,common:pm,cube_uv_reflection_fragment:fm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:ym,emissivemap_fragment:_m,emissivemap_pars_fragment:vm,colorspace_fragment:xm,colorspace_pars_fragment:bm,envmap_fragment:Sm,envmap_common_pars_fragment:Mm,envmap_pars_fragment:wm,envmap_pars_vertex:Em,envmap_physical_pars_fragment:Fm,envmap_vertex:Tm,fog_vertex:Am,fog_pars_vertex:Cm,fog_fragment:Rm,fog_pars_fragment:Pm,gradientmap_pars_fragment:Im,lightmap_pars_fragment:Lm,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:Nm,lights_pars_begin:Um,lights_toon_fragment:km,lights_toon_pars_fragment:Om,lights_phong_fragment:Bm,lights_phong_pars_fragment:zm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Gm,lights_fragment_begin:Wm,lights_fragment_maps:Vm,lights_fragment_end:$m,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:Zm,map_fragment:Jm,map_pars_fragment:Km,map_particle_fragment:jm,map_particle_pars_fragment:Qm,metalnessmap_fragment:eg,metalnessmap_pars_fragment:tg,morphinstance_vertex:ng,morphcolor_vertex:ig,morphnormal_vertex:sg,morphtarget_pars_vertex:rg,morphtarget_vertex:ag,normal_fragment_begin:og,normal_fragment_maps:lg,normal_pars_fragment:cg,normal_pars_vertex:dg,normal_vertex:hg,normalmap_pars_fragment:ug,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:gg,opaque_fragment:yg,packing:_g,premultiplied_alpha_fragment:vg,project_vertex:xg,dithering_fragment:bg,dithering_pars_fragment:Sg,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Eg,shadowmap_pars_vertex:Tg,shadowmap_vertex:Ag,shadowmask_pars_fragment:Cg,skinbase_vertex:Rg,skinning_pars_vertex:Pg,skinning_vertex:Ig,skinnormal_vertex:Lg,specularmap_fragment:Dg,specularmap_pars_fragment:Ng,tonemapping_fragment:Ug,tonemapping_pars_fragment:Fg,transmission_fragment:kg,transmission_pars_fragment:Og,uv_pars_fragment:Bg,uv_pars_vertex:zg,uv_vertex:Hg,worldpos_vertex:Gg,background_vert:Wg,background_frag:Vg,backgroundCube_vert:$g,backgroundCube_frag:Xg,cube_vert:qg,cube_frag:Yg,depth_vert:Zg,depth_frag:Jg,distanceRGBA_vert:Kg,distanceRGBA_frag:jg,equirect_vert:Qg,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:a0,meshmatcap_vert:o0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:d0,meshphong_vert:h0,meshphong_frag:u0,meshphysical_vert:p0,meshphysical_frag:f0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:y0,points_frag:_0,shadow_vert:v0,shadow_frag:x0,sprite_vert:b0,sprite_frag:S0},ye={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new at(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Gn={basic:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new rt(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:tn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:tn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new rt(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:tn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:tn([ye.points,ye.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:tn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:tn([ye.common,ye.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:tn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:tn([ye.sprite,ye.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:tn([ye.common,ye.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:tn([ye.lights,ye.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Gn.physical={uniforms:tn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var co={r:0,b:0,g:0},qi=new Un,M0=new Tt;function w0(e,t,n,i,s,r,a){let o=new rt(0),l=r===!0?0:1,c,h,d=null,u=0,g=null;function b(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture)T=(S.backgroundBlurriness>0?n:t).get(T);return T}function v(S){let T=!1,N=b(S);if(N===null)f(o,l);else if(N&&N.isColor)f(N,1),T=!0;let C=e.xr.getEnvironmentBlendMode();if(C==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(C==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||T)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function p(S,T){let N=b(T);if(N&&(N.isCubeTexture||N.mapping===ur)){if(h===void 0)h=new ze(new ti(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Wi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,D,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h);if(qi.copy(T.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1)qi.y*=-1,qi.z*=-1;if(h.material.uniforms.envMap.value=N,h.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M0.makeRotationFromEuler(qi)),h.material.toneMapped=ft.getTransfer(N.colorSpace)!==Et,d!==N||u!==N.version||g!==e.toneMapping)h.material.needsUpdate=!0,d=N,u=N.version,g=e.toneMapping;h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)}else if(N&&N.isTexture){if(c===void 0)c=new ze(new on(2,2),new Hn({name:"BackgroundMaterial",uniforms:Wi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c);if(c.material.uniforms.t2D.value=N,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ft.getTransfer(N.colorSpace)!==Et,N.matrixAutoUpdate===!0)N.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(N.matrix),d!==N||u!==N.version||g!==e.toneMapping)c.material.needsUpdate=!0,d=N,u=N.version,g=e.toneMapping;c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)}}function f(S,T){S.getRGB(co,Sc(e)),i.buffers.color.setClear(co.r,co.g,co.b,T,a)}function P(){if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0;if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0}return{getClearColor:function(){return o},setClearColor:function(S,T=1){o.set(S),l=T,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(o,l)},render:v,addToRenderList:p,dispose:P}}function E0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(M,R,W,H,V){let te=!1,Z=d(H,W,R);if(r!==Z)r=Z,c(r.object);if(te=g(M,H,W,V),te)b(M,H,W,V);if(V!==null)t.update(V,e.ELEMENT_ARRAY_BUFFER);if(te||a){if(a=!1,T(M,R,W,H),V!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer)}}function l(){return e.createVertexArray()}function c(M){return e.bindVertexArray(M)}function h(M){return e.deleteVertexArray(M)}function d(M,R,W){let H=W.wireframe===!0,V=i[M.id];if(V===void 0)V={},i[M.id]=V;let te=V[R.id];if(te===void 0)te={},V[R.id]=te;let Z=te[H];if(Z===void 0)Z=u(l()),te[H]=Z;return Z}function u(M){let R=[],W=[],H=[];for(let V=0;V<n;V++)R[V]=0,W[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:W,attributeDivisors:H,object:M,attributes:{},index:null}}function g(M,R,W,H){let V=r.attributes,te=R.attributes,Z=0,oe=W.getAttributes();for(let X in oe)if(oe[X].location>=0){let Se=V[X],Ve=te[X];if(Ve===void 0){if(X==="instanceMatrix"&&M.instanceMatrix)Ve=M.instanceMatrix;if(X==="instanceColor"&&M.instanceColor)Ve=M.instanceColor}if(Se===void 0)return!0;if(Se.attribute!==Ve)return!0;if(Ve&&Se.data!==Ve.data)return!0;Z++}if(r.attributesNum!==Z)return!0;if(r.index!==H)return!0;return!1}function b(M,R,W,H){let V={},te=R.attributes,Z=0,oe=W.getAttributes();for(let X in oe)if(oe[X].location>=0){let Se=te[X];if(Se===void 0){if(X==="instanceMatrix"&&M.instanceMatrix)Se=M.instanceMatrix;if(X==="instanceColor"&&M.instanceColor)Se=M.instanceColor}let Ve={};if(Ve.attribute=Se,Se&&Se.data)Ve.data=Se.data;V[X]=Ve,Z++}r.attributes=V,r.attributesNum=Z,r.index=H}function v(){let M=r.newAttributes;for(let R=0,W=M.length;R<W;R++)M[R]=0}function p(M){f(M,0)}function f(M,R){let W=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;if(W[M]=1,H[M]===0)e.enableVertexAttribArray(M),H[M]=1;if(V[M]!==R)e.vertexAttribDivisor(M,R),V[M]=R}function P(){let M=r.newAttributes,R=r.enabledAttributes;for(let W=0,H=R.length;W<H;W++)if(R[W]!==M[W])e.disableVertexAttribArray(W),R[W]=0}function S(M,R,W,H,V,te,Z){if(Z===!0)e.vertexAttribIPointer(M,R,W,V,te);else e.vertexAttribPointer(M,R,W,H,V,te)}function T(M,R,W,H){v();let V=H.attributes,te=W.getAttributes(),Z=R.defaultAttributeValues;for(let oe in te){let X=te[oe];if(X.location>=0){let ge=V[oe];if(ge===void 0){if(oe==="instanceMatrix"&&M.instanceMatrix)ge=M.instanceMatrix;if(oe==="instanceColor"&&M.instanceColor)ge=M.instanceColor}if(ge!==void 0){let Se=ge.normalized,Ve=ge.itemSize,st=t.get(ge);if(st===void 0)continue;let{buffer:Rt,type:ot,bytesPerElement:Q}=st,fe=ot===e.INT||ot===e.UNSIGNED_INT||ge.gpuType===Nl;if(ge.isInterleavedBufferAttribute){let ue=ge.data,Pe=ue.stride,qe=ge.offset;if(ue.isInstancedInterleavedBuffer){for(let Ye=0;Ye<X.locationSize;Ye++)f(X.location+Ye,ue.meshPerAttribute);if(M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0)H._maxInstanceCount=ue.meshPerAttribute*ue.count}else for(let Ye=0;Ye<X.locationSize;Ye++)p(X.location+Ye);e.bindBuffer(e.ARRAY_BUFFER,Rt);for(let Ye=0;Ye<X.locationSize;Ye++)S(X.location+Ye,Ve/X.locationSize,ot,Se,Pe*Q,(qe+Ve/X.locationSize*Ye)*Q,fe)}else{if(ge.isInstancedBufferAttribute){for(let ue=0;ue<X.locationSize;ue++)f(X.location+ue,ge.meshPerAttribute);if(M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0)H._maxInstanceCount=ge.meshPerAttribute*ge.count}else for(let ue=0;ue<X.locationSize;ue++)p(X.location+ue);e.bindBuffer(e.ARRAY_BUFFER,Rt);for(let ue=0;ue<X.locationSize;ue++)S(X.location+ue,Ve/X.locationSize,ot,Se,Ve*Q,Ve/X.locationSize*ue*Q,fe)}}else if(Z!==void 0){let Se=Z[oe];if(Se!==void 0)switch(Se.length){case 2:e.vertexAttrib2fv(X.location,Se);break;case 3:e.vertexAttrib3fv(X.location,Se);break;case 4:e.vertexAttrib4fv(X.location,Se);break;default:e.vertexAttrib1fv(X.location,Se)}}}}P()}function N(){G();for(let M in i){let R=i[M];for(let W in R){let H=R[W];for(let V in H)h(H[V].object),delete H[V];delete R[W]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let W in R){let H=R[W];for(let V in H)h(H[V].object),delete H[V];delete R[W]}delete i[M.id]}function D(M){for(let R in i){let W=i[R];if(W[M.id]===void 0)continue;let H=W[M.id];for(let V in H)h(H[V].object),delete H[V];delete W[M.id]}}function G(){if(w(),a=!0,r===s)return;r=s,c(r.object)}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:v,enableAttribute:p,disableUnusedAttributes:P}}function T0(e,t,n){let i;function s(c){i=c}function r(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function a(c,h,d){if(d===0)return;e.drawArraysInstanced(i,c,h,d),n.update(h,i,d)}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let g=0;for(let b=0;b<d;b++)g+=h[b];n.update(g,i,1)}function l(c,h,d,u){if(d===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let b=0;b<c.length;b++)a(c[b],h[b],u[b]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let b=0;for(let v=0;v<d;v++)b+=h[v]*u[v];n.update(b,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function A0(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){if(D!==zn&&i.convert(D)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(D){let G=D===mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(D!==_i&&i.convert(D)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==vi&&!G)return!1;return!0}function l(D){if(D==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";D="mediump"}if(D==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),P=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),N=b>0,C=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:b,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:P,maxVaryings:S,maxFragmentUniforms:T,vertexTextures:N,maxSamples:C}}function C0(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Kn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let g=d.length!==0||u||i!==0||s;return s=u,i=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,g){let{clippingPlanes:b,clipIntersection:v,clipShadows:p}=d,f=e.get(d);if(!s||b===null||b.length===0||r&&!p)if(r)h(null);else c();else{let P=r?0:i,S=P*4,T=f.clippingState||null;l.value=T,T=h(b,u,S,g);for(let N=0;N!==S;++N)T[N]=n[N];f.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=P}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,g,b){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,b!==!0||p===null){let f=g+v*4,P=u.matrixWorldInverse;if(o.getNormalMatrix(P),p===null||p.length<f)p=new Float32Array(f);for(let S=0,T=g;S!==v;++S,T+=4)a.copy(d[S]).applyMatrix4(P,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function R0(e){let t=new WeakMap;function n(a,o){if(o===Es)a.mapping=ws;else if(o===Wa)a.mapping=Bi;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Es||o===Wa)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new wc(l.height);return c.fromEquirectangularTexture(e,a),t.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);if(l!==void 0)t.delete(o),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ns=4,yu=[0.125,0.215,0.35,0.446,0.526,0.582],Ji=20,Hc=new ao,_u=new rt,Gc=null,Wc=0,Vc=0,$c=!1,Zi=(1+Math.sqrt(5))/2,Ds=1/Zi,vu=[new k(-Zi,Ds,0),new k(Zi,Ds,0),new k(-Ds,0,Zi),new k(Ds,0,Zi),new k(0,Zi,-Ds),new k(0,Zi,Ds),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],P0=new k;class Ir{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=P0}=s;Gc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Su(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=bu(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gc,Wc,Vc),this._renderer.xr.enabled=$c,e.scissorTest=!1,ho(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===ws||e.mapping===Bi)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);Gc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zi,minFilter:zi,generateMipmaps:!1,type:mr,format:zn,colorSpace:yr,depthBuffer:!1},i=xu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=xu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I0(s)),this._blurMaterial=L0(s,e,t)}return i}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,Hc)}_sceneToCubeUV(e,t,n,i,s){let o=new Qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,{autoClear:d,toneMapping:u}=h;if(h.getClearColor(_u),h.toneMapping=Qn,h.autoClear=!1,h.state.buffers.depth.getReversed())h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null);let b=new Lt({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),v=new ze(new ti,b),p=!1,f=e.background;if(f){if(f.isColor)b.color.copy(f),e.background=null,p=!0}else b.color.copy(_u),p=!0;for(let P=0;P<6;P++){let S=P%3;if(S===0)o.up.set(0,l[P],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+c[P],s.y,s.z);else if(S===1)o.up.set(0,0,l[P]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+c[P],s.z);else o.up.set(0,l[P],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+c[P]);let T=this._cubeSize;if(ho(i,S*T,P>2?T:0,T,T),h.setRenderTarget(i),p)h.render(v,o);h.render(e,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ws||e.mapping===Bi;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=Su();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=bu();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new ze(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;ho(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,Hc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=vu[(i-s-1)%vu.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new ze(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Ji-1),b=s/g,v=isFinite(s)?1+Math.floor(c*b):Ji;if(v>Ji)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ji}`);let p=[],f=0;for(let C=0;C<Ji;++C){let D=C/b,G=Math.exp(-D*D/2);if(p.push(G),C===0)f+=G;else if(C<v)f+=2*G}for(let C=0;C<p.length;C++)p[C]=p[C]/f;if(d.envMap.value=e.texture,d.samples.value=v,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a)d.poleAxis.value=a;let{_lodMax:P}=this;d.dTheta.value=g,d.mipInt.value=P-n;let S=this._sizeLods[i],T=3*S*(i>P-Ns?i-P+Ns:0),N=4*(this._cubeSize-S);ho(t,T,N,3*S,2*S),o.setRenderTarget(t),o.render(h,Hc)}}function I0(e){let t=[],n=[],i=[],s=e,r=e-Ns+1+yu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>e-Ns)l=yu[a-e+Ns-1];else if(a===0)l=0;i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],g=6,b=6,v=3,p=2,f=1,P=new Float32Array(v*b*g),S=new Float32Array(p*b*g),T=new Float32Array(f*b*g);for(let C=0;C<g;C++){let D=C%3*2/3-1,G=C>2?0:-1,w=[D,G,0,D+0.6666666666666666,G,0,D+0.6666666666666666,G+1,0,D,G,0,D+0.6666666666666666,G+1,0,D,G+1,0];P.set(w,v*b*C),S.set(u,p*b*C);let M=[C,C,C,C,C,C];T.set(M,f*b*C)}let N=new an;if(N.setAttribute("position",new hn(P,v)),N.setAttribute("uv",new hn(S,p)),N.setAttribute("faceIndex",new hn(T,f)),t.push(N),s>Ns)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function xu(e,t,n){let i=new ei(e,t,n);return i.texture.mapping=ur,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ho(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function L0(e,t,n){let i=new Float32Array(Ji),s=new k(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function bu(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Su(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function D0(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Es||l===Wa,h=l===ws||l===Bi;if(c||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u){if(n===null)n=new Ir(e);return d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture}else if(d!==void 0)return d.texture;else{let g=o.image;if(c&&g&&g.height>0||h&&g&&s(g)){if(n===null)n=new Ir(e);return d=c?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)if(o[h]!==void 0)l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);if(c!==void 0)t.delete(l),c.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function N0(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)bs("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function U0(e,t,n,i){let s={},r=new WeakMap;function a(d){let u=d.target;if(u.index!==null)t.remove(u.index);for(let b in u.attributes)t.remove(u.attributes[b]);u.removeEventListener("dispose",a),delete s[u.id];let g=r.get(u);if(g)t.remove(g),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function o(d,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++,u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],e.ARRAY_BUFFER)}function c(d){let u=[],g=d.index,b=d.attributes.position,v=0;if(g!==null){let P=g.array;v=g.version;for(let S=0,T=P.length;S<T;S+=3){let N=P[S+0],C=P[S+1],D=P[S+2];u.push(N,C,C,D,D,N)}}else if(b!==void 0){let P=b.array;v=b.version;for(let S=0,T=P.length/3-1;S<T;S+=3){let N=S+0,C=S+1,D=S+2;u.push(N,C,C,D,D,N)}}else return;let p=new((_c(u))?ja:Ka)(u,1);p.version=v;let f=r.get(d);if(f)t.remove(f);r.set(d,p)}function h(d){let u=r.get(d);if(u){let g=d.index;if(g!==null){if(u.version<g.version)c(d)}}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function F0(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,g){e.drawElements(i,g,r,u*a),n.update(g,i,1)}function c(u,g,b){if(b===0)return;e.drawElementsInstanced(i,g,r,u*a,b),n.update(g,i,b)}function h(u,g,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,u,0,b);let p=0;for(let f=0;f<b;f++)p+=g[f];n.update(p,i,1)}function d(u,g,b,v){if(b===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)c(u[f]/a,g[f],v[f]);else{p.multiDrawElementsInstancedWEBGL(i,g,0,r,u,0,v,0,b);let f=0;for(let P=0;P<b;P++)f+=g[P]*v[P];n.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function k0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function O0(e,t,n){let i=new WeakMap,s=new xt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let w=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",w)};if(u!==void 0)u.texture.dispose();let g=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],P=o.morphAttributes.color||[],S=0;if(g===!0)S=1;if(b===!0)S=2;if(v===!0)S=3;let T=o.attributes.position.count*S,N=1;if(T>t.maxTextureSize)N=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let C=new Float32Array(T*N*4*d),D=new Ja(C,T,N,d);D.type=vi,D.needsUpdate=!0;let G=S*4;for(let M=0;M<d;M++){let R=p[M],W=f[M],H=P[M],V=T*N*4*M;for(let te=0;te<R.count;te++){let Z=te*G;if(g===!0)s.fromBufferAttribute(R,te),C[V+Z+0]=s.x,C[V+Z+1]=s.y,C[V+Z+2]=s.z,C[V+Z+3]=0;if(b===!0)s.fromBufferAttribute(W,te),C[V+Z+4]=s.x,C[V+Z+5]=s.y,C[V+Z+6]=s.z,C[V+Z+7]=0;if(v===!0)s.fromBufferAttribute(H,te),C[V+Z+8]=s.x,C[V+Z+9]=s.y,C[V+Z+10]=s.z,C[V+Z+11]=H.itemSize===4?s.w:1}}u={count:d,texture:D,size:new at(T,N)},i.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];let b=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",b),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function B0(e,t,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c)t.update(d),s.set(d,c);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==c){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,c)}}if(l.isSkinnedMesh){let u=l.skeleton;if(s.get(u)!==c)u.update(),s.set(u,c)}return d}function a(){s=new WeakMap}function o(l){let c=l.target;if(c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null)n.remove(c.instanceColor)}return{update:r,dispose:a}}var Hu=new en,Mu=new io(1,1),Gu=new Ja,Wu=new bc,Vu=new eo,wu=[],Eu=[],Tu=new Float32Array(16),Au=new Float32Array(9),Cu=new Float32Array(4);function Us(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=wu[s];if(r===void 0)r=new Float32Array(s),wu[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function zt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ht(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function po(e,t){let n=Eu[t];if(n===void 0)n=new Int32Array(t),Eu[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function z0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function H0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(zt(n,t))return;e.uniform2fv(this.addr,t),Ht(n,t)}}function G0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(zt(n,t))return;e.uniform3fv(this.addr,t),Ht(n,t)}}function W0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(zt(n,t))return;e.uniform4fv(this.addr,t),Ht(n,t)}}function V0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(zt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ht(n,t)}else{if(zt(n,i))return;Cu.set(i),e.uniformMatrix2fv(this.addr,!1,Cu),Ht(n,i)}}function $0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(zt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ht(n,t)}else{if(zt(n,i))return;Au.set(i),e.uniformMatrix3fv(this.addr,!1,Au),Ht(n,i)}}function X0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(zt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ht(n,t)}else{if(zt(n,i))return;Tu.set(i),e.uniformMatrix4fv(this.addr,!1,Tu),Ht(n,i)}}function q0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Y0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(zt(n,t))return;e.uniform2iv(this.addr,t),Ht(n,t)}}function Z0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(zt(n,t))return;e.uniform3iv(this.addr,t),Ht(n,t)}}function J0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(zt(n,t))return;e.uniform4iv(this.addr,t),Ht(n,t)}}function K0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function j0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(zt(n,t))return;e.uniform2uiv(this.addr,t),Ht(n,t)}}function Q0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(zt(n,t))return;e.uniform3uiv(this.addr,t),Ht(n,t)}}function ey(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(zt(n,t))return;e.uniform4uiv(this.addr,t),Ht(n,t)}}function ty(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)Mu.compareFunction=mc,r=Mu;else r=Hu;n.setTexture2D(t||r,s)}function ny(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Wu,s)}function iy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||Vu,s)}function sy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Gu,s)}function ry(e){switch(e){case 5126:return z0;case 35664:return H0;case 35665:return G0;case 35666:return W0;case 35674:return V0;case 35675:return $0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return K0;case 36294:return j0;case 36295:return Q0;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(e,t){e.uniform1fv(this.addr,t)}function oy(e,t){let n=Us(t,this.size,2);e.uniform2fv(this.addr,n)}function ly(e,t){let n=Us(t,this.size,3);e.uniform3fv(this.addr,n)}function cy(e,t){let n=Us(t,this.size,4);e.uniform4fv(this.addr,n)}function dy(e,t){let n=Us(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function hy(e,t){let n=Us(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function uy(e,t){let n=Us(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function py(e,t){e.uniform1iv(this.addr,t)}function fy(e,t){e.uniform2iv(this.addr,t)}function my(e,t){e.uniform3iv(this.addr,t)}function gy(e,t){e.uniform4iv(this.addr,t)}function yy(e,t){e.uniform1uiv(this.addr,t)}function _y(e,t){e.uniform2uiv(this.addr,t)}function vy(e,t){e.uniform3uiv(this.addr,t)}function xy(e,t){e.uniform4uiv(this.addr,t)}function by(e,t,n){let i=this.cache,s=t.length,r=po(n,s);if(!zt(i,r))e.uniform1iv(this.addr,r),Ht(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||Hu,r[a])}function Sy(e,t,n){let i=this.cache,s=t.length,r=po(n,s);if(!zt(i,r))e.uniform1iv(this.addr,r),Ht(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Wu,r[a])}function My(e,t,n){let i=this.cache,s=t.length,r=po(n,s);if(!zt(i,r))e.uniform1iv(this.addr,r),Ht(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||Vu,r[a])}function wy(e,t,n){let i=this.cache,s=t.length,r=po(n,s);if(!zt(i,r))e.uniform1iv(this.addr,r),Ht(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Gu,r[a])}function Ey(e){switch(e){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return dy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return py;case 35667:case 35671:return fy;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return yy;case 36294:return _y;case 36295:return vy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return My;case 36289:case 36303:case 36311:case 36292:return wy}}class $u{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}}class Xu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ey(t.type)}}class qu{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Xc=/(\w+)(\])?(\[|\.)?/g;function Ru(e,t){e.seq.push(t),e.map[t.id]=t}function Ty(e,t,n){let i=e.name,s=i.length;Xc.lastIndex=0;while(!0){let r=Xc.exec(i),a=Xc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Ru(n,c===void 0?new $u(o,e,t):new Xu(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new qu(o),Ru(n,d);n=d}}}class Pr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Ty(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Pu(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Ay=37297,Cy=0;function Ry(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Iu=new Qe;function Py(e){ft._getMatrix(Iu,ft.workingColorSpace,e);let t=`mat3( ${Iu.elements.map((n)=>n.toFixed(4))} )`;switch(ft.getTransfer(e)){case fc:return[t,"LinearTransferOETF"];case Et:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Lu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Ry(e.getShaderSource(t),o)}else return r}function Iy(e,t){let n=Py(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Ly(e,t){let n;switch(t){case Uh:n="Linear";break;case Fh:n="Reinhard";break;case kh:n="Cineon";break;case Ga:n="ACESFilmic";break;case Bh:n="AgX";break;case zh:n="Neutral";break;case Oh:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var uo=new k;function Dy(){ft.getLuminanceCoefficients(uo);let e=uo.x.toFixed(4),t=uo.y.toFixed(4),n=uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Ny(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Uy(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Fy(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Rr(e){return e!==""}function Du(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(e){return e.replace(ky,By)}var Oy=new Map;function By(e,t){let n=tt[t];if(n===void 0){let i=Oy.get(t);if(i!==void 0)n=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return qc(n)}var zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(e){return e.replace(zy,Hy)}function Hy(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function Gy(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===Pl)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===hh)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===Bn)t="SHADOWMAP_TYPE_VSM";return t}function Wy(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ws:case Bi:t="ENVMAP_TYPE_CUBE";break;case ur:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vy(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Bi:t="ENVMAP_MODE_REFRACTION";break}return t}function $y(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Lh:t="ENVMAP_BLENDING_MULTIPLY";break;case Dh:t="ENVMAP_BLENDING_MIX";break;case Nh:t="ENVMAP_BLENDING_ADD";break}return t}function Xy(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function qy(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Gy(n),c=Wy(n),h=Vy(n),d=$y(n),u=Xy(n),g=Ny(n),b=Uy(r),v=s.createProgram(),p,f,P=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(Rr).join(`
`),p.length>0)p+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(Rr).join(`
`),f.length>0)f+=`
`}else p=[Fu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),f=[Fu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Qn?"#define TONE_MAPPING":"",n.toneMapping!==Qn?tt.tonemapping_pars_fragment:"",n.toneMapping!==Qn?Ly("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Iy("linearToOutputTexel",n.outputColorSpace),Dy(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Rr).join(`
`);if(a=qc(a),a=Du(a,n),a=Nu(a,n),o=qc(o),o=Du(o,n),o=Nu(o,n),a=Uu(a),o=Uu(o),n.isRawShaderMaterial!==!0)P=`#version 300 es
`,p=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",n.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let S=P+p+a,T=P+f+o,N=Pu(s,s.VERTEX_SHADER,S),C=Pu(s,s.FRAGMENT_SHADER,T);if(s.attachShader(v,N),s.attachShader(v,C),n.index0AttributeName!==void 0)s.bindAttribLocation(v,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(v,0,"position");s.linkProgram(v);function D(R){if(e.debug.checkShaderErrors){let W=s.getProgramInfoLog(v)||"",H=s.getShaderInfoLog(N)||"",V=s.getShaderInfoLog(C)||"",te=W.trim(),Z=H.trim(),oe=V.trim(),X=!0,ge=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,v,N,C);else{let Se=Lu(s,N,"vertex"),Ve=Lu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+te+`
`+Se+`
`+Ve)}else if(te!=="")console.warn("THREE.WebGLProgram: Program Info Log:",te);else if(Z===""||oe==="")ge=!1;if(ge)R.diagnostics={runnable:X,programLog:te,vertexShader:{log:Z,prefix:p},fragmentShader:{log:oe,prefix:f}}}s.deleteShader(N),s.deleteShader(C),G=new Pr(s,v),w=Fy(s,v)}let G;this.getUniforms=function(){if(G===void 0)D(this);return G};let w;this.getAttributes=function(){if(w===void 0)D(this);return w};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=s.getProgramParameter(v,Ay);return M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=N,this.fragmentShader=C,this}var Yy=0;class Yu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Zu(e),t.set(e,n);return n}}class Zu{constructor(e){this.id=Yy++,this.code=e,this.usedTimes=0}}function Zy(e,t,n,i,s,r,a){let o=new br,l=new Yu,c=new Set,h=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:g}=s,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){if(c.add(w),w===0)return"uv";return`uv${w}`}function p(w,M,R,W,H){let V=W.fog,te=H.geometry,Z=w.isMeshStandardMaterial?W.environment:null,oe=(w.isMeshStandardMaterial?n:t).get(w.envMap||Z),X=!!oe&&oe.mapping===ur?oe.image.height:null,ge=b[w.type];if(w.precision!==null){if(g=s.getMaxPrecision(w.precision),g!==w.precision)console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",g,"instead.")}let Se=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Ve=Se!==void 0?Se.length:0,st=0;if(te.morphAttributes.position!==void 0)st=1;if(te.morphAttributes.normal!==void 0)st=2;if(te.morphAttributes.color!==void 0)st=3;let Rt,ot,Q,fe;if(ge){let ht=Gn[ge];Rt=ht.vertexShader,ot=ht.fragmentShader}else Rt=w.vertexShader,ot=w.fragmentShader,l.update(w),Q=l.getVertexShaderID(w),fe=l.getFragmentShaderID(w);let ue=e.getRenderTarget(),Pe=e.state.buffers.depth.getReversed(),qe=H.isInstancedMesh===!0,Ye=H.isBatchedMesh===!0,Dt=!!w.map,A=!!w.matcap,_t=!!oe,Ke=!!w.aoMap,Ge=!!w.lightMap,we=!!w.bumpMap,Mt=!!w.normalMap,Ne=!!w.displacementMap,Be=!!w.emissiveMap,Ft=!!w.metalnessMap,At=!!w.roughnessMap,Pt=w.anisotropy>0,E=w.clearcoat>0,y=w.dispersion>0,O=w.iridescence>0,K=w.sheen>0,ie=w.transmission>0,Y=Pt&&!!w.anisotropyMap,Ee=E&&!!w.clearcoatMap,le=E&&!!w.clearcoatNormalMap,Ce=E&&!!w.clearcoatRoughnessMap,We=O&&!!w.iridescenceMap,re=O&&!!w.iridescenceThicknessMap,_e=K&&!!w.sheenColorMap,Le=K&&!!w.sheenRoughnessMap,Re=!!w.specularMap,ve=!!w.specularColorMap,je=!!w.specularIntensityMap,I=ie&&!!w.transmissionMap,pe=ie&&!!w.thicknessMap,de=!!w.gradientMap,Te=!!w.alphaMap,se=w.alphaTest>0,ee=!!w.alphaHash,xe=!!w.extensions,Ze=Qn;if(w.toneMapped){if(ue===null||ue.isXRRenderTarget===!0)Ze=e.toneMapping}let dt={shaderID:ge,shaderType:w.type,shaderName:w.name,vertexShader:Rt,fragmentShader:ot,defines:w.defines,customVertexShaderID:Q,customFragmentShaderID:fe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:g,batching:Ye,batchingColor:Ye&&H._colorsTexture!==null,instancing:qe,instancingColor:qe&&H.instanceColor!==null,instancingMorph:qe&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ue===null?e.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:yr,alphaToCoverage:!!w.alphaToCoverage,map:Dt,matcap:A,envMap:_t,envMapMode:_t&&oe.mapping,envMapCubeUVHeight:X,aoMap:Ke,lightMap:Ge,bumpMap:we,normalMap:Mt,displacementMap:u&&Ne,emissiveMap:Be,normalMapObjectSpace:Mt&&w.normalMapType===tu,normalMapTangentSpace:Mt&&w.normalMapType===eu,metalnessMap:Ft,roughnessMap:At,anisotropy:Pt,anisotropyMap:Y,clearcoat:E,clearcoatMap:Ee,clearcoatNormalMap:le,clearcoatRoughnessMap:Ce,dispersion:y,iridescence:O,iridescenceMap:We,iridescenceThicknessMap:re,sheen:K,sheenColorMap:_e,sheenRoughnessMap:Le,specularMap:Re,specularColorMap:ve,specularIntensityMap:je,transmission:ie,transmissionMap:I,thicknessMap:pe,gradientMap:de,opaque:w.transparent===!1&&w.blending===dr&&w.alphaToCoverage===!1,alphaMap:Te,alphaTest:se,alphaHash:ee,combine:w.combine,mapUv:Dt&&v(w.map.channel),aoMapUv:Ke&&v(w.aoMap.channel),lightMapUv:Ge&&v(w.lightMap.channel),bumpMapUv:we&&v(w.bumpMap.channel),normalMapUv:Mt&&v(w.normalMap.channel),displacementMapUv:Ne&&v(w.displacementMap.channel),emissiveMapUv:Be&&v(w.emissiveMap.channel),metalnessMapUv:Ft&&v(w.metalnessMap.channel),roughnessMapUv:At&&v(w.roughnessMap.channel),anisotropyMapUv:Y&&v(w.anisotropyMap.channel),clearcoatMapUv:Ee&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:le&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:re&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Le&&v(w.sheenRoughnessMap.channel),specularMapUv:Re&&v(w.specularMap.channel),specularColorMapUv:ve&&v(w.specularColorMap.channel),specularIntensityMapUv:je&&v(w.specularIntensityMap.channel),transmissionMapUv:I&&v(w.transmissionMap.channel),thicknessMapUv:pe&&v(w.thicknessMap.channel),alphaMapUv:Te&&v(w.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Mt||Pt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!te.attributes.uv&&(Dt||Te),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Pe,skinning:H.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:Ve,morphTextureStride:st,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Dt&&w.map.isVideoTexture===!0&&ft.getTransfer(w.map.colorSpace)===Et,decodeVideoTextureEmissive:Be&&w.emissiveMap.isVideoTexture===!0&&ft.getTransfer(w.emissiveMap.colorSpace)===Et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===un,flipSided:w.side===Sn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:xe&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&w.extensions.multiDraw===!0||Ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function f(w){let M=[];if(w.shaderID)M.push(w.shaderID);else M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID);if(w.defines!==void 0)for(let R in w.defines)M.push(R),M.push(w.defines[R]);if(w.isRawShaderMaterial===!1)P(M,w),S(M,w),M.push(e.outputColorSpace);return M.push(w.customProgramCacheKey),M.join()}function P(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function S(w,M){if(o.disableAll(),M.supportsVertexTextures)o.enable(0);if(M.instancing)o.enable(1);if(M.instancingColor)o.enable(2);if(M.instancingMorph)o.enable(3);if(M.matcap)o.enable(4);if(M.envMap)o.enable(5);if(M.normalMapObjectSpace)o.enable(6);if(M.normalMapTangentSpace)o.enable(7);if(M.clearcoat)o.enable(8);if(M.iridescence)o.enable(9);if(M.alphaTest)o.enable(10);if(M.vertexColors)o.enable(11);if(M.vertexAlphas)o.enable(12);if(M.vertexUv1s)o.enable(13);if(M.vertexUv2s)o.enable(14);if(M.vertexUv3s)o.enable(15);if(M.vertexTangents)o.enable(16);if(M.anisotropy)o.enable(17);if(M.alphaHash)o.enable(18);if(M.batching)o.enable(19);if(M.dispersion)o.enable(20);if(M.batchingColor)o.enable(21);if(M.gradientMap)o.enable(22);if(w.push(o.mask),o.disableAll(),M.fog)o.enable(0);if(M.useFog)o.enable(1);if(M.flatShading)o.enable(2);if(M.logarithmicDepthBuffer)o.enable(3);if(M.reversedDepthBuffer)o.enable(4);if(M.skinning)o.enable(5);if(M.morphTargets)o.enable(6);if(M.morphNormals)o.enable(7);if(M.morphColors)o.enable(8);if(M.premultipliedAlpha)o.enable(9);if(M.shadowMapEnabled)o.enable(10);if(M.doubleSided)o.enable(11);if(M.flipSided)o.enable(12);if(M.useDepthPacking)o.enable(13);if(M.dithering)o.enable(14);if(M.transmission)o.enable(15);if(M.sheen)o.enable(16);if(M.opaque)o.enable(17);if(M.pointsUvs)o.enable(18);if(M.decodeVideoTexture)o.enable(19);if(M.decodeVideoTextureEmissive)o.enable(20);if(M.alphaToCoverage)o.enable(21);w.push(o.mask)}function T(w){let M=b[w.type],R;if(M){let W=Gn[M];R=uu.clone(W.uniforms)}else R=w.uniforms;return R}function N(w,M){let R;for(let W=0,H=h.length;W<H;W++){let V=h[W];if(V.cacheKey===M){R=V,++R.usedTimes;break}}if(R===void 0)R=new qy(e,M,w,r),h.push(R);return R}function C(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function D(w){l.remove(w)}function G(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:T,acquireProgram:N,releaseProgram:C,releaseShaderCache:D,programs:h,dispose:G}}function Jy(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Ky(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function ku(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Ou(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d,u,g,b,v,p){let f=e[t];if(f===void 0)f={id:d.id,object:d,geometry:u,material:g,groupOrder:b,renderOrder:d.renderOrder,z:v,group:p},e[t]=f;else f.id=d.id,f.object=d,f.geometry=u,f.material=g,f.groupOrder=b,f.renderOrder=d.renderOrder,f.z=v,f.group=p;return t++,f}function o(d,u,g,b,v,p){let f=a(d,u,g,b,v,p);if(g.transmission>0)i.push(f);else if(g.transparent===!0)s.push(f);else n.push(f)}function l(d,u,g,b,v,p){let f=a(d,u,g,b,v,p);if(g.transmission>0)i.unshift(f);else if(g.transparent===!0)s.unshift(f);else n.unshift(f)}function c(d,u){if(n.length>1)n.sort(d||Ky);if(i.length>1)i.sort(u||ku);if(s.length>1)s.sort(u||ku)}function h(){for(let d=t,u=e.length;d<u;d++){let g=e[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function jy(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Ou,e.set(i,[a]);else if(s>=r.length)a=new Ou,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Qy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new k,color:new rt};break;case"SpotLight":n={position:new k,direction:new k,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new rt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":n={color:new rt,position:new k,halfWidth:new k,halfHeight:new k};break}return e[t.id]=n,n}}}function e_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var t_=0;function n_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function i_(e){let t=new Qy,n=e_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new Tt,a=new Tt;function o(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let g=0,b=0,v=0,p=0,f=0,P=0,S=0,T=0,N=0,C=0,D=0;c.sort(n_);for(let w=0,M=c.length;w<M;w++){let R=c[w],{color:W,intensity:H,distance:V}=R,te=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=W.r*H,d+=W.g*H,u+=W.b*H;else if(R.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(R.sh.coefficients[Z],H);D++}else if(R.isDirectionalLight){let Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let oe=R.shadow,X=n.get(R);X.shadowIntensity=oe.intensity,X.shadowBias=oe.bias,X.shadowNormalBias=oe.normalBias,X.shadowRadius=oe.radius,X.shadowMapSize=oe.mapSize,i.directionalShadow[g]=X,i.directionalShadowMap[g]=te,i.directionalShadowMatrix[g]=R.shadow.matrix,P++}i.directional[g]=Z,g++}else if(R.isSpotLight){let Z=t.get(R);Z.position.setFromMatrixPosition(R.matrixWorld),Z.color.copy(W).multiplyScalar(H),Z.distance=V,Z.coneCos=Math.cos(R.angle),Z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Z.decay=R.decay,i.spot[v]=Z;let oe=R.shadow;if(R.map){if(i.spotLightMap[N]=R.map,N++,oe.updateMatrices(R),R.castShadow)C++}if(i.spotLightMatrix[v]=oe.matrix,R.castShadow){let X=n.get(R);X.shadowIntensity=oe.intensity,X.shadowBias=oe.bias,X.shadowNormalBias=oe.normalBias,X.shadowRadius=oe.radius,X.shadowMapSize=oe.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=te,T++}v++}else if(R.isRectAreaLight){let Z=t.get(R);Z.color.copy(W).multiplyScalar(H),Z.halfWidth.set(R.width*0.5,0,0),Z.halfHeight.set(0,R.height*0.5,0),i.rectArea[p]=Z,p++}else if(R.isPointLight){let Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),Z.distance=R.distance,Z.decay=R.decay,R.castShadow){let oe=R.shadow,X=n.get(R);X.shadowIntensity=oe.intensity,X.shadowBias=oe.bias,X.shadowNormalBias=oe.normalBias,X.shadowRadius=oe.radius,X.shadowMapSize=oe.mapSize,X.shadowCameraNear=oe.camera.near,X.shadowCameraFar=oe.camera.far,i.pointShadow[b]=X,i.pointShadowMap[b]=te,i.pointShadowMatrix[b]=R.shadow.matrix,S++}i.point[b]=Z,b++}else if(R.isHemisphereLight){let Z=t.get(R);Z.skyColor.copy(R.color).multiplyScalar(H),Z.groundColor.copy(R.groundColor).multiplyScalar(H),i.hemi[f]=Z,f++}}if(p>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2;else i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let G=i.hash;if(G.directionalLength!==g||G.pointLength!==b||G.spotLength!==v||G.rectAreaLength!==p||G.hemiLength!==f||G.numDirectionalShadows!==P||G.numPointShadows!==S||G.numSpotShadows!==T||G.numSpotMaps!==N||G.numLightProbes!==D)i.directional.length=g,i.spot.length=v,i.rectArea.length=p,i.point.length=b,i.hemi.length=f,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=P,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=T+N-C,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=D,G.directionalLength=g,G.pointLength=b,G.spotLength=v,G.rectAreaLength=p,G.hemiLength=f,G.numDirectionalShadows=P,G.numPointShadows=S,G.numSpotShadows=T,G.numSpotMaps=N,G.numLightProbes=D,i.version=t_++}function l(c,h){let d=0,u=0,g=0,b=0,v=0,p=h.matrixWorldInverse;for(let f=0,P=c.length;f<P;f++){let S=c[f];if(S.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(S.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let T=i.rectArea[b];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(S.width*0.5,0,0),T.halfHeight.set(0,S.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(S.isPointLight){let T=i.point[u];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){let T=i.hemi[v];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:i}}function Bu(e){let t=new i_(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function a(h){i.push(h)}function o(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function s_(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Bu(e),t.set(s,[o]);else if(r>=a.length)o=new Bu(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`;function o_(e,t,n){let i=new wr,s=new at,r=new at,a=new xt,o=new Ec({depthPacking:Qh}),l=new Tc,c={},h=n.maxTextureSize,d={[Ss]:Sn,[Sn]:Ss,[un]:un},u=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:r_,fragmentShader:a_}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let b=new an;b.setAttribute("position",new hn(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new ze(b,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pl;let f=this.type;this.render=function(C,D,G){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(C.length===0)return;let w=e.getRenderTarget(),M=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),W=e.state;if(W.setBlending(yi),W.buffers.depth.getReversed()===!0)W.buffers.color.setClear(0,0,0,0);else W.buffers.color.setClear(1,1,1,1);W.buffers.depth.setTest(!0),W.setScissorTest(!1);let H=f!==Bn&&this.type===Bn,V=f===Bn&&this.type!==Bn;for(let te=0,Z=C.length;te<Z;te++){let oe=C[te],X=oe.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ge=X.getFrameExtents();if(s.multiply(ge),r.copy(X.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ge.x),s.x=r.x*ge.x,X.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ge.y),s.y=r.y*ge.y,X.mapSize.y=r.y}if(X.map===null||H===!0||V===!0){let Ve=this.type!==Bn?{minFilter:Ts,magFilter:Ts}:{};if(X.map!==null)X.map.dispose();X.map=new ei(s.x,s.y,Ve),X.map.texture.name=oe.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();let Se=X.getViewportCount();for(let Ve=0;Ve<Se;Ve++){let st=X.getViewport(Ve);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),W.viewport(a),X.updateMatrices(oe,Ve),i=X.getFrustum(),T(D,G,X.camera,oe,this.type)}if(X.isPointLightShadow!==!0&&this.type===Bn)P(X,G);X.needsUpdate=!1}f=this.type,p.needsUpdate=!1,e.setRenderTarget(w,M,R)};function P(C,D){let G=t.update(v);if(u.defines.VSM_SAMPLES!==C.blurSamples)u.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new ei(s.x,s.y);u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(D,null,G,u,v,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value=C.mapSize,g.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(D,null,G,g,v,null)}function S(C,D,G,w){let M=null,R=G.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)M=R;else if(M=G.isPointLight===!0?l:o,e.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let W=M.uuid,H=D.uuid,V=c[W];if(V===void 0)V={},c[W]=V;let te=V[H];if(te===void 0)te=M.clone(),V[H]=te,D.addEventListener("dispose",N);M=te}if(M.visible=D.visible,M.wireframe=D.wireframe,w===Bn)M.side=D.shadowSide!==null?D.shadowSide:D.side;else M.side=D.shadowSide!==null?D.shadowSide:d[D.side];if(M.alphaMap=D.alphaMap,M.alphaTest=D.alphaToCoverage===!0?0.5:D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,G.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let W=e.properties.get(M);W.light=G}return M}function T(C,D,G,w,M){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&M===Bn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld);let H=t.update(C),V=C.material;if(Array.isArray(V)){let te=H.groups;for(let Z=0,oe=te.length;Z<oe;Z++){let X=te[Z],ge=V[X.materialIndex];if(ge&&ge.visible){let Se=S(C,ge,w,M);C.onBeforeShadow(e,C,D,G,H,Se,X),e.renderBufferDirect(G,null,H,Se,C,X),C.onAfterShadow(e,C,D,G,H,Se,X)}}}else if(V.visible){let te=S(C,V,w,M);C.onBeforeShadow(e,C,D,G,H,te,null),e.renderBufferDirect(G,null,H,te,C,null),C.onAfterShadow(e,C,D,G,H,te,null)}}}let W=C.children;for(let H=0,V=W.length;H<V;H++)T(W[H],D,G,w,M)}function N(C){C.target.removeEventListener("dispose",N);for(let G in c){let w=c[G],M=C.target.uuid;if(M in w)w[M].dispose(),delete w[M]}}}var l_={[Ua]:Fa,[ka]:za,[Oa]:Ha,[hr]:Ba,[Fa]:Ua,[za]:ka,[Ha]:Oa,[Ba]:hr};function c_(e,t){function n(){let I=!1,pe=new xt,de=null,Te=new xt(0,0,0,0);return{setMask:function(se){if(de!==se&&!I)e.colorMask(se,se,se,se),de=se},setLocked:function(se){I=se},setClear:function(se,ee,xe,Ze,dt){if(dt===!0)se*=Ze,ee*=Ze,xe*=Ze;if(pe.set(se,ee,xe,Ze),Te.equals(pe)===!1)e.clearColor(se,ee,xe,Ze),Te.copy(pe)},reset:function(){I=!1,de=null,Te.set(-1,0,0,0)}}}function i(){let I=!1,pe=!1,de=null,Te=null,se=null;return{setReversed:function(ee){if(pe!==ee){let xe=t.get("EXT_clip_control");if(ee)xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT);else xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT);pe=ee;let Ze=se;se=null,this.setClear(Ze)}},getReversed:function(){return pe},setTest:function(ee){if(ee)ue(e.DEPTH_TEST);else Pe(e.DEPTH_TEST)},setMask:function(ee){if(de!==ee&&!I)e.depthMask(ee),de=ee},setFunc:function(ee){if(pe)ee=l_[ee];if(Te!==ee){switch(ee){case Ua:e.depthFunc(e.NEVER);break;case Fa:e.depthFunc(e.ALWAYS);break;case ka:e.depthFunc(e.LESS);break;case hr:e.depthFunc(e.LEQUAL);break;case Oa:e.depthFunc(e.EQUAL);break;case Ba:e.depthFunc(e.GEQUAL);break;case za:e.depthFunc(e.GREATER);break;case Ha:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Te=ee}},setLocked:function(ee){I=ee},setClear:function(ee){if(se!==ee){if(pe)ee=1-ee;e.clearDepth(ee),se=ee}},reset:function(){I=!1,de=null,Te=null,se=null,pe=!1}}}function s(){let I=!1,pe=null,de=null,Te=null,se=null,ee=null,xe=null,Ze=null,dt=null;return{setTest:function(ht){if(!I)if(ht)ue(e.STENCIL_TEST);else Pe(e.STENCIL_TEST)},setMask:function(ht){if(pe!==ht&&!I)e.stencilMask(ht),pe=ht},setFunc:function(ht,Gt,gn){if(de!==ht||Te!==Gt||se!==gn)e.stencilFunc(ht,Gt,gn),de=ht,Te=Gt,se=gn},setOp:function(ht,Gt,gn){if(ee!==ht||xe!==Gt||Ze!==gn)e.stencilOp(ht,Gt,gn),ee=ht,xe=Gt,Ze=gn},setLocked:function(ht){I=ht},setClear:function(ht){if(dt!==ht)e.clearStencil(ht),dt=ht},reset:function(){I=!1,pe=null,de=null,Te=null,se=null,ee=null,xe=null,Ze=null,dt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,g=[],b=null,v=!1,p=null,f=null,P=null,S=null,T=null,N=null,C=null,D=new rt(0,0,0),G=0,w=!1,M=null,R=null,W=null,H=null,V=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,oe=0,X=e.getParameter(e.VERSION);if(X.indexOf("WebGL")!==-1)oe=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=oe>=1;else if(X.indexOf("OpenGL ES")!==-1)oe=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=oe>=2;let ge=null,Se={},Ve=e.getParameter(e.SCISSOR_BOX),st=e.getParameter(e.VIEWPORT),Rt=new xt().fromArray(Ve),ot=new xt().fromArray(st);function Q(I,pe,de,Te){let se=new Uint8Array(4),ee=e.createTexture();e.bindTexture(I,ee),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let xe=0;xe<de;xe++)if(I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texImage3D(pe,0,e.RGBA,1,1,Te,0,e.RGBA,e.UNSIGNED_BYTE,se);else e.texImage2D(pe+xe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,se);return ee}let fe={};fe[e.TEXTURE_2D]=Q(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=Q(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=Q(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=Q(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(e.DEPTH_TEST),a.setFunc(hr),we(!1),Mt(Rl),ue(e.CULL_FACE),Ke(yi);function ue(I){if(h[I]!==!0)e.enable(I),h[I]=!0}function Pe(I){if(h[I]!==!1)e.disable(I),h[I]=!1}function qe(I,pe){if(d[I]!==pe){if(e.bindFramebuffer(I,pe),d[I]=pe,I===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=pe;if(I===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=pe;return!0}return!1}function Ye(I,pe){let de=g,Te=!1;if(I){if(de=u.get(pe),de===void 0)de=[],u.set(pe,de);let se=I.textures;if(de.length!==se.length||de[0]!==e.COLOR_ATTACHMENT0){for(let ee=0,xe=se.length;ee<xe;ee++)de[ee]=e.COLOR_ATTACHMENT0+ee;de.length=se.length,Te=!0}}else if(de[0]!==e.BACK)de[0]=e.BACK,Te=!0;if(Te)e.drawBuffers(de)}function Dt(I){if(b!==I)return e.useProgram(I),b=I,!0;return!1}let A={[Ms]:e.FUNC_ADD,[ph]:e.FUNC_SUBTRACT,[fh]:e.FUNC_REVERSE_SUBTRACT};A[mh]=e.MIN,A[gh]=e.MAX;let _t={[yh]:e.ZERO,[_h]:e.ONE,[vh]:e.SRC_COLOR,[bh]:e.SRC_ALPHA,[Ah]:e.SRC_ALPHA_SATURATE,[Eh]:e.DST_COLOR,[Mh]:e.DST_ALPHA,[xh]:e.ONE_MINUS_SRC_COLOR,[Sh]:e.ONE_MINUS_SRC_ALPHA,[Th]:e.ONE_MINUS_DST_COLOR,[wh]:e.ONE_MINUS_DST_ALPHA,[Ch]:e.CONSTANT_COLOR,[Rh]:e.ONE_MINUS_CONSTANT_COLOR,[Ph]:e.CONSTANT_ALPHA,[Ih]:e.ONE_MINUS_CONSTANT_ALPHA};function Ke(I,pe,de,Te,se,ee,xe,Ze,dt,ht){if(I===yi){if(v===!0)Pe(e.BLEND),v=!1;return}if(v===!1)ue(e.BLEND),v=!0;if(I!==uh){if(I!==p||ht!==w){if(f!==Ms||T!==Ms)e.blendEquation(e.FUNC_ADD),f=Ms,T=Ms;if(ht)switch(I){case dr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Il:e.blendFunc(e.ONE,e.ONE);break;case Ll:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Dl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case dr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Il:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ll:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}P=null,S=null,N=null,C=null,D.set(0,0,0),G=0,p=I,w=ht}return}if(se=se||pe,ee=ee||de,xe=xe||Te,pe!==f||se!==T)e.blendEquationSeparate(A[pe],A[se]),f=pe,T=se;if(de!==P||Te!==S||ee!==N||xe!==C)e.blendFuncSeparate(_t[de],_t[Te],_t[ee],_t[xe]),P=de,S=Te,N=ee,C=xe;if(Ze.equals(D)===!1||dt!==G)e.blendColor(Ze.r,Ze.g,Ze.b,dt),D.copy(Ze),G=dt;p=I,w=!1}function Ge(I,pe){I.side===un?Pe(e.CULL_FACE):ue(e.CULL_FACE);let de=I.side===Sn;if(pe)de=!de;we(de),I.blending===dr&&I.transparent===!1?Ke(yi):Ke(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let Te=I.stencilWrite;if(o.setTest(Te),Te)o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass);Be(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):Pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function we(I){if(M!==I){if(I)e.frontFace(e.CW);else e.frontFace(e.CCW);M=I}}function Mt(I){if(I!==ch){if(ue(e.CULL_FACE),I!==R)if(I===Rl)e.cullFace(e.BACK);else if(I===dh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Pe(e.CULL_FACE);R=I}function Ne(I){if(I!==W){if(Z)e.lineWidth(I);W=I}}function Be(I,pe,de){if(I){if(ue(e.POLYGON_OFFSET_FILL),H!==pe||V!==de)e.polygonOffset(pe,de),H=pe,V=de}else Pe(e.POLYGON_OFFSET_FILL)}function Ft(I){if(I)ue(e.SCISSOR_TEST);else Pe(e.SCISSOR_TEST)}function At(I){if(I===void 0)I=e.TEXTURE0+te-1;if(ge!==I)e.activeTexture(I),ge=I}function Pt(I,pe,de){if(de===void 0)if(ge===null)de=e.TEXTURE0+te-1;else de=ge;let Te=Se[de];if(Te===void 0)Te={type:void 0,texture:void 0},Se[de]=Te;if(Te.type!==I||Te.texture!==pe){if(ge!==de)e.activeTexture(de),ge=de;e.bindTexture(I,pe||fe[I]),Te.type=I,Te.texture=pe}}function E(){let I=Se[ge];if(I!==void 0&&I.type!==void 0)e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0}function y(){try{e.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{e.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{e.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{e.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function le(){try{e.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{e.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function We(){try{e.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function re(){try{e.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _e(I){if(Rt.equals(I)===!1)e.scissor(I.x,I.y,I.z,I.w),Rt.copy(I)}function Le(I){if(ot.equals(I)===!1)e.viewport(I.x,I.y,I.z,I.w),ot.copy(I)}function Re(I,pe){let de=c.get(pe);if(de===void 0)de=new WeakMap,c.set(pe,de);let Te=de.get(I);if(Te===void 0)Te=e.getUniformBlockIndex(pe,I.name),de.set(I,Te)}function ve(I,pe){let Te=c.get(pe).get(I);if(l.get(pe)!==Te)e.uniformBlockBinding(pe,Te,I.__bindingPointIndex),l.set(pe,Te)}function je(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},ge=null,Se={},d={},u=new WeakMap,g=[],b=null,v=!1,p=null,f=null,P=null,S=null,T=null,N=null,C=null,D=new rt(0,0,0),G=0,w=!1,M=null,R=null,W=null,H=null,V=null,Rt.set(0,0,e.canvas.width,e.canvas.height),ot.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Pe,bindFramebuffer:qe,drawBuffers:Ye,useProgram:Dt,setBlending:Ke,setMaterial:Ge,setFlipSided:we,setCullFace:Mt,setLineWidth:Ne,setPolygonOffset:Be,setScissorTest:Ft,activeTexture:At,bindTexture:Pt,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:O,texImage2D:We,texImage3D:re,updateUBOMapping:Re,uniformBlockBinding:ve,texStorage2D:le,texStorage3D:Ce,texSubImage2D:K,texSubImage3D:ie,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ee,scissor:_e,viewport:Le,reset:je}}function d_(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,d,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function b(E,y){return g?new OffscreenCanvas(E,y):cr("canvas")}function v(E,y,O){let K=1,ie=Pt(E);if(ie.width>O||ie.height>O)K=O/Math.max(ie.width,ie.height);if(K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Y=Math.floor(K*ie.width),Ee=Math.floor(K*ie.height);if(d===void 0)d=b(Y,Ee);let le=y?b(Y,Ee):d;return le.width=Y,le.height=Ee,le.getContext("2d").drawImage(E,0,0,Y,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Y+"x"+Ee+")."),le}else{if("data"in E)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+").");return E}return E}function p(E){return E.generateMipmaps}function f(E){e.generateMipmap(E)}function P(E){if(E.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function S(E,y,O,K,ie=!1){if(E!==null){if(e[E]!==void 0)return e[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=y;if(y===e.RED){if(O===e.FLOAT)Y=e.R32F;if(O===e.HALF_FLOAT)Y=e.R16F;if(O===e.UNSIGNED_BYTE)Y=e.R8}if(y===e.RED_INTEGER){if(O===e.UNSIGNED_BYTE)Y=e.R8UI;if(O===e.UNSIGNED_SHORT)Y=e.R16UI;if(O===e.UNSIGNED_INT)Y=e.R32UI;if(O===e.BYTE)Y=e.R8I;if(O===e.SHORT)Y=e.R16I;if(O===e.INT)Y=e.R32I}if(y===e.RG){if(O===e.FLOAT)Y=e.RG32F;if(O===e.HALF_FLOAT)Y=e.RG16F;if(O===e.UNSIGNED_BYTE)Y=e.RG8}if(y===e.RG_INTEGER){if(O===e.UNSIGNED_BYTE)Y=e.RG8UI;if(O===e.UNSIGNED_SHORT)Y=e.RG16UI;if(O===e.UNSIGNED_INT)Y=e.RG32UI;if(O===e.BYTE)Y=e.RG8I;if(O===e.SHORT)Y=e.RG16I;if(O===e.INT)Y=e.RG32I}if(y===e.RGB_INTEGER){if(O===e.UNSIGNED_BYTE)Y=e.RGB8UI;if(O===e.UNSIGNED_SHORT)Y=e.RGB16UI;if(O===e.UNSIGNED_INT)Y=e.RGB32UI;if(O===e.BYTE)Y=e.RGB8I;if(O===e.SHORT)Y=e.RGB16I;if(O===e.INT)Y=e.RGB32I}if(y===e.RGBA_INTEGER){if(O===e.UNSIGNED_BYTE)Y=e.RGBA8UI;if(O===e.UNSIGNED_SHORT)Y=e.RGBA16UI;if(O===e.UNSIGNED_INT)Y=e.RGBA32UI;if(O===e.BYTE)Y=e.RGBA8I;if(O===e.SHORT)Y=e.RGBA16I;if(O===e.INT)Y=e.RGBA32I}if(y===e.RGB){if(O===e.UNSIGNED_INT_5_9_9_9_REV)Y=e.RGB9_E5;if(O===e.UNSIGNED_INT_10F_11F_11F_REV)Y=e.R11F_G11F_B10F}if(y===e.RGBA){let Ee=ie?fc:ft.getTransfer(K);if(O===e.FLOAT)Y=e.RGBA32F;if(O===e.HALF_FLOAT)Y=e.RGBA16F;if(O===e.UNSIGNED_BYTE)Y=Ee===Et?e.SRGB8_ALPHA8:e.RGBA8;if(O===e.UNSIGNED_SHORT_4_4_4_4)Y=e.RGBA4;if(O===e.UNSIGNED_SHORT_5_5_5_1)Y=e.RGB5_A1}if(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)t.get("EXT_color_buffer_float");return Y}function T(E,y){let O;if(E){if(y===null||y===Cs||y===Rs)O=e.DEPTH24_STENCIL8;else if(y===vi)O=e.DEPTH32F_STENCIL8;else if(y===fr)O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===Cs||y===Rs)O=e.DEPTH_COMPONENT24;else if(y===vi)O=e.DEPTH_COMPONENT32F;else if(y===fr)O=e.DEPTH_COMPONENT16;return O}function N(E,y){if(p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ts&&E.minFilter!==zi)return Math.log2(Math.max(y.width,y.height))+1;else if(E.mipmaps!==void 0&&E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return y.mipmaps.length;else return 1}function C(E){let y=E.target;if(y.removeEventListener("dispose",C),G(y),y.isVideoTexture)h.delete(y)}function D(E){let y=E.target;y.removeEventListener("dispose",D),M(y)}function G(E){let y=i.get(E);if(y.__webglInit===void 0)return;let O=E.source,K=u.get(O);if(K){let ie=K[y.__cacheKey];if(ie.usedTimes--,ie.usedTimes===0)w(E);if(Object.keys(K).length===0)u.delete(O)}i.remove(E)}function w(E){let y=i.get(E);e.deleteTexture(y.__webglTexture);let O=E.source,K=u.get(O);delete K[y.__cacheKey],a.memory.textures--}function M(E){let y=i.get(E);if(E.depthTexture)E.depthTexture.dispose(),i.remove(E.depthTexture);if(E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let ie=0;ie<y.__webglFramebuffer[K].length;ie++)e.deleteFramebuffer(y.__webglFramebuffer[K][ie]);else e.deleteFramebuffer(y.__webglFramebuffer[K]);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)e.deleteFramebuffer(y.__webglFramebuffer[K]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)e.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let K=0;K<y.__webglColorRenderbuffer.length;K++)if(y.__webglColorRenderbuffer[K])e.deleteRenderbuffer(y.__webglColorRenderbuffer[K])}if(y.__webglDepthRenderbuffer)e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let O=E.textures;for(let K=0,ie=O.length;K<ie;K++){let Y=i.get(O[K]);if(Y.__webglTexture)e.deleteTexture(Y.__webglTexture),a.memory.textures--;i.remove(O[K])}i.remove(E)}let R=0;function W(){R=0}function H(){let E=R;if(E>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures);return R+=1,E}function V(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function te(E,y){let O=i.get(E);if(E.isVideoTexture)Ft(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(O,E,y);return}}else if(E.isExternalTexture)O.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+y)}function Z(E,y){let O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){fe(O,E,y);return}n.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+y)}function oe(E,y){let O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){fe(O,E,y);return}n.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+y)}function X(E,y){let O=i.get(E);if(E.version>0&&O.__version!==E.version){ue(O,E,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+y)}let ge={[Hh]:e.REPEAT,[Gh]:e.CLAMP_TO_EDGE,[Wh]:e.MIRRORED_REPEAT},Se={[Ts]:e.NEAREST,[Vh]:e.NEAREST_MIPMAP_NEAREST,[pr]:e.NEAREST_MIPMAP_LINEAR,[zi]:e.LINEAR,[Va]:e.LINEAR_MIPMAP_NEAREST,[As]:e.LINEAR_MIPMAP_LINEAR},Ve={[nu]:e.NEVER,[lu]:e.ALWAYS,[iu]:e.LESS,[mc]:e.LEQUAL,[su]:e.EQUAL,[ou]:e.GEQUAL,[ru]:e.GREATER,[au]:e.NOTEQUAL};function st(E,y){if(y.type===vi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===zi||y.magFilter===Va||y.magFilter===pr||y.magFilter===As||y.minFilter===zi||y.minFilter===Va||y.minFilter===pr||y.minFilter===As))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(E,e.TEXTURE_WRAP_S,ge[y.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,ge[y.wrapT]),E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)e.texParameteri(E,e.TEXTURE_WRAP_R,ge[y.wrapR]);if(e.texParameteri(E,e.TEXTURE_MAG_FILTER,Se[y.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,Se[y.minFilter]),y.compareFunction)e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,Ve[y.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ts)return;if(y.minFilter!==pr&&y.minFilter!==As)return;if(y.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Rt(E,y){let O=!1;if(E.__webglInit===void 0)E.__webglInit=!0,y.addEventListener("dispose",C);let K=y.source,ie=u.get(K);if(ie===void 0)ie={},u.set(K,ie);let Y=V(y);if(Y!==E.__cacheKey){if(ie[Y]===void 0)ie[Y]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,O=!0;ie[Y].usedTimes++;let Ee=ie[E.__cacheKey];if(Ee!==void 0){if(ie[E.__cacheKey].usedTimes--,Ee.usedTimes===0)w(y)}E.__cacheKey=Y,E.__webglTexture=ie[Y].texture}return O}function ot(E,y,O){return Math.floor(Math.floor(E/O)/y)}function Q(E,y,O,K){let Y=E.updateRanges;if(Y.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,O,K,y.data);else{Y.sort((re,_e)=>re.start-_e.start);let Ee=0;for(let re=1;re<Y.length;re++){let _e=Y[Ee],Le=Y[re],Re=_e.start+_e.count,ve=ot(Le.start,y.width,4),je=ot(_e.start,y.width,4);if(Le.start<=Re+1&&ve===je&&ot(Le.start+Le.count-1,y.width,4)===ve)_e.count=Math.max(_e.count,Le.start+Le.count-_e.start);else++Ee,Y[Ee]=Le}Y.length=Ee+1;let le=e.getParameter(e.UNPACK_ROW_LENGTH),Ce=e.getParameter(e.UNPACK_SKIP_PIXELS),We=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let re=0,_e=Y.length;re<_e;re++){let Le=Y[re],Re=Math.floor(Le.start/4),ve=Math.ceil(Le.count/4),je=Re%y.width,I=Math.floor(Re/y.width),pe=ve,de=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,je),e.pixelStorei(e.UNPACK_SKIP_ROWS,I),n.texSubImage2D(e.TEXTURE_2D,0,je,I,pe,1,O,K,y.data)}E.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,le),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ce),e.pixelStorei(e.UNPACK_SKIP_ROWS,We)}}function fe(E,y,O){let K=e.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)K=e.TEXTURE_2D_ARRAY;if(y.isData3DTexture)K=e.TEXTURE_3D;let ie=Rt(E,y),Y=y.source;n.bindTexture(K,E.__webglTexture,e.TEXTURE0+O);let Ee=i.get(Y);if(Y.version!==Ee.__version||ie===!0){n.activeTexture(e.TEXTURE0+O);let le=ft.getPrimaries(ft.workingColorSpace),Ce=y.colorSpace===Hi?null:ft.getPrimaries(y.colorSpace),We=y.colorSpace===Hi||le===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let re=v(y.image,!1,s.maxTextureSize);re=At(y,re);let _e=r.convert(y.format,y.colorSpace),Le=r.convert(y.type),Re=S(y.internalFormat,_e,Le,y.colorSpace,y.isVideoTexture);st(K,y);let ve,je=y.mipmaps,I=y.isVideoTexture!==!0,pe=Ee.__version===void 0||ie===!0,de=Y.dataReady,Te=N(y,re);if(y.isDepthTexture){if(Re=T(y.format===gr,y.type),pe)if(I)n.texStorage2D(e.TEXTURE_2D,1,Re,re.width,re.height);else n.texImage2D(e.TEXTURE_2D,0,Re,re.width,re.height,0,_e,Le,null)}else if(y.isDataTexture)if(je.length>0){if(I&&pe)n.texStorage2D(e.TEXTURE_2D,Te,Re,je[0].width,je[0].height);for(let se=0,ee=je.length;se<ee;se++)if(ve=je[se],I){if(de)n.texSubImage2D(e.TEXTURE_2D,se,0,0,ve.width,ve.height,_e,Le,ve.data)}else n.texImage2D(e.TEXTURE_2D,se,Re,ve.width,ve.height,0,_e,Le,ve.data);y.generateMipmaps=!1}else if(I){if(pe)n.texStorage2D(e.TEXTURE_2D,Te,Re,re.width,re.height);if(de)Q(y,re,_e,Le)}else n.texImage2D(e.TEXTURE_2D,0,Re,re.width,re.height,0,_e,Le,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(I&&pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Te,Re,je[0].width,je[0].height,re.depth);for(let se=0,ee=je.length;se<ee;se++)if(ve=je[se],y.format!==zn)if(_e!==null)if(I){if(de)if(y.layerUpdates.size>0){let xe=zc(ve.width,ve.height,y.format,y.type);for(let Ze of y.layerUpdates){let dt=ve.data.subarray(Ze*xe/ve.data.BYTES_PER_ELEMENT,(Ze+1)*xe/ve.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,Ze,ve.width,ve.height,1,_e,dt)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,ve.width,ve.height,re.depth,_e,ve.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,se,Re,ve.width,ve.height,re.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(I){if(de)n.texSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,ve.width,ve.height,re.depth,_e,Le,ve.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,se,Re,ve.width,ve.height,re.depth,0,_e,Le,ve.data)}else{if(I&&pe)n.texStorage2D(e.TEXTURE_2D,Te,Re,je[0].width,je[0].height);for(let se=0,ee=je.length;se<ee;se++)if(ve=je[se],y.format!==zn)if(_e!==null)if(I){if(de)n.compressedTexSubImage2D(e.TEXTURE_2D,se,0,0,ve.width,ve.height,_e,ve.data)}else n.compressedTexImage2D(e.TEXTURE_2D,se,Re,ve.width,ve.height,0,ve.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(I){if(de)n.texSubImage2D(e.TEXTURE_2D,se,0,0,ve.width,ve.height,_e,Le,ve.data)}else n.texImage2D(e.TEXTURE_2D,se,Re,ve.width,ve.height,0,_e,Le,ve.data)}else if(y.isDataArrayTexture)if(I){if(pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Te,Re,re.width,re.height,re.depth);if(de)if(y.layerUpdates.size>0){let se=zc(re.width,re.height,y.format,y.type);for(let ee of y.layerUpdates){let xe=re.data.subarray(ee*se/re.data.BYTES_PER_ELEMENT,(ee+1)*se/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ee,re.width,re.height,1,_e,Le,xe)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,_e,Le,re.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Re,re.width,re.height,re.depth,0,_e,Le,re.data);else if(y.isData3DTexture)if(I){if(pe)n.texStorage3D(e.TEXTURE_3D,Te,Re,re.width,re.height,re.depth);if(de)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,_e,Le,re.data)}else n.texImage3D(e.TEXTURE_3D,0,Re,re.width,re.height,re.depth,0,_e,Le,re.data);else if(y.isFramebufferTexture){if(pe)if(I)n.texStorage2D(e.TEXTURE_2D,Te,Re,re.width,re.height);else{let se=re.width,ee=re.height;for(let xe=0;xe<Te;xe++)n.texImage2D(e.TEXTURE_2D,xe,Re,se,ee,0,_e,Le,null),se>>=1,ee>>=1}}else if(je.length>0){if(I&&pe){let se=Pt(je[0]);n.texStorage2D(e.TEXTURE_2D,Te,Re,se.width,se.height)}for(let se=0,ee=je.length;se<ee;se++)if(ve=je[se],I){if(de)n.texSubImage2D(e.TEXTURE_2D,se,0,0,_e,Le,ve)}else n.texImage2D(e.TEXTURE_2D,se,Re,_e,Le,ve);y.generateMipmaps=!1}else if(I){if(pe){let se=Pt(re);n.texStorage2D(e.TEXTURE_2D,Te,Re,se.width,se.height)}if(de)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_e,Le,re)}else n.texImage2D(e.TEXTURE_2D,0,Re,_e,Le,re);if(p(y))f(K);if(Ee.__version=Y.version,y.onUpdate)y.onUpdate(y)}E.__version=y.version}function ue(E,y,O){if(y.image.length!==6)return;let K=Rt(E,y),ie=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+O);let Y=i.get(ie);if(ie.version!==Y.__version||K===!0){n.activeTexture(e.TEXTURE0+O);let Ee=ft.getPrimaries(ft.workingColorSpace),le=y.colorSpace===Hi?null:ft.getPrimaries(y.colorSpace),Ce=y.colorSpace===Hi||Ee===le?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let We=y.isCompressedTexture||y.image[0].isCompressedTexture,re=y.image[0]&&y.image[0].isDataTexture,_e=[];for(let ee=0;ee<6;ee++){if(!We&&!re)_e[ee]=v(y.image[ee],!0,s.maxCubemapSize);else _e[ee]=re?y.image[ee].image:y.image[ee];_e[ee]=At(y,_e[ee])}let Le=_e[0],Re=r.convert(y.format,y.colorSpace),ve=r.convert(y.type),je=S(y.internalFormat,Re,ve,y.colorSpace),I=y.isVideoTexture!==!0,pe=Y.__version===void 0||K===!0,de=ie.dataReady,Te=N(y,Le);st(e.TEXTURE_CUBE_MAP,y);let se;if(We){if(I&&pe)n.texStorage2D(e.TEXTURE_CUBE_MAP,Te,je,Le.width,Le.height);for(let ee=0;ee<6;ee++){se=_e[ee].mipmaps;for(let xe=0;xe<se.length;xe++){let Ze=se[xe];if(y.format!==zn)if(Re!==null)if(I){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,0,0,Ze.width,Ze.height,Re,Ze.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,je,Ze.width,Ze.height,0,Ze.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(I){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,0,0,Ze.width,Ze.height,Re,ve,Ze.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,je,Ze.width,Ze.height,0,Re,ve,Ze.data)}}}else{if(se=y.mipmaps,I&&pe){if(se.length>0)Te++;let ee=Pt(_e[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Te,je,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(re){if(I){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,_e[ee].width,_e[ee].height,Re,ve,_e[ee].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,je,_e[ee].width,_e[ee].height,0,Re,ve,_e[ee].data);for(let xe=0;xe<se.length;xe++){let dt=se[xe].image[ee].image;if(I){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,0,0,dt.width,dt.height,Re,ve,dt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,je,dt.width,dt.height,0,Re,ve,dt.data)}}else{if(I){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Re,ve,_e[ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,je,Re,ve,_e[ee]);for(let xe=0;xe<se.length;xe++){let Ze=se[xe];if(I){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,0,0,Re,ve,Ze.image[ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,je,Re,ve,Ze.image[ee])}}}if(p(y))f(e.TEXTURE_CUBE_MAP);if(Y.__version=ie.version,y.onUpdate)y.onUpdate(y)}E.__version=y.version}function Pe(E,y,O,K,ie,Y){let Ee=r.convert(O.format,O.colorSpace),le=r.convert(O.type),Ce=S(O.internalFormat,Ee,le,O.colorSpace),We=i.get(y),re=i.get(O);if(re.__renderTarget=y,!We.__hasExternalTextures){let _e=Math.max(1,y.width>>Y),Le=Math.max(1,y.height>>Y);if(ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY)n.texImage3D(ie,Y,Ce,_e,Le,y.depth,0,Ee,le,null);else n.texImage2D(ie,Y,Ce,_e,Le,0,Ee,le,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,E),Be(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,ie,re.__webglTexture,0,Ne(y));else if(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,K,ie,re.__webglTexture,Y);n.bindFramebuffer(e.FRAMEBUFFER,null)}function qe(E,y,O){if(e.bindRenderbuffer(e.RENDERBUFFER,E),y.depthBuffer){let K=y.depthTexture,ie=K&&K.isDepthTexture?K.type:null,Y=T(y.stencilBuffer,ie),Ee=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=Ne(y);if(Be(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le,Y,y.width,y.height);else if(O)e.renderbufferStorageMultisample(e.RENDERBUFFER,le,Y,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,Y,y.width,y.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,E)}else{let K=y.textures;for(let ie=0;ie<K.length;ie++){let Y=K[ie],Ee=r.convert(Y.format,Y.colorSpace),le=r.convert(Y.type),Ce=S(Y.internalFormat,Ee,le,Y.colorSpace),We=Ne(y);if(O&&Be(y)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,We,Ce,y.width,y.height);else if(Be(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,We,Ce,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,Ce,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ye(E,y){if(y&&y.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(y.depthTexture);if(K.__renderTarget=y,!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0;te(y.depthTexture,0);let ie=K.__webglTexture,Y=Ne(y);if(y.depthTexture.format===$a)if(Be(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0);else if(y.depthTexture.format===gr)if(Be(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0);else throw Error("Unknown depthTexture format")}function Dt(E){let y=i.get(E),O=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(K){let ie=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",ie)};K.addEventListener("dispose",ie),y.__depthDisposeCallback=ie}y.__boundDepthTexture=K}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw Error("target.depthTexture not supported in Cube render targets");let K=E.texture.mipmaps;if(K&&K.length>0)Ye(y.__webglFramebuffer[0],E);else Ye(y.__webglFramebuffer,E)}else if(O){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=e.createRenderbuffer(),qe(y.__webglDepthbuffer[K],E,!1);else{let ie=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[K];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,Y)}}else{let K=E.texture.mipmaps;if(K&&K.length>0)n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),qe(y.__webglDepthbuffer,E,!1);else{let ie=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,Y)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function A(E,y,O){let K=i.get(E);if(y!==void 0)Pe(K.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(O!==void 0)Dt(E)}function _t(E){let y=E.texture,O=i.get(E),K=i.get(y);E.addEventListener("dispose",D);let ie=E.textures,Y=E.isWebGLCubeRenderTarget===!0,Ee=ie.length>1;if(!Ee){if(K.__webglTexture===void 0)K.__webglTexture=e.createTexture();K.__version=y.version,a.memory.textures++}if(Y){O.__webglFramebuffer=[];for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[le]=[];for(let Ce=0;Ce<y.mipmaps.length;Ce++)O.__webglFramebuffer[le][Ce]=e.createFramebuffer()}else O.__webglFramebuffer[le]=e.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let le=0;le<y.mipmaps.length;le++)O.__webglFramebuffer[le]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let le=0,Ce=ie.length;le<Ce;le++){let We=i.get(ie[le]);if(We.__webglTexture===void 0)We.__webglTexture=e.createTexture(),a.memory.textures++}if(E.samples>0&&Be(E)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let le=0;le<ie.length;le++){let Ce=ie[le];O.__webglColorRenderbuffer[le]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[le]);let We=r.convert(Ce.format,Ce.colorSpace),re=r.convert(Ce.type),_e=S(Ce.internalFormat,We,re,Ce.colorSpace,E.isXRRenderTarget===!0),Le=Ne(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,Le,_e,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,O.__webglColorRenderbuffer[le])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer)O.__webglDepthRenderbuffer=e.createRenderbuffer(),qe(O.__webglDepthRenderbuffer,E,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){n.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),st(e.TEXTURE_CUBE_MAP,y);for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)Pe(O.__webglFramebuffer[le][Ce],E,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce);else Pe(O.__webglFramebuffer[le],E,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);if(p(y))f(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(Ee){for(let le=0,Ce=ie.length;le<Ce;le++){let We=ie[le],re=i.get(We),_e=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)_e=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(_e,re.__webglTexture),st(_e,We),Pe(O.__webglFramebuffer,E,We,e.COLOR_ATTACHMENT0+le,_e,0),p(We))f(_e)}n.unbindTexture()}else{let le=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)le=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(le,K.__webglTexture),st(le,y),y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)Pe(O.__webglFramebuffer[Ce],E,y,e.COLOR_ATTACHMENT0,le,Ce);else Pe(O.__webglFramebuffer,E,y,e.COLOR_ATTACHMENT0,le,0);if(p(y))f(le);n.unbindTexture()}if(E.depthBuffer)Dt(E)}function Ke(E){let y=E.textures;for(let O=0,K=y.length;O<K;O++){let ie=y[O];if(p(ie)){let Y=P(E),Ee=i.get(ie).__webglTexture;n.bindTexture(Y,Ee),f(Y),n.unbindTexture()}}}let Ge=[],we=[];function Mt(E){if(E.samples>0){if(Be(E)===!1){let{textures:y,width:O,height:K}=E,ie=e.COLOR_BUFFER_BIT,Y=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=i.get(E),le=y.length>1;if(le)for(let We=0;We<y.length;We++)n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+We,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+We,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Ce=E.texture.mipmaps;if(Ce&&Ce.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let We=0;We<y.length;We++){if(E.resolveDepthBuffer){if(E.depthBuffer)ie|=e.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)ie|=e.STENCIL_BUFFER_BIT}if(le){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[We]);let re=i.get(y[We]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,re,0)}if(e.blitFramebuffer(0,0,O,K,0,0,O,K,ie,e.NEAREST),l===!0){if(Ge.length=0,we.length=0,Ge.push(e.COLOR_ATTACHMENT0+We),E.depthBuffer&&E.resolveDepthBuffer===!1)Ge.push(Y),we.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,we);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ge)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),le)for(let We=0;We<y.length;We++){n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+We,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[We]);let re=i.get(y[We]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+We,e.TEXTURE_2D,re,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function Ne(E){return Math.min(s.maxSamples,E.samples)}function Be(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ft(E){let y=a.render.frame;if(h.get(E)!==y)h.set(E,y),E.update()}function At(E,y){let{colorSpace:O,format:K,type:ie}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return y;if(O!==yr&&O!==Hi)if(ft.getTransfer(O)===Et){if(K!==zn||ie!==_i)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",O);return y}function Pt(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)c.width=E.displayWidth,c.height=E.displayHeight;else c.width=E.width,c.height=E.height;return c}this.allocateTextureUnit=H,this.resetTextureUnits=W,this.setTexture2D=te,this.setTexture2DArray=Z,this.setTexture3D=oe,this.setTextureCube=X,this.rebindTextures=A,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Be}function h_(e,t){function n(i,s=Hi){let r,a=ft.getTransfer(s);if(i===_i)return e.UNSIGNED_BYTE;if(i===Ul)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Fl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===qh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Yh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===$h)return e.BYTE;if(i===Xh)return e.SHORT;if(i===fr)return e.UNSIGNED_SHORT;if(i===Nl)return e.INT;if(i===Cs)return e.UNSIGNED_INT;if(i===vi)return e.FLOAT;if(i===mr)return e.HALF_FLOAT;if(i===Zh)return e.ALPHA;if(i===Jh)return e.RGB;if(i===zn)return e.RGBA;if(i===$a)return e.DEPTH_COMPONENT;if(i===gr)return e.DEPTH_STENCIL;if(i===Kh)return e.RED;if(i===kl)return e.RED_INTEGER;if(i===jh)return e.RG;if(i===Ol)return e.RG_INTEGER;if(i===Bl)return e.RGBA_INTEGER;if(i===Xa||i===qa||i===Ya||i===Za)if(a===Et)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zl||i===Hl||i===Gl||i===Wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vl||i===$l||i===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vl||i===$l)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ql||i===Yl||i===Zl||i===Jl||i===Kl||i===jl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ql)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ql)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ec)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ac)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===lc||i===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===oc)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dc||i===hc||i===uc||i===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Rs)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var u_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`;class Ju{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new so(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Hn({vertexShader:u_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new on(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ku extends bi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,g=null,b=typeof XRWebGLBinding<"u",v=new Ju,p={},f=t.getContextAttributes(),P=null,S=null,T=[],N=[],C=new at,D=null,G=new Qt;G.viewport=new xt;let w=new Qt;w.viewport=new xt;let M=[G,w],R=new kc,W=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let fe=T[Q];if(fe===void 0)fe=new Sr,T[Q]=fe;return fe.getTargetRaySpace()},this.getControllerGrip=function(Q){let fe=T[Q];if(fe===void 0)fe=new Sr,T[Q]=fe;return fe.getGripSpace()},this.getHand=function(Q){let fe=T[Q];if(fe===void 0)fe=new Sr,T[Q]=fe;return fe.getHandSpace()};function V(Q){let fe=N.indexOf(Q.inputSource);if(fe===-1)return;let ue=T[fe];if(ue!==void 0)ue.update(Q.inputSource,Q.frame,l||r),ue.dispatchEvent({type:Q.type,data:Q.inputSource})}function te(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",te),i.removeEventListener("inputsourceschange",Z);for(let Q=0;Q<T.length;Q++){let fe=N[Q];if(fe===null)continue;N[Q]=null,T[Q].disconnect(fe)}W=null,H=null,v.reset();for(let Q in p)delete p[Q];e.setRenderTarget(P),u=null,d=null,h=null,i=null,S=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){if(s=Q,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){if(a=Q,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&b)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(P=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",te),i.addEventListener("inputsourceschange",Z),f.xrCompatible!==!0)await t.makeXRCompatible();if(D=e.getPixelRatio(),e.getSize(C),!(b&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ue={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new ei(u.framebufferWidth,u.framebufferHeight,{format:zn,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ue=null,Pe=null,qe=null;if(f.depth)qe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=f.stencil?gr:$a,Pe=f.stencil?Rs:Cs;let Ye={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ye),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new ei(d.textureWidth,d.textureHeight,{format:zn,type:_i,depthTexture:new io(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),ot.setContext(i),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(Q){for(let fe=0;fe<Q.removed.length;fe++){let ue=Q.removed[fe],Pe=N.indexOf(ue);if(Pe>=0)N[Pe]=null,T[Pe].disconnect(ue)}for(let fe=0;fe<Q.added.length;fe++){let ue=Q.added[fe],Pe=N.indexOf(ue);if(Pe===-1){for(let Ye=0;Ye<T.length;Ye++)if(Ye>=N.length){N.push(ue),Pe=Ye;break}else if(N[Ye]===null){N[Ye]=ue,Pe=Ye;break}if(Pe===-1)break}let qe=T[Pe];if(qe)qe.connect(ue)}}let oe=new k,X=new k;function ge(Q,fe,ue){oe.setFromMatrixPosition(fe.matrixWorld),X.setFromMatrixPosition(ue.matrixWorld);let Pe=oe.distanceTo(X),qe=fe.projectionMatrix.elements,Ye=ue.projectionMatrix.elements,Dt=qe[14]/(qe[10]-1),A=qe[14]/(qe[10]+1),_t=(qe[9]+1)/qe[5],Ke=(qe[9]-1)/qe[5],Ge=(qe[8]-1)/qe[0],we=(Ye[8]+1)/Ye[0],Mt=Dt*Ge,Ne=Dt*we,Be=Pe/(-Ge+we),Ft=Be*-Ge;if(fe.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ft),Q.translateZ(Be),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),qe[10]===-1)Q.projectionMatrix.copy(fe.projectionMatrix),Q.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let At=Dt+Be,Pt=A+Be,E=Mt-Ft,y=Ne+(Pe-Ft),O=_t*A/Pt*At,K=Ke*A/Pt*At;Q.projectionMatrix.makePerspective(E,y,O,K,At,Pt),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Se(Q,fe){if(fe===null)Q.matrixWorld.copy(Q.matrix);else Q.matrixWorld.multiplyMatrices(fe.matrixWorld,Q.matrix);Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let{near:fe,far:ue}=Q;if(v.texture!==null){if(v.depthNear>0)fe=v.depthNear;if(v.depthFar>0)ue=v.depthFar}if(R.near=w.near=G.near=fe,R.far=w.far=G.far=ue,W!==R.near||H!==R.far)i.updateRenderState({depthNear:R.near,depthFar:R.far}),W=R.near,H=R.far;R.layers.mask=Q.layers.mask|6,G.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let Pe=Q.parent,qe=R.cameras;Se(R,Pe);for(let Ye=0;Ye<qe.length;Ye++)Se(qe[Ye],Pe);if(qe.length===2)ge(R,G,w);else R.projectionMatrix.copy(G.projectionMatrix);Ve(Q,R,Pe)};function Ve(Q,fe,ue){if(ue===null)Q.matrix.copy(fe.matrixWorld);else Q.matrix.copy(ue.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(fe.matrixWorld);if(Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(fe.projectionMatrix),Q.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Q.isPerspectiveCamera)Q.fov=Na*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1}this.getCamera=function(){return R},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(Q){if(o=Q,d!==null)d.fixedFoveation=Q;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=Q},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)},this.getCameraTexture=function(Q){return p[Q]};let st=null;function Rt(Q,fe){if(c=fe.getViewerPose(l||r),g=fe,c!==null){let ue=c.views;if(u!==null)e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S);let Pe=!1;if(ue.length!==R.cameras.length)R.cameras.length=0,Pe=!0;for(let A=0;A<ue.length;A++){let _t=ue[A],Ke=null;if(u!==null)Ke=u.getViewport(_t);else{let we=h.getViewSubImage(d,_t);if(Ke=we.viewport,A===0)e.setRenderTargetTextures(S,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(S)}let Ge=M[A];if(Ge===void 0)Ge=new Qt,Ge.layers.enable(A),Ge.viewport=new xt,M[A]=Ge;if(Ge.matrix.fromArray(_t.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(_t.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),A===0)R.matrix.copy(Ge.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale);if(Pe===!0)R.cameras.push(Ge)}let qe=i.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let A=h.getDepthInformation(ue[0]);if(A&&A.isValid&&A.texture)v.init(A,i.renderState)}if(qe&&qe.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let A=0;A<ue.length;A++){let _t=ue[A].camera;if(_t){let Ke=p[_t];if(!Ke)Ke=new so,p[_t]=Ke;let Ge=h.getCameraImage(_t);Ke.sourceTexture=Ge}}}}for(let ue=0;ue<T.length;ue++){let Pe=N[ue],qe=T[ue];if(Pe!==null&&qe!==void 0)qe.update(Pe,fe,l||r)}if(st)st(Q,fe);if(fe.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:fe});g=null}let ot=new zu;ot.setAnimationLoop(Rt),this.setAnimationLoop=function(Q){st=Q},this.dispose=function(){}}}var Yi=new Un,f_=new Tt;function m_(e,t){function n(p,f){if(p.matrixAutoUpdate===!0)p.updateMatrix();f.value.copy(p.matrix)}function i(p,f){if(f.color.getRGB(p.fogColor.value,Sc(e)),f.isFog)p.fogNear.value=f.near,p.fogFar.value=f.far;else if(f.isFogExp2)p.fogDensity.value=f.density}function s(p,f,P,S,T){if(f.isMeshBasicMaterial)r(p,f);else if(f.isMeshLambertMaterial)r(p,f);else if(f.isMeshToonMaterial)r(p,f),d(p,f);else if(f.isMeshPhongMaterial)r(p,f),h(p,f);else if(f.isMeshStandardMaterial){if(r(p,f),u(p,f),f.isMeshPhysicalMaterial)g(p,f,T)}else if(f.isMeshMatcapMaterial)r(p,f),b(p,f);else if(f.isMeshDepthMaterial)r(p,f);else if(f.isMeshDistanceMaterial)r(p,f),v(p,f);else if(f.isMeshNormalMaterial)r(p,f);else if(f.isLineBasicMaterial){if(a(p,f),f.isLineDashedMaterial)o(p,f)}else if(f.isPointsMaterial)l(p,f,P,S);else if(f.isSpriteMaterial)c(p,f);else if(f.isShadowMaterial)p.color.value.copy(f.color),p.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(p,f){if(p.opacity.value=f.opacity,f.color)p.diffuse.value.copy(f.color);if(f.emissive)p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.bumpMap){if(p.bumpMap.value=f.bumpMap,n(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Sn)p.bumpScale.value*=-1}if(f.normalMap){if(p.normalMap.value=f.normalMap,n(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Sn)p.normalScale.value.negate()}if(f.displacementMap)p.displacementMap.value=f.displacementMap,n(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias;if(f.emissiveMap)p.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,p.emissiveMapTransform);if(f.specularMap)p.specularMap.value=f.specularMap,n(f.specularMap,p.specularMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest;let P=t.get(f),{envMap:S,envMapRotation:T}=P;if(S){if(p.envMap.value=S,Yi.copy(T),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)Yi.y*=-1,Yi.z*=-1;p.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(Yi)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio}if(f.lightMap)p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,p.lightMapTransform);if(f.aoMap)p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,p.aoMapTransform)}function a(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map)p.map.value=f.map,n(f.map,p.mapTransform)}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,P,S){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*P,p.scale.value=S*0.5,f.map)p.map.value=f.map,n(f.map,p.uvTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function c(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,0.0001)}function d(p,f){if(f.gradientMap)p.gradientMap.value=f.gradientMap}function u(p,f){if(p.metalness.value=f.metalness,f.metalnessMap)p.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=f.roughness,f.roughnessMap)p.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,p.roughnessMapTransform);if(f.envMap)p.envMapIntensity.value=f.envMapIntensity}function g(p,f,P){if(p.ior.value=f.ior,f.sheen>0){if(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)p.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,p.sheenColorMapTransform);if(f.sheenRoughnessMap)p.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)p.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,p.clearcoatMapTransform);if(f.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(p.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Sn)p.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)p.dispersion.value=f.dispersion;if(f.iridescence>0){if(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap)p.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,p.iridescenceMapTransform);if(f.iridescenceThicknessMap)p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(f.transmission>0){if(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=P.texture,p.transmissionSamplerSize.value.set(P.width,P.height),f.transmissionMap)p.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=f.thickness,f.thicknessMap)p.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)p.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap)p.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,p.specularColorMapTransform);if(f.specularIntensityMap)p.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,p.specularIntensityMapTransform)}function b(p,f){if(f.matcap)p.matcap.value=f.matcap}function v(p,f){let P=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(P.matrixWorld),p.nearDistance.value=P.shadow.camera.near,p.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function g_(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(P,S){let T=S.program;i.uniformBlockBinding(P,T)}function c(P,S){let T=s[P.id];if(T===void 0)b(P),T=h(P),s[P.id]=T,P.addEventListener("dispose",p);let N=S.program;i.updateUBOMapping(P,N);let C=t.render.frame;if(r[P.id]!==C)u(P),r[P.id]=C}function h(P){let S=d();P.__bindingPointIndex=S;let T=e.createBuffer(),{__size:N,usage:C}=P;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,N,C),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,S,T),T}function d(){for(let P=0;P<o;P++)if(a.indexOf(P)===-1)return a.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(P){let S=s[P.id],{uniforms:T,__cache:N}=P;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let C=0,D=T.length;C<D;C++){let G=Array.isArray(T[C])?T[C]:[T[C]];for(let w=0,M=G.length;w<M;w++){let R=G[w];if(g(R,C,w,N)===!0){let W=R.__offset,H=Array.isArray(R.value)?R.value:[R.value],V=0;for(let te=0;te<H.length;te++){let Z=H[te],oe=v(Z);if(typeof Z==="number"||typeof Z==="boolean")R.__data[0]=Z,e.bufferSubData(e.UNIFORM_BUFFER,W+V,R.__data);else if(Z.isMatrix3)R.__data[0]=Z.elements[0],R.__data[1]=Z.elements[1],R.__data[2]=Z.elements[2],R.__data[3]=0,R.__data[4]=Z.elements[3],R.__data[5]=Z.elements[4],R.__data[6]=Z.elements[5],R.__data[7]=0,R.__data[8]=Z.elements[6],R.__data[9]=Z.elements[7],R.__data[10]=Z.elements[8],R.__data[11]=0;else Z.toArray(R.__data,V),V+=oe.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,W,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(P,S,T,N){let C=P.value,D=S+"_"+T;if(N[D]===void 0){if(typeof C==="number"||typeof C==="boolean")N[D]=C;else N[D]=C.clone();return!0}else{let G=N[D];if(typeof C==="number"||typeof C==="boolean"){if(G!==C)return N[D]=C,!0}else if(G.equals(C)===!1)return G.copy(C),!0}return!1}function b(P){let S=P.uniforms,T=0,N=16;for(let D=0,G=S.length;D<G;D++){let w=Array.isArray(S[D])?S[D]:[S[D]];for(let M=0,R=w.length;M<R;M++){let W=w[M],H=Array.isArray(W.value)?W.value:[W.value];for(let V=0,te=H.length;V<te;V++){let Z=H[V],oe=v(Z),X=T%N,ge=X%oe.boundary,Se=X+ge;if(T+=ge,Se!==0&&N-Se<oe.storage)T+=N-Se;W.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=T,T+=oe.storage}}}let C=T%N;if(C>0)T+=N-C;return P.__size=T,P.__cache={},this}function v(P){let S={boundary:0,storage:0};if(typeof P==="number"||typeof P==="boolean")S.boundary=4,S.storage=4;else if(P.isVector2)S.boundary=8,S.storage=8;else if(P.isVector3||P.isColor)S.boundary=16,S.storage=12;else if(P.isVector4)S.boundary=16,S.storage=16;else if(P.isMatrix3)S.boundary=48,S.storage=48;else if(P.isMatrix4)S.boundary=64,S.storage=64;else if(P.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P);return S}function p(P){let S=P.target;S.removeEventListener("dispose",p);let T=a.indexOf(S.__bindingPointIndex);a.splice(T,1),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let P in s)e.deleteBuffer(s[P]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class Zc{constructor(e={}){let{canvas:t=cu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let g=new Uint32Array(4),b=new Int32Array(4),v=null,p=null,f=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,T=!1;this._outputColorSpace=xi;let N=0,C=0,D=null,G=-1,w=null,M=new xt,R=new xt,W=null,H=new rt(0),V=0,{width:te,height:Z}=t,oe=1,X=null,ge=null,Se=new xt(0,0,te,Z),Ve=new xt(0,0,te,Z),st=!1,Rt=new wr,ot=!1,Q=!1,fe=new Tt,ue=new k,Pe=new xt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function Dt(){return D===null?oe:1}let A=n;function _t(x,U){return t.getContext(x,U)}try{let x={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${lh}`);if(t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",Te,!1),A===null){if(A=_t("webgl2",x),A===null)if(_t("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Ke,Ge,we,Mt,Ne,Be,Ft,At,Pt,E,y,O,K,ie,Y,Ee,le,Ce,We,re,_e,Le,Re,ve;function je(){if(Ke=new N0(A),Ke.init(),Le=new h_(A,Ke),Ge=new A0(A,Ke,e,Le),we=new c_(A,Ke),Ge.reversedDepthBuffer&&d)we.buffers.depth.setReversed(!0);Mt=new k0(A),Ne=new Jy,Be=new d_(A,Ke,we,Ne,Ge,Le,Mt),Ft=new R0(S),At=new D0(S),Pt=new Wf(A),Re=new E0(A,Pt),E=new U0(A,Pt,Mt,Re),y=new B0(A,E,Pt,Mt),We=new O0(A,Ge,Be),Ee=new C0(Ne),O=new Zy(S,Ft,At,Ke,Ge,Re,Ee),K=new m_(S,Ne),ie=new jy,Y=new s_(Ke),Ce=new w0(S,Ft,At,we,y,u,o),le=new o_(S,y,Ge),ve=new g_(A,Mt,Ge,we),re=new T0(A,Ke,Mt),_e=new F0(A,Ke,Mt),Mt.programs=O.programs,S.capabilities=Ge,S.extensions=Ke,S.properties=Ne,S.renderLists=ie,S.shadowMap=le,S.state=we,S.info=Mt}je();let I=new Ku(S,A);this.xr=I,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let x=Ke.get("WEBGL_lose_context");if(x)x.loseContext()},this.forceContextRestore=function(){let x=Ke.get("WEBGL_lose_context");if(x)x.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(x){if(x===void 0)return;oe=x,this.setSize(te,Z,!1)},this.getSize=function(x){return x.set(te,Z)},this.setSize=function(x,U,B=!0){if(I.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(te=x,Z=U,t.width=Math.floor(x*oe),t.height=Math.floor(U*oe),B===!0)t.style.width=x+"px",t.style.height=U+"px";this.setViewport(0,0,x,U)},this.getDrawingBufferSize=function(x){return x.set(te*oe,Z*oe).floor()},this.setDrawingBufferSize=function(x,U,B){te=x,Z=U,oe=B,t.width=Math.floor(x*B),t.height=Math.floor(U*B),this.setViewport(0,0,x,U)},this.getCurrentViewport=function(x){return x.copy(M)},this.getViewport=function(x){return x.copy(Se)},this.setViewport=function(x,U,B,z){if(x.isVector4)Se.set(x.x,x.y,x.z,x.w);else Se.set(x,U,B,z);we.viewport(M.copy(Se).multiplyScalar(oe).round())},this.getScissor=function(x){return x.copy(Ve)},this.setScissor=function(x,U,B,z){if(x.isVector4)Ve.set(x.x,x.y,x.z,x.w);else Ve.set(x,U,B,z);we.scissor(R.copy(Ve).multiplyScalar(oe).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(x){we.setScissorTest(st=x)},this.setOpaqueSort=function(x){X=x},this.setTransparentSort=function(x){ge=x},this.getClearColor=function(x){return x.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(x=!0,U=!0,B=!0){let z=0;if(x){let F=!1;if(D!==null){let ae=D.texture.format;F=ae===Bl||ae===Ol||ae===kl}if(F){let ae=D.texture.type,ce=ae===_i||ae===Cs||ae===fr||ae===Rs||ae===Ul||ae===Fl,Me=Ce.getClearColor(),be=Ce.getClearAlpha(),{r:Fe,g:He,b:De}=Me;if(ce)g[0]=Fe,g[1]=He,g[2]=De,g[3]=be,A.clearBufferuiv(A.COLOR,0,g);else b[0]=Fe,b[1]=He,b[2]=De,b[3]=be,A.clearBufferiv(A.COLOR,0,b)}else z|=A.COLOR_BUFFER_BIT}if(U)z|=A.DEPTH_BUFFER_BIT;if(B)z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ce.dispose(),ie.dispose(),Y.dispose(),Ne.dispose(),Ft.dispose(),At.dispose(),y.dispose(),Re.dispose(),ve.dispose(),O.dispose(),I.dispose(),I.removeEventListener("sessionstart",Gt),I.removeEventListener("sessionend",gn),yn.stop()};function pe(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let x=Mt.autoReset,U=le.enabled,B=le.autoUpdate,z=le.needsUpdate,F=le.type;je(),Mt.autoReset=x,le.enabled=U,le.autoUpdate=B,le.needsUpdate=z,le.type=F}function Te(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function se(x){let U=x.target;U.removeEventListener("dispose",se),ee(U)}function ee(x){xe(x),Ne.remove(x)}function xe(x){let U=Ne.get(x).programs;if(U!==void 0){if(U.forEach(function(B){O.releaseProgram(B)}),x.isShaderMaterial)O.releaseShaderCache(x)}}this.renderBufferDirect=function(x,U,B,z,F,ae){if(U===null)U=qe;let ce=F.isMesh&&F.matrixWorld.determinant()<0,Me=Ko(x,U,B,z,F);we.setMaterial(z,ce);let be=B.index,Fe=1;if(z.wireframe===!0){if(be=E.getWireframeAttribute(B),be===void 0)return;Fe=2}let He=B.drawRange,De=B.attributes.position,it=He.start*Fe,ut=(He.start+He.count)*Fe;if(ae!==null)it=Math.max(it,ae.start*Fe),ut=Math.min(ut,(ae.start+ae.count)*Fe);if(be!==null)it=Math.max(it,0),ut=Math.min(ut,be.count);else if(De!==void 0&&De!==null)it=Math.max(it,0),ut=Math.min(ut,De.count);let wt=ut-it;if(wt<0||wt===1/0)return;Re.setup(F,z,Me,B,be);let St,yt=re;if(be!==null)St=Pt.get(be),yt=_e,yt.setIndex(St);if(F.isMesh)if(z.wireframe===!0)we.setLineWidth(z.wireframeLinewidth*Dt()),yt.setMode(A.LINES);else yt.setMode(A.TRIANGLES);else if(F.isLine){let ke=z.linewidth;if(ke===void 0)ke=1;if(we.setLineWidth(ke*Dt()),F.isLineSegments)yt.setMode(A.LINES);else if(F.isLineLoop)yt.setMode(A.LINE_LOOP);else yt.setMode(A.LINE_STRIP)}else if(F.isPoints)yt.setMode(A.POINTS);else if(F.isSprite)yt.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(!Ke.get("WEBGL_multi_draw")){let{_multiDrawStarts:ke,_multiDrawCounts:pt,_multiDrawCount:lt}=F,Wt=be?Pt.get(be).bytesPerElement:1,vn=Ne.get(z).currentProgram.getUniforms();for(let Xt=0;Xt<lt;Xt++)vn.setValue(A,"_gl_DrawID",Xt),yt.render(ke[Xt]/Wt,pt[Xt])}else yt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)yt.renderInstances(it,wt,F.count);else if(B.isInstancedBufferGeometry){let ke=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,pt=Math.min(B.instanceCount,ke);yt.renderInstances(it,wt,pt)}else yt.render(it,wt)};function Ze(x,U,B){if(x.transparent===!0&&x.side===un&&x.forceSinglePass===!1)x.side=Sn,x.needsUpdate=!0,ci(x,U,B),x.side=Ss,x.needsUpdate=!0,ci(x,U,B),x.side=un;else ci(x,U,B)}this.compile=function(x,U,B=null){if(B===null)B=x;if(p=Y.get(B),p.init(U),P.push(p),B.traverseVisible(function(F){if(F.isLight&&F.layers.test(U.layers)){if(p.pushLight(F),F.castShadow)p.pushShadow(F)}}),x!==B)x.traverseVisible(function(F){if(F.isLight&&F.layers.test(U.layers)){if(p.pushLight(F),F.castShadow)p.pushShadow(F)}});p.setupLights();let z=new Set;return x.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ae=F.material;if(ae)if(Array.isArray(ae))for(let ce=0;ce<ae.length;ce++){let Me=ae[ce];Ze(Me,B,F),z.add(Me)}else Ze(ae,B,F),z.add(ae)}),p=P.pop(),z},this.compileAsync=function(x,U,B=null){let z=this.compile(x,U,B);return new Promise((F)=>{function ae(){if(z.forEach(function(ce){if(Ne.get(ce).currentProgram.isReady())z.delete(ce)}),z.size===0){F(x);return}setTimeout(ae,10)}if(Ke.get("KHR_parallel_shader_compile")!==null)ae();else setTimeout(ae,10)})};let dt=null;function ht(x){if(dt)dt(x)}function Gt(){yn.stop()}function gn(){yn.start()}let yn=new zu;if(yn.setAnimationLoop(ht),typeof self<"u")yn.setContext(self);this.setAnimationLoop=function(x){dt=x,I.setAnimationLoop(x),x===null?yn.stop():yn.start()},I.addEventListener("sessionstart",Gt),I.addEventListener("sessionend",gn),this.render=function(x,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(x.matrixWorldAutoUpdate===!0)x.updateMatrixWorld();if(U.parent===null&&U.matrixWorldAutoUpdate===!0)U.updateMatrixWorld();if(I.enabled===!0&&I.isPresenting===!0){if(I.cameraAutoUpdate===!0)I.updateCamera(U);U=I.getCamera()}if(x.isScene===!0)x.onBeforeRender(S,x,U,D);if(p=Y.get(x,P.length),p.init(U),P.push(p),fe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Rt.setFromProjectionMatrix(fe,yc,U.reversedDepth),Q=this.localClippingEnabled,ot=Ee.init(this.clippingPlanes,Q),v=ie.get(x,f.length),v.init(),f.push(v),I.enabled===!0&&I.isPresenting===!0){let ae=S.xr.getDepthSensingMesh();if(ae!==null)_n(ae,U,-1/0,S.sortObjects)}if(_n(x,U,0,S.sortObjects),v.finish(),S.sortObjects===!0)v.sort(X,ge);if(Ye=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,Ye)Ce.addToRenderList(v,x);if(this.info.render.frame++,ot===!0)Ee.beginShadows();let B=p.state.shadowsArray;if(le.render(B,x,U),ot===!0)Ee.endShadows();if(this.info.autoReset===!0)this.info.reset();let z=v.opaque,F=v.transmissive;if(p.setupLights(),U.isArrayCamera){let ae=U.cameras;if(F.length>0)for(let ce=0,Me=ae.length;ce<Me;ce++){let be=ae[ce];la(z,F,x,be)}if(Ye)Ce.render(x);for(let ce=0,Me=ae.length;ce<Me;ce++){let be=ae[ce];oa(v,x,be,be.viewport)}}else{if(F.length>0)la(z,F,x,U);if(Ye)Ce.render(x);oa(v,x,U)}if(D!==null&&C===0)Be.updateMultisampleRenderTarget(D),Be.updateRenderTargetMipmap(D);if(x.isScene===!0)x.onAfterRender(S,x,U);if(Re.resetDefaultState(),G=-1,w=null,P.pop(),P.length>0){if(p=P[P.length-1],ot===!0)Ee.setGlobalState(S.clippingPlanes,p.state.camera)}else p=null;if(f.pop(),f.length>0)v=f[f.length-1];else v=null};function _n(x,U,B,z){if(x.visible===!1)return;if(x.layers.test(U.layers)){if(x.isGroup)B=x.renderOrder;else if(x.isLOD){if(x.autoUpdate===!0)x.update(U)}else if(x.isLight){if(p.pushLight(x),x.castShadow)p.pushShadow(x)}else if(x.isSprite){if(!x.frustumCulled||Rt.intersectsSprite(x)){if(z)Pe.setFromMatrixPosition(x.matrixWorld).applyMatrix4(fe);let ce=y.update(x),Me=x.material;if(Me.visible)v.push(x,ce,Me,B,Pe.z,null)}}else if(x.isMesh||x.isLine||x.isPoints){if(!x.frustumCulled||Rt.intersectsObject(x)){let ce=y.update(x),Me=x.material;if(z){if(x.boundingSphere!==void 0){if(x.boundingSphere===null)x.computeBoundingSphere();Pe.copy(x.boundingSphere.center)}else{if(ce.boundingSphere===null)ce.computeBoundingSphere();Pe.copy(ce.boundingSphere.center)}Pe.applyMatrix4(x.matrixWorld).applyMatrix4(fe)}if(Array.isArray(Me)){let be=ce.groups;for(let Fe=0,He=be.length;Fe<He;Fe++){let De=be[Fe],it=Me[De.materialIndex];if(it&&it.visible)v.push(x,ce,it,B,Pe.z,De)}}else if(Me.visible)v.push(x,ce,Me,B,Pe.z,null)}}}let ae=x.children;for(let ce=0,Me=ae.length;ce<Me;ce++)_n(ae[ce],U,B,z)}function oa(x,U,B,z){let{opaque:F,transmissive:ae,transparent:ce}=x;if(p.setupLightsView(B),ot===!0)Ee.setGlobalState(S.clippingPlanes,B);if(z)we.viewport(M.copy(z));if(F.length>0)Ni(F,U,B);if(ae.length>0)Ni(ae,U,B);if(ce.length>0)Ni(ce,U,B);we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function la(x,U,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(p.state.transmissionRenderTarget[z.id]===void 0)p.state.transmissionRenderTarget[z.id]=new ei(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?mr:_i,minFilter:As,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace});let ae=p.state.transmissionRenderTarget[z.id],ce=z.viewport||M;ae.setSize(ce.z*S.transmissionResolutionScale,ce.w*S.transmissionResolutionScale);let Me=S.getRenderTarget(),be=S.getActiveCubeFace(),Fe=S.getActiveMipmapLevel();if(S.setRenderTarget(ae),S.getClearColor(H),V=S.getClearAlpha(),V<1)S.setClearColor(16777215,0.5);if(S.clear(),Ye)Ce.render(B);let He=S.toneMapping;S.toneMapping=Qn;let De=z.viewport;if(z.viewport!==void 0)z.viewport=void 0;if(p.setupLightsView(z),ot===!0)Ee.setGlobalState(S.clippingPlanes,z);if(Ni(x,B,z),Be.updateMultisampleRenderTarget(ae),Be.updateRenderTargetMipmap(ae),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let ut=0,wt=U.length;ut<wt;ut++){let St=U[ut],{object:yt,geometry:ke,material:pt,group:lt}=St;if(pt.side===un&&yt.layers.test(z.layers)){let Wt=pt.side;pt.side=Sn,pt.needsUpdate=!0,ca(yt,B,z,ke,pt,lt),pt.side=Wt,pt.needsUpdate=!0,it=!0}}if(it===!0)Be.updateMultisampleRenderTarget(ae),Be.updateRenderTargetMipmap(ae)}if(S.setRenderTarget(Me,be,Fe),S.setClearColor(H,V),De!==void 0)z.viewport=De;S.toneMapping=He}function Ni(x,U,B){let z=U.isScene===!0?U.overrideMaterial:null;for(let F=0,ae=x.length;F<ae;F++){let ce=x[F],{object:Me,geometry:be,group:Fe,material:He}=ce;if(He.allowOverride===!0&&z!==null)He=z;if(Me.layers.test(B.layers))ca(Me,U,B,be,He,Fe)}}function ca(x,U,B,z,F,ae){if(x.onBeforeRender(S,U,B,z,F,ae),x.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),F.onBeforeRender(S,U,B,z,x,ae),F.transparent===!0&&F.side===un&&F.forceSinglePass===!1)F.side=Sn,F.needsUpdate=!0,S.renderBufferDirect(B,U,z,F,x,ae),F.side=Ss,F.needsUpdate=!0,S.renderBufferDirect(B,U,z,F,x,ae),F.side=un;else S.renderBufferDirect(B,U,z,F,x,ae);x.onAfterRender(S,U,B,z,F,ae)}function ci(x,U,B){if(U.isScene!==!0)U=qe;let z=Ne.get(x),F=p.state.lights,ae=p.state.shadowsArray,ce=F.state.version,Me=O.getParameters(x,F.state,ae,U,B),be=O.getProgramCacheKey(Me),Fe=z.programs;if(z.environment=x.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(x.isMeshStandardMaterial?At:Ft).get(x.envMap||z.environment),z.envMapRotation=z.environment!==null&&x.envMap===null?U.environmentRotation:x.envMapRotation,Fe===void 0)x.addEventListener("dispose",se),Fe=new Map,z.programs=Fe;let He=Fe.get(be);if(He!==void 0){if(z.currentProgram===He&&z.lightsStateVersion===ce)return da(x,Me),He}else Me.uniforms=O.getUniforms(x),x.onBeforeCompile(Me,S),He=O.acquireProgram(Me,be),Fe.set(be,He),z.uniforms=Me.uniforms;let De=z.uniforms;if(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)De.clippingPlanes=Ee.uniform;if(da(x,Me),z.needsLights=Qo(x),z.lightsStateVersion=ce,z.needsLights)De.ambientLightColor.value=F.state.ambient,De.lightProbe.value=F.state.probe,De.directionalLights.value=F.state.directional,De.directionalLightShadows.value=F.state.directionalShadow,De.spotLights.value=F.state.spot,De.spotLightShadows.value=F.state.spotShadow,De.rectAreaLights.value=F.state.rectArea,De.ltc_1.value=F.state.rectAreaLTC1,De.ltc_2.value=F.state.rectAreaLTC2,De.pointLights.value=F.state.point,De.pointLightShadows.value=F.state.pointShadow,De.hemisphereLights.value=F.state.hemi,De.directionalShadowMap.value=F.state.directionalShadowMap,De.directionalShadowMatrix.value=F.state.directionalShadowMatrix,De.spotShadowMap.value=F.state.spotShadowMap,De.spotLightMatrix.value=F.state.spotLightMatrix,De.spotLightMap.value=F.state.spotLightMap,De.pointShadowMap.value=F.state.pointShadowMap,De.pointShadowMatrix.value=F.state.pointShadowMatrix;return z.currentProgram=He,z.uniformsList=null,He}function os(x){if(x.uniformsList===null){let U=x.currentProgram.getUniforms();x.uniformsList=Pr.seqWithValue(U.seq,x.uniforms)}return x.uniformsList}function da(x,U){let B=Ne.get(x);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function Ko(x,U,B,z,F){if(U.isScene!==!0)U=qe;Be.resetTextureUnits();let ae=U.fog,ce=z.isMeshStandardMaterial?U.environment:null,Me=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:yr,be=(z.isMeshStandardMaterial?At:Ft).get(z.envMap||ce),Fe=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,He=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),De=!!B.morphAttributes.position,it=!!B.morphAttributes.normal,ut=!!B.morphAttributes.color,wt=Qn;if(z.toneMapped){if(D===null||D.isXRRenderTarget===!0)wt=S.toneMapping}let St=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,yt=St!==void 0?St.length:0,ke=Ne.get(z),pt=p.state.lights;if(ot===!0){if(Q===!0||x!==w){let J=x===w&&z.id===G;Ee.setState(z,x,J)}}let lt=!1;if(z.version===ke.__version){if(ke.needsLights&&ke.lightsStateVersion!==pt.state.version)lt=!0;else if(ke.outputColorSpace!==Me)lt=!0;else if(F.isBatchedMesh&&ke.batching===!1)lt=!0;else if(!F.isBatchedMesh&&ke.batching===!0)lt=!0;else if(F.isBatchedMesh&&ke.batchingColor===!0&&F.colorTexture===null)lt=!0;else if(F.isBatchedMesh&&ke.batchingColor===!1&&F.colorTexture!==null)lt=!0;else if(F.isInstancedMesh&&ke.instancing===!1)lt=!0;else if(!F.isInstancedMesh&&ke.instancing===!0)lt=!0;else if(F.isSkinnedMesh&&ke.skinning===!1)lt=!0;else if(!F.isSkinnedMesh&&ke.skinning===!0)lt=!0;else if(F.isInstancedMesh&&ke.instancingColor===!0&&F.instanceColor===null)lt=!0;else if(F.isInstancedMesh&&ke.instancingColor===!1&&F.instanceColor!==null)lt=!0;else if(F.isInstancedMesh&&ke.instancingMorph===!0&&F.morphTexture===null)lt=!0;else if(F.isInstancedMesh&&ke.instancingMorph===!1&&F.morphTexture!==null)lt=!0;else if(ke.envMap!==be)lt=!0;else if(z.fog===!0&&ke.fog!==ae)lt=!0;else if(ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Ee.numPlanes||ke.numIntersection!==Ee.numIntersection))lt=!0;else if(ke.vertexAlphas!==Fe)lt=!0;else if(ke.vertexTangents!==He)lt=!0;else if(ke.morphTargets!==De)lt=!0;else if(ke.morphNormals!==it)lt=!0;else if(ke.morphColors!==ut)lt=!0;else if(ke.toneMapping!==wt)lt=!0;else if(ke.morphTargetsCount!==yt)lt=!0}else lt=!0,ke.__version=z.version;let Wt=ke.currentProgram;if(lt===!0)Wt=ci(z,U,F);let vn=!1,Xt=!1,di=!1,_=Wt.getUniforms(),L=ke.uniforms;if(we.useProgram(Wt.program))vn=!0,Xt=!0,di=!0;if(z.id!==G)G=z.id,Xt=!0;if(vn||w!==x){if(we.buffers.depth.getReversed()&&x.reversedDepth!==!0)x._reversedDepth=!0,x.updateProjectionMatrix();_.setValue(A,"projectionMatrix",x.projectionMatrix),_.setValue(A,"viewMatrix",x.matrixWorldInverse);let me=_.map.cameraPosition;if(me!==void 0)me.setValue(A,ue.setFromMatrixPosition(x.matrixWorld));if(Ge.logarithmicDepthBuffer)_.setValue(A,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2));if(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)_.setValue(A,"isOrthographic",x.isOrthographicCamera===!0);if(w!==x)w=x,Xt=!0,di=!0}if(F.isSkinnedMesh){_.setOptional(A,F,"bindMatrix"),_.setOptional(A,F,"bindMatrixInverse");let J=F.skeleton;if(J){if(J.boneTexture===null)J.computeBoneTexture();_.setValue(A,"boneTexture",J.boneTexture,Be)}}if(F.isBatchedMesh){if(_.setOptional(A,F,"batchingTexture"),_.setValue(A,"batchingTexture",F._matricesTexture,Be),_.setOptional(A,F,"batchingIdTexture"),_.setValue(A,"batchingIdTexture",F._indirectTexture,Be),_.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null)_.setValue(A,"batchingColorTexture",F._colorsTexture,Be)}let q=B.morphAttributes;if(q.position!==void 0||q.normal!==void 0||q.color!==void 0)We.update(F,B,Wt);if(Xt||ke.receiveShadow!==F.receiveShadow)ke.receiveShadow=F.receiveShadow,_.setValue(A,"receiveShadow",F.receiveShadow);if(z.isMeshGouraudMaterial&&z.envMap!==null)L.envMap.value=be,L.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1;if(z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null)L.envMapIntensity.value=U.environmentIntensity;if(Xt){if(_.setValue(A,"toneMappingExposure",S.toneMappingExposure),ke.needsLights)jo(L,di);if(ae&&z.fog===!0)K.refreshFogUniforms(L,ae);K.refreshMaterialUniforms(L,z,oe,Z,p.state.transmissionRenderTarget[x.id]),Pr.upload(A,os(ke),L,Be)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0)Pr.upload(A,os(ke),L,Be),z.uniformsNeedUpdate=!1;if(z.isSpriteMaterial)_.setValue(A,"center",F.center);if(_.setValue(A,"modelViewMatrix",F.modelViewMatrix),_.setValue(A,"normalMatrix",F.normalMatrix),_.setValue(A,"modelMatrix",F.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let J=z.uniformsGroups;for(let me=0,Ue=J.length;me<Ue;me++){let Oe=J[me];ve.update(Oe,Wt),ve.bind(Oe,Wt)}}return Wt}function jo(x,U){x.ambientLightColor.needsUpdate=U,x.lightProbe.needsUpdate=U,x.directionalLights.needsUpdate=U,x.directionalLightShadows.needsUpdate=U,x.pointLights.needsUpdate=U,x.pointLightShadows.needsUpdate=U,x.spotLights.needsUpdate=U,x.spotLightShadows.needsUpdate=U,x.rectAreaLights.needsUpdate=U,x.hemisphereLights.needsUpdate=U}function Qo(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(x,U,B){let z=Ne.get(x);if(z.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1)z.__useRenderToTexture=!1;Ne.get(x.texture).__webglTexture=U,Ne.get(x.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:B,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,U){let B=Ne.get(x);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};let el=A.createFramebuffer();this.setRenderTarget=function(x,U=0,B=0){D=x,N=U,C=B;let z=!0,F=null,ae=!1,ce=!1;if(x){let be=Ne.get(x);if(be.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(A.FRAMEBUFFER,null),z=!1;else if(be.__webglFramebuffer===void 0)Be.setupRenderTarget(x);else if(be.__hasExternalTextures)Be.rebindTextures(x,Ne.get(x.texture).__webglTexture,Ne.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let De=x.depthTexture;if(be.__boundDepthTexture!==De){if(De!==null&&Ne.has(De)&&(x.width!==De.image.width||x.height!==De.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(x)}}let Fe=x.texture;if(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)ce=!0;let He=Ne.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget){if(Array.isArray(He[U]))F=He[U][B];else F=He[U];ae=!0}else if(x.samples>0&&Be.useMultisampledRTT(x)===!1)F=Ne.get(x).__webglMultisampledFramebuffer;else if(Array.isArray(He))F=He[B];else F=He;M.copy(x.viewport),R.copy(x.scissor),W=x.scissorTest}else M.copy(Se).multiplyScalar(oe).floor(),R.copy(Ve).multiplyScalar(oe).floor(),W=st;if(B!==0)F=el;if(we.bindFramebuffer(A.FRAMEBUFFER,F)&&z)we.drawBuffers(x,F);if(we.viewport(M),we.scissor(R),we.setScissorTest(W),ae){let be=Ne.get(x.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,B)}else if(ce){let be=U;for(let Fe=0;Fe<x.textures.length;Fe++){let He=Ne.get(x.textures[Fe]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Fe,He.__webglTexture,B,be)}}else if(x!==null&&B!==0){let be=Ne.get(x.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,be.__webglTexture,B)}G=-1},this.readRenderTargetPixels=function(x,U,B,z,F,ae,ce,Me=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ne.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ce!==void 0)be=be[ce];if(be){we.bindFramebuffer(A.FRAMEBUFFER,be);try{let Fe=x.textures[Me],{format:He,type:De}=Fe;if(!Ge.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(U>=0&&U<=x.width-z&&(B>=0&&B<=x.height-F)){if(x.textures.length>1)A.readBuffer(A.COLOR_ATTACHMENT0+Me);A.readPixels(U,B,z,F,Le.convert(He),Le.convert(De),ae)}}finally{let Fe=D!==null?Ne.get(D).__webglFramebuffer:null;we.bindFramebuffer(A.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(x,U,B,z,F,ae,ce,Me=0){if(!(x&&x.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ne.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ce!==void 0)be=be[ce];if(be)if(U>=0&&U<=x.width-z&&(B>=0&&B<=x.height-F)){we.bindFramebuffer(A.FRAMEBUFFER,be);let Fe=x.textures[Me],{format:He,type:De}=Fe;if(!Ge.textureFormatReadable(He))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(De))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=A.createBuffer();if(A.bindBuffer(A.PIXEL_PACK_BUFFER,it),A.bufferData(A.PIXEL_PACK_BUFFER,ae.byteLength,A.STREAM_READ),x.textures.length>1)A.readBuffer(A.COLOR_ATTACHMENT0+Me);A.readPixels(U,B,z,F,Le.convert(He),Le.convert(De),0);let ut=D!==null?Ne.get(D).__webglFramebuffer:null;we.bindFramebuffer(A.FRAMEBUFFER,ut);let wt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await du(A,wt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,it),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ae),A.deleteBuffer(it),A.deleteSync(wt),ae}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,U=null,B=0){let z=Math.pow(2,-B),F=Math.floor(x.image.width*z),ae=Math.floor(x.image.height*z),ce=U!==null?U.x:0,Me=U!==null?U.y:0;Be.setTexture2D(x,0),A.copyTexSubImage2D(A.TEXTURE_2D,B,0,0,ce,Me,F,ae),we.unbindTexture()};let ha=A.createFramebuffer(),tl=A.createFramebuffer();if(this.copyTextureToTexture=function(x,U,B=null,z=null,F=0,ae=null){if(ae===null)if(F!==0)bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=F,F=0;else ae=0;let ce,Me,be,Fe,He,De,it,ut,wt,St=x.isCompressedTexture?x.mipmaps[ae]:x.image;if(B!==null)ce=B.max.x-B.min.x,Me=B.max.y-B.min.y,be=B.isBox3?B.max.z-B.min.z:1,Fe=B.min.x,He=B.min.y,De=B.isBox3?B.min.z:0;else{let q=Math.pow(2,-F);if(ce=Math.floor(St.width*q),Me=Math.floor(St.height*q),x.isDataArrayTexture)be=St.depth;else if(x.isData3DTexture)be=Math.floor(St.depth*q);else be=1;Fe=0,He=0,De=0}if(z!==null)it=z.x,ut=z.y,wt=z.z;else it=0,ut=0,wt=0;let yt=Le.convert(U.format),ke=Le.convert(U.type),pt;if(U.isData3DTexture)Be.setTexture3D(U,0),pt=A.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)Be.setTexture2DArray(U,0),pt=A.TEXTURE_2D_ARRAY;else Be.setTexture2D(U,0),pt=A.TEXTURE_2D;A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,U.unpackAlignment);let lt=A.getParameter(A.UNPACK_ROW_LENGTH),Wt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),vn=A.getParameter(A.UNPACK_SKIP_PIXELS),Xt=A.getParameter(A.UNPACK_SKIP_ROWS),di=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,St.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,St.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Fe),A.pixelStorei(A.UNPACK_SKIP_ROWS,He),A.pixelStorei(A.UNPACK_SKIP_IMAGES,De);let _=x.isDataArrayTexture||x.isData3DTexture,L=U.isDataArrayTexture||U.isData3DTexture;if(x.isDepthTexture){let q=Ne.get(x),J=Ne.get(U),me=Ne.get(q.__renderTarget),Ue=Ne.get(J.__renderTarget);we.bindFramebuffer(A.READ_FRAMEBUFFER,me.__webglFramebuffer),we.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Oe=0;Oe<be;Oe++){if(_)A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ne.get(x).__webglTexture,F,De+Oe),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ne.get(U).__webglTexture,ae,wt+Oe);A.blitFramebuffer(Fe,He,ce,Me,it,ut,ce,Me,A.DEPTH_BUFFER_BIT,A.NEAREST)}we.bindFramebuffer(A.READ_FRAMEBUFFER,null),we.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(F!==0||x.isRenderTargetTexture||Ne.has(x)){let q=Ne.get(x),J=Ne.get(U);we.bindFramebuffer(A.READ_FRAMEBUFFER,ha),we.bindFramebuffer(A.DRAW_FRAMEBUFFER,tl);for(let me=0;me<be;me++){if(_)A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,q.__webglTexture,F,De+me);else A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,q.__webglTexture,F);if(L)A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,J.__webglTexture,ae,wt+me);else A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,J.__webglTexture,ae);if(F!==0)A.blitFramebuffer(Fe,He,ce,Me,it,ut,ce,Me,A.COLOR_BUFFER_BIT,A.NEAREST);else if(L)A.copyTexSubImage3D(pt,ae,it,ut,wt+me,Fe,He,ce,Me);else A.copyTexSubImage2D(pt,ae,it,ut,Fe,He,ce,Me)}we.bindFramebuffer(A.READ_FRAMEBUFFER,null),we.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(L)if(x.isDataTexture||x.isData3DTexture)A.texSubImage3D(pt,ae,it,ut,wt,ce,Me,be,yt,ke,St.data);else if(U.isCompressedArrayTexture)A.compressedTexSubImage3D(pt,ae,it,ut,wt,ce,Me,be,yt,St.data);else A.texSubImage3D(pt,ae,it,ut,wt,ce,Me,be,yt,ke,St);else if(x.isDataTexture)A.texSubImage2D(A.TEXTURE_2D,ae,it,ut,ce,Me,yt,ke,St.data);else if(x.isCompressedTexture)A.compressedTexSubImage2D(A.TEXTURE_2D,ae,it,ut,St.width,St.height,yt,St.data);else A.texSubImage2D(A.TEXTURE_2D,ae,it,ut,ce,Me,yt,ke,St);if(A.pixelStorei(A.UNPACK_ROW_LENGTH,lt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Wt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,vn),A.pixelStorei(A.UNPACK_SKIP_ROWS,Xt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,di),ae===0&&U.generateMipmaps)A.generateMipmap(pt);we.unbindTexture()},this.initRenderTarget=function(x){if(Ne.get(x).__webglFramebuffer===void 0)Be.setupRenderTarget(x)},this.initTexture=function(x){if(x.isCubeTexture)Be.setTextureCube(x,0);else if(x.isData3DTexture)Be.setTexture3D(x,0);else if(x.isDataArrayTexture||x.isCompressedArrayTexture)Be.setTexture2DArray(x,0);else Be.setTexture2D(x,0);we.unbindTexture()},this.resetState=function(){N=0,C=0,D=null,we.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}var Eo="pie-duo-office-media-v01",mo=[{id:"crystal-gold",name:"Crystal Gold",plain:"Clear glass, gold light — Cohen reference",glassBg:"rgba(20,25,40,0.45)",glassBorder:"rgba(255,233,168,0.55)",accent:"#f2c94c",glow:"#38bdf8"},{id:"electric-cobalt",name:"Electric Cobalt",plain:"Gemini glass — deep blue light",glassBg:"rgba(10,20,60,0.48)",glassBorder:"rgba(125,211,252,0.6)",accent:"#38bdf8",glow:"#2563eb"},{id:"magenta-sunset",name:"Magenta Sunset",plain:"Gemini glass — pink and violet dusk",glassBg:"rgba(50,12,45,0.48)",glassBorder:"rgba(249,168,212,0.6)",accent:"#f472b6",glow:"#a855f7"},{id:"emerald-abyss",name:"Emerald Abyss",plain:"Gemini glass — deep green water",glassBg:"rgba(4,40,34,0.48)",glassBorder:"rgba(110,231,183,0.6)",accent:"#2dd4bf",glow:"#059669"},{id:"amber-neon",name:"Amber Neon",plain:"Gemini glass — warm amber glow",glassBg:"rgba(45,28,4,0.48)",glassBorder:"rgba(252,211,77,0.62)",accent:"#fbbf24",glow:"#f97316"}];function Jc(e){return mo.find((t)=>t.id===e)??mo[0]}var Nr=[{id:"crystal-clear",name:"Crystal Clear",hex:"#e8f4ff",opacity:0.34},{id:"dawn-desert-gold",name:"Dawn Desert Gold",hex:"#f2c94c",opacity:0.42},{id:"earth-brown",name:"Earth Brown",hex:"#a9744f",opacity:0.46},{id:"stone-gray",name:"Stone Gray",hex:"#9aa7b4",opacity:0.44},{id:"river-teal",name:"River Teal",hex:"#14b8a6",opacity:0.44},{id:"sky-blue",name:"Sky Blue",hex:"#38bdf8",opacity:0.42},{id:"ember-red",name:"Ember Red",hex:"#ef4444",opacity:0.44},{id:"crown-amethyst-violet",name:"Crown Amethyst Violet",hex:"#a855f7",opacity:0.44}];function ji(e){return Nr.find((t)=>t.id===e)??Nr[0]}var Fs=[{id:"library",name:"Library",plain:"Bookcases — translucent colour-coded spines, gold crosses",bg:"#2a1f16",panel:"#4a3421",accent:"#f2c94c",pattern:"shelves"},{id:"gallery",name:"Gallery",plain:"Journey panels and Christian art in gold frames",bg:"#1c2745",panel:"#2c3d6b",accent:"#ffe9a8",pattern:"frames"},{id:"academy",name:"Academy Board",plain:"Hebrew letters board — Alef to Tav, living allies",bg:"#12362e",panel:"#1c5548",accent:"#a7f3d0",pattern:"letters"},{id:"storehouse",name:"Storehouse Shelf",plain:"Cards and clear cartridges on shelves — enquiries only",bg:"#33241a",panel:"#5a4030",accent:"#fbbf24",pattern:"shelf-cards"},{id:"garden",name:"Garden Window",plain:"Window to green hills and morning light",bg:"#173a2e",panel:"#7dd3a8",accent:"#fef3c7",pattern:"window"},{id:"starfield",name:"Starfield Glass",plain:"Translucent glass to the stars — Gemini sky",bg:"#070d24",panel:"#16265c",accent:"#7dd3fc",pattern:"stars"},{id:"quiet",name:"Quiet Plain",plain:"Calm plain wall, one gold cross — nothing shouting",bg:"#232c42",panel:"#2e3a58",accent:"#f2c94c",pattern:"cross"},{id:"zen-calm",name:"Zen Calm",plain:"Quiet garden wall — bamboo, stones, still water, gold cross light",bg:"#10241f",panel:"#1d3d33",accent:"#f2c94c",pattern:"zen"},{id:"jerusalem-sunset",name:"Jerusalem Sunset",plain:"Stone city at sunset, golden dome, lit windows — reference backdrop",bg:"#2a1c3e",panel:"#6b4a3a",accent:"#f2c94c",pattern:"city"}];function Kc(e){return Fs.find((t)=>t.id===e)??Fs[0]}var To={id:"zen-calm",name:"Zen Calm",plain:"Quiet 3D garden around Pie Duo — bamboo, stone lanterns, still pond, raked rings, slow breathing gold light. Be a light. Be saved.",garden:["bamboo","stone lanterns","still pond","raked gravel rings","smooth stones","soft mist","breathing gold light"],breathMs:8000};function ju(e,t){if(t||!Number.isFinite(e))return 0.5;return 0.5+0.5*Math.sin(e/To.breathMs*Math.PI*2)}function Qi(e){let t=typeof e==="number"&&Number.isFinite(e)?e:174;return Math.max(0,Math.min(180,t))+0}function Qu(e){return Math.round(Math.max(0,Math.min(44,(180-Qi(e))*0.28))*10)/10}function zr(e){let t=e&&typeof e==="object"?e:{},n=t.gestureFix032!==!0||t.gestureFix041!==!0,i=Vn.some((s)=>s.id===t.cartLoaded)?String(t.cartLoaded):null;return{saveVersion:12,glass:Jc(t.glass).id,shell:ji(t.shell).id,labels:t.labels!==!1,sound:t.sound===!0,starfield:t.starfield!==!1,hingeDeg:n?174:Qi(t.hingeDeg),wallNorth:Fs.some((s)=>s.id===t.wallNorth)?String(t.wallNorth):"library",wallEntry:Fs.some((s)=>s.id===t.wallEntry)?String(t.wallEntry):"gallery",zenCalm:t.zenCalm===!0,gestureMode:n?"fun":t.gestureMode==="custom"?"custom":Ur(t.gestureMode).id,gestures:n?Lr(null,"fun"):t.gestureMode==="custom"?Lr(t.gestures,"custom"):Lr(null,Ur(t.gestureMode).id),deviceYaw:n?0:Fr(t.deviceYaw),devicePitch:n?0:kr(t.devicePitch),gestureFix032:!0,gestureFix041:!0,idleStyle:Po(t.idleStyle).id,screenSize:t.fillScreen06===!0?Gr(t.screenSize).id:"fill",screenWide051:!0,fillScreen06:!0,cartLoaded:i,cartAdded:fo([...fo(t.cartAdded),...i?[i]:[]]),cartStamps:fo([...fo(t.cartStamps),...i?[i]:[]]),profileName:typeof t.profileName==="string"&&t.profileName.trim()?t.profileName.trim().slice(0,24):"Player 1",avatar:Or.some((s)=>s.id===t.avatar)?String(t.avatar):"cross",lastApp:Wn.some((s)=>s.id===t.lastApp)?String(t.lastApp):"home",quizRight:Mn(t.quizRight,99999),quizBest:Mn(t.quizRight,99999)>0?Math.min(Mn(t.quizBest,999),Mn(t.quizRight,99999)):Mn(t.quizBest,999),duelPlayed:Mn(t.duelPlayed,99999),duelWins:Mn(t.duelPlayed,99999)>0?Math.min(Mn(t.duelWins,99999),Mn(t.duelPlayed,99999)):Mn(t.duelWins,99999),shekels:Mn(t.shekels,999999),gemsSeen:pn(t.gemsSeen,Ct.map((s)=>s.name)),bibleAt:nn(t.bibleAt,Ai.length),bibleMarks:__(t.bibleMarks,Ai.length),movieAt:nn(t.movieAt,id.length),galleryAt:nn(t.galleryAt,sd.length),achievementsSeen:pn(t.achievementsSeen,Lo.map((s)=>s.id)),favourites:pn(t.favourites,Wn.map((s)=>s.id)),recents:pn(t.recents,Wn.map((s)=>s.id)).slice(0,6),notices:Array.isArray(t.notices)?t.notices.filter((s)=>typeof s==="string"&&!s.startsWith("kind:")).map((s)=>s.slice(0,140)).slice(0,20):[],bibleNote:typeof t.bibleNote==="string"?t.bibleNote.slice(0,500):"",charityDone:pn(t.charityDone,Dr.map((s)=>s.id)),charityPaid:pn([...pn(t.charityPaid,Dr.map((s)=>s.id)),...Array.isArray(t.notices)?t.notices.filter((s)=>typeof s==="string"&&s.startsWith("kind:")).map((s)=>s.slice(5)):[]],Dr.map((s)=>s.id)),textSize:[100,112,125].includes(t.textSize)?t.textSize:100,enquiry:pn(t.enquiry,Vr.map((s)=>s.name)),bookId:Bs(t.bookId).id,bookSpread:Fn(t.bookSpread,Bs(t.bookId)),bookMarks:v_(t.bookMarks),bookTurns:Mn(t.bookTurns,99999),bookLargeText:t.bookLargeText===!0,bookPlaces:x_(t.bookPlaces),observanceCards:Array.isArray(t.observanceCards)?pn(t.observanceCards,Os.map((s)=>s.id)):Os.map((s)=>s.id),arMode:Vs(t.arMode).id,arDistance:Xr(t.arDistance),arScale:No(t.arScale),designTab:dd(t.designTab).id,cadView:hd(t.cadView).id,cadExploded:t.cadExploded===!0,posterPalette:ud(t.posterPalette).id,posterLayout:pd(t.posterLayout).id,gameSetup:Uo(t.gameSetup).id,roomPieces:pn(t.roomPieces,ii.map((s)=>s.id)),roomStepsDone:pn(t.roomStepsDone,ii.map((s)=>s.id)),designLetter:nn(t.designLetter,Ct.length),levelTiles:fd(t.levelTiles),levelTool:Br.some((s)=>s.id===t.levelTool)?String(t.levelTool):"path",spaceAt:ed(t.spaceAt)?.id??"space-cohenseries"}}var ep=[{id:"closed",label:"Closed",deg:0},{id:"laptop",label:"Laptop",deg:105},{id:"book",label:"Book",deg:135},{id:"flat",label:"Flat",deg:180}],tp=[{id:"game",label:"Game",icon:"\uD83C\uDFAE",plain:"Quick four-battle Cluster Dual here — full Four-Card Reserve and Shalom Town in Pie Duo",live:!0},{id:"movies",label:"Movies",icon:"\uD83C\uDFAC",plain:"Giant Pie Cinema Wall panel player here — not a finished feature",live:!0},{id:"music",label:"Music",icon:"\uD83C\uDFB5",plain:"Shalom Sound Pie — your own music files, on this device, nothing uploaded",live:!0},{id:"cartridges",label:"Cartridges",icon:"\uD83D\uDC8E",plain:"Clear digital cartridges — slide one inside the Pie Duo. Physical concept only",live:!0}],np=[{id:"screen",label:"Look at screen",plain:"Zoom to both Pie OS screens"},{id:"desk",label:"Look at desk",plain:"See the whole office / media space"},{id:"office",label:"Office side",plain:"Turn to the office — desk, monitor, lamp, skyline"},{id:"cinema",label:"Cinema side",plain:"Turn to the IMAX-type giant Pie Cinema Wall"},{id:"walls",label:"Other walls",plain:"Turn around — north and entry walls, your choices"},{id:"zen",label:"Zen Calm",plain:"Quiet 3D garden around Pie Duo — bamboo, lanterns, still pond"},{id:"home",label:"Home view",plain:"Reset — screens to you, Pie OS live"}],go=[{id:"front",label:"Front",plain:"Both screens, gold hinge, cross emblem"},{id:"side",label:"Side",plain:"Hinge fold, thin translucent shell"},{id:"top",label:"Top",plain:"Cartridge slot and gold spine"}];function ip(e){return go.find((t)=>t.id===e)??go[0]}var sp={name:"Office / Media Space",plain:"Office on one side, IMAX-type giant Pie Cinema Wall on the other, options for the other walls — Pie Duo centre, Pie OS on its screens.",motto:"Be a light. Be saved.",office:["marble desk","monitor","desk lamp","books","plant","skyline window","chair","rug","floor lamp"],cinema:["IMAX-type giant Pie Cinema Wall (original, not IMAX)","gold curtains","cinema seats","projector beam","speakers"],walls:["north wall — your choice","entry wall — your choice","Library","Gallery","Academy Board","Storehouse Shelf","Garden Window","Starfield Glass","Quiet Plain","Zen Calm"],zen:["3D Zen Calm quiet garden","bamboo","stone lanterns","still pond","raked rings","breathing gold light"],glass:["translucent glass panels","live glass colour themes","starfield","SVG blueprint views"],media:["Game, Movies, Music doors","clear cartridges on the desk","speakers"],credit:"Assists: Claude's working office concept and Gemini's glass study, consulted at Cohen's direction. Original Cohen code and geometry here — no code or assets copied, downloads not captured, Gemini preview blank and unproven."};function Ao(e,t,n){return Math.max(t,Math.min(n,Number.isFinite(e)?e:0))}var Hr=[{id:"pinch",name:"Pinch Pie Duo",plain:"Two fingers anywhere on the Pie Duo or the space around it: spread to make the Pie Duo bigger, pinch together to make it smaller. Open and close with the gold hinge or buttons. You will see the size change as you move."},{id:"twist",name:"Twist rotate",plain:"Two fingers anywhere twist to turn the Pie Duo left or right, up to 42° each way — not all the way around. The screens stay facing you and Pie OS stays live the whole time."},{id:"hingeSwipe",name:"Drag Pie Duo",plain:"Hold the gold ✋ Drag Pie Duo handle at the bottom and move your finger: sideways turns it, up or down tilts it. Swipe the gold hinge up to open, down to close, sideways to rotate. Tapping the hinge never closes it by accident."},{id:"roomFlick",name:"Room flick",plain:"Drag the space around the Pie Duo — or swipe clearly sideways on the screens — to look left or right, and flick to let it glide. Views turn you to the office, cinema and other walls."},{id:"tapCart3d",name:"Tap 3D cartridges",plain:"Tap a clear digital cartridge on the shelf and watch it slide inside the Pie Duo bay at the top; tap the bay to open it, Eject slides it back out. In the 3D space, Look at desk and tap one there too. The cartridge shelf on the right screen always works too. Physical cartridges are a concept only, not made or sold."}],ks=[{id:"gentle",name:"Gentle",plain:"Calm start: pinch, hinge swipe, tap cartridges. No twist, no room flick.",on:["pinch","hingeSwipe","tapCart3d"]},{id:"fun",name:"Fun for people",plain:"Everything on: pinch, twist, hinge swipe, room flick, tap cartridges.",on:["pinch","twist","hingeSwipe","roomFlick","tapCart3d"]},{id:"pro",name:"Pro hands",plain:"Everything on, faster twist, fold, hinge and room for confident hands.",on:["pinch","twist","hingeSwipe","roomFlick","tapCart3d"]},{id:"buttons",name:"Buttons only",plain:"Gesture switches off. Open, close, rotate, tilt, zoom, look and load all have buttons or sliders.",on:[]}],zs={title:"✝️ Pie Duo Gestures — plain words",motto:"Be a light. Be saved.",intro:"Pick up the Pie Duo and use Pie OS at the same time. One fun unity — no button outside the Duo, no double click. Easiest: the gold dock at the bottom of the Duo — ◐ Open/Close, ✋ Drag, ⟳ Turn, ↻ Flip — always there. Flip shows the clear back with the cross emblem; tap ↻ Flip again for the screens. When untouched, Pie Duo idles gently — float or glow, your colour — and stops the moment you touch; still under Reduced Motion. Or hold the gold ✋ Drag Pie Duo handle and move. Taps and typing belong to Pie OS. One finger up or down scrolls; clearly sideways looks around the room.",gesturesTitle:"The five gestures",modesTitle:"Choose your hands — right here in Customize",closing:"Each gesture can also be switched on or off by itself below. Choosing a mode resets those switches to that mode. Screen size, idle style and shell and glass colours are in Customize too. Open, close, rotate, flip — your way, for everybody."};function Ur(e){return ks.find((t)=>t.id===e)??ks[1]}function Lr(e,t){let n=e&&typeof e==="object"?e:null,i=Ur(t).on,s={};for(let r of Hr)s[r.id]=n&&typeof n[r.id]==="boolean"?Boolean(n[r.id]):i.includes(r.id);return s}function Fr(e){let t=typeof e==="number"&&Number.isFinite(e)?e:0;return Math.max(-42,Math.min(42,t))+0}function kr(e){let t=typeof e==="number"&&Number.isFinite(e)?e:0;return Math.max(-18,Math.min(18,t))+0}function rp(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return 0;let n=t-e;while(n>180)n-=360;while(n<-180)n+=360;return Math.max(-24,Math.min(24,n))}function ap(e,t,n=10){if(!Number.isFinite(e)||!Number.isFinite(t)||Math.hypot(e,t)<n)return null;return Math.abs(e)>28&&Math.abs(e)>Math.abs(t)*2?"room":"scroll"}function op(e,t,n,i){let s=Number.isFinite(n)?n:0,r=Number.isFinite(i)?i:0,a=(o)=>Math.round(o*100)/100;return{yaw:a(Fr(Fr(e)+s*0.28)),pitch:a(kr(kr(t)+r*0.14))}}function jc(e,t){let n=Number.isFinite(e)&&e>0?e:1,i=Number.isFinite(t)&&t>0?t:1;return Math.max(0.55,Math.min(1.15,n*i))}function Qc(e,t,n){if(!n||!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return 0;let i=e/t*0.012;return Math.abs(i)<0.002?0:Math.max(-0.035,Math.min(0.035,i))}var lp=[{id:"left",label:"◀ Rotate left",yaw:-24,pitch:0},{id:"front",label:"Front",yaw:0,pitch:0},{id:"right",label:"Rotate right ▶",yaw:24,pitch:0},{id:"tilt",label:"Tilt up",yaw:0,pitch:-10},{id:"desk",label:"Desk tilt",yaw:-14,pitch:10}],Vn=[{id:"book",name:"Book Pie",letter:"ס",color:"#14b8a6",icon:"\uD83D\uDCDA",plain:"Digital 3D book — games, learning, community, gallery. Placed in Storehouse first",door:"books",place:"walls",integration:"Storehouse shelf light answers; glass 3D book opens, two pages side by side"},{id:"game",name:"Game Pie",letter:"א",color:"#38bdf8",icon:"\uD83C\uDFAE",plain:"Cohen Laban Universe — info here, full 23-level game in Pie Duo",door:"game",place:"office",integration:"Office monitor and screens show the Universe; Alef light in the bay inside Pie Duo"},{id:"movie",name:"Movie Pie",letter:"ת",color:"#f472b6",icon:"\uD83C\uDFAC",plain:"COHEN LABAN journey panels here — not a finished feature, original not IMAX",door:"movies",place:"cinema",integration:"Giant Pie Cinema Wall and projector answer; view turns to cinema"},{id:"music",name:"Shalom Sound Pie",letter:"ש",color:"#2dd4bf",icon:"\uD83C\uDFB5",plain:"Your own music files, on this device only",door:"music",place:"cinema",integration:"Speakers and screens open your music picker; nothing uploaded"},{id:"bible",name:"Bible Pie",letter:"ב",color:"#f5b841",icon:"\uD83D\uDCD6",plain:"Bible opened and studied — interlinear reader in Pie Duo",door:"bible",place:"office",integration:"Monitor and north light warm gold; study panel opens"},{id:"hebrew",name:"Hebrew Pie",letter:"ל",color:"#a3e635",icon:"\uD83C\uDF93",plain:"Learn letters with Ren — sound, meaning, one word",door:"learn",place:"office",integration:"Letter gems light up; Academy panel opens"},{id:"duel",name:"Cluster Dual Pie",letter:"ז",color:"#ef4444",icon:"⚔️",plain:"Cluster Dual info here — letters are allies, never attacked",door:"game",place:"cinema",integration:"Cinema wall shows the duel arena colours; Zayin inside Pie Duo"},{id:"gallery",name:"Gallery Pie",letter:"ה",color:"#a855f7",icon:"\uD83D\uDDBC️",plain:"Journey panels and Christian art",door:"gallery",place:"walls",integration:"Other walls turn to you; gallery light in the room"},{id:"store",name:"Storehouse Pie",letter:"מ",color:"#fbbf24",icon:"\uD83D\uDED2",plain:"Cards and clear designs — enquiries only, no fake checkout",door:"store",place:"walls",integration:"Storehouse panel opens; Mem water light in the bay inside Pie Duo"},{id:"zen",name:"Zen Calm Pie",letter:"ו",color:"#34d399",icon:"\uD83C\uDF3F",plain:"Quiet 3D garden — bamboo, pond, breathing light",door:"zen",place:"zen",integration:"Zen Calm garden grows around Pie Duo"},{id:"community",name:"Community Pie",letter:"ח",color:"#60a5fa",icon:"\uD83D\uDC65",plain:"Community pass and play — crew consulted while building, no AI chat here, nothing faked",door:"community",place:"desk",integration:"Whole space view; community panel opens"},{id:"space-cohenseries",name:"Cohen Series Space Pie",letter:"ג",color:"#f2c94c",icon:"\uD83E\uDDE9",plain:"Meta Muse Space cartridge — Cohen Series unified app preview here, open the real Space in Muse",door:"spaces",place:"desk",integration:"Gimel journey light in the bay; Cohen Series Space preview opens on the screens",spaceSlug:"cohenseries"},{id:"space-biblical-hebrew",name:"Biblical Hebrew Space Pie",letter:"ד",color:"#22c55e",icon:"\uD83D\uDCDC",plain:"Meta Muse Space cartridge — Biblical Hebrew learning preview here, open the real Space in Muse",door:"spaces",place:"office",integration:"Dalet door light in the bay; Biblical Hebrew Space preview opens on the screens",spaceSlug:"biblical-hebrew"},{id:"space-biblical-hearts-rpg",name:"Biblical Hearts Space Pie",letter:"צ",color:"#e879f9",icon:"❤️",plain:"Meta Muse Space cartridge — Biblical Hearts RPG preview here, open the real Space in Muse",door:"spaces",place:"cinema",integration:"Tsadi righteous light in the bay; Biblical Hearts RPG Space preview opens on the screens",spaceSlug:"biblical-hearts-rpg"},{id:"space-shalom-town-3d",name:"Shalom Town Space Pie",letter:"י",color:"#facc15",icon:"\uD83C\uDFF0",plain:"Meta Muse Space cartridge — Shalom Town 3D preview here, open the real Space in Muse",door:"spaces",place:"desk",integration:"Yod hand light in the bay; Shalom Town 3D Space preview opens on the screens",spaceSlug:"shalom-town-3d"},{id:"space-cohenimlabanim-youtube-study",name:"COHEN LABAN Study Space Pie",letter:"ק",color:"#f97316",icon:"\uD83C\uDF9E️",plain:"Meta Muse Space cartridge — COHEN LABAN YouTube study preview here, open the real Space in Muse",door:"spaces",place:"cinema",integration:"Qof voice light in the bay; COHEN LABAN study Space preview opens on the screens",spaceSlug:"cohenimlabanim-youtube-study"},{id:"space-cohen-series-manufacturing-study",name:"Manufacturing Study Space Pie",letter:"ר",color:"#fb7185",icon:"\uD83C\uDFED",plain:"Meta Muse Space cartridge — Cohen Series manufacturing study preview here, open the real Space in Muse",door:"spaces",place:"walls",integration:"Resh head light in the bay; manufacturing study Space preview opens on the screens",spaceSlug:"cohen-series-manufacturing-study"}],Hs=Vn.filter((e)=>e.door==="spaces"&&e.spaceSlug);function ed(e){return Hs.find((t)=>t.id===e||t.spaceSlug===e)??null}function sn(e){return Vn.find((t)=>t.id===e)??null}function fo(e){if(!Array.isArray(e))return[];return[...new Set(e.filter((t)=>typeof t==="string"&&Vn.some((n)=>n.id===t)))]}function cp(e,t){let n=td(e,t);if(n==="refuse")return[];if(n==="already")return["inside"];if(n==="swap")return["ejecting","inserting","inside"];return["inserting","inside"]}function dp(e){let t=sn(e);return t?`${t.icon} ${t.name} inside Pie Duo — tap bay to open`:"Cartridge bay empty — tap a clear cartridge to place it inside Pie Duo"}function td(e,t){if(!sn(t))return"refuse";if(!e)return"load";return e===t?"already":"swap"}var es={name:"Fun for people",plain:"Spin Pie Duo, tap letter gems to learn, collect a stamp for every cartridge you load — Space cartridges too — sparkles when a cartridge clicks in. Pass and play — no losing, nothing punished.",stampsTotal:Vn.length};function Gs(e){let t=Qi(e);return t<20?"closed":t<70?"ajar":"open"}function hp(e,t=0){let n=Qi(e),i=[0,105,135,180],s=Number.isFinite(t)?t:0;if(s>0.45)return i.find((a)=>a>n+4)??180;if(s<-0.45)return[...i].reverse().find((a)=>a<n-4)??0;let r=i.reduce((a,o)=>Math.abs(o-n)<Math.abs(a-n)?o:a);if(Math.abs(r-n)<=12)return r;return n<90?0:174}var yo=[{id:"fill",name:"Fill",plain:"Wide screens fill your whole screen edge to edge — office, cinema and Zen are one View away"},{id:"cozy",name:"Cozy",plain:"Taller use pose, more office and cinema space around Pie Duo"},{id:"wide",name:"Wide",plain:"Two wide screens, similar look to Cohen's reference image — screen shape only, not hardware specs. Apps open taller so taps stay real; turn phone sideways for widest screens"},{id:"large",name:"Large",plain:"Taller larger Pie Duo screens"},{id:"max",name:"Max",plain:"Biggest taller screens, space peeks around the edges"}];function Gr(e){return yo.find((t)=>t.id===e)??yo[0]}function up(e,t,n){let i=typeof t==="number"&&Number.isFinite(t)&&t>0?t:390,s=typeof n==="number"&&Number.isFinite(n)&&n>0?n:844,r=Gr(e).id;if(r==="fill"){let h=Math.max(120,s-54),d=Math.round((i-26)/2/Math.max(1,h-8)*100)/100;return{width:i,height:s,bodyHeight:h,eachAspect:d}}if(r==="wide"){let h=Math.round(Math.min(i*0.98,1180,Math.max(280,(s-92)*2.667))),d=Math.round(h/2.667),u=Math.round((h-28)/2/Math.max(1,d-10)*100)/100;return{width:h,height:d+59,bodyHeight:d,eachAspect:u}}let a=r==="cozy"?[0.9,0.82,820,700]:r==="max"?[0.985,0.94,1240,880]:[0.96,0.88,980,820],o=Math.round(Math.min(i*a[0],a[2])),l=Math.round(Math.min(s*a[1],a[3])),c=Math.round((o-42)/2/Math.max(1,l-70)*100)/100;return{width:o,height:l,bodyHeight:l-54,eachAspect:c}}function Co(e){return typeof e==="number"&&Number.isFinite(e)&&e>=100&&e<=110}var Ro=[{id:"fill-wide",name:"Fill Wide",plain:"Both wide screens fill your screen, side by side",hingeDeg:174,screenSize:"fill",pitch:0},{id:"laptop",name:"Laptop",plain:"Wide screens tilted up on the deck, hinge 105 degrees",hingeDeg:105,screenSize:"wide",pitch:-9},{id:"book",name:"Book",plain:"Book angle for reading and study, hinge 135 degrees",hingeDeg:135,screenSize:"fill",pitch:0},{id:"flat",name:"Flat",plain:"Fully flat 180 degrees, both screens one wide surface",hingeDeg:180,screenSize:"fill",pitch:0}];function pp(e,t){let n=Qi(e),i=Gr(t).id;if(Co(n))return"laptop";if(i!=="fill")return null;if(n>=176)return"flat";if(n>=128&&n<=142)return"book";if(n>=160)return"fill-wide";return null}var _o=[{id:"float",name:"Float",plain:"Gentle 3D float and sway when untouched — stops on touch"},{id:"glow",name:"Glow",plain:"No move — shell colour light breathes softly"},{id:"still",name:"Still",plain:"Idle off — Pie Duo rests exactly where you left it"}];function Po(e){return _o.find((t)=>t.id===e)??_o[0]}function nd(e,t,n){let i=Po(t).id;if(n||i==="still"||!Number.isFinite(e))return{y:0,yaw:0,pitch:0,glow:0.5};let s=e/1000,r=0.5+0.5*Math.sin(s*(Math.PI*2/6));if(i==="glow")return{y:0,yaw:0,pitch:0,glow:r};return{y:Math.round(Math.sin(s*(Math.PI*2/7))*5*100)/100,yaw:Math.round(Math.sin(s*(Math.PI*2/11))*2.4*100)/100,pitch:Math.round(Math.sin(s*(Math.PI*2/9)+1.2)*1.1*100)/100,glow:r}}var Wn=[{id:"home",label:"Home",icon:"⌂",plain:"Pie OS home — continue, profile, both screens yours"},{id:"game",label:"Cohen Laban Universe",icon:"\uD83C\uDF0D",plain:"Games — quick Cluster Dual here, full Shalom Town game in Pie Duo"},{id:"learn",label:"Academy",icon:"\uD83C\uDF93",plain:"Hebrew Learning quiz with Ren — letters, sounds, one word"},{id:"bible",label:"Bible",icon:"\uD83D\uDCD6",plain:"Bible study reader — opened and studied, never a weapon"},{id:"movies",label:"Movies",icon:"\uD83C\uDFAC",plain:"Giant Pie Cinema Wall panel player — not a finished feature"},{id:"music",label:"Music",icon:"\uD83C\uDFB5",plain:"Your own music files, on this device, nothing uploaded"},{id:"gallery",label:"Gallery",icon:"\uD83D\uDDBC️",plain:"Journey panels viewer — Christian art scenes"},{id:"achievements",label:"Achievements",icon:"\uD83C\uDFC6",plain:"Collection — observance cards, Christmas Eve Nun ner lamp card Psalm 119:105, stamps, trophies and progress"},{id:"library",label:"Library",icon:"\uD83D\uDC8E",plain:"Digital cartridges, observance card shelf, added apps and quick resume"},{id:"books",label:"3D Books",icon:"\uD83D\uDCDA",plain:"Book cartridge — digital 3D book games learning community gallery, two glass pages side by side"},{id:"ar",label:"AR Glasses",icon:"\uD83E\uDD7D",plain:"AR glasses specs concept targets and AR Pie Duo 3D — Anchor Follow Cinema Study, camera only with permission, WebXR where supported"},{id:"design",label:"Design Studio",icon:"\uD83D\uDCD0",plain:"CAD design graphic designer gaming design flat-pack room planner — translucent 3D Pie Duo colour options, blueprint parts, poster palettes, gaming setups, room pieces and assembly steps"},{id:"spaces",label:"Muse Spaces",icon:"\uD83E\uDDE9",plain:"Meta Muse Space cartridges — clear cartridges for your Spaces cohenseries biblical-hebrew biblical-hearts-rpg shalom-town-3d cohenimlabanim-youtube-study cohen-series-manufacturing-study, preview here, open the real Space in Muse"},{id:"store",label:"Store",icon:"\uD83D\uDED2",plain:"Storehouse designs — enquiries only, no fake checkout"},{id:"community",label:"Community",icon:"\uD83D\uDC65",plain:"Pass and play — crew consulted while building, no AI chat here, nothing faked"},{id:"sync",label:"Cloud Sync",icon:"☁️",plain:"Save export and import — no account cloud yet, honest"},{id:"charity",label:"Charity",icon:"❤️",plain:"Give with a pure heart — enquiries only, no fake donation"},{id:"settings",label:"Settings",icon:"⚙️",plain:"Customize Pie Duo — gestures, walls, glass, shell, views"},{id:"cartridges",label:"Cartridges",icon:"\uD83D\uDC8E",plain:"Clear digital 3D cartridges — place inside the Pie Duo, open, eject, swap"},{id:"zen",label:"Zen Calm",icon:"\uD83C\uDF3F",plain:"Quiet 3D garden around Pie Duo"},{id:"walls",label:"Other walls",icon:"\uD83E\uDDF1",plain:"North and entry wall options"}];function Wr(e){return Wn.find((t)=>t.id===e)??Wn[0]}function Io(e){let t=typeof e==="string"?e.trim().toLowerCase():"";if(!t)return[...Wn];let n=t.split(/\s+/).filter(Boolean);return Wn.map((s,r)=>{let a=s.label.toLowerCase(),o=`${a} ${s.plain.toLowerCase()} ${s.id}`;if(!n.every((c)=>o.includes(c)))return null;let l=r/100;if(a===t)l-=100;else if(a.startsWith(t))l-=50;else if(a.includes(t))l-=25;for(let c of n){if(a===c)l-=10;else if(a.startsWith(c))l-=6;else if(a.includes(c))l-=3;if(new RegExp(`\\b${c.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`).test(o))l-=40}return{a:s,score:l}}).filter((s)=>s!==null).sort((s,r)=>s.score-r.score).map((s)=>s.a)}var Or=[{id:"cross",icon:"✝️",name:"Gold Cross"},{id:"alef",icon:"א",name:"Alef Ally"},{id:"tav",icon:"ת",name:"Tav Gate"},{id:"lamp",icon:"\uD83E\uDE94",name:"Lamp"},{id:"earth",icon:"\uD83C\uDF0D",name:"Earth"},{id:"dove",icon:"\uD83D\uDD4A️",name:"Dove"}];function fp(e){return Or.find((t)=>t.id===e)??Or[0]}function Mn(e,t){let n=typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0;return Math.max(0,Math.min(t,n))}function nn(e,t){if(!t)return 0;return((typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0)%t+t)%t}function pn(e,t){if(!Array.isArray(e))return[];return[...new Set(e.filter((n)=>typeof n==="string"&&t.includes(n)))]}function __(e,t){if(!Array.isArray(e))return[];return[...new Set(e.filter((n)=>typeof n==="number"&&Number.isInteger(n)&&n>=0&&n<t))]}var Ct=[{glyph:"א",name:"Alef",sound:"silent",meaning:"ox, beginning",value:1,word:"אָב",translit:"av",gloss:"father",color:"#e8edf2"},{glyph:"ב",name:"Bet",sound:"b",meaning:"house",value:2,word:"בַּיִת",translit:"bayit",gloss:"house",color:"#a9744f"},{glyph:"ג",name:"Gimel",sound:"g",meaning:"camel",value:3,word:"גָּמָל",translit:"gamal",gloss:"camel",color:"#a9744f"},{glyph:"ד",name:"Dalet",sound:"d",meaning:"door",value:4,word:"דֶּלֶת",translit:"delet",gloss:"door",color:"#22c55e"},{glyph:"ה",name:"He",sound:"h",meaning:"window, behold",value:5,word:"הַר",translit:"har",gloss:"mountain",color:"#22c55e"},{glyph:"ו",name:"Vav",sound:"v",meaning:"hook, and",value:6,word:"וָו",translit:"vav",gloss:"hook",color:"#22c55e"},{glyph:"ז",name:"Zayin",sound:"z",meaning:"sword",value:7,word:"זָהָב",translit:"zahav",gloss:"gold",color:"#ef4444"},{glyph:"ח",name:"Chet",sound:"ch",meaning:"fence, wall",value:8,word:"חַיִּים",translit:"chayyim",gloss:"life",color:"#ef4444"},{glyph:"ט",name:"Tet",sound:"t",meaning:"good",value:9,word:"טוֹב",translit:"tov",gloss:"good",color:"#ef4444"},{glyph:"י",name:"Yod",sound:"y",meaning:"hand",value:10,word:"יָד",translit:"yad",gloss:"hand",color:"#facc15"},{glyph:"כ",name:"Kaf",sound:"k",meaning:"palm",value:20,word:"כַּף",translit:"kaf",gloss:"palm",color:"#facc15"},{glyph:"ל",name:"Lamed",sound:"l",meaning:"goad, learn",value:30,word:"לָמַד",translit:"lamad",gloss:"he learned",color:"#facc15"},{glyph:"מ",name:"Mem",sound:"m",meaning:"water",value:40,word:"מַיִם",translit:"mayim",gloss:"water",color:"#14b8a6"},{glyph:"נ",name:"Nun",sound:"n",meaning:"fish",value:50,word:"נֵר",translit:"ner",gloss:"lamp",color:"#14b8a6"},{glyph:"ס",name:"Samekh",sound:"s",meaning:"support",value:60,word:"סֵפֶר",translit:"sefer",gloss:"book, scroll",color:"#14b8a6"},{glyph:"ע",name:"Ayin",sound:"ʿ (deep throat)",meaning:"spring, fountain",value:70,word:"עַיִן",translit:"ayin",gloss:"spring, fountain",color:"#a855f7"},{glyph:"פ",name:"Pe",sound:"p",meaning:"mouth",value:80,word:"פֶּה",translit:"peh",gloss:"mouth",color:"#a855f7"},{glyph:"צ",name:"Tsadi",sound:"ts",meaning:"righteous",value:90,word:"צַדִּיק",translit:"tzaddik",gloss:"righteous one",color:"#a855f7"},{glyph:"ק",name:"Qof",sound:"q",meaning:"back of the head",value:100,word:"קוֹל",translit:"qol",gloss:"voice",color:"#f97316"},{glyph:"ר",name:"Resh",sound:"r",meaning:"head",value:200,word:"רֹאשׁ",translit:"rosh",gloss:"head",color:"#f97316"},{glyph:"ש",name:"Shin",sound:"sh",meaning:"tooth, fire",value:300,word:"שָׁלוֹם",translit:"shalom",gloss:"peace",color:"#f97316"},{glyph:"ת",name:"Tav",sound:"t",meaning:"mark, final gate",value:400,word:"תּוֹרָה",translit:"Torah",gloss:"teaching",color:"#e8edf2"}];function mp(e,t){let n=nn(e,Ct.length),i=[n,(n+5)%22,(n+11)%22,(n+17)%22],s=nn(t,4),r=[...i.slice(s),...i.slice(0,s)];return{letter:Ct[n],choices:r.map((a)=>Ct[a]),answer:r.indexOf(n)}}function gp(e,t){if(e.name==="Alef"&&t.name==="Tav"||e.name==="Tav"&&t.name==="Alef")return"draw";return e.value>t.value?"win":e.value<t.value?"lose":"draw"}var Ai=[{ref:"Genesis 1:1",theme:"In the beginning — God creates"},{ref:"Psalm 119:105",theme:"A lamp and a light for the path"},{ref:"Joshua 1:9",theme:"Be strong and of good courage"},{ref:"Proverbs 3:5",theme:"Trust in the LORD with all thine heart"},{ref:"Isaiah 40:31",theme:"Wait upon the LORD, renew strength"},{ref:"Matthew 5:14",theme:"Ye are the light of the world"},{ref:"John 1:1",theme:"In the beginning was the Word"},{ref:"John 8:12",theme:"I am the light of the world"}],id=[{title:"The Journey Begins",icon:"\uD83C\uDF05",plain:"Young Cohen, Bible and backpack, morning light — claymation panel, honestly a panel player here, not a finished feature."},{title:"Letters Come Alive",icon:"א",plain:"Alef to Tav, living allies of light — never attacked, always helping."},{title:"Shalom Town",icon:"\uD83C\uDFF0",plain:"Plaza, fountain, Bethel Chapel and neighbours learning together."},{title:"Be a light. Be saved.",icon:"✝️",plain:"The motto over the stone city at sunset. Full film in the making, stepwise."}],sd=[{title:"Earth and Stone City",icon:"\uD83C\uDF0D",plain:"Reference home — Earth, stone city, gold light, Pie Duo centre."},{title:"Clear Cartridges",icon:"\uD83D\uDC8E",plain:"Translucent colour-coded digital cartridges, gold letters."},{title:"Zen Calm Garden",icon:"\uD83C\uDF3F",plain:"Bamboo, stone lanterns, still pond, raked gravel rings."},{title:"Holy Water Capsule",icon:"\uD83D\uDCA7",plain:"Shores of Sharon and Jordan holy water — never Jerusalem sand."}],Vr=[{name:"Book Cartridge — Digital 3D Book",plain:"Placed in Storehouse first. Clear Samekh cartridge, glass book with games, learning, community and gallery pages. Digital here; physical concept only, not made or sold. Enquiry only."},{name:"Letter Cards — clusters of three",plain:"63×88 translucent gold-lettered, one Zero Card introduces the colour code. Enquiry only."},{name:"Tav Gate Card — standalone",plain:"Bought on its own, never in a cluster, with one clear Zero Card. Enquiry only."},{name:"White Moccasins",plain:"White ankle moccasins, gold and blue beads. Enquiry only."},{name:"Translucent Notebook",plain:"Colour-coded EDC notebook with achievement slots. Enquiry only."}],Os=[{id:"christmas-eve-nun-2026",icon:"✝️",name:"Christmas Eve — Nun, Lamp",observance:"Christmas Eve",dateLabel:"December 24, 2026",dateISO:"2026-12-24",greeting:"Merry Christmas Eve, Cohen",glyph:"נ",letter:"Nun",sound:"n",meaning:"fish",value:50,word:"נֵר",translit:"ner",gloss:"lamp",ref:"Psalm 119:105",quote:"Thy word is a lamp unto my feet, and a light unto my path.",motto:"Be a light. Be saved.",plain:"Observance card for your collection — Nun, ner, lamp. Kept on this device."}];var Lo=[{id:"first-light",icon:"✝️",name:"First Light",plain:"Open Pie Duo home"},{id:"cart-1",icon:"\uD83D\uDC8E",name:"Cartridge Click",plain:"Load your first digital cartridge"},{id:"cart-10",icon:"\uD83C\uDFC6",name:"Ten Stamps",plain:"Collect 10 cartridge stamps"},{id:"cart-11",icon:"\uD83C\uDFC6",name:"Eleven Stamps",plain:"Collect 11 cartridge stamps"},{id:"cart-full",icon:"\uD83D\uDC51",name:"Full Shelf",plain:"Collect all 17 cartridge stamps — Space cartridges too"},{id:"book-1",icon:"\uD83D\uDCDA",name:"First Pages",plain:"Turn a page in the digital 3D book"},{id:"quiz-5",icon:"\uD83C\uDF93",name:"Ren's Student",plain:"Answer 5 Hebrew quiz questions right"},{id:"quiz-best-5",icon:"\uD83D\uDD25",name:"Letter Streak",plain:"Best quiz streak of 5"},{id:"duel-1",icon:"⚔️",name:"Cluster Dual Win",plain:"Win a Cluster Dual quick match — bots go home righteous"},{id:"duel-5",icon:"\uD83D\uDC51",name:"Dual Champion",plain:"Win 5 Cluster Dual quick matches"},{id:"gems-8",icon:"א",name:"Letter Friends",plain:"Meet 8 letter gems"},{id:"bible-mark",icon:"\uD83D\uDCD6",name:"Lamp Bookmark",plain:"Bookmark a Bible verse"},{id:"zen",icon:"\uD83C\uDF3F",name:"Zen Calm",plain:"Rest in the quiet garden"}];function rd(e){let t=["first-light"];if(e.cartStamps.length>=1)t.push("cart-1");if(e.cartStamps.length>=10)t.push("cart-10");if(e.cartStamps.length>=11)t.push("cart-11");if(e.cartStamps.length>=Vn.length)t.push("cart-full");if(e.quizRight>=5)t.push("quiz-5");if(e.quizBest>=5)t.push("quiz-best-5");if(e.duelWins>=1)t.push("duel-1");if(e.duelWins>=5)t.push("duel-5");if(e.gemsSeen.length>=8)t.push("gems-8");if(e.bibleMarks.length>=1)t.push("bible-mark");if(e.zenCalm)t.push("zen");if((e.bookTurns??0)>=1)t.push("book-1");return t}function yp(e){return e.cartStamps.length*20+e.quizRight*10+e.duelWins*25+e.gemsSeen.length*5+e.bibleMarks.length*10+Math.min(e.bookTurns??0,50)*2}function _p(e){let t=Mn(e,999999),n=Math.floor(Math.sqrt(t/50))+1,i=(n-1)*(n-1)*50,s=n*n*50;return{level:n,into:t-i,need:s-i}}var Dr=[{id:"pray",name:"Pray for someone today"},{id:"kind-word",name:"Speak a kind word"},{id:"share",name:"Share food or help a neighbour"},{id:"learn",name:"Learn a Hebrew letter and teach it"},{id:"light",name:"Be a light — one good work"}];function vp(e,t){if(!Wn.some((n)=>n.id===t))return e.slice(0,6);return[t,...e.filter((n)=>n!==t)].slice(0,6)}function ts(e,t){return e.includes(t)?e.filter((n)=>n!==t):[...e,t]}function xp(e,t){return[t.slice(0,140),...e.filter((n)=>!n.startsWith("kind:"))].slice(0,20)}function Ws(e){if(e==="spaces")return"Preview here";if(["game","learn","movies","gallery","achievements","library","books","ar","design","cartridges","zen","home","settings","walls"].includes(e))return"Play here";if(["music","sync","bible","community"].includes(e))return"On this device";return"Enquiries only"}function bp(e){if(e[0])return"activate";if(e[1])return"back";if(e[4])return"prev";if(e[5])return"next";if(e[9])return"settings";if(e[12])return"up";if(e[13])return"down";if(e[14])return"left";if(e[15])return"right";return null}var Ki=[{id:"letters-of-light",title:"Letters of Light",category:"Learning",icon:"א",color:"#facc15",plain:"Meet the Hebrew letters, living allies — sound, meaning, number, one word. Full quiz in Academy.",pages:[{icon:"✝️",heading:"Letters of Light",body:"Be a light. Be saved. Twenty-two letters walk with you — allies, never enemies. Say each sound out loud, then turn the page."},{icon:"א",heading:"Alef א · Bet ב",body:"Alef — silent, ox and beginning, number 1, אָב av, father. Bet — b, house, number 2, בַּיִת bayit, house. The beginning makes a home."},{icon:"ג",heading:"Gimel ג · Dalet ד",body:"Gimel — g, camel, number 3. Dalet — d, door, number 4, דֶּלֶת delet, door. Walk through the door and learn."},{icon:"ל",heading:"Lamed ל learns",body:"Lamed — l, goad and learn, number 30. לָמַד lamad — he learned. Ren quizzes you in Academy; this book keeps the letters near."},{icon:"מ",heading:"Mem מ · Nun נ",body:"Mem — m, water, number 40, מַיִם mayim, water. Nun — n, fish, number 50, נֵר ner, lamp. Water and lamp-light for the path."},{icon:"ס",heading:"Samekh ס — sefer",body:"Samekh — s, support, number 60. סֵפֶר sefer — book, scroll. This Book Pie cartridge carries Samekh, the letter that holds the book up."},{icon:"ש",heading:"Shin ש · Tav ת",body:"Shin — sh, fire, number 300, שָׁלוֹם shalom, peace. Tav — t, mark and final gate, number 400. Alef to Tav, beginning to gate."},{icon:"\uD83C\uDFC6",heading:"Your turn",body:"Open Academy and answer Ren out loud. Collect letter gems, earn stamps, and teach one letter to a friend today."}]},{id:"shalom-town-tales",title:"Shalom Town Tales",category:"Games",icon:"\uD83C\uDF0D",color:"#38bdf8",plain:"A gentle game story — plaza, fountain, chapel, neighbours learning together.",pages:[{icon:"\uD83C\uDF05",heading:"Shalom Town Tales",body:"Morning light over the plaza. The fountain sparkles, neighbours wave, and your letter companions are ready to walk with you."},{icon:"⛲",heading:"The healing fountain",body:"Rest here and be refreshed. In Pie Duo the town is yours to explore — labels appear when you are near, nothing blocks your play."},{icon:"⛪",heading:"Bethel Chapel",body:"A quiet place to pray and study. The Bible is opened and studied here, never used as a weapon."},{icon:"\uD83C\uDF93",heading:"Lamed Letter School",body:"Each level frees a letter character and teaches its sound, shape, meaning and a real Hebrew word. Twenty-three levels, Alef to Tav."},{icon:"⚔️",heading:"Cluster Dual",body:"Your letter cards deliver verse light. Bad bots are sent home to become righteous — nobody is killed, letters are never attacked."},{icon:"\uD83C\uDFC6",heading:"Achievement card",body:"Finish a level, earn its card. Your favourite card shines on Home, in your collection, and in Cluster Dual."},{icon:"\uD83D\uDED2",heading:"The Storehouse",body:"Clear cards, capsules and designs with honest labels. Enquiries only — confirmed outside the app, nothing fake."},{icon:"✝️",heading:"Be a light",body:"Play, learn, collect, interact — then go and be a light in your own town today. Be a light. Be saved."}]},{id:"cluster-dual-guide",title:"Cluster Dual Guide",category:"Games",icon:"⚔️",color:"#ef4444",plain:"How Cluster Dual works — four-card reserve, higher value, Alef meets Tav.",pages:[{icon:"⚔️",heading:"Cluster Dual Guide",body:"A duel of letter cards. Letters deliver the blows but are never targeted — they are your allies, always safe."},{icon:"\uD83C\uDCCF",heading:"Four-Card Reserve",body:"Draw four cards, reserve three, reveal the fourth. Refill one, then the final three one by one — twenty-two battles in the full duel."},{icon:"\uD83D\uDD22",heading:"Higher value wins",body:"Alef is 1, Tav is 400. The higher letter value wins the battle. A tie scores no point for either side."},{icon:"א",heading:"Alef meets Tav",body:"Beginning meets final gate: Alef against Tav is a draw, and the round is replayed. That is the canon — it never changes."},{icon:"\uD83D\uDC65",heading:"Pass and play",body:"Two players, one Pie Duo, taking turns with kindness. Community here is same-device — no chat, nothing faked."},{icon:"\uD83E\uDE99",heading:"Pure Shekels",body:"Win shekels in the game to replay and collect. Pure Shekels are in-game only — never real money, never dollars."},{icon:"\uD83C\uDFAE",heading:"Play it here",body:"Games on Pie OS deals a quick four-battle match right now. The full twenty-two-card duel lives in Pie Duo."},{icon:"✝️",heading:"Good game",body:"Win or learn — no losing is punished here. Shake hands, thank your letters, and play again."}]},{id:"community-of-light",title:"Community of Light",category:"Community",icon:"\uD83D\uDC65",color:"#60a5fa",plain:"Learning together — family, friends, pass and play, kind words.",pages:[{icon:"\uD83D\uDC65",heading:"Community of Light",body:"Cohen Series is about community learning. Clean, clear, consistent, orderly — honest labels and progress saved."},{icon:"\uD83C\uDFE0",heading:"Learn at home",body:"Read a page together, say the Hebrew word out loud, and let the youngest reader turn the page. Easy for everybody."},{icon:"\uD83E\uDD1D",heading:"Pass and play",body:"Hand the Pie Duo over. Player one, player two — the scoreboard in Community keeps it friendly."},{icon:"\uD83D\uDCAC",heading:"Kind words",body:"Speak a kind word today. Charity on Pie OS turns kind acts into a daily habit, one small light at a time."},{icon:"\uD83C\uDF93",heading:"Teach one letter",body:"Learn a letter, teach a letter. That is how the community grows — each one, teach one, with patience."},{icon:"✉️",heading:"Enquiries, honestly",body:"Storehouse and charity are enquiries by email, awaiting confirmation. No fake checkout, no donation taken in the app."},{icon:"\uD83D\uDD4A️",heading:"Safe and simple",body:"No open chat, no accounts faked. Families can trust what the labels say — what is here is really here."},{icon:"✝️",heading:"Be a light together",body:"A community of light is built page by page, letter by letter, friend by friend. Be a light. Be saved."}]},{id:"gallery-of-the-journey",title:"Gallery of the Journey",category:"Gallery",icon:"\uD83D\uDDBC️",color:"#a855f7",plain:"Journey panels — Earth and stone city, clear cartridges, Zen garden, holy water.",pages:[{icon:"\uD83D\uDDBC️",heading:"Gallery of the Journey",body:"Panels from the Cohen Laban journey — handcrafted scenes of faith, Hebrew, church, questions, music and discovery."},{icon:"\uD83C\uDF0D",heading:"Earth and stone city",body:"The reference home: Earth rising, stone city at sunset, gold light, and Pie Duo centre with both screens alive."},{icon:"\uD83D\uDC8E",heading:"Clear cartridges",body:"Translucent colour-coded digital cartridges with gold letters — games, movies, music, books and more, placed inside Pie Duo."},{icon:"\uD83C\uDF3F",heading:"Zen Calm garden",body:"Bamboo, stone lanterns, a still pond and raked gravel rings. Quiet rest around the Duo, breathing gold light."},{icon:"\uD83D\uDCA7",heading:"Holy water capsule",body:"Every capsule holds Shores of Sharon and Jordan holy water, with no label text on the capsule itself."},{icon:"\uD83C\uDFAC",heading:"The Journey Begins",body:"Young Cohen, Bible and backpack, morning light. The film and comic grow stepwise — Cohen shows, not tells."},{icon:"\uD83C\uDFF0",heading:"Shalom Town",body:"Plaza, fountain, chapel and neighbours. The town in the gallery is the town you play in Pie Duo."},{icon:"✝️",heading:"Motto over the city",body:"Be a light. Be saved. — over the stone city at sunset, on both screens, every day."}]},{id:"bible-study-companion",title:"Bible Study Companion",category:"Bible study",icon:"\uD83D\uDCD6",color:"#f5b841",plain:"Study references and themes — open your Bible; full interlinear reader in Pie Duo.",pages:[{icon:"\uD83D\uDCD6",heading:"Bible Study Companion",body:"Opened and studied, never a weapon. This book gives references and themes — open your Bible and read the words there."},{icon:"\uD83C\uDF05",heading:"Genesis 1:1",body:"In the beginning — God creates. Study theme: beginnings, light, and the God who speaks worlds into being."},{icon:"\uD83E\uDE94",heading:"Psalm 119:105",body:"A lamp and a light for the path. Study theme: God's word guiding each step, Nun's lamp נֵר ner."},{icon:"\uD83D\uDCAA",heading:"Joshua 1:9",body:"Be strong and of good courage. Study theme: courage for the journey, God with you wherever you go."},{icon:"❤️",heading:"Proverbs 3:5",body:"Trust in the LORD with all thine heart. Study theme: trust over leaning on your own understanding."},{icon:"\uD83E\uDD85",heading:"Isaiah 40:31",body:"Wait upon the LORD, renew strength. Study theme: waiting, wings, running and not growing weary."},{icon:"\uD83D\uDCA1",heading:"Matthew 5:14 · John 8:12",body:"Ye are the light of the world; I am the light of the world. Study theme: the motto — Be a light. Be saved."},{icon:"\uD83D\uDD16",heading:"Your journal",body:"Bookmark a reference in Bible on Pie OS and write what you learned. The full interlinear KJV reader lives in Pie Duo."}]},{id:"storehouse-catalogue",title:"Storehouse Catalogue",category:"Storehouse",icon:"\uD83D\uDED2",color:"#fbbf24",plain:"What the Storehouse holds — real designs, honest labels, enquiries only.",pages:[{icon:"\uD83D\uDED2",heading:"Storehouse Catalogue",body:"Placed in Storehouse first: the Book Cartridge itself. Real designs, honest labels, enquiries only — no invented prices."},{icon:"\uD83D\uDCDA",heading:"Book Cartridge",body:"Clear Samekh cartridge with this glass 3D book inside — games, learning, community, gallery. Digital here; physical concept only."},{icon:"\uD83C\uDCCF",heading:"Letter cards",body:"Clusters of three, 63×88 translucent and gold-lettered, one Zero Card introducing the colour code in each cluster."},{icon:"\uD83D\uDC51",heading:"Tav Gate Card",body:"Standalone, bought on its own, never in a cluster — its purchase includes one clear Zero Card."},{icon:"\uD83D\uDCA7",heading:"Capsules",body:"Eight capsules, blue Alef-Bet-Gimel through black and gold Tav, each holding Shores of Sharon and Jordan holy water."},{icon:"\uD83D\uDC5F",heading:"White moccasins",body:"White ankle moccasins with gold and blue beads — a real design with real making specs, enquiry only."},{icon:"\uD83D\uDCD3",heading:"Translucent notebook",body:"Colour-coded notebook with achievement slots — your letters, stamps and study notes in one place."},{icon:"✉️",heading:"How enquiries work",body:"Add to your enquiry, send the email, and wait for confirmation outside the app. Nothing is charged here, ever."}]}];function Bs(e){return Ki.find((t)=>t.id===e)??Ki[0]}function $r(e){return Math.max(1,Math.ceil(e.pages.length/2))}function Fn(e,t){let n=typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0;return Math.max(0,Math.min($r(t)-1,n))}function Sp(e,t){let n=Fn(t,e),i=e.pages[n*2]??e.pages[0],s=e.pages[n*2+1]??{icon:"✝️",heading:"Be a light. Be saved.",body:"The end of this book — and the beginning of doing it. Turn back and read again, or pick another book."};return[i,s]}function Mp(e,t,n){return Fn(Fn(t,e)+n,e)}function ad(e,t){return`${e}:${t}`}function v_(e){if(!Array.isArray(e))return[];let t=new Set(Ki.flatMap((n)=>Array.from({length:$r(n)},(i,s)=>ad(n.id,s))));return[...new Set(e.filter((n)=>typeof n==="string"&&t.has(n)))].slice(0,60)}function Do(e,t){return Math.round((Fn(t,e)+1)/$r(e)*100)}function x_(e){let t=e&&typeof e==="object"?e:{},n={};for(let i of Ki)if(i.id in t)n[i.id]=Fn(t[i.id],i);return n}var od={name:"Pie Duo AR Glasses — concept",plain:"Concept target — not made, not sold, not measured, no price, no preorder. Targets to explore, not simultaneously achieved. AR Pie Duo 3D runs here on your phone; WebXR only where browser and headset support it.",motto:"Be a light. Be saved."},wp=[{id:"display",name:"Display target",value:"Dual micro-OLED · 1920 × 1200 per eye",plain:"Two wide Pie OS screens, one per eye — Bible pages side by side, never stacked."},{id:"fov",name:"Field of view target",value:"52–58° diagonal",plain:"Wide enough for both screens and the room around them; comfort before size."},{id:"refresh",name:"Refresh target",value:"90–120 Hz",plain:"Smooth page turns, duel light and gentle idle; still under Reduced Motion."},{id:"brightness",name:"Brightness target",value:"1,000+ nits perceived · electrochromic dimming",plain:"Readable indoors and shade; dimming protects eyes and battery."},{id:"tracking",name:"Tracking target",value:"6DoF inside-out · 3DoF fallback",plain:"Anchor the Duo to a desk, or Follow gently; no room scan uploaded."},{id:"weight",name:"Weight target",value:"Under 90 g target, glasses only",plain:"Excludes cable and phone/puck. Targets to explore together — not measured, not simultaneously achieved."},{id:"compute",name:"Compute target",value:"Phone / USB-C puck · Pie OS companion",plain:"Pie Duo stays parent; glasses are a window, never a second OS."},{id:"audio",name:"Audio target",value:"Open-ear speakers · 4-mic array",plain:"Hear the room and Ren; microphones off unless Cohen turns them on."},{id:"fit",name:"Fit target",value:"IPD adjustment · prescription inserts · myopia dial option",plain:"Clear for more eyes; no medical claim, optician inserts stay separate."},{id:"privacy",name:"Privacy rule",value:"Camera/mic off by default · on-device only",plain:"No recording, no upload, no open chat for children; parent gate for settings."},{id:"shell",name:"Shell target",value:"Translucent colour-coded · gold cross emblem",plain:"Crystal Clear and Cohen colours; cross/logo only, never an eye button."},{id:"battery",name:"Battery target",value:"2–4 hours glasses · puck extends",plain:"Honest session target, not a promise; USB-C charging in case."}],vo=[{id:"anchor",name:"Anchor",icon:"⚓",plain:"Pie Duo stays in one place in your room — desk, table, pedestal."},{id:"follow",name:"Follow",icon:"\uD83E\uDDED",plain:"Pie Duo follows gently, always in reach, never spinning."},{id:"cinema",name:"Cinema",icon:"\uD83C\uDFAC",plain:"Wide screens big and calm — movies, gallery, Universe."},{id:"study",name:"Study",icon:"\uD83D\uDCD6",plain:"Bible and Hebrew close and clear — two pages side by side."}];function Vs(e){return vo.find((t)=>t.id===e)??vo[0]}function Xr(e){let t=typeof e==="number"&&Number.isFinite(e)?e:1.6;return Math.round(Math.max(0.8,Math.min(4,t))*10)/10}function No(e){let t=typeof e==="number"&&Number.isFinite(e)?e:1;return Math.round(Math.max(0.6,Math.min(1.8,t))*100)/100}function ld(e,t=52){let n=Xr(e),i=Math.max(20,Math.min(80,Number.isFinite(t)?t:52));return Math.round(2*n*Math.tan(i*Math.PI/180/2)*100)/100}function cd(e,t,n){let i=Vs(e),s=Xr(t),r=No(n),a={anchor:[0,0,-s],follow:[0,0.08,-Math.min(s,1.8)],cinema:[0,0.12,-Math.max(s,2.4)],study:[0,-0.05,-Math.min(s,1.2)]}[i.id],o=r*(i.id==="cinema"?1.35:i.id==="study"?0.9:1);return{mode:i.id,x:a[0],y:a[1],z:a[2],scale:Math.round(o*100)/100,widthM:ld(s)}}var xo=[{id:"cad",name:"CAD",icon:"\uD83D\uDCD0",plain:"Blueprint bench — translucent Pie Duo, parts, hinge, cartridge bay"},{id:"graphic",name:"Graphic",icon:"\uD83C\uDFA8",plain:"Poster bench — Cohen Series palettes and layouts, motto first"},{id:"gaming",name:"Gaming",icon:"\uD83C\uDFAE",plain:"Gaming design bench — setups for play, duel, cinema, study"},{id:"room",name:"Flat-pack Room",icon:"\uD83E\uDE91",plain:"Room planner — pick pieces, see footprint, assembly steps"}];function dd(e){return xo.find((t)=>t.id===e)??xo[0]}var bo=[{id:"front",name:"Front",plain:"Both wide screens, gold hinge spine, deck"},{id:"side",name:"Side",plain:"Hinge fold profile, thin translucent shell"},{id:"top",name:"Top",plain:"Cartridge bay in the top spine, deck footprint"},{id:"exploded",name:"Exploded",plain:"Parts pulled apart — shell, screens, hinge, bay, deck"}];function hd(e){return bo.find((t)=>t.id===e)??bo[0]}var Ep=[{id:"shell",name:"Translucent shell",size:"2 × wide panels · concept 16.8 × 9.6 × 0.6 Pie units each",plain:"Colour-coded clear shell — Crystal Clear and Cohen colours, never opaque"},{id:"screens",name:"Wide screens",size:"2 × concept 15.2 × 8.2 Pie units active",plain:"Pie OS live on both, side by side, never stacked"},{id:"hinge",name:"Gold hinge spine",size:"0–180° · detents Closed/Laptop/Book/Flat",plain:"Open close rotate flip — the spine is the book spine too"},{id:"bay",name:"Cartridge bay",size:"Concept 5.4 × 0.8 Pie units slot in top spine",plain:"Clear digital cartridges slide inside the Pie Duo"},{id:"deck",name:"Deck",size:"Concept 34 × 2.8 × 1 Pie units",plain:"Attached base carrying the gold dock — part of the Duo, no outside button"},{id:"emblem",name:"Cross emblem",size:"Gold cross + open book",plain:"Cross/logo only — no menorah, no Star, no eye button"}],So=[{id:"crystal-gold",name:"Crystal Gold",bg:"#0a1936",accent:"#f2c94c",glow:"#38bdf8",plain:"Reference look — deep blue, gold light, crystal"},{id:"river-teal",name:"River Teal",bg:"#04231f",accent:"#2dd4bf",glow:"#f2c94c",plain:"Jordan water teal with gold"},{id:"ember",name:"Ember Red",bg:"#2a0a12",accent:"#f87171",glow:"#fbbf24",plain:"Warm ember glow, gold trim"},{id:"amethyst",name:"Crown Amethyst",bg:"#1e1038",accent:"#c084fc",glow:"#f2c94c",plain:"Violet crown night, gold cross"},{id:"dawn",name:"Dawn Desert",bg:"#2a1c08",accent:"#fbbf24",glow:"#7dd3fc",plain:"Desert dawn gold, sky edge"}];function ud(e){return So.find((t)=>t.id===e)??So[0]}var Mo=[{id:"hero",name:"Hero Duo",plain:"Pie Duo centre, motto under, tiles below"},{id:"split",name:"Two Screens",plain:"Left menu, right Universe — like the reference"},{id:"letter",name:"Letter Light",plain:"One Hebrew letter ally big, Cohen 5 under"},{id:"book",name:"Open Book",plain:"Two pages side by side, gold spine centre"}];function pd(e){return Mo.find((t)=>t.id===e)??Mo[0]}var wo=[{id:"desk-play",name:"Desk Play",plain:"Laptop angle on deck, controller near, cartridges in drawer",needs:["desk","drawer","lamp"]},{id:"cinema-duel",name:"Cinema Duel",plain:"Flat wide screens, bench seating, cinema wall behind",needs:["bench","shelf"]},{id:"study-quest",name:"Study Quest",plain:"Book angle, Bible + Hebrew close, quiet lamp light",needs:["desk","shelf","lamp"]},{id:"zen-coop",name:"Zen Co-op",plain:"Garden corner, pass-and-play, calm breathing light",needs:["zen","bench"]}];function Uo(e){return wo.find((t)=>t.id===e)??wo[0]}var ii=[{id:"desk",name:"Pie Desk",icon:"\uD83D\uDDA5️",footprint:1.44,plain:"Desk for the Duo on its deck, monitor and lamp space",steps:["Lay two side panels flat","Slot the top panel in","Gold cross caps on the corners"]},{id:"shelf",name:"Cartridge Shelf",icon:"\uD83D\uDC8E",footprint:0.72,plain:"Clear shelves for cartridges, cards and books",steps:["Stand the two uprights","Slide three clear shelves in","Letter gems along the top"]},{id:"pedestal",name:"Duo Pedestal",icon:"\uD83E\uDD67",footprint:0.64,plain:"Lit round pedestal — Pie Duo centre, like the reference",steps:["Join the ring halves","Set the light disc inside","Place the Duo, gold trim up"]},{id:"bench",name:"Cinema Bench",icon:"\uD83C\uDFAC",footprint:1.8,plain:"Two-seat bench facing the giant cinema wall",steps:["Slot legs into the base","Lay the cushion panels","Armrests with cartridge slots"]},{id:"drawer",name:"Library Drawer",icon:"\uD83D\uDDC4️",footprint:0.54,plain:"Second drawer for added apps and book cartridges",steps:["Fold the drawer box","Slide it into the frame","Gold pull with cross"]},{id:"lamp",name:"Lamp of the Word",icon:"\uD83E\uDE94",footprint:0.16,plain:"Warm lamp — ner, a lamp unto my feet",steps:["Stand the stem","Fit the glass shade","Warm light, never harsh"]},{id:"zen",name:"Zen Corner",icon:"\uD83C\uDF3F",footprint:1.2,plain:"Bamboo, stones, raked gravel rings only",steps:["Lay the gravel tray","Place stones and bamboo","Rake the rings calm"]},{id:"wall",name:"Wall Panels",icon:"\uD83E\uDDF1",footprint:0.3,plain:"Other-wall panels — library, gallery, academy, garden",steps:["Hang the rail level","Clip panels on","Swap any time, no tools"]}];function $s(e){return ii.find((t)=>t.id===e)}function Tp(e){let t=pn(e,ii.map((n)=>n.id));return Math.round(t.reduce((n,i)=>n+($s(i)?.footprint??0),0)*100)/100}function Ap(e){return pn(e,ii.map((n)=>n.id)).flatMap((n)=>{let i=$s(n);return i?i.steps.map((s)=>`${i.name}: ${s}`):[]})}function Cp(e,t){let n=Uo(e).needs,i=pn(t,ii.map((s)=>s.id));return{ready:n.filter((s)=>i.includes(s)),missing:n.filter((s)=>!i.includes(s))}}var Ti=8,Rp=6,b_="S..o..g..##.o#....g.o.T..#.##.....o..b...g..o...",Br=[{id:"path",name:"Path",icon:"\uD83D\uDEE4️",tile:"o"},{id:"wall",name:"Wall / tree",icon:"\uD83C\uDF33",tile:"#"},{id:"gem",name:"Letter gem",icon:"\uD83D\uDC8E",tile:"g"},{id:"start",name:"Player start",icon:"✝️",tile:"S"},{id:"gate",name:"Tav gate",icon:"ת",tile:"T"},{id:"bot",name:"Bad-bot start",icon:"\uD83E\uDD16",tile:"b"},{id:"erase",name:"Erase",icon:"\uD83E\uDDFD",tile:"."}];function fd(e){let t=typeof e==="string"?e.replace(/[^.#ogSTb]/g,""):"";return t.length===Ti*Rp?t:b_}function Pp(e,t,n){let i=fd(e).split(""),s=typeof t==="number"&&Number.isInteger(t)?t:-1,r=Br.find((a)=>a.id===n)??Br[0];if(s<0||s>=i.length)return i.join("");if(r.tile==="S"||r.tile==="T"){let a=i.indexOf(r.tile);if(a>=0)i[a]="."}return i[s]=r.tile,i.join("")}function Ip(e){let t=fd(e),n=[...t].filter((o)=>o==="g").length,i=t.indexOf("S"),s=t.indexOf("T");if(i<0)return{ok:!1,gems:n,plain:"No player start yet — paint ✝️ Player start."};if(s<0)return{ok:!1,gems:n,plain:"No Tav gate yet — paint ת Tav gate."};let r=new Set([i]),a=[i];while(a.length){let o=a.shift(),l=o%Ti,c=Math.floor(o/Ti);for(let[h,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let u=l+h,g=c+d,b=g*Ti+u;if(u<0||g<0||u>=Ti||g>=Rp||r.has(b)||t[b]==="#")continue;r.add(b),a.push(b)}}return r.has(s)?{ok:!0,gems:n,plain:`✓ Path to the Tav gate is open · ${n} letter gem${n===1?"":"s"} to collect. Playtest here; full Universe in Pie Duo.`}:{ok:!1,gems:n,plain:"No path to the gate yet — open one tile or move a wall."}}var j=(e)=>document.getElementById(e),S_=j("status"),Xp=j("info-title"),qp=j("info-body"),Lp=j("info-extra"),m=zr(null);try{m=zr(JSON.parse(window.localStorage.getItem(Eo)??"null"))}catch{}var Dp=0,Np=!1,Ie=()=>{window.clearTimeout(Dp),Dp=window.setTimeout(()=>{try{window.localStorage.setItem(Eo,JSON.stringify(m))}catch{if(!Np)Np=!0,he("Save could not write on this device — progress may not keep. Export a save in Cloud Sync.")}},180)},he=(e)=>{S_.textContent=e},Up=0;function mt(e){let t=document.getElementById("gesture-toast");if(!t)return;t.textContent=e,t.classList.add("show"),window.clearTimeout(Up),Up=window.setTimeout(()=>t.classList.remove("show"),1100)}var vd=null,xd=null,bd=null,Ks=null,Rd=null,Yp=null,jr=null,Qr=null,ea=null,ta=null,Sd=null,Bo=null,Ys=[],zo=null;function $o(){Ys.forEach(({el:e,url:t})=>{e.pause(),e.remove(),URL.revokeObjectURL(t)}),Ys.length=0,zo=null}var Xs=null;function Zt(){if(!m.sound)return;try{Xs??=new AudioContext,Xs.resume().catch(()=>{});let e=Xs.createOscillator(),t=Xs.createGain(),n=Xs.currentTime;e.type="sine",e.frequency.value=659.25,t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(0.1,n+0.03),t.gain.exponentialRampToValueAtTime(0.001,n+0.5),e.connect(t).connect(Xs.destination),e.start(n),e.stop(n+0.55)}catch{}}function $e(e=12){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;try{navigator.vibrate?.(e)}catch{}}var M_=[["⌂","Home","Pie OS home — continue and profile","home","Home"],["\uD83C\uDF0D","Cohen Laban Universe","Play Cluster Dual here","game","Universe"],["\uD83C\uDF93","Academy","Hebrew Learning quiz with Ren","learn","Academy"],["\uD83D\uDDBC️","Gallery","Journey panels viewer","gallery","Gallery"],["\uD83D\uDED2","Store","Storehouse — enquiries only","store","Store"],["⚙️","Settings","Customize Pie Duo your way","settings","Settings"]],w_=[["\uD83D\uDCD6","Bible","Study","bible","Bible"],["א","Hebrew Learning","Quiz","learn","Hebrew"],["\uD83C\uDFAE","Games","Play here","game","Games"],["\uD83C\uDFAC","Movies","Panel player","movies","Movies"],["\uD83C\uDFC6","Achievements","Collection","achievements","Awards"],["\uD83D\uDC65","Community","Pass and play","community","People"],["☁️","Cloud Sync","Save backup","sync","Cloud"],["❤️","Charity","Kind acts","charity","Charity"]],Xo=!1,Rn=!1,Zp=!1,ri=null,Jp=!1;function Pn(){let e=document.getElementById("device");if(!e)return;let t=document.getElementById("customize"),n=Rn||m.screenSize==="wide"&&rn==="home"&&(!t||t.hidden)&&!Xo;e.dataset.layout=m.screenSize==="fill"&&!Rn?"fill":n?"wide":"use",e.dataset.pose=Rn?"laptop":"";let i=up(m.screenSize,window.innerWidth,window.innerHeight);e.dataset.eachAspect=String(i.eachAspect);let s=document.getElementById("rotate-hint");if(s)s.hidden=!(n&&!Zp&&window.matchMedia("(max-width: 640px) and (orientation: portrait)").matches)}var Fp={home:["Pie OS Home","Office on one side, giant cinema on the other, your choice on the other walls. Both screens are yours — continue where you left off."],game:["\uD83C\uDFAE Games — Cluster Dual","Play here now: pick a letter card, higher value wins the battle, Alef vs Tav is a draw and replays. Letters are allies delivering verse light; bad bots go home righteous, never killed. Full Shalom Town 23-level Universe lives in Pie Duo."],movies:["\uD83C\uDFAC Movies — Giant Pie Cinema Wall","IMAX-type giant screen (original Pie design, not IMAX). Panel player here — COHEN LABAN journey panels, honestly not a finished feature film."],music:["\uD83C\uDFB5 Music — Shalom Sound Pie","Pick your own music files and listen here on this device, with pause and stop. Nothing is uploaded, no streaming claimed."],cartridges:["\uD83D\uDC8E Cartridges — inside Pie Duo","Tap a clear cartridge on the shelf and it slides inside the Pie Duo bay at the top, futuristic handheld style. Screens, cinema wall, monitor and room light all answer. Tap the bay to open, Eject slides it back out. Physical cartridges are a concept only, not made or sold, no price."],learn:["\uD83C\uDF93 Academy — Hebrew Learning","Ren quizzes you: say the answer out loud, then Ren teaches it. 22 letters, living allies — sound, meaning, number, one word."],bible:["\uD83D\uDCD6 Bible — Study Reader","Opened and studied, never a weapon. References with short KJV theme phrases here and your journal on this device; the full interlinear KJV reader lives in Pie Duo. No verse text is generated here — the one exact KJV quote is on your Christmas Eve observance card in Collection."],store:["\uD83D\uDED2 Store — Storehouse","Book Cartridge placed here first. Real designs, honest labels, enquiries only — no fake checkout, no invented prices, no payment taken here."],books:["\uD83D\uDCDA 3D Books — Book Cartridge","A digital 3D book on the Pie Duo: two glass pages side by side, smooth page turn. Games, learning, community, gallery, Bible study and Storehouse books. Placed in Storehouse first; digital here, physical concept only."],community:["\uD83D\uDC65 Community — Pass and Play","Same-device pass and play. Crew consulted while building; no AI chat in this space, no accounts, nothing faked."],achievements:["\uD83C\uDFC6 Achievements — Collection","Your observance cards, stamps and trophies, kept on this device. Pure Shekels are in-game only, never real money."],library:["\uD83D\uDC8E Library","Your digital cartridges, observance card shelf, favourite apps, recents and quick resume — on this device."],sync:["☁️ Cloud Sync — Save Backup","Honest: no account cloud yet. Export your save file here and import it on another device — your progress travels with you."],charity:["❤️ Charity — Be a Light","Kind acts and prayer journal on this device. No donation is taken here — enquiries only."],settings:["⚙️ Settings","Customize opens inside the screens: screen size, idle, gestures, views, walls, colour options, labels, sound, Zen Calm, blueprint."],gallery:["\uD83D\uDDBC️ Gallery","Journey panels viewer — Earth and stone city, clear cartridges, Zen garden, holy water capsule."],walls:["\uD83E\uDDF1 Other walls","Office stays one side, giant cinema stays the other. North and entry walls are yours — pick in Customize."],ar:["\uD83E\uDD7D AR Glasses — Pie Duo 3D","Concept target specs, honest: no glasses made, sold or priced. AR Pie Duo 3D runs here — Anchor, Follow, Cinema, Study. Camera AR only after you tap and allow; nothing recorded or uploaded. WebXR only where browser and headset support it."],design:["\uD83D\uDCD0 Design Studio — CAD · Graphic · Gaming · Flat-pack Room","Design the Pie Duo here: CAD blueprint with translucent colour options, graphic poster bench, gaming setups, and a flat-pack room planner. Digital concept design — nothing made, sold or priced; dimensions are model targets, not manufacturing specs. Original Cohen Series design."],spaces:["\uD83E\uDDE9 Muse Spaces — Space Cartridges","Clear cartridges for your Meta Muse Spaces, placed inside the Pie Duo like every cartridge. Preview and place are kept here on the screens — this page cannot load, embed or sign into a Space, and no Space link is invented. Open the real Space in Muse, then come back to your cartridge."],zen:["\uD83C\uDF3F Zen Calm","Quiet 3D garden around Pie Duo — bamboo, stone lanterns, still pond, raked gravel rings and slow breathing gold light. Be a light. Be saved."]};function Pd(){return{cartStamps:m.cartStamps,quizRight:m.quizRight,quizBest:m.quizBest,duelWins:m.duelWins,gemsSeen:m.gemsSeen,bibleMarks:m.bibleMarks,zenCalm:m.zenCalm,bookTurns:m.bookTurns}}function Qs(e){m.notices=xp(m.notices,e),Ie(),mt(e)}function Pi(){let e=rd(Pd());for(let t of e)if(!m.achievementsSeen.includes(t)){m.achievementsSeen.push(t);let n=Lo.find((i)=>i.id===t);if(n&&t!=="first-light")Qs(`\uD83C\uDFC6 Achievement — ${n.name}`)}Ie(),ai()}var Md=(e)=>e.replace(/[&<>"']/g,(t)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function ai(){let e=yp(Pd()),t=_p(e),n=document.getElementById("profile-bar");if(n)n.innerHTML=`<span class="avatar">${fp(m.avatar).icon}</span><span><strong>${Md(m.profileName)}</strong><small>Level ${t.level} · ${e} XP · \uD83E\uDE99 ${m.shekels} Pure Shekels (in-game)</small></span><span class="xpbar"><span style="width:${Math.round(t.into/Math.max(1,t.need)*100)}%"></span></span>`;let i=document.getElementById("btn-continue");if(i)i.textContent=`▶ Continue — ${Wr(m.lastApp).label}${m.cartLoaded?` · ${sn(m.cartLoaded)?.name??""} inside`:""}`}var md=(e,t,n,i,s)=>{let r=s;e.font=`${i} ${r}px system-ui,sans-serif`;while(r>9&&e.measureText(t).width>n)r-=2,e.font=`${i} ${r}px system-ui,sans-serif`;return r},ne=(e,t,n="")=>{let i=document.createElement("button");return i.type="button",i.className=n,i.textContent=e,i.addEventListener("click",t),i},Ae=(e,t="")=>{let n=document.createElement("p");return n.className=t,n.textContent=e,n},et=(...e)=>{let t=document.createElement("div");return t.className="app-row",t.append(...e),t},rn="home",wd=[0,0],Fo=0,ko=0,kp=1,Ed=new Set,qs=[],kn=[0,0],qr=0,ns=!1,Ho="",Zs=0,Ci="",Op=0,Kp=(e)=>Math.floor(Math.random()*e);function E_(){let e=[...Ct],t=[];while(t.length<4)t.push(e.splice(Kp(e.length),1)[0]);return t}function T_(e){e.append(Ae(`✝️ Observance cards — ${m.observanceCards.length}/${Os.length} in your collection`,"ach-on")),Os.forEach((t)=>{let n=m.observanceCards.includes(t.id),i=document.createElement("article");i.className=`observance-card${n?"":" observance-locked"}`,i.setAttribute("aria-label",`${t.name} observance card — ${n?"in your collection":"not in your collection yet"}`);let s=Ae("✝","observance-cross");s.setAttribute("aria-hidden","true");let r=Ae(t.glyph,"observance-glyph");r.setAttribute("aria-hidden","true"),r.lang="he",r.dir="rtl";let a=document.createElement("h3");a.className="observance-greeting",a.textContent=t.greeting;let o=Ae("","observance-word"),l=document.createElement("span");l.lang="he",l.dir="rtl",l.textContent=t.word,o.append(`${t.letter} · `,l,` · ${t.translit} — ${t.gloss}`);let c=document.createElement("blockquote");c.className="observance-quote",c.textContent=`“${t.quote}”`;let h=document.createElement("cite");h.className="observance-ref",h.textContent=t.ref;let d=Ae("","observance-date"),u=document.createElement("time");if(u.dateTime=t.dateISO,u.textContent=t.dateLabel,d.append(`${t.observance} · `,u," · Cohen Series"),i.append(s,a,r,o,Ae(`Letter ${t.glyph} ${t.letter} · sound ${t.sound} · meaning ${t.meaning} · number ${t.value} · picture-word ${t.word} ${t.translit}, ${t.gloss}`,"observance-five"),c,h,Ae(t.motto,"observance-motto"),d,Ae(n?"✓ In your collection — kept on this device":"Not in your collection yet","observance-held")),!n)i.append(ne("✝️ Add card to collection",()=>{m.observanceCards=[...m.observanceCards,t.id],Ie(),Pi(),Zt(),$e([10,40,10]),Qs(`✝️ ${t.name} — added to your collection`),Xe(rn)},"observance-add"));e.append(i)})}var Wo=null,as=!1,Zr=null;function is(){let e=cd(m.arMode,m.arDistance,m.arScale);return document.documentElement.style.setProperty("--ar-scale",String(e.scale)),document.body.dataset.arMode=e.mode,Bo?.(),e}function Ii(e=!0){Wo?.getTracks().forEach((i)=>i.stop()),Wo=null;let t=document.getElementById("ar-camera");if(t)t.pause(),t.srcObject=null,t.hidden=!0;if(Zr)window.removeEventListener("deviceorientation",Zr),Zr=null;as=!1,document.body.classList.remove("ar-live");let n=document.getElementById("ar-stop");if(n)n.hidden=!0;if(document.documentElement.style.setProperty("--ar-x","0px"),document.documentElement.style.setProperty("--ar-y","0px"),e)he("AR off — camera stopped, nothing recorded or uploaded. Pie Duo is home.");if(rn==="ar")Xe("ar")}document.addEventListener("visibilitychange",()=>{if(document.hidden&&as)Ii(!1)});window.addEventListener("pagehide",()=>{if(as)Ii(!1)});async function A_(){if(!navigator.mediaDevices?.getUserMedia){he("Camera AR is not available in this browser — Pie Duo 3D room still works. Try Chrome on Android over HTTPS."),mt("\uD83E\uDD7D Camera AR not available here");return}try{he("Asking camera permission — AR only, no recording, no upload, no microphone."),Wo=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:!1});let e=document.getElementById("ar-camera");e.srcObject=Wo,e.hidden=!1,await e.play(),as=!0,document.body.classList.add("ar-live"),is();let t=document.getElementById("ar-stop");if(t)t.hidden=!1;let n=window.DeviceOrientationEvent;if(n?.requestPermission)try{await n.requestPermission()}catch{}if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){let i=null,s=null;Zr=(r)=>{if(r.gamma===null||r.beta===null)return;i??=r.gamma,s??=r.beta;let a=Math.max(-26,Math.min(26,(r.gamma-i)*1.1)),o=Math.max(-18,Math.min(18,(r.beta-s)*0.8));document.documentElement.style.setProperty("--ar-x",`${a}px`),document.documentElement.style.setProperty("--ar-y",`${o}px`)},window.addEventListener("deviceorientation",Zr)}$e([10,40,10]),Zt(),he(`\uD83E\uDD7D Camera view — Pie Duo floats over your room (not anchored tracking) — ${Vs(m.arMode).name}, ${m.arDistance.toFixed(1)} m, screens about ${ld(m.arDistance)} m wide. Camera on this device only; tap Stop AR to end.`),Xe("ar")}catch{Ii(!1),he("Camera permission was not given — AR stayed off, nothing recorded. Pie Duo 3D room still works."),mt("\uD83E\uDD7D Camera off — permission needed")}}async function C_(){let e=navigator.xr;if(!e?.isSessionSupported||!e.requestSession||!Sd){he("WebXR AR is not supported in this browser/headset — use Camera AR here, honest fallback."),mt("\uD83E\uDD7D WebXR not supported here");return}try{if(!await e.isSessionSupported("immersive-ar")){he("This device does not offer immersive-ar WebXR — use Camera AR here, honest fallback."),mt("\uD83E\uDD7D WebXR AR not offered here");return}let t=await e.requestSession("immersive-ar",{optionalFeatures:["local-floor","dom-overlay"],domOverlay:{root:document.getElementById("device")}});await Sd(t),he("\uD83E\uDD7D WebXR AR live — translucent Pie Duo 3D in your space. Exit AR in the headset to return.")}catch{he("WebXR AR could not start — nothing changed. Camera AR still works here."),mt("\uD83E\uDD7D WebXR could not start")}}function Xe(e){if(rn=e,document.getElementById("device").dataset.app=e,e!=="books"){let i=document.getElementById("book-left");if(i)i.hidden=!0,i.innerHTML=""}let t=Lp,n=t.contains(document.activeElement)?document.activeElement.textContent:null;if(t.innerHTML="",Ci!==e)window.clearInterval(Zs),Ci="";if(e==="home"){let i=document.createElement("input");if(i.value=m.profileName,i.maxLength=24,i.setAttribute("aria-label","Your player name on this device"),i.addEventListener("input",()=>{m.profileName=i.value.trim().slice(0,24)||"Player 1",Ie(),ai(),he(`Player name saved on this device — ${m.profileName}.`)}),t.append(Ae("Your profile lives on this device — no account."),i),t.append(et(...Or.map((s)=>ne(`${s.icon} ${s.name}`,()=>{m.avatar=s.id,Ie(),ai(),Xe("home")})))),m.recents.length)t.append(Ae("Recent — tap to resume:"),et(...m.recents.map((s)=>ne(`▶ ${Wr(s).label}`,()=>Je(s)))));if(m.notices.length)t.append(Ae("\uD83D\uDD14 "+m.notices.slice(0,3).join(" · ")));t.append(et(ne("▶ Continue",()=>Je(m.lastApp)),ne("\uD83D\uDC8E Library",()=>Je("library")),ne("\uD83C\uDFC6 Collection",()=>Je("achievements")),ne("\uD83E\uDD7D AR Glasses",()=>Je("ar")),ne("\uD83D\uDCD0 Design Studio",()=>Je("design")),ne("\uD83E\uDDE9 Muse Spaces",()=>Je("spaces"))))}if(e==="learn"){let i=mp(Fo,kp);t.append(Ae(`Ren asks: ${i.letter.glyph} ${i.letter.name} — what sound and meaning? Say it out loud first. Streak ${ko} · best ${m.quizBest}`));let s=Ae("","teach"),r=!1;i.choices.forEach((a,o)=>t.append(ne(`${a.sound} — ${a.meaning}`,()=>{if(r)return;if(r=!0,t.querySelectorAll(".choice").forEach((l)=>{l.disabled=!0}),o===i.answer){let l=!Ed.has(i.letter.name);if(l)Ed.add(i.letter.name),ko++,m.quizRight++,m.quizBest=Math.max(m.quizBest,ko),m.shekels+=2;s.textContent=`✓ Ken! ${i.letter.glyph} ${i.letter.name} — sound ${i.letter.sound}, ${i.letter.meaning}, number ${i.letter.value}. One word: ${i.letter.word} (${i.letter.translit}) — ${i.letter.gloss}.${l?" +2 Pure Shekels.":" Practice — already earned this letter this visit."}`,Zt(),$e([10,40,10])}else ko=0,s.textContent=`Ren teaches: ${i.letter.glyph} ${i.letter.name} — sound ${i.letter.sound}, ${i.letter.meaning}, number ${i.letter.value}. One word: ${i.letter.word} (${i.letter.translit}) — ${i.letter.gloss}. Try the next one, you can do it.`,$e();Ie(),Pi()},"choice"))),t.append(s,et(ne("Next letter ▶",()=>{Fo=(Fo+1)%22,kp++,Xe("learn")}),ne("↻ Alef again",()=>{Fo=0,Xe("learn")})))}if(e==="game"){if(!qs.length)qs=E_(),kn=[0,0],qr=0;t.append(Ae(`Cluster Dual quick match — battle ${Math.min(qr+1,4)} of 4 · You ${kn[0]} — ${kn[1]} Computer · \uD83E\uDE99 ${m.shekels} Pure Shekels (in-game only)`));let i=Ae(Ho||"Pick a letter card — your ally delivers verse light. Higher value wins; Alef vs Tav draws and replays.","teach"),s=et(...qs.map((r,a)=>ne(`${r.glyph} ${r.name} · ${r.value}`,()=>{if(ns)return;ns=!0;let o=Ct[Kp(22)],l=gp(r,o);if(l==="draw"&&(r.name==="Alef"&&o.name==="Tav"||r.name==="Tav"&&o.name==="Alef")){i.textContent=`${r.glyph} ${r.name} vs ${o.glyph} ${o.name} — beginning meets final gate: a draw! Round replayed, pick again.`,ns=!1,$e();return}if(qs.splice(a,1),qr++,l==="win")kn[0]++,i.textContent=`${r.glyph} ${r.name} ${r.value} beats ${o.glyph} ${o.name} ${o.value} — verse light sends the bad bot home righteous. ✝️`,Zt();else if(l==="lose")kn[1]++,i.textContent=`${o.glyph} ${o.name} ${o.value} beats ${r.glyph} ${r.name} ${r.value} — your ally is safe, letters are never attacked. Next battle.`;else i.textContent=`${r.glyph} ${r.name} vs ${o.glyph} ${o.name} — tie, no point.`;if(qr>=4){if(m.duelPlayed++,kn[0]>kn[1])m.duelWins++,m.shekels+=10,i.textContent+=` Match won ${kn[0]}–${kn[1]}! +10 Pure Shekels. \uD83C\uDFC6`,Yo();else i.textContent+=` Match ${kn[0]}–${kn[1]} — good game, play again. No losing punished.`;Ie(),Pi(),t.append(ne("▶ New match",()=>{qs=[],Ho="",ns=!1,Xe("game")})),ns=!1}Ho=i.textContent??"",Ie(),s.querySelectorAll("button").forEach((c)=>{c.disabled=!0}),window.setTimeout(()=>{if(ns=!1,qr<4&&rn==="game")Xe("game")},1600)},"card-btn")));t.append(s,i)}if(e==="bible"){let i=Ai[nn(m.bibleAt,Ai.length)],s=m.bibleMarks.includes(m.bibleAt);t.append(Ae(`\uD83D\uDCD6 ${i.ref} — ${i.theme}. Open your Bible and study it there; full interlinear reader in Pie Duo.`,"teach")),t.append(et(ne("◀ Prev",()=>{m.bibleAt=nn(m.bibleAt-1,Ai.length),Ie(),Xe("bible")}),ne(s?"\uD83D\uDD16 Bookmarked":"\uD83D\uDD16 Bookmark",()=>{m.bibleMarks=s?m.bibleMarks.filter((a)=>a!==m.bibleAt):[...m.bibleMarks,m.bibleAt],Ie(),Pi(),Xe("bible")}),ne("Next ▶",()=>{m.bibleAt=nn(m.bibleAt+1,Ai.length),Ie(),Xe("bible")})));let r=document.createElement("textarea");if(r.value=m.bibleNote,r.maxLength=500,r.placeholder="Study journal — what did you learn? (on this device)",r.setAttribute("aria-label","Bible study journal on this device"),r.addEventListener("input",()=>{m.bibleNote=r.value.slice(0,500),Ie(),he("Study journal saved on this device.")}),t.append(r),m.bibleMarks.length)t.append(Ae("Bookmarks: "+m.bibleMarks.map((a)=>Ai[a].ref).join(" · ")))}if(e==="movies"||e==="gallery"){let i=e==="movies"?id:sd,s=e==="movies"?m.movieAt:m.galleryAt,r=i[nn(s,i.length)],a=Ae(`${r.icon} ${r.title} — ${r.plain}`,"teach"),o=(c)=>{if(e==="movies")m.movieAt=nn(c,i.length);else m.galleryAt=nn(c,i.length);Ie(),Xe(e)},l=ne(Ci===e?"⏸ Pause":"▶ Play panels",()=>{if(Ci===e){Ci="",window.clearInterval(Zs),Xe(e);return}if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){he("Reduced Motion — panels stay still, tap Next when ready.");return}Ci=e,window.clearInterval(Zs),Zs=window.setInterval(()=>{if(rn===e)o((e==="movies"?m.movieAt:m.galleryAt)+1)},3200),Xe(e)});t.append(a,Ae(`Panel ${nn(s,i.length)+1} of ${i.length}`),et(ne("◀ Prev",()=>o(s-1)),l,ne("Next ▶",()=>o(s+1)),...e==="movies"?[ne("\uD83C\uDFAC Cinema side",()=>Yt("cinema"))]:[]))}if(e==="music"){let i=document.createElement("label");i.innerHTML="<span>Pick music files from this device</span>";let s=document.createElement("input");s.type="file",s.accept="audio/*",s.multiple=!0,s.setAttribute("aria-label","Pick music files from this device");let r=document.createElement("div"),a=()=>{r.innerHTML="",Ys.forEach((o)=>r.append(et(ne(`▶ ${o.name}`,()=>{Ys.forEach((l)=>l.el.pause()),zo=o.el,o.el.play().catch(()=>he("That music file could not play here — try another.")),he(`Playing ${o.name} — on this device only.`)}))))};a(),s.addEventListener("change",()=>{if([...s.files??[]].forEach((o)=>{let l=URL.createObjectURL(o),c=new Audio(l);document.body.append(c),c.hidden=!0,Ys.push({el:c,url:l,name:o.name.replace(/\.[a-z0-9]+$/i,"")})}),a(),s.files?.length)he("Your music stays on this device — nothing uploaded.");s.value=""}),i.append(s),t.append(i,r,et(ne("⏸ Pause",()=>{Ys.forEach((o)=>o.el.pause()),he("Music paused.")}),ne("▶ Resume",()=>{if(zo)zo.play().catch(()=>{});else he("Pick music files first — then Resume works.")}),ne("⏹ Stop",()=>{$o(),r.innerHTML="",he("Music stopped, files released.")})))}if(e==="achievements"){T_(t);let i=rd(Pd());Lo.forEach((s)=>t.append(Ae(`${i.includes(s.id)?s.icon:"\uD83D\uDD12"} ${s.name} — ${s.plain}${i.includes(s.id)?" ✓":""}`,i.includes(s.id)?"ach-on":"ach-off"))),t.append(Ae(`Cartridge stamps ${m.cartStamps.length}/${es.stampsTotal} · Quiz right ${m.quizRight} · Duel wins ${m.duelWins}/${m.duelPlayed} · \uD83E\uDE99 ${m.shekels} Pure Shekels (in-game only)`))}if(e==="library"||e==="cartridges"){if(e==="library")t.append(et(ne(m.observanceCards.includes(Os[0].id)?"✝️ Christmas Eve Nun card — in your collection":"✝️ Christmas Eve Nun card — add to collection",()=>Je("achievements"))));if(t.append(Ae(`Inside Pie Duo: ${sn(m.cartLoaded)?.name??"empty"} · Cartridges placed inside: ${m.cartAdded.length} · Stamps ${m.cartStamps.length}/${es.stampsTotal}`)),m.cartLoaded)t.append(et(ne("▶ Open cartridge inside",()=>Zo()),ne("⏏ Eject",()=>{Cd(),Xe(rn)})));t.append(et(...Vn.map((i)=>ne(`${i.icon} ${i.name}`,()=>si(i.id)))));{let i=Bs(m.bookId);t.append(et(ne(`\uD83D\uDCDA Continue reading — ${i.title} · ${Do(i,m.bookSpread)}%`,()=>Je("books"))))}if(t.append(Ae("Favourite apps — tap ★ to keep near:")),t.append(et(...Wn.filter((i)=>["game","learn","bible","books","movies","music","gallery","spaces"].includes(i.id)).map((i)=>ne(`${m.favourites.includes(i.id)?"★":"☆"} ${i.label}`,()=>{m.favourites=ts(m.favourites,i.id),Ie(),Xe(rn)})))),m.favourites.length)t.append(et(...m.favourites.map((i)=>ne(`▶ ${Wr(i).label}`,()=>Je(i)))))}if(e==="spaces"){let i=ed(m.spaceAt)??Hs[0],s=m.cartLoaded===i.id,r=document.createElement("article");r.className="space-preview",r.style.setProperty("--cart",i.color);let a=document.createElement("h3");a.textContent=`${i.icon} ${i.name.replace(" Pie","")} ${i.letter}`;let o=Ae(`Muse Space: ${i.spaceSlug} · ${s?"inside Pie Duo ✓":"on the Space shelf"} · Stamps ${m.cartStamps.length}/${es.stampsTotal}`,"space-slug"),l=Ae(`${i.plain}. ${i.integration}.`,"teach"),c=Ae("Preview here — this page cannot load, embed or sign into your Meta Muse Space, and no Space link is invented. Open the real Space in Muse; your cartridge and place stay kept here. Digital cartridge here, physical concept only, not made or sold, no price.");r.append(a,o,l,c),t.append(r),t.append(et(s?ne("⏏ Eject Space cartridge",()=>{Cd(),Xe("spaces")}):ne(`\uD83D\uDC8E Place ${i.name.replace(" Pie","")} inside Pie Duo`,()=>si(i.id)),ne("⧉ Copy Space slug",()=>{let d=()=>he(`Copied Space slug “${i.spaceSlug}” — open that Space in Muse.`);if(navigator.clipboard?.writeText)navigator.clipboard.writeText(i.spaceSlug??i.id).then(d).catch(()=>he(`Space slug: ${i.spaceSlug} — open that Space in Muse.`));else he(`Space slug: ${i.spaceSlug} — open that Space in Muse.`)}))),t.append(Ae("\uD83E\uDDE9 Space shelf — tap a clear Space cartridge to preview, place it inside, stamp collected:"));let h=document.createElement("div");h.className="space-shelf",h.setAttribute("role","group"),h.setAttribute("aria-label","Meta Muse Space cartridge shelf"),Hs.forEach((d)=>{let u=ne(`${d.icon} ${d.name.replace(" Pie","")} ${d.letter}${m.cartLoaded===d.id?" ✓ inside":""}`,()=>{if(m.spaceAt=d.id,Ie(),$e(),m.cartLoaded===d.id)Xe("spaces");else si(d.id);if(rn!=="spaces")Je("spaces");else Xe("spaces")},"space-cart");u.style.setProperty("--cart",d.color),u.setAttribute("aria-pressed",String(d.id===i.id)),u.setAttribute("aria-label",`${d.name} — ${d.plain}`),h.append(u)}),t.append(h)}if(e==="books"){let i=Bs(m.bookId);m.bookSpread=Fn(m.bookSpread,i);let[s,r]=Sp(i,m.bookSpread),a=$r(i),o=ad(i.id,m.bookSpread),l=m.bookMarks.includes(o);t.append(Ae(`${i.icon} ${i.title} — ${i.category}. ${i.plain}`,"teach"));let c=document.createElement("div");c.className="book-shelf",c.setAttribute("role","group"),c.setAttribute("aria-label","Book shelf — games, learning, community, gallery, Bible study, Storehouse"),Ki.forEach((v)=>{let p=ne(`${v.icon} ${v.title}`,()=>{if(v.id===m.bookId){he(`\uD83D\uDCDA ${v.title} is open — your place is kept.`);return}m.bookPlaces[m.bookId]=m.bookSpread,m.bookId=v.id,m.bookSpread=Fn(m.bookPlaces[v.id]??0,v),Ie(),$e(),Xe("books"),he(`\uD83D\uDCDA ${v.title} — ${v.category}. Two glass pages side by side, tap Next page to turn.`)},"book-spine");p.style.setProperty("--book",v.color),p.setAttribute("aria-pressed",String(v.id===i.id)),p.setAttribute("aria-label",`${v.title} — ${v.category}. ${v.plain}`),c.append(p)});let h=document.createElement("div");h.className=`book-3d${m.bookLargeText?" book-large":""}`,h.style.setProperty("--book",i.color),h.setAttribute("role","group"),h.setAttribute("aria-label",`${i.title}, pages ${m.bookSpread*2+1} and ${m.bookSpread*2+2} of ${i.pages.length}, side by side`);let d=(v,p,f)=>{let P=document.createElement("article");P.className=`book-page book-page-${p}`;let S=document.createElement("span");S.className="book-page-icon",S.textContent=v.icon,S.setAttribute("aria-hidden","true");let T=document.createElement("h3");T.textContent=v.heading;let N=document.createElement("p");N.textContent=v.body;let C=document.createElement("small");return C.className="book-page-num",C.textContent=`Page ${f}`,P.append(S,T,N,C),P},u=document.createElement("span");u.className="book-leaf",u.setAttribute("aria-hidden","true"),h.append(u,d(r,"right",m.bookSpread*2+2)),t.append(h);let g=document.getElementById("book-left");if(g){g.hidden=!1,g.innerHTML="",g.style.setProperty("--book",i.color),g.className=m.bookLargeText?"book-large":"";let v=Ae(`${i.icon} ${i.title} — ${i.category} · left page`,"book-left-head");g.append(v,d(s,"left",m.bookSpread*2+1),Ae("Be a light. Be saved. ✝","book-left-foot"))}let b=(v)=>{if(performance.now()<Op)return;let p=Mp(i,m.bookSpread,v);if(p===m.bookSpread){he(v>0?"\uD83D\uDCDA Last pages — pick another book above, or turn back.":"\uD83D\uDCDA First pages — the book opens here."),$e();return}if(m.bookSpread=p,m.bookPlaces[i.id]=p,m.bookTurns++,!window.matchMedia("(prefers-reduced-motion: reduce)").matches)Op=performance.now()+520;Ie(),Pi(),$e([8,24,8]),Zt(),Xe("books");let f=Lp.querySelector(".book-3d");if(f&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)f.classList.add(v>0?"turn-next":"turn-prev"),window.setTimeout(()=>f.classList.remove("turn-next","turn-prev"),520);he(`\uD83D\uDCDA ${i.title} — pages ${p*2+1}–${p*2+2}, ${Do(i,p)}% through. Place kept on this device.`)};if(t.append(Ae(`Spread ${m.bookSpread+1} of ${a} · ${Do(i,m.bookSpread)}% · ${l?"\uD83D\uDD16 Bookmarked":"Tap Bookmark to keep this place"}`)),t.append(et(ne("⌂ Home",()=>Je("home")),ne("\uD83D\uDCDA Contents",()=>{c.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}),he("Contents — seven Cohen Series books, your place in each is kept.")}),ne("◀ Prev page",()=>b(-1)),ne(l?"\uD83D\uDD16 Bookmarked":"\uD83D\uDD16 Bookmark",()=>{m.bookMarks=l?m.bookMarks.filter((v)=>v!==o):[...m.bookMarks,o],Ie(),Xe("books")}),ne("Next page ▶",()=>b(1)))),t.append(et(ne(m.bookLargeText?"Aa Bigger text ✓":"Aa Bigger text",()=>{m.bookLargeText=!m.bookLargeText,Ie(),Xe("books")}),ne(m.cartLoaded==="book"?"\uD83D\uDCDA Book Pie inside ✓":"\uD83D\uDC8E Place Book Pie inside",()=>si("book")),ne("\uD83D\uDED2 Storehouse first",()=>Je("store")))),t.append(Ae("Contents — tap a book, your place is kept:"),c),m.bookMarks.length)t.append(Ae("Your bookmarks — tap to return:")),t.append(et(...m.bookMarks.map((v)=>{let[p,f]=v.split(":"),P=Bs(p);return ne(`\uD83D\uDD16 ${P.title} · pages ${Number(f)*2+1}–${Number(f)*2+2}`,()=>{m.bookPlaces[m.bookId]=m.bookSpread,m.bookId=P.id,m.bookSpread=Fn(Number(f),P),m.bookPlaces[P.id]=m.bookSpread,Ie(),Xe("books")})})))}if(e==="store"){let i=document.createElement("div");i.className="store-featured",i.append(Ae("\uD83D\uDCDA Placed here first — Book Cartridge · Digital 3D Book ס","teach"),Ae("Clear Samekh cartridge with a glass 3D book inside: games, learning, community, gallery, Bible study and Storehouse pages, two pages side by side. Digital here; physical concept only, not made or sold. Enquiry only, no price.")),i.append(Ae("Enquiry does not unlock anything — the digital book reads here now. Physical cartridge is a concept only, awaiting confirmation, no payment."));let s=document.createElement("div");if(s.className="book-shelf",s.setAttribute("role","group"),s.setAttribute("aria-label","Book categories — tap to open that book"),Ki.forEach((r)=>{let a=ne(`${r.icon} ${r.title} · ${r.category}`,()=>{if(performance.now()<er){he("Cartridge sliding inside — one moment, nothing lost.");return}if(m.bookPlaces[m.bookId]=m.bookSpread,m.bookId=r.id,m.bookSpread=Fn(m.bookPlaces[r.id]??0,r),Ie(),m.cartLoaded!=="book")si("book");Je("books")},"book-spine");a.style.setProperty("--book",r.color),s.append(a)}),i.append(s),i.append(et(ne(m.cartLoaded==="book"?"\uD83D\uDCDA Book Pie inside ✓ — open book":"\uD83D\uDC8E Place inside Pie Duo",()=>{if(performance.now()<er){he("Cartridge sliding inside — one moment, nothing lost.");return}if(m.cartLoaded!=="book")si("book");Je("books")}),ne("\uD83D\uDCD6 Open 3D book",()=>Je("books")),ne(m.enquiry.includes(Vr[0].name)?"✓ In enquiry — tap to remove":"Add to enquiry",()=>{m.enquiry=ts(m.enquiry,Vr[0].name),Ie(),Xe("store")}))),t.append(i),Vr.slice(1).forEach((r)=>{let a=m.enquiry.includes(r.name);t.append(Ae(`${r.name} — ${r.plain}`),ne(a?"✓ In enquiry — tap to remove":"Add to enquiry",()=>{m.enquiry=ts(m.enquiry,r.name),Ie(),Xe("store")}))}),m.enquiry.length){let r=encodeURIComponent(`Shalom, Cohen Series. Enquiry (awaiting confirmation, no payment here):
- ${m.enquiry.join(`
- `)}`),a=document.createElement("a");a.className="app-link",a.href=`mailto:cohenseries@gmail.com?subject=Storehouse%20enquiry&body=${r}`,a.textContent="✉️ Send enquiry email — awaiting confirmation",t.append(a)}}if(e==="community"){let[i,s]=wd,r=Ae("Pass and play scoreboard — same device, take turns. Player 1: 0 · Player 2: 0","teach"),a=()=>{wd=[i,s],r.textContent=`Pass and play — Player 1: ${i} · Player 2: ${s}. Hand the Pie Duo over, be kind.`};t.append(r,et(ne("Player 1 +1",()=>{i++,a(),Zt()}),ne("Player 2 +1",()=>{s++,a(),Zt()}),ne("↻ Reset",()=>{i=0,s=0,a()}),ne("⚔️ Duel together",()=>Je("game")))),a()}if(e==="sync"){t.append(Ae("No account cloud yet — honest. Export your save, keep the file, import it anywhere Pie Duo opens.")),t.append(et(ne("⬇ Export save",()=>{let r=new Blob([JSON.stringify(m,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(r),a.download="pie-duo-save.json",a.click(),window.setTimeout(()=>URL.revokeObjectURL(a.href),4000),Qs("☁️ Save exported — keep it safe")})));let i=document.createElement("label");i.innerHTML="<span>Import a Pie Duo save file</span>";let s=document.createElement("input");s.type="file",s.accept="application/json,.json",s.setAttribute("aria-label","Import a Pie Duo save file"),s.addEventListener("change",()=>{let r=s.files?.[0];if(!r)return;if(r.size>262144){he("That save file is too big — nothing changed.");return}r.text().then((a)=>{try{let o=JSON.parse(a);if(!o||typeof o!=="object"||["gestureMode","cartStamps","profileName","screenSize","hingeDeg"].filter((c)=>(c in o)).length<4||typeof o.saveVersion==="number"&&o.saveVersion>12)throw Error("not a save");if(!window.confirm("Import this Pie Duo save? It replaces progress on this device."))return;m=zr(o),Wp(),Qs("☁️ Save imported — progress restored"),Je("home")}catch{he("That file is not a Pie Duo save — nothing changed.")}})}),i.append(s),t.append(i),t.append(ne("\uD83D\uDDD1 Reset progress on this device",()=>{if(window.confirm("Reset Pie Duo progress on this device? Cartridges, stamps and scores clear. Your observance card stays in your collection."))m=zr(null),Wp(),Je("home")}))}if(e==="charity"){Dr.forEach((s)=>{let r=m.charityDone.includes(s.id);t.append(ne(`${r?"✓":"○"} ${s.name}`,()=>{if(m.charityDone=ts(m.charityDone,s.id),!r&&!m.charityPaid.includes(s.id))m.shekels+=1,m.charityPaid.push(s.id);Ie(),ai(),Xe("charity")},"choice"))});let i=document.createElement("a");i.className="app-link",i.href="mailto:cohenseries@gmail.com?subject=Charity%20enquiry",i.textContent="✉️ Charity enquiry email — no donation taken here",t.append(i)}if(e==="ar"){let i=is();t.append(Ae(`\uD83E\uDD7D ${od.name} — ${od.plain}`,"teach")),t.append(Ae(`Now: ${Vs(m.arMode).icon} ${Vs(m.arMode).name} · ${m.arDistance.toFixed(1)} m away · screens about ${i.widthM} m wide · size ${Math.round(m.arScale*100)}%${as?" · \uD83D\uDCF7 Camera AR live on this device":""}`)),t.append(et(as?ne("⏹ Stop AR — camera off",()=>Ii()):ne("\uD83D\uDCF7 Camera view — allow camera",()=>{A_()}),ne("\uD83E\uDD7D Start WebXR AR",()=>{C_()}),ne("\uD83C\uDF0D 3D room",()=>{Ii(!1),Yt("desk")}))),t.append(Ae("AR mode — how Pie Duo sits in your space:")),t.append(et(...vo.map((c)=>{let h=ne(`${c.icon} ${c.name}`,()=>{m.arMode=c.id,Ie(),is(),$e(),Xe("ar"),he(`\uD83E\uDD7D ${c.name} — ${c.plain}`)});return h.setAttribute("aria-pressed",String(m.arMode===c.id)),h.title=c.plain,h})));let s=document.createElement("input");s.type="range",s.min="0.8",s.max="4",s.step="0.1",s.value=String(m.arDistance),s.setAttribute("aria-label","AR distance in metres"),s.addEventListener("input",()=>{m.arDistance=Xr(Number(s.value)),Ie(),is()}),s.addEventListener("change",()=>Xe("ar"));let r=document.createElement("label");r.append(`Distance ${m.arDistance.toFixed(1)} m`,s);let a=document.createElement("input");a.type="range",a.min="0.6",a.max="1.8",a.step="0.05",a.value=String(m.arScale),a.setAttribute("aria-label","AR Pie Duo size"),a.addEventListener("input",()=>{m.arScale=No(Number(a.value)),Ie(),is()}),a.addEventListener("change",()=>Xe("ar"));let o=document.createElement("label");o.append(`Size ${Math.round(m.arScale*100)}%`,a),t.append(r,o),t.append(Ae("\uD83D\uDC53 AR glasses specs — concept targets, not hardware for sale:"));let l=document.createElement("div");l.className="ar-specs",wp.forEach((c)=>{let h=document.createElement("article");h.className="ar-spec";let d=document.createElement("h3");d.textContent=c.name,h.append(d,Ae(c.value,"ar-spec-value"),Ae(c.plain)),l.append(h)}),t.append(l),t.append(Ae("Before camera: it shows your room behind Pie Duo. Nothing is recorded, saved or sent; no microphone. Ask people nearby first. Camera uses battery.")),t.append(Ae("Safety: sit down, clear space, grown-up nearby for children; not tested on children. Sit or stand still, clear space around you, take breaks, stop if dizzy. Camera/mic off by default; no recording or upload; children with a parent. Be a light. Be saved. ✝️")),t.append(et(ne("\uD83D\uDCD6 Study in AR",()=>{m.arMode="study",Ie(),is(),Je("bible")}),ne("\uD83C\uDFAE Play in AR",()=>{m.arMode="anchor",Ie(),is(),Je("game")}),ne("\uD83D\uDED2 Storehouse enquiry",()=>Je("store"))))}if(e==="design"){let i=dd(m.designTab);if(t.append(Ae("\uD83D\uDCD0 Design Studio — CAD · graphic · gaming · flat-pack room. Digital concept design on the Pie Duo screens; nothing made, sold or priced here.","teach")),t.append(et(...xo.map((s)=>{let r=ne(`${s.icon} ${s.name}`,()=>{m.designTab=s.id,Ie(),$e(),Xe("design"),he(`${s.icon} ${s.name} — ${s.plain}`)});return r.setAttribute("aria-pressed",String(i.id===s.id)),r.title=s.plain,r}))),i.id==="cad"){let s=hd(m.cadView),r=ji(m.shell);t.append(Ae(`CAD bench — ${s.name}: ${s.plain}. Shell now ${r.name} (translucent). Concept model dimensions only, not manufacturing specs; no hardware made or sold.`)),t.append(et(...bo.map((l)=>{let c=ne(l.name,()=>{m.cadView=l.id,m.cadExploded=l.id==="exploded",Ie(),$e(),Xe("design")});return c.setAttribute("aria-pressed",String(s.id===l.id)),c.title=l.plain,c})));let a=document.createElement("figure");a.className="cad-fig",a.innerHTML=cf(s.id==="exploded"?"front":s.id)+`<figcaption>${s.name} — translucent ${Md(r.name)} shell, gold hinge, cross emblem${s.id==="exploded"?" · parts: shell / screens / hinge / bay / deck pulled apart in the parts list":""}</figcaption>`,t.append(a),t.append(Ae("Translucent colour options — tap to dress the 3D Pie Duo:")),t.append(et(...Nr.map((l)=>{let c=ne(`${m.shell===l.id?"✓ ":""}${l.name}`,()=>{m.shell=l.id,Ie(),Jo(l.id),$e(),Xe("design"),he(`\uD83E\uDD67 Shell — ${l.name}, translucent. The 3D Pie Duo wears it now.`)});return c.setAttribute("aria-pressed",String(m.shell===l.id)),c})));let o=document.createElement("div");o.className="ar-specs",Ep.forEach((l)=>{let c=document.createElement("article");c.className="ar-spec";let h=document.createElement("h3");h.textContent=l.name,c.append(h,Ae(l.size,"ar-spec-value"),Ae(l.plain)),o.append(c)}),t.append(o),t.append(et(ne("\uD83E\uDD7D See it in AR 3D",()=>Je("ar")),ne("\uD83C\uDF0D 3D room",()=>Yt("desk")),ne("\uD83C\uDFA8 Customize colours",()=>cn(!0))))}if(i.id==="graphic"){let s=ud(m.posterPalette),r=pd(m.posterLayout);t.append(Ae(`Graphic bench — ${s.name} palette, ${r.name} layout. Original Cohen Series poster design; cross/logo only.`));let a=document.createElement("div");a.className="design-poster",a.style.background=`radial-gradient(320px 200px at 50% 30%, ${s.glow}55, transparent 65%), linear-gradient(180deg, ${s.bg}, #050b1e)`,a.style.borderColor=s.accent,a.innerHTML=`<div class="poster-cross" style="color:${s.accent}">✝</div>`+`<strong>Pie Duo</strong><small>Cohen Laban Series · ${Md(r.name)}</small><span>${r.id==="letter"?`${Ct[m.designLetter].glyph} ${Ct[m.designLetter].name} — ${Ct[m.designLetter].meaning}, ${Ct[m.designLetter].value} · ${Ct[m.designLetter].word} ${Ct[m.designLetter].translit}`:r.id==="book"?"\uD83D\uDCD6 Two pages side by side":r.id==="split"?"Home · Universe · Academy | Bible · Hebrew · Games":"\uD83E\uDD67 Two wide screens, one fun unity"}</span><em style="color:${s.accent}">Be a light. Be saved.</em>`,t.append(a),t.append(Ae("Palette:")),t.append(et(...So.map((o)=>{let l=ne(`${m.posterPalette===o.id?"✓ ":""}${o.name}`,()=>{m.posterPalette=o.id,Ie(),$e(),Xe("design")});return l.setAttribute("aria-pressed",String(s.id===o.id)),l.title=o.plain,l}))),t.append(Ae("Layout:")),t.append(et(...Mo.map((o)=>{let l=ne(`${m.posterLayout===o.id?"✓ ":""}${o.name}`,()=>{m.posterLayout=o.id,Ie(),$e(),Xe("design")});return l.setAttribute("aria-pressed",String(r.id===o.id)),l.title=o.plain,l}))),t.append(Ae(`Letter ally for the card: ${Ct[m.designLetter].glyph} ${Ct[m.designLetter].name} — sound ${Ct[m.designLetter].sound}, ${Ct[m.designLetter].meaning}, number ${Ct[m.designLetter].value}, ${Ct[m.designLetter].word} (${Ct[m.designLetter].translit}, ${Ct[m.designLetter].gloss}). Letters are allies, never attacked.`)),t.append(et(ne("◀ Prev letter",()=>{m.designLetter=nn(m.designLetter-1,Ct.length),Ie(),Xe("design")}),ne("Next letter ▶",()=>{m.designLetter=nn(m.designLetter+1,Ct.length),Ie(),Xe("design")}),ne("\uD83C\uDF93 Academy quiz",()=>Je("learn")))),t.append(et(ne("\uD83D\uDDBC️ Gallery panels",()=>Je("gallery")),ne("\uD83C\uDFC6 Collection card",()=>Je("achievements"))))}if(i.id==="gaming"){let s=Uo(m.gameSetup),r=Cp(s.id,m.roomPieces);t.append(Ae(`Gaming bench — ${s.name}: ${s.plain}. Original setup design; play here now, full Universe in Pie Duo.`)),t.append(et(...wo.map((c)=>{let h=ne(`${m.gameSetup===c.id?"✓ ":""}\uD83C\uDFAE ${c.name}`,()=>{m.gameSetup=c.id,Ie(),$e(),Xe("design")});return h.setAttribute("aria-pressed",String(s.id===c.id)),h.title=c.plain,h}))),t.append(Ae(r.missing.length?`Room fit: ready ${r.ready.map((c)=>$s(c)?.name).join(", ")||"none yet"} · still to add in Flat-pack Room: ${r.missing.map((c)=>$s(c)?.name).join(", ")}.`:`Room fit: ✓ every piece for ${s.name} is in your room plan.`));let a=Ip(m.levelTiles);t.append(Ae(`Level sketch — tap a tool, tap a tile. ${a.plain}`)),t.append(et(...Br.map((c)=>{let h=ne(`${c.icon} ${c.name}`,()=>{m.levelTool=c.id,Ie(),Xe("design")});return h.setAttribute("aria-pressed",String(m.levelTool===c.id)),h})));let o=document.createElement("div");o.className="level-grid",o.setAttribute("role","group"),o.setAttribute("aria-label","Level sketch grid, 8 by 6");let l={".":"·","#":"\uD83C\uDF33",o:"\uD83D\uDEE4️",g:"\uD83D\uDC8E",S:"✝️",T:"ת",b:"\uD83E\uDD16"};[...m.levelTiles].forEach((c,h)=>{let d=ne(l[c]??"·",()=>{m.levelTiles=Pp(m.levelTiles,h,m.levelTool),Ie(),$e(8),Xe("design")},"level-cell");d.setAttribute("aria-label",`Row ${Math.floor(h/Ti)+1}, column ${h%Ti+1}, ${c==="."?"empty":c} — tap to paint ${m.levelTool}`),o.append(d)}),t.append(o),t.append(Ae("Green bad bots are sent home righteous, never killed. Letters deliver light and are never attacked.")),t.append(et(ne("\uD83C\uDFAE Play Cluster Dual",()=>Je("game")),ne("\uD83E\uDE91 Plan the room",()=>{m.designTab="room",Ie(),Xe("design")}),ne("\uD83C\uDFAC Cinema wall",()=>Je("movies"))))}if(i.id==="room"){let s=Ap(m.roomPieces);if(t.append(Ae(`Flat-pack room planner — original Cohen Series concept pieces, flat-pack inspiration only, no copied store branding, nothing sold or priced. Pieces ${m.roomPieces.length}/${ii.length} · footprint ${Tp(m.roomPieces)} m² of floor.`)),t.append(et(...ii.map((r)=>{let a=m.roomPieces.includes(r.id),o=ne(`${a?"✓":"+"} ${r.icon} ${r.name}`,()=>{if(m.roomPieces=ts(m.roomPieces,r.id),!m.roomPieces.includes(r.id))m.roomStepsDone=m.roomStepsDone.filter((l)=>l!==r.id);Ie(),$e(),Xe("design"),he(a?`${r.icon} ${r.name} taken out of the room plan.`:`${r.icon} ${r.name} added — ${r.plain}`)});return o.setAttribute("aria-pressed",String(a)),o.title=`${r.plain} · ${r.footprint} m²`,o}))),m.roomPieces.length)t.append(Ae("Assembly steps — tap a piece when it is built in your plan:")),t.append(et(...m.roomPieces.map((r)=>{let a=$s(r),o=m.roomStepsDone.includes(r);return ne(`${o?"✓ Built":"○ Build"} ${a.icon} ${a.name}`,()=>{m.roomStepsDone=ts(m.roomStepsDone,r),Ie(),$e(),Xe("design")})}))),s.forEach((r,a)=>t.append(Ae(`${a+1}. ${r}`))),t.append(Ae(m.roomStepsDone.length>=m.roomPieces.length?"✓ Room plan built — Pie Duo centre, Pie OS on both screens. Be a light. Be saved. ✝️":`Built ${m.roomStepsDone.length} of ${m.roomPieces.length} pieces in the plan.`));else t.append(Ae("Tap pieces above to plan the room around Pie Duo — desk, pedestal, shelf, bench, zen corner."));t.append(et(ne("\uD83C\uDF0D See the 3D room",()=>Yt("desk")),ne("\uD83E\uDDF1 Other walls",()=>Je("walls")),ne("\uD83D\uDED2 Storehouse enquiry",()=>Je("store"))))}}if(e==="settings")t.append(et(ne("⚙️ Open Settings / Customize",()=>cn(!0)),ne("✋ Gestures guide",()=>cn(!0,"gesture-guide")),ne("\uD83C\uDFAE Controller",()=>he(Id)),ne("\uD83E\uDD7D AR Glasses",()=>Je("ar")),ne("\uD83D\uDCD0 Design Studio",()=>Je("design")),ne("\uD83E\uDDE9 Muse Spaces",()=>Je("spaces"))));if(e==="zen")t.append(et(ne("\uD83C\uDF3F Zen Calm on",()=>{li(!0),Yt("zen")}),ne("Zen off",()=>li(!1))));if(e==="walls")t.append(et(ne("\uD83E\uDDF1 Pick other walls",()=>cn(!0)),ne("\uD83E\uDDF1 Look at other walls",()=>Yt("walls"))));if(n){let i=(r)=>(r??"").replace(/^[✓○★☆]\s*/,"").replace(/\s*✓$/,"").replace("Bookmarked","Bookmark").replace("In enquiry — tap to remove","Add to enquiry"),s=[...t.querySelectorAll("button")];(s.find((r)=>i(r.textContent)===i(n)&&!r.disabled)??s.find((r)=>/Next/.test(r.textContent??"")&&!r.disabled))?.focus()}}var Id="No controller connected — connect a gamepad, or use touch and keyboard. D-pad moves, A opens, B back, LB/RB move focus, Start Settings.";function Je(e){let t=Wr(e);if(as&&t.id!=="ar")Ii(!1);let n=document.getElementById("search");if(n&&n.value)n.value="",document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((o)=>{o.style.display=""});if(t.id==="home"||t.id==="books"){if(typeof oi<"u")oi=1,Di();if(ri!==null){let o=ri;if(ri=null,m.zenCalm!==o)li(o,!1)}if(typeof fn<"u"&&fn!=="home")fn="home"}let[i,s]=Fp[t.id]??Fp.home;if(Xp.textContent=i,qp.textContent=s,t.id!=="home")m.lastApp=t.id;if(m.recents=vp(m.recents,t.id),Ie(),ai(),t.id!=="home")Rn=!1;if(Xo=!1,Xe(t.id),Pn(),he(`${i} — ${Ws(t.id)}. On the Pie Duo screens.`),document.querySelectorAll("[data-app]").forEach((o)=>{if(o.dataset.app===t.id)o.setAttribute("aria-current","page");else o.removeAttribute("aria-current")}),t.id==="home")document.querySelectorAll(".screen").forEach((o)=>o.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));let r=document.getElementById("info-panel"),a=r?.closest(".screen");if(t.id==="books")document.querySelectorAll(".screen").forEach((o)=>o.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));else if(t.id!=="home"&&r&&a)a.scrollTo({top:Math.max(0,r.offsetTop-12),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});Zt(),$e()}var R_=j("menu");M_.forEach(([e,t,n,i,s])=>{let r=document.createElement("button");r.type="button",r.innerHTML=`<span aria-hidden="true">${e}</span><strong class="lbl-full">${t}</strong><strong class="lbl-short">${s}</strong><small>${n} · ${Ws(i)}</small>`,r.dataset.app=i,r.setAttribute("aria-label",`${t} — ${n}. ${Ws(i)}`),r.addEventListener("click",()=>Je(i)),R_.append(r)});var P_=j("tiles");w_.forEach(([e,t,n,i,s])=>{let r=document.createElement("button");r.type="button",r.innerHTML=`<span class="ic" aria-hidden="true">${e}</span><strong class="lbl-full">${t}</strong><strong class="lbl-short">${s}</strong><small>${n}</small><small class="badge">${Ws(i)}</small>`,r.dataset.app=i,r.setAttribute("aria-label",`${t} — ${n}. ${Ws(i)}`),r.addEventListener("click",()=>Je(i)),P_.append(r)});var I_=j("media-doors");tp.forEach((e)=>{let t=document.createElement("button");t.type="button",t.innerHTML=`<span aria-hidden="true">${e.icon}</span> ${e.label}<small>${e.plain} · ${e.live?"Play here":"Info"}</small>`,t.dataset.app=e.id,t.setAttribute("aria-label",`${e.label} — ${e.plain}`),t.addEventListener("click",()=>Je(e.id)),I_.append(t)});document.querySelectorAll("[data-door]").forEach((e)=>{e.dataset.app=e.dataset.door??"home",e.addEventListener("click",()=>Je(e.dataset.door??"home"))});j("hero").addEventListener("click",()=>Je("game"));j("btn-continue").addEventListener("click",()=>Je(m.lastApp));j("btn-blueprint-dock").addEventListener("click",()=>cn(!0,"blueprint"));var L_=[["א","Alef","#e8edf2"],["ב","Bet","#f5b841"],["ג","Gimel","#d97706"],["ד","Dalet","#cbd5e1"],["ה","He","#14b8a6"],["ו","Vav","#2563eb"],["ז","Zayin","#dc2626"],["ת","Tav \uD83D\uDC51","#7c3aed"]],gd={Alef:"Alef א — silent letter, number 1, ox / beginning. A living ally.",Bet:"Bet ב — sound b, number 2, house. A living ally.",Gimel:"Gimel ג — sound g, number 3, camel. A living ally.",Dalet:"Dalet ד — sound d, number 4, door. A living ally.",He:"He ה — sound h, number 5, window / behold. A living ally.",Vav:"Vav ו — sound v, number 6, hook / and. A living ally.",Zayin:"Zayin ז — sound z, number 7, sword — verse light, never against letters. A living ally.","Tav \uD83D\uDC51":"Tav ת — sound t, number 400, mark / final gate. A living ally, standalone Gate Card when buying."};L_.forEach(([e,t,n])=>{let i=document.createElement("button");i.type="button",i.className="gem",i.style.setProperty("--gem",n),i.title=`${t} — living ally, tap to learn`,i.setAttribute("aria-label",gd[t]),i.innerHTML=`<strong lang="he">${e}</strong><small>${t}</small>`,i.addEventListener("click",()=>{let s=t.replace(" \uD83D\uDC51","");if(!m.gemsSeen.includes(s))m.gemsSeen.push(s),Ie(),Pi();Ci="",window.clearInterval(Zs),Je("learn"),Xp.textContent=`${e} ${t} — living ally`,qp.textContent=gd[t],he(gd[t]),Zt(),$e()}),j("gems").append(i)});function jp(){let e=new Date;j("clock-time").textContent=e.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),j("clock-date").textContent=e.toLocaleDateString([],{weekday:"long",month:"long",day:"numeric",year:"numeric"})}jp();window.setInterval(jp,20000);j("search").addEventListener("input",(e)=>{let t=e.target.value.trim().toLowerCase(),n=t?new Set(Io(t).map((i)=>i.id)):null;if(document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((i)=>{i.style.display=!n||n.has(i.dataset.app)?"":"none"}),!t)he("Pie OS home — tap a tile, or type to search.");if(t){let i=Io(t);he(i.length?`Found ${i.map((s)=>s.label).join(", ")} — press Enter to open ${i[0].label}.`:`No Pie OS place matches “${t}” — try bible, games, music, settings.`)}});j("search").addEventListener("keydown",(e)=>{if(e.key!=="Enter")return;let t=e.target,n=Io(t.value);if(t.value="",document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((i)=>{i.style.display=""}),t.blur(),n.length)Je(n[0].id)});j("search").addEventListener("blur",()=>{Xo=!1,Pn()});window.addEventListener("resize",Pn);window.visualViewport?.addEventListener("resize",Pn);j("search").addEventListener("focus",(e)=>{Xo=!0,Pn();let t=e.target,n=t.closest(".screen");if(n)n.scrollTo({top:Math.max(0,t.offsetTop-70),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});try{navigator.getBattery?.().then((t)=>{let n=()=>{let i=document.getElementById("battery");if(i)i.textContent=`\uD83D\uDD0B ${Math.round(t.level*100)}%${t.charging?" ⚡":""}`};n(),t.addEventListener("levelchange",n),t.addEventListener("chargingchange",n)}).catch(()=>{})}catch{}function D_(){return[...document.querySelectorAll("#device button, #device a[href], #device input, #device summary")].filter((e)=>!e.disabled&&e.getClientRects().length>0&&!e.closest("[hidden]")&&!e.closest("[inert]"))}function Jr(e){let t=D_();if(!t.length)return;let n=t.indexOf(document.activeElement);t[(n+e+t.length)%t.length].focus()}var Bp=[],Vo=0,zp=0,yd=0;function N_(){let e=[...navigator.getGamepads?.()??[]].find(Boolean);if(!e){window.clearInterval(Vo),Vo=0;return}let t=document.activeElement?.closest?.("input, textarea, select"),n=e.buttons.map((o)=>o.pressed),i=n.map((o,l)=>o&&!Bp[l]);Bp=n;let s=bp(i);if(t){if(s==="back")document.activeElement.blur();return}let r=e.axes[0]??0,a=e.axes[1]??0;if(s==="activate")document.activeElement?.click?.();else if(s==="back")if(!j("customize").hidden)cn(!1);else Je("home");else if(s==="settings")cn(!0);else if(s==="next"||s==="right"||s==="down")Jr(1);else if(s==="prev"||s==="left"||s==="up")Jr(-1);else if(Math.abs(r)>0.7||Math.abs(a)>0.7){let o=Math.abs(r)>=Math.abs(a)?Math.sign(r):Math.sign(a),l=performance.now();if(o!==yd||l-zp>350)yd=o,zp=l,Jr(o)}else yd=0}window.addEventListener("gamepadconnected",(e)=>{if(Id=`\uD83C\uDFAE Controller connected: ${e.gamepad.id.slice(0,48)} — D-pad moves, A opens, B back, LB/RB move, Start Settings.`,Qs("\uD83C\uDFAE Controller connected"),!Vo)Vo=window.setInterval(N_,120)});window.addEventListener("gamepaddisconnected",()=>{Id="Controller disconnected — touch and keyboard still work.",Qs("\uD83C\uDFAE Controller disconnected")});document.addEventListener("keydown",(e)=>{let t=e.target;if(t.closest("input, textarea, select"))return;if(e.key==="ArrowDown"||e.key==="ArrowRight"){if(t.tagName==="BUTTON")e.preventDefault(),Jr(1)}if(e.key==="ArrowUp"||e.key==="ArrowLeft"){if(t.tagName==="BUTTON")e.preventDefault(),Jr(-1)}});var nt=j("device"),Kr=j("closed"),Td=j("back");function ss(){let e=!j("customize").hidden,t=!Kr.hidden||ln||e;document.querySelectorAll(".screen, #hinge").forEach((s)=>{s.inert=t});let n=document.getElementById("cart-bay");if(n)n.inert=t;let i=document.getElementById("duo-deck");if(i)i.inert=e;Kr.inert=ln||Kr.hidden,Td.inert=!ln,Td.setAttribute("aria-hidden",String(!ln))}var gt=m.hingeDeg;function Jt(e,t=!0){gt=Qi(e),m.hingeDeg=gt,Ie(),nt.dataset.hinge=String(Math.round(gt)),nt.dataset.state=Gs(gt);let n=Qu(gt);if(document.documentElement.style.setProperty("--fold",`${n}deg`),!Co(gt))Rn=!1;j("hinge-deg").textContent=`${Math.round(gt)}°`;let i=document.getElementById("btn-laptop");if(i)i.setAttribute("aria-pressed",String(Co(gt)));j("hinge-slider").value=String(gt),document.querySelectorAll("#hinge-presets button").forEach((a)=>a.setAttribute("aria-pressed",String(Number(a.dataset.deg)===gt)));let s=Gs(gt),r=s!=="closed";if(Kr.hidden=r,!r)tr(!1,!1),j("customize").hidden=!0,j("btn-customize").setAttribute("aria-expanded","false");if(ss(),j("btn-fold").textContent=r?"Close":"◐ Open",j("dock-fold").textContent=gt>=70?"● Close":"◐ Open",j("dock-fold").setAttribute("aria-expanded",String(r)),t&&!r)j("btn-unfold").focus();if(j("btn-fold").setAttribute("aria-expanded",String(r)),Ud(),t)he(s==="open"?`Hinge ${Math.round(gt)}° — Pie Duo open, Pie OS on the screens. Rotate it, it stays yours.`:s==="ajar"?`Hinge ${Math.round(gt)}° — ajar, peek inside. Keep opening, Pie OS is waking.`:"Pie Duo closed — translucent shell, Pie OS rests inside. Open any time.")}var Qp=()=>{if(ln){mt("↻ Flip back first — gold dock"),he("Pie Duo is flipped — tap ↻ Flip in the gold dock, then open or close.");return}$e([10,30,10]),Jt(gt>=70?0:174),mt(gt>=70?`\uD83E\uDD67 Pie Duo open ${Math.round(gt)}°`:"\uD83E\uDD67 Pie Duo closed — tap ◐ Open")};j("btn-fold").addEventListener("click",Qp);j("dock-fold").addEventListener("click",Qp);j("btn-unfold").addEventListener("click",()=>Jt(174));var ln=!1,Hp=0;function tr(e,t=!0){if(e&&Gs(gt)==="closed"){he("Pie Duo is closed — open it first, then flip.");return}if(e&&!j("customize").hidden)j("customize").hidden=!0,j("btn-customize").setAttribute("aria-expanded","false");let n=!!document.activeElement?.closest?.(".screen, #back");ln=e,nt.classList.toggle("flipped",e),nt.classList.add("flipping"),nt.dataset.flipped=String(e),window.clearTimeout(Hp);let i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;Td.hidden=!1,ss(),Pn(),Hp=window.setTimeout(()=>{if(nt.classList.remove("flipping"),ss(),n)if(ln)j("btn-flip-back").focus();else j("dock-flip").focus()},i||!t?0:660),j("dock-flip").setAttribute("aria-pressed",String(e)),j("btn-flip").setAttribute("aria-pressed",String(e));let s=ji(m.shell);if(j("back-color").textContent=`${s.name} translucent shell · Pie OS rests on the other side`,ss(),t)$e([10,30,10]),mt(e?"↻ Flipped — clear back, cross emblem":"↻ Screens to you — Pie OS live"),he(e?`Pie Duo flipped over — ${s.name} translucent back, gold cross emblem. Tap ↻ Flip in the gold dock for the screens.`:"Screens to you — Pie OS live on both screens.")}var Ld=()=>tr(!ln);j("btn-flip").addEventListener("click",Ld);j("dock-flip").addEventListener("click",Ld);j("btn-flip-back").addEventListener("click",()=>tr(!1));var Li=0;nt.addEventListener("click",(e)=>{if(e.detail>0&&performance.now()<Li)e.preventDefault(),e.stopPropagation()},!0);var Gp=(e)=>e instanceof HTMLElement&&Boolean(e.closest("input, textarea, select")),$n=j("hinge"),bt=null;$n.addEventListener("pointerdown",(e)=>{if(bt)return;bt={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,lastT:performance.now(),velY:0,deg:gt,yaw:m.deviceYaw,moved:0,axis:null};try{$n.setPointerCapture(e.pointerId)}catch{}});$n.addEventListener("pointermove",(e)=>{if(!bt||e.pointerId!==bt.id)return;let t=e.clientX-bt.x,n=e.clientY-bt.y;bt.moved=Math.max(bt.moved,Math.hypot(t,n));let i=performance.now(),s=Math.max(1,i-bt.lastT);if(bt.velY=(e.clientY-bt.lastY)/s,bt.lastX=e.clientX,bt.lastY=e.clientY,bt.lastT=i,!m.gestures.hingeSwipe||bt.moved<=6)return;if(bt.moved<14&&!bt.axis)return;bt.axis??=Math.abs(t)>Math.abs(n)*1.4?"rotate":"fold",Li=i+400,nt.classList.add("gesturing");let r=m.gestureMode==="pro";if(bt.axis==="rotate")Bt(bt.yaw+t*(r?0.34:0.26),m.devicePitch,!1),mt(`⟳ Turning ${Math.round(m.deviceYaw)}°`);else Jt(bt.deg-n*(r?1.15:0.9),!1),mt(`\uD83E\uDD67 Hinge ${Math.round(gt)}°`)});var U_=(e)=>{if(e&&bt&&e.pointerId!==bt.id)return;if(nt.classList.remove("gesturing"),!bt)return;let t=bt;if(bt=null,t.moved<=6){if(gt<70)Jt(174);else mt("✋ Tap ● Close in the gold dock, or drag hinge down"),he("Pie Duo stays open — tap ● Close in the gold dock at the bottom, or drag the gold hinge down to close, up to open, sideways to rotate.");return}if(!m.gestures.hingeSwipe)return;if($e(),t.axis==="rotate")Bt(m.deviceYaw,m.devicePitch);else Jt(hp(gt,performance.now()-t.lastT>80?0:-t.velY));mt(`\uD83E\uDD67 Hinge ${Math.round(gt)}° · turned ${Math.round(m.deviceYaw)}°`)};$n.addEventListener("pointerup",U_);$n.addEventListener("pointercancel",()=>{bt=null,nt.classList.remove("gesturing")});$n.addEventListener("lostpointercapture",()=>{bt=null,nt.classList.remove("gesturing")});$n.addEventListener("click",(e)=>{if(e.detail===0)Jt(gt>=70?0:174)});$n.addEventListener("keydown",(e)=>{if(e.stopPropagation(),e.key==="ArrowUp")e.preventDefault(),Jt(gt+17);if(e.key==="ArrowDown")e.preventDefault(),Jt(gt-17);if(e.key==="ArrowLeft")e.preventDefault(),Bt(m.deviceYaw-8,m.devicePitch);if(e.key==="ArrowRight")e.preventDefault(),Bt(m.deviceYaw+8,m.devicePitch)});var mn=new Map,js=0,Ad=0,Cn=1,oi=1,rs=!1,Js=0,Di=()=>{document.documentElement.style.setProperty("--device-scale",String(oi*Cn)),nt.dataset.scale=String(Math.round(Cn*100))},ef=()=>{let[e,t]=[...mn.values()];js=Math.hypot(e.x-t.x,e.y-t.y),Ad=Math.atan2(t.y-e.y,t.x-e.x)*180/Math.PI};window.addEventListener("pointerdown",(e)=>{let t=e.target;if(t===$n||t.closest("#closed, #back, #grab-handle, #control-dock"))return;let n=t.closest(".screen, #customize");mn.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,lastX:e.clientX,lastY:e.clientY,lastT:performance.now(),velX:0,axis:null,scroller:n,form:Gp(t)});let[i]=[...mn.values()];if(mn.size===2&&!t.closest("#customize")&&!Gp(t)&&!i.form&&(m.gestures.pinch||m.gestures.twist))rs=!0,Js=0,ef(),nt.classList.add("gesturing"),Li=performance.now()+600,mt("\uD83E\uDD0F Pinch bigger/smaller · twist to turn")});window.addEventListener("pointermove",(e)=>{let t=mn.get(e.pointerId);if(!t)return;let n=performance.now(),i=Math.max(1,n-t.lastT),s=e.clientX-t.x,r=e.clientY-t.y;if(t.velX=s/i,t.x=e.clientX,t.y=e.clientY,t.lastX=e.clientX,t.lastY=e.clientY,t.lastT=n,rs&&mn.size===2){let[l,c]=[...mn.values()],h=Math.hypot(l.x-c.x,l.y-c.y),d=Math.atan2(c.y-l.y,c.x-l.x)*180/Math.PI;if(js>0){let u=m.gestureMode==="pro";if(m.gestures.twist){if(Js+=rp(Ad,d),Math.abs(Js)>0.3)Bt(m.deviceYaw+Js*(u?1.6:1.15),m.devicePitch,!1),Js=0,mt(`⟳ Turning ${Math.round(m.deviceYaw)}°`)}if(m.gestures.pinch&&h>0)Cn=jc(Cn,h/js),Di(),mt(`\uD83E\uDD0F Pie Duo ${Math.round(Cn*100)}%`)}js=h,Ad=d,Li=n+600;return}if(mn.size!==1||t.form||!t.scroller)return;let a=t.scroller?.id==="customize",o=t.axis!==null;if(t.axis??=a?Math.hypot(e.clientX-t.startX,e.clientY-t.startY)>=10?"scroll":null:ap(e.clientX-t.startX,e.clientY-t.startY),!t.axis)return;if(Li=n+140,t.axis==="scroll"){if(t.scroller)t.scroller.scrollTop-=o?r:e.clientY-t.startY}else if(m.gestures.roomFlick)ta?.(o?s:e.clientX-t.startX,0,0),mt("\uD83E\uDDED Looking around the space")});var tf=(e)=>{let t=mn.get(e.pointerId);if(mn.delete(e.pointerId),rs&&mn.size===2){ef(),Js=0;return}if(rs&&mn.size<2){if(rs=!1,js=0,nt.classList.remove("gesturing"),Li=performance.now()+400,m.gestures.pinch||m.gestures.twist)$e(),he(`Pinch/twist done — Pie Duo ${Math.round(Cn*100)}% size, hinge ${Math.round(gt)}°, rotated ${Math.round(m.deviceYaw)}°. Pie OS live on both screens.`);mn.forEach((n)=>{n.startX=n.x,n.startY=n.y,n.axis=null});return}if(t?.axis)Li=performance.now()+350;if(t?.axis==="room"&&m.gestures.roomFlick&&ta){let n=performance.now()-t.lastT>80?0:Qc(t.velX*16,16,!0);if(n!==0)ta?.(0,0,n),$e(),he("Room flick — the space glides. Drag again or use Views any time.")}};window.addEventListener("pointerup",tf);window.addEventListener("pointercancel",tf);var Dd=()=>{mn.clear(),rs=!1,js=0,bt=null,nt.classList.remove("gesturing")};window.addEventListener("blur",Dd);window.addEventListener("pagehide",()=>{Dd();try{window.localStorage.setItem(Eo,JSON.stringify(m))}catch{}});window.addEventListener("pageshow",Dd);function Bt(e,t,n=!0){m.deviceYaw=Fr(e),m.devicePitch=kr(t),Ie(),nt.dataset.yaw=String(Math.round(m.deviceYaw)),nt.dataset.pitch=String(Math.round(m.devicePitch));let i=document.documentElement.style;if(i.setProperty("--device-yaw",`${m.deviceYaw}deg`),i.setProperty("--device-pitch",`${m.devicePitch}deg`),j("rotate-deg").textContent=`${Math.round(m.deviceYaw)}°`,j("tilt-deg").textContent=`${Math.round(m.devicePitch)}°`,j("rotate-slider").value=String(m.deviceYaw),j("tilt-slider").value=String(m.devicePitch),document.querySelectorAll("#rotate-presets button").forEach((s)=>s.setAttribute("aria-pressed",String(Number(s.dataset.yaw)===m.deviceYaw&&Number(s.dataset.pitch)===m.devicePitch))),n)he(m.deviceYaw===0&&m.devicePitch===0?"Pie Duo front — both screens to you, Pie OS live.":`Pie Duo rotated ${Math.round(m.deviceYaw)}°, tilt ${Math.round(m.devicePitch)}° — pick it up, OS stays on its screens.`)}function F_(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){Bt(0,0),he("Fun spin rests under Reduced Motion — Pie Duo front, calm.");return}nt.classList.add("spinning"),document.documentElement.style.setProperty("--device-yaw",`${m.deviceYaw+360}deg`),$e([10,40,10,40,18]),Zt(),Yo(),he("⟳ Fun spin — Pie Duo turns in your hands and lands back with Pie OS live."),window.setTimeout(()=>{nt.classList.remove("spinning"),Bt(m.deviceYaw,m.devicePitch,!1)},1150)}var na=()=>{let t=[-24,0,24].find((n)=>n>m.deviceYaw+1)??-24;$e(),Bt(t,m.devicePitch),mt(`⟳ Turning ${Math.round(m.deviceYaw)}° — hold ✋ Drag to turn your way`)};j("btn-rotate").addEventListener("click",na);j("dock-rotate").addEventListener("click",na);{let e=j("grab-handle"),t=null;e.addEventListener("pointerdown",(i)=>{if(t)return;t={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:m.deviceYaw,pitch:m.devicePitch,moved:0};try{e.setPointerCapture(i.pointerId)}catch{}mt("✋ Move your finger — Pie Duo turns")}),e.addEventListener("pointermove",(i)=>{if(!t||i.pointerId!==t.id)return;let s=i.clientX-t.x,r=i.clientY-t.y;if(t.moved=Math.max(t.moved,Math.hypot(s,r)),t.moved<=5)return;if(!m.gestures.hingeSwipe){mt("Drag is off — Customize → Gesture options");return}Li=performance.now()+300,nt.classList.add("gesturing");let a=op(t.yaw,t.pitch,s,r);Bt(a.yaw,a.pitch,!1),mt(`✋ Turning ${Math.round(m.deviceYaw)}° · tilt ${Math.round(m.devicePitch)}°`)});let n=(i)=>{if(i&&t&&i.pointerId!==t.id)return;if(nt.classList.remove("gesturing"),!t)return;let s=t.moved;if(t=null,s<=5)$e(),na(),mt(`⟳ Turning ${Math.round(m.deviceYaw)}° — hold and drag to turn your way`);else $e(),Bt(m.deviceYaw,m.devicePitch)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",()=>{t=null,nt.classList.remove("gesturing")}),e.addEventListener("lostpointercapture",()=>{t=null,nt.classList.remove("gesturing")}),nt.addEventListener("contextmenu",(i)=>i.preventDefault()),$n.addEventListener("contextmenu",(i)=>i.preventDefault()),e.addEventListener("click",(i)=>{if(i.detail===0)$e(),na()})}j("btn-open").addEventListener("click",()=>{$e([10,30,10]),Jt(174),cn(!1)});j("btn-close").addEventListener("click",()=>{$e([10,30,10]),Jt(0)});j("btn-spin").addEventListener("click",F_);function nf(){if(ln)tr(!1,!1);if(j("customize").hidden=!0,j("btn-customize").setAttribute("aria-expanded","false"),m.screenSize!=="wide")aa("wide",!1);Rn=!0,Jt(105,!1),Rn=!0,Bt(0,-9,!1),oi=1,Di(),Pn(),ss(),$e([10,30,10]),Zt(),mt("\uD83D\uDCBB Laptop mode — wide screens on the deck"),he("Laptop mode — hinge 105°, wide Pie OS screens tilted up on the Pie Duo deck. Both screens live. Home or Flat returns.")}j("btn-laptop").addEventListener("click",nf);j("rotate-hint").addEventListener("click",()=>{Zp=!0,Pn()});var sf=(e)=>{Cn=jc(Cn,e),Di(),$e(),mt(`\uD83E\uDD0F Pie Duo ${Math.round(Cn*100)}%`),he(`Pie Duo ${Math.round(Cn*100)}% size — pinch does this too, buttons always work.`)};j("btn-zoom-in").addEventListener("click",()=>sf(1.14));j("btn-zoom-out").addEventListener("click",()=>sf(0.88));lp.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.yaw=String(e.yaw),t.dataset.pitch=String(e.pitch),t.setAttribute("aria-label",`${e.label} — rotate ${e.yaw} degrees, tilt ${e.pitch} degrees`),t.addEventListener("click",()=>{$e(),Bt(e.yaw,e.pitch)}),j("rotate-presets").append(t)});j("rotate-slider").addEventListener("input",(e)=>{nt.classList.add("gesturing"),Bt(Number(e.target.value),m.devicePitch,!1)});j("rotate-slider").addEventListener("change",()=>nt.classList.remove("gesturing"));j("tilt-slider").addEventListener("input",(e)=>{nt.classList.add("gesturing"),Bt(m.deviceYaw,Number(e.target.value),!1)});j("tilt-slider").addEventListener("change",()=>nt.classList.remove("gesturing"));function k_(e,t=!0){let n=Ur(e);if(m.gestureMode=n.id,m.gestures=Lr(null,n.id),Ie(),qo(),t)he(`${n.name} gestures — ${n.plain}. Screen taps always belong to Pie OS.`)}function qo(){document.querySelectorAll("#gesture-modes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.mode===m.gestureMode))),document.querySelectorAll("#gesture-toggles button").forEach((i)=>i.setAttribute("aria-pressed",String(m.gestures[i.dataset.gesture]))),document.querySelectorAll("[data-guide-gesture]").forEach((i)=>{let s=Hr.find((o)=>o.id===i.dataset.guideGesture);if(!s)return;let r=m.gestures[s.id],a=i.querySelector(".guide-state");if(a)a.textContent=r?"On":"Off";i.classList.toggle("guide-off",!r)}),document.querySelectorAll("[data-guide-mode]").forEach((i)=>{let s=ks.find((o)=>o.id===i.dataset.guideMode);if(!s)return;let r=m.gestureMode===s.id,a=i.querySelector(".guide-state");if(a)a.textContent=r?"Your hands now":"";i.classList.toggle("guide-current",r)});let e=document.querySelector("[data-guide-custom]");if(e){let i=m.gestureMode==="custom",s=e.querySelector(".guide-state");if(s)s.textContent=i?"Your hands now":"";e.classList.toggle("guide-current",i)}let t=m.gestures,n=["Tap to use"];if(t.pinch)n.push("pinch anywhere bigger/smaller");if(t.twist)n.push("twist to rotate");if(t.hingeSwipe)n.push("hold gold ✋ handle to turn");if(t.roomFlick)n.push("flick sideways for the room");if(t.tapCart3d)n.push("tap a 3D cartridge (Look at desk)");if(n.length===1)n.push("buttons do every move");j("gesture-hint").textContent=`${n.join(" · ")}. Guide + switches: Customize.`}function O_(){let e=j("gesture-guide-body"),t=(l,c,h)=>{let d=document.createElement(l);if(d.textContent=c,h)d.className=h;return e.append(d),d};t("p",zs.motto,"guide-motto"),t("p",zs.intro,"guide-intro"),t("h3",zs.gesturesTitle,"guide-h");let n=document.createElement("ul");n.className="guide-list",e.append(n),Hr.forEach((l)=>{let c=document.createElement("li");c.dataset.guideGesture=l.id;let h=document.createElement("strong");h.textContent=l.name;let d=document.createElement("span");d.textContent=` — ${l.plain}`;let u=document.createElement("span");u.className="guide-state",c.append(h,d,u),n.append(c)}),t("h3",zs.modesTitle,"guide-h");let i=document.createElement("ul");i.className="guide-list",e.append(i),ks.forEach((l)=>{let c=document.createElement("li");c.dataset.guideMode=l.id;let h=document.createElement("strong");h.textContent=l.name;let d=document.createElement("span");d.textContent=` — ${l.plain}`;let u=document.createElement("span");u.className="guide-state",c.append(h,d,u),i.append(c)});let s=document.createElement("li");s.dataset.guideCustom="true";let r=document.createElement("strong");r.textContent="Custom";let a=document.createElement("span");a.textContent=" — your own mix from the switches below.";let o=document.createElement("span");o.className="guide-state",s.append(r,a,o),i.append(s),t("p",zs.closing,"guide-closing")}O_();ks.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.mode=e.id,t.title=e.plain,t.setAttribute("aria-label",`${e.name} gesture mode — ${e.plain}`),t.addEventListener("click",()=>{$e(),k_(e.id),cn(!1),mt("✋ Try it now — hold the gold handle and move")}),j("gesture-modes").append(t)});Hr.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.gesture=e.id,t.title=e.plain,t.setAttribute("aria-label",`${e.name} — ${e.plain}`),t.addEventListener("click",()=>{m.gestures[e.id]=!m.gestures[e.id],m.gestureMode="custom",Ie(),qo(),$e(),he(`${e.name} ${m.gestures[e.id]?"on":"off"} — ${e.plain}. Close Customize to try it.`)}),j("gesture-toggles").append(t)});document.addEventListener("keydown",(e)=>{let t=e.target;if(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key.toLowerCase()==="o")Jt(gt>=70?0:174);else if(e.key.toLowerCase()==="r")na();else if(e.key.toLowerCase()==="f")Ld();else if(e.key==="ArrowLeft"&&t===document.body)Bt(m.deviceYaw-8,m.devicePitch);else if(e.key==="ArrowRight"&&t===document.body)Bt(m.deviceYaw+8,m.devicePitch)});function Wp(){Ii(!1),$o(),Ci="",window.clearInterval(Zs),qs=[],Ho="",ns=!1,Ed.clear(),wd=[0,0],oi=1,Cn=1,Di(),ri=null,Ie(),ai(),ia(),qo(),Bt(m.deviceYaw,m.devicePitch,!1),Jt(m.hingeDeg,!1),Pn(),ss();let e=sn(m.cartLoaded);jr?.(e),Qr?.(e),ea?.(e),Nd(m.glass),Jo(m.shell),ra("north",m.wallNorth,!1),ra("entry",m.wallEntry,!1),li(m.zenCalm,!1),nr(),aa(m.screenSize,!1),Fd(m.idleStyle,!1),tr(!1,!1)}function Yo(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=nt.getBoundingClientRect();for(let t=0;t<10;t++){let n=document.createElement("span");n.className="sparkle",n.textContent=t%3?"✦":"✝",n.style.left=`${e.left+e.width*(0.2+t%5*0.15)}px`,n.style.top=`${e.top+e.height*0.72}px`,n.style.color=sn(m.cartLoaded)?.color??"#ffe9a8",document.body.append(n),window.setTimeout(()=>n.remove(),950)}}function ia(){let e=sn(m.cartLoaded),t=j("cart-slot");if(t.classList.toggle("loaded",Boolean(e)),e)t.style.setProperty("--cart",e.color);else t.style.removeProperty("--cart");t.innerHTML=e?`<span class="slot-cart" lang="he">${e.letter}</span><span><strong>${e.icon} ${e.name} — inside Pie Duo</strong><small>${e.integration}</small></span>`:'<span class="slot-cart">\uD83D\uDC8E</span><span><strong>Cartridge bay empty</strong><small>Tap a clear cartridge below — it slides inside the Pie Duo, nothing lost.</small></span>',document.querySelectorAll("#cart-shelf button").forEach((s)=>s.setAttribute("aria-pressed",String(s.dataset.cart===m.cartLoaded))),j("cart-drawer").textContent=m.cartAdded.length?`✝ Cartridges placed inside: ${m.cartAdded.map((s)=>sn(s)?.name).filter(Boolean).join(" · ")}`:"✝ Cartridges placed inside: load one and its app joins here — progress always kept.",j("cart-stamps").textContent=`\uD83C\uDFC6 Stamps ${m.cartStamps.length}/${es.stampsTotal} — ${es.plain}`,j("btn-cart-open").disabled=!e,j("btn-cart-unload").disabled=!e;let n=document.getElementById("cart-bay"),i=document.getElementById("bay-cart");if(n&&i){if(n.dataset.phase=e?"inside":"empty",n.setAttribute("aria-label",dp(m.cartLoaded)),i.hidden=!e,e)i.style.setProperty("--cart",e.color),i.innerHTML=`<span lang="he">${e.letter}</span> ${e.icon}`;let s=document.getElementById("bay-label");if(s)s.textContent=e?`${e.icon} ${e.name} inside Pie Duo — tap bay to open`:"\uD83D\uDC8E Cartridge bay — place a cartridge inside Pie Duo"}nt.dataset.cart=m.cartLoaded??""}var er=0,Go=0;function si(e,t=!0){if(t&&performance.now()<er){he("Cartridge sliding inside — one moment, nothing lost.");return}let n=td(m.cartLoaded,e),i=sn(e);if(!i||n==="refuse"){he("That cartridge is not in this space yet — nothing loaded, nothing lost.");return}if(n==="already"){if(t)Zo();else{let r=sn(e);jr?.(r),Qr?.(r),ea?.(r),ia()}return}if(m.cartLoaded==="music"&&i.id!=="music")$o();if(m.cartLoaded=i.id,i.spaceSlug)m.spaceAt=i.id;if(!m.cartAdded.includes(i.id))m.cartAdded.push(i.id);let s=!m.cartStamps.includes(i.id);if(s)m.cartStamps.push(i.id);if(Ie(),ia(),jr?.(i),Qr?.(i),ea?.(i),ai(),Pi(),t){er=performance.now()+(n==="swap"?640:400);let r=document.getElementById("cart-bay"),a=cp(n==="swap"?"swap":null,i.id);if(r&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){let o=++Go;r.dataset.phase=a[0]??"inserting",window.setTimeout(()=>{if(o===Go)r.dataset.phase="inserting"},n==="swap"?260:0),window.setTimeout(()=>{if(o===Go)r.dataset.phase="inside"},n==="swap"?620:380)}if($e([14,35,14,35,22]),Zt(),Yo(),he(`${n==="swap"?"Swapped":"Loaded"} ${i.icon} ${i.name} ${i.letter} — ${i.integration}.${s?` Stamp ${m.cartStamps.length}/${es.stampsTotal}!`:""} Tap the bay or Open cartridge.`),mt(`\uD83D\uDC8E ${i.name} inside Pie Duo`),["home","cartridges","library","books","store","spaces"].includes(rn))Xe(rn)}}function Cd(){if(performance.now()<er){he("Cartridge sliding — one moment, nothing lost.");return}Go++;let e=sn(m.cartLoaded);if(!e)return;if(e.id==="music")$o();let t=document.getElementById("cart-bay");if(t&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)t.dataset.phase="ejecting";if(m.cartLoaded=null,Ie(),window.setTimeout(ia,t&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches?300:0),jr?.(null),Qr?.(null),ea?.(null),$e([18,30,10]),ai(),he(`Ejected ${e.name} — back on the shelf, stamp kept. Nothing lost.`),rn==="spaces"&&e.door==="spaces")Xe("spaces");else if(rn===e.door)Je("home");else if(["cartridges","library"].includes(rn))Xe(rn)}function Zo(){let e=sn(m.cartLoaded);if(!e){he("Cartridge bay empty — tap a clear cartridge to place it inside Pie Duo first.");return}if($e(),Zt(),Yo(),e.spaceSlug)m.spaceAt=e.id,Ie();if(e.id==="book"||e.spaceSlug)Yt("home");else if(e.id==="zen")li(!0,!1),Yt("zen");else if(e.place==="cinema")Yt("cinema");else if(e.place==="office")Yt("office");else if(e.place==="walls")Yt("walls");else if(e.place==="desk")Yt("desk");Je(e.door),he(`▶ ${e.name} open — ${e.integration}.`)}Vn.forEach((e)=>{if(e.id===Hs[0].id){let n=document.createElement("span");n.className="cart-divider",n.textContent="\uD83E\uDDE9 Space cartridges — Meta Muse Spaces",j("cart-shelf").append(n)}let t=document.createElement("button");t.type="button",t.dataset.cart=e.id,t.style.setProperty("--cart",e.color),t.setAttribute("aria-label",`Place ${e.name} cartridge inside Pie Duo — ${e.plain}`),t.title=`${e.name} — ${e.plain}`,t.innerHTML=`<span class="cart-letter" lang="he">${e.letter}</span><small>${e.icon} ${e.name.replace(" Pie","")}</small>`,t.addEventListener("click",()=>si(e.id)),j("cart-shelf").append(t)});document.getElementById("cart-bay")?.addEventListener("click",()=>{if(performance.now()<er){he("Cartridge sliding inside — one moment.");return}if(m.cartLoaded)Zo();else Je("cartridges"),he("Cartridge bay empty — tap a clear cartridge on the shelf and it slides inside Pie Duo.")});var _d=["home","desk","office","cinema","zen"];document.getElementById("dock-space")?.addEventListener("click",()=>{let e=_d[(_d.indexOf(fn)+1)%_d.length];Yt(e),mt(e==="home"?"\uD83E\uDD67 Fill your screen":`\uD83C\uDF0D Space peek — ${e}`)});j("btn-cart-open").addEventListener("click",Zo);j("btn-cart-unload").addEventListener("click",Cd);var sa=j("customize"),cn=(e,t)=>{if(e&&(ln||Gs(gt)==="closed")){mt(ln?"↻ Flip back first — gold dock":"◐ Open Pie Duo first — gold dock"),he(ln?"Pie Duo is flipped — tap ↻ Flip in the gold dock, then Customize.":"Pie Duo is closed — tap ◐ Open in the gold dock, then Customize.");return}if(sa.hidden=!e,e)Rn=!1,oi=1,Cn=1,Di(),Bt(0,0,!1);if(ss(),Pn(),j("btn-customize").setAttribute("aria-expanded",String(e)),e){let n=t?document.getElementById(t):null;if(n)sa.scrollTo({top:Math.max(0,n.offsetTop-64)});j("btn-customize-close").focus()}else if(document.activeElement?.closest?.("#customize"))j("btn-customize").focus()};document.addEventListener("keydown",(e)=>{if(e.key==="Escape"&&!sa.hidden)cn(!1)});j("btn-customize").addEventListener("click",()=>cn(sa.hidden));j("btn-ar-customize").addEventListener("click",()=>{cn(!1),Je("ar")});document.getElementById("ar-stop")?.addEventListener("click",()=>Ii());j("btn-customize-close").addEventListener("click",()=>cn(!1));var fn="home",Ri=0,Yr=0,B_={screen:0,desk:0,office:0.52,cinema:-0.52,walls:Math.PI,zen:0,home:0};function Yt(e){if(fn=e,e==="zen"){if(ri===null)ri=m.zenCalm;li(!0,!1)}else if(ri!==null&&e==="home"){let s=ri;if(ri=null,m.zenCalm!==s)li(s,!1)}let t=B_[e]-Ri;while(t>Math.PI)t-=Math.PI*2;while(t<-Math.PI)t+=Math.PI*2;Yr=Ri+t;let n=nt.dataset.layout==="wide",i=nt.dataset.layout==="fill";if(oi=e==="screen"||e==="home"?1:i?e==="office"||e==="cinema"?0.72:0.62:n?e==="office"||e==="cinema"?0.92:0.88:e==="desk"||e==="walls"||e==="zen"?0.68:e==="office"||e==="cinema"?0.8:1,Di(),document.querySelectorAll("#views button").forEach((s)=>s.setAttribute("aria-pressed",String(s.dataset.view===e))),he(e==="screen"?"Look at screen — both Pie OS screens, gold hinge crease.":e==="desk"?"Look at desk — office one side, giant cinema the other, Pie Duo centre.":e==="office"?"Office side — desk, monitor, lamp, books, plant, skyline window.":e==="cinema"?"Cinema side — IMAX-type giant Pie Cinema Wall (original, not IMAX), curtains, seats, projector beam.":e==="walls"?"Other walls — entry wall behind you, your choice. North wall is behind Pie Duo at Home view.":e==="zen"?"\uD83C\uDF3F Zen Calm — quiet garden around Pie Duo. Bamboo, lanterns, still pond. Be a light. Be saved.":"Home view — screens to you, Pie OS live, office left and cinema right."),e!=="zen")$e(),Zt()}np.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.view=e.id,t.title=e.plain,t.setAttribute("aria-pressed",String(e.id==="home")),t.addEventListener("click",()=>{Yt(e.id),cn(!1)}),j("views").append(t)});function ra(e,t,n=!0){let i=Kc(t);if(e==="north")m.wallNorth=i.id,vd?.(i.id);else m.wallEntry=i.id,xd?.(i.id);if(Ie(),document.querySelectorAll(`#wall-${e} button`).forEach((s)=>s.setAttribute("aria-pressed",String(s.dataset.wall===i.id))),n)he((e==="north"?vd:xd)?`${e==="north"?"North wall":"Entry wall"}: ${i.name} — ${i.plain}. Office and cinema sides stay.`:`${i.name} chosen — 3D room paused on this device, Pie OS on the screens still works.`)}["north","entry"].forEach((e)=>{Fs.forEach((t)=>{let n=document.createElement("button");n.type="button",n.textContent=t.name,n.dataset.wall=t.id,n.title=t.plain,n.setAttribute("aria-label",`${e==="north"?"North wall":"Entry wall"} — ${t.name}: ${t.plain}`),n.addEventListener("click",()=>{$e(),ra(e,t.id),Zt()}),j(`wall-${e}`).append(n)})});ep.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`${e.label} ${e.deg}°`,t.dataset.deg=String(e.deg),t.setAttribute("aria-label",`Hinge ${e.label} ${e.deg} degrees`),t.addEventListener("click",()=>{if(e.id==="laptop")nf();else $e(),Jt(e.deg)}),j("hinge-presets").append(t)});j("hinge-slider").addEventListener("input",(e)=>{nt.classList.add("gesturing"),Jt(Number(e.target.value),!1),mt(`\uD83E\uDD67 Hinge ${Math.round(gt)}°`)});j("hinge-slider").addEventListener("change",()=>nt.classList.remove("gesturing"));function Nd(e){let t=Jc(e);m.glass=t.id,Ie();let n=document.documentElement.style;n.setProperty("--glass-bg",t.glassBg),n.setProperty("--glass-border",t.glassBorder),n.setProperty("--accent",t.accent),n.setProperty("--glow",t.glow),document.querySelectorAll("#glass-themes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.glass===t.id))),Rd?.(),he(`${t.name} glass — ${t.plain}. Shell colour stays yours.`)}mo.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.glass=e.id,t.title=e.plain,t.addEventListener("click",()=>{$e(),Nd(e.id)}),j("glass-themes").append(t)});function Jo(e){let t=ji(e);if(m.shell=t.id,Ie(),document.documentElement.style.setProperty("--shell",t.hex),document.documentElement.style.setProperty("--shell-glow",t.hex),j("shell-name").textContent=`${t.name} — clear translucent shell, gold trim. Idle glow follows this colour.`,ln)j("back-color").textContent=`${t.name} translucent shell · Pie OS rests on the other side`;if(Ks)Ks.color.set(t.hex),Ks.opacity=t.opacity;document.querySelectorAll("#shell-colors button").forEach((n)=>n.setAttribute("aria-pressed",String(n.dataset.shell===t.id))),Rd?.(),he(`${t.name} — clear translucent shell frame and cartridges with gold trim.`)}Nr.forEach((e)=>{let t=document.createElement("button");t.type="button",t.className="swatch",t.dataset.shell=e.id,t.title=e.name,t.setAttribute("aria-label",`${e.name} translucent shell`),t.style.setProperty("--sw",e.hex),t.addEventListener("click",()=>{$e(),Jo(e.id)}),j("shell-colors").append(t)});function aa(e,t=!0){let n=Gr(e);if(m.screenSize=n.id,Ie(),nt.dataset.screenSize=n.id,document.querySelectorAll("#screen-sizes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.size===n.id))),Pn(),Ud(),t)$e(),mt(`\uD83E\uDD67 Screens ${n.name}`),he(`Pie Duo screens ${n.name} — ${n.plain}.${n.id==="wide"&&rn!=="home"?" Home shows the wide band.":""}`)}yo.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`\uD83E\uDD67 ${e.name}`,t.dataset.size=e.id,t.title=e.plain,t.setAttribute("aria-label",`Screen size ${e.name} — ${e.plain}`),t.addEventListener("click",()=>aa(e.id)),j("screen-sizes").append(t)});function Ud(){let e=pp(gt,m.screenSize);document.querySelectorAll("#orientations button").forEach((t)=>t.setAttribute("aria-pressed",String(t.dataset.orientation===e)))}function z_(e){let t=Ro.find((n)=>n.id===e)??Ro[0];if(ln)tr(!1,!1);Rn=t.id==="laptop",aa(t.screenSize,!1),Jt(t.hingeDeg,!1),Rn=t.id==="laptop",Bt(m.deviceYaw,t.pitch,!1),oi=1,Di(),Pn(),Ud(),cn(!1),$e([10,30,10]),Zt(),mt(`\uD83E\uDD67 ${t.name} orientation`),he(`${t.name} orientation — ${t.plain}. Both Pie OS screens live, one unity.`)}Ro.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`\uD83E\uDDED ${e.name}`,t.dataset.orientation=e.id,t.title=e.plain,t.setAttribute("aria-label",`Orientation ${e.name} — ${e.plain}`),t.addEventListener("click",()=>z_(e.id)),j("orientations").append(t)});function Fd(e,t=!0){let n=Po(e);if(m.idleStyle=n.id,Ie(),nt.dataset.idle=n.id,document.querySelectorAll("#idle-styles button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.idle===n.id))),of(),t)$e(),he(`Idle ${n.name} — ${n.plain}. Still under Reduced Motion.`)}_o.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.id==="float"?"\uD83D\uDD4A️ Float":e.id==="glow"?"✨ Glow":"⏸ Still",t.dataset.idle=e.id,t.title=e.plain,t.setAttribute("aria-label",`Idle style ${e.name} — ${e.plain}`),t.addEventListener("click",()=>Fd(e.id)),j("idle-styles").append(t)});var rf=performance.now(),af=0,Vp=0,$p="";function of(){rf=performance.now()}["pointerdown","keydown","wheel","touchstart"].forEach((e)=>window.addEventListener(e,of,{passive:!0}));function lf(e){if(af=requestAnimationFrame(lf),e-Vp<50)return;Vp=e;let t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,n=document.hidden||!sa.hidden||!Kr.hidden||ln||Rn||nt.classList.contains("gesturing")||nt.classList.contains("spinning")||e-rf<2600,i=n?nd(0,"still",!0):nd(e,m.idleStyle,t),s=m.screenSize==="fill"&&!Rn?{...i,y:0,yaw:0,pitch:0}:i,r=`${s.y}|${s.yaw}|${s.pitch}|${Math.round(s.glow*100)}`;if(r===$p)return;$p=r,nt.classList.toggle("idle-on",!n&&m.idleStyle!=="still"&&!t);let a=document.documentElement.style;a.setProperty("--idle-y",`${s.y}px`),a.setProperty("--idle-yaw",`${s.yaw}deg`),a.setProperty("--idle-pitch",`${s.pitch}deg`),a.setProperty("--idle-glow",String(Math.round(s.glow*100)/100))}af=requestAnimationFrame(lf);function li(e,t=!0){if(m.zenCalm=e,Ie(),document.body.classList.toggle("zen-calm",e),j("opt-zen").setAttribute("aria-pressed",String(e)),bd?.(e),!e&&fn==="zen")Yt("home");if(t)he(e?bd?`\uD83C\uDF3F ${To.name} on — ${To.plain}`:"\uD83C\uDF3F Zen Calm on — screens softened; 3D garden paused on this device.":"Zen Calm off — office and cinema light back.")}function nr(){document.body.classList.toggle("no-labels",!m.labels),j("opt-labels").setAttribute("aria-pressed",String(m.labels)),j("opt-sound").setAttribute("aria-pressed",String(m.sound)),j("opt-starfield").setAttribute("aria-pressed",String(m.starfield)),j("starfield").style.display=m.starfield?"":"none",document.documentElement.style.fontSize=`${m.textSize}%`;let e=document.getElementById("opt-text");if(e)e.textContent=`Aa Text ${m.textSize}%`;Ie()}j("opt-labels").addEventListener("click",()=>{m.labels=!m.labels,nr(),he(m.labels?"Labels on — plain words everywhere.":"Labels off — clean screens.")});j("opt-sound").addEventListener("click",()=>{m.sound=!m.sound,nr(),Zt(),he(m.sound?"Sound on — gentle chimes.":"Sound off.")});j("opt-starfield").addEventListener("click",()=>{m.starfield=!m.starfield,nr(),Yp?.(m.starfield),he(m.starfield?"Starfield on — Gemini glass sky.":"Starfield off.")});j("opt-text").addEventListener("click",()=>{if(m.textSize=m.textSize>=125?100:m.textSize+12,![100,112,125].includes(m.textSize))m.textSize=125;nr(),j("opt-text").textContent=`Aa Text ${m.textSize}%`,he(`Text size ${m.textSize}% — bigger words, same Pie Duo.`)});j("opt-zen").addEventListener("click",()=>{let e=!m.zenCalm;if(li(e),e)Yt("zen")});function cf(e){if(e==="side")return`<svg viewBox="0 0 320 180" role="img" aria-label="Side blueprint — hinge fold"><path d="M60 150 L160 60 L260 150" fill="none" stroke="${"var(--glow)"}" stroke-width="10" stroke-linecap="round"/><circle cx="160" cy="60" r="12" fill="${"var(--accent)"}"/><path d="M30 160 H290" stroke="${"var(--accent)"}" stroke-width="3" stroke-dasharray="8 6"/><text x="160" y="40" fill="#fff" text-anchor="middle" font-size="13">gold hinge 0–180°</text></svg>`;if(e==="top")return`<svg viewBox="0 0 320 180" role="img" aria-label="Top blueprint — cartridge slot"><rect x="40" y="45" width="240" height="90" rx="24" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="150" y="45" width="20" height="90" fill="${"var(--accent)"}"/><rect x="205" y="70" width="52" height="14" rx="7" fill="none" stroke="${"var(--accent)"}" stroke-width="4"/><text x="160" y="160" fill="#fff" text-anchor="middle" font-size="13">cartridge slot · gold spine</text></svg>`;return`<svg viewBox="0 0 320 180" role="img" aria-label="Front blueprint — two wide screens on deck"><rect x="18" y="42" width="136" height="104" rx="16" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="166" y="42" width="136" height="104" rx="16" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="154" y="42" width="12" height="104" fill="${"var(--accent)"}"/><rect x="28" y="150" width="264" height="14" rx="7" fill="${"var(--accent)"}"/><text x="160" y="100" fill="${"var(--accent)"}" text-anchor="middle" font-size="26">✝</text><text x="160" y="178" fill="#fff" text-anchor="middle" font-size="13">two wide screens · deck · Pie OS live</text></svg>`}function df(e){let t=ip(e);j("blueprint").innerHTML=`${cf(t.id)}<figcaption>${t.label} — ${t.plain}</figcaption>`,document.querySelectorAll("#blueprint-btns button").forEach((n)=>n.setAttribute("aria-pressed",String(n.dataset.bp===t.id)))}go.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.bp=e.id,t.title=e.plain,t.addEventListener("click",()=>df(e.id)),j("blueprint-btns").append(t)});j("credit").textContent=sp.credit;try{let e=j("starfield"),t=e.getContext("2d");if(t){let n=()=>{e.width=window.innerWidth,e.height=window.innerHeight,t.clearRect(0,0,e.width,e.height);for(let i=0;i<220;i++)t.fillStyle=`rgba(255,255,255,${0.25+i%5*0.14})`,t.beginPath(),t.arc(i*137%e.width,i*89%e.height,i%7===0?1.8:1,0,Math.PI*2),t.fill()};n(),window.addEventListener("resize",n)}}catch{}function Oo(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"));let s=new wi(i);return s.colorSpace=xi,s.anisotropy=8,s}try{let P=function(_,L){let q=Kc(L);if(_.fillStyle=q.bg,_.fillRect(0,0,1024,512),_.fillStyle=q.panel,_.fillRect(36,36,952,440),_.strokeStyle=q.accent,_.lineWidth=6,_.strokeRect(36,36,952,440),_.textAlign="center",q.pattern==="shelves"){let J=["#38bdf8","#f2c94c","#a9744f","#14b8a6","#ef4444","#a855f7","#e8f4ff"];for(let me=0;me<3;me++){let Ue=120+me*130;for(let Oe=0;Oe<34;Oe++)_.fillStyle=J[(Oe+me)%J.length],_.globalAlpha=0.82,_.fillRect(80+Oe*26,Ue-78-Oe%3*8,18,78+Oe%3*8),_.globalAlpha=1;_.fillStyle="#f2c94c",_.fillRect(64,Ue,896,10)}_.fillStyle="#ffe9a8",_.font="900 44px system-ui,sans-serif",_.fillText("✝ Library",512,84)}else if(q.pattern==="frames")[["\uD83C\uDFF0","The Journey"],["✝","Be a light"],["\uD83C\uDF0D","Universe"],["א","Alef to Tav"]].forEach(([J,me],Ue)=>{let Oe=110+Ue*215;_.strokeStyle="#f2c94c",_.lineWidth=8,_.strokeRect(Oe,110,180,240),_.fillStyle="#0a1c3f",_.fillRect(Oe+10,120,160,220),_.font="84px system-ui,sans-serif",_.fillText(J,Oe+90,240),_.fillStyle="#fff",_.font="800 26px system-ui,sans-serif",_.fillText(me,Oe+90,315)}),_.fillStyle="#ffe9a8",_.font="900 44px system-ui,sans-serif",_.fillText("Gallery",512,84);else if(q.pattern==="letters"){let J="אבגדהוזחטיכלמנסעפצקרשת".split("");_.font="900 62px system-ui,sans-serif",J.forEach((me,Ue)=>{_.fillStyle=Ue===21?"#f2c94c":"#ecfdf5",_.fillText(me,130+Ue%11*78,190+Math.floor(Ue/11)*130)}),_.fillStyle="#a7f3d0",_.font="900 44px system-ui,sans-serif",_.fillText("Cohen Academy — letters are allies",512,96),_.font="800 30px system-ui,sans-serif",_.fillText("Learn · Play · Collect · Interact",512,440)}else if(q.pattern==="shelf-cards"){let J=["#38bdf8","#f472b6","#2dd4bf","#fbbf24","#a855f7","#ef4444"];for(let me=0;me<2;me++){let Ue=250+me*170;for(let Oe=0;Oe<6;Oe++){let It=110+Oe*140;_.strokeStyle=J[Oe],_.lineWidth=6,_.strokeRect(It,Ue-130,96,130),_.fillStyle="rgba(232,244,255,.28)",_.fillRect(It,Ue-130,96,130),_.fillStyle="#f2c94c",_.font="900 54px system-ui,sans-serif",_.fillText("אבגדהו"[Oe],It+48,Ue-48)}_.fillStyle="#f2c94c",_.fillRect(80,Ue+8,864,10)}_.fillStyle="#ffe9a8",_.font="900 44px system-ui,sans-serif",_.fillText("Storehouse — enquiries only",512,92)}else if(q.pattern==="window"){let J=_.createLinearGradient(0,60,0,460);J.addColorStop(0,"#bae6fd"),J.addColorStop(0.55,"#fef3c7"),J.addColorStop(1,"#86efac"),_.fillStyle=J,_.fillRect(90,70,844,380),_.fillStyle="#fde68a",_.beginPath(),_.arc(790,150,52,0,Math.PI*2),_.fill(),_.fillStyle="#2e6b3e",_.beginPath(),_.moveTo(90,450),_.quadraticCurveTo(360,270,620,450),_.fill(),_.beginPath(),_.moveTo(430,450),_.quadraticCurveTo(700,300,934,450),_.fill(),_.strokeStyle="#3a2a18",_.lineWidth=14,_.strokeRect(90,70,844,380),_.beginPath(),_.moveTo(512,70),_.lineTo(512,450),_.moveTo(90,260),_.lineTo(934,260),_.stroke()}else if(q.pattern==="stars"){for(let J=0;J<260;J++)_.fillStyle=`rgba(255,255,255,${0.3+J%5*0.14})`,_.beginPath(),_.arc(60+J*137%900,60+J*89%390,J%9===0?3:1.6,0,Math.PI*2),_.fill();_.fillStyle="#7dd3fc",_.font="900 120px system-ui,sans-serif",_.fillText("✝",512,290),_.fillStyle="#fff",_.font="900 40px system-ui,sans-serif",_.fillText("Be a light. Be saved.",512,380)}else if(q.pattern==="zen"){_.fillStyle="#dff5e6";for(let J=0;J<9;J++){let me=110+J*100;_.fillStyle=J%2?"#2e7d5b":"#3f9d72",_.fillRect(me,70,22,300),_.fillStyle="#f2c94c",[150,230,310].forEach((Ue)=>_.fillRect(me-3,Ue,28,7)),_.fillStyle="#57b47e",_.beginPath(),_.ellipse(me+34,110+J%3*34,42,13,-0.5,0,Math.PI*2),_.fill()}_.fillStyle="#e8e0c8",_.beginPath(),_.ellipse(512,430,400,52,0,0,Math.PI*2),_.fill(),_.strokeStyle="#b8a888",_.lineWidth=4,[330,255,180].forEach((J)=>{_.beginPath(),_.ellipse(512,430,J,J*0.13,0,0,Math.PI*2),_.stroke()}),_.fillStyle="#7dd3fc",_.beginPath(),_.ellipse(512,428,120,22,0,0,Math.PI*2),_.fill(),_.fillStyle="#8a94a6",[[330,408,46],[690,412,56],[512,398,34]].forEach(([J,me,Ue])=>{_.beginPath(),_.ellipse(J,me,Ue,Ue*0.55,0,0,Math.PI*2),_.fill()}),_.fillStyle="#f2c94c",_.font="900 110px system-ui,sans-serif",_.fillText("✝",512,250),_.fillStyle="#ecfdf5",_.font="900 40px system-ui,sans-serif",_.fillText("Zen Calm — Be a light. Be saved.",512,345)}else if(q.pattern==="city"){let J=_.createLinearGradient(0,0,0,512);J.addColorStop(0,"#1b2a6b"),J.addColorStop(0.55,"#7c4a6e"),J.addColorStop(1,"#e8a04c"),_.fillStyle=J,_.fillRect(0,0,1024,512),_.fillStyle="#fff3c4",_.beginPath(),_.arc(512,300,54,0,Math.PI*2),_.fill(),_.fillStyle="#8a6f52",[40,170,300,640,770,890].forEach((me,Ue)=>_.fillRect(me,250+Ue%3*36,120,262)),_.fillStyle="#a8895f",_.fillRect(420,320,190,192),_.fillStyle="#f2c94c",_.beginPath(),_.arc(515,322,72,Math.PI,0),_.fill(),_.fillRect(510,218,10,42),_.font="900 44px system-ui,sans-serif",_.fillText("✝",515,215),_.fillStyle="#ffe9a8";for(let me=0;me<60;me++)_.fillRect(60+me*149%900,300+me*67%180,10,14);_.fillStyle="#fff",_.font="900 40px Georgia,serif",_.fillText("Be a light. Be saved.",512,478)}else _.fillStyle="#f2c94c",_.font="900 150px system-ui,sans-serif",_.fillText("✝",512,300),_.fillStyle="#fff",_.font="900 42px system-ui,sans-serif",_.fillText("Be a light. Be saved.",512,400)},S=function(_,L){let q=document.createElement("canvas");q.width=1024,q.height=512;let J=new wi(q);J.colorSpace=xi,J.anisotropy=n;let me=new Lt({map:J,toneMapped:!1});return a.push(me),{mesh:new ze(new on(_,L),me),paint:(It)=>{P(q.getContext("2d"),It),J.needsUpdate=!0,b=!0}}},e=j("stage"),t=new Zc({antialias:!0,alpha:!0,powerPreference:"low-power"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));let n=Math.min(8,t.capabilities.getMaxAnisotropy());t.outputColorSpace=xi,t.toneMapping=Ga,t.toneMappingExposure=1.15,e.append(t.domElement);let i=new to;i.fog=new Mr(662591,17,34);try{let _=document.createElement("canvas");_.width=256,_.height=128;let L=_.getContext("2d"),q=L.createLinearGradient(0,0,0,128);q.addColorStop(0,"#0b1e5c"),q.addColorStop(0.38,"#7c4a6e"),q.addColorStop(0.58,"#f2c94c"),q.addColorStop(0.78,"#1646b8"),q.addColorStop(1,"#050a1c"),L.fillStyle=q,L.fillRect(0,0,256,128),L.fillStyle="#ffffff",L.fillRect(30,18,46,10),L.fillRect(170,14,56,10),L.fillStyle="rgba(255,233,168,.9)",L.fillRect(96,44,64,7),L.fillRect(8,62,34,6),L.fillRect(214,58,34,6),L.fillStyle="rgba(125,211,252,.85)",L.fillRect(58,88,52,6),L.fillRect(150,96,60,6);let J=new wi(_);J.mapping=Es;let me=new Ir(t);i.environment=me.fromEquirectangular(J).texture}catch{}let s=new Qt(38,1,0.1,60),r=new oo(14412542,1.7);i.add(r);let a=[],o=new Cr(16777215,3.2);o.position.set(4,7,6),i.add(o);let l=new Ar(16761963,18,14);l.position.set(-3.4,1.2,2),i.add(l);let c=new Cr(8246268,1.5);c.position.set(-6,4,-5),i.add(c);let h=new Ar(11032055,7,16);h.position.set(5.5,-1,3.5),i.add(h);let d=(_,L=0.5,q=0.15,J=1)=>new ni({color:_,roughness:L,metalness:q,transparent:J<1,opacity:J,envMapIntensity:1.45}),u=d("#f2c94c",0.26,0.9);u.emissive=new rt(7032320),u.emissiveIntensity=0.4;let g=new Ot;i.add(g);let b=!0,v=(_,L=0,q=0,J=0)=>(_.position.set(L,q,J),g.add(_),_),p=(_,L,q,J)=>new ze(new ti(_,L,q),J),f=new Ot;f.visible=!1,i.add(f);{let _=d(ji(m.shell).hex,0.18,0.25,0.42),L=(It,In)=>Oo(512,640,(Nt)=>{let On=Nt.createLinearGradient(0,0,0,640);On.addColorStop(0,"#0b1e5c"),On.addColorStop(0.6,"#123a8a"),On.addColorStop(1,"#1d1040"),Nt.fillStyle=On,Nt.fillRect(0,0,512,640),Nt.fillStyle="#f2c94c",Nt.font="900 92px system-ui,sans-serif",Nt.textAlign="center",Nt.fillText("✝",256,130),Nt.fillStyle="#fff",Nt.font="900 44px Georgia,serif",Nt.fillText(It,256,205),Nt.font="800 30px system-ui,sans-serif",Nt.fillStyle="#bae6fd",In.forEach((ua,pa)=>Nt.fillText(ua,256,290+pa*62)),Nt.fillStyle="#ffe9a8",Nt.font="900 30px Georgia,serif",Nt.fillText("Be a light. Be saved.",256,580)}),q=(It,In,Nt)=>{let On=p(1.05,1.32,0.07,_);On.position.set(It,0,0),f.add(On);let ua=new ze(new on(0.94,1.2),new Lt({map:L(In,Nt),toneMapped:!1}));ua.position.set(It,0,0.045),f.add(ua);let pa=p(1.09,0.05,0.09,u);pa.position.set(It,0.685,0),f.add(pa);let kd=p(1.09,0.05,0.09,u);kd.position.set(It,-0.685,0),f.add(kd)};q(-0.56,"Pie Duo",["Home · Universe","Academy · Gallery","Store · Settings"]),q(0.56,"Pie OS",["Bible · Hebrew","Games · Movies","Achievements · Charity"]);let J=new ze(new qt(0.045,0.045,1.36,20),u);f.add(J);let me=p(2.3,0.09,0.42,d("#141c38",0.35,0.6,0.92));me.position.set(0,-0.78,0.1),f.add(me);let Ue=p(0.34,0.42,0.05,d("#e8f4ff",0.15,0.2,0.5));Ue.position.set(0.72,0.82,0),f.add(Ue);let Oe=new ze(new Tn(1.35,0.025,10,72),new Lt({color:15911244,transparent:!0,opacity:0.75}));Oe.rotation.x=Math.PI/2,Oe.position.y=-0.92,f.add(Oe)}Bo=()=>{let _=cd(m.arMode,m.arDistance,m.arScale);f.position.set(_.x,1.25+_.y,_.z),f.scale.setScalar(0.62*_.scale),b=!0},Bo(),t.xr.enabled=!0,Sd=async(_)=>{g.visible=!1,f.visible=!0,Bo?.(),_.addEventListener?.("end",()=>{g.visible=!0,f.visible=!1,b=!0,he("WebXR AR ended — Pie Duo home, progress kept. Full Pie OS on your screens.")}),await t.xr.setSession(_)};let T=S(17,9.5);v(T.mesh,0,1.5,-5.35),vd=T.paint,T.paint(m.wallNorth);let N=S(17,9.5);N.mesh.rotation.y=Math.PI,v(N.mesh,0,1.5,7.6),xd=N.paint,N.paint(m.wallEntry);let C=new ze(new on(13,9.5),d("#2b3350",0.9,0.02));C.rotation.y=Math.PI/2.6,v(C,-8.6,1.5,0.6);let D=new ze(new on(13,9.5),d("#1d1430",0.9,0.02));D.rotation.y=-Math.PI/2.6,v(D,8.6,1.5,0.6);let G=Oo(512,320,(_)=>{let L=_.createLinearGradient(0,0,0,320);L.addColorStop(0,"#1b2a6b"),L.addColorStop(0.6,"#7c3aed"),L.addColorStop(1,"#f59e0b"),_.fillStyle=L,_.fillRect(0,0,512,320);for(let q=0;q<26;q++){let J=26+q%4*10,me=90+q*53%150,Ue=q*20;_.fillStyle="#0b1226",_.fillRect(Ue,320-me,J,me),_.fillStyle="#fde68a";for(let Oe=0;Oe<8;Oe++)if((q+Oe)%3)_.fillRect(Ue+4+Oe%3*8,330-me+Math.floor(Oe/3)*18,4,6)}});v(p(5.6,4.4,0.14,d("#141a2a",0.4,0.6)),-4.7,2.9,-5.15);let w=new Lt({map:G,toneMapped:!1});a.push(w),v(new ze(new on(5.25,4.05),w),-4.7,2.9,-5.05),[-6,-4.7,-3.4].forEach((_)=>v(p(0.09,4.05,0.05,d("#141a2a",0.4,0.6)),_,2.9,-4.98));let M=document.createElement("canvas");M.width=1024,M.height=640;let R=(_)=>{let L=M.getContext("2d"),q=L.createLinearGradient(0,0,0,640);q.addColorStop(0,"#0b1e5c"),q.addColorStop(0.55,"#1646b8"),q.addColorStop(1,"#7c3aed"),L.fillStyle=q,L.fillRect(0,0,1024,640);for(let J=0;J<180;J++)L.fillStyle=`rgba(255,255,255,${0.3+J%5*0.14})`,L.beginPath(),L.arc(J*137%1024,J*89%430,J%9===0?3:1.7,0,Math.PI*2),L.fill();if(L.fillStyle="#7dd3fc",L.beginPath(),L.arc(512,300,150,0,Math.PI*2),L.fill(),L.fillStyle="#22c55e",L.beginPath(),L.ellipse(460,260,95,58,-0.5,0,Math.PI*2),L.fill(),L.beginPath(),L.ellipse(585,350,80,48,0.4,0,Math.PI*2),L.fill(),L.strokeStyle="#ffe9a8",L.lineWidth=7,L.beginPath(),L.ellipse(512,300,205,62,-0.22,0,Math.PI*2),L.stroke(),L.textAlign="center",L.fillStyle="#ffe9a8",L.font="900 92px system-ui,sans-serif",L.fillText("✝",512,150),L.fillStyle="#fff",L.font="900 74px system-ui,sans-serif",L.fillText("COHEN LABAN",512,540),L.font="800 38px system-ui,sans-serif",L.fillStyle="#ffe9a8",L.fillText("The Journey Continues · Giant Pie Cinema",512,595),_){L.fillStyle="rgba(4,16,44,.88)",L.fillRect(112,452,800,92),L.strokeStyle=_.color,L.lineWidth=6,L.strokeRect(112,452,800,92),L.fillStyle=_.color;let J=`${_.letter}  ${_.name} — inside Pie Duo`;md(L,J,760,900,54),L.fillText(J,512,514)}};R(sn(m.cartLoaded));let W=new wi(M);W.colorSpace=xi,W.anisotropy=n,Qr=(_)=>{R(_),W.needsUpdate=!0,b=!0};let H=new Ot;H.position.set(4.65,2.15,-4.15),H.rotation.y=-0.3,g.add(H);let V=p(5.9,3.95,0.16,d("#0b1226",0.35,0.5));H.add(V);let te=p(6.02,0.12,0.2,u);te.position.y=2.02,H.add(te);let Z=p(6.02,0.12,0.2,u);Z.position.y=-2.02,H.add(Z);let oe=new Lt({map:W,toneMapped:!1});a.push(oe);let X=new ze(new on(5.55,3.6),oe);X.position.z=0.1,H.add(X);let ge=d("#8a1f2d",0.85,0.05);[-3.18,3.18].forEach((_)=>{for(let q=0;q<4;q++){let J=new ze(new qt(0.13,0.16,4.3,10),ge);J.position.set(_+(q-1.5)*0.17,0,0.16),H.add(J)}let L=p(0.62,0.14,0.3,u);L.position.set(_,-0.7,0.2),H.add(L)});let Se=p(6.9,0.55,0.24,ge);Se.position.set(0,2.32,0.14),H.add(Se);let Ve=p(6.9,0.1,0.26,u);Ve.position.set(0,2.06,0.14),H.add(Ve),[-3.85,3.85].forEach((_)=>{let L=p(0.62,2.3,0.55,d("#111827",0.5,0.3));L.position.set(_,-0.7,0.1),H.add(L),[0.05,-0.65,-1.25].forEach((q,J)=>{let me=new ze(new qt(0.2-J*0.035,0.2-J*0.035,0.08,20),u);me.rotation.x=Math.PI/2,me.position.set(_,q,0.42),H.add(me)})});let st=d("#5b21b6",0.8,0.05);for(let _=0;_<2;_++)for(let L=0;L<4;L++){let q=new Ot;q.position.set(2.75+L*1.18,-2.75+_*0.28,0.9+_*1.55),q.rotation.y=-0.3,g.add(q);let J=p(0.92,1.15,0.22,st);J.position.y=0.55,q.add(J);let me=p(0.92,0.2,0.8,st);me.position.set(0,0.05,-0.32),q.add(me);let Ue=p(0.6,0.28,0.16,u);Ue.position.set(0,1.22,0.02),q.add(Ue),[-0.52,0.52].forEach((Oe)=>{let It=p(0.14,0.5,0.75,d("#2a1a4a",0.7,0.1));It.position.set(Oe,0.32,-0.25),q.add(It)})}let Rt=p(0.55,0.34,0.7,d("#111827",0.4,0.5));v(Rt,1.7,5.55,1.9);let ot=new ze(new qt(0.11,0.13,0.16,16),new Lt({color:16774084,toneMapped:!1}));ot.rotation.x=Math.PI/2,v(ot,1.85,5.5,1.5);let Q=new k(1.85,5.5,1.45),fe=new k(4.65,2.3,-4),ue=Q.distanceTo(fe),Pe=new ze(new qt(0.09,1.55,ue,20,1,!0),new Lt({color:16774084,transparent:!0,opacity:0.13,side:un,depthWrite:!1}));Pe.position.copy(Q).add(fe).multiplyScalar(0.5),Pe.quaternion.setFromUnitVectors(new k(0,1,0),Q.clone().sub(fe).normalize()),g.add(Pe);let qe=Oo(512,256,(_)=>{_.fillStyle="#e8e2d6",_.fillRect(0,0,512,256),_.strokeStyle="rgba(150,140,120,.55)",_.lineWidth=2;for(let L=0;L<14;L++)_.beginPath(),_.moveTo(L*67%512,0),_.bezierCurveTo(L*91%512,80,L*43%512,170,L*113%512,256),_.stroke()});v(new ze(new ti(8.2,0.32,6.6),new ni({map:qe,roughness:0.24,metalness:0.08})),-3.6,-2.35,0.8),v(p(8.2,0.07,0.07,u),-3.6,-2.2,4.05);let Ye=p(7.6,0.24,7.2,d("#241040",0.9,0.02));v(Ye,4.3,-3.05,0.6),v(p(7.6,0.06,0.06,u),4.3,-2.92,4.15);let Dt=new ze(new Is(4.6,40),d("#1d3a6e",0.9,0));Dt.rotation.x=-Math.PI/2,Dt.scale.set(1.35,0.55,1),v(Dt,-3.6,-3.15,2.6);let A=new ze(new Tn(4.2,0.05,6,64),new Lt({color:15911244,transparent:!0,opacity:0.8}));A.rotation.x=Math.PI/2,A.scale.set(1.35,0.55,1),v(A,-3.6,-3.12,2.6),v(p(2.4,2.6,0.35,d("#2a3350",0.8,0.05)),-3.6,-3.4,4.6),v(p(2.6,0.18,0.4,u),-3.6,-2.15,4.6);let _t=document.createElement("canvas");_t.width=384,_t.height=256;let Ke=(_)=>{let L=_t.getContext("2d"),q=L.createLinearGradient(0,0,384,256);if(q.addColorStop(0,"#1646b8"),q.addColorStop(1,"#7c3aed"),L.fillStyle=q,L.fillRect(0,0,384,256),L.fillStyle="#ffe9a8",L.font="900 64px system-ui,sans-serif",L.textAlign="center",L.fillText("✝",192,110),L.fillStyle="#fff",L.font="800 30px system-ui,sans-serif",L.fillText("Pie Duo",192,165),L.font="700 20px system-ui,sans-serif",L.fillText("Be a light. Be saved.",192,205),_){L.fillStyle="rgba(4,16,44,.9)",L.fillRect(22,196,340,46),L.strokeStyle=_.color,L.lineWidth=4,L.strokeRect(22,196,340,46),L.fillStyle=_.color;let J=`${_.letter} ${_.name}`;md(L,J,320,900,26),L.fillText(J,192,228)}};Ke(sn(m.cartLoaded));let Ge=new wi(_t);Ge.colorSpace=xi,ea=(_)=>{Ke(_),Ge.needsUpdate=!0,b=!0};let we=new Ot;we.position.set(-4.9,-0.4,-1.6),we.rotation.y=0.35,g.add(we),we.add(p(2.7,1.8,0.1,d("#111827",0.4,0.5)));let Mt=new Lt({map:Ge,toneMapped:!1});a.push(Mt);let Ne=new ze(new on(2.5,1.6),Mt);Ne.position.z=0.06,we.add(Ne);let Be=p(0.16,1.1,0.16,u);Be.position.y=-1.4,we.add(Be);let Ft=p(1.1,0.08,0.6,u);Ft.position.y=-1.95,we.add(Ft);let At=new Ot;At.position.set(-6.9,-2.2,-0.4),g.add(At);let Pt=new ze(new qt(0.42,0.5,0.12,20),u);At.add(Pt);let E=new ze(new qt(0.05,0.05,4.4,10),u);E.position.y=2.2,At.add(E);let y=new ze(new Vi(0.75,0.9,24,1,!0),new ni({color:16180148,roughness:0.6,side:un,emissive:16761963,emissiveIntensity:0.7}));y.position.y=4.6,At.add(y);let O=new ze(new qt(0.3,0.38,0.12,20),u);v(O,-3.6,-2.12,1.4);let K=new ze(new qt(0.045,0.045,1.7,10),u);K.rotation.z=0.22,v(K,-3.6,-1.25,1.4);let ie=new ze(new Vi(0.52,0.62,24,1,!0),new ni({color:16180148,roughness:0.6,side:un,emissive:16761963,emissiveIntensity:0.65}));v(ie,-3.4,-0.35,1.4);let Y=new ze(new qt(0.34,0.26,0.55,16),d("#8a5a33",0.8,0.02));v(Y,-0.6,-1.9,1.2),[[0,0.75,0],[-0.3,0.5,0.12],[0.3,0.55,-0.1]].forEach(([_,L,q])=>{let J=new ze(new Ei(0.42,12,10),d("#2e6b3e",0.85,0));J.scale.y=1.25,v(J,-0.6+_,-1.6+L,1.2+q)}),[[-1.9,"#1d4e89",-0.35],[-1.75,"#7c2d12",-0.2]].forEach(([_,L,q],J)=>{let me=p(1.15,0.15,0.85,d(L,0.55,0.1));me.rotation.y=q,v(me,_,-2.1+J*0.16,2.5);let Ue=p(1.17,0.05,0.2,u);Ue.rotation.y=q,v(Ue,_,-2.03+J*0.16,2.5)});let Ee=[];[-7.5,7.5].forEach((_)=>{let L=d("#38bdf8",0.08,0.1,0.3);Ee.push(L);let q=p(1.1,6.4,0.09,L);q.rotation.y=_<0?0.3:-0.3,v(q,_,1.2,-3.4)});let le=ji(m.shell);Ks=d(le.hex,0.08,0.18,le.opacity);let Ce=[],We=(_)=>Oo(128,176,(L)=>{L.clearRect(0,0,128,176),L.strokeStyle=_.color,L.lineWidth=7,L.strokeRect(6,6,116,164),L.fillStyle=_.color,L.globalAlpha=0.22,L.fillRect(6,6,116,164),L.globalAlpha=1,L.fillStyle="#f2c94c",L.font="900 68px system-ui,sans-serif",L.textAlign="center",L.fillText(_.letter,64,100),L.font="800 20px system-ui,sans-serif",L.fillText("✝ Pie",64,140);let q=_.name.replace(" Pie","");md(L,q,112,700,15),L.fillText(q,64,163)}),re=new Ot;g.add(re);let _e=p(6.5,0.12,0.55,u);_e.position.set(0,-3.98,4.6),re.add(_e);let Le=p(3.9,0.12,0.55,u);Le.position.set(0,-3.14,4.12),re.add(Le),Vn.forEach((_,L)=>{let q=Boolean(_.spaceSlug),J=q?Hs.indexOf(_):L,me=q?-1.4+J*0.56:-2.8+L*0.56,Ue=new Ot;Ue.position.set(me,q?-2.68:-3.52,q?4.12:4.6),Ue.rotation.y=0.04,re.add(Ue);let Oe=p(0.42,0.78,0.09,Ks);Oe.userData.cartId=_.id,Ue.add(Oe);let It=new ze(new on(0.42,0.72),new Lt({map:We(_),transparent:!0,toneMapped:!1}));It.position.z=0.055,It.userData.cartId=_.id,Ue.add(It);let In=p(0.48,0.9,0.34,new Lt({transparent:!0,opacity:0,depthWrite:!1}));In.userData.cartId=_.id,Ue.add(In),Ce.push(In,Oe,It)});let Re=new Ot;Re.position.set(0,-4.35,1.2),g.add(Re);let ve=new ze(new qt(3.4,3.7,0.28,56),d("#141a2a",0.3,0.75));Re.add(ve);let je=new ze(new Tn(3.45,0.07,10,72),new Lt({color:15911244,transparent:!0,opacity:0.9}));je.rotation.x=Math.PI/2,je.position.y=0.16,Re.add(je);let I=new ze(new Tn(2.7,0.05,8,64),new Lt({color:3718648,transparent:!0,opacity:0.55}));I.rotation.x=Math.PI/2,I.position.y=0.17,Re.add(I);let pe=new Ot;pe.position.set(0,-3.05,3.35),g.add(pe);let de=p(1.25,0.22,0.7,d("#141a2a",0.35,0.6));de.position.y=0.1,pe.add(de);let Te=p(1.3,0.07,0.74,u);Te.position.y=0.24,pe.add(Te);let se=new Lt({color:15911244,transparent:!0,opacity:0.35}),ee=new ze(new Tn(0.72,0.045,8,48),se);ee.rotation.x=Math.PI/2,ee.position.y=0.3,pe.add(ee);let xe=new Ot;pe.add(xe);let Ze=p(0.72,1.18,0.13,Ks);xe.add(Ze);let dt=null,ht=-0.75,Gt=-0.75,gn=(_)=>{if(dt)dt.map?.dispose(),dt.dispose(),dt=null;if(xe.children.filter((L)=>L!==Ze).forEach((L)=>xe.remove(L)),ht=_?0.92:-0.75,se.color.set(_?.color??"#f2c94c"),se.opacity=_?0.9:0.35,l.color.set(_?.color??"#ffc46b"),_){dt=new Lt({map:We(_),transparent:!0,toneMapped:!1});let L=new ze(new on(0.66,1.1),dt);L.position.z=0.075,xe.add(L);let q=new ze(new Tn(0.62,0.03,8,48),new Lt({color:new rt(_.color),transparent:!0,opacity:0.85}));q.position.z=0.02,xe.add(q)}b=!0};jr=gn,xe.position.y=Gt,gn(sn(m.cartLoaded)),Gt=ht,xe.position.y=Gt;let yn=new Ot;yn.visible=m.zenCalm,g.add(yn);let _n=(_,L=0,q=0,J=0)=>(_.position.set(L,q,J),yn.add(_),_),oa=p(4.9,0.22,2,d("#e8e0c8",0.95,0));_n(oa,0,-3.18,4.55);let la=p(4.9,0.07,0.07,u);_n(la,0,-3.08,5.52);let Ni=new Lt({color:15911244,transparent:!0,opacity:0.55}),ca=d("#b8a888",0.9,0);[1.55,1.12,0.72].forEach((_,L)=>{let q=new ze(new Tn(_,0.032,6,64),L===0?Ni:ca);q.rotation.x=Math.PI/2,q.scale.set(1.25,0.55,1),_n(q,-0.95,-3.05+L*0.012,4.55)});let ci=new ze(new Is(0.78,36),new ni({color:2785192,roughness:0.15,metalness:0.25,transparent:!0,opacity:0.9}));ci.rotation.x=-Math.PI/2,ci.scale.set(1.25,0.62,1),_n(ci,1.35,-3.04,4.55);let os=new ze(new Tn(0.78,0.055,6,48),d("#8a94a6",0.9,0));os.rotation.x=Math.PI/2,os.scale.set(1.25,0.62,1),_n(os,1.35,-3.03,4.55);let da=d("#8a94a6",0.85,0.02);[[-0.95,4.5,0.3],[0.25,4.95,0.24],[1.95,4.15,0.28],[-2,4.9,0.22]].forEach(([_,L,q])=>{let J=new ze(new Ei(q,16,10),da);J.scale.y=0.55,_n(J,_,-3.06+q*0.4,L)});let Ko=d("#3f9d72",0.7,0.02),jo=d("#57b47e",0.85,0),Qo=new qt(0.075,0.095,1,8),el=new Ei(0.4,10,8);[-1.9,1.9].forEach((_)=>{for(let L=0;L<4;L++){let q=_+(L-1.5)*0.26,J=7.4+L%3*0.7,me=0.7+L%2*0.8,Ue=new ze(Qo,Ko);Ue.scale.y=J,_n(Ue,q,-3.2+J/2,me);let Oe=new ze(el,jo);Oe.scale.set(1.6,0.3,0.55),Oe.rotation.z=_<0?0.45:-0.45,_n(Oe,q+(_<0?-0.3:0.3),-3.2+J-0.35,me)}});let ha=[];[-2.15,2.15].forEach((_)=>{let L=new Ot;L.position.set(_,-3.07,4.45),L.scale.setScalar(0.82),yn.add(L);let q=d("#7c8698",0.9,0.02),J=p(0.72,0.22,0.72,q);J.position.y=0.11,L.add(J);let me=p(0.3,1.05,0.3,q);me.position.y=0.74,L.add(me);let Ue=new ni({color:16774084,emissive:16761963,emissiveIntensity:1.1,roughness:0.4});ha.push(Ue);let Oe=p(0.62,0.55,0.62,Ue);Oe.position.y=1.55,L.add(Oe);let It=p(0.7,0.1,0.7,q);It.position.y=1.28,L.add(It);let In=new ze(new Vi(0.72,0.5,4),q);In.rotation.y=Math.PI/4,In.position.y=2.08,L.add(In);let Nt=p(0.09,0.42,0.09,u);Nt.position.y=2.52,L.add(Nt);let On=p(0.3,0.09,0.09,u);On.position.y=2.58,L.add(On)});let tl=new Lt({color:15269874,transparent:!0,opacity:0.1,depthWrite:!1});[[-1.4,4.8],[1.4,4.8]].forEach(([_,L])=>{let q=new ze(new Ei(1.15,14,8),tl);q.scale.set(1.5,0.2,0.55),_n(q,_,-2.78,L)});let x=new an,U=new Float32Array(1080);for(let _=0;_<360;_++)U[_*3]=_*137%170/10-8.5,U[_*3+1]=_*89%110/10-2.5,U[_*3+2]=-4.6-_%4*0.3;x.setAttribute("position",new hn(U,3));let B=new no(x,new Er({color:13625855,size:0.045,transparent:!0,opacity:0.9}));g.add(B);let z=(_)=>{yn.visible=_,re.visible=!_,a.forEach((L)=>L.color.setScalar(_?0.48:1)),Pe.visible=!_,B.visible=!_,r.intensity=_?1.05:1.7,o.intensity=_?1.7:3.2,b=!0};bd=z,z(m.zenCalm),Rd=()=>{b=!0},Yp=(_)=>{B.visible=_&&!m.zenCalm,b=!0},B.visible=m.starfield&&!m.zenCalm;let F=0,ae=0,ce=0,Me=!1,be=-1,Fe=0,He=0,De=0,it=0,ut=0,wt=0;ta=(_,L,q)=>{if(q!==0){ce=q,b=!0;return}F=Ao(F+_*(m.gestureMode==="pro"?0.008:0.006),-0.65,0.65),ae=Ao(ae+L*0.003,-0.16,0.2),b=!0},e.addEventListener("pointerdown",(_)=>{if(Me)return;Me=!0,be=_.pointerId,Fe=De=_.clientX,He=it=_.clientY,ut=performance.now(),wt=0;try{e.setPointerCapture(_.pointerId)}catch{}}),e.addEventListener("pointermove",(_)=>{if(!Me||_.pointerId!==be||rs)return;let L=performance.now(),q=Math.max(1,L-ut);if(wt=(_.clientX-Fe)/q,ut=L,m.gestures.roomFlick){if(ta?.(_.clientX-Fe,_.clientY-He,0),Math.abs(_.clientX-De)>18)mt("\uD83E\uDDED Looking around the space")}Fe=_.clientX,He=_.clientY}),e.addEventListener("pointerup",(_)=>{if(_.pointerId!==be)return;if(Me=!1,be=-1,Math.hypot(_.clientX-De,_.clientY-it)<=14){if(!m.gestures.tapCart3d||m.zenCalm||!re.visible)return;let J=new at(_.clientX/window.innerWidth*2-1,-(_.clientY/window.innerHeight)*2+1),me=new lo;me.setFromCamera(J,s);let Oe=me.intersectObjects(Ce,!1)[0]?.object.userData.cartId;if(Oe)si(Oe);return}let q=performance.now()-ut>80?0:Qc(wt*16,16,m.gestures.roomFlick);if(q!==0)ce=q,b=!0}),e.addEventListener("pointercancel",()=>{Me=!1,be=-1,ce=0}),t.domElement.addEventListener("webglcontextlost",(_)=>{_.preventDefault(),he("3D room paused to protect memory — Pie OS on the screens still works.")}),t.domElement.addEventListener("webglcontextrestored",()=>{b=!0,he("3D room back — office one side, giant cinema the other.")});let St=1,yt=()=>{t.setSize(window.innerWidth,window.innerHeight),s.aspect=window.innerWidth/window.innerHeight,s.fov=s.aspect<0.8?57:s.aspect<1.1?47:38,St=s.aspect<0.8?1.32:s.aspect<1.1?1.14:1,s.updateProjectionMatrix(),b=!0};yt(),window.addEventListener("resize",yt);let ke=window.matchMedia("(prefers-reduced-motion: reduce)"),pt=ke.matches;ke.addEventListener?.("change",(_)=>{pt=_.matches,b=!0});let lt=performance.now(),Wt=0,vn=11.5,Xt=(_)=>{if(!t.xr.isPresenting)requestAnimationFrame(Xt);let L=Math.min(0.05,(_-lt)/1000);if(lt=_,document.hidden)return;if(!Me&&ce!==0){if(F=Ao(F+ce*L*60,-0.65,0.65),ce*=pt?0:0.82,Math.abs(ce)<0.0004)ce=0;b=!0}if(Math.abs(Yr-Ri)>0.001)Ri+=(Yr-Ri)*Math.min(1,L*(pt?12:2.6)),b=!0;else if(Ri!==Yr)Ri=Yr,b=!0;let q=(fn==="desk"||fn==="walls"||fn==="zen"?13.5:fn==="screen"?9.5:fn==="office"||fn==="cinema"?12.2:11.5)*St;if(Math.abs(q-vn)>0.01)vn+=(q-vn)*Math.min(1,L*(pt?12:2.6)),b=!0;else vn=q;let J=nt.dataset.layout==="fill"&&oi>=0.99&&(fn==="home"||fn==="screen");if(m.zenCalm&&!J){let Ue=ju(_,pt);if(Ni.opacity=0.32+Ue*0.42,ha.forEach((Oe)=>{Oe.emissiveIntensity=0.75+Ue*0.85}),l.intensity=13+Ue*8,!pt&&_-Wt>66)Wt=_,b=!0}else if(l.intensity!==18)l.intensity=18,b=!0;if(Math.abs(ht-Gt)>0.005)Gt+=(ht-Gt)*Math.min(1,L*(pt?14:5)),xe.position.y=Gt,b=!0;if(m.cartLoaded&&!pt&&!m.zenCalm&&!J){if(xe.rotation.y=Math.sin(_/900)*0.16,se.opacity=0.72+Math.sin(_/500)*0.2,_-Wt>66)Wt=_,b=!0}if(t.xr.isPresenting){if(!pt)f.rotation.y=Math.sin(_/2400)*0.08;t.render(i,s);return}let me=F+Ri;if(s.position.set(Math.sin(me)*vn,0.6+ae*8,Math.cos(me)*vn),s.lookAt(0,0.4,0),!b&&ce===0)return;b=!1,t.render(i,s)};requestAnimationFrame(Xt),t.setAnimationLoop((_)=>{if(t.xr.isPresenting)Xt(_)});let di="";window.setInterval(()=>{let _=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();if(_===di)return;di=_,Ee.forEach((L)=>L.color.set(_||"#38bdf8")),b=!0},600)}catch{Jp=!0,he("3D room could not start on this device — Pie OS on the screens still works.")}Nd(m.glass);Jo(m.shell);nr();aa(m.screenSize,!1);Fd(m.idleStyle,!1);df("front");ra("north",m.wallNorth,!1);ra("entry",m.wallEntry,!1);li(m.zenCalm,!1);Bt(m.deviceYaw,m.devicePitch,!1);qo();ia();ai();Pi();Xe("home");if(m.cartLoaded)si(m.cartLoaded,!1);if(m.zenCalm)Yt("zen");Jt(m.hingeDeg,!1);he(Gs(m.hingeDeg)==="closed"?"Pie Duo closed — translucent shell, Pie OS rests inside. Open any time.":m.zenCalm?"\uD83C\uDF3F Zen Calm — quiet garden around Pie Duo. Be a light. Be saved.":"Pie Duo v1.2 \uD83E\uDDE9 Muse Space cartridges — clear cartridges for your Meta Muse Spaces inside the Pie Duo. Search spaces, preview here, open the real Space in Muse. Be a light. Be saved."+(Jp?" 3D room paused on this device — Pie OS on the screens still works.":""));
