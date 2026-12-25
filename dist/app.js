var Mh="180";var Eh=0,el=1,wh=2;var tl=1,Th=2,In=3,hs=0,un=1,rn=2,li=0,Qs=1,nl=2,il=3,sl=4,Ah=5,ds=100,Ch=101,Rh=102,Ph=103,Ih=104,Lh=200,Dh=201,Nh=202,Uh=203,Fh=204,kh=205,Oh=206,Bh=207,zh=208,Hh=209,Gh=210,Wh=211,Vh=212,Xh=213,qh=214,va=0,xa=1,ba=2,js=3,Sa=4,Ma=5,Ea=6,wa=7,$h=0,Yh=1,Zh=2,qn=0,Jh=1,Kh=2,Qh=3,Ta=4,jh=5,ed=6,td=7;var us=301,Ci=302,fs=303,Aa=304,er=306,nd=1000,id=1001,sd=1002,ps=1003,rd=1004;var tr=1005;var Ri=1006,Ca=1007;var ms=1008;var ci=1009,ad=1010,od=1011,nr=1012,rl=1013,gs=1014,hi=1015,ir=1016,al=1017,ol=1018,ys=1020,ld=35902,cd=35899,hd=1021,dd=1022,Ln=1023,Ra=1026,sr=1027,ud=1028,ll=1029,fd=1030,cl=1031;var hl=1033,Pa=33776,Ia=33777,La=33778,Da=33779,dl=35840,ul=35841,fl=35842,pl=35843,ml=36196,gl=37492,yl=37496,_l=37808,vl=37809,xl=37810,bl=37811,Sl=37812,Ml=37813,El=37814,wl=37815,Tl=37816,Al=37817,Cl=37818,Rl=37819,Pl=37820,Il=37821,Ll=36492,Dl=36494,Nl=36495,Ul=36283,Fl=36284,kl=36285,Ol=36286;var pd=3201;var md=0,gd=1,Pi="",di="srgb",rr="srgb-linear",Bl="linear",St="srgb";var yd=512,_d=513,vd=514,zl=515,xd=516,bd=517,Sd=518,Md=519;var Hl="300 es",Gl=2000;class ui{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ao=Math.PI/180,_a=180/Math.PI;function ar(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[e&255]+Xt[e>>8&255]+Xt[e>>16&255]+Xt[e>>24&255]+"-"+Xt[t&255]+Xt[t>>8&255]+"-"+Xt[t>>16&15|64]+Xt[t>>24&255]+"-"+Xt[n&63|128]+Xt[n>>8&255]+"-"+Xt[n>>16&255]+Xt[n>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function ot(e,t,n){return Math.max(t,Math.min(n,e))}function _f(e,t){return(e%t+t)%t}function Co(e,t,n){return(1-n)*e+n*t}function Xs(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function nn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}class nt{constructor(e=0,t=0){nt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],d=n[i+3],h=s[r+0],f=s[r+1],m=s[r+2],b=s[r+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=m,e[t+3]=b;return}if(d!==b||o!==h||l!==f||c!==m){let y=1-a,u=o*h+l*f+c*m+d*b,p=u>=0?1:-1,P=1-u*u;if(P>Number.EPSILON){let T=Math.sqrt(P),U=Math.atan2(T,u*p);y=Math.sin(y*U)/T,a=Math.sin(a*U)/T}let S=a*p;if(o=o*y+h*S,l=l*y+f*S,c=c*y+m*S,d=d*y+b*S,y===1-a){let T=1/Math.sqrt(o*o+l*l+c*c+d*d);o*=T,l*=T,c*=T,d*=T}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],d=s[r],h=s[r+1],f=s[r+2],m=s[r+3];return e[t]=a*m+c*d+o*f-l*h,e[t+1]=o*m+c*h+l*d-a*f,e[t+2]=l*m+c*f+a*h-o*d,e[t+3]=c*m-a*d-o*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),d=a(s/2),h=o(n/2),f=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=h*c*d+l*f*m,this._y=l*f*d-h*c*m,this._z=l*c*m+h*f*d,this._w=l*c*d-h*f*m;break;case"YXZ":this._x=h*c*d+l*f*m,this._y=l*f*d-h*c*m,this._z=l*c*m-h*f*d,this._w=l*c*d+h*f*m;break;case"ZXY":this._x=h*c*d-l*f*m,this._y=l*f*d+h*c*m,this._z=l*c*m+h*f*d,this._w=l*c*d-h*f*m;break;case"ZYX":this._x=h*c*d-l*f*m,this._y=l*f*d+h*c*m,this._z=l*c*m-h*f*d,this._w=l*c*d+h*f*m;break;case"YZX":this._x=h*c*d+l*f*m,this._y=l*f*d+h*c*m,this._z=l*c*m-h*f*d,this._w=l*c*d-h*f*m;break;case"XZY":this._x=h*c*d-l*f*m,this._y=l*f*d-h*c*m,this._z=l*c*m+h*f*d,this._w=l*c*d+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10],h=n+a+d;if(h>0){let f=0.5/Math.sqrt(h+1);this._w=0.25/f,this._x=(c-o)*f,this._y=(s-l)*f,this._z=(r-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(c-o)/f,this._x=0.25*f,this._y=(i+r)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(i+r)/f,this._y=0.25*f,this._z=(o+c)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(r-i)/f,this._x=(s+l)/f,this._y=(o+c)/f,this._z=0.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,a),d=Math.sin((1-t)*c)/l,h=Math.sin(t*c)/l;return this._w=r*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),d=2*(s*n-r*t);return this.x=t+o*l+r*d-a*c,this.y=n+o*c+a*l-s*d,this.z=i+o*d+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ro=new k,jc=new fi;class Ye{constructor(e,t,n,i,s,r,a,o,l){if(Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],d=n[7],h=n[2],f=n[5],m=n[8],b=i[0],y=i[3],u=i[6],p=i[1],P=i[4],S=i[7],T=i[2],U=i[5],C=i[8];return s[0]=r*b+a*p+o*T,s[3]=r*y+a*P+o*U,s[6]=r*u+a*S+o*C,s[1]=l*b+c*p+d*T,s[4]=l*y+c*P+d*U,s[7]=l*u+c*S+d*C,s[2]=h*b+f*p+m*T,s[5]=h*y+f*P+m*U,s[8]=h*u+f*S+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=c*r-a*l,h=a*o-c*s,f=l*s-r*o,m=t*d+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=d*b,e[1]=(i*l-c*n)*b,e[2]=(a*n-i*r)*b,e[3]=h*b,e[4]=(c*t-i*o)*b,e[5]=(i*s-a*t)*b,e[6]=f*b,e[7]=(n*o-l*t)*b,e[8]=(r*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Po.makeScale(e,t)),this}rotate(e){return this.premultiply(Po.makeRotation(-e)),this}translate(e,t){return this.premultiply(Po.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Po=new Ye;function Wl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ks(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Ed(){let e=Ks("canvas");return e.style.display="block",e}var eh={};function cs(e){if(e in eh)return;eh[e]=!0,console.warn(e)}function wd(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var th=new Ye().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),nh=new Ye().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function vf(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return cs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return cs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:th,fromXYZ:nh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:th,fromXYZ:nh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ct=vf();function Xn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function ls(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ji;class Vl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ji===void 0)Ji=Ks("canvas");Ji.width=e.width,Ji.height=e.height;let i=Ji.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Xn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Xn(t[n]/255)*255);else t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var xf=0;class or{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Io(i[r].image));else s.push(Io(i[r]))}else s=Io(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Io(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Vl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var bf=0,Lo=new k;class Yt extends ui{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Yt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=ar(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Lo).x}get height(){return this.source.getSize(Lo).y}get depth(){return this.source.getSize(Lo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=300;Yt.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,i=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],d=o[8],h=o[1],f=o[5],m=o[9],b=o[2],y=o[6],u=o[10];if(Math.abs(c-h)<0.01&&Math.abs(d-b)<0.01&&Math.abs(m-y)<0.01){if(Math.abs(c+h)<0.1&&Math.abs(d+b)<0.1&&Math.abs(m+y)<0.1&&Math.abs(l+f+u-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,S=(f+1)/2,T=(u+1)/2,U=(c+h)/4,C=(d+b)/4,L=(m+y)/4;if(P>S&&P>T)if(P<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(P),i=U/n,s=C/n;else if(S>T)if(S<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(S),n=U/i,s=L/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=C/s,i=L/s;return this.set(n,i,s,t),this}let p=Math.sqrt((y-m)*(y-m)+(d-b)*(d-b)+(h-c)*(h-c));if(Math.abs(p)<0.001)p=1;return this.x=(y-m)/p,this.y=(d-b)/p,this.z=(h-c)/p,this.w=Math.acos((l+f+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xl extends ui{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Yt(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new or(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends Xl{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Na extends Yt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ql extends Yt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ii{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,En);else En.fromBufferAttribute(s,r);En.applyMatrix4(e.matrixWorld),this.expandByPoint(En)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Qr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Qr.copy(n.boundingBox)}Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),jr.subVectors(this.max,qs),Ki.subVectors(e.a,qs),Qi.subVectors(e.b,qs),ji.subVectors(e.c,qs),ni.subVectors(Qi,Ki),ii.subVectors(ji,Qi),Ei.subVectors(Ki,ji);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Ei.z,Ei.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Ei.z,0,-Ei.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Ei.y,Ei.x,0];if(!Do(t,Ki,Qi,ji,jr))return!1;if(t=[1,0,0,0,1,0,0,0,1],!Do(t,Ki,Qi,ji,jr))return!1;return ea.crossVectors(ni,ii),t=[ea.x,ea.y,ea.z],Do(t,Ki,Qi,ji,jr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(En).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Bn=[new k,new k,new k,new k,new k,new k,new k,new k],En=new k,Qr=new Ii,Ki=new k,Qi=new k,ji=new k,ni=new k,ii=new k,Ei=new k,qs=new k,jr=new k,ea=new k,wi=new k;function Do(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){wi.fromArray(e,r);let o=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=t.dot(wi),c=n.dot(wi),d=i.dot(wi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Sf=new Ii,$s=new k,No=new k;class _s{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Sf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector($s,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else No.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(No)),this.expandByPoint($s.copy(e.center).sub(No));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var zn=new k,Uo=new k,ta=new k,si=new k,Fo=new k,na=new k,ko=new k;class lr{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Uo.copy(e).add(t).multiplyScalar(0.5),ta.copy(t).sub(e).normalize(),si.copy(this.origin).sub(Uo);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(ta),a=si.dot(this.direction),o=-si.dot(ta),l=si.lengthSq(),c=Math.abs(1-r*r),d,h,f,m;if(c>0)if(d=r*o-a,h=r*a-o,m=s*c,d>=0)if(h>=-m)if(h<=m){let b=1/c;d*=b,h*=b,f=d*(d+r*h+2*a)+h*(r*d+h+2*o)+l}else h=s,d=Math.max(0,-(r*h+a)),f=-d*d+h*(h+2*o)+l;else h=-s,d=Math.max(0,-(r*h+a)),f=-d*d+h*(h+2*o)+l;else if(h<=-m)d=Math.max(0,-(-r*s+a)),h=d>0?-s:Math.min(Math.max(-s,-o),s),f=-d*d+h*(h+2*o)+l;else if(h<=m)d=0,h=Math.min(Math.max(-s,-o),s),f=h*(h+2*o)+l;else d=Math.max(0,-(r*s+a)),h=d>0?s:Math.min(Math.max(-s,-o),s),f=-d*d+h*(h+2*o)+l;else h=r>0?-s:s,d=Math.max(0,-(r*h+a)),f=-d*d+h*(h+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,d);if(i)i.copy(Uo).addScaledVector(ta,h);return f}intersectSphere(e,t){zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),i=zn.dot(zn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;if(l>=0)n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l;else n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l;if(c>=0)s=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c;else s=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(d>=0)a=(e.min.z-h.z)*d,o=(e.max.z-h.z)*d;else a=(e.max.z-h.z)*d,o=(e.min.z-h.z)*d;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,i,s){Fo.subVectors(t,e),na.subVectors(n,e),ko.crossVectors(Fo,na);let r=this.direction.dot(ko),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;si.subVectors(this.origin,e);let o=a*this.direction.dot(na.crossVectors(si,na));if(o<0)return null;let l=a*this.direction.dot(Fo.cross(si));if(l<0)return null;if(o+l>r)return null;let c=-a*si.dot(ko);if(c<0)return null;return this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wt{constructor(e,t,n,i,s,r,a,o,l,c,d,h,f,m,b,y){if(wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,d,h,f,m,b,y)}set(e,t,n,i,s,r,a,o,l,c,d,h,f,m,b,y){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=i,u[1]=s,u[5]=r,u[9]=a,u[13]=o,u[2]=l,u[6]=c,u[10]=d,u[14]=h,u[3]=f,u[7]=m,u[11]=b,u[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/es.setFromMatrixColumn(e,0).length(),s=1/es.setFromMatrixColumn(e,1).length(),r=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=r*c,f=r*d,m=a*c,b=a*d;t[0]=o*c,t[4]=-o*d,t[8]=l,t[1]=f+m*l,t[5]=h-b*l,t[9]=-a*o,t[2]=b-h*l,t[6]=m+f*l,t[10]=r*o}else if(e.order==="YXZ"){let h=o*c,f=o*d,m=l*c,b=l*d;t[0]=h+b*a,t[4]=m*a-f,t[8]=r*l,t[1]=r*d,t[5]=r*c,t[9]=-a,t[2]=f*a-m,t[6]=b+h*a,t[10]=r*o}else if(e.order==="ZXY"){let h=o*c,f=o*d,m=l*c,b=l*d;t[0]=h-b*a,t[4]=-r*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=r*c,t[9]=b-h*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let h=r*c,f=r*d,m=a*c,b=a*d;t[0]=o*c,t[4]=m*l-f,t[8]=h*l+b,t[1]=o*d,t[5]=b*l+h,t[9]=f*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let h=r*o,f=r*l,m=a*o,b=a*l;t[0]=o*c,t[4]=b-h*d,t[8]=m*d+f,t[1]=d,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=f*d+m,t[10]=h-b*d}else if(e.order==="XZY"){let h=r*o,f=r*l,m=a*o,b=a*l;t[0]=o*c,t[4]=-d,t[8]=l*c,t[1]=h*d+b,t[5]=r*c,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*c,t[10]=b*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mf,e,Ef)}lookAt(e,t,n){let i=this.elements;if(hn.subVectors(e,t),hn.lengthSq()===0)hn.z=1;if(hn.normalize(),ri.crossVectors(n,hn),ri.lengthSq()===0){if(Math.abs(n.z)===1)hn.x+=0.0001;else hn.z+=0.0001;hn.normalize(),ri.crossVectors(n,hn)}return ri.normalize(),ia.crossVectors(hn,ri),i[0]=ri.x,i[4]=ia.x,i[8]=hn.x,i[1]=ri.y,i[5]=ia.y,i[9]=hn.y,i[2]=ri.z,i[6]=ia.z,i[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],d=n[5],h=n[9],f=n[13],m=n[2],b=n[6],y=n[10],u=n[14],p=n[3],P=n[7],S=n[11],T=n[15],U=i[0],C=i[4],L=i[8],G=i[12],E=i[1],M=i[5],R=i[9],H=i[13],Y=i[2],W=i[6],te=i[10],Z=i[14],re=i[3],X=i[7],fe=i[11],_e=i[15];return s[0]=r*U+a*E+o*Y+l*re,s[4]=r*C+a*M+o*W+l*X,s[8]=r*L+a*R+o*te+l*fe,s[12]=r*G+a*H+o*Z+l*_e,s[1]=c*U+d*E+h*Y+f*re,s[5]=c*C+d*M+h*W+f*X,s[9]=c*L+d*R+h*te+f*fe,s[13]=c*G+d*H+h*Z+f*_e,s[2]=m*U+b*E+y*Y+u*re,s[6]=m*C+b*M+y*W+u*X,s[10]=m*L+b*R+y*te+u*fe,s[14]=m*G+b*H+y*Z+u*_e,s[3]=p*U+P*E+S*Y+T*re,s[7]=p*C+P*M+S*W+T*X,s[11]=p*L+P*R+S*te+T*fe,s[15]=p*G+P*H+S*Z+T*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],d=e[6],h=e[10],f=e[14],m=e[3],b=e[7],y=e[11],u=e[15];return m*(+s*o*d-i*l*d-s*a*h+n*l*h+i*a*f-n*o*f)+b*(+t*o*f-t*l*h+s*r*h-i*r*f+i*l*c-s*o*c)+y*(+t*l*d-t*a*f-s*r*d+n*r*f+s*a*c-n*l*c)+u*(-i*a*c-t*o*d+t*a*h+i*r*d-n*r*h+n*o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=e[9],h=e[10],f=e[11],m=e[12],b=e[13],y=e[14],u=e[15],p=d*y*l-b*h*l+b*o*f-a*y*f-d*o*u+a*h*u,P=m*h*l-c*y*l-m*o*f+r*y*f+c*o*u-r*h*u,S=c*b*l-m*d*l+m*a*f-r*b*f-c*a*u+r*d*u,T=m*d*o-c*b*o-m*a*h+r*b*h+c*a*y-r*d*y,U=t*p+n*P+i*S+s*T;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/U;return e[0]=p*C,e[1]=(b*h*s-d*y*s-b*i*f+n*y*f+d*i*u-n*h*u)*C,e[2]=(a*y*s-b*o*s+b*i*l-n*y*l-a*i*u+n*o*u)*C,e[3]=(d*o*s-a*h*s-d*i*l+n*h*l+a*i*f-n*o*f)*C,e[4]=P*C,e[5]=(c*y*s-m*h*s+m*i*f-t*y*f-c*i*u+t*h*u)*C,e[6]=(m*o*s-r*y*s-m*i*l+t*y*l+r*i*u-t*o*u)*C,e[7]=(r*h*s-c*o*s+c*i*l-t*h*l-r*i*f+t*o*f)*C,e[8]=S*C,e[9]=(m*d*s-c*b*s-m*n*f+t*b*f+c*n*u-t*d*u)*C,e[10]=(r*b*s-m*a*s+m*n*l-t*b*l-r*n*u+t*a*u)*C,e[11]=(c*a*s-r*d*s-c*n*l+t*d*l+r*n*f-t*a*f)*C,e[12]=T*C,e[13]=(c*b*i-m*d*i+m*n*h-t*b*h-c*n*y+t*d*y)*C,e[14]=(m*a*i-r*b*i-m*n*o+t*b*o+r*n*y-t*a*y)*C,e[15]=(r*d*i-c*a*i+c*n*o-t*d*o-r*n*h+t*a*h)*C,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,d=a+a,h=s*l,f=s*c,m=s*d,b=r*c,y=r*d,u=a*d,p=o*l,P=o*c,S=o*d,{x:T,y:U,z:C}=n;return i[0]=(1-(b+u))*T,i[1]=(f+S)*T,i[2]=(m-P)*T,i[3]=0,i[4]=(f-S)*U,i[5]=(1-(h+u))*U,i[6]=(y+p)*U,i[7]=0,i[8]=(m+P)*C,i[9]=(y-p)*C,i[10]=(1-(h+b))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=es.set(i[0],i[1],i[2]).length(),r=es.set(i[4],i[5],i[6]).length(),a=es.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],wn.copy(this);let l=1/s,c=1/r,d=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=c,wn.elements[5]*=c,wn.elements[6]*=c,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,t.setFromRotationMatrix(wn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),d=2*s/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),m,b;if(o)m=s/(r-s),b=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),b=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),b=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),m,b;if(o)m=1/(r-s),b=r/(r-s);else if(a===2000)m=-2/(r-s),b=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),b=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var es=new k,wn=new wt,Mf=new k(0,0,0),Ef=new k(1,1,1),ri=new k,ia=new k,hn=new k,ih=new wt,sh=new fi;class An{constructor(e=0,t=0,n=0,i=An.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":if(this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ot(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,f),this._z=Math.atan2(o,l);else this._y=Math.atan2(-d,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ot(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(h,f),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ot(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,s);else this._x=0,this._y=Math.atan2(a,f);break;case"XZY":if(this._z=Math.asin(-ot(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(h,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,f),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sh.setFromEuler(this),this.setFromQuaternion(sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class cr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var wf=0,rh=new k,ts=new fi,Hn=new wt,sa=new k,Ys=new k,Tf=new k,Af=new fi,ah=new k(1,0,0),oh=new k(0,1,0),lh=new k(0,0,1),ch={type:"added"},Cf={type:"removed"},ns={type:"childadded",child:null},Oo={type:"childremoved",child:null};class Ht extends ui{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();let e=new k,t=new An,n=new fi,i=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ye}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(ah,e)}rotateY(e){return this.rotateOnAxis(oh,e)}rotateZ(e){return this.rotateOnAxis(lh,e)}translateOnAxis(e,t){return rh.copy(e).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ah,e)}translateY(e){return this.translateOnAxis(oh,e)}translateZ(e){return this.translateOnAxis(lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)sa.copy(e);else sa.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Hn.lookAt(Ys,sa,this.up);else Hn.lookAt(sa,Ys,this.up);if(this.quaternion.setFromRotationMatrix(Hn),i)Hn.extractRotation(i.matrixWorld),ts.setFromRotationMatrix(Hn),this.quaternion.premultiply(ts.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ch),ns.child=e,this.dispatchEvent(ns),ns.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cf),Oo.child=e,this.dispatchEvent(Oo),Oo.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ch),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,Tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let d=o[l];s(e.shapes,d)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),d=r(e.shapes),h=r(e.skeletons),f=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(d.length>0)n.shapes=d;if(h.length>0)n.skeletons=h;if(f.length>0)n.animations=f;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}Ht.DEFAULT_UP=new k(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new k,Gn=new k,Bo=new k,Wn=new k,is=new k,ss=new k,hh=new k,zo=new k,Ho=new k,Go=new k,Wo=new pt,Vo=new pt,Xo=new pt;class _n{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Tn.subVectors(e,t),i.cross(Tn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Tn.subVectors(i,t),Gn.subVectors(n,t),Bo.subVectors(e,t);let r=Tn.dot(Tn),a=Tn.dot(Gn),o=Tn.dot(Bo),l=Gn.dot(Gn),c=Gn.dot(Bo),d=r*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(l*o-a*c)*h,m=(r*c-a*o)*h;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Wn)===null)return!1;return Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Wn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Wn.x),o.addScaledVector(r,Wn.y),o.addScaledVector(a,Wn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Wo.setScalar(0),Vo.setScalar(0),Xo.setScalar(0),Wo.fromBufferAttribute(e,t),Vo.fromBufferAttribute(e,n),Xo.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Wo,s.x),r.addScaledVector(Vo,s.y),r.addScaledVector(Xo,s.z),r}static isFrontFacing(e,t,n,i){return Tn.subVectors(n,t),Gn.subVectors(e,t),Tn.cross(Gn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),Tn.cross(Gn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return _n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return _n.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return _n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;is.subVectors(i,n),ss.subVectors(s,n),zo.subVectors(e,n);let o=is.dot(zo),l=ss.dot(zo);if(o<=0&&l<=0)return t.copy(n);Ho.subVectors(e,i);let c=is.dot(Ho),d=ss.dot(Ho);if(c>=0&&d<=c)return t.copy(i);let h=o*d-c*l;if(h<=0&&o>=0&&c<=0)return r=o/(o-c),t.copy(n).addScaledVector(is,r);Go.subVectors(e,s);let f=is.dot(Go),m=ss.dot(Go);if(m>=0&&f<=m)return t.copy(s);let b=f*l-o*m;if(b<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(ss,a);let y=c*m-f*d;if(y<=0&&d-c>=0&&f-m>=0)return hh.subVectors(s,i),a=(d-c)/(d-c+(f-m)),t.copy(i).addScaledVector(hh,a);let u=1/(y+b+h);return r=b*u,a=h*u,t.copy(n).addScaledVector(is,r).addScaledVector(ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},ra={h:0,s:0,l:0};function qo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class et{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=_f(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=qo(r,s,e+0.3333333333333333),this.g=qo(r,s,e),this.b=qo(r,s,e-0.3333333333333333)}return ct.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Td[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ct.workingToColorSpace(qt.copy(this),e),Math.round(ot(qt.r*255,0,255))*65536+Math.round(ot(qt.g*255,0,255))*256+Math.round(ot(qt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(qt.copy(this),t);let{r:n,g:i,b:s}=qt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let d=r-a;switch(l=c<=0.5?d/(r+a):d/(2-r-a),r){case n:o=(i-s)/d+(i<s?6:0);break;case i:o=(s-n)/d+2;break;case s:o=(n-i)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e="srgb"){ct.workingToColorSpace(qt.copy(this),e);let{r:t,g:n,b:i}=qt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(ra);let n=Co(ai.h,ra.h,t),i=Co(ai.s,ra.s,t),s=Co(ai.l,ra.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var qt=new et;et.NAMES=Td;var Rf=0;class pi extends ui{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Lt extends pi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Ut=new k,aa=new nt,Pf=0;class sn{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)aa.fromBufferAttribute(this,t),aa.applyMatrix3(e),this.setXY(t,aa.x,aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Xs(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=nn(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Xs(t,this.array);return t}setX(e,t){if(this.normalized)t=nn(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Xs(t,this.array);return t}setY(e,t){if(this.normalized)t=nn(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Xs(t,this.array);return t}setZ(e,t){if(this.normalized)t=nn(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Xs(t,this.array);return t}setW(e,t){if(this.normalized)t=nn(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=nn(t,this.array),n=nn(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=nn(t,this.array),n=nn(n,this.array),i=nn(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=nn(t,this.array),n=nn(n,this.array),i=nn(i,this.array),s=nn(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class Ua extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Fa extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class It extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}}var If=0,yn=new wt,$o=new Ht,rs=new k,dn=new Ii,Zs=new Ii,zt=new k;class en extends ui{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Wl(e))?Fa:Ua)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return $o.lookAt(e),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Ii;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(dn.setFromBufferAttribute(s),this.morphTargetsRelative)zt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(zt);else this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new _s;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Zs.setFromBufferAttribute(a),this.morphTargetsRelative)zt.addVectors(dn.min,Zs.min),dn.expandByPoint(zt),zt.addVectors(dn.max,Zs.max),dn.expandByPoint(zt);else dn.expandByPoint(Zs.min),dn.expandByPoint(Zs.max)}dn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)zt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(zt.fromBufferAttribute(a,l),o)rs.fromBufferAttribute(e,l),zt.add(rs);i=Math.max(i,n.distanceToSquared(zt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let L=0;L<n.count;L++)a[L]=new k,o[L]=new k;let l=new k,c=new k,d=new k,h=new nt,f=new nt,m=new nt,b=new k,y=new k;function u(L,G,E){l.fromBufferAttribute(n,L),c.fromBufferAttribute(n,G),d.fromBufferAttribute(n,E),h.fromBufferAttribute(s,L),f.fromBufferAttribute(s,G),m.fromBufferAttribute(s,E),c.sub(l),d.sub(l),f.sub(h),m.sub(h);let M=1/(f.x*m.y-m.x*f.y);if(!isFinite(M))return;b.copy(c).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(M),y.copy(d).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(M),a[L].add(b),a[G].add(b),a[E].add(b),o[L].add(y),o[G].add(y),o[E].add(y)}let p=this.groups;if(p.length===0)p=[{start:0,count:e.count}];for(let L=0,G=p.length;L<G;++L){let E=p[L],{start:M,count:R}=E;for(let H=M,Y=M+R;H<Y;H+=3)u(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let P=new k,S=new k,T=new k,U=new k;function C(L){T.fromBufferAttribute(i,L),U.copy(T);let G=a[L];P.copy(G),P.sub(T.multiplyScalar(T.dot(G))).normalize(),S.crossVectors(U,G);let M=S.dot(o[L])<0?-1:1;r.setXYZW(L,P.x,P.y,P.z,M)}for(let L=0,G=p.length;L<G;++L){let E=p[L],{start:M,count:R}=E;for(let H=M,Y=M+R;H<Y;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new k,s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,d=new k;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),b=e.getX(h+1),y=e.getX(h+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,y),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,b),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:d}=a,h=new l.constructor(o.length*c),f=0,m=0;for(let b=0,y=o.length;b<y;b++){if(a.isInterleavedBufferAttribute)f=o[b]*a.data.stride+a.offset;else f=o[b]*c;for(let u=0;u<c;u++)h[m++]=l[f++]}return new sn(h,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new en,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,d=l.length;c<d;c++){let h=l[c],f=e(h,n);o.push(f)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];c.push(f.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],d=s[l];for(let h=0,f=d.length;h<f;h++)c.push(d[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var dh=new wt,Ti=new lr,oa=new _s,uh=new k,la=new k,ca=new k,ha=new k,Yo=new k,da=new k,fh=new k,ua=new k;class Ve extends Ht{constructor(e=new en,t=new Lt){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){da.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=a[o],d=s[o];if(c===0)continue;if(Yo.fromBufferAttribute(d,e),r)da.addScaledVector(Yo,c);else da.addScaledVector(Yo.sub(t),c)}t.add(da)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(oa.copy(n.boundingSphere),oa.applyMatrix4(s),Ti.copy(e.ray).recast(e.near),oa.containsPoint(Ti.origin)===!1){if(Ti.intersectSphere(oa,uh)===null)return;if(Ti.origin.distanceToSquared(uh)>(e.far-e.near)**2)return}if(dh.copy(s).invert(),Ti.copy(e.ray).applyMatrix4(dh),n.boundingBox!==null){if(Ti.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Ti)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,{groups:h,drawRange:f}=s;if(a!==null)if(Array.isArray(r))for(let m=0,b=h.length;m<b;m++){let y=h[m],u=r[y.materialIndex],p=Math.max(y.start,f.start),P=Math.min(a.count,Math.min(y.start+y.count,f.start+f.count));for(let S=p,T=P;S<T;S+=3){let U=a.getX(S),C=a.getX(S+1),L=a.getX(S+2);if(i=fa(this,u,e,n,l,c,d,U,C,L),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let m=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let y=m,u=b;y<u;y+=3){let p=a.getX(y),P=a.getX(y+1),S=a.getX(y+2);if(i=fa(this,r,e,n,l,c,d,p,P,S),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,b=h.length;m<b;m++){let y=h[m],u=r[y.materialIndex],p=Math.max(y.start,f.start),P=Math.min(o.count,Math.min(y.start+y.count,f.start+f.count));for(let S=p,T=P;S<T;S+=3){let U=S,C=S+1,L=S+2;if(i=fa(this,u,e,n,l,c,d,U,C,L),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let y=m,u=b;y<u;y+=3){let p=y,P=y+1,S=y+2;if(i=fa(this,r,e,n,l,c,d,p,P,S),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function Lf(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;ua.copy(o),ua.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ua);if(c<n.near||c>n.far)return null;return{distance:c,point:ua.clone(),object:e}}function fa(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,la),e.getVertexPosition(l,ca),e.getVertexPosition(c,ha);let d=Lf(e,t,n,i,la,ca,ha,fh);if(d){let h=new k;if(_n.getBarycoord(fh,la,ca,ha,h),s)d.uv=_n.getInterpolatedAttribute(s,o,l,c,h,new nt);if(r)d.uv1=_n.getInterpolatedAttribute(r,o,l,c,h,new nt);if(a){if(d.normal=_n.getInterpolatedAttribute(a,o,l,c,h,new k),d.normal.dot(i.direction)>0)d.normal.multiplyScalar(-1)}let f={a:o,b:l,c,normal:new k,materialIndex:0};_n.getNormal(la,ca,ha,f.normal),d.face=f,d.barycoord=h}return d}class Yn extends en{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(d,2));function m(b,y,u,p,P,S,T,U,C,L,G){let E=S/C,M=T/L,R=S/2,H=T/2,Y=U/2,W=C+1,te=L+1,Z=0,re=0,X=new k;for(let fe=0;fe<te;fe++){let _e=fe*M-H;for(let He=0;He<W;He++){let tt=He*E-R;X[b]=tt*p,X[y]=_e*P,X[u]=Y,l.push(X.x,X.y,X.z),X[b]=0,X[y]=0,X[u]=U>0?1:-1,c.push(X.x,X.y,X.z),d.push(He/C),d.push(1-fe/L),Z+=1}}for(let fe=0;fe<L;fe++)for(let _e=0;_e<C;_e++){let He=h+_e+W*fe,tt=h+_e+W*(fe+1),Tt=h+(_e+1)+W*(fe+1),st=h+(_e+1)+W*fe;o.push(He,tt,st),o.push(tt,Tt,st),re+=6}a.addGroup(f,re,G),f+=re,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Li(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function Zt(e){let t={};for(let n=0;n<e.length;n++){let i=Li(e[n]);for(let s in i)t[s]=i[s]}return t}function Df(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function $l(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ct.workingColorSpace}var Ad={clone:Li,merge:Zt},Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends pi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=Df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class ka extends Ht{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var oi=new k,ph=new nt,mh=new nt;class $t extends ka{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=_a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ao*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(Ao*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,ph,mh),t.subVectors(mh,ph)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ao*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var as=-90,os=1;class Yl extends Ht{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new $t(as,os,e,t);i.layers=this.layers,this.add(i);let s=new $t(as,os,e,t);s.layers=this.layers,this.add(s);let r=new $t(as,os,e,t);r.layers=this.layers,this.add(r);let a=new $t(as,os,e,t);a.layers=this.layers,this.add(a);let o=new $t(as,os,e,t);o.layers=this.layers,this.add(o);let l=new $t(as,os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Oa extends Yt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zl extends $n{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Oa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yn(5,5,5),s=new Dn({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new Ve(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Yl(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class kt extends Ht{constructor(){super();this.isGroup=!0,this.type="Group"}}var Ff={type:"move"};class hr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let b of e.hand.values()){let y=t.getJointPose(b,n),u=this._getHandJoint(l,b);if(y!==null)u.matrix.fromArray(y.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=y.radius;u.visible=y!==null}let c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=c.position.distanceTo(d.position),f=0.02,m=0.005;if(l.inputState.pinching&&h>f+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&h<=f-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Ff)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class dr{constructor(e,t=1,n=1000){this.isFog=!0,this.name="",this.color=new et(e),this.near=t,this.far=n}clone(){return new dr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ba extends Ht{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Zo=new k,kf=new k,Of=new Ye;class Vn{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Zo.subVectors(n,t).cross(kf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zo),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Of.getNormalMatrix(e),i=this.coplanarPoint(Zo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Ai=new _s,Bf=new nt(0.5,0.5),pa=new k;class ur{constructor(e=new Vn,t=new Vn,n=new Vn,i=new Vn,s=new Vn,r=new Vn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],d=s[5],h=s[6],f=s[7],m=s[8],b=s[9],y=s[10],u=s[11],p=s[12],P=s[13],S=s[14],T=s[15];if(i[0].setComponents(l-r,f-c,u-m,T-p).normalize(),i[1].setComponents(l+r,f+c,u+m,T+p).normalize(),i[2].setComponents(l+a,f+d,u+b,T+P).normalize(),i[3].setComponents(l-a,f-d,u-b,T-P).normalize(),n)i[4].setComponents(o,h,y,S).normalize(),i[5].setComponents(l-o,f-h,u-y,T-S).normalize();else if(i[4].setComponents(l-o,f-h,u-y,T-S).normalize(),t===2000)i[5].setComponents(l+o,f+h,u+y,T+S).normalize();else if(t===2001)i[5].setComponents(o,h,y,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);let t=Bf.distanceTo(e.center);return Ai.radius=0.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(pa.x=i.normal.x>0?e.max.x:e.min.x,pa.y=i.normal.y>0?e.max.y:e.min.y,pa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fr extends pi{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var gh=new wt,Qo=new lr,ma=new _s,ga=new k;class za extends Ht{constructor(e=new en,t=new fr){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(ma.copy(n.boundingSphere),ma.applyMatrix4(i),ma.radius+=s,e.ray.intersectsSphere(ma)===!1)return;gh.copy(i).invert(),Qo.copy(e.ray).applyMatrix4(gh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let m=h,b=f;m<b;m++){let y=l.getX(m);ga.fromBufferAttribute(d,y),yh(ga,y,o,i,e,t,this)}}else{let h=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let m=h,b=f;m<b;m++)ga.fromBufferAttribute(d,m),yh(ga,m,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function yh(e,t,n,i,s,r,a){let o=Qo.distanceSqToPoint(e);if(o<n){let l=new k;Qo.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class mi extends Yt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ha extends Yt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,d=1){if(c!==1026&&c!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class Ga extends Yt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vs extends en{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new k,c=new nt;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[h]/e+1)/2,c.y=(r[h+1]/e+1)/2,o.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new It(r,3)),this.setAttribute("normal",new It(a,3)),this.setAttribute("uv",new It(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Jt extends en{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],d=[],h=[],f=[],m=0,b=[],y=n/2,u=0;if(p(),r===!1){if(e>0)P(!0);if(t>0)P(!1)}this.setIndex(c),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(f,2));function p(){let S=new k,T=new k,U=0,C=(t-e)/n;for(let L=0;L<=s;L++){let G=[],E=L/s,M=E*(t-e)+e;for(let R=0;R<=i;R++){let H=R/i,Y=H*o+a,W=Math.sin(Y),te=Math.cos(Y);T.x=M*W,T.y=-E*n+y,T.z=M*te,d.push(T.x,T.y,T.z),S.set(W,C,te).normalize(),h.push(S.x,S.y,S.z),f.push(H,1-E),G.push(m++)}b.push(G)}for(let L=0;L<i;L++)for(let G=0;G<s;G++){let E=b[G][L],M=b[G+1][L],R=b[G+1][L+1],H=b[G][L+1];if(e>0||G!==0)c.push(E,M,H),U+=3;if(t>0||G!==s-1)c.push(M,R,H),U+=3}l.addGroup(u,U,0),u+=U}function P(S){let T=m,U=new nt,C=new k,L=0,G=S===!0?e:t,E=S===!0?1:-1;for(let R=1;R<=i;R++)d.push(0,y*E,0),h.push(0,E,0),f.push(0.5,0.5),m++;let M=m;for(let R=0;R<=i;R++){let Y=R/i*o+a,W=Math.cos(Y),te=Math.sin(Y);C.x=G*te,C.y=y*E,C.z=G*W,d.push(C.x,C.y,C.z),h.push(0,E,0),U.x=W*0.5+0.5,U.y=te*0.5*E+0.5,f.push(U.x,U.y),m++}for(let R=0;R<i;R++){let H=T+R,Y=M+R;if(S===!0)c.push(Y,Y+1,H);else c.push(Y+1,Y,H);L+=3}l.addGroup(u,L,S===!0?1:2),u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Di extends Jt{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Di(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class an extends en{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,d=e/a,h=t/o,f=[],m=[],b=[],y=[];for(let u=0;u<c;u++){let p=u*h-r;for(let P=0;P<l;P++){let S=P*d-s;m.push(S,-p,0),b.push(0,0,1),y.push(P/a),y.push(1-u/o)}}for(let u=0;u<o;u++)for(let p=0;p<a;p++){let P=p+l*u,S=p+l*(u+1),T=p+1+l*(u+1),U=p+1+l*u;f.push(P,S,U),f.push(S,T,U)}this.setIndex(f),this.setAttribute("position",new It(m,3)),this.setAttribute("normal",new It(b,3)),this.setAttribute("uv",new It(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.width,e.height,e.widthSegments,e.heightSegments)}}class gi extends en{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],d=new k,h=new k,f=[],m=[],b=[],y=[];for(let u=0;u<=n;u++){let p=[],P=u/n,S=0;if(u===0&&r===0)S=0.5/t;else if(u===n&&o===Math.PI)S=-0.5/t;for(let T=0;T<=t;T++){let U=T/t;d.x=-e*Math.cos(i+U*s)*Math.sin(r+P*a),d.y=e*Math.cos(r+P*a),d.z=e*Math.sin(i+U*s)*Math.sin(r+P*a),m.push(d.x,d.y,d.z),h.copy(d).normalize(),b.push(h.x,h.y,h.z),y.push(U+S,1-P),p.push(l++)}c.push(p)}for(let u=0;u<n;u++)for(let p=0;p<t;p++){let P=c[u][p+1],S=c[u][p],T=c[u+1][p],U=c[u+1][p+1];if(u!==0||r>0)f.push(P,S,U);if(u!==n-1||o<Math.PI)f.push(S,T,U)}this.setIndex(f),this.setAttribute("position",new It(m,3)),this.setAttribute("normal",new It(b,3)),this.setAttribute("uv",new It(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Cn extends en{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],a=[],o=[],l=[],c=new k,d=new k,h=new k;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let b=m/i*s,y=f/n*Math.PI*2;d.x=(e+t*Math.cos(y))*Math.cos(b),d.y=(e+t*Math.cos(y))*Math.sin(b),d.z=t*Math.sin(y),a.push(d.x,d.y,d.z),c.x=e*Math.cos(b),c.y=e*Math.sin(b),h.subVectors(d,c).normalize(),o.push(h.x,h.y,h.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let b=(i+1)*f+m-1,y=(i+1)*(f-1)+m-1,u=(i+1)*(f-1)+m,p=(i+1)*f+m;r.push(b,y,p),r.push(y,u,p)}this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(o,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Zn extends pi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jl extends pi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Kl extends pi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ya(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function zf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class xs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Ql extends xs{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),b=m*m,y=b*m,u=-h*y+2*h*b-h*m,p=(1+h)*y+(-1.5-2*h)*b+(-0.5+h)*m+1,P=(-1-f)*y+(1.5+f)*b+0.5*m,S=f*y-f*b;for(let T=0;T!==a;++T)s[T]=u*r[c+T]+p*r[l+T]+P*r[o+T]+S*r[d+T];return s}}class jl extends xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),d=1-c;for(let h=0;h!==a;++h)s[h]=r[l+h]*d+r[o+h]*c;return s}}class ec extends xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class vn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ya(t,this.TimeBufferType),this.values=ya(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ya(e.times,Array),values:ya(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(zf(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let d=a*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let b=t[d+m];if(b!==t[h+m]||b!==t[f+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let d=a*n,h=r*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=2301;class Ni extends vn{constructor(e,t,n){super(e,t,n)}}Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=2300;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;class tc extends vn{constructor(e,t,n,i){super(e,t,n,i)}}tc.prototype.ValueTypeName="color";class nc extends vn{constructor(e,t,n,i){super(e,t,n,i)}}nc.prototype.ValueTypeName="number";class ic extends xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)fi.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Wa extends vn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}}Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;class Ui extends vn{constructor(e,t,n){super(e,t,n)}}Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=2300;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;class sc extends vn{constructor(e,t,n,i){super(e,t,n,i)}}sc.prototype.ValueTypeName="vector";class rc{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);if(d!==-1)l.splice(d,2);return this},this.getHandler=function(c){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],m=l[d+1];if(f.global)f.lastIndex=0;if(f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var Cd=new rc;class ac{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ac.DEFAULT_MATERIAL_NAME="__DEFAULT";class pr extends Ht{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}var Jo=new wt,_h=new k,vh=new k;class oc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;if(_h.setFromMatrixPosition(e.matrixWorld),t.position.copy(_h),vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vh),t.updateMatrixWorld(),Jo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jo,t.coordinateSystem,t.reversedDepth),t.reversedDepth)n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);n.multiply(Jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};if(this.intensity!==1)e.intensity=this.intensity;if(this.bias!==0)e.bias=this.bias;if(this.normalBias!==0)e.normalBias=this.normalBias;if(this.radius!==1)e.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)e.mapSize=this.mapSize.toArray();return e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var xh=new wt,Js=new k,Ko=new k;class Rd extends oc{constructor(){super(new $t(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;if(s!==n.far)n.far=s,n.updateProjectionMatrix();Js.setFromMatrixPosition(e.matrixWorld),n.position.copy(Js),Ko.copy(n.position),Ko.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ko),n.updateMatrixWorld(),i.makeTranslation(-Js.x,-Js.y,-Js.z),xh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xh,n.coordinateSystem,n.reversedDepth)}}class mr extends pr{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Rd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Va extends ka{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Pd extends oc{constructor(){super(new Va(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class gr extends pr{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Pd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Xa extends pr{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class lc extends $t{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var cc="\\[\\]\\.:\\/",Hf=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",Gf="[^"+cc.replace("\\.","")+"]",Wf=/((?:WC+[\/:])*)/.source.replace("WC",hc),Vf=/(WCOD+)?/.source.replace("WCOD",Gf),Xf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),$f=new RegExp("^"+Wf+Vf+Xf+qf+"$"),Yf=["material","materials","bones","map"];class Id{constructor(e,t,n){let i=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ft{constructor(e,t,n){this.path=t,this.parsedPath=n||ft.parseTrackName(t),this.node=ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new ft(e,t,n);else return new ft.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hf,"")}static parseTrackName(e){let t=$f.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Yf.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=ft.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ft.Composite=Id;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $y=new Float32Array(1);var bh=new wt;class qa{constructor(e,t,n=0,i=1/0){this.ray=new lr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(e,t=!0,n=[]){return jo(e,this,n,t),n.sort(Sh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)jo(e[i],this,n,t);return n.sort(Sh),n}}function Sh(e,t){return e.distance-t.distance}function jo(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)jo(r[a],t,n,!0)}}function dc(e,t,n,i){let s=Zf(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Zf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function tu(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Jf(e){let t=new WeakMap;function n(o,l){let{array:c,usage:d}=o,h=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,d),o.onUploadCallback();let m;if(c instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=e.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=e.SHORT;else if(c instanceof Uint32Array)m=e.UNSIGNED_INT;else if(c instanceof Int32Array)m=e.INT;else if(c instanceof Int8Array)m=e.BYTE;else if(c instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let{array:d,updateRanges:h}=l;if(e.bindBuffer(c,o),h.length===0)e.bufferSubData(c,0,d);else{h.sort((m,b)=>m.start-b.start);let f=0;for(let m=1;m<h.length;m++){let b=h[f],y=h[m];if(y.start<=b.start+b.count+1)b.count=Math.max(b.count,y.start+y.count-b.start);else++f,h[f]=y}h.length=f+1;for(let m=0,b=h.length;m<b;m++){let y=h[m];e.bufferSubData(c,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let d=t.get(o);if(!d||d.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ip=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xp=`#define PI 3.141592653589793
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
} // validated`,bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,Zp=`struct PhysicalMaterial {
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
}`,Jp=`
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vm=`#ifdef USE_NORMALMAP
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
#endif`,xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Km=`uniform sampler2D t2D;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,dg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`;var fg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,yg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,xg=`#define STANDARD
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
}`,bg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,Mg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Kf,alphahash_pars_fragment:Qf,alphamap_fragment:jf,alphamap_pars_fragment:ep,alphatest_fragment:tp,alphatest_pars_fragment:np,aomap_fragment:ip,aomap_pars_fragment:sp,batching_pars_vertex:rp,batching_vertex:ap,begin_vertex:op,beginnormal_vertex:lp,bsdfs:cp,iridescence_fragment:hp,bumpmap_pars_fragment:dp,clipping_planes_fragment:up,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:yp,color_pars_vertex:_p,color_vertex:vp,common:xp,cube_uv_reflection_fragment:bp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:Mp,displacementmap_vertex:Ep,emissivemap_fragment:wp,emissivemap_pars_fragment:Tp,colorspace_fragment:Ap,colorspace_pars_fragment:Cp,envmap_fragment:Rp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Ip,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Wp,envmap_vertex:Dp,fog_vertex:Np,fog_pars_vertex:Up,fog_fragment:Fp,fog_pars_fragment:kp,gradientmap_pars_fragment:Op,lightmap_pars_fragment:Bp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Gp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Xp,lights_phong_fragment:qp,lights_phong_pars_fragment:$p,lights_physical_fragment:Yp,lights_physical_pars_fragment:Zp,lights_fragment_begin:Jp,lights_fragment_maps:Kp,lights_fragment_end:Qp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:am,metalnessmap_fragment:om,metalnessmap_pars_fragment:lm,morphinstance_vertex:cm,morphcolor_vertex:hm,morphnormal_vertex:dm,morphtarget_pars_vertex:um,morphtarget_vertex:fm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:ym,normal_vertex:_m,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:bm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:Mm,opaque_fragment:Em,packing:wm,premultiplied_alpha_fragment:Tm,project_vertex:Am,dithering_fragment:Cm,dithering_pars_fragment:Rm,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Nm,shadowmask_pars_fragment:Um,skinbase_vertex:Fm,skinning_pars_vertex:km,skinning_vertex:Om,skinnormal_vertex:Bm,specularmap_fragment:zm,specularmap_pars_fragment:Hm,tonemapping_fragment:Gm,tonemapping_pars_fragment:Wm,transmission_fragment:Vm,transmission_pars_fragment:Xm,uv_pars_fragment:qm,uv_pars_vertex:$m,uv_vertex:Ym,worldpos_vertex:Zm,background_vert:Jm,background_frag:Km,backgroundCube_vert:Qm,backgroundCube_frag:jm,cube_vert:eg,cube_frag:tg,depth_vert:ng,depth_frag:ig,distanceRGBA_vert:sg,distanceRGBA_frag:rg,equirect_vert:ag,equirect_frag:og,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:hg,meshbasic_frag:dg,meshlambert_vert:ug,meshlambert_frag:fg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:yg,meshphong_vert:_g,meshphong_frag:vg,meshphysical_vert:xg,meshphysical_frag:bg,meshtoon_vert:Sg,meshtoon_frag:Mg,points_vert:Eg,points_frag:wg,shadow_vert:Tg,shadow_frag:Ag,sprite_vert:Cg,sprite_frag:Rg},me={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new nt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Nn={basic:{uniforms:Zt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Zt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new et(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Zt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Zt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Zt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new et(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Zt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Zt([me.points,me.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Zt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Zt([me.common,me.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Zt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Zt([me.sprite,me.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Zt([me.common,me.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Zt([me.lights,me.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Nn.physical={uniforms:Zt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var $a={r:0,b:0,g:0},Fi=new An,Pg=new wt;function Ig(e,t,n,i,s,r,a){let o=new et(0),l=r===!0?0:1,c,d,h=null,f=0,m=null;function b(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture)T=(S.backgroundBlurriness>0?n:t).get(T);return T}function y(S){let T=!1,U=b(S);if(U===null)p(o,l);else if(U&&U.isColor)p(U,1),T=!0;let C=e.xr.getEnvironmentBlendMode();if(C==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(C==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||T)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function u(S,T){let U=b(T);if(U&&(U.isCubeTexture||U.mapping===er)){if(d===void 0)d=new Ve(new Yn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Li(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,L,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d);if(Fi.copy(T.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1)Fi.y*=-1,Fi.z*=-1;if(d.material.uniforms.envMap.value=U,d.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(Fi)),d.material.toneMapped=ct.getTransfer(U.colorSpace)!==St,h!==U||f!==U.version||m!==e.toneMapping)d.material.needsUpdate=!0,h=U,f=U.version,m=e.toneMapping;d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)}else if(U&&U.isTexture){if(c===void 0)c=new Ve(new an(2,2),new Dn({name:"BackgroundMaterial",uniforms:Li(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c);if(c.material.uniforms.t2D.value=U,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ct.getTransfer(U.colorSpace)!==St,U.matrixAutoUpdate===!0)U.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(U.matrix),h!==U||f!==U.version||m!==e.toneMapping)c.material.needsUpdate=!0,h=U,f=U.version,m=e.toneMapping;c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)}}function p(S,T){S.getRGB($a,$l(e)),i.buffers.color.setClear($a.r,$a.g,$a.b,T,a)}function P(){if(d!==void 0)d.geometry.dispose(),d.material.dispose(),d=void 0;if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0}return{getClearColor:function(){return o},setClearColor:function(S,T=1){o.set(S),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:y,addToRenderList:u,dispose:P}}function Lg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(M,R,H,Y,W){let te=!1,Z=h(Y,H,R);if(r!==Z)r=Z,c(r.object);if(te=m(M,Y,H,W),te)b(M,Y,H,W);if(W!==null)t.update(W,e.ELEMENT_ARRAY_BUFFER);if(te||a){if(a=!1,T(M,R,H,Y),W!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer)}}function l(){return e.createVertexArray()}function c(M){return e.bindVertexArray(M)}function d(M){return e.deleteVertexArray(M)}function h(M,R,H){let Y=H.wireframe===!0,W=i[M.id];if(W===void 0)W={},i[M.id]=W;let te=W[R.id];if(te===void 0)te={},W[R.id]=te;let Z=te[Y];if(Z===void 0)Z=f(l()),te[Y]=Z;return Z}function f(M){let R=[],H=[],Y=[];for(let W=0;W<n;W++)R[W]=0,H[W]=0,Y[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:H,attributeDivisors:Y,object:M,attributes:{},index:null}}function m(M,R,H,Y){let W=r.attributes,te=R.attributes,Z=0,re=H.getAttributes();for(let X in re)if(re[X].location>=0){let _e=W[X],He=te[X];if(He===void 0){if(X==="instanceMatrix"&&M.instanceMatrix)He=M.instanceMatrix;if(X==="instanceColor"&&M.instanceColor)He=M.instanceColor}if(_e===void 0)return!0;if(_e.attribute!==He)return!0;if(He&&_e.data!==He.data)return!0;Z++}if(r.attributesNum!==Z)return!0;if(r.index!==Y)return!0;return!1}function b(M,R,H,Y){let W={},te=R.attributes,Z=0,re=H.getAttributes();for(let X in re)if(re[X].location>=0){let _e=te[X];if(_e===void 0){if(X==="instanceMatrix"&&M.instanceMatrix)_e=M.instanceMatrix;if(X==="instanceColor"&&M.instanceColor)_e=M.instanceColor}let He={};if(He.attribute=_e,_e&&_e.data)He.data=_e.data;W[X]=He,Z++}r.attributes=W,r.attributesNum=Z,r.index=Y}function y(){let M=r.newAttributes;for(let R=0,H=M.length;R<H;R++)M[R]=0}function u(M){p(M,0)}function p(M,R){let H=r.newAttributes,Y=r.enabledAttributes,W=r.attributeDivisors;if(H[M]=1,Y[M]===0)e.enableVertexAttribArray(M),Y[M]=1;if(W[M]!==R)e.vertexAttribDivisor(M,R),W[M]=R}function P(){let M=r.newAttributes,R=r.enabledAttributes;for(let H=0,Y=R.length;H<Y;H++)if(R[H]!==M[H])e.disableVertexAttribArray(H),R[H]=0}function S(M,R,H,Y,W,te,Z){if(Z===!0)e.vertexAttribIPointer(M,R,H,W,te);else e.vertexAttribPointer(M,R,H,Y,W,te)}function T(M,R,H,Y){y();let W=Y.attributes,te=H.getAttributes(),Z=R.defaultAttributeValues;for(let re in te){let X=te[re];if(X.location>=0){let fe=W[re];if(fe===void 0){if(re==="instanceMatrix"&&M.instanceMatrix)fe=M.instanceMatrix;if(re==="instanceColor"&&M.instanceColor)fe=M.instanceColor}if(fe!==void 0){let _e=fe.normalized,He=fe.itemSize,tt=t.get(fe);if(tt===void 0)continue;let{buffer:Tt,type:st,bytesPerElement:J}=tt,ue=st===e.INT||st===e.UNSIGNED_INT||fe.gpuType===rl;if(fe.isInterleavedBufferAttribute){let le=fe.data,Ie=le.stride,Xe=fe.offset;if(le.isInstancedInterleavedBuffer){for(let Ge=0;Ge<X.locationSize;Ge++)p(X.location+Ge,le.meshPerAttribute);if(M.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0)Y._maxInstanceCount=le.meshPerAttribute*le.count}else for(let Ge=0;Ge<X.locationSize;Ge++)u(X.location+Ge);e.bindBuffer(e.ARRAY_BUFFER,Tt);for(let Ge=0;Ge<X.locationSize;Ge++)S(X.location+Ge,He/X.locationSize,st,_e,Ie*J,(Xe+He/X.locationSize*Ge)*J,ue)}else{if(fe.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)p(X.location+le,fe.meshPerAttribute);if(M.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0)Y._maxInstanceCount=fe.meshPerAttribute*fe.count}else for(let le=0;le<X.locationSize;le++)u(X.location+le);e.bindBuffer(e.ARRAY_BUFFER,Tt);for(let le=0;le<X.locationSize;le++)S(X.location+le,He/X.locationSize,st,_e,He*J,He/X.locationSize*le*J,ue)}}else if(Z!==void 0){let _e=Z[re];if(_e!==void 0)switch(_e.length){case 2:e.vertexAttrib2fv(X.location,_e);break;case 3:e.vertexAttrib3fv(X.location,_e);break;case 4:e.vertexAttrib4fv(X.location,_e);break;default:e.vertexAttrib1fv(X.location,_e)}}}}P()}function U(){G();for(let M in i){let R=i[M];for(let H in R){let Y=R[H];for(let W in Y)d(Y[W].object),delete Y[W];delete R[H]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let H in R){let Y=R[H];for(let W in Y)d(Y[W].object),delete Y[W];delete R[H]}delete i[M.id]}function L(M){for(let R in i){let H=i[R];if(H[M.id]===void 0)continue;let Y=H[M.id];for(let W in Y)d(Y[W].object),delete Y[W];delete H[M.id]}}function G(){if(E(),a=!0,r===s)return;r=s,c(r.object)}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:E,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:u,disableUnusedAttributes:P}}function Dg(e,t,n){let i;function s(c){i=c}function r(c,d){e.drawArrays(i,c,d),n.update(d,i,1)}function a(c,d,h){if(h===0)return;e.drawArraysInstanced(i,c,d,h),n.update(d,i,h)}function o(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let m=0;for(let b=0;b<h;b++)m+=d[b];n.update(m,i,1)}function l(c,d,h,f){if(h===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let b=0;b<c.length;b++)a(c[b],d[b],f[b]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,h);let b=0;for(let y=0;y<h;y++)b+=d[y]*f[y];n.update(b,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ng(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){if(L!==Ln&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(L){let G=L===ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(L!==ci&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==hi&&!G)return!1;return!0}function l(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",d=l(c);if(d!==c)console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d;let h=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),P=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),U=b>0,C=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:b,maxTextureSize:y,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:P,maxVaryings:S,maxFragmentUniforms:T,vertexTextures:U,maxSamples:C}}function Ug(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Vn,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||i!==0||s;return s=f,i=h.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){n=d(h,f,0)},this.setState=function(h,f,m){let{clippingPlanes:b,clipIntersection:y,clipShadows:u}=h,p=e.get(h);if(!s||b===null||b.length===0||r&&!u)if(r)d(null);else c();else{let P=r?0:i,S=P*4,T=p.clippingState||null;l.value=T,T=d(b,f,S,m);for(let U=0;U!==S;++U)T[U]=n[U];p.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=P}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function d(h,f,m,b){let y=h!==null?h.length:0,u=null;if(y!==0){if(u=l.value,b!==!0||u===null){let p=m+y*4,P=f.matrixWorldInverse;if(o.getNormalMatrix(P),u===null||u.length<p)u=new Float32Array(p);for(let S=0,T=m;S!==y;++S,T+=4)a.copy(h[S]).applyMatrix4(P,o),a.normal.toArray(u,T),u[T+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,u}}function Fg(e){let t=new WeakMap;function n(a,o){if(o===fs)a.mapping=us;else if(o===Aa)a.mapping=Ci;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===fs||o===Aa)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Zl(l.height);return c.fromEquirectangularTexture(e,a),t.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);if(l!==void 0)t.delete(o),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ss=4,Ld=[0.125,0.215,0.35,0.446,0.526,0.582],Bi=20,uc=new Va,Dd=new et,fc=null,pc=0,mc=0,gc=!1,Oi=(1+Math.sqrt(5))/2,bs=1/Oi,Nd=[new k(-Oi,bs,0),new k(Oi,bs,0),new k(-bs,0,Oi),new k(bs,0,Oi),new k(0,Oi,-bs),new k(0,Oi,bs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],kg=new k;class vr{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=kg}=s;fc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fc,pc,mc),this._renderer.xr.enabled=gc,e.scissorTest=!1,Ya(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===us||e.mapping===Ci)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);fc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:ir,format:Ln,colorSpace:rr,depthBuffer:!1},i=Ud(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Ud(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(s)),this._blurMaterial=Bg(s,e,t)}return i}_compileMaterial(e){let t=new Ve(this._lodPlanes[0],e);this._renderer.compile(t,uc)}_sceneToCubeUV(e,t,n,i,s){let o=new $t(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:h,toneMapping:f}=d;if(d.getClearColor(Dd),d.toneMapping=qn,d.autoClear=!1,d.state.buffers.depth.getReversed())d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null);let b=new Lt({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),y=new Ve(new Yn,b),u=!1,p=e.background;if(p){if(p.isColor)b.color.copy(p),e.background=null,u=!0}else b.color.copy(Dd),u=!0;for(let P=0;P<6;P++){let S=P%3;if(S===0)o.up.set(0,l[P],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+c[P],s.y,s.z);else if(S===1)o.up.set(0,0,l[P]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+c[P],s.z);else o.up.set(0,l[P],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+c[P]);let T=this._cubeSize;if(Ya(i,S*T,P>2?T:0,T,T),d.setRenderTarget(i),u)d.render(y,o);d.render(e,o)}y.geometry.dispose(),y.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===us||e.mapping===Ci;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=kd();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Fd();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Ve(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;Ya(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,uc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Nd[(i-s-1)%Nd.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new Ve(this._lodPlanes[i],l),h=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Bi-1),b=s/m,y=isFinite(s)?1+Math.floor(c*b):Bi;if(y>Bi)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Bi}`);let u=[],p=0;for(let C=0;C<Bi;++C){let L=C/b,G=Math.exp(-L*L/2);if(u.push(G),C===0)p+=G;else if(C<y)p+=2*G}for(let C=0;C<u.length;C++)u[C]=u[C]/p;if(h.envMap.value=e.texture,h.samples.value=y,h.weights.value=u,h.latitudinal.value=r==="latitudinal",a)h.poleAxis.value=a;let{_lodMax:P}=this;h.dTheta.value=m,h.mipInt.value=P-n;let S=this._sizeLods[i],T=3*S*(i>P-Ss?i-P+Ss:0),U=4*(this._cubeSize-S);Ya(t,T,U,3*S,2*S),o.setRenderTarget(t),o.render(d,uc)}}function Og(e){let t=[],n=[],i=[],s=e,r=e-Ss+1+Ld.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>e-Ss)l=Ld[a-e+Ss-1];else if(a===0)l=0;i.push(l);let c=1/(o-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],m=6,b=6,y=3,u=2,p=1,P=new Float32Array(y*b*m),S=new Float32Array(u*b*m),T=new Float32Array(p*b*m);for(let C=0;C<m;C++){let L=C%3*2/3-1,G=C>2?0:-1,E=[L,G,0,L+0.6666666666666666,G,0,L+0.6666666666666666,G+1,0,L,G,0,L+0.6666666666666666,G+1,0,L,G+1,0];P.set(E,y*b*C),S.set(f,u*b*C);let M=[C,C,C,C,C,C];T.set(M,p*b*C)}let U=new en;if(U.setAttribute("position",new sn(P,y)),U.setAttribute("uv",new sn(S,u)),U.setAttribute("faceIndex",new sn(T,p)),t.push(U),s>Ss)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Ud(e,t,n){let i=new $n(e,t,n);return i.texture.mapping=er,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ya(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Bg(e,t,n){let i=new Float32Array(Bi),s=new k(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Fd(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function kd(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function zg(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===fs||l===Aa,d=l===us||l===Ci;if(c||d){let h=t.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f){if(n===null)n=new vr(e);return h=c?n.fromEquirectangular(o,h):n.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture}else if(h!==void 0)return h.texture;else{let m=o.image;if(c&&m&&m.height>0||d&&m&&s(m)){if(n===null)n=new vr(e);return h=c?n.fromEquirectangular(o):n.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let d=0;d<c;d++)if(o[d]!==void 0)l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);if(c!==void 0)t.delete(l),c.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function Hg(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)cs("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function Gg(e,t,n,i){let s={},r=new WeakMap;function a(h){let f=h.target;if(f.index!==null)t.remove(f.index);for(let b in f.attributes)t.remove(f.attributes[b]);f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);if(m)t.remove(m),r.delete(f);if(i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0)delete f._maxInstanceCount;n.memory.geometries--}function o(h,f){if(s[f.id]===!0)return f;return f.addEventListener("dispose",a),s[f.id]=!0,n.memory.geometries++,f}function l(h){let f=h.attributes;for(let m in f)t.update(f[m],e.ARRAY_BUFFER)}function c(h){let f=[],m=h.index,b=h.attributes.position,y=0;if(m!==null){let P=m.array;y=m.version;for(let S=0,T=P.length;S<T;S+=3){let U=P[S+0],C=P[S+1],L=P[S+2];f.push(U,C,C,L,L,U)}}else if(b!==void 0){let P=b.array;y=b.version;for(let S=0,T=P.length/3-1;S<T;S+=3){let U=S+0,C=S+1,L=S+2;f.push(U,C,C,L,L,U)}}else return;let u=new((Wl(f))?Fa:Ua)(f,1);u.version=y;let p=r.get(h);if(p)t.remove(p);r.set(h,u)}function d(h){let f=r.get(h);if(f){let m=h.index;if(m!==null){if(f.version<m.version)c(h)}}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function Wg(e,t,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){e.drawElements(i,m,r,f*a),n.update(m,i,1)}function c(f,m,b){if(b===0)return;e.drawElementsInstanced(i,m,r,f*a,b),n.update(m,i,b)}function d(f,m,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,b);let u=0;for(let p=0;p<b;p++)u+=m[p];n.update(u,i,1)}function h(f,m,b,y){if(b===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<f.length;p++)c(f[p]/a,m[p],y[p]);else{u.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,y,0,b);let p=0;for(let P=0;P<b;P++)p+=m[P]*y[P];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Vg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Xg(e,t,n){let i=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,f=i.get(o);if(f===void 0||f.count!==h){let E=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",E)};if(f!==void 0)f.texture.dispose();let m=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],P=o.morphAttributes.color||[],S=0;if(m===!0)S=1;if(b===!0)S=2;if(y===!0)S=3;let T=o.attributes.position.count*S,U=1;if(T>t.maxTextureSize)U=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let C=new Float32Array(T*U*4*h),L=new Na(C,T,U,h);L.type=hi,L.needsUpdate=!0;let G=S*4;for(let M=0;M<h;M++){let R=u[M],H=p[M],Y=P[M],W=T*U*4*M;for(let te=0;te<R.count;te++){let Z=te*G;if(m===!0)s.fromBufferAttribute(R,te),C[W+Z+0]=s.x,C[W+Z+1]=s.y,C[W+Z+2]=s.z,C[W+Z+3]=0;if(b===!0)s.fromBufferAttribute(H,te),C[W+Z+4]=s.x,C[W+Z+5]=s.y,C[W+Z+6]=s.z,C[W+Z+7]=0;if(y===!0)s.fromBufferAttribute(Y,te),C[W+Z+8]=s.x,C[W+Z+9]=s.y,C[W+Z+10]=s.z,C[W+Z+11]=Y.itemSize===4?s.w:1}}f={count:h,texture:L,size:new nt(T,U)},i.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let b=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",b),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:r}}function qg(e,t,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,d=l.geometry,h=t.get(l,d);if(s.get(h)!==c)t.update(h),s.set(h,c);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==c){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,c)}}if(l.isSkinnedMesh){let f=l.skeleton;if(s.get(f)!==c)f.update(),s.set(f,c)}return h}function a(){s=new WeakMap}function o(l){let c=l.target;if(c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null)n.remove(c.instanceColor)}return{update:r,dispose:a}}var nu=new Yt,Od=new Ha(1,1),iu=new Na,su=new ql,ru=new Oa,Bd=[],zd=[],Hd=new Float32Array(16),Gd=new Float32Array(9),Wd=new Float32Array(4);function Ms(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Bd[s];if(r===void 0)r=new Float32Array(s),Bd[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Ot(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Bt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ja(e,t){let n=zd[t];if(n===void 0)n=new Int32Array(t),zd[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function $g(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Yg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ot(n,t))return;e.uniform2fv(this.addr,t),Bt(n,t)}}function Zg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Ot(n,t))return;e.uniform3fv(this.addr,t),Bt(n,t)}}function Jg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ot(n,t))return;e.uniform4fv(this.addr,t),Bt(n,t)}}function Kg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ot(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Bt(n,t)}else{if(Ot(n,i))return;Wd.set(i),e.uniformMatrix2fv(this.addr,!1,Wd),Bt(n,i)}}function Qg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ot(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Bt(n,t)}else{if(Ot(n,i))return;Gd.set(i),e.uniformMatrix3fv(this.addr,!1,Gd),Bt(n,i)}}function jg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ot(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Bt(n,t)}else{if(Ot(n,i))return;Hd.set(i),e.uniformMatrix4fv(this.addr,!1,Hd),Bt(n,i)}}function e0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function t0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ot(n,t))return;e.uniform2iv(this.addr,t),Bt(n,t)}}function n0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Ot(n,t))return;e.uniform3iv(this.addr,t),Bt(n,t)}}function i0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ot(n,t))return;e.uniform4iv(this.addr,t),Bt(n,t)}}function s0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function r0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ot(n,t))return;e.uniform2uiv(this.addr,t),Bt(n,t)}}function a0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Ot(n,t))return;e.uniform3uiv(this.addr,t),Bt(n,t)}}function o0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ot(n,t))return;e.uniform4uiv(this.addr,t),Bt(n,t)}}function l0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)Od.compareFunction=zl,r=Od;else r=nu;n.setTexture2D(t||r,s)}function c0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||su,s)}function h0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||ru,s)}function d0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||iu,s)}function u0(e){switch(e){case 5126:return $g;case 35664:return Yg;case 35665:return Zg;case 35666:return Jg;case 35674:return Kg;case 35675:return Qg;case 35676:return jg;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return d0}}function f0(e,t){e.uniform1fv(this.addr,t)}function p0(e,t){let n=Ms(t,this.size,2);e.uniform2fv(this.addr,n)}function m0(e,t){let n=Ms(t,this.size,3);e.uniform3fv(this.addr,n)}function g0(e,t){let n=Ms(t,this.size,4);e.uniform4fv(this.addr,n)}function y0(e,t){let n=Ms(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _0(e,t){let n=Ms(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function v0(e,t){let n=Ms(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function x0(e,t){e.uniform1iv(this.addr,t)}function b0(e,t){e.uniform2iv(this.addr,t)}function S0(e,t){e.uniform3iv(this.addr,t)}function M0(e,t){e.uniform4iv(this.addr,t)}function E0(e,t){e.uniform1uiv(this.addr,t)}function w0(e,t){e.uniform2uiv(this.addr,t)}function T0(e,t){e.uniform3uiv(this.addr,t)}function A0(e,t){e.uniform4uiv(this.addr,t)}function C0(e,t,n){let i=this.cache,s=t.length,r=Ja(n,s);if(!Ot(i,r))e.uniform1iv(this.addr,r),Bt(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||nu,r[a])}function R0(e,t,n){let i=this.cache,s=t.length,r=Ja(n,s);if(!Ot(i,r))e.uniform1iv(this.addr,r),Bt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||su,r[a])}function P0(e,t,n){let i=this.cache,s=t.length,r=Ja(n,s);if(!Ot(i,r))e.uniform1iv(this.addr,r),Bt(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||ru,r[a])}function I0(e,t,n){let i=this.cache,s=t.length,r=Ja(n,s);if(!Ot(i,r))e.uniform1iv(this.addr,r),Bt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||iu,r[a])}function L0(e){switch(e){case 5126:return f0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return y0;case 35675:return _0;case 35676:return v0;case 5124:case 35670:return x0;case 35667:case 35671:return b0;case 35668:case 35672:return S0;case 35669:case 35673:return M0;case 5125:return E0;case 36294:return w0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return I0}}class au{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u0(t.type)}}class ou{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L0(t.type)}}class lu{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var yc=/(\w+)(\])?(\[|\.)?/g;function Vd(e,t){e.seq.push(t),e.map[t.id]=t}function D0(e,t,n){let i=e.name,s=i.length;yc.lastIndex=0;while(!0){let r=yc.exec(i),a=yc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Vd(n,c===void 0?new au(o,e,t):new ou(o,e,t));break}else{let h=n.map[o];if(h===void 0)h=new lu(o),Vd(n,h);n=h}}}class _r{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);D0(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Xd(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var N0=37297,U0=0;function F0(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var qd=new Ye;function k0(e){ct._getMatrix(qd,ct.workingColorSpace,e);let t=`mat3( ${qd.elements.map((n)=>n.toFixed(4))} )`;switch(ct.getTransfer(e)){case Bl:return[t,"LinearTransferOETF"];case St:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function $d(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+F0(e.getShaderSource(t),o)}else return r}function O0(e,t){let n=k0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function B0(e,t){let n;switch(t){case Jh:n="Linear";break;case Kh:n="Reinhard";break;case Qh:n="Cineon";break;case Ta:n="ACESFilmic";break;case ed:n="AgX";break;case td:n="Neutral";break;case jh:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Za=new k;function z0(){ct.getLuminanceCoefficients(Za);let e=Za.x.toFixed(4),t=Za.y.toFixed(4),n=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function H0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function G0(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function W0(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function yr(e){return e!==""}function Yd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var V0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(e){return e.replace(V0,q0)}var X0=new Map;function q0(e,t){let n=Je[t];if(n===void 0){let i=X0.get(t);if(i!==void 0)n=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return _c(n)}var $0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(e){return e.replace($0,Y0)}function Y0(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kd(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function Z0(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===tl)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===Th)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===In)t="SHADOWMAP_TYPE_VSM";return t}function J0(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case us:case Ci:t="ENVMAP_TYPE_CUBE";break;case er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function K0(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Ci:t="ENVMAP_MODE_REFRACTION";break}return t}function Q0(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case $h:t="ENVMAP_BLENDING_MULTIPLY";break;case Yh:t="ENVMAP_BLENDING_MIX";break;case Zh:t="ENVMAP_BLENDING_ADD";break}return t}function j0(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function ey(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Z0(n),c=J0(n),d=K0(n),h=Q0(n),f=j0(n),m=H0(n),b=G0(r),y=s.createProgram(),u,p,P=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(yr).join(`
`),u.length>0)u+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(yr).join(`
`),p.length>0)p+=`
`}else u=[Kd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),p=[Kd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==qn?"#define TONE_MAPPING":"",n.toneMapping!==qn?Je.tonemapping_pars_fragment:"",n.toneMapping!==qn?B0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,O0("linearToOutputTexel",n.outputColorSpace),z0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(yr).join(`
`);if(a=_c(a),a=Yd(a,n),a=Zd(a,n),o=_c(o),o=Yd(o,n),o=Zd(o,n),a=Jd(a),o=Jd(o),n.isRawShaderMaterial!==!0)P=`#version 300 es
`,u=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,p=["#define varying in",n.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let S=P+u+a,T=P+p+o,U=Xd(s,s.VERTEX_SHADER,S),C=Xd(s,s.FRAGMENT_SHADER,T);if(s.attachShader(y,U),s.attachShader(y,C),n.index0AttributeName!==void 0)s.bindAttribLocation(y,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(y,0,"position");s.linkProgram(y);function L(R){if(e.debug.checkShaderErrors){let H=s.getProgramInfoLog(y)||"",Y=s.getShaderInfoLog(U)||"",W=s.getShaderInfoLog(C)||"",te=H.trim(),Z=Y.trim(),re=W.trim(),X=!0,fe=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,y,U,C);else{let _e=$d(s,U,"vertex"),He=$d(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+te+`
`+_e+`
`+He)}else if(te!=="")console.warn("THREE.WebGLProgram: Program Info Log:",te);else if(Z===""||re==="")fe=!1;if(fe)R.diagnostics={runnable:X,programLog:te,vertexShader:{log:Z,prefix:u},fragmentShader:{log:re,prefix:p}}}s.deleteShader(U),s.deleteShader(C),G=new _r(s,y),E=W0(s,y)}let G;this.getUniforms=function(){if(G===void 0)L(this);return G};let E;this.getAttributes=function(){if(E===void 0)L(this);return E};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=s.getProgramParameter(y,N0);return M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=U0++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=U,this.fragmentShader=C,this}var ty=0;class cu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new hu(e),t.set(e,n);return n}}class hu{constructor(e){this.id=ty++,this.code=e,this.usedTimes=0}}function ny(e,t,n,i,s,r,a){let o=new cr,l=new cu,c=new Set,d=[],{logarithmicDepthBuffer:h,vertexTextures:f,precision:m}=s,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){if(c.add(E),E===0)return"uv";return`uv${E}`}function u(E,M,R,H,Y){let W=H.fog,te=Y.geometry,Z=E.isMeshStandardMaterial?H.environment:null,re=(E.isMeshStandardMaterial?n:t).get(E.envMap||Z),X=!!re&&re.mapping===er?re.image.height:null,fe=b[E.type];if(E.precision!==null){if(m=s.getMaxPrecision(E.precision),m!==E.precision)console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead.")}let _e=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,He=_e!==void 0?_e.length:0,tt=0;if(te.morphAttributes.position!==void 0)tt=1;if(te.morphAttributes.normal!==void 0)tt=2;if(te.morphAttributes.color!==void 0)tt=3;let Tt,st,J,ue;if(fe){let ht=Nn[fe];Tt=ht.vertexShader,st=ht.fragmentShader}else Tt=E.vertexShader,st=E.fragmentShader,l.update(E),J=l.getVertexShaderID(E),ue=l.getFragmentShaderID(E);let le=e.getRenderTarget(),Ie=e.state.buffers.depth.getReversed(),Xe=Y.isInstancedMesh===!0,Ge=Y.isBatchedMesh===!0,Pt=!!E.map,A=!!E.matcap,_t=!!re,qe=!!E.aoMap,Ue=!!E.lightMap,we=!!E.bumpMap,vt=!!E.normalMap,Ne=!!E.displacementMap,ke=!!E.emissiveMap,Rt=!!E.metalnessMap,Dt=!!E.roughnessMap,At=E.anisotropy>0,w=E.clearcoat>0,g=E.dispersion>0,O=E.iridescence>0,K=E.sheen>0,ie=E.transmission>0,q=At&&!!E.anisotropyMap,xe=w&&!!E.clearcoatMap,oe=w&&!!E.clearcoatNormalMap,Te=w&&!!E.clearcoatRoughnessMap,Oe=O&&!!E.iridescenceMap,ae=O&&!!E.iridescenceThicknessMap,de=K&&!!E.sheenColorMap,Le=K&&!!E.sheenRoughnessMap,Ce=!!E.specularMap,ge=!!E.specularColorMap,$e=!!E.specularIntensityMap,I=ie&&!!E.transmissionMap,pe=ie&&!!E.thicknessMap,ce=!!E.gradientMap,be=!!E.alphaMap,ne=E.alphaTest>0,ee=!!E.alphaHash,Se=!!E.extensions,We=qn;if(E.toneMapped){if(le===null||le.isXRRenderTarget===!0)We=e.toneMapping}let at={shaderID:fe,shaderType:E.type,shaderName:E.name,vertexShader:Tt,fragmentShader:st,defines:E.defines,customVertexShaderID:J,customFragmentShaderID:ue,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:Ge,batchingColor:Ge&&Y._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&Y.instanceColor!==null,instancingMorph:Xe&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?e.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:rr,alphaToCoverage:!!E.alphaToCoverage,map:Pt,matcap:A,envMap:_t,envMapMode:_t&&re.mapping,envMapCubeUVHeight:X,aoMap:qe,lightMap:Ue,bumpMap:we,normalMap:vt,displacementMap:f&&Ne,emissiveMap:ke,normalMapObjectSpace:vt&&E.normalMapType===gd,normalMapTangentSpace:vt&&E.normalMapType===md,metalnessMap:Rt,roughnessMap:Dt,anisotropy:At,anisotropyMap:q,clearcoat:w,clearcoatMap:xe,clearcoatNormalMap:oe,clearcoatRoughnessMap:Te,dispersion:g,iridescence:O,iridescenceMap:Oe,iridescenceThicknessMap:ae,sheen:K,sheenColorMap:de,sheenRoughnessMap:Le,specularMap:Ce,specularColorMap:ge,specularIntensityMap:$e,transmission:ie,transmissionMap:I,thicknessMap:pe,gradientMap:ce,opaque:E.transparent===!1&&E.blending===Qs&&E.alphaToCoverage===!1,alphaMap:be,alphaTest:ne,alphaHash:ee,combine:E.combine,mapUv:Pt&&y(E.map.channel),aoMapUv:qe&&y(E.aoMap.channel),lightMapUv:Ue&&y(E.lightMap.channel),bumpMapUv:we&&y(E.bumpMap.channel),normalMapUv:vt&&y(E.normalMap.channel),displacementMapUv:Ne&&y(E.displacementMap.channel),emissiveMapUv:ke&&y(E.emissiveMap.channel),metalnessMapUv:Rt&&y(E.metalnessMap.channel),roughnessMapUv:Dt&&y(E.roughnessMap.channel),anisotropyMapUv:q&&y(E.anisotropyMap.channel),clearcoatMapUv:xe&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:oe&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:de&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Le&&y(E.sheenRoughnessMap.channel),specularMapUv:Ce&&y(E.specularMap.channel),specularColorMapUv:ge&&y(E.specularColorMap.channel),specularIntensityMapUv:$e&&y(E.specularIntensityMap.channel),transmissionMapUv:I&&y(E.transmissionMap.channel),thicknessMapUv:pe&&y(E.thicknessMap.channel),alphaMapUv:be&&y(E.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(vt||At),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!te.attributes.uv&&(Pt||be),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ie,skinning:Y.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:He,morphTextureStride:tt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:We,decodeVideoTexture:Pt&&E.map.isVideoTexture===!0&&ct.getTransfer(E.map.colorSpace)===St,decodeVideoTextureEmissive:ke&&E.emissiveMap.isVideoTexture===!0&&ct.getTransfer(E.emissiveMap.colorSpace)===St,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===rn,flipSided:E.side===un,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Se&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&E.extensions.multiDraw===!0||Ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function p(E){let M=[];if(E.shaderID)M.push(E.shaderID);else M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID);if(E.defines!==void 0)for(let R in E.defines)M.push(R),M.push(E.defines[R]);if(E.isRawShaderMaterial===!1)P(M,E),S(M,E),M.push(e.outputColorSpace);return M.push(E.customProgramCacheKey),M.join()}function P(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function S(E,M){if(o.disableAll(),M.supportsVertexTextures)o.enable(0);if(M.instancing)o.enable(1);if(M.instancingColor)o.enable(2);if(M.instancingMorph)o.enable(3);if(M.matcap)o.enable(4);if(M.envMap)o.enable(5);if(M.normalMapObjectSpace)o.enable(6);if(M.normalMapTangentSpace)o.enable(7);if(M.clearcoat)o.enable(8);if(M.iridescence)o.enable(9);if(M.alphaTest)o.enable(10);if(M.vertexColors)o.enable(11);if(M.vertexAlphas)o.enable(12);if(M.vertexUv1s)o.enable(13);if(M.vertexUv2s)o.enable(14);if(M.vertexUv3s)o.enable(15);if(M.vertexTangents)o.enable(16);if(M.anisotropy)o.enable(17);if(M.alphaHash)o.enable(18);if(M.batching)o.enable(19);if(M.dispersion)o.enable(20);if(M.batchingColor)o.enable(21);if(M.gradientMap)o.enable(22);if(E.push(o.mask),o.disableAll(),M.fog)o.enable(0);if(M.useFog)o.enable(1);if(M.flatShading)o.enable(2);if(M.logarithmicDepthBuffer)o.enable(3);if(M.reversedDepthBuffer)o.enable(4);if(M.skinning)o.enable(5);if(M.morphTargets)o.enable(6);if(M.morphNormals)o.enable(7);if(M.morphColors)o.enable(8);if(M.premultipliedAlpha)o.enable(9);if(M.shadowMapEnabled)o.enable(10);if(M.doubleSided)o.enable(11);if(M.flipSided)o.enable(12);if(M.useDepthPacking)o.enable(13);if(M.dithering)o.enable(14);if(M.transmission)o.enable(15);if(M.sheen)o.enable(16);if(M.opaque)o.enable(17);if(M.pointsUvs)o.enable(18);if(M.decodeVideoTexture)o.enable(19);if(M.decodeVideoTextureEmissive)o.enable(20);if(M.alphaToCoverage)o.enable(21);E.push(o.mask)}function T(E){let M=b[E.type],R;if(M){let H=Nn[M];R=Ad.clone(H.uniforms)}else R=E.uniforms;return R}function U(E,M){let R;for(let H=0,Y=d.length;H<Y;H++){let W=d[H];if(W.cacheKey===M){R=W,++R.usedTimes;break}}if(R===void 0)R=new ey(e,M,E,r),d.push(R);return R}function C(E){if(--E.usedTimes===0){let M=d.indexOf(E);d[M]=d[d.length-1],d.pop(),E.destroy()}}function L(E){l.remove(E)}function G(){l.dispose()}return{getParameters:u,getProgramCacheKey:p,getUniforms:T,acquireProgram:U,releaseProgram:C,releaseShaderCache:L,programs:d,dispose:G}}function iy(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function sy(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Qd(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function jd(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h,f,m,b,y,u){let p=e[t];if(p===void 0)p={id:h.id,object:h,geometry:f,material:m,groupOrder:b,renderOrder:h.renderOrder,z:y,group:u},e[t]=p;else p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=b,p.renderOrder=h.renderOrder,p.z=y,p.group=u;return t++,p}function o(h,f,m,b,y,u){let p=a(h,f,m,b,y,u);if(m.transmission>0)i.push(p);else if(m.transparent===!0)s.push(p);else n.push(p)}function l(h,f,m,b,y,u){let p=a(h,f,m,b,y,u);if(m.transmission>0)i.unshift(p);else if(m.transparent===!0)s.unshift(p);else n.unshift(p)}function c(h,f){if(n.length>1)n.sort(h||sy);if(i.length>1)i.sort(f||Qd);if(s.length>1)s.sort(f||Qd)}function d(){for(let h=t,f=e.length;h<f;h++){let m=e[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:d,sort:c}}function ry(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new jd,e.set(i,[a]);else if(s>=r.length)a=new jd,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function ay(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new k,color:new et};break;case"SpotLight":n={position:new k,direction:new k,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new et,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new et,groundColor:new et};break;case"RectAreaLight":n={color:new et,position:new k,halfWidth:new k,halfHeight:new k};break}return e[t.id]=n,n}}}function oy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var ly=0;function cy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function hy(e){let t=new ay,n=oy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new wt,a=new wt;function o(c){let d=0,h=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,b=0,y=0,u=0,p=0,P=0,S=0,T=0,U=0,C=0,L=0;c.sort(cy);for(let E=0,M=c.length;E<M;E++){let R=c[E],{color:H,intensity:Y,distance:W}=R,te=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=H.r*Y,h+=H.g*Y,f+=H.b*Y;else if(R.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(R.sh.coefficients[Z],Y);L++}else if(R.isDirectionalLight){let Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let re=R.shadow,X=n.get(R);X.shadowIntensity=re.intensity,X.shadowBias=re.bias,X.shadowNormalBias=re.normalBias,X.shadowRadius=re.radius,X.shadowMapSize=re.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=te,i.directionalShadowMatrix[m]=R.shadow.matrix,P++}i.directional[m]=Z,m++}else if(R.isSpotLight){let Z=t.get(R);Z.position.setFromMatrixPosition(R.matrixWorld),Z.color.copy(H).multiplyScalar(Y),Z.distance=W,Z.coneCos=Math.cos(R.angle),Z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Z.decay=R.decay,i.spot[y]=Z;let re=R.shadow;if(R.map){if(i.spotLightMap[U]=R.map,U++,re.updateMatrices(R),R.castShadow)C++}if(i.spotLightMatrix[y]=re.matrix,R.castShadow){let X=n.get(R);X.shadowIntensity=re.intensity,X.shadowBias=re.bias,X.shadowNormalBias=re.normalBias,X.shadowRadius=re.radius,X.shadowMapSize=re.mapSize,i.spotShadow[y]=X,i.spotShadowMap[y]=te,T++}y++}else if(R.isRectAreaLight){let Z=t.get(R);Z.color.copy(H).multiplyScalar(Y),Z.halfWidth.set(R.width*0.5,0,0),Z.halfHeight.set(0,R.height*0.5,0),i.rectArea[u]=Z,u++}else if(R.isPointLight){let Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),Z.distance=R.distance,Z.decay=R.decay,R.castShadow){let re=R.shadow,X=n.get(R);X.shadowIntensity=re.intensity,X.shadowBias=re.bias,X.shadowNormalBias=re.normalBias,X.shadowRadius=re.radius,X.shadowMapSize=re.mapSize,X.shadowCameraNear=re.camera.near,X.shadowCameraFar=re.camera.far,i.pointShadow[b]=X,i.pointShadowMap[b]=te,i.pointShadowMatrix[b]=R.shadow.matrix,S++}i.point[b]=Z,b++}else if(R.isHemisphereLight){let Z=t.get(R);Z.skyColor.copy(R.color).multiplyScalar(Y),Z.groundColor.copy(R.groundColor).multiplyScalar(Y),i.hemi[p]=Z,p++}}if(u>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2;else i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2;i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;let G=i.hash;if(G.directionalLength!==m||G.pointLength!==b||G.spotLength!==y||G.rectAreaLength!==u||G.hemiLength!==p||G.numDirectionalShadows!==P||G.numPointShadows!==S||G.numSpotShadows!==T||G.numSpotMaps!==U||G.numLightProbes!==L)i.directional.length=m,i.spot.length=y,i.rectArea.length=u,i.point.length=b,i.hemi.length=p,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=P,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=T+U-C,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=L,G.directionalLength=m,G.pointLength=b,G.spotLength=y,G.rectAreaLength=u,G.hemiLength=p,G.numDirectionalShadows=P,G.numPointShadows=S,G.numSpotShadows=T,G.numSpotMaps=U,G.numLightProbes=L,i.version=ly++}function l(c,d){let h=0,f=0,m=0,b=0,y=0,u=d.matrixWorldInverse;for(let p=0,P=c.length;p<P;p++){let S=c[p];if(S.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),h++}else if(S.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(u),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),m++}else if(S.isRectAreaLight){let T=i.rectArea[b];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(u),a.identity(),r.copy(S.matrixWorld),r.premultiply(u),a.extractRotation(r),T.halfWidth.set(S.width*0.5,0,0),T.halfHeight.set(0,S.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(S.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(u),f++}else if(S.isHemisphereLight){let T=i.hemi[y];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(u),y++}}}return{setup:o,setupView:l,state:i}}function eu(e){let t=new hy(e),n=[],i=[];function s(d){c.camera=d,n.length=0,i.length=0}function r(d){n.push(d)}function a(d){i.push(d)}function o(){t.setup(n)}function l(d){t.setupView(n,d)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function dy(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new eu(e),t.set(s,[o]);else if(r>=a.length)o=new eu(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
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
}`;function py(e,t,n){let i=new ur,s=new nt,r=new nt,a=new pt,o=new Jl({depthPacking:pd}),l=new Kl,c={},d=n.maxTextureSize,h={[hs]:un,[un]:hs,[rn]:rn},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:uy,fragmentShader:fy}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let b=new en;b.setAttribute("position",new sn(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new Ve(b,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tl;let p=this.type;this.render=function(C,L,G){if(u.enabled===!1)return;if(u.autoUpdate===!1&&u.needsUpdate===!1)return;if(C.length===0)return;let E=e.getRenderTarget(),M=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),H=e.state;if(H.setBlending(li),H.buffers.depth.getReversed()===!0)H.buffers.color.setClear(0,0,0,0);else H.buffers.color.setClear(1,1,1,1);H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Y=p!==In&&this.type===In,W=p===In&&this.type!==In;for(let te=0,Z=C.length;te<Z;te++){let re=C[te],X=re.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let fe=X.getFrameExtents();if(s.multiply(fe),r.copy(X.mapSize),s.x>d||s.y>d){if(s.x>d)r.x=Math.floor(d/fe.x),s.x=r.x*fe.x,X.mapSize.x=r.x;if(s.y>d)r.y=Math.floor(d/fe.y),s.y=r.y*fe.y,X.mapSize.y=r.y}if(X.map===null||Y===!0||W===!0){let He=this.type!==In?{minFilter:ps,magFilter:ps}:{};if(X.map!==null)X.map.dispose();X.map=new $n(s.x,s.y,He),X.map.texture.name=re.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();let _e=X.getViewportCount();for(let He=0;He<_e;He++){let tt=X.getViewport(He);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),H.viewport(a),X.updateMatrices(re,He),i=X.getFrustum(),T(L,G,X.camera,re,this.type)}if(X.isPointLightShadow!==!0&&this.type===In)P(X,G);X.needsUpdate=!1}p=this.type,u.needsUpdate=!1,e.setRenderTarget(E,M,R)};function P(C,L){let G=t.update(y);if(f.defines.VSM_SAMPLES!==C.blurSamples)f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new $n(s.x,s.y);f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(L,null,G,f,y,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(L,null,G,m,y,null)}function S(C,L,G,E){let M=null,R=G.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)M=R;else if(M=G.isPointLight===!0?l:o,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let H=M.uuid,Y=L.uuid,W=c[H];if(W===void 0)W={},c[H]=W;let te=W[Y];if(te===void 0)te=M.clone(),W[Y]=te,L.addEventListener("dispose",U);M=te}if(M.visible=L.visible,M.wireframe=L.wireframe,E===In)M.side=L.shadowSide!==null?L.shadowSide:L.side;else M.side=L.shadowSide!==null?L.shadowSide:h[L.side];if(M.alphaMap=L.alphaMap,M.alphaTest=L.alphaToCoverage===!0?0.5:L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,G.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=e.properties.get(M);H.light=G}return M}function T(C,L,G,E,M){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&M===In)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld);let Y=t.update(C),W=C.material;if(Array.isArray(W)){let te=Y.groups;for(let Z=0,re=te.length;Z<re;Z++){let X=te[Z],fe=W[X.materialIndex];if(fe&&fe.visible){let _e=S(C,fe,E,M);C.onBeforeShadow(e,C,L,G,Y,_e,X),e.renderBufferDirect(G,null,Y,_e,C,X),C.onAfterShadow(e,C,L,G,Y,_e,X)}}}else if(W.visible){let te=S(C,W,E,M);C.onBeforeShadow(e,C,L,G,Y,te,null),e.renderBufferDirect(G,null,Y,te,C,null),C.onAfterShadow(e,C,L,G,Y,te,null)}}}let H=C.children;for(let Y=0,W=H.length;Y<W;Y++)T(H[Y],L,G,E,M)}function U(C){C.target.removeEventListener("dispose",U);for(let G in c){let E=c[G],M=C.target.uuid;if(M in E)E[M].dispose(),delete E[M]}}}var my={[va]:xa,[ba]:Ea,[Sa]:wa,[js]:Ma,[xa]:va,[Ea]:ba,[wa]:Sa,[Ma]:js};function gy(e,t){function n(){let I=!1,pe=new pt,ce=null,be=new pt(0,0,0,0);return{setMask:function(ne){if(ce!==ne&&!I)e.colorMask(ne,ne,ne,ne),ce=ne},setLocked:function(ne){I=ne},setClear:function(ne,ee,Se,We,at){if(at===!0)ne*=We,ee*=We,Se*=We;if(pe.set(ne,ee,Se,We),be.equals(pe)===!1)e.clearColor(ne,ee,Se,We),be.copy(pe)},reset:function(){I=!1,ce=null,be.set(-1,0,0,0)}}}function i(){let I=!1,pe=!1,ce=null,be=null,ne=null;return{setReversed:function(ee){if(pe!==ee){let Se=t.get("EXT_clip_control");if(ee)Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT);else Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT);pe=ee;let We=ne;ne=null,this.setClear(We)}},getReversed:function(){return pe},setTest:function(ee){if(ee)le(e.DEPTH_TEST);else Ie(e.DEPTH_TEST)},setMask:function(ee){if(ce!==ee&&!I)e.depthMask(ee),ce=ee},setFunc:function(ee){if(pe)ee=my[ee];if(be!==ee){switch(ee){case va:e.depthFunc(e.NEVER);break;case xa:e.depthFunc(e.ALWAYS);break;case ba:e.depthFunc(e.LESS);break;case js:e.depthFunc(e.LEQUAL);break;case Sa:e.depthFunc(e.EQUAL);break;case Ma:e.depthFunc(e.GEQUAL);break;case Ea:e.depthFunc(e.GREATER);break;case wa:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}be=ee}},setLocked:function(ee){I=ee},setClear:function(ee){if(ne!==ee){if(pe)ee=1-ee;e.clearDepth(ee),ne=ee}},reset:function(){I=!1,ce=null,be=null,ne=null,pe=!1}}}function s(){let I=!1,pe=null,ce=null,be=null,ne=null,ee=null,Se=null,We=null,at=null;return{setTest:function(ht){if(!I)if(ht)le(e.STENCIL_TEST);else Ie(e.STENCIL_TEST)},setMask:function(ht){if(pe!==ht&&!I)e.stencilMask(ht),pe=ht},setFunc:function(ht,Wt,Nt){if(ce!==ht||be!==Wt||ne!==Nt)e.stencilFunc(ht,Wt,Nt),ce=ht,be=Wt,ne=Nt},setOp:function(ht,Wt,Nt){if(ee!==ht||Se!==Wt||We!==Nt)e.stencilOp(ht,Wt,Nt),ee=ht,Se=Wt,We=Nt},setLocked:function(ht){I=ht},setClear:function(ht){if(at!==ht)e.clearStencil(ht),at=ht},reset:function(){I=!1,pe=null,ce=null,be=null,ne=null,ee=null,Se=null,We=null,at=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,d={},h={},f=new WeakMap,m=[],b=null,y=!1,u=null,p=null,P=null,S=null,T=null,U=null,C=null,L=new et(0,0,0),G=0,E=!1,M=null,R=null,H=null,Y=null,W=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,re=0,X=e.getParameter(e.VERSION);if(X.indexOf("WebGL")!==-1)re=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=re>=1;else if(X.indexOf("OpenGL ES")!==-1)re=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=re>=2;let fe=null,_e={},He=e.getParameter(e.SCISSOR_BOX),tt=e.getParameter(e.VIEWPORT),Tt=new pt().fromArray(He),st=new pt().fromArray(tt);function J(I,pe,ce,be){let ne=new Uint8Array(4),ee=e.createTexture();e.bindTexture(I,ee),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Se=0;Se<ce;Se++)if(I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texImage3D(pe,0,e.RGBA,1,1,be,0,e.RGBA,e.UNSIGNED_BYTE,ne);else e.texImage2D(pe+Se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ne);return ee}let ue={};ue[e.TEXTURE_2D]=J(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=J(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=J(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=J(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(e.DEPTH_TEST),a.setFunc(js),we(!1),vt(el),le(e.CULL_FACE),qe(li);function le(I){if(d[I]!==!0)e.enable(I),d[I]=!0}function Ie(I){if(d[I]!==!1)e.disable(I),d[I]=!1}function Xe(I,pe){if(h[I]!==pe){if(e.bindFramebuffer(I,pe),h[I]=pe,I===e.DRAW_FRAMEBUFFER)h[e.FRAMEBUFFER]=pe;if(I===e.FRAMEBUFFER)h[e.DRAW_FRAMEBUFFER]=pe;return!0}return!1}function Ge(I,pe){let ce=m,be=!1;if(I){if(ce=f.get(pe),ce===void 0)ce=[],f.set(pe,ce);let ne=I.textures;if(ce.length!==ne.length||ce[0]!==e.COLOR_ATTACHMENT0){for(let ee=0,Se=ne.length;ee<Se;ee++)ce[ee]=e.COLOR_ATTACHMENT0+ee;ce.length=ne.length,be=!0}}else if(ce[0]!==e.BACK)ce[0]=e.BACK,be=!0;if(be)e.drawBuffers(ce)}function Pt(I){if(b!==I)return e.useProgram(I),b=I,!0;return!1}let A={[ds]:e.FUNC_ADD,[Ch]:e.FUNC_SUBTRACT,[Rh]:e.FUNC_REVERSE_SUBTRACT};A[Ph]=e.MIN,A[Ih]=e.MAX;let _t={[Lh]:e.ZERO,[Dh]:e.ONE,[Nh]:e.SRC_COLOR,[Fh]:e.SRC_ALPHA,[Gh]:e.SRC_ALPHA_SATURATE,[zh]:e.DST_COLOR,[Oh]:e.DST_ALPHA,[Uh]:e.ONE_MINUS_SRC_COLOR,[kh]:e.ONE_MINUS_SRC_ALPHA,[Hh]:e.ONE_MINUS_DST_COLOR,[Bh]:e.ONE_MINUS_DST_ALPHA,[Wh]:e.CONSTANT_COLOR,[Vh]:e.ONE_MINUS_CONSTANT_COLOR,[Xh]:e.CONSTANT_ALPHA,[qh]:e.ONE_MINUS_CONSTANT_ALPHA};function qe(I,pe,ce,be,ne,ee,Se,We,at,ht){if(I===li){if(y===!0)Ie(e.BLEND),y=!1;return}if(y===!1)le(e.BLEND),y=!0;if(I!==Ah){if(I!==u||ht!==E){if(p!==ds||T!==ds)e.blendEquation(e.FUNC_ADD),p=ds,T=ds;if(ht)switch(I){case Qs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case nl:e.blendFunc(e.ONE,e.ONE);break;case il:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case sl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Qs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case nl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case il:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}P=null,S=null,U=null,C=null,L.set(0,0,0),G=0,u=I,E=ht}return}if(ne=ne||pe,ee=ee||ce,Se=Se||be,pe!==p||ne!==T)e.blendEquationSeparate(A[pe],A[ne]),p=pe,T=ne;if(ce!==P||be!==S||ee!==U||Se!==C)e.blendFuncSeparate(_t[ce],_t[be],_t[ee],_t[Se]),P=ce,S=be,U=ee,C=Se;if(We.equals(L)===!1||at!==G)e.blendColor(We.r,We.g,We.b,at),L.copy(We),G=at;u=I,E=!1}function Ue(I,pe){I.side===rn?Ie(e.CULL_FACE):le(e.CULL_FACE);let ce=I.side===un;if(pe)ce=!ce;we(ce),I.blending===Qs&&I.transparent===!1?qe(li):qe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let be=I.stencilWrite;if(o.setTest(be),be)o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass);ke(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function we(I){if(M!==I){if(I)e.frontFace(e.CW);else e.frontFace(e.CCW);M=I}}function vt(I){if(I!==Eh){if(le(e.CULL_FACE),I!==R)if(I===el)e.cullFace(e.BACK);else if(I===wh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ie(e.CULL_FACE);R=I}function Ne(I){if(I!==H){if(Z)e.lineWidth(I);H=I}}function ke(I,pe,ce){if(I){if(le(e.POLYGON_OFFSET_FILL),Y!==pe||W!==ce)e.polygonOffset(pe,ce),Y=pe,W=ce}else Ie(e.POLYGON_OFFSET_FILL)}function Rt(I){if(I)le(e.SCISSOR_TEST);else Ie(e.SCISSOR_TEST)}function Dt(I){if(I===void 0)I=e.TEXTURE0+te-1;if(fe!==I)e.activeTexture(I),fe=I}function At(I,pe,ce){if(ce===void 0)if(fe===null)ce=e.TEXTURE0+te-1;else ce=fe;let be=_e[ce];if(be===void 0)be={type:void 0,texture:void 0},_e[ce]=be;if(be.type!==I||be.texture!==pe){if(fe!==ce)e.activeTexture(ce),fe=ce;e.bindTexture(I,pe||ue[I]),be.type=I,be.texture=pe}}function w(){let I=_e[fe];if(I!==void 0&&I.type!==void 0)e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0}function g(){try{e.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{e.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{e.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{e.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{e.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{e.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{e.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Oe(){try{e.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{e.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function de(I){if(Tt.equals(I)===!1)e.scissor(I.x,I.y,I.z,I.w),Tt.copy(I)}function Le(I){if(st.equals(I)===!1)e.viewport(I.x,I.y,I.z,I.w),st.copy(I)}function Ce(I,pe){let ce=c.get(pe);if(ce===void 0)ce=new WeakMap,c.set(pe,ce);let be=ce.get(I);if(be===void 0)be=e.getUniformBlockIndex(pe,I.name),ce.set(I,be)}function ge(I,pe){let be=c.get(pe).get(I);if(l.get(pe)!==be)e.uniformBlockBinding(pe,be,I.__bindingPointIndex),l.set(pe,be)}function $e(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},fe=null,_e={},h={},f=new WeakMap,m=[],b=null,y=!1,u=null,p=null,P=null,S=null,T=null,U=null,C=null,L=new et(0,0,0),G=0,E=!1,M=null,R=null,H=null,Y=null,W=null,Tt.set(0,0,e.canvas.width,e.canvas.height),st.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Ie,bindFramebuffer:Xe,drawBuffers:Ge,useProgram:Pt,setBlending:qe,setMaterial:Ue,setFlipSided:we,setCullFace:vt,setLineWidth:Ne,setPolygonOffset:ke,setScissorTest:Rt,activeTexture:Dt,bindTexture:At,unbindTexture:w,compressedTexImage2D:g,compressedTexImage3D:O,texImage2D:Oe,texImage3D:ae,updateUBOMapping:Ce,uniformBlockBinding:ge,texStorage2D:oe,texStorage3D:Te,texSubImage2D:K,texSubImage3D:ie,compressedTexSubImage2D:q,compressedTexSubImage3D:xe,scissor:de,viewport:Le,reset:$e}}function yy(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,d=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function b(w,g){return m?new OffscreenCanvas(w,g):Ks("canvas")}function y(w,g,O){let K=1,ie=At(w);if(ie.width>O||ie.height>O)K=O/Math.max(ie.width,ie.height);if(K<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let q=Math.floor(K*ie.width),xe=Math.floor(K*ie.height);if(h===void 0)h=b(q,xe);let oe=g?b(q,xe):h;return oe.width=q,oe.height=xe,oe.getContext("2d").drawImage(w,0,0,q,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+q+"x"+xe+")."),oe}else{if("data"in w)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+").");return w}return w}function u(w){return w.generateMipmaps}function p(w){e.generateMipmap(w)}function P(w){if(w.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function S(w,g,O,K,ie=!1){if(w!==null){if(e[w]!==void 0)return e[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let q=g;if(g===e.RED){if(O===e.FLOAT)q=e.R32F;if(O===e.HALF_FLOAT)q=e.R16F;if(O===e.UNSIGNED_BYTE)q=e.R8}if(g===e.RED_INTEGER){if(O===e.UNSIGNED_BYTE)q=e.R8UI;if(O===e.UNSIGNED_SHORT)q=e.R16UI;if(O===e.UNSIGNED_INT)q=e.R32UI;if(O===e.BYTE)q=e.R8I;if(O===e.SHORT)q=e.R16I;if(O===e.INT)q=e.R32I}if(g===e.RG){if(O===e.FLOAT)q=e.RG32F;if(O===e.HALF_FLOAT)q=e.RG16F;if(O===e.UNSIGNED_BYTE)q=e.RG8}if(g===e.RG_INTEGER){if(O===e.UNSIGNED_BYTE)q=e.RG8UI;if(O===e.UNSIGNED_SHORT)q=e.RG16UI;if(O===e.UNSIGNED_INT)q=e.RG32UI;if(O===e.BYTE)q=e.RG8I;if(O===e.SHORT)q=e.RG16I;if(O===e.INT)q=e.RG32I}if(g===e.RGB_INTEGER){if(O===e.UNSIGNED_BYTE)q=e.RGB8UI;if(O===e.UNSIGNED_SHORT)q=e.RGB16UI;if(O===e.UNSIGNED_INT)q=e.RGB32UI;if(O===e.BYTE)q=e.RGB8I;if(O===e.SHORT)q=e.RGB16I;if(O===e.INT)q=e.RGB32I}if(g===e.RGBA_INTEGER){if(O===e.UNSIGNED_BYTE)q=e.RGBA8UI;if(O===e.UNSIGNED_SHORT)q=e.RGBA16UI;if(O===e.UNSIGNED_INT)q=e.RGBA32UI;if(O===e.BYTE)q=e.RGBA8I;if(O===e.SHORT)q=e.RGBA16I;if(O===e.INT)q=e.RGBA32I}if(g===e.RGB){if(O===e.UNSIGNED_INT_5_9_9_9_REV)q=e.RGB9_E5;if(O===e.UNSIGNED_INT_10F_11F_11F_REV)q=e.R11F_G11F_B10F}if(g===e.RGBA){let xe=ie?Bl:ct.getTransfer(K);if(O===e.FLOAT)q=e.RGBA32F;if(O===e.HALF_FLOAT)q=e.RGBA16F;if(O===e.UNSIGNED_BYTE)q=xe===St?e.SRGB8_ALPHA8:e.RGBA8;if(O===e.UNSIGNED_SHORT_4_4_4_4)q=e.RGBA4;if(O===e.UNSIGNED_SHORT_5_5_5_1)q=e.RGB5_A1}if(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)t.get("EXT_color_buffer_float");return q}function T(w,g){let O;if(w){if(g===null||g===gs||g===ys)O=e.DEPTH24_STENCIL8;else if(g===hi)O=e.DEPTH32F_STENCIL8;else if(g===nr)O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===gs||g===ys)O=e.DEPTH_COMPONENT24;else if(g===hi)O=e.DEPTH_COMPONENT32F;else if(g===nr)O=e.DEPTH_COMPONENT16;return O}function U(w,g){if(u(w)===!0||w.isFramebufferTexture&&w.minFilter!==ps&&w.minFilter!==Ri)return Math.log2(Math.max(g.width,g.height))+1;else if(w.mipmaps!==void 0&&w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return g.mipmaps.length;else return 1}function C(w){let g=w.target;if(g.removeEventListener("dispose",C),G(g),g.isVideoTexture)d.delete(g)}function L(w){let g=w.target;g.removeEventListener("dispose",L),M(g)}function G(w){let g=i.get(w);if(g.__webglInit===void 0)return;let O=w.source,K=f.get(O);if(K){let ie=K[g.__cacheKey];if(ie.usedTimes--,ie.usedTimes===0)E(w);if(Object.keys(K).length===0)f.delete(O)}i.remove(w)}function E(w){let g=i.get(w);e.deleteTexture(g.__webglTexture);let O=w.source,K=f.get(O);delete K[g.__cacheKey],a.memory.textures--}function M(w){let g=i.get(w);if(w.depthTexture)w.depthTexture.dispose(),i.remove(w.depthTexture);if(w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(g.__webglFramebuffer[K]))for(let ie=0;ie<g.__webglFramebuffer[K].length;ie++)e.deleteFramebuffer(g.__webglFramebuffer[K][ie]);else e.deleteFramebuffer(g.__webglFramebuffer[K]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[K])}else{if(Array.isArray(g.__webglFramebuffer))for(let K=0;K<g.__webglFramebuffer.length;K++)e.deleteFramebuffer(g.__webglFramebuffer[K]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let K=0;K<g.__webglColorRenderbuffer.length;K++)if(g.__webglColorRenderbuffer[K])e.deleteRenderbuffer(g.__webglColorRenderbuffer[K])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let O=w.textures;for(let K=0,ie=O.length;K<ie;K++){let q=i.get(O[K]);if(q.__webglTexture)e.deleteTexture(q.__webglTexture),a.memory.textures--;i.remove(O[K])}i.remove(w)}let R=0;function H(){R=0}function Y(){let w=R;if(w>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures);return R+=1,w}function W(w){let g=[];return g.push(w.wrapS),g.push(w.wrapT),g.push(w.wrapR||0),g.push(w.magFilter),g.push(w.minFilter),g.push(w.anisotropy),g.push(w.internalFormat),g.push(w.format),g.push(w.type),g.push(w.generateMipmaps),g.push(w.premultiplyAlpha),g.push(w.flipY),g.push(w.unpackAlignment),g.push(w.colorSpace),g.join()}function te(w,g){let O=i.get(w);if(w.isVideoTexture)Rt(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let K=w.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(O,w,g);return}}else if(w.isExternalTexture)O.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+g)}function Z(w,g){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){ue(O,w,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+g)}function re(w,g){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){ue(O,w,g);return}n.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+g)}function X(w,g){let O=i.get(w);if(w.version>0&&O.__version!==w.version){le(O,w,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+g)}let fe={[nd]:e.REPEAT,[id]:e.CLAMP_TO_EDGE,[sd]:e.MIRRORED_REPEAT},_e={[ps]:e.NEAREST,[rd]:e.NEAREST_MIPMAP_NEAREST,[tr]:e.NEAREST_MIPMAP_LINEAR,[Ri]:e.LINEAR,[Ca]:e.LINEAR_MIPMAP_NEAREST,[ms]:e.LINEAR_MIPMAP_LINEAR},He={[yd]:e.NEVER,[Md]:e.ALWAYS,[_d]:e.LESS,[zl]:e.LEQUAL,[vd]:e.EQUAL,[Sd]:e.GEQUAL,[xd]:e.GREATER,[bd]:e.NOTEQUAL};function tt(w,g){if(g.type===hi&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Ri||g.magFilter===Ca||g.magFilter===tr||g.magFilter===ms||g.minFilter===Ri||g.minFilter===Ca||g.minFilter===tr||g.minFilter===ms))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(w,e.TEXTURE_WRAP_S,fe[g.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,fe[g.wrapT]),w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)e.texParameteri(w,e.TEXTURE_WRAP_R,fe[g.wrapR]);if(e.texParameteri(w,e.TEXTURE_MAG_FILTER,_e[g.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,_e[g.minFilter]),g.compareFunction)e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,He[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===ps)return;if(g.minFilter!==tr&&g.minFilter!==ms)return;if(g.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Tt(w,g){let O=!1;if(w.__webglInit===void 0)w.__webglInit=!0,g.addEventListener("dispose",C);let K=g.source,ie=f.get(K);if(ie===void 0)ie={},f.set(K,ie);let q=W(g);if(q!==w.__cacheKey){if(ie[q]===void 0)ie[q]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,O=!0;ie[q].usedTimes++;let xe=ie[w.__cacheKey];if(xe!==void 0){if(ie[w.__cacheKey].usedTimes--,xe.usedTimes===0)E(g)}w.__cacheKey=q,w.__webglTexture=ie[q].texture}return O}function st(w,g,O){return Math.floor(Math.floor(w/O)/g)}function J(w,g,O,K){let q=w.updateRanges;if(q.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,O,K,g.data);else{q.sort((ae,de)=>ae.start-de.start);let xe=0;for(let ae=1;ae<q.length;ae++){let de=q[xe],Le=q[ae],Ce=de.start+de.count,ge=st(Le.start,g.width,4),$e=st(de.start,g.width,4);if(Le.start<=Ce+1&&ge===$e&&st(Le.start+Le.count-1,g.width,4)===ge)de.count=Math.max(de.count,Le.start+Le.count-de.start);else++xe,q[xe]=Le}q.length=xe+1;let oe=e.getParameter(e.UNPACK_ROW_LENGTH),Te=e.getParameter(e.UNPACK_SKIP_PIXELS),Oe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let ae=0,de=q.length;ae<de;ae++){let Le=q[ae],Ce=Math.floor(Le.start/4),ge=Math.ceil(Le.count/4),$e=Ce%g.width,I=Math.floor(Ce/g.width),pe=ge,ce=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,$e),e.pixelStorei(e.UNPACK_SKIP_ROWS,I),n.texSubImage2D(e.TEXTURE_2D,0,$e,I,pe,1,O,K,g.data)}w.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,oe),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Te),e.pixelStorei(e.UNPACK_SKIP_ROWS,Oe)}}function ue(w,g,O){let K=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)K=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)K=e.TEXTURE_3D;let ie=Tt(w,g),q=g.source;n.bindTexture(K,w.__webglTexture,e.TEXTURE0+O);let xe=i.get(q);if(q.version!==xe.__version||ie===!0){n.activeTexture(e.TEXTURE0+O);let oe=ct.getPrimaries(ct.workingColorSpace),Te=g.colorSpace===Pi?null:ct.getPrimaries(g.colorSpace),Oe=g.colorSpace===Pi||oe===Te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ae=y(g.image,!1,s.maxTextureSize);ae=Dt(g,ae);let de=r.convert(g.format,g.colorSpace),Le=r.convert(g.type),Ce=S(g.internalFormat,de,Le,g.colorSpace,g.isVideoTexture);tt(K,g);let ge,$e=g.mipmaps,I=g.isVideoTexture!==!0,pe=xe.__version===void 0||ie===!0,ce=q.dataReady,be=U(g,ae);if(g.isDepthTexture){if(Ce=T(g.format===sr,g.type),pe)if(I)n.texStorage2D(e.TEXTURE_2D,1,Ce,ae.width,ae.height);else n.texImage2D(e.TEXTURE_2D,0,Ce,ae.width,ae.height,0,de,Le,null)}else if(g.isDataTexture)if($e.length>0){if(I&&pe)n.texStorage2D(e.TEXTURE_2D,be,Ce,$e[0].width,$e[0].height);for(let ne=0,ee=$e.length;ne<ee;ne++)if(ge=$e[ne],I){if(ce)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,ge.width,ge.height,de,Le,ge.data)}else n.texImage2D(e.TEXTURE_2D,ne,Ce,ge.width,ge.height,0,de,Le,ge.data);g.generateMipmaps=!1}else if(I){if(pe)n.texStorage2D(e.TEXTURE_2D,be,Ce,ae.width,ae.height);if(ce)J(g,ae,de,Le)}else n.texImage2D(e.TEXTURE_2D,0,Ce,ae.width,ae.height,0,de,Le,ae.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(I&&pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,be,Ce,$e[0].width,$e[0].height,ae.depth);for(let ne=0,ee=$e.length;ne<ee;ne++)if(ge=$e[ne],g.format!==Ln)if(de!==null)if(I){if(ce)if(g.layerUpdates.size>0){let Se=dc(ge.width,ge.height,g.format,g.type);for(let We of g.layerUpdates){let at=ge.data.subarray(We*Se/ge.data.BYTES_PER_ELEMENT,(We+1)*Se/ge.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,We,ge.width,ge.height,1,de,at)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,ge.width,ge.height,ae.depth,de,ge.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,Ce,ge.width,ge.height,ae.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(I){if(ce)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,ge.width,ge.height,ae.depth,de,Le,ge.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ne,Ce,ge.width,ge.height,ae.depth,0,de,Le,ge.data)}else{if(I&&pe)n.texStorage2D(e.TEXTURE_2D,be,Ce,$e[0].width,$e[0].height);for(let ne=0,ee=$e.length;ne<ee;ne++)if(ge=$e[ne],g.format!==Ln)if(de!==null)if(I){if(ce)n.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,ge.width,ge.height,de,ge.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ne,Ce,ge.width,ge.height,0,ge.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(I){if(ce)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,ge.width,ge.height,de,Le,ge.data)}else n.texImage2D(e.TEXTURE_2D,ne,Ce,ge.width,ge.height,0,de,Le,ge.data)}else if(g.isDataArrayTexture)if(I){if(pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,be,Ce,ae.width,ae.height,ae.depth);if(ce)if(g.layerUpdates.size>0){let ne=dc(ae.width,ae.height,g.format,g.type);for(let ee of g.layerUpdates){let Se=ae.data.subarray(ee*ne/ae.data.BYTES_PER_ELEMENT,(ee+1)*ne/ae.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ee,ae.width,ae.height,1,de,Le,Se)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,de,Le,ae.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ce,ae.width,ae.height,ae.depth,0,de,Le,ae.data);else if(g.isData3DTexture)if(I){if(pe)n.texStorage3D(e.TEXTURE_3D,be,Ce,ae.width,ae.height,ae.depth);if(ce)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,de,Le,ae.data)}else n.texImage3D(e.TEXTURE_3D,0,Ce,ae.width,ae.height,ae.depth,0,de,Le,ae.data);else if(g.isFramebufferTexture){if(pe)if(I)n.texStorage2D(e.TEXTURE_2D,be,Ce,ae.width,ae.height);else{let ne=ae.width,ee=ae.height;for(let Se=0;Se<be;Se++)n.texImage2D(e.TEXTURE_2D,Se,Ce,ne,ee,0,de,Le,null),ne>>=1,ee>>=1}}else if($e.length>0){if(I&&pe){let ne=At($e[0]);n.texStorage2D(e.TEXTURE_2D,be,Ce,ne.width,ne.height)}for(let ne=0,ee=$e.length;ne<ee;ne++)if(ge=$e[ne],I){if(ce)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,de,Le,ge)}else n.texImage2D(e.TEXTURE_2D,ne,Ce,de,Le,ge);g.generateMipmaps=!1}else if(I){if(pe){let ne=At(ae);n.texStorage2D(e.TEXTURE_2D,be,Ce,ne.width,ne.height)}if(ce)n.texSubImage2D(e.TEXTURE_2D,0,0,0,de,Le,ae)}else n.texImage2D(e.TEXTURE_2D,0,Ce,de,Le,ae);if(u(g))p(K);if(xe.__version=q.version,g.onUpdate)g.onUpdate(g)}w.__version=g.version}function le(w,g,O){if(g.image.length!==6)return;let K=Tt(w,g),ie=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+O);let q=i.get(ie);if(ie.version!==q.__version||K===!0){n.activeTexture(e.TEXTURE0+O);let xe=ct.getPrimaries(ct.workingColorSpace),oe=g.colorSpace===Pi?null:ct.getPrimaries(g.colorSpace),Te=g.colorSpace===Pi||xe===oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Oe=g.isCompressedTexture||g.image[0].isCompressedTexture,ae=g.image[0]&&g.image[0].isDataTexture,de=[];for(let ee=0;ee<6;ee++){if(!Oe&&!ae)de[ee]=y(g.image[ee],!0,s.maxCubemapSize);else de[ee]=ae?g.image[ee].image:g.image[ee];de[ee]=Dt(g,de[ee])}let Le=de[0],Ce=r.convert(g.format,g.colorSpace),ge=r.convert(g.type),$e=S(g.internalFormat,Ce,ge,g.colorSpace),I=g.isVideoTexture!==!0,pe=q.__version===void 0||K===!0,ce=ie.dataReady,be=U(g,Le);tt(e.TEXTURE_CUBE_MAP,g);let ne;if(Oe){if(I&&pe)n.texStorage2D(e.TEXTURE_CUBE_MAP,be,$e,Le.width,Le.height);for(let ee=0;ee<6;ee++){ne=de[ee].mipmaps;for(let Se=0;Se<ne.length;Se++){let We=ne[Se];if(g.format!==Ln)if(Ce!==null)if(I){if(ce)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,0,0,We.width,We.height,Ce,We.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,$e,We.width,We.height,0,We.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(I){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,0,0,We.width,We.height,Ce,ge,We.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,$e,We.width,We.height,0,Ce,ge,We.data)}}}else{if(ne=g.mipmaps,I&&pe){if(ne.length>0)be++;let ee=At(de[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,be,$e,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ae){if(I){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,de[ee].width,de[ee].height,Ce,ge,de[ee].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,$e,de[ee].width,de[ee].height,0,Ce,ge,de[ee].data);for(let Se=0;Se<ne.length;Se++){let at=ne[Se].image[ee].image;if(I){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,0,0,at.width,at.height,Ce,ge,at.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,$e,at.width,at.height,0,Ce,ge,at.data)}}else{if(I){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ce,ge,de[ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,$e,Ce,ge,de[ee]);for(let Se=0;Se<ne.length;Se++){let We=ne[Se];if(I){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,0,0,Ce,ge,We.image[ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,$e,Ce,ge,We.image[ee])}}}if(u(g))p(e.TEXTURE_CUBE_MAP);if(q.__version=ie.version,g.onUpdate)g.onUpdate(g)}w.__version=g.version}function Ie(w,g,O,K,ie,q){let xe=r.convert(O.format,O.colorSpace),oe=r.convert(O.type),Te=S(O.internalFormat,xe,oe,O.colorSpace),Oe=i.get(g),ae=i.get(O);if(ae.__renderTarget=g,!Oe.__hasExternalTextures){let de=Math.max(1,g.width>>q),Le=Math.max(1,g.height>>q);if(ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY)n.texImage3D(ie,q,Te,de,Le,g.depth,0,xe,oe,null);else n.texImage2D(ie,q,Te,de,Le,0,xe,oe,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,w),ke(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,ie,ae.__webglTexture,0,Ne(g));else if(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,K,ie,ae.__webglTexture,q);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Xe(w,g,O){if(e.bindRenderbuffer(e.RENDERBUFFER,w),g.depthBuffer){let K=g.depthTexture,ie=K&&K.isDepthTexture?K.type:null,q=T(g.stencilBuffer,ie),xe=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=Ne(g);if(ke(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe,q,g.width,g.height);else if(O)e.renderbufferStorageMultisample(e.RENDERBUFFER,oe,q,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,q,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,w)}else{let K=g.textures;for(let ie=0;ie<K.length;ie++){let q=K[ie],xe=r.convert(q.format,q.colorSpace),oe=r.convert(q.type),Te=S(q.internalFormat,xe,oe,q.colorSpace),Oe=Ne(g);if(O&&ke(g)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe,Te,g.width,g.height);else if(ke(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe,Te,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Te,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ge(w,g){if(g&&g.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(g.depthTexture);if(K.__renderTarget=g,!K.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0;te(g.depthTexture,0);let ie=K.__webglTexture,q=Ne(g);if(g.depthTexture.format===Ra)if(ke(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0);else if(g.depthTexture.format===sr)if(ke(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0);else throw Error("Unknown depthTexture format")}function Pt(w){let g=i.get(w),O=w.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==w.depthTexture){let K=w.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(K){let ie=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,K.removeEventListener("dispose",ie)};K.addEventListener("dispose",ie),g.__depthDisposeCallback=ie}g.__boundDepthTexture=K}if(w.depthTexture&&!g.__autoAllocateDepthBuffer){if(O)throw Error("target.depthTexture not supported in Cube render targets");let K=w.texture.mipmaps;if(K&&K.length>0)Ge(g.__webglFramebuffer[0],w);else Ge(g.__webglFramebuffer,w)}else if(O){g.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[K]),g.__webglDepthbuffer[K]===void 0)g.__webglDepthbuffer[K]=e.createRenderbuffer(),Xe(g.__webglDepthbuffer[K],w,!1);else{let ie=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer[K];e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,q)}}else{let K=w.texture.mipmaps;if(K&&K.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),Xe(g.__webglDepthbuffer,w,!1);else{let ie=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,q)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function A(w,g,O){let K=i.get(w);if(g!==void 0)Ie(K.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(O!==void 0)Pt(w)}function _t(w){let g=w.texture,O=i.get(w),K=i.get(g);w.addEventListener("dispose",L);let ie=w.textures,q=w.isWebGLCubeRenderTarget===!0,xe=ie.length>1;if(!xe){if(K.__webglTexture===void 0)K.__webglTexture=e.createTexture();K.__version=g.version,a.memory.textures++}if(q){O.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(g.mipmaps&&g.mipmaps.length>0){O.__webglFramebuffer[oe]=[];for(let Te=0;Te<g.mipmaps.length;Te++)O.__webglFramebuffer[oe][Te]=e.createFramebuffer()}else O.__webglFramebuffer[oe]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){O.__webglFramebuffer=[];for(let oe=0;oe<g.mipmaps.length;oe++)O.__webglFramebuffer[oe]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(xe)for(let oe=0,Te=ie.length;oe<Te;oe++){let Oe=i.get(ie[oe]);if(Oe.__webglTexture===void 0)Oe.__webglTexture=e.createTexture(),a.memory.textures++}if(w.samples>0&&ke(w)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let oe=0;oe<ie.length;oe++){let Te=ie[oe];O.__webglColorRenderbuffer[oe]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[oe]);let Oe=r.convert(Te.format,Te.colorSpace),ae=r.convert(Te.type),de=S(Te.internalFormat,Oe,ae,Te.colorSpace,w.isXRRenderTarget===!0),Le=Ne(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Le,de,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,O.__webglColorRenderbuffer[oe])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer)O.__webglDepthRenderbuffer=e.createRenderbuffer(),Xe(O.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(q){n.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),tt(e.TEXTURE_CUBE_MAP,g);for(let oe=0;oe<6;oe++)if(g.mipmaps&&g.mipmaps.length>0)for(let Te=0;Te<g.mipmaps.length;Te++)Ie(O.__webglFramebuffer[oe][Te],w,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te);else Ie(O.__webglFramebuffer[oe],w,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);if(u(g))p(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(xe){for(let oe=0,Te=ie.length;oe<Te;oe++){let Oe=ie[oe],ae=i.get(Oe),de=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)de=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(de,ae.__webglTexture),tt(de,Oe),Ie(O.__webglFramebuffer,w,Oe,e.COLOR_ATTACHMENT0+oe,de,0),u(Oe))p(de)}n.unbindTexture()}else{let oe=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)oe=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(oe,K.__webglTexture),tt(oe,g),g.mipmaps&&g.mipmaps.length>0)for(let Te=0;Te<g.mipmaps.length;Te++)Ie(O.__webglFramebuffer[Te],w,g,e.COLOR_ATTACHMENT0,oe,Te);else Ie(O.__webglFramebuffer,w,g,e.COLOR_ATTACHMENT0,oe,0);if(u(g))p(oe);n.unbindTexture()}if(w.depthBuffer)Pt(w)}function qe(w){let g=w.textures;for(let O=0,K=g.length;O<K;O++){let ie=g[O];if(u(ie)){let q=P(w),xe=i.get(ie).__webglTexture;n.bindTexture(q,xe),p(q),n.unbindTexture()}}}let Ue=[],we=[];function vt(w){if(w.samples>0){if(ke(w)===!1){let{textures:g,width:O,height:K}=w,ie=e.COLOR_BUFFER_BIT,q=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=i.get(w),oe=g.length>1;if(oe)for(let Oe=0;Oe<g.length;Oe++)n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let Te=w.texture.mipmaps;if(Te&&Te.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Oe=0;Oe<g.length;Oe++){if(w.resolveDepthBuffer){if(w.depthBuffer)ie|=e.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)ie|=e.STENCIL_BUFFER_BIT}if(oe){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Oe]);let ae=i.get(g[Oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ae,0)}if(e.blitFramebuffer(0,0,O,K,0,0,O,K,ie,e.NEAREST),l===!0){if(Ue.length=0,we.length=0,Ue.push(e.COLOR_ATTACHMENT0+Oe),w.depthBuffer&&w.resolveDepthBuffer===!1)Ue.push(q),we.push(q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,we);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ue)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),oe)for(let Oe=0;Oe<g.length;Oe++){n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Oe]);let ae=i.get(g[Oe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,ae,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let g=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function Ne(w){return Math.min(s.maxSamples,w.samples)}function ke(w){let g=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Rt(w){let g=a.render.frame;if(d.get(w)!==g)d.set(w,g),w.update()}function Dt(w,g){let{colorSpace:O,format:K,type:ie}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return g;if(O!==rr&&O!==Pi)if(ct.getTransfer(O)===St){if(K!==Ln||ie!==ci)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",O);return g}function At(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)c.width=w.displayWidth,c.height=w.displayHeight;else c.width=w.width,c.height=w.height;return c}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.setTexture2D=te,this.setTexture2DArray=Z,this.setTexture3D=re,this.setTextureCube=X,this.rebindTextures=A,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=ke}function _y(e,t){function n(i,s=Pi){let r,a=ct.getTransfer(s);if(i===ci)return e.UNSIGNED_BYTE;if(i===al)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ol)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ld)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===cd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ad)return e.BYTE;if(i===od)return e.SHORT;if(i===nr)return e.UNSIGNED_SHORT;if(i===rl)return e.INT;if(i===gs)return e.UNSIGNED_INT;if(i===hi)return e.FLOAT;if(i===ir)return e.HALF_FLOAT;if(i===hd)return e.ALPHA;if(i===dd)return e.RGB;if(i===Ln)return e.RGBA;if(i===Ra)return e.DEPTH_COMPONENT;if(i===sr)return e.DEPTH_STENCIL;if(i===ud)return e.RED;if(i===ll)return e.RED_INTEGER;if(i===fd)return e.RG;if(i===cl)return e.RG_INTEGER;if(i===hl)return e.RGBA_INTEGER;if(i===Pa||i===Ia||i===La||i===Da)if(a===St)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dl||i===ul||i===fl||i===pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ml||i===gl||i===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ml||i===gl)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_l||i===vl||i===xl||i===bl||i===Sl||i===Ml||i===El||i===wl||i===Tl||i===Al||i===Cl||i===Rl||i===Pl||i===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_l)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ml)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===El)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ll||i===Dl||i===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ll)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ul||i===Fl||i===kl||i===Ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ys)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xy=`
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

}`;class du{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ga(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Dn({vertexShader:vy,fragmentShader:xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new an(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uu extends ui{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,d=null,h=null,f=null,m=null,b=typeof XRWebGLBinding<"u",y=new du,u={},p=t.getContextAttributes(),P=null,S=null,T=[],U=[],C=new nt,L=null,G=new $t;G.viewport=new pt;let E=new $t;E.viewport=new pt;let M=[G,E],R=new lc,H=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ue=T[J];if(ue===void 0)ue=new hr,T[J]=ue;return ue.getTargetRaySpace()},this.getControllerGrip=function(J){let ue=T[J];if(ue===void 0)ue=new hr,T[J]=ue;return ue.getGripSpace()},this.getHand=function(J){let ue=T[J];if(ue===void 0)ue=new hr,T[J]=ue;return ue.getHandSpace()};function W(J){let ue=U.indexOf(J.inputSource);if(ue===-1)return;let le=T[ue];if(le!==void 0)le.update(J.inputSource,J.frame,l||r),le.dispatchEvent({type:J.type,data:J.inputSource})}function te(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",te),i.removeEventListener("inputsourceschange",Z);for(let J=0;J<T.length;J++){let ue=U[J];if(ue===null)continue;U[J]=null,T[J].disconnect(ue)}H=null,Y=null,y.reset();for(let J in u)delete u[J];e.setRenderTarget(P),f=null,h=null,d=null,i=null,S=null,st.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){if(s=J,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){if(a=J,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){if(d===null&&b)d=new XRWebGLBinding(i,t);return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(P=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",te),i.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0)await t.makeXRCompatible();if(L=e.getPixelRatio(),e.getSize(C),!(b&&("createProjectionLayer"in XRWebGLBinding.prototype))){let le={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new $n(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let le=null,Ie=null,Xe=null;if(p.depth)Xe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=p.stencil?sr:Ra,Ie=p.stencil?ys:gs;let Ge={colorFormat:t.RGBA8,depthFormat:Xe,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Ge),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new $n(h.textureWidth,h.textureHeight,{format:Ln,type:ci,depthTexture:new Ha(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),st.setContext(i),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Z(J){for(let ue=0;ue<J.removed.length;ue++){let le=J.removed[ue],Ie=U.indexOf(le);if(Ie>=0)U[Ie]=null,T[Ie].disconnect(le)}for(let ue=0;ue<J.added.length;ue++){let le=J.added[ue],Ie=U.indexOf(le);if(Ie===-1){for(let Ge=0;Ge<T.length;Ge++)if(Ge>=U.length){U.push(le),Ie=Ge;break}else if(U[Ge]===null){U[Ge]=le,Ie=Ge;break}if(Ie===-1)break}let Xe=T[Ie];if(Xe)Xe.connect(le)}}let re=new k,X=new k;function fe(J,ue,le){re.setFromMatrixPosition(ue.matrixWorld),X.setFromMatrixPosition(le.matrixWorld);let Ie=re.distanceTo(X),Xe=ue.projectionMatrix.elements,Ge=le.projectionMatrix.elements,Pt=Xe[14]/(Xe[10]-1),A=Xe[14]/(Xe[10]+1),_t=(Xe[9]+1)/Xe[5],qe=(Xe[9]-1)/Xe[5],Ue=(Xe[8]-1)/Xe[0],we=(Ge[8]+1)/Ge[0],vt=Pt*Ue,Ne=Pt*we,ke=Ie/(-Ue+we),Rt=ke*-Ue;if(ue.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Rt),J.translateZ(ke),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Xe[10]===-1)J.projectionMatrix.copy(ue.projectionMatrix),J.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let Dt=Pt+ke,At=A+ke,w=vt-Rt,g=Ne+(Ie-Rt),O=_t*A/At*Dt,K=qe*A/At*Dt;J.projectionMatrix.makePerspective(w,g,O,K,Dt,At),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function _e(J,ue){if(ue===null)J.matrixWorld.copy(J.matrix);else J.matrixWorld.multiplyMatrices(ue.matrixWorld,J.matrix);J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let{near:ue,far:le}=J;if(y.texture!==null){if(y.depthNear>0)ue=y.depthNear;if(y.depthFar>0)le=y.depthFar}if(R.near=E.near=G.near=ue,R.far=E.far=G.far=le,H!==R.near||Y!==R.far)i.updateRenderState({depthNear:R.near,depthFar:R.far}),H=R.near,Y=R.far;R.layers.mask=J.layers.mask|6,G.layers.mask=R.layers.mask&3,E.layers.mask=R.layers.mask&5;let Ie=J.parent,Xe=R.cameras;_e(R,Ie);for(let Ge=0;Ge<Xe.length;Ge++)_e(Xe[Ge],Ie);if(Xe.length===2)fe(R,G,E);else R.projectionMatrix.copy(G.projectionMatrix);He(J,R,Ie)};function He(J,ue,le){if(le===null)J.matrix.copy(ue.matrixWorld);else J.matrix.copy(le.matrixWorld),J.matrix.invert(),J.matrix.multiply(ue.matrixWorld);if(J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ue.projectionMatrix),J.projectionMatrixInverse.copy(ue.projectionMatrixInverse),J.isPerspectiveCamera)J.fov=_a*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1}this.getCamera=function(){return R},this.getFoveation=function(){if(h===null&&f===null)return;return o},this.setFoveation=function(J){if(o=J,h!==null)h.fixedFoveation=J;if(f!==null&&f.fixedFoveation!==void 0)f.fixedFoveation=J},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(R)},this.getCameraTexture=function(J){return u[J]};let tt=null;function Tt(J,ue){if(c=ue.getViewerPose(l||r),m=ue,c!==null){let le=c.views;if(f!==null)e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S);let Ie=!1;if(le.length!==R.cameras.length)R.cameras.length=0,Ie=!0;for(let A=0;A<le.length;A++){let _t=le[A],qe=null;if(f!==null)qe=f.getViewport(_t);else{let we=d.getViewSubImage(h,_t);if(qe=we.viewport,A===0)e.setRenderTargetTextures(S,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(S)}let Ue=M[A];if(Ue===void 0)Ue=new $t,Ue.layers.enable(A),Ue.viewport=new pt,M[A]=Ue;if(Ue.matrix.fromArray(_t.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(_t.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(qe.x,qe.y,qe.width,qe.height),A===0)R.matrix.copy(Ue.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale);if(Ie===!0)R.cameras.push(Ue)}let Xe=i.enabledFeatures;if(Xe&&Xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let A=d.getDepthInformation(le[0]);if(A&&A.isValid&&A.texture)y.init(A,i.renderState)}if(Xe&&Xe.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let A=0;A<le.length;A++){let _t=le[A].camera;if(_t){let qe=u[_t];if(!qe)qe=new Ga,u[_t]=qe;let Ue=d.getCameraImage(_t);qe.sourceTexture=Ue}}}}for(let le=0;le<T.length;le++){let Ie=U[le],Xe=T[le];if(Ie!==null&&Xe!==void 0)Xe.update(Ie,ue,l||r)}if(tt)tt(J,ue);if(ue.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ue});m=null}let st=new tu;st.setAnimationLoop(Tt),this.setAnimationLoop=function(J){tt=J},this.dispose=function(){}}}var ki=new An,by=new wt;function Sy(e,t){function n(u,p){if(u.matrixAutoUpdate===!0)u.updateMatrix();p.value.copy(u.matrix)}function i(u,p){if(p.color.getRGB(u.fogColor.value,$l(e)),p.isFog)u.fogNear.value=p.near,u.fogFar.value=p.far;else if(p.isFogExp2)u.fogDensity.value=p.density}function s(u,p,P,S,T){if(p.isMeshBasicMaterial)r(u,p);else if(p.isMeshLambertMaterial)r(u,p);else if(p.isMeshToonMaterial)r(u,p),h(u,p);else if(p.isMeshPhongMaterial)r(u,p),d(u,p);else if(p.isMeshStandardMaterial){if(r(u,p),f(u,p),p.isMeshPhysicalMaterial)m(u,p,T)}else if(p.isMeshMatcapMaterial)r(u,p),b(u,p);else if(p.isMeshDepthMaterial)r(u,p);else if(p.isMeshDistanceMaterial)r(u,p),y(u,p);else if(p.isMeshNormalMaterial)r(u,p);else if(p.isLineBasicMaterial){if(a(u,p),p.isLineDashedMaterial)o(u,p)}else if(p.isPointsMaterial)l(u,p,P,S);else if(p.isSpriteMaterial)c(u,p);else if(p.isShadowMaterial)u.color.value.copy(p.color),u.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(u,p){if(u.opacity.value=p.opacity,p.color)u.diffuse.value.copy(p.color);if(p.emissive)u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)u.map.value=p.map,n(p.map,u.mapTransform);if(p.alphaMap)u.alphaMap.value=p.alphaMap,n(p.alphaMap,u.alphaMapTransform);if(p.bumpMap){if(u.bumpMap.value=p.bumpMap,n(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===un)u.bumpScale.value*=-1}if(p.normalMap){if(u.normalMap.value=p.normalMap,n(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===un)u.normalScale.value.negate()}if(p.displacementMap)u.displacementMap.value=p.displacementMap,n(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias;if(p.emissiveMap)u.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,u.emissiveMapTransform);if(p.specularMap)u.specularMap.value=p.specularMap,n(p.specularMap,u.specularMapTransform);if(p.alphaTest>0)u.alphaTest.value=p.alphaTest;let P=t.get(p),{envMap:S,envMapRotation:T}=P;if(S){if(u.envMap.value=S,ki.copy(T),ki.x*=-1,ki.y*=-1,ki.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)ki.y*=-1,ki.z*=-1;u.envMapRotation.value.setFromMatrix4(by.makeRotationFromEuler(ki)),u.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio}if(p.lightMap)u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,u.lightMapTransform);if(p.aoMap)u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,u.aoMapTransform)}function a(u,p){if(u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map)u.map.value=p.map,n(p.map,u.mapTransform)}function o(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function l(u,p,P,S){if(u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*P,u.scale.value=S*0.5,p.map)u.map.value=p.map,n(p.map,u.uvTransform);if(p.alphaMap)u.alphaMap.value=p.alphaMap,n(p.alphaMap,u.alphaMapTransform);if(p.alphaTest>0)u.alphaTest.value=p.alphaTest}function c(u,p){if(u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map)u.map.value=p.map,n(p.map,u.mapTransform);if(p.alphaMap)u.alphaMap.value=p.alphaMap,n(p.alphaMap,u.alphaMapTransform);if(p.alphaTest>0)u.alphaTest.value=p.alphaTest}function d(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,0.0001)}function h(u,p){if(p.gradientMap)u.gradientMap.value=p.gradientMap}function f(u,p){if(u.metalness.value=p.metalness,p.metalnessMap)u.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,u.metalnessMapTransform);if(u.roughness.value=p.roughness,p.roughnessMap)u.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,u.roughnessMapTransform);if(p.envMap)u.envMapIntensity.value=p.envMapIntensity}function m(u,p,P){if(u.ior.value=p.ior,p.sheen>0){if(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)u.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,u.sheenColorMapTransform);if(p.sheenRoughnessMap)u.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,u.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)u.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,u.clearcoatMapTransform);if(p.clearcoatRoughnessMap)u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(u.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un)u.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)u.dispersion.value=p.dispersion;if(p.iridescence>0){if(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap)u.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,u.iridescenceMapTransform);if(p.iridescenceThicknessMap)u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform)}if(p.transmission>0){if(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=P.texture,u.transmissionSamplerSize.value.set(P.width,P.height),p.transmissionMap)u.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,u.transmissionMapTransform);if(u.thickness.value=p.thickness,p.thicknessMap)u.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,u.thicknessMapTransform);u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)u.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,u.anisotropyMapTransform)}if(u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap)u.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,u.specularColorMapTransform);if(p.specularIntensityMap)u.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,u.specularIntensityMapTransform)}function b(u,p){if(p.matcap)u.matcap.value=p.matcap}function y(u,p){let P=t.get(p).light;u.referencePosition.value.setFromMatrixPosition(P.matrixWorld),u.nearDistance.value=P.shadow.camera.near,u.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function My(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(P,S){let T=S.program;i.uniformBlockBinding(P,T)}function c(P,S){let T=s[P.id];if(T===void 0)b(P),T=d(P),s[P.id]=T,P.addEventListener("dispose",u);let U=S.program;i.updateUBOMapping(P,U);let C=t.render.frame;if(r[P.id]!==C)f(P),r[P.id]=C}function d(P){let S=h();P.__bindingPointIndex=S;let T=e.createBuffer(),{__size:U,usage:C}=P;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,U,C),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,S,T),T}function h(){for(let P=0;P<o;P++)if(a.indexOf(P)===-1)return a.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(P){let S=s[P.id],{uniforms:T,__cache:U}=P;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let C=0,L=T.length;C<L;C++){let G=Array.isArray(T[C])?T[C]:[T[C]];for(let E=0,M=G.length;E<M;E++){let R=G[E];if(m(R,C,E,U)===!0){let H=R.__offset,Y=Array.isArray(R.value)?R.value:[R.value],W=0;for(let te=0;te<Y.length;te++){let Z=Y[te],re=y(Z);if(typeof Z==="number"||typeof Z==="boolean")R.__data[0]=Z,e.bufferSubData(e.UNIFORM_BUFFER,H+W,R.__data);else if(Z.isMatrix3)R.__data[0]=Z.elements[0],R.__data[1]=Z.elements[1],R.__data[2]=Z.elements[2],R.__data[3]=0,R.__data[4]=Z.elements[3],R.__data[5]=Z.elements[4],R.__data[6]=Z.elements[5],R.__data[7]=0,R.__data[8]=Z.elements[6],R.__data[9]=Z.elements[7],R.__data[10]=Z.elements[8],R.__data[11]=0;else Z.toArray(R.__data,W),W+=re.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,H,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(P,S,T,U){let C=P.value,L=S+"_"+T;if(U[L]===void 0){if(typeof C==="number"||typeof C==="boolean")U[L]=C;else U[L]=C.clone();return!0}else{let G=U[L];if(typeof C==="number"||typeof C==="boolean"){if(G!==C)return U[L]=C,!0}else if(G.equals(C)===!1)return G.copy(C),!0}return!1}function b(P){let S=P.uniforms,T=0,U=16;for(let L=0,G=S.length;L<G;L++){let E=Array.isArray(S[L])?S[L]:[S[L]];for(let M=0,R=E.length;M<R;M++){let H=E[M],Y=Array.isArray(H.value)?H.value:[H.value];for(let W=0,te=Y.length;W<te;W++){let Z=Y[W],re=y(Z),X=T%U,fe=X%re.boundary,_e=X+fe;if(T+=fe,_e!==0&&U-_e<re.storage)T+=U-_e;H.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=T,T+=re.storage}}}let C=T%U;if(C>0)T+=U-C;return P.__size=T,P.__cache={},this}function y(P){let S={boundary:0,storage:0};if(typeof P==="number"||typeof P==="boolean")S.boundary=4,S.storage=4;else if(P.isVector2)S.boundary=8,S.storage=8;else if(P.isVector3||P.isColor)S.boundary=16,S.storage=12;else if(P.isVector4)S.boundary=16,S.storage=16;else if(P.isMatrix3)S.boundary=48,S.storage=48;else if(P.isMatrix4)S.boundary=64,S.storage=64;else if(P.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P);return S}function u(P){let S=P.target;S.removeEventListener("dispose",u);let T=a.indexOf(S.__bindingPointIndex);a.splice(T,1),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let P in s)e.deleteBuffer(s[P]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class xc{constructor(e={}){let{canvas:t=Ed(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let m=new Uint32Array(4),b=new Int32Array(4),y=null,u=null,p=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,T=!1;this._outputColorSpace=di;let U=0,C=0,L=null,G=-1,E=null,M=new pt,R=new pt,H=null,Y=new et(0),W=0,{width:te,height:Z}=t,re=1,X=null,fe=null,_e=new pt(0,0,te,Z),He=new pt(0,0,te,Z),tt=!1,Tt=new ur,st=!1,J=!1,ue=new wt,le=new k,Ie=new pt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Pt(){return L===null?re:1}let A=n;function _t(v,F){return t.getContext(v,F)}try{let v={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Mh}`);if(t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",be,!1),A===null){if(A=_t("webgl2",v),A===null)if(_t("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let qe,Ue,we,vt,Ne,ke,Rt,Dt,At,w,g,O,K,ie,q,xe,oe,Te,Oe,ae,de,Le,Ce,ge;function $e(){if(qe=new Hg(A),qe.init(),Le=new _y(A,qe),Ue=new Ng(A,qe,e,Le),we=new gy(A,qe),Ue.reversedDepthBuffer&&h)we.buffers.depth.setReversed(!0);vt=new Vg(A),Ne=new iy,ke=new yy(A,qe,we,Ne,Ue,Le,vt),Rt=new Fg(S),Dt=new zg(S),At=new Jf(A),Ce=new Lg(A,At),w=new Gg(A,At,vt,Ce),g=new qg(A,w,At,vt),Oe=new Xg(A,Ue,ke),xe=new Ug(Ne),O=new ny(S,Rt,Dt,qe,Ue,Ce,xe),K=new Sy(S,Ne),ie=new ry,q=new dy(qe),Te=new Ig(S,Rt,Dt,we,g,f,o),oe=new py(S,g,Ue),ge=new My(A,vt,Ue,we),ae=new Dg(A,qe,vt),de=new Wg(A,qe,vt),vt.programs=O.programs,S.capabilities=Ue,S.extensions=qe,S.properties=Ne,S.renderLists=ie,S.shadowMap=oe,S.state=we,S.info=vt}$e();let I=new uu(S,A);this.xr=I,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let v=qe.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=qe.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(v){if(v===void 0)return;re=v,this.setSize(te,Z,!1)},this.getSize=function(v){return v.set(te,Z)},this.setSize=function(v,F,B=!0){if(I.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(te=v,Z=F,t.width=Math.floor(v*re),t.height=Math.floor(F*re),B===!0)t.style.width=v+"px",t.style.height=F+"px";this.setViewport(0,0,v,F)},this.getDrawingBufferSize=function(v){return v.set(te*re,Z*re).floor()},this.setDrawingBufferSize=function(v,F,B){te=v,Z=F,re=B,t.width=Math.floor(v*B),t.height=Math.floor(F*B),this.setViewport(0,0,v,F)},this.getCurrentViewport=function(v){return v.copy(M)},this.getViewport=function(v){return v.copy(_e)},this.setViewport=function(v,F,B,z){if(v.isVector4)_e.set(v.x,v.y,v.z,v.w);else _e.set(v,F,B,z);we.viewport(M.copy(_e).multiplyScalar(re).round())},this.getScissor=function(v){return v.copy(He)},this.setScissor=function(v,F,B,z){if(v.isVector4)He.set(v.x,v.y,v.z,v.w);else He.set(v,F,B,z);we.scissor(R.copy(He).multiplyScalar(re).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(v){we.setScissorTest(tt=v)},this.setOpaqueSort=function(v){X=v},this.setTransparentSort=function(v){fe=v},this.getClearColor=function(v){return v.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(v=!0,F=!0,B=!0){let z=0;if(v){let N=!1;if(L!==null){let se=L.texture.format;N=se===hl||se===cl||se===ll}if(N){let se=L.texture.type,he=se===ci||se===gs||se===nr||se===ys||se===al||se===ol,Me=Te.getClearColor(),ve=Te.getClearAlpha(),{r:Be,g:ze,b:Re}=Me;if(he)m[0]=Be,m[1]=ze,m[2]=Re,m[3]=ve,A.clearBufferuiv(A.COLOR,0,m);else b[0]=Be,b[1]=ze,b[2]=Re,b[3]=ve,A.clearBufferiv(A.COLOR,0,b)}else z|=A.COLOR_BUFFER_BIT}if(F)z|=A.DEPTH_BUFFER_BIT;if(B)z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Te.dispose(),ie.dispose(),q.dispose(),Ne.dispose(),Rt.dispose(),Dt.dispose(),g.dispose(),Ce.dispose(),ge.dispose(),O.dispose(),I.dispose(),I.removeEventListener("sessionstart",Wt),I.removeEventListener("sessionend",Nt),kn.stop()};function pe(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let v=vt.autoReset,F=oe.enabled,B=oe.autoUpdate,z=oe.needsUpdate,N=oe.type;$e(),vt.autoReset=v,oe.enabled=F,oe.autoUpdate=B,oe.needsUpdate=z,oe.type=N}function be(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ne(v){let F=v.target;F.removeEventListener("dispose",ne),ee(F)}function ee(v){Se(v),Ne.remove(v)}function Se(v){let F=Ne.get(v).programs;if(F!==void 0){if(F.forEach(function(B){O.releaseProgram(B)}),v.isShaderMaterial)O.releaseShaderCache(v)}}this.renderBufferDirect=function(v,F,B,z,N,se){if(F===null)F=Xe;let he=N.isMesh&&N.matrixWorld.determinant()<0,Me=Eo(v,F,B,z,N);we.setMaterial(z,he);let ve=B.index,Be=1;if(z.wireframe===!0){if(ve=w.getWireframeAttribute(B),ve===void 0)return;Be=2}let ze=B.drawRange,Re=B.attributes.position,Ze=ze.start*Be,dt=(ze.start+ze.count)*Be;if(se!==null)Ze=Math.max(Ze,se.start*Be),dt=Math.min(dt,(se.start+se.count)*Be);if(ve!==null)Ze=Math.max(Ze,0),dt=Math.min(dt,ve.count);else if(Re!==void 0&&Re!==null)Ze=Math.max(Ze,0),dt=Math.min(dt,Re.count);let Et=dt-Ze;if(Et<0||Et===1/0)return;Ce.setup(N,z,Me,B,ve);let gt,rt=ae;if(ve!==null)gt=At.get(ve),rt=de,rt.setIndex(gt);if(N.isMesh)if(z.wireframe===!0)we.setLineWidth(z.wireframeLinewidth*Pt()),rt.setMode(A.LINES);else rt.setMode(A.TRIANGLES);else if(N.isLine){let Fe=z.linewidth;if(Fe===void 0)Fe=1;if(we.setLineWidth(Fe*Pt()),N.isLineSegments)rt.setMode(A.LINES);else if(N.isLineLoop)rt.setMode(A.LINE_LOOP);else rt.setMode(A.LINE_STRIP)}else if(N.isPoints)rt.setMode(A.POINTS);else if(N.isSprite)rt.setMode(A.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)cs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(!qe.get("WEBGL_multi_draw")){let{_multiDrawStarts:Fe,_multiDrawCounts:yt,_multiDrawCount:Qe}=N,Vt=ve?At.get(ve).bytesPerElement:1,On=Ne.get(z).currentProgram.getUniforms();for(let x=0;x<Qe;x++)On.setValue(A,"_gl_DrawID",x),rt.render(Fe[x]/Vt,yt[x])}else rt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else if(N.isInstancedMesh)rt.renderInstances(Ze,Et,N.count);else if(B.isInstancedBufferGeometry){let Fe=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,yt=Math.min(B.instanceCount,Fe);rt.renderInstances(Ze,Et,yt)}else rt.render(Ze,Et)};function We(v,F,B){if(v.transparent===!0&&v.side===rn&&v.forceSinglePass===!1)v.side=un,v.needsUpdate=!0,Yi(v,F,B),v.side=hs,v.needsUpdate=!0,Yi(v,F,B),v.side=rn;else Yi(v,F,B)}this.compile=function(v,F,B=null){if(B===null)B=v;if(u=q.get(B),u.init(F),P.push(u),B.traverseVisible(function(N){if(N.isLight&&N.layers.test(F.layers)){if(u.pushLight(N),N.castShadow)u.pushShadow(N)}}),v!==B)v.traverseVisible(function(N){if(N.isLight&&N.layers.test(F.layers)){if(u.pushLight(N),N.castShadow)u.pushShadow(N)}});u.setupLights();let z=new Set;return v.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let se=N.material;if(se)if(Array.isArray(se))for(let he=0;he<se.length;he++){let Me=se[he];We(Me,B,N),z.add(Me)}else We(se,B,N),z.add(se)}),u=P.pop(),z},this.compileAsync=function(v,F,B=null){let z=this.compile(v,F,B);return new Promise((N)=>{function se(){if(z.forEach(function(he){if(Ne.get(he).currentProgram.isReady())z.delete(he)}),z.size===0){N(v);return}setTimeout(se,10)}if(qe.get("KHR_parallel_shader_compile")!==null)se();else setTimeout(se,10)})};let at=null;function ht(v){if(at)at(v)}function Wt(){kn.stop()}function Nt(){kn.start()}let kn=new tu;if(kn.setAnimationLoop(ht),typeof self<"u")kn.setContext(self);this.setAnimationLoop=function(v){at=v,I.setAnimationLoop(v),v===null?kn.stop():kn.start()},I.addEventListener("sessionstart",Wt),I.addEventListener("sessionend",Nt),this.render=function(v,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(F.parent===null&&F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();if(I.enabled===!0&&I.isPresenting===!0){if(I.cameraAutoUpdate===!0)I.updateCamera(F);F=I.getCamera()}if(v.isScene===!0)v.onBeforeRender(S,v,F,L);if(u=q.get(v,P.length),u.init(F),P.push(u),ue.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Tt.setFromProjectionMatrix(ue,Gl,F.reversedDepth),J=this.localClippingEnabled,st=xe.init(this.clippingPlanes,J),y=ie.get(v,p.length),y.init(),p.push(y),I.enabled===!0&&I.isPresenting===!0){let se=S.xr.getDepthSensingMesh();if(se!==null)Ws(se,F,-1/0,S.sortObjects)}if(Ws(v,F,0,S.sortObjects),y.finish(),S.sortObjects===!0)y.sort(X,fe);if(Ge=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,Ge)Te.addToRenderList(y,v);if(this.info.render.frame++,st===!0)xe.beginShadows();let B=u.state.shadowsArray;if(oe.render(B,v,F),st===!0)xe.endShadows();if(this.info.autoReset===!0)this.info.reset();let z=y.opaque,N=y.transmissive;if(u.setupLights(),F.isArrayCamera){let se=F.cameras;if(N.length>0)for(let he=0,Me=se.length;he<Me;he++){let ve=se[he];$r(z,N,v,ve)}if(Ge)Te.render(v);for(let he=0,Me=se.length;he<Me;he++){let ve=se[he];Vs(y,v,ve,ve.viewport)}}else{if(N.length>0)$r(z,N,v,F);if(Ge)Te.render(v);Vs(y,v,F)}if(L!==null&&C===0)ke.updateMultisampleRenderTarget(L),ke.updateRenderTargetMipmap(L);if(v.isScene===!0)v.onAfterRender(S,v,F);if(Ce.resetDefaultState(),G=-1,E=null,P.pop(),P.length>0){if(u=P[P.length-1],st===!0)xe.setGlobalState(S.clippingPlanes,u.state.camera)}else u=null;if(p.pop(),p.length>0)y=p[p.length-1];else y=null};function Ws(v,F,B,z){if(v.visible===!1)return;if(v.layers.test(F.layers)){if(v.isGroup)B=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(F)}else if(v.isLight){if(u.pushLight(v),v.castShadow)u.pushShadow(v)}else if(v.isSprite){if(!v.frustumCulled||Tt.intersectsSprite(v)){if(z)Ie.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ue);let he=g.update(v),Me=v.material;if(Me.visible)y.push(v,he,Me,B,Ie.z,null)}}else if(v.isMesh||v.isLine||v.isPoints){if(!v.frustumCulled||Tt.intersectsObject(v)){let he=g.update(v),Me=v.material;if(z){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();Ie.copy(v.boundingSphere.center)}else{if(he.boundingSphere===null)he.computeBoundingSphere();Ie.copy(he.boundingSphere.center)}Ie.applyMatrix4(v.matrixWorld).applyMatrix4(ue)}if(Array.isArray(Me)){let ve=he.groups;for(let Be=0,ze=ve.length;Be<ze;Be++){let Re=ve[Be],Ze=Me[Re.materialIndex];if(Ze&&Ze.visible)y.push(v,he,Ze,B,Ie.z,Re)}}else if(Me.visible)y.push(v,he,Me,B,Ie.z,null)}}}let se=v.children;for(let he=0,Me=se.length;he<Me;he++)Ws(se[he],F,B,z)}function Vs(v,F,B,z){let{opaque:N,transmissive:se,transparent:he}=v;if(u.setupLightsView(B),st===!0)xe.setGlobalState(S.clippingPlanes,B);if(z)we.viewport(M.copy(z));if(N.length>0)ti(N,F,B);if(se.length>0)ti(se,F,B);if(he.length>0)ti(he,F,B);we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function $r(v,F,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(u.state.transmissionRenderTarget[z.id]===void 0)u.state.transmissionRenderTarget[z.id]=new $n(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?ir:ci,minFilter:ms,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace});let se=u.state.transmissionRenderTarget[z.id],he=z.viewport||M;se.setSize(he.z*S.transmissionResolutionScale,he.w*S.transmissionResolutionScale);let Me=S.getRenderTarget(),ve=S.getActiveCubeFace(),Be=S.getActiveMipmapLevel();if(S.setRenderTarget(se),S.getClearColor(Y),W=S.getClearAlpha(),W<1)S.setClearColor(16777215,0.5);if(S.clear(),Ge)Te.render(B);let ze=S.toneMapping;S.toneMapping=qn;let Re=z.viewport;if(z.viewport!==void 0)z.viewport=void 0;if(u.setupLightsView(z),st===!0)xe.setGlobalState(S.clippingPlanes,z);if(ti(v,B,z),ke.updateMultisampleRenderTarget(se),ke.updateRenderTargetMipmap(se),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let dt=0,Et=F.length;dt<Et;dt++){let gt=F[dt],{object:rt,geometry:Fe,material:yt,group:Qe}=gt;if(yt.side===rn&&rt.layers.test(z.layers)){let Vt=yt.side;yt.side=un,yt.needsUpdate=!0,$i(rt,B,z,Fe,yt,Qe),yt.side=Vt,yt.needsUpdate=!0,Ze=!0}}if(Ze===!0)ke.updateMultisampleRenderTarget(se),ke.updateRenderTargetMipmap(se)}if(S.setRenderTarget(Me,ve,Be),S.setClearColor(Y,W),Re!==void 0)z.viewport=Re;S.toneMapping=ze}function ti(v,F,B){let z=F.isScene===!0?F.overrideMaterial:null;for(let N=0,se=v.length;N<se;N++){let he=v[N],{object:Me,geometry:ve,group:Be,material:ze}=he;if(ze.allowOverride===!0&&z!==null)ze=z;if(Me.layers.test(B.layers))$i(Me,F,B,ve,ze,Be)}}function $i(v,F,B,z,N,se){if(v.onBeforeRender(S,F,B,z,N,se),v.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),N.onBeforeRender(S,F,B,z,v,se),N.transparent===!0&&N.side===rn&&N.forceSinglePass===!1)N.side=un,N.needsUpdate=!0,S.renderBufferDirect(B,F,z,N,v,se),N.side=hs,N.needsUpdate=!0,S.renderBufferDirect(B,F,z,N,v,se),N.side=rn;else S.renderBufferDirect(B,F,z,N,v,se);v.onAfterRender(S,F,B,z,N,se)}function Yi(v,F,B){if(F.isScene!==!0)F=Xe;let z=Ne.get(v),N=u.state.lights,se=u.state.shadowsArray,he=N.state.version,Me=O.getParameters(v,N.state,se,F,B),ve=O.getProgramCacheKey(Me),Be=z.programs;if(z.environment=v.isMeshStandardMaterial?F.environment:null,z.fog=F.fog,z.envMap=(v.isMeshStandardMaterial?Dt:Rt).get(v.envMap||z.environment),z.envMapRotation=z.environment!==null&&v.envMap===null?F.environmentRotation:v.envMapRotation,Be===void 0)v.addEventListener("dispose",ne),Be=new Map,z.programs=Be;let ze=Be.get(ve);if(ze!==void 0){if(z.currentProgram===ze&&z.lightsStateVersion===he)return Zr(v,Me),ze}else Me.uniforms=O.getUniforms(v),v.onBeforeCompile(Me,S),ze=O.acquireProgram(Me,ve),Be.set(ve,ze),z.uniforms=Me.uniforms;let Re=z.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)Re.clippingPlanes=xe.uniform;if(Zr(v,Me),z.needsLights=Jr(v),z.lightsStateVersion=he,z.needsLights)Re.ambientLightColor.value=N.state.ambient,Re.lightProbe.value=N.state.probe,Re.directionalLights.value=N.state.directional,Re.directionalLightShadows.value=N.state.directionalShadow,Re.spotLights.value=N.state.spot,Re.spotLightShadows.value=N.state.spotShadow,Re.rectAreaLights.value=N.state.rectArea,Re.ltc_1.value=N.state.rectAreaLTC1,Re.ltc_2.value=N.state.rectAreaLTC2,Re.pointLights.value=N.state.point,Re.pointLightShadows.value=N.state.pointShadow,Re.hemisphereLights.value=N.state.hemi,Re.directionalShadowMap.value=N.state.directionalShadowMap,Re.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Re.spotShadowMap.value=N.state.spotShadowMap,Re.spotLightMatrix.value=N.state.spotLightMatrix,Re.spotLightMap.value=N.state.spotLightMap,Re.pointShadowMap.value=N.state.pointShadowMap,Re.pointShadowMatrix.value=N.state.pointShadowMatrix;return z.currentProgram=ze,z.uniformsList=null,ze}function Yr(v){if(v.uniformsList===null){let F=v.currentProgram.getUniforms();v.uniformsList=_r.seqWithValue(F.seq,v.uniforms)}return v.uniformsList}function Zr(v,F){let B=Ne.get(v);B.outputColorSpace=F.outputColorSpace,B.batching=F.batching,B.batchingColor=F.batchingColor,B.instancing=F.instancing,B.instancingColor=F.instancingColor,B.instancingMorph=F.instancingMorph,B.skinning=F.skinning,B.morphTargets=F.morphTargets,B.morphNormals=F.morphNormals,B.morphColors=F.morphColors,B.morphTargetsCount=F.morphTargetsCount,B.numClippingPlanes=F.numClippingPlanes,B.numIntersection=F.numClipIntersection,B.vertexAlphas=F.vertexAlphas,B.vertexTangents=F.vertexTangents,B.toneMapping=F.toneMapping}function Eo(v,F,B,z,N){if(F.isScene!==!0)F=Xe;ke.resetTextureUnits();let se=F.fog,he=z.isMeshStandardMaterial?F.environment:null,Me=L===null?S.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:rr,ve=(z.isMeshStandardMaterial?Dt:Rt).get(z.envMap||he),Be=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,ze=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!B.morphAttributes.position,Ze=!!B.morphAttributes.normal,dt=!!B.morphAttributes.color,Et=qn;if(z.toneMapped){if(L===null||L.isXRRenderTarget===!0)Et=S.toneMapping}let gt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,rt=gt!==void 0?gt.length:0,Fe=Ne.get(z),yt=u.state.lights;if(st===!0){if(J===!0||v!==E){let Ae=v===E&&z.id===G;xe.setState(z,v,Ae)}}let Qe=!1;if(z.version===Fe.__version){if(Fe.needsLights&&Fe.lightsStateVersion!==yt.state.version)Qe=!0;else if(Fe.outputColorSpace!==Me)Qe=!0;else if(N.isBatchedMesh&&Fe.batching===!1)Qe=!0;else if(!N.isBatchedMesh&&Fe.batching===!0)Qe=!0;else if(N.isBatchedMesh&&Fe.batchingColor===!0&&N.colorTexture===null)Qe=!0;else if(N.isBatchedMesh&&Fe.batchingColor===!1&&N.colorTexture!==null)Qe=!0;else if(N.isInstancedMesh&&Fe.instancing===!1)Qe=!0;else if(!N.isInstancedMesh&&Fe.instancing===!0)Qe=!0;else if(N.isSkinnedMesh&&Fe.skinning===!1)Qe=!0;else if(!N.isSkinnedMesh&&Fe.skinning===!0)Qe=!0;else if(N.isInstancedMesh&&Fe.instancingColor===!0&&N.instanceColor===null)Qe=!0;else if(N.isInstancedMesh&&Fe.instancingColor===!1&&N.instanceColor!==null)Qe=!0;else if(N.isInstancedMesh&&Fe.instancingMorph===!0&&N.morphTexture===null)Qe=!0;else if(N.isInstancedMesh&&Fe.instancingMorph===!1&&N.morphTexture!==null)Qe=!0;else if(Fe.envMap!==ve)Qe=!0;else if(z.fog===!0&&Fe.fog!==se)Qe=!0;else if(Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==xe.numPlanes||Fe.numIntersection!==xe.numIntersection))Qe=!0;else if(Fe.vertexAlphas!==Be)Qe=!0;else if(Fe.vertexTangents!==ze)Qe=!0;else if(Fe.morphTargets!==Re)Qe=!0;else if(Fe.morphNormals!==Ze)Qe=!0;else if(Fe.morphColors!==dt)Qe=!0;else if(Fe.toneMapping!==Et)Qe=!0;else if(Fe.morphTargetsCount!==rt)Qe=!0}else Qe=!0,Fe.__version=z.version;let Vt=Fe.currentProgram;if(Qe===!0)Vt=Yi(z,F,N);let On=!1,x=!1,D=!1,V=Vt.getUniforms(),j=Fe.uniforms;if(we.useProgram(Vt.program))On=!0,x=!0,D=!0;if(z.id!==G)G=z.id,x=!0;if(On||E!==v){if(we.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();V.setValue(A,"projectionMatrix",v.projectionMatrix),V.setValue(A,"viewMatrix",v.matrixWorldInverse);let De=V.map.cameraPosition;if(De!==void 0)De.setValue(A,le.setFromMatrixPosition(v.matrixWorld));if(Ue.logarithmicDepthBuffer)V.setValue(A,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)V.setValue(A,"isOrthographic",v.isOrthographicCamera===!0);if(E!==v)E=v,x=!0,D=!0}if(N.isSkinnedMesh){V.setOptional(A,N,"bindMatrix"),V.setOptional(A,N,"bindMatrixInverse");let Ae=N.skeleton;if(Ae){if(Ae.boneTexture===null)Ae.computeBoneTexture();V.setValue(A,"boneTexture",Ae.boneTexture,ke)}}if(N.isBatchedMesh){if(V.setOptional(A,N,"batchingTexture"),V.setValue(A,"batchingTexture",N._matricesTexture,ke),V.setOptional(A,N,"batchingIdTexture"),V.setValue(A,"batchingIdTexture",N._indirectTexture,ke),V.setOptional(A,N,"batchingColorTexture"),N._colorsTexture!==null)V.setValue(A,"batchingColorTexture",N._colorsTexture,ke)}let ye=B.morphAttributes;if(ye.position!==void 0||ye.normal!==void 0||ye.color!==void 0)Oe.update(N,B,Vt);if(x||Fe.receiveShadow!==N.receiveShadow)Fe.receiveShadow=N.receiveShadow,V.setValue(A,"receiveShadow",N.receiveShadow);if(z.isMeshGouraudMaterial&&z.envMap!==null)j.envMap.value=ve,j.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1;if(z.isMeshStandardMaterial&&z.envMap===null&&F.environment!==null)j.envMapIntensity.value=F.environmentIntensity;if(x){if(V.setValue(A,"toneMappingExposure",S.toneMappingExposure),Fe.needsLights)wo(j,D);if(se&&z.fog===!0)K.refreshFogUniforms(j,se);K.refreshMaterialUniforms(j,z,re,Z,u.state.transmissionRenderTarget[v.id]),_r.upload(A,Yr(Fe),j,ke)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0)_r.upload(A,Yr(Fe),j,ke),z.uniformsNeedUpdate=!1;if(z.isSpriteMaterial)V.setValue(A,"center",N.center);if(V.setValue(A,"modelViewMatrix",N.modelViewMatrix),V.setValue(A,"normalMatrix",N.normalMatrix),V.setValue(A,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Ae=z.uniformsGroups;for(let De=0,jt=Ae.length;De<jt;De++){let Mn=Ae[De];ge.update(Mn,Vt),ge.bind(Mn,Vt)}}return Vt}function wo(v,F){v.ambientLightColor.needsUpdate=F,v.lightProbe.needsUpdate=F,v.directionalLights.needsUpdate=F,v.directionalLightShadows.needsUpdate=F,v.pointLights.needsUpdate=F,v.pointLightShadows.needsUpdate=F,v.spotLights.needsUpdate=F,v.spotLightShadows.needsUpdate=F,v.rectAreaLights.needsUpdate=F,v.hemisphereLights.needsUpdate=F}function Jr(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(v,F,B){let z=Ne.get(v);if(z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1)z.__useRenderToTexture=!1;Ne.get(v.texture).__webglTexture=F,Ne.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:B,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,F){let B=Ne.get(v);B.__webglFramebuffer=F,B.__useDefaultFramebuffer=F===void 0};let To=A.createFramebuffer();this.setRenderTarget=function(v,F=0,B=0){L=v,U=F,C=B;let z=!0,N=null,se=!1,he=!1;if(v){let ve=Ne.get(v);if(ve.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(A.FRAMEBUFFER,null),z=!1;else if(ve.__webglFramebuffer===void 0)ke.setupRenderTarget(v);else if(ve.__hasExternalTextures)ke.rebindTextures(v,Ne.get(v.texture).__webglTexture,Ne.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Re=v.depthTexture;if(ve.__boundDepthTexture!==Re){if(Re!==null&&Ne.has(Re)&&(v.width!==Re.image.width||v.height!==Re.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(v)}}let Be=v.texture;if(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)he=!0;let ze=Ne.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(ze[F]))N=ze[F][B];else N=ze[F];se=!0}else if(v.samples>0&&ke.useMultisampledRTT(v)===!1)N=Ne.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(ze))N=ze[B];else N=ze;M.copy(v.viewport),R.copy(v.scissor),H=v.scissorTest}else M.copy(_e).multiplyScalar(re).floor(),R.copy(He).multiplyScalar(re).floor(),H=tt;if(B!==0)N=To;if(we.bindFramebuffer(A.FRAMEBUFFER,N)&&z)we.drawBuffers(v,N);if(we.viewport(M),we.scissor(R),we.setScissorTest(H),se){let ve=Ne.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,B)}else if(he){let ve=F;for(let Be=0;Be<v.textures.length;Be++){let ze=Ne.get(v.textures[Be]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Be,ze.__webglTexture,B,ve)}}else if(v!==null&&B!==0){let ve=Ne.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ve.__webglTexture,B)}G=-1},this.readRenderTargetPixels=function(v,F,B,z,N,se,he,Me=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ne.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&he!==void 0)ve=ve[he];if(ve){we.bindFramebuffer(A.FRAMEBUFFER,ve);try{let Be=v.textures[Me],{format:ze,type:Re}=Be;if(!Ue.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(F>=0&&F<=v.width-z&&(B>=0&&B<=v.height-N)){if(v.textures.length>1)A.readBuffer(A.COLOR_ATTACHMENT0+Me);A.readPixels(F,B,z,N,Le.convert(ze),Le.convert(Re),se)}}finally{let Be=L!==null?Ne.get(L).__webglFramebuffer:null;we.bindFramebuffer(A.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(v,F,B,z,N,se,he,Me=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ne.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&he!==void 0)ve=ve[he];if(ve)if(F>=0&&F<=v.width-z&&(B>=0&&B<=v.height-N)){we.bindFramebuffer(A.FRAMEBUFFER,ve);let Be=v.textures[Me],{format:ze,type:Re}=Be;if(!Ue.textureFormatReadable(ze))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Re))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=A.createBuffer();if(A.bindBuffer(A.PIXEL_PACK_BUFFER,Ze),A.bufferData(A.PIXEL_PACK_BUFFER,se.byteLength,A.STREAM_READ),v.textures.length>1)A.readBuffer(A.COLOR_ATTACHMENT0+Me);A.readPixels(F,B,z,N,Le.convert(ze),Le.convert(Re),0);let dt=L!==null?Ne.get(L).__webglFramebuffer:null;we.bindFramebuffer(A.FRAMEBUFFER,dt);let Et=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await wd(A,Et,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ze),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,se),A.deleteBuffer(Ze),A.deleteSync(Et),se}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,F=null,B=0){let z=Math.pow(2,-B),N=Math.floor(v.image.width*z),se=Math.floor(v.image.height*z),he=F!==null?F.x:0,Me=F!==null?F.y:0;ke.setTexture2D(v,0),A.copyTexSubImage2D(A.TEXTURE_2D,B,0,0,he,Me,N,se),we.unbindTexture()};let Kr=A.createFramebuffer(),Zi=A.createFramebuffer();if(this.copyTextureToTexture=function(v,F,B=null,z=null,N=0,se=null){if(se===null)if(N!==0)cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=N,N=0;else se=0;let he,Me,ve,Be,ze,Re,Ze,dt,Et,gt=v.isCompressedTexture?v.mipmaps[se]:v.image;if(B!==null)he=B.max.x-B.min.x,Me=B.max.y-B.min.y,ve=B.isBox3?B.max.z-B.min.z:1,Be=B.min.x,ze=B.min.y,Re=B.isBox3?B.min.z:0;else{let ye=Math.pow(2,-N);if(he=Math.floor(gt.width*ye),Me=Math.floor(gt.height*ye),v.isDataArrayTexture)ve=gt.depth;else if(v.isData3DTexture)ve=Math.floor(gt.depth*ye);else ve=1;Be=0,ze=0,Re=0}if(z!==null)Ze=z.x,dt=z.y,Et=z.z;else Ze=0,dt=0,Et=0;let rt=Le.convert(F.format),Fe=Le.convert(F.type),yt;if(F.isData3DTexture)ke.setTexture3D(F,0),yt=A.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)ke.setTexture2DArray(F,0),yt=A.TEXTURE_2D_ARRAY;else ke.setTexture2D(F,0),yt=A.TEXTURE_2D;A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment);let Qe=A.getParameter(A.UNPACK_ROW_LENGTH),Vt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),On=A.getParameter(A.UNPACK_SKIP_PIXELS),x=A.getParameter(A.UNPACK_SKIP_ROWS),D=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,gt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,gt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Be),A.pixelStorei(A.UNPACK_SKIP_ROWS,ze),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Re);let V=v.isDataArrayTexture||v.isData3DTexture,j=F.isDataArrayTexture||F.isData3DTexture;if(v.isDepthTexture){let ye=Ne.get(v),Ae=Ne.get(F),De=Ne.get(ye.__renderTarget),jt=Ne.get(Ae.__renderTarget);we.bindFramebuffer(A.READ_FRAMEBUFFER,De.__webglFramebuffer),we.bindFramebuffer(A.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Mn=0;Mn<ve;Mn++){if(V)A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ne.get(v).__webglTexture,N,Re+Mn),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ne.get(F).__webglTexture,se,Et+Mn);A.blitFramebuffer(Be,ze,he,Me,Ze,dt,he,Me,A.DEPTH_BUFFER_BIT,A.NEAREST)}we.bindFramebuffer(A.READ_FRAMEBUFFER,null),we.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(N!==0||v.isRenderTargetTexture||Ne.has(v)){let ye=Ne.get(v),Ae=Ne.get(F);we.bindFramebuffer(A.READ_FRAMEBUFFER,Kr),we.bindFramebuffer(A.DRAW_FRAMEBUFFER,Zi);for(let De=0;De<ve;De++){if(V)A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ye.__webglTexture,N,Re+De);else A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ye.__webglTexture,N);if(j)A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ae.__webglTexture,se,Et+De);else A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ae.__webglTexture,se);if(N!==0)A.blitFramebuffer(Be,ze,he,Me,Ze,dt,he,Me,A.COLOR_BUFFER_BIT,A.NEAREST);else if(j)A.copyTexSubImage3D(yt,se,Ze,dt,Et+De,Be,ze,he,Me);else A.copyTexSubImage2D(yt,se,Ze,dt,Be,ze,he,Me)}we.bindFramebuffer(A.READ_FRAMEBUFFER,null),we.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(j)if(v.isDataTexture||v.isData3DTexture)A.texSubImage3D(yt,se,Ze,dt,Et,he,Me,ve,rt,Fe,gt.data);else if(F.isCompressedArrayTexture)A.compressedTexSubImage3D(yt,se,Ze,dt,Et,he,Me,ve,rt,gt.data);else A.texSubImage3D(yt,se,Ze,dt,Et,he,Me,ve,rt,Fe,gt);else if(v.isDataTexture)A.texSubImage2D(A.TEXTURE_2D,se,Ze,dt,he,Me,rt,Fe,gt.data);else if(v.isCompressedTexture)A.compressedTexSubImage2D(A.TEXTURE_2D,se,Ze,dt,gt.width,gt.height,rt,gt.data);else A.texSubImage2D(A.TEXTURE_2D,se,Ze,dt,he,Me,rt,Fe,gt);if(A.pixelStorei(A.UNPACK_ROW_LENGTH,Qe),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Vt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,On),A.pixelStorei(A.UNPACK_SKIP_ROWS,x),A.pixelStorei(A.UNPACK_SKIP_IMAGES,D),se===0&&F.generateMipmaps)A.generateMipmap(yt);we.unbindTexture()},this.initRenderTarget=function(v){if(Ne.get(v).__webglFramebuffer===void 0)ke.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)ke.setTextureCube(v,0);else if(v.isData3DTexture)ke.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)ke.setTexture2DArray(v,0);else ke.setTexture2D(v,0);we.unbindTexture()},this.resetState=function(){U=0,C=0,L=null,we.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}var io="pie-duo-office-media-v01",Qa=[{id:"crystal-gold",name:"Crystal Gold",plain:"Clear glass, gold light — Cohen reference",glassBg:"rgba(20,25,40,0.45)",glassBorder:"rgba(255,233,168,0.55)",accent:"#f2c94c",glow:"#38bdf8"},{id:"electric-cobalt",name:"Electric Cobalt",plain:"Gemini glass — deep blue light",glassBg:"rgba(10,20,60,0.48)",glassBorder:"rgba(125,211,252,0.6)",accent:"#38bdf8",glow:"#2563eb"},{id:"magenta-sunset",name:"Magenta Sunset",plain:"Gemini glass — pink and violet dusk",glassBg:"rgba(50,12,45,0.48)",glassBorder:"rgba(249,168,212,0.6)",accent:"#f472b6",glow:"#a855f7"},{id:"emerald-abyss",name:"Emerald Abyss",plain:"Gemini glass — deep green water",glassBg:"rgba(4,40,34,0.48)",glassBorder:"rgba(110,231,183,0.6)",accent:"#2dd4bf",glow:"#059669"},{id:"amber-neon",name:"Amber Neon",plain:"Gemini glass — warm amber glow",glassBg:"rgba(45,28,4,0.48)",glassBorder:"rgba(252,211,77,0.62)",accent:"#fbbf24",glow:"#f97316"}];function bc(e){return Qa.find((t)=>t.id===e)??Qa[0]}var ja=[{id:"crystal-clear",name:"Crystal Clear",hex:"#e8f4ff",opacity:0.34},{id:"dawn-desert-gold",name:"Dawn Desert Gold",hex:"#f2c94c",opacity:0.42},{id:"earth-brown",name:"Earth Brown",hex:"#a9744f",opacity:0.46},{id:"stone-gray",name:"Stone Gray",hex:"#9aa7b4",opacity:0.44},{id:"river-teal",name:"River Teal",hex:"#14b8a6",opacity:0.44},{id:"sky-blue",name:"Sky Blue",hex:"#38bdf8",opacity:0.42},{id:"ember-red",name:"Ember Red",hex:"#ef4444",opacity:0.44},{id:"crown-amethyst-violet",name:"Crown Amethyst Violet",hex:"#a855f7",opacity:0.44}];function Tr(e){return ja.find((t)=>t.id===e)??ja[0]}var Es=[{id:"library",name:"Library",plain:"Bookcases — translucent colour-coded spines, gold crosses",bg:"#2a1f16",panel:"#4a3421",accent:"#f2c94c",pattern:"shelves"},{id:"gallery",name:"Gallery",plain:"Journey panels and Christian art in gold frames",bg:"#1c2745",panel:"#2c3d6b",accent:"#ffe9a8",pattern:"frames"},{id:"academy",name:"Academy Board",plain:"Hebrew letters board — Alef to Tav, living allies",bg:"#12362e",panel:"#1c5548",accent:"#a7f3d0",pattern:"letters"},{id:"storehouse",name:"Storehouse Shelf",plain:"Cards and clear cartridges on shelves — enquiries only",bg:"#33241a",panel:"#5a4030",accent:"#fbbf24",pattern:"shelf-cards"},{id:"garden",name:"Garden Window",plain:"Window to green hills and morning light",bg:"#173a2e",panel:"#7dd3a8",accent:"#fef3c7",pattern:"window"},{id:"starfield",name:"Starfield Glass",plain:"Translucent glass to the stars — Gemini sky",bg:"#070d24",panel:"#16265c",accent:"#7dd3fc",pattern:"stars"},{id:"quiet",name:"Quiet Plain",plain:"Calm plain wall, one gold cross — nothing shouting",bg:"#232c42",panel:"#2e3a58",accent:"#f2c94c",pattern:"cross"},{id:"zen-calm",name:"Zen Calm",plain:"Quiet garden wall — bamboo, stones, still water, gold cross light",bg:"#10241f",panel:"#1d3d33",accent:"#f2c94c",pattern:"zen"},{id:"jerusalem-sunset",name:"Jerusalem Sunset",plain:"Stone city at sunset, golden dome, lit windows — reference backdrop",bg:"#2a1c3e",panel:"#6b4a3a",accent:"#f2c94c",pattern:"city"}];function Sc(e){return Es.find((t)=>t.id===e)??Es[0]}var so={id:"zen-calm",name:"Zen Calm",plain:"Quiet 3D garden around Pie Duo — bamboo, stone lanterns, still pond, raked rings, slow breathing gold light. Be a light. Be saved.",garden:["bamboo","stone lanterns","still pond","raked gravel rings","smooth stones","soft mist","breathing gold light"],breathMs:8000};function fu(e,t){if(t||!Number.isFinite(e))return 0.5;return 0.5+0.5*Math.sin(e/so.breathMs*Math.PI*2)}function Gi(e){let t=typeof e==="number"&&Number.isFinite(e)?e:174;return Math.max(0,Math.min(180,t))+0}function pu(e){return Math.round(Math.max(0,Math.min(44,(180-Gi(e))*0.28))*10)/10}function Ar(e){let t=e&&typeof e==="object"?e:{},n=t.gestureFix032!==!0||t.gestureFix041!==!0,i=_i.some((s)=>s.id===t.cartLoaded)?String(t.cartLoaded):null;return{saveVersion:9,glass:bc(t.glass).id,shell:Tr(t.shell).id,labels:t.labels!==!1,sound:t.sound===!0,starfield:t.starfield!==!1,hingeDeg:n?174:Gi(t.hingeDeg),wallNorth:Es.some((s)=>s.id===t.wallNorth)?String(t.wallNorth):"library",wallEntry:Es.some((s)=>s.id===t.wallEntry)?String(t.wallEntry):"gallery",zenCalm:t.zenCalm===!0,gestureMode:n?"fun":t.gestureMode==="custom"?"custom":Sr(t.gestureMode).id,gestures:n?xr(null,"fun"):t.gestureMode==="custom"?xr(t.gestures,"custom"):xr(null,Sr(t.gestureMode).id),deviceYaw:n?0:Mr(t.deviceYaw),devicePitch:n?0:Er(t.devicePitch),gestureFix032:!0,gestureFix041:!0,idleStyle:lo(t.idleStyle).id,screenSize:t.fillScreen06===!0?Rr(t.screenSize).id:"fill",screenWide051:!0,fillScreen06:!0,cartLoaded:i,cartAdded:Ka([...Ka(t.cartAdded),...i?[i]:[]]),cartStamps:Ka([...Ka(t.cartStamps),...i?[i]:[]]),profileName:typeof t.profileName==="string"&&t.profileName.trim()?t.profileName.trim().slice(0,24):"Player 1",avatar:wr.some((s)=>s.id===t.avatar)?String(t.avatar):"cross",lastApp:Un.some((s)=>s.id===t.lastApp)?String(t.lastApp):"home",quizRight:fn(t.quizRight,99999),quizBest:fn(t.quizRight,99999)>0?Math.min(fn(t.quizBest,999),fn(t.quizRight,99999)):fn(t.quizBest,999),duelPlayed:fn(t.duelPlayed,99999),duelWins:fn(t.duelPlayed,99999)>0?Math.min(fn(t.duelWins,99999),fn(t.duelPlayed,99999)):fn(t.duelWins,99999),shekels:fn(t.shekels,999999),gemsSeen:Jn(t.gemsSeen,zi.map((s)=>s.name)),bibleAt:pn(t.bibleAt,yi.length),bibleMarks:wy(t.bibleMarks,yi.length),movieAt:pn(t.movieAt,Ac.length),galleryAt:pn(t.galleryAt,Cc.length),achievementsSeen:Jn(t.achievementsSeen,ho.map((s)=>s.id)),favourites:Jn(t.favourites,Un.map((s)=>s.id)),recents:Jn(t.recents,Un.map((s)=>s.id)).slice(0,6),notices:Array.isArray(t.notices)?t.notices.filter((s)=>typeof s==="string"&&!s.startsWith("kind:")).map((s)=>s.slice(0,140)).slice(0,20):[],bibleNote:typeof t.bibleNote==="string"?t.bibleNote.slice(0,500):"",charityDone:Jn(t.charityDone,br.map((s)=>s.id)),charityPaid:Jn([...Jn(t.charityPaid,br.map((s)=>s.id)),...Array.isArray(t.notices)?t.notices.filter((s)=>typeof s==="string"&&s.startsWith("kind:")).map((s)=>s.slice(5)):[]],br.map((s)=>s.id)),textSize:[100,112,125].includes(t.textSize)?t.textSize:100,enquiry:Jn(t.enquiry,Ir.map((s)=>s.name)),bookId:As(t.bookId).id,bookSpread:Rn(t.bookSpread,As(t.bookId)),bookMarks:Ty(t.bookMarks),bookTurns:fn(t.bookTurns,99999),bookLargeText:t.bookLargeText===!0,bookPlaces:Ay(t.bookPlaces),observanceCards:Array.isArray(t.observanceCards)?Jn(t.observanceCards,Ts.map((s)=>s.id)):Ts.map((s)=>s.id)}}var mu=[{id:"closed",label:"Closed",deg:0},{id:"laptop",label:"Laptop",deg:105},{id:"book",label:"Book",deg:135},{id:"flat",label:"Flat",deg:180}],gu=[{id:"game",label:"Game",icon:"\uD83C\uDFAE",plain:"Quick four-battle Cluster Dual here — full Four-Card Reserve and Shalom Town in Pie Duo",live:!0},{id:"movies",label:"Movies",icon:"\uD83C\uDFAC",plain:"Giant Pie Cinema Wall panel player here — not a finished feature",live:!0},{id:"music",label:"Music",icon:"\uD83C\uDFB5",plain:"Shalom Sound Pie — your own music files, on this device, nothing uploaded",live:!0},{id:"cartridges",label:"Cartridges",icon:"\uD83D\uDC8E",plain:"Clear digital cartridges — slide one inside the Pie Duo. Physical concept only",live:!0}],yu=[{id:"screen",label:"Look at screen",plain:"Zoom to both Pie OS screens"},{id:"desk",label:"Look at desk",plain:"See the whole office / media space"},{id:"office",label:"Office side",plain:"Turn to the office — desk, monitor, lamp, skyline"},{id:"cinema",label:"Cinema side",plain:"Turn to the IMAX-type giant Pie Cinema Wall"},{id:"walls",label:"Other walls",plain:"Turn around — north and entry walls, your choices"},{id:"zen",label:"Zen Calm",plain:"Quiet 3D garden around Pie Duo — bamboo, lanterns, still pond"},{id:"home",label:"Home view",plain:"Reset — screens to you, Pie OS live"}],eo=[{id:"front",label:"Front",plain:"Both screens, gold hinge, cross emblem"},{id:"side",label:"Side",plain:"Hinge fold, thin translucent shell"},{id:"top",label:"Top",plain:"Cartridge slot and gold spine"}];function _u(e){return eo.find((t)=>t.id===e)??eo[0]}var vu={name:"Office / Media Space",plain:"Office on one side, IMAX-type giant Pie Cinema Wall on the other, options for the other walls — Pie Duo centre, Pie OS on its screens.",motto:"Be a light. Be saved.",office:["marble desk","monitor","desk lamp","books","plant","skyline window","chair","rug","floor lamp"],cinema:["IMAX-type giant Pie Cinema Wall (original, not IMAX)","gold curtains","cinema seats","projector beam","speakers"],walls:["north wall — your choice","entry wall — your choice","Library","Gallery","Academy Board","Storehouse Shelf","Garden Window","Starfield Glass","Quiet Plain","Zen Calm"],zen:["3D Zen Calm quiet garden","bamboo","stone lanterns","still pond","raked rings","breathing gold light"],glass:["translucent glass panels","live glass colour themes","starfield","SVG blueprint views"],media:["Game, Movies, Music doors","clear cartridges on the desk","speakers"],credit:"Assists: Claude's working office concept and Gemini's glass study, consulted at Cohen's direction. Original Cohen code and geometry here — no code or assets copied, downloads not captured, Gemini preview blank and unproven."};function ro(e,t,n){return Math.max(t,Math.min(n,Number.isFinite(e)?e:0))}var Cr=[{id:"pinch",name:"Pinch Pie Duo",plain:"Two fingers anywhere on the Pie Duo or the space around it: spread to make the Pie Duo bigger, pinch together to make it smaller. Open and close with the gold hinge or buttons. You will see the size change as you move."},{id:"twist",name:"Twist rotate",plain:"Two fingers anywhere twist to turn the Pie Duo left or right, up to 42° each way — not all the way around. The screens stay facing you and Pie OS stays live the whole time."},{id:"hingeSwipe",name:"Drag Pie Duo",plain:"Hold the gold ✋ Drag Pie Duo handle at the bottom and move your finger: sideways turns it, up or down tilts it. Swipe the gold hinge up to open, down to close, sideways to rotate. Tapping the hinge never closes it by accident."},{id:"roomFlick",name:"Room flick",plain:"Drag the space around the Pie Duo — or swipe clearly sideways on the screens — to look left or right, and flick to let it glide. Views turn you to the office, cinema and other walls."},{id:"tapCart3d",name:"Tap 3D cartridges",plain:"Tap a clear digital cartridge on the shelf and watch it slide inside the Pie Duo bay at the top; tap the bay to open it, Eject slides it back out. In the 3D space, Look at desk and tap one there too. The cartridge shelf on the right screen always works too. Physical cartridges are a concept only, not made or sold."}],ws=[{id:"gentle",name:"Gentle",plain:"Calm start: pinch, hinge swipe, tap cartridges. No twist, no room flick.",on:["pinch","hingeSwipe","tapCart3d"]},{id:"fun",name:"Fun for people",plain:"Everything on: pinch, twist, hinge swipe, room flick, tap cartridges.",on:["pinch","twist","hingeSwipe","roomFlick","tapCart3d"]},{id:"pro",name:"Pro hands",plain:"Everything on, faster twist, fold, hinge and room for confident hands.",on:["pinch","twist","hingeSwipe","roomFlick","tapCart3d"]},{id:"buttons",name:"Buttons only",plain:"Gesture switches off. Open, close, rotate, tilt, zoom, look and load all have buttons or sliders.",on:[]}],Cs={title:"✝️ Pie Duo Gestures — plain words",motto:"Be a light. Be saved.",intro:"Pick up the Pie Duo and use Pie OS at the same time. One fun unity — no button outside the Duo, no double click. Easiest: the gold dock at the bottom of the Duo — ◐ Open/Close, ✋ Drag, ⟳ Turn, ↻ Flip — always there. Flip shows the clear back with the cross emblem; tap ↻ Flip again for the screens. When untouched, Pie Duo idles gently — float or glow, your colour — and stops the moment you touch; still under Reduced Motion. Or hold the gold ✋ Drag Pie Duo handle and move. Taps and typing belong to Pie OS. One finger up or down scrolls; clearly sideways looks around the room.",gesturesTitle:"The five gestures",modesTitle:"Choose your hands — right here in Customize",closing:"Each gesture can also be switched on or off by itself below. Choosing a mode resets those switches to that mode. Screen size, idle style and shell and glass colours are in Customize too. Open, close, rotate, flip — your way, for everybody."};function Sr(e){return ws.find((t)=>t.id===e)??ws[1]}function xr(e,t){let n=e&&typeof e==="object"?e:null,i=Sr(t).on,s={};for(let r of Cr)s[r.id]=n&&typeof n[r.id]==="boolean"?Boolean(n[r.id]):i.includes(r.id);return s}function Mr(e){let t=typeof e==="number"&&Number.isFinite(e)?e:0;return Math.max(-42,Math.min(42,t))+0}function Er(e){let t=typeof e==="number"&&Number.isFinite(e)?e:0;return Math.max(-18,Math.min(18,t))+0}function xu(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return 0;let n=t-e;while(n>180)n-=360;while(n<-180)n+=360;return Math.max(-24,Math.min(24,n))}function bu(e,t,n=10){if(!Number.isFinite(e)||!Number.isFinite(t)||Math.hypot(e,t)<n)return null;return Math.abs(e)>28&&Math.abs(e)>Math.abs(t)*2?"room":"scroll"}function Su(e,t,n,i){let s=Number.isFinite(n)?n:0,r=Number.isFinite(i)?i:0,a=(o)=>Math.round(o*100)/100;return{yaw:a(Mr(Mr(e)+s*0.28)),pitch:a(Er(Er(t)+r*0.14))}}function Mc(e,t){let n=Number.isFinite(e)&&e>0?e:1,i=Number.isFinite(t)&&t>0?t:1;return Math.max(0.55,Math.min(1.15,n*i))}function Ec(e,t,n){if(!n||!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return 0;let i=e/t*0.012;return Math.abs(i)<0.002?0:Math.max(-0.035,Math.min(0.035,i))}var Mu=[{id:"left",label:"◀ Rotate left",yaw:-24,pitch:0},{id:"front",label:"Front",yaw:0,pitch:0},{id:"right",label:"Rotate right ▶",yaw:24,pitch:0},{id:"tilt",label:"Tilt up",yaw:0,pitch:-10},{id:"desk",label:"Desk tilt",yaw:-14,pitch:10}],_i=[{id:"book",name:"Book Pie",letter:"ס",color:"#14b8a6",icon:"\uD83D\uDCDA",plain:"Digital 3D book — games, learning, community, gallery. Placed in Storehouse first",door:"books",place:"walls",integration:"Storehouse shelf light answers; glass 3D book opens, two pages side by side"},{id:"game",name:"Game Pie",letter:"א",color:"#38bdf8",icon:"\uD83C\uDFAE",plain:"Cohen Laban Universe — info here, full 23-level game in Pie Duo",door:"game",place:"office",integration:"Office monitor and screens show the Universe; Alef light in the bay inside Pie Duo"},{id:"movie",name:"Movie Pie",letter:"ת",color:"#f472b6",icon:"\uD83C\uDFAC",plain:"COHEN LABAN journey panels here — not a finished feature, original not IMAX",door:"movies",place:"cinema",integration:"Giant Pie Cinema Wall and projector answer; view turns to cinema"},{id:"music",name:"Shalom Sound Pie",letter:"ש",color:"#2dd4bf",icon:"\uD83C\uDFB5",plain:"Your own music files, on this device only",door:"music",place:"cinema",integration:"Speakers and screens open your music picker; nothing uploaded"},{id:"bible",name:"Bible Pie",letter:"ב",color:"#f5b841",icon:"\uD83D\uDCD6",plain:"Bible opened and studied — interlinear reader in Pie Duo",door:"bible",place:"office",integration:"Monitor and north light warm gold; study panel opens"},{id:"hebrew",name:"Hebrew Pie",letter:"ל",color:"#a3e635",icon:"\uD83C\uDF93",plain:"Learn letters with Ren — sound, meaning, one word",door:"learn",place:"office",integration:"Letter gems light up; Academy panel opens"},{id:"duel",name:"Cluster Dual Pie",letter:"ז",color:"#ef4444",icon:"⚔️",plain:"Cluster Dual info here — letters are allies, never attacked",door:"game",place:"cinema",integration:"Cinema wall shows the duel arena colours; Zayin inside Pie Duo"},{id:"gallery",name:"Gallery Pie",letter:"ה",color:"#a855f7",icon:"\uD83D\uDDBC️",plain:"Journey panels and Christian art",door:"gallery",place:"walls",integration:"Other walls turn to you; gallery light in the room"},{id:"store",name:"Storehouse Pie",letter:"מ",color:"#fbbf24",icon:"\uD83D\uDED2",plain:"Cards and clear designs — enquiries only, no fake checkout",door:"store",place:"walls",integration:"Storehouse panel opens; Mem water light in the bay inside Pie Duo"},{id:"zen",name:"Zen Calm Pie",letter:"ו",color:"#34d399",icon:"\uD83C\uDF3F",plain:"Quiet 3D garden — bamboo, pond, breathing light",door:"zen",place:"zen",integration:"Zen Calm garden grows around Pie Duo"},{id:"community",name:"Community Pie",letter:"ח",color:"#60a5fa",icon:"\uD83D\uDC65",plain:"Community pass and play — crew consulted while building, no AI chat here, nothing faked",door:"community",place:"desk",integration:"Whole space view; community panel opens"}];function Kt(e){return _i.find((t)=>t.id===e)??null}function Ka(e){if(!Array.isArray(e))return[];return[...new Set(e.filter((t)=>typeof t==="string"&&_i.some((n)=>n.id===t)))]}function Eu(e,t){let n=wc(e,t);if(n==="refuse")return[];if(n==="already")return["inside"];if(n==="swap")return["ejecting","inserting","inside"];return["inserting","inside"]}function wu(e){let t=Kt(e);return t?`${t.icon} ${t.name} inside Pie Duo — tap bay to open`:"Cartridge bay empty — tap a clear cartridge to place it inside Pie Duo"}function wc(e,t){if(!Kt(t))return"refuse";if(!e)return"load";return e===t?"already":"swap"}var Rs={name:"Fun for people",plain:"Spin Pie Duo, tap letter gems to learn, collect a stamp for every cartridge you load, sparkles when a cartridge clicks in. Pass and play — no losing, nothing punished.",stampsTotal:_i.length};function Ps(e){let t=Gi(e);return t<20?"closed":t<70?"ajar":"open"}function Tu(e,t=0){let n=Gi(e),i=[0,105,135,180],s=Number.isFinite(t)?t:0;if(s>0.45)return i.find((a)=>a>n+4)??180;if(s<-0.45)return[...i].reverse().find((a)=>a<n-4)??0;let r=i.reduce((a,o)=>Math.abs(o-n)<Math.abs(a-n)?o:a);if(Math.abs(r-n)<=12)return r;return n<90?0:174}var to=[{id:"fill",name:"Fill",plain:"Wide screens fill your whole screen edge to edge — office, cinema and Zen are one View away"},{id:"cozy",name:"Cozy",plain:"Taller use pose, more office and cinema space around Pie Duo"},{id:"wide",name:"Wide",plain:"Two wide screens, similar look to Cohen's reference image — screen shape only, not hardware specs. Apps open taller so taps stay real; turn phone sideways for widest screens"},{id:"large",name:"Large",plain:"Taller larger Pie Duo screens"},{id:"max",name:"Max",plain:"Biggest taller screens, space peeks around the edges"}];function Rr(e){return to.find((t)=>t.id===e)??to[0]}function Au(e,t,n){let i=typeof t==="number"&&Number.isFinite(t)&&t>0?t:390,s=typeof n==="number"&&Number.isFinite(n)&&n>0?n:844,r=Rr(e).id;if(r==="fill"){let d=Math.max(120,s-54),h=Math.round((i-26)/2/Math.max(1,d-8)*100)/100;return{width:i,height:s,bodyHeight:d,eachAspect:h}}if(r==="wide"){let d=Math.round(Math.min(i*0.98,1180,Math.max(280,(s-92)*2.667))),h=Math.round(d/2.667),f=Math.round((d-28)/2/Math.max(1,h-10)*100)/100;return{width:d,height:h+59,bodyHeight:h,eachAspect:f}}let a=r==="cozy"?[0.9,0.82,820,700]:r==="max"?[0.985,0.94,1240,880]:[0.96,0.88,980,820],o=Math.round(Math.min(i*a[0],a[2])),l=Math.round(Math.min(s*a[1],a[3])),c=Math.round((o-42)/2/Math.max(1,l-70)*100)/100;return{width:o,height:l,bodyHeight:l-54,eachAspect:c}}function ao(e){return typeof e==="number"&&Number.isFinite(e)&&e>=100&&e<=110}var oo=[{id:"fill-wide",name:"Fill Wide",plain:"Both wide screens fill your screen, side by side",hingeDeg:174,screenSize:"fill",pitch:0},{id:"laptop",name:"Laptop",plain:"Wide screens tilted up on the deck, hinge 105 degrees",hingeDeg:105,screenSize:"wide",pitch:-9},{id:"book",name:"Book",plain:"Book angle for reading and study, hinge 135 degrees",hingeDeg:135,screenSize:"fill",pitch:0},{id:"flat",name:"Flat",plain:"Fully flat 180 degrees, both screens one wide surface",hingeDeg:180,screenSize:"fill",pitch:0}];function Cu(e,t){let n=Gi(e),i=Rr(t).id;if(ao(n))return"laptop";if(i!=="fill")return null;if(n>=176)return"flat";if(n>=128&&n<=142)return"book";if(n>=160)return"fill-wide";return null}var no=[{id:"float",name:"Float",plain:"Gentle 3D float and sway when untouched — stops on touch"},{id:"glow",name:"Glow",plain:"No move — shell colour light breathes softly"},{id:"still",name:"Still",plain:"Idle off — Pie Duo rests exactly where you left it"}];function lo(e){return no.find((t)=>t.id===e)??no[0]}function Tc(e,t,n){let i=lo(t).id;if(n||i==="still"||!Number.isFinite(e))return{y:0,yaw:0,pitch:0,glow:0.5};let s=e/1000,r=0.5+0.5*Math.sin(s*(Math.PI*2/6));if(i==="glow")return{y:0,yaw:0,pitch:0,glow:r};return{y:Math.round(Math.sin(s*(Math.PI*2/7))*5*100)/100,yaw:Math.round(Math.sin(s*(Math.PI*2/11))*2.4*100)/100,pitch:Math.round(Math.sin(s*(Math.PI*2/9)+1.2)*1.1*100)/100,glow:r}}var Un=[{id:"home",label:"Home",icon:"⌂",plain:"Pie OS home — continue, profile, both screens yours"},{id:"game",label:"Cohen Laban Universe",icon:"\uD83C\uDF0D",plain:"Games — quick Cluster Dual here, full Shalom Town game in Pie Duo"},{id:"learn",label:"Academy",icon:"\uD83C\uDF93",plain:"Hebrew Learning quiz with Ren — letters, sounds, one word"},{id:"bible",label:"Bible",icon:"\uD83D\uDCD6",plain:"Bible study reader — opened and studied, never a weapon"},{id:"movies",label:"Movies",icon:"\uD83C\uDFAC",plain:"Giant Pie Cinema Wall panel player — not a finished feature"},{id:"music",label:"Music",icon:"\uD83C\uDFB5",plain:"Your own music files, on this device, nothing uploaded"},{id:"gallery",label:"Gallery",icon:"\uD83D\uDDBC️",plain:"Journey panels viewer — Christian art scenes"},{id:"achievements",label:"Achievements",icon:"\uD83C\uDFC6",plain:"Collection — observance cards, Christmas Eve Nun ner lamp card Psalm 119:105, stamps, trophies and progress"},{id:"library",label:"Library",icon:"\uD83D\uDC8E",plain:"Digital cartridges, observance card shelf, added apps and quick resume"},{id:"books",label:"3D Books",icon:"\uD83D\uDCDA",plain:"Book cartridge — digital 3D book games learning community gallery, two glass pages side by side"},{id:"store",label:"Store",icon:"\uD83D\uDED2",plain:"Storehouse designs — enquiries only, no fake checkout"},{id:"community",label:"Community",icon:"\uD83D\uDC65",plain:"Pass and play — crew consulted while building, no AI chat here, nothing faked"},{id:"sync",label:"Cloud Sync",icon:"☁️",plain:"Save export and import — no account cloud yet, honest"},{id:"charity",label:"Charity",icon:"❤️",plain:"Give with a pure heart — enquiries only, no fake donation"},{id:"settings",label:"Settings",icon:"⚙️",plain:"Customize Pie Duo — gestures, walls, glass, shell, views"},{id:"cartridges",label:"Cartridges",icon:"\uD83D\uDC8E",plain:"Clear digital 3D cartridges — place inside the Pie Duo, open, eject, swap"},{id:"zen",label:"Zen Calm",icon:"\uD83C\uDF3F",plain:"Quiet 3D garden around Pie Duo"},{id:"walls",label:"Other walls",icon:"\uD83E\uDDF1",plain:"North and entry wall options"}];function Pr(e){return Un.find((t)=>t.id===e)??Un[0]}function co(e){let t=typeof e==="string"?e.trim().toLowerCase():"";if(!t)return[...Un];let n=t.split(/\s+/).filter(Boolean);return Un.map((s,r)=>{let a=s.label.toLowerCase(),o=`${a} ${s.plain.toLowerCase()} ${s.id}`;if(!n.every((c)=>o.includes(c)))return null;let l=r/100;if(a===t)l-=100;else if(a.startsWith(t))l-=50;else if(a.includes(t))l-=25;for(let c of n)if(a===c)l-=10;else if(a.startsWith(c))l-=6;else if(a.includes(c))l-=3;return{a:s,score:l}}).filter((s)=>s!==null).sort((s,r)=>s.score-r.score).map((s)=>s.a)}var wr=[{id:"cross",icon:"✝️",name:"Gold Cross"},{id:"alef",icon:"א",name:"Alef Ally"},{id:"tav",icon:"ת",name:"Tav Gate"},{id:"lamp",icon:"\uD83E\uDE94",name:"Lamp"},{id:"earth",icon:"\uD83C\uDF0D",name:"Earth"},{id:"dove",icon:"\uD83D\uDD4A️",name:"Dove"}];function Ru(e){return wr.find((t)=>t.id===e)??wr[0]}function fn(e,t){let n=typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0;return Math.max(0,Math.min(t,n))}function pn(e,t){if(!t)return 0;return((typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0)%t+t)%t}function Jn(e,t){if(!Array.isArray(e))return[];return[...new Set(e.filter((n)=>typeof n==="string"&&t.includes(n)))]}function wy(e,t){if(!Array.isArray(e))return[];return[...new Set(e.filter((n)=>typeof n==="number"&&Number.isInteger(n)&&n>=0&&n<t))]}var zi=[{glyph:"א",name:"Alef",sound:"silent",meaning:"ox, beginning",value:1,word:"אָב",translit:"av",gloss:"father",color:"#e8edf2"},{glyph:"ב",name:"Bet",sound:"b",meaning:"house",value:2,word:"בַּיִת",translit:"bayit",gloss:"house",color:"#a9744f"},{glyph:"ג",name:"Gimel",sound:"g",meaning:"camel",value:3,word:"גָּמָל",translit:"gamal",gloss:"camel",color:"#a9744f"},{glyph:"ד",name:"Dalet",sound:"d",meaning:"door",value:4,word:"דֶּלֶת",translit:"delet",gloss:"door",color:"#22c55e"},{glyph:"ה",name:"He",sound:"h",meaning:"window, behold",value:5,word:"הַר",translit:"har",gloss:"mountain",color:"#22c55e"},{glyph:"ו",name:"Vav",sound:"v",meaning:"hook, and",value:6,word:"וָו",translit:"vav",gloss:"hook",color:"#22c55e"},{glyph:"ז",name:"Zayin",sound:"z",meaning:"sword",value:7,word:"זָהָב",translit:"zahav",gloss:"gold",color:"#ef4444"},{glyph:"ח",name:"Chet",sound:"ch",meaning:"fence, wall",value:8,word:"חַיִּים",translit:"chayyim",gloss:"life",color:"#ef4444"},{glyph:"ט",name:"Tet",sound:"t",meaning:"good",value:9,word:"טוֹב",translit:"tov",gloss:"good",color:"#ef4444"},{glyph:"י",name:"Yod",sound:"y",meaning:"hand",value:10,word:"יָד",translit:"yad",gloss:"hand",color:"#facc15"},{glyph:"כ",name:"Kaf",sound:"k",meaning:"palm",value:20,word:"כַּף",translit:"kaf",gloss:"palm",color:"#facc15"},{glyph:"ל",name:"Lamed",sound:"l",meaning:"goad, learn",value:30,word:"לָמַד",translit:"lamad",gloss:"he learned",color:"#facc15"},{glyph:"מ",name:"Mem",sound:"m",meaning:"water",value:40,word:"מַיִם",translit:"mayim",gloss:"water",color:"#14b8a6"},{glyph:"נ",name:"Nun",sound:"n",meaning:"fish",value:50,word:"נֵר",translit:"ner",gloss:"lamp",color:"#14b8a6"},{glyph:"ס",name:"Samekh",sound:"s",meaning:"support",value:60,word:"סֵפֶר",translit:"sefer",gloss:"book, scroll",color:"#14b8a6"},{glyph:"ע",name:"Ayin",sound:"ʿ (deep throat)",meaning:"spring, fountain",value:70,word:"עַיִן",translit:"ayin",gloss:"spring, fountain",color:"#a855f7"},{glyph:"פ",name:"Pe",sound:"p",meaning:"mouth",value:80,word:"פֶּה",translit:"peh",gloss:"mouth",color:"#a855f7"},{glyph:"צ",name:"Tsadi",sound:"ts",meaning:"righteous",value:90,word:"צַדִּיק",translit:"tzaddik",gloss:"righteous one",color:"#a855f7"},{glyph:"ק",name:"Qof",sound:"q",meaning:"back of the head",value:100,word:"קוֹל",translit:"qol",gloss:"voice",color:"#f97316"},{glyph:"ר",name:"Resh",sound:"r",meaning:"head",value:200,word:"רֹאשׁ",translit:"rosh",gloss:"head",color:"#f97316"},{glyph:"ש",name:"Shin",sound:"sh",meaning:"tooth, fire",value:300,word:"שָׁלוֹם",translit:"shalom",gloss:"peace",color:"#f97316"},{glyph:"ת",name:"Tav",sound:"t",meaning:"mark, final gate",value:400,word:"תּוֹרָה",translit:"Torah",gloss:"teaching",color:"#e8edf2"}];function Pu(e,t){let n=pn(e,zi.length),i=[n,(n+5)%22,(n+11)%22,(n+17)%22],s=pn(t,4),r=[...i.slice(s),...i.slice(0,s)];return{letter:zi[n],choices:r.map((a)=>zi[a]),answer:r.indexOf(n)}}function Iu(e,t){if(e.name==="Alef"&&t.name==="Tav"||e.name==="Tav"&&t.name==="Alef")return"draw";return e.value>t.value?"win":e.value<t.value?"lose":"draw"}var yi=[{ref:"Genesis 1:1",theme:"In the beginning — God creates"},{ref:"Psalm 119:105",theme:"A lamp and a light for the path"},{ref:"Joshua 1:9",theme:"Be strong and of good courage"},{ref:"Proverbs 3:5",theme:"Trust in the LORD with all thine heart"},{ref:"Isaiah 40:31",theme:"Wait upon the LORD, renew strength"},{ref:"Matthew 5:14",theme:"Ye are the light of the world"},{ref:"John 1:1",theme:"In the beginning was the Word"},{ref:"John 8:12",theme:"I am the light of the world"}],Ac=[{title:"The Journey Begins",icon:"\uD83C\uDF05",plain:"Young Cohen, Bible and backpack, morning light — claymation panel, honestly a panel player here, not a finished feature."},{title:"Letters Come Alive",icon:"א",plain:"Alef to Tav, living allies of light — never attacked, always helping."},{title:"Shalom Town",icon:"\uD83C\uDFF0",plain:"Plaza, fountain, Bethel Chapel and neighbours learning together."},{title:"Be a light. Be saved.",icon:"✝️",plain:"The motto over the stone city at sunset. Full film in the making, stepwise."}],Cc=[{title:"Earth and Stone City",icon:"\uD83C\uDF0D",plain:"Reference home — Earth, stone city, gold light, Pie Duo centre."},{title:"Clear Cartridges",icon:"\uD83D\uDC8E",plain:"Translucent colour-coded digital cartridges, gold letters."},{title:"Zen Calm Garden",icon:"\uD83C\uDF3F",plain:"Bamboo, stone lanterns, still pond, raked gravel rings."},{title:"Holy Water Capsule",icon:"\uD83D\uDCA7",plain:"Shores of Sharon and Jordan holy water — never Jerusalem sand."}],Ir=[{name:"Book Cartridge — Digital 3D Book",plain:"Placed in Storehouse first. Clear Samekh cartridge, glass book with games, learning, community and gallery pages. Digital here; physical concept only, not made or sold. Enquiry only."},{name:"Letter Cards — clusters of three",plain:"63×88 translucent gold-lettered, one Zero Card introduces the colour code. Enquiry only."},{name:"Tav Gate Card — standalone",plain:"Bought on its own, never in a cluster, with one clear Zero Card. Enquiry only."},{name:"White Moccasins",plain:"White ankle moccasins, gold and blue beads. Enquiry only."},{name:"Translucent Notebook",plain:"Colour-coded EDC notebook with achievement slots. Enquiry only."}],Ts=[{id:"christmas-eve-nun-2026",icon:"✝️",name:"Christmas Eve — Nun, Lamp",observance:"Christmas Eve",dateLabel:"December 24, 2026",dateISO:"2026-12-24",greeting:"Merry Christmas Eve, Cohen",glyph:"נ",letter:"Nun",sound:"n",meaning:"fish",value:50,word:"נֵר",translit:"ner",gloss:"lamp",ref:"Psalm 119:105",quote:"Thy word is a lamp unto my feet, and a light unto my path.",motto:"Be a light. Be saved.",plain:"Observance card for your collection — Nun, ner, lamp. Kept on this device."}];var ho=[{id:"first-light",icon:"✝️",name:"First Light",plain:"Open Pie Duo home"},{id:"cart-1",icon:"\uD83D\uDC8E",name:"Cartridge Click",plain:"Load your first digital cartridge"},{id:"cart-10",icon:"\uD83C\uDFC6",name:"Ten Stamps",plain:"Collect 10 cartridge stamps"},{id:"cart-11",icon:"\uD83D\uDC51",name:"Full Shelf",plain:"Collect all 11 cartridge stamps"},{id:"book-1",icon:"\uD83D\uDCDA",name:"First Pages",plain:"Turn a page in the digital 3D book"},{id:"quiz-5",icon:"\uD83C\uDF93",name:"Ren's Student",plain:"Answer 5 Hebrew quiz questions right"},{id:"quiz-best-5",icon:"\uD83D\uDD25",name:"Letter Streak",plain:"Best quiz streak of 5"},{id:"duel-1",icon:"⚔️",name:"Cluster Dual Win",plain:"Win a Cluster Dual quick match — bots go home righteous"},{id:"duel-5",icon:"\uD83D\uDC51",name:"Dual Champion",plain:"Win 5 Cluster Dual quick matches"},{id:"gems-8",icon:"א",name:"Letter Friends",plain:"Meet 8 letter gems"},{id:"bible-mark",icon:"\uD83D\uDCD6",name:"Lamp Bookmark",plain:"Bookmark a Bible verse"},{id:"zen",icon:"\uD83C\uDF3F",name:"Zen Calm",plain:"Rest in the quiet garden"}];function Rc(e){let t=["first-light"];if(e.cartStamps.length>=1)t.push("cart-1");if(e.cartStamps.length>=10)t.push("cart-10");if(e.cartStamps.length>=11)t.push("cart-11");if(e.quizRight>=5)t.push("quiz-5");if(e.quizBest>=5)t.push("quiz-best-5");if(e.duelWins>=1)t.push("duel-1");if(e.duelWins>=5)t.push("duel-5");if(e.gemsSeen.length>=8)t.push("gems-8");if(e.bibleMarks.length>=1)t.push("bible-mark");if(e.zenCalm)t.push("zen");if((e.bookTurns??0)>=1)t.push("book-1");return t}function Lu(e){return e.cartStamps.length*20+e.quizRight*10+e.duelWins*25+e.gemsSeen.length*5+e.bibleMarks.length*10+Math.min(e.bookTurns??0,50)*2}function Du(e){let t=fn(e,999999),n=Math.floor(Math.sqrt(t/50))+1,i=(n-1)*(n-1)*50,s=n*n*50;return{level:n,into:t-i,need:s-i}}var br=[{id:"pray",name:"Pray for someone today"},{id:"kind-word",name:"Speak a kind word"},{id:"share",name:"Share food or help a neighbour"},{id:"learn",name:"Learn a Hebrew letter and teach it"},{id:"light",name:"Be a light — one good work"}];function Nu(e,t){if(!Un.some((n)=>n.id===t))return e.slice(0,6);return[t,...e.filter((n)=>n!==t)].slice(0,6)}function Lr(e,t){return e.includes(t)?e.filter((n)=>n!==t):[...e,t]}function Uu(e,t){return[t.slice(0,140),...e.filter((n)=>!n.startsWith("kind:"))].slice(0,20)}function Is(e){if(["game","learn","movies","gallery","achievements","library","books","cartridges","zen","home","settings","walls"].includes(e))return"Play here";if(["music","sync","bible","community"].includes(e))return"On this device";return"Enquiries only"}function Fu(e){if(e[0])return"activate";if(e[1])return"back";if(e[4])return"prev";if(e[5])return"next";if(e[9])return"settings";if(e[12])return"up";if(e[13])return"down";if(e[14])return"left";if(e[15])return"right";return null}var Hi=[{id:"letters-of-light",title:"Letters of Light",category:"Learning",icon:"א",color:"#facc15",plain:"Meet the Hebrew letters, living allies — sound, meaning, number, one word. Full quiz in Academy.",pages:[{icon:"✝️",heading:"Letters of Light",body:"Be a light. Be saved. Twenty-two letters walk with you — allies, never enemies. Say each sound out loud, then turn the page."},{icon:"א",heading:"Alef א · Bet ב",body:"Alef — silent, ox and beginning, number 1, אָב av, father. Bet — b, house, number 2, בַּיִת bayit, house. The beginning makes a home."},{icon:"ג",heading:"Gimel ג · Dalet ד",body:"Gimel — g, camel, number 3. Dalet — d, door, number 4, דֶּלֶת delet, door. Walk through the door and learn."},{icon:"ל",heading:"Lamed ל learns",body:"Lamed — l, goad and learn, number 30. לָמַד lamad — he learned. Ren quizzes you in Academy; this book keeps the letters near."},{icon:"מ",heading:"Mem מ · Nun נ",body:"Mem — m, water, number 40, מַיִם mayim, water. Nun — n, fish, number 50, נֵר ner, lamp. Water and lamp-light for the path."},{icon:"ס",heading:"Samekh ס — sefer",body:"Samekh — s, support, number 60. סֵפֶר sefer — book, scroll. This Book Pie cartridge carries Samekh, the letter that holds the book up."},{icon:"ש",heading:"Shin ש · Tav ת",body:"Shin — sh, fire, number 300, שָׁלוֹם shalom, peace. Tav — t, mark and final gate, number 400. Alef to Tav, beginning to gate."},{icon:"\uD83C\uDFC6",heading:"Your turn",body:"Open Academy and answer Ren out loud. Collect letter gems, earn stamps, and teach one letter to a friend today."}]},{id:"shalom-town-tales",title:"Shalom Town Tales",category:"Games",icon:"\uD83C\uDF0D",color:"#38bdf8",plain:"A gentle game story — plaza, fountain, chapel, neighbours learning together.",pages:[{icon:"\uD83C\uDF05",heading:"Shalom Town Tales",body:"Morning light over the plaza. The fountain sparkles, neighbours wave, and your letter companions are ready to walk with you."},{icon:"⛲",heading:"The healing fountain",body:"Rest here and be refreshed. In Pie Duo the town is yours to explore — labels appear when you are near, nothing blocks your play."},{icon:"⛪",heading:"Bethel Chapel",body:"A quiet place to pray and study. The Bible is opened and studied here, never used as a weapon."},{icon:"\uD83C\uDF93",heading:"Lamed Letter School",body:"Each level frees a letter character and teaches its sound, shape, meaning and a real Hebrew word. Twenty-three levels, Alef to Tav."},{icon:"⚔️",heading:"Cluster Dual",body:"Your letter cards deliver verse light. Bad bots are sent home to become righteous — nobody is killed, letters are never attacked."},{icon:"\uD83C\uDFC6",heading:"Achievement card",body:"Finish a level, earn its card. Your favourite card shines on Home, in your collection, and in Cluster Dual."},{icon:"\uD83D\uDED2",heading:"The Storehouse",body:"Clear cards, capsules and designs with honest labels. Enquiries only — confirmed outside the app, nothing fake."},{icon:"✝️",heading:"Be a light",body:"Play, learn, collect, interact — then go and be a light in your own town today. Be a light. Be saved."}]},{id:"cluster-dual-guide",title:"Cluster Dual Guide",category:"Games",icon:"⚔️",color:"#ef4444",plain:"How Cluster Dual works — four-card reserve, higher value, Alef meets Tav.",pages:[{icon:"⚔️",heading:"Cluster Dual Guide",body:"A duel of letter cards. Letters deliver the blows but are never targeted — they are your allies, always safe."},{icon:"\uD83C\uDCCF",heading:"Four-Card Reserve",body:"Draw four cards, reserve three, reveal the fourth. Refill one, then the final three one by one — twenty-two battles in the full duel."},{icon:"\uD83D\uDD22",heading:"Higher value wins",body:"Alef is 1, Tav is 400. The higher letter value wins the battle. A tie scores no point for either side."},{icon:"א",heading:"Alef meets Tav",body:"Beginning meets final gate: Alef against Tav is a draw, and the round is replayed. That is the canon — it never changes."},{icon:"\uD83D\uDC65",heading:"Pass and play",body:"Two players, one Pie Duo, taking turns with kindness. Community here is same-device — no chat, nothing faked."},{icon:"\uD83E\uDE99",heading:"Pure Shekels",body:"Win shekels in the game to replay and collect. Pure Shekels are in-game only — never real money, never dollars."},{icon:"\uD83C\uDFAE",heading:"Play it here",body:"Games on Pie OS deals a quick four-battle match right now. The full twenty-two-card duel lives in Pie Duo."},{icon:"✝️",heading:"Good game",body:"Win or learn — no losing is punished here. Shake hands, thank your letters, and play again."}]},{id:"community-of-light",title:"Community of Light",category:"Community",icon:"\uD83D\uDC65",color:"#60a5fa",plain:"Learning together — family, friends, pass and play, kind words.",pages:[{icon:"\uD83D\uDC65",heading:"Community of Light",body:"Cohen Series is about community learning. Clean, clear, consistent, orderly — honest labels and progress saved."},{icon:"\uD83C\uDFE0",heading:"Learn at home",body:"Read a page together, say the Hebrew word out loud, and let the youngest reader turn the page. Easy for everybody."},{icon:"\uD83E\uDD1D",heading:"Pass and play",body:"Hand the Pie Duo over. Player one, player two — the scoreboard in Community keeps it friendly."},{icon:"\uD83D\uDCAC",heading:"Kind words",body:"Speak a kind word today. Charity on Pie OS turns kind acts into a daily habit, one small light at a time."},{icon:"\uD83C\uDF93",heading:"Teach one letter",body:"Learn a letter, teach a letter. That is how the community grows — each one, teach one, with patience."},{icon:"✉️",heading:"Enquiries, honestly",body:"Storehouse and charity are enquiries by email, awaiting confirmation. No fake checkout, no donation taken in the app."},{icon:"\uD83D\uDD4A️",heading:"Safe and simple",body:"No open chat, no accounts faked. Families can trust what the labels say — what is here is really here."},{icon:"✝️",heading:"Be a light together",body:"A community of light is built page by page, letter by letter, friend by friend. Be a light. Be saved."}]},{id:"gallery-of-the-journey",title:"Gallery of the Journey",category:"Gallery",icon:"\uD83D\uDDBC️",color:"#a855f7",plain:"Journey panels — Earth and stone city, clear cartridges, Zen garden, holy water.",pages:[{icon:"\uD83D\uDDBC️",heading:"Gallery of the Journey",body:"Panels from the Cohen Laban journey — handcrafted scenes of faith, Hebrew, church, questions, music and discovery."},{icon:"\uD83C\uDF0D",heading:"Earth and stone city",body:"The reference home: Earth rising, stone city at sunset, gold light, and Pie Duo centre with both screens alive."},{icon:"\uD83D\uDC8E",heading:"Clear cartridges",body:"Translucent colour-coded digital cartridges with gold letters — games, movies, music, books and more, placed inside Pie Duo."},{icon:"\uD83C\uDF3F",heading:"Zen Calm garden",body:"Bamboo, stone lanterns, a still pond and raked gravel rings. Quiet rest around the Duo, breathing gold light."},{icon:"\uD83D\uDCA7",heading:"Holy water capsule",body:"Every capsule holds Shores of Sharon and Jordan holy water, with no label text on the capsule itself."},{icon:"\uD83C\uDFAC",heading:"The Journey Begins",body:"Young Cohen, Bible and backpack, morning light. The film and comic grow stepwise — Cohen shows, not tells."},{icon:"\uD83C\uDFF0",heading:"Shalom Town",body:"Plaza, fountain, chapel and neighbours. The town in the gallery is the town you play in Pie Duo."},{icon:"✝️",heading:"Motto over the city",body:"Be a light. Be saved. — over the stone city at sunset, on both screens, every day."}]},{id:"bible-study-companion",title:"Bible Study Companion",category:"Bible study",icon:"\uD83D\uDCD6",color:"#f5b841",plain:"Study references and themes — open your Bible; full interlinear reader in Pie Duo.",pages:[{icon:"\uD83D\uDCD6",heading:"Bible Study Companion",body:"Opened and studied, never a weapon. This book gives references and themes — open your Bible and read the words there."},{icon:"\uD83C\uDF05",heading:"Genesis 1:1",body:"In the beginning — God creates. Study theme: beginnings, light, and the God who speaks worlds into being."},{icon:"\uD83E\uDE94",heading:"Psalm 119:105",body:"A lamp and a light for the path. Study theme: God's word guiding each step, Nun's lamp נֵר ner."},{icon:"\uD83D\uDCAA",heading:"Joshua 1:9",body:"Be strong and of good courage. Study theme: courage for the journey, God with you wherever you go."},{icon:"❤️",heading:"Proverbs 3:5",body:"Trust in the LORD with all thine heart. Study theme: trust over leaning on your own understanding."},{icon:"\uD83E\uDD85",heading:"Isaiah 40:31",body:"Wait upon the LORD, renew strength. Study theme: waiting, wings, running and not growing weary."},{icon:"\uD83D\uDCA1",heading:"Matthew 5:14 · John 8:12",body:"Ye are the light of the world; I am the light of the world. Study theme: the motto — Be a light. Be saved."},{icon:"\uD83D\uDD16",heading:"Your journal",body:"Bookmark a reference in Bible on Pie OS and write what you learned. The full interlinear KJV reader lives in Pie Duo."}]},{id:"storehouse-catalogue",title:"Storehouse Catalogue",category:"Storehouse",icon:"\uD83D\uDED2",color:"#fbbf24",plain:"What the Storehouse holds — real designs, honest labels, enquiries only.",pages:[{icon:"\uD83D\uDED2",heading:"Storehouse Catalogue",body:"Placed in Storehouse first: the Book Cartridge itself. Real designs, honest labels, enquiries only — no invented prices."},{icon:"\uD83D\uDCDA",heading:"Book Cartridge",body:"Clear Samekh cartridge with this glass 3D book inside — games, learning, community, gallery. Digital here; physical concept only."},{icon:"\uD83C\uDCCF",heading:"Letter cards",body:"Clusters of three, 63×88 translucent and gold-lettered, one Zero Card introducing the colour code in each cluster."},{icon:"\uD83D\uDC51",heading:"Tav Gate Card",body:"Standalone, bought on its own, never in a cluster — its purchase includes one clear Zero Card."},{icon:"\uD83D\uDCA7",heading:"Capsules",body:"Eight capsules, blue Alef-Bet-Gimel through black and gold Tav, each holding Shores of Sharon and Jordan holy water."},{icon:"\uD83D\uDC5F",heading:"White moccasins",body:"White ankle moccasins with gold and blue beads — a real design with real making specs, enquiry only."},{icon:"\uD83D\uDCD3",heading:"Translucent notebook",body:"Colour-coded notebook with achievement slots — your letters, stamps and study notes in one place."},{icon:"✉️",heading:"How enquiries work",body:"Add to your enquiry, send the email, and wait for confirmation outside the app. Nothing is charged here, ever."}]}];function As(e){return Hi.find((t)=>t.id===e)??Hi[0]}function Dr(e){return Math.max(1,Math.ceil(e.pages.length/2))}function Rn(e,t){let n=typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0;return Math.max(0,Math.min(Dr(t)-1,n))}function ku(e,t){let n=Rn(t,e),i=e.pages[n*2]??e.pages[0],s=e.pages[n*2+1]??{icon:"✝️",heading:"Be a light. Be saved.",body:"The end of this book — and the beginning of doing it. Turn back and read again, or pick another book."};return[i,s]}function Ou(e,t,n){return Rn(Rn(t,e)+n,e)}function Pc(e,t){return`${e}:${t}`}function Ty(e){if(!Array.isArray(e))return[];let t=new Set(Hi.flatMap((n)=>Array.from({length:Dr(n)},(i,s)=>Pc(n.id,s))));return[...new Set(e.filter((n)=>typeof n==="string"&&t.has(n)))].slice(0,60)}function uo(e,t){return Math.round((Rn(t,e)+1)/Dr(e)*100)}function Ay(e){let t=e&&typeof e==="object"?e:{},n={};for(let i of Hi)if(i.id in t)n[i.id]=Rn(t[i.id],i);return n}var Q=(e)=>document.getElementById(e),Cy=Q("status"),ju=Q("info-title"),ef=Q("info-body"),Bu=Q("info-extra"),_=Ar(null);try{_=Ar(JSON.parse(window.localStorage.getItem(io)??"null"))}catch{}var zu=0,Hu=!1,je=()=>{window.clearTimeout(zu),zu=window.setTimeout(()=>{try{window.localStorage.setItem(io,JSON.stringify(_))}catch{if(!Hu)Hu=!0,Ee("Save could not write on this device — progress may not keep. Export a save in Cloud Sync.")}},180)},Ee=(e)=>{Cy.textContent=e},Gu=0;function bt(e){let t=document.getElementById("gesture-toast");if(!t)return;t.textContent=e,t.classList.add("show"),window.clearTimeout(Gu),Gu=window.setTimeout(()=>t.classList.remove("show"),1100)}var Uc=null,Fc=null,kc=null,ks=null,Gc=null,tf=null,Or=null,Br=null,zr=null,Hr=null,Ns=[],mo=null;function vo(){Ns.forEach(({el:e,url:t})=>{e.pause(),e.remove(),URL.revokeObjectURL(t)}),Ns.length=0,mo=null}var Ls=null;function Qt(){if(!_.sound)return;try{Ls??=new AudioContext,Ls.resume().catch(()=>{});let e=Ls.createOscillator(),t=Ls.createGain(),n=Ls.currentTime;e.type="sine",e.frequency.value=659.25,t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(0.1,n+0.03),t.gain.exponentialRampToValueAtTime(0.001,n+0.5),e.connect(t).connect(Ls.destination),e.start(n),e.stop(n+0.55)}catch{}}function it(e=12){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;try{navigator.vibrate?.(e)}catch{}}var Ry=[["⌂","Home","Pie OS home — continue and profile","home","Home"],["\uD83C\uDF0D","Cohen Laban Universe","Play Cluster Dual here","game","Universe"],["\uD83C\uDF93","Academy","Hebrew Learning quiz with Ren","learn","Academy"],["\uD83D\uDDBC️","Gallery","Journey panels viewer","gallery","Gallery"],["\uD83D\uDED2","Store","Storehouse — enquiries only","store","Store"],["⚙️","Settings","Customize Pie Duo your way","settings","Settings"]],Py=[["\uD83D\uDCD6","Bible","Study","bible","Bible"],["א","Hebrew Learning","Quiz","learn","Hebrew"],["\uD83C\uDFAE","Games","Play here","game","Games"],["\uD83C\uDFAC","Movies","Panel player","movies","Movies"],["\uD83C\uDFC6","Achievements","Collection","achievements","Awards"],["\uD83D\uDC65","Community","Pass and play","community","People"],["☁️","Cloud Sync","Save backup","sync","Cloud"],["❤️","Charity","Kind acts","charity","Charity"]],xo=!1,bn=!1,nf=!1,Kn=null,sf=!1;function Sn(){let e=document.getElementById("device");if(!e)return;let t=document.getElementById("customize"),n=bn||_.screenSize==="wide"&&mn==="home"&&(!t||t.hidden)&&!xo;e.dataset.layout=_.screenSize==="fill"&&!bn?"fill":n?"wide":"use",e.dataset.pose=bn?"laptop":"";let i=Au(_.screenSize,window.innerWidth,window.innerHeight);e.dataset.eachAspect=String(i.eachAspect);let s=document.getElementById("rotate-hint");if(s)s.hidden=!(n&&!nf&&window.matchMedia("(max-width: 640px) and (orientation: portrait)").matches)}var Wu={home:["Pie OS Home","Office on one side, giant cinema on the other, your choice on the other walls. Both screens are yours — continue where you left off."],game:["\uD83C\uDFAE Games — Cluster Dual","Play here now: pick a letter card, higher value wins the battle, Alef vs Tav is a draw and replays. Letters are allies delivering verse light; bad bots go home righteous, never killed. Full Shalom Town 23-level Universe lives in Pie Duo."],movies:["\uD83C\uDFAC Movies — Giant Pie Cinema Wall","IMAX-type giant screen (original Pie design, not IMAX). Panel player here — COHEN LABAN journey panels, honestly not a finished feature film."],music:["\uD83C\uDFB5 Music — Shalom Sound Pie","Pick your own music files and listen here on this device, with pause and stop. Nothing is uploaded, no streaming claimed."],cartridges:["\uD83D\uDC8E Cartridges — inside Pie Duo","Tap a clear cartridge on the shelf and it slides inside the Pie Duo bay at the top, futuristic handheld style. Screens, cinema wall, monitor and room light all answer. Tap the bay to open, Eject slides it back out. Physical cartridges are a concept only, not made or sold, no price."],learn:["\uD83C\uDF93 Academy — Hebrew Learning","Ren quizzes you: say the answer out loud, then Ren teaches it. 22 letters, living allies — sound, meaning, number, one word."],bible:["\uD83D\uDCD6 Bible — Study Reader","Opened and studied, never a weapon. References with short KJV theme phrases here and your journal on this device; the full interlinear KJV reader lives in Pie Duo. No verse text is generated here — the one exact KJV quote is on your Christmas Eve observance card in Collection."],store:["\uD83D\uDED2 Store — Storehouse","Book Cartridge placed here first. Real designs, honest labels, enquiries only — no fake checkout, no invented prices, no payment taken here."],books:["\uD83D\uDCDA 3D Books — Book Cartridge","A digital 3D book on the Pie Duo: two glass pages side by side, smooth page turn. Games, learning, community, gallery, Bible study and Storehouse books. Placed in Storehouse first; digital here, physical concept only."],community:["\uD83D\uDC65 Community — Pass and Play","Same-device pass and play. Crew consulted while building; no AI chat in this space, no accounts, nothing faked."],achievements:["\uD83C\uDFC6 Achievements — Collection","Your observance cards, stamps and trophies, kept on this device. Pure Shekels are in-game only, never real money."],library:["\uD83D\uDC8E Library","Your digital cartridges, observance card shelf, favourite apps, recents and quick resume — on this device."],sync:["☁️ Cloud Sync — Save Backup","Honest: no account cloud yet. Export your save file here and import it on another device — your progress travels with you."],charity:["❤️ Charity — Be a Light","Kind acts and prayer journal on this device. No donation is taken here — enquiries only."],settings:["⚙️ Settings","Customize opens inside the screens: screen size, idle, gestures, views, walls, colour options, labels, sound, Zen Calm, blueprint."],gallery:["\uD83D\uDDBC️ Gallery","Journey panels viewer — Earth and stone city, clear cartridges, Zen garden, holy water capsule."],walls:["\uD83E\uDDF1 Other walls","Office stays one side, giant cinema stays the other. North and entry walls are yours — pick in Customize."],zen:["\uD83C\uDF3F Zen Calm","Quiet 3D garden around Pie Duo — bamboo, stone lanterns, still pond, raked gravel rings and slow breathing gold light. Be a light. Be saved."]};function Wc(){return{cartStamps:_.cartStamps,quizRight:_.quizRight,quizBest:_.quizBest,duelWins:_.duelWins,gemsSeen:_.gemsSeen,bibleMarks:_.bibleMarks,zenCalm:_.zenCalm,bookTurns:_.bookTurns}}function Bs(e){_.notices=Uu(_.notices,e),je(),bt(e)}function bi(){let e=Rc(Wc());for(let t of e)if(!_.achievementsSeen.includes(t)){_.achievementsSeen.push(t);let n=ho.find((i)=>i.id===t);if(n&&t!=="first-light")Bs(`\uD83C\uDFC6 Achievement — ${n.name}`)}je(),Qn()}var Iy=(e)=>e.replace(/[&<>"']/g,(t)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Qn(){let e=Lu(Wc()),t=Du(e),n=document.getElementById("profile-bar");if(n)n.innerHTML=`<span class="avatar">${Ru(_.avatar).icon}</span><span><strong>${Iy(_.profileName)}</strong><small>Level ${t.level} · ${e} XP · \uD83E\uDE99 ${_.shekels} Pure Shekels (in-game)</small></span><span class="xpbar"><span style="width:${Math.round(t.into/Math.max(1,t.need)*100)}%"></span></span>`;let i=document.getElementById("btn-continue");if(i)i.textContent=`▶ Continue — ${Pr(_.lastApp).label}${_.cartLoaded?` · ${Kt(_.cartLoaded)?.name??""} inside`:""}`}var Pe=(e,t,n="")=>{let i=document.createElement("button");return i.type="button",i.className=n,i.textContent=e,i.addEventListener("click",t),i},lt=(e,t="")=>{let n=document.createElement("p");return n.className=t,n.textContent=e,n},Ct=(...e)=>{let t=document.createElement("div");return t.className="app-row",t.append(...e),t},mn="home",Oc=[0,0],fo=0,po=0,Vu=1,Bc=new Set,Ds=[],Pn=[0,0],Nr=0,Wi=!1,go="",Us=0,vi="",Xu=0,rf=(e)=>Math.floor(Math.random()*e);function Ly(){let e=[...zi],t=[];while(t.length<4)t.push(e.splice(rf(e.length),1)[0]);return t}function Dy(e){e.append(lt(`✝️ Observance cards — ${_.observanceCards.length}/${Ts.length} in your collection`,"ach-on")),Ts.forEach((t)=>{let n=_.observanceCards.includes(t.id),i=document.createElement("article");i.className=`observance-card${n?"":" observance-locked"}`,i.setAttribute("aria-label",`${t.name} observance card — ${n?"in your collection":"not in your collection yet"}`);let s=lt("✝","observance-cross");s.setAttribute("aria-hidden","true");let r=lt(t.glyph,"observance-glyph");r.setAttribute("aria-hidden","true"),r.lang="he",r.dir="rtl";let a=document.createElement("h3");a.className="observance-greeting",a.textContent=t.greeting;let o=lt("","observance-word"),l=document.createElement("span");l.lang="he",l.dir="rtl",l.textContent=t.word,o.append(`${t.letter} · `,l,` · ${t.translit} — ${t.gloss}`);let c=document.createElement("blockquote");c.className="observance-quote",c.textContent=`“${t.quote}”`;let d=document.createElement("cite");d.className="observance-ref",d.textContent=t.ref;let h=lt("","observance-date"),f=document.createElement("time");if(f.dateTime=t.dateISO,f.textContent=t.dateLabel,h.append(`${t.observance} · `,f," · Cohen Series"),i.append(s,a,r,o,lt(`Letter ${t.glyph} ${t.letter} · sound ${t.sound} · meaning ${t.meaning} · number ${t.value} · picture-word ${t.word} ${t.translit}, ${t.gloss}`,"observance-five"),c,d,lt(t.motto,"observance-motto"),h,lt(n?"✓ In your collection — kept on this device":"Not in your collection yet","observance-held")),!n)i.append(Pe("✝️ Add card to collection",()=>{_.observanceCards=[..._.observanceCards,t.id],je(),bi(),Qt(),it([10,40,10]),Bs(`✝️ ${t.name} — added to your collection`),Mt(mn)},"observance-add"));e.append(i)})}function Mt(e){if(mn=e,document.getElementById("device").dataset.app=e,e!=="books"){let i=document.getElementById("book-left");if(i)i.hidden=!0,i.innerHTML=""}let t=Bu,n=t.contains(document.activeElement)?document.activeElement.textContent:null;if(t.innerHTML="",vi!==e)window.clearInterval(Us),vi="";if(e==="home"){let i=document.createElement("input");if(i.value=_.profileName,i.maxLength=24,i.setAttribute("aria-label","Your player name on this device"),i.addEventListener("input",()=>{_.profileName=i.value.trim().slice(0,24)||"Player 1",je(),Qn(),Ee(`Player name saved on this device — ${_.profileName}.`)}),t.append(lt("Your profile lives on this device — no account."),i),t.append(Ct(...wr.map((s)=>Pe(`${s.icon} ${s.name}`,()=>{_.avatar=s.id,je(),Qn(),Mt("home")})))),_.recents.length)t.append(lt("Recent — tap to resume:"),Ct(..._.recents.map((s)=>Pe(`▶ ${Pr(s).label}`,()=>xt(s)))));if(_.notices.length)t.append(lt("\uD83D\uDD14 "+_.notices.slice(0,3).join(" · ")));t.append(Ct(Pe("▶ Continue",()=>xt(_.lastApp)),Pe("\uD83D\uDC8E Library",()=>xt("library")),Pe("\uD83C\uDFC6 Collection",()=>xt("achievements"))))}if(e==="learn"){let i=Pu(fo,Vu);t.append(lt(`Ren asks: ${i.letter.glyph} ${i.letter.name} — what sound and meaning? Say it out loud first. Streak ${po} · best ${_.quizBest}`));let s=lt("","teach"),r=!1;i.choices.forEach((a,o)=>t.append(Pe(`${a.sound} — ${a.meaning}`,()=>{if(r)return;if(r=!0,t.querySelectorAll(".choice").forEach((l)=>{l.disabled=!0}),o===i.answer){let l=!Bc.has(i.letter.name);if(l)Bc.add(i.letter.name),po++,_.quizRight++,_.quizBest=Math.max(_.quizBest,po),_.shekels+=2;s.textContent=`✓ Ken! ${i.letter.glyph} ${i.letter.name} — sound ${i.letter.sound}, ${i.letter.meaning}, number ${i.letter.value}. One word: ${i.letter.word} (${i.letter.translit}) — ${i.letter.gloss}.${l?" +2 Pure Shekels.":" Practice — already earned this letter this visit."}`,Qt(),it([10,40,10])}else po=0,s.textContent=`Ren teaches: ${i.letter.glyph} ${i.letter.name} — sound ${i.letter.sound}, ${i.letter.meaning}, number ${i.letter.value}. One word: ${i.letter.word} (${i.letter.translit}) — ${i.letter.gloss}. Try the next one, you can do it.`,it();je(),bi()},"choice"))),t.append(s,Ct(Pe("Next letter ▶",()=>{fo=(fo+1)%22,Vu++,Mt("learn")}),Pe("↻ Alef again",()=>{fo=0,Mt("learn")})))}if(e==="game"){if(!Ds.length)Ds=Ly(),Pn=[0,0],Nr=0;t.append(lt(`Cluster Dual quick match — battle ${Math.min(Nr+1,4)} of 4 · You ${Pn[0]} — ${Pn[1]} Computer · \uD83E\uDE99 ${_.shekels} Pure Shekels (in-game only)`));let i=lt(go||"Pick a letter card — your ally delivers verse light. Higher value wins; Alef vs Tav draws and replays.","teach"),s=Ct(...Ds.map((r,a)=>Pe(`${r.glyph} ${r.name} · ${r.value}`,()=>{if(Wi)return;Wi=!0;let o=zi[rf(22)],l=Iu(r,o);if(l==="draw"&&(r.name==="Alef"&&o.name==="Tav"||r.name==="Tav"&&o.name==="Alef")){i.textContent=`${r.glyph} ${r.name} vs ${o.glyph} ${o.name} — beginning meets final gate: a draw! Round replayed, pick again.`,Wi=!1,it();return}if(Ds.splice(a,1),Nr++,l==="win")Pn[0]++,i.textContent=`${r.glyph} ${r.name} ${r.value} beats ${o.glyph} ${o.name} ${o.value} — verse light sends the bad bot home righteous. ✝️`,Qt();else if(l==="lose")Pn[1]++,i.textContent=`${o.glyph} ${o.name} ${o.value} beats ${r.glyph} ${r.name} ${r.value} — your ally is safe, letters are never attacked. Next battle.`;else i.textContent=`${r.glyph} ${r.name} vs ${o.glyph} ${o.name} — tie, no point.`;if(Nr>=4){if(_.duelPlayed++,Pn[0]>Pn[1])_.duelWins++,_.shekels+=10,i.textContent+=` Match won ${Pn[0]}–${Pn[1]}! +10 Pure Shekels. \uD83C\uDFC6`,So();else i.textContent+=` Match ${Pn[0]}–${Pn[1]} — good game, play again. No losing punished.`;je(),bi(),t.append(Pe("▶ New match",()=>{Ds=[],go="",Wi=!1,Mt("game")})),Wi=!1}go=i.textContent??"",je(),s.querySelectorAll("button").forEach((c)=>{c.disabled=!0}),window.setTimeout(()=>{if(Wi=!1,Nr<4&&mn==="game")Mt("game")},1600)},"card-btn")));t.append(s,i)}if(e==="bible"){let i=yi[pn(_.bibleAt,yi.length)],s=_.bibleMarks.includes(_.bibleAt);t.append(lt(`\uD83D\uDCD6 ${i.ref} — ${i.theme}. Open your Bible and study it there; full interlinear reader in Pie Duo.`,"teach")),t.append(Ct(Pe("◀ Prev",()=>{_.bibleAt=pn(_.bibleAt-1,yi.length),je(),Mt("bible")}),Pe(s?"\uD83D\uDD16 Bookmarked":"\uD83D\uDD16 Bookmark",()=>{_.bibleMarks=s?_.bibleMarks.filter((a)=>a!==_.bibleAt):[..._.bibleMarks,_.bibleAt],je(),bi(),Mt("bible")}),Pe("Next ▶",()=>{_.bibleAt=pn(_.bibleAt+1,yi.length),je(),Mt("bible")})));let r=document.createElement("textarea");if(r.value=_.bibleNote,r.maxLength=500,r.placeholder="Study journal — what did you learn? (on this device)",r.setAttribute("aria-label","Bible study journal on this device"),r.addEventListener("input",()=>{_.bibleNote=r.value.slice(0,500),je(),Ee("Study journal saved on this device.")}),t.append(r),_.bibleMarks.length)t.append(lt("Bookmarks: "+_.bibleMarks.map((a)=>yi[a].ref).join(" · ")))}if(e==="movies"||e==="gallery"){let i=e==="movies"?Ac:Cc,s=e==="movies"?_.movieAt:_.galleryAt,r=i[pn(s,i.length)],a=lt(`${r.icon} ${r.title} — ${r.plain}`,"teach"),o=(c)=>{if(e==="movies")_.movieAt=pn(c,i.length);else _.galleryAt=pn(c,i.length);je(),Mt(e)},l=Pe(vi===e?"⏸ Pause":"▶ Play panels",()=>{if(vi===e){vi="",window.clearInterval(Us),Mt(e);return}if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){Ee("Reduced Motion — panels stay still, tap Next when ready.");return}vi=e,window.clearInterval(Us),Us=window.setInterval(()=>{if(mn===e)o((e==="movies"?_.movieAt:_.galleryAt)+1)},3200),Mt(e)});t.append(a,lt(`Panel ${pn(s,i.length)+1} of ${i.length}`),Ct(Pe("◀ Prev",()=>o(s-1)),l,Pe("Next ▶",()=>o(s+1)),...e==="movies"?[Pe("\uD83C\uDFAC Cinema side",()=>ln("cinema"))]:[]))}if(e==="music"){let i=document.createElement("label");i.innerHTML="<span>Pick music files from this device</span>";let s=document.createElement("input");s.type="file",s.accept="audio/*",s.multiple=!0,s.setAttribute("aria-label","Pick music files from this device");let r=document.createElement("div"),a=()=>{r.innerHTML="",Ns.forEach((o)=>r.append(Ct(Pe(`▶ ${o.name}`,()=>{Ns.forEach((l)=>l.el.pause()),mo=o.el,o.el.play().catch(()=>Ee("That music file could not play here — try another.")),Ee(`Playing ${o.name} — on this device only.`)}))))};a(),s.addEventListener("change",()=>{if([...s.files??[]].forEach((o)=>{let l=URL.createObjectURL(o),c=new Audio(l);document.body.append(c),c.hidden=!0,Ns.push({el:c,url:l,name:o.name.replace(/\.[a-z0-9]+$/i,"")})}),a(),s.files?.length)Ee("Your music stays on this device — nothing uploaded.");s.value=""}),i.append(s),t.append(i,r,Ct(Pe("⏸ Pause",()=>{Ns.forEach((o)=>o.el.pause()),Ee("Music paused.")}),Pe("▶ Resume",()=>{if(mo)mo.play().catch(()=>{});else Ee("Pick music files first — then Resume works.")}),Pe("⏹ Stop",()=>{vo(),r.innerHTML="",Ee("Music stopped, files released.")})))}if(e==="achievements"){Dy(t);let i=Rc(Wc());ho.forEach((s)=>t.append(lt(`${i.includes(s.id)?s.icon:"\uD83D\uDD12"} ${s.name} — ${s.plain}${i.includes(s.id)?" ✓":""}`,i.includes(s.id)?"ach-on":"ach-off"))),t.append(lt(`Cartridge stamps ${_.cartStamps.length}/${Rs.stampsTotal} · Quiz right ${_.quizRight} · Duel wins ${_.duelWins}/${_.duelPlayed} · \uD83E\uDE99 ${_.shekels} Pure Shekels (in-game only)`))}if(e==="library"||e==="cartridges"){if(e==="library")t.append(Ct(Pe(_.observanceCards.includes(Ts[0].id)?"✝️ Christmas Eve Nun card — in your collection":"✝️ Christmas Eve Nun card — add to collection",()=>xt("achievements"))));if(t.append(lt(`Inside Pie Duo: ${Kt(_.cartLoaded)?.name??"empty"} · Cartridges placed inside: ${_.cartAdded.length} · Stamps ${_.cartStamps.length}/${Rs.stampsTotal}`)),_.cartLoaded)t.append(Ct(Pe("▶ Open cartridge inside",()=>Mo()),Pe("⏏ Eject",()=>{uf(),Mt(mn)})));t.append(Ct(..._i.map((i)=>Pe(`${i.icon} ${i.name}`,()=>Vi(i.id)))));{let i=As(_.bookId);t.append(Ct(Pe(`\uD83D\uDCDA Continue reading — ${i.title} · ${uo(i,_.bookSpread)}%`,()=>xt("books"))))}if(t.append(lt("Favourite apps — tap ★ to keep near:")),t.append(Ct(...Un.filter((i)=>["game","learn","bible","books","movies","music","gallery"].includes(i.id)).map((i)=>Pe(`${_.favourites.includes(i.id)?"★":"☆"} ${i.label}`,()=>{_.favourites=Lr(_.favourites,i.id),je(),Mt(mn)})))),_.favourites.length)t.append(Ct(..._.favourites.map((i)=>Pe(`▶ ${Pr(i).label}`,()=>xt(i)))))}if(e==="books"){let i=As(_.bookId);_.bookSpread=Rn(_.bookSpread,i);let[s,r]=ku(i,_.bookSpread),a=Dr(i),o=Pc(i.id,_.bookSpread),l=_.bookMarks.includes(o);t.append(lt(`${i.icon} ${i.title} — ${i.category}. ${i.plain}`,"teach"));let c=document.createElement("div");c.className="book-shelf",c.setAttribute("role","group"),c.setAttribute("aria-label","Book shelf — games, learning, community, gallery, Bible study, Storehouse"),Hi.forEach((y)=>{let u=Pe(`${y.icon} ${y.title}`,()=>{if(y.id===_.bookId){Ee(`\uD83D\uDCDA ${y.title} is open — your place is kept.`);return}_.bookPlaces[_.bookId]=_.bookSpread,_.bookId=y.id,_.bookSpread=Rn(_.bookPlaces[y.id]??0,y),je(),it(),Mt("books"),Ee(`\uD83D\uDCDA ${y.title} — ${y.category}. Two glass pages side by side, tap Next page to turn.`)},"book-spine");u.style.setProperty("--book",y.color),u.setAttribute("aria-pressed",String(y.id===i.id)),u.setAttribute("aria-label",`${y.title} — ${y.category}. ${y.plain}`),c.append(u)});let d=document.createElement("div");d.className=`book-3d${_.bookLargeText?" book-large":""}`,d.style.setProperty("--book",i.color),d.setAttribute("role","group"),d.setAttribute("aria-label",`${i.title}, pages ${_.bookSpread*2+1} and ${_.bookSpread*2+2} of ${i.pages.length}, side by side`);let h=(y,u,p)=>{let P=document.createElement("article");P.className=`book-page book-page-${u}`;let S=document.createElement("span");S.className="book-page-icon",S.textContent=y.icon,S.setAttribute("aria-hidden","true");let T=document.createElement("h3");T.textContent=y.heading;let U=document.createElement("p");U.textContent=y.body;let C=document.createElement("small");return C.className="book-page-num",C.textContent=`Page ${p}`,P.append(S,T,U,C),P},f=document.createElement("span");f.className="book-leaf",f.setAttribute("aria-hidden","true"),d.append(f,h(r,"right",_.bookSpread*2+2)),t.append(d);let m=document.getElementById("book-left");if(m){m.hidden=!1,m.innerHTML="",m.style.setProperty("--book",i.color),m.className=_.bookLargeText?"book-large":"";let y=lt(`${i.icon} ${i.title} — ${i.category} · left page`,"book-left-head");m.append(y,h(s,"left",_.bookSpread*2+1),lt("Be a light. Be saved. ✝","book-left-foot"))}let b=(y)=>{if(performance.now()<Xu)return;let u=Ou(i,_.bookSpread,y);if(u===_.bookSpread){Ee(y>0?"\uD83D\uDCDA Last pages — pick another book above, or turn back.":"\uD83D\uDCDA First pages — the book opens here."),it();return}if(_.bookSpread=u,_.bookPlaces[i.id]=u,_.bookTurns++,!window.matchMedia("(prefers-reduced-motion: reduce)").matches)Xu=performance.now()+520;je(),bi(),it([8,24,8]),Qt(),Mt("books");let p=Bu.querySelector(".book-3d");if(p&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)p.classList.add(y>0?"turn-next":"turn-prev"),window.setTimeout(()=>p.classList.remove("turn-next","turn-prev"),520);Ee(`\uD83D\uDCDA ${i.title} — pages ${u*2+1}–${u*2+2}, ${uo(i,u)}% through. Place kept on this device.`)};if(t.append(lt(`Spread ${_.bookSpread+1} of ${a} · ${uo(i,_.bookSpread)}% · ${l?"\uD83D\uDD16 Bookmarked":"Tap Bookmark to keep this place"}`)),t.append(Ct(Pe("⌂ Home",()=>xt("home")),Pe("\uD83D\uDCDA Contents",()=>{c.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}),Ee("Contents — seven Cohen Series books, your place in each is kept.")}),Pe("◀ Prev page",()=>b(-1)),Pe(l?"\uD83D\uDD16 Bookmarked":"\uD83D\uDD16 Bookmark",()=>{_.bookMarks=l?_.bookMarks.filter((y)=>y!==o):[..._.bookMarks,o],je(),Mt("books")}),Pe("Next page ▶",()=>b(1)))),t.append(Ct(Pe(_.bookLargeText?"Aa Bigger text ✓":"Aa Bigger text",()=>{_.bookLargeText=!_.bookLargeText,je(),Mt("books")}),Pe(_.cartLoaded==="book"?"\uD83D\uDCDA Book Pie inside ✓":"\uD83D\uDC8E Place Book Pie inside",()=>Vi("book")),Pe("\uD83D\uDED2 Storehouse first",()=>xt("store")))),t.append(lt("Contents — tap a book, your place is kept:"),c),_.bookMarks.length)t.append(lt("Your bookmarks — tap to return:")),t.append(Ct(..._.bookMarks.map((y)=>{let[u,p]=y.split(":"),P=As(u);return Pe(`\uD83D\uDD16 ${P.title} · pages ${Number(p)*2+1}–${Number(p)*2+2}`,()=>{_.bookPlaces[_.bookId]=_.bookSpread,_.bookId=P.id,_.bookSpread=Rn(Number(p),P),_.bookPlaces[P.id]=_.bookSpread,je(),Mt("books")})})))}if(e==="store"){let i=document.createElement("div");i.className="store-featured",i.append(lt("\uD83D\uDCDA Placed here first — Book Cartridge · Digital 3D Book ס","teach"),lt("Clear Samekh cartridge with a glass 3D book inside: games, learning, community, gallery, Bible study and Storehouse pages, two pages side by side. Digital here; physical concept only, not made or sold. Enquiry only, no price.")),i.append(lt("Enquiry does not unlock anything — the digital book reads here now. Physical cartridge is a concept only, awaiting confirmation, no payment."));let s=document.createElement("div");if(s.className="book-shelf",s.setAttribute("role","group"),s.setAttribute("aria-label","Book categories — tap to open that book"),Hi.forEach((r)=>{let a=Pe(`${r.icon} ${r.title} · ${r.category}`,()=>{if(performance.now()<zs){Ee("Cartridge sliding inside — one moment, nothing lost.");return}if(_.bookPlaces[_.bookId]=_.bookSpread,_.bookId=r.id,_.bookSpread=Rn(_.bookPlaces[r.id]??0,r),je(),_.cartLoaded!=="book")Vi("book");xt("books")},"book-spine");a.style.setProperty("--book",r.color),s.append(a)}),i.append(s),i.append(Ct(Pe(_.cartLoaded==="book"?"\uD83D\uDCDA Book Pie inside ✓ — open book":"\uD83D\uDC8E Place inside Pie Duo",()=>{if(performance.now()<zs){Ee("Cartridge sliding inside — one moment, nothing lost.");return}if(_.cartLoaded!=="book")Vi("book");xt("books")}),Pe("\uD83D\uDCD6 Open 3D book",()=>xt("books")),Pe(_.enquiry.includes(Ir[0].name)?"✓ In enquiry — tap to remove":"Add to enquiry",()=>{_.enquiry=Lr(_.enquiry,Ir[0].name),je(),Mt("store")}))),t.append(i),Ir.slice(1).forEach((r)=>{let a=_.enquiry.includes(r.name);t.append(lt(`${r.name} — ${r.plain}`),Pe(a?"✓ In enquiry — tap to remove":"Add to enquiry",()=>{_.enquiry=Lr(_.enquiry,r.name),je(),Mt("store")}))}),_.enquiry.length){let r=encodeURIComponent(`Shalom, Cohen Series. Enquiry (awaiting confirmation, no payment here):
- ${_.enquiry.join(`
- `)}`),a=document.createElement("a");a.className="app-link",a.href=`mailto:cohenseries@gmail.com?subject=Storehouse%20enquiry&body=${r}`,a.textContent="✉️ Send enquiry email — awaiting confirmation",t.append(a)}}if(e==="community"){let[i,s]=Oc,r=lt("Pass and play scoreboard — same device, take turns. Player 1: 0 · Player 2: 0","teach"),a=()=>{Oc=[i,s],r.textContent=`Pass and play — Player 1: ${i} · Player 2: ${s}. Hand the Pie Duo over, be kind.`};t.append(r,Ct(Pe("Player 1 +1",()=>{i++,a(),Qt()}),Pe("Player 2 +1",()=>{s++,a(),Qt()}),Pe("↻ Reset",()=>{i=0,s=0,a()}),Pe("⚔️ Duel together",()=>xt("game")))),a()}if(e==="sync"){t.append(lt("No account cloud yet — honest. Export your save, keep the file, import it anywhere Pie Duo opens.")),t.append(Ct(Pe("⬇ Export save",()=>{let r=new Blob([JSON.stringify(_,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(r),a.download="pie-duo-save.json",a.click(),window.setTimeout(()=>URL.revokeObjectURL(a.href),4000),Bs("☁️ Save exported — keep it safe")})));let i=document.createElement("label");i.innerHTML="<span>Import a Pie Duo save file</span>";let s=document.createElement("input");s.type="file",s.accept="application/json,.json",s.setAttribute("aria-label","Import a Pie Duo save file"),s.addEventListener("change",()=>{let r=s.files?.[0];if(!r)return;if(r.size>262144){Ee("That save file is too big — nothing changed.");return}r.text().then((a)=>{try{let o=JSON.parse(a);if(!o||typeof o!=="object"||["gestureMode","cartStamps","profileName","screenSize","hingeDeg"].filter((c)=>(c in o)).length<4||typeof o.saveVersion==="number"&&o.saveVersion>9)throw Error("not a save");if(!window.confirm("Import this Pie Duo save? It replaces progress on this device."))return;_=Ar(o),Ju(),Bs("☁️ Save imported — progress restored"),xt("home")}catch{Ee("That file is not a Pie Duo save — nothing changed.")}})}),i.append(s),t.append(i),t.append(Pe("\uD83D\uDDD1 Reset progress on this device",()=>{if(window.confirm("Reset Pie Duo progress on this device? Cartridges, stamps and scores clear. Your observance card stays in your collection."))_=Ar(null),Ju(),xt("home")}))}if(e==="charity"){br.forEach((s)=>{let r=_.charityDone.includes(s.id);t.append(Pe(`${r?"✓":"○"} ${s.name}`,()=>{if(_.charityDone=Lr(_.charityDone,s.id),!r&&!_.charityPaid.includes(s.id))_.shekels+=1,_.charityPaid.push(s.id);je(),Qn(),Mt("charity")},"choice"))});let i=document.createElement("a");i.className="app-link",i.href="mailto:cohenseries@gmail.com?subject=Charity%20enquiry",i.textContent="✉️ Charity enquiry email — no donation taken here",t.append(i)}if(e==="settings")t.append(Ct(Pe("⚙️ Open Settings / Customize",()=>gn(!0)),Pe("✋ Gestures guide",()=>gn(!0,"gesture-guide")),Pe("\uD83C\uDFAE Controller",()=>Ee(Vc))));if(e==="zen")t.append(Ct(Pe("\uD83C\uDF3F Zen Calm on",()=>{ei(!0),ln("zen")}),Pe("Zen off",()=>ei(!1))));if(e==="walls")t.append(Ct(Pe("\uD83E\uDDF1 Pick other walls",()=>gn(!0)),Pe("\uD83E\uDDF1 Look at other walls",()=>ln("walls"))));if(n){let i=(r)=>(r??"").replace(/^[✓○★☆]\s*/,"").replace(/\s*✓$/,"").replace("Bookmarked","Bookmark").replace("In enquiry — tap to remove","Add to enquiry"),s=[...t.querySelectorAll("button")];(s.find((r)=>i(r.textContent)===i(n)&&!r.disabled)??s.find((r)=>/Next/.test(r.textContent??"")&&!r.disabled))?.focus()}}var Vc="No controller connected — connect a gamepad, or use touch and keyboard. D-pad moves, A opens, B back, LB/RB move focus, Start Settings.";function xt(e){let t=Pr(e),n=document.getElementById("search");if(n&&n.value)n.value="",document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((o)=>{o.style.display=""});if(t.id==="home"||t.id==="books"){if(typeof jn<"u")jn=1,Mi();if(Kn!==null){let o=Kn;if(Kn=null,_.zenCalm!==o)ei(o,!1)}if(typeof on<"u"&&on!=="home")on="home"}let[i,s]=Wu[t.id]??Wu.home;if(ju.textContent=i,ef.textContent=s,t.id!=="home")_.lastApp=t.id;if(_.recents=Nu(_.recents,t.id),je(),Qn(),t.id!=="home")bn=!1;if(xo=!1,Mt(t.id),Sn(),Ee(`${i} — ${Is(t.id)}. On the Pie Duo screens.`),document.querySelectorAll("[data-app]").forEach((o)=>{if(o.dataset.app===t.id)o.setAttribute("aria-current","page");else o.removeAttribute("aria-current")}),t.id==="home")document.querySelectorAll(".screen").forEach((o)=>o.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));let r=document.getElementById("info-panel"),a=r?.closest(".screen");if(t.id==="books")document.querySelectorAll(".screen").forEach((o)=>o.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));else if(t.id!=="home"&&r&&a)a.scrollTo({top:Math.max(0,r.offsetTop-12),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});Qt(),it()}var Ny=Q("menu");Ry.forEach(([e,t,n,i,s])=>{let r=document.createElement("button");r.type="button",r.innerHTML=`<span aria-hidden="true">${e}</span><strong class="lbl-full">${t}</strong><strong class="lbl-short">${s}</strong><small>${n} · ${Is(i)}</small>`,r.dataset.app=i,r.setAttribute("aria-label",`${t} — ${n}. ${Is(i)}`),r.addEventListener("click",()=>xt(i)),Ny.append(r)});var Uy=Q("tiles");Py.forEach(([e,t,n,i,s])=>{let r=document.createElement("button");r.type="button",r.innerHTML=`<span class="ic" aria-hidden="true">${e}</span><strong class="lbl-full">${t}</strong><strong class="lbl-short">${s}</strong><small>${n}</small><small class="badge">${Is(i)}</small>`,r.dataset.app=i,r.setAttribute("aria-label",`${t} — ${n}. ${Is(i)}`),r.addEventListener("click",()=>xt(i)),Uy.append(r)});var Fy=Q("media-doors");gu.forEach((e)=>{let t=document.createElement("button");t.type="button",t.innerHTML=`<span aria-hidden="true">${e.icon}</span> ${e.label}<small>${e.plain} · ${e.live?"Play here":"Info"}</small>`,t.dataset.app=e.id,t.setAttribute("aria-label",`${e.label} — ${e.plain}`),t.addEventListener("click",()=>xt(e.id)),Fy.append(t)});document.querySelectorAll("[data-door]").forEach((e)=>{e.dataset.app=e.dataset.door??"home",e.addEventListener("click",()=>xt(e.dataset.door??"home"))});Q("hero").addEventListener("click",()=>xt("game"));Q("btn-continue").addEventListener("click",()=>xt(_.lastApp));Q("btn-blueprint-dock").addEventListener("click",()=>gn(!0,"blueprint"));var ky=[["א","Alef","#e8edf2"],["ב","Bet","#f5b841"],["ג","Gimel","#d97706"],["ד","Dalet","#cbd5e1"],["ה","He","#14b8a6"],["ו","Vav","#2563eb"],["ז","Zayin","#dc2626"],["ת","Tav \uD83D\uDC51","#7c3aed"]],Ic={Alef:"Alef א — silent letter, number 1, ox / beginning. A living ally.",Bet:"Bet ב — sound b, number 2, house. A living ally.",Gimel:"Gimel ג — sound g, number 3, camel. A living ally.",Dalet:"Dalet ד — sound d, number 4, door. A living ally.",He:"He ה — sound h, number 5, window / behold. A living ally.",Vav:"Vav ו — sound v, number 6, hook / and. A living ally.",Zayin:"Zayin ז — sound z, number 7, sword — verse light, never against letters. A living ally.","Tav \uD83D\uDC51":"Tav ת — sound t, number 400, mark / final gate. A living ally, standalone Gate Card when buying."};ky.forEach(([e,t,n])=>{let i=document.createElement("button");i.type="button",i.className="gem",i.style.setProperty("--gem",n),i.title=`${t} — living ally, tap to learn`,i.setAttribute("aria-label",Ic[t]),i.innerHTML=`<strong lang="he">${e}</strong><small>${t}</small>`,i.addEventListener("click",()=>{let s=t.replace(" \uD83D\uDC51","");if(!_.gemsSeen.includes(s))_.gemsSeen.push(s),je(),bi();vi="",window.clearInterval(Us),xt("learn"),ju.textContent=`${e} ${t} — living ally`,ef.textContent=Ic[t],Ee(Ic[t]),Qt(),it()}),Q("gems").append(i)});function af(){let e=new Date;Q("clock-time").textContent=e.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),Q("clock-date").textContent=e.toLocaleDateString([],{weekday:"long",month:"long",day:"numeric",year:"numeric"})}af();window.setInterval(af,20000);Q("search").addEventListener("input",(e)=>{let t=e.target.value.trim().toLowerCase(),n=t?new Set(co(t).map((i)=>i.id)):null;if(document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((i)=>{i.style.display=!n||n.has(i.dataset.app)?"":"none"}),!t)Ee("Pie OS home — tap a tile, or type to search.");if(t){let i=co(t);Ee(i.length?`Found ${i.map((s)=>s.label).join(", ")} — press Enter to open ${i[0].label}.`:`No Pie OS place matches “${t}” — try bible, games, music, settings.`)}});Q("search").addEventListener("keydown",(e)=>{if(e.key!=="Enter")return;let t=e.target,n=co(t.value);if(t.value="",document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((i)=>{i.style.display=""}),t.blur(),n.length)xt(n[0].id)});Q("search").addEventListener("blur",()=>{xo=!1,Sn()});window.addEventListener("resize",Sn);window.visualViewport?.addEventListener("resize",Sn);Q("search").addEventListener("focus",(e)=>{xo=!0,Sn();let t=e.target,n=t.closest(".screen");if(n)n.scrollTo({top:Math.max(0,t.offsetTop-70),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});try{navigator.getBattery?.().then((t)=>{let n=()=>{let i=document.getElementById("battery");if(i)i.textContent=`\uD83D\uDD0B ${Math.round(t.level*100)}%${t.charging?" ⚡":""}`};n(),t.addEventListener("levelchange",n),t.addEventListener("chargingchange",n)}).catch(()=>{})}catch{}function Oy(){return[...document.querySelectorAll("#device button, #device a[href], #device input, #device summary")].filter((e)=>!e.disabled&&e.getClientRects().length>0&&!e.closest("[hidden]")&&!e.closest("[inert]"))}function Fr(e){let t=Oy();if(!t.length)return;let n=t.indexOf(document.activeElement);t[(n+e+t.length)%t.length].focus()}var qu=[],_o=0,$u=0,Lc=0;function By(){let e=[...navigator.getGamepads?.()??[]].find(Boolean);if(!e){window.clearInterval(_o),_o=0;return}let t=document.activeElement?.closest?.("input, textarea, select"),n=e.buttons.map((o)=>o.pressed),i=n.map((o,l)=>o&&!qu[l]);qu=n;let s=Fu(i);if(t){if(s==="back")document.activeElement.blur();return}let r=e.axes[0]??0,a=e.axes[1]??0;if(s==="activate")document.activeElement?.click?.();else if(s==="back")if(!Q("customize").hidden)gn(!1);else xt("home");else if(s==="settings")gn(!0);else if(s==="next"||s==="right"||s==="down")Fr(1);else if(s==="prev"||s==="left"||s==="up")Fr(-1);else if(Math.abs(r)>0.7||Math.abs(a)>0.7){let o=Math.abs(r)>=Math.abs(a)?Math.sign(r):Math.sign(a),l=performance.now();if(o!==Lc||l-$u>350)Lc=o,$u=l,Fr(o)}else Lc=0}window.addEventListener("gamepadconnected",(e)=>{if(Vc=`\uD83C\uDFAE Controller connected: ${e.gamepad.id.slice(0,48)} — D-pad moves, A opens, B back, LB/RB move, Start Settings.`,Bs("\uD83C\uDFAE Controller connected"),!_o)_o=window.setInterval(By,120)});window.addEventListener("gamepaddisconnected",()=>{Vc="Controller disconnected — touch and keyboard still work.",Bs("\uD83C\uDFAE Controller disconnected")});document.addEventListener("keydown",(e)=>{let t=e.target;if(t.closest("input, textarea, select"))return;if(e.key==="ArrowDown"||e.key==="ArrowRight"){if(t.tagName==="BUTTON")e.preventDefault(),Fr(1)}if(e.key==="ArrowUp"||e.key==="ArrowLeft"){if(t.tagName==="BUTTON")e.preventDefault(),Fr(-1)}});var Ke=Q("device"),kr=Q("closed"),zc=Q("back");function Xi(){let e=!Q("customize").hidden,t=!kr.hidden||tn||e;document.querySelectorAll(".screen, #hinge").forEach((s)=>{s.inert=t});let n=document.getElementById("cart-bay");if(n)n.inert=t;let i=document.getElementById("duo-deck");if(i)i.inert=e;kr.inert=tn||kr.hidden,zc.inert=!tn,zc.setAttribute("aria-hidden",String(!tn))}var ut=_.hingeDeg;function Gt(e,t=!0){ut=Gi(e),_.hingeDeg=ut,je(),Ke.dataset.hinge=String(Math.round(ut)),Ke.dataset.state=Ps(ut);let n=pu(ut);if(document.documentElement.style.setProperty("--fold",`${n}deg`),!ao(ut))bn=!1;Q("hinge-deg").textContent=`${Math.round(ut)}°`;let i=document.getElementById("btn-laptop");if(i)i.setAttribute("aria-pressed",String(ao(ut)));Q("hinge-slider").value=String(ut),document.querySelectorAll("#hinge-presets button").forEach((a)=>a.setAttribute("aria-pressed",String(Number(a.dataset.deg)===ut)));let s=Ps(ut),r=s!=="closed";if(kr.hidden=r,!r)Hs(!1,!1),Q("customize").hidden=!0,Q("btn-customize").setAttribute("aria-expanded","false");if(Xi(),Q("btn-fold").textContent=r?"Close":"◐ Open",Q("dock-fold").textContent=ut>=70?"● Close":"◐ Open",Q("dock-fold").setAttribute("aria-expanded",String(r)),t&&!r)Q("btn-unfold").focus();if(Q("btn-fold").setAttribute("aria-expanded",String(r)),Zc(),t)Ee(s==="open"?`Hinge ${Math.round(ut)}° — Pie Duo open, Pie OS on the screens. Rotate it, it stays yours.`:s==="ajar"?`Hinge ${Math.round(ut)}° — ajar, peek inside. Keep opening, Pie OS is waking.`:"Pie Duo closed — translucent shell, Pie OS rests inside. Open any time.")}var of=()=>{if(tn){bt("↻ Flip back first — gold dock"),Ee("Pie Duo is flipped — tap ↻ Flip in the gold dock, then open or close.");return}it([10,30,10]),Gt(ut>=70?0:174),bt(ut>=70?`\uD83E\uDD67 Pie Duo open ${Math.round(ut)}°`:"\uD83E\uDD67 Pie Duo closed — tap ◐ Open")};Q("btn-fold").addEventListener("click",of);Q("dock-fold").addEventListener("click",of);Q("btn-unfold").addEventListener("click",()=>Gt(174));var tn=!1,Yu=0;function Hs(e,t=!0){if(e&&Ps(ut)==="closed"){Ee("Pie Duo is closed — open it first, then flip.");return}if(e&&!Q("customize").hidden)Q("customize").hidden=!0,Q("btn-customize").setAttribute("aria-expanded","false");let n=!!document.activeElement?.closest?.(".screen, #back");tn=e,Ke.classList.toggle("flipped",e),Ke.classList.add("flipping"),Ke.dataset.flipped=String(e),window.clearTimeout(Yu);let i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;zc.hidden=!1,Xi(),Sn(),Yu=window.setTimeout(()=>{if(Ke.classList.remove("flipping"),Xi(),n)if(tn)Q("btn-flip-back").focus();else Q("dock-flip").focus()},i||!t?0:660),Q("dock-flip").setAttribute("aria-pressed",String(e)),Q("btn-flip").setAttribute("aria-pressed",String(e));let s=Tr(_.shell);if(Q("back-color").textContent=`${s.name} translucent shell · Pie OS rests on the other side`,Xi(),t)it([10,30,10]),bt(e?"↻ Flipped — clear back, cross emblem":"↻ Screens to you — Pie OS live"),Ee(e?`Pie Duo flipped over — ${s.name} translucent back, gold cross emblem. Tap ↻ Flip in the gold dock for the screens.`:"Screens to you — Pie OS live on both screens.")}var Xc=()=>Hs(!tn);Q("btn-flip").addEventListener("click",Xc);Q("dock-flip").addEventListener("click",Xc);Q("btn-flip-back").addEventListener("click",()=>Hs(!1));var Si=0;Ke.addEventListener("click",(e)=>{if(e.detail>0&&performance.now()<Si)e.preventDefault(),e.stopPropagation()},!0);var Zu=(e)=>e instanceof HTMLElement&&Boolean(e.closest("input, textarea, select")),Fn=Q("hinge"),mt=null;Fn.addEventListener("pointerdown",(e)=>{if(mt)return;mt={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,lastT:performance.now(),velY:0,deg:ut,yaw:_.deviceYaw,moved:0,axis:null};try{Fn.setPointerCapture(e.pointerId)}catch{}});Fn.addEventListener("pointermove",(e)=>{if(!mt||e.pointerId!==mt.id)return;let t=e.clientX-mt.x,n=e.clientY-mt.y;mt.moved=Math.max(mt.moved,Math.hypot(t,n));let i=performance.now(),s=Math.max(1,i-mt.lastT);if(mt.velY=(e.clientY-mt.lastY)/s,mt.lastX=e.clientX,mt.lastY=e.clientY,mt.lastT=i,!_.gestures.hingeSwipe||mt.moved<=6)return;if(mt.moved<14&&!mt.axis)return;mt.axis??=Math.abs(t)>Math.abs(n)*1.4?"rotate":"fold",Si=i+400,Ke.classList.add("gesturing");let r=_.gestureMode==="pro";if(mt.axis==="rotate")Ft(mt.yaw+t*(r?0.34:0.26),_.devicePitch,!1),bt(`⟳ Turning ${Math.round(_.deviceYaw)}°`);else Gt(mt.deg-n*(r?1.15:0.9),!1),bt(`\uD83E\uDD67 Hinge ${Math.round(ut)}°`)});var zy=(e)=>{if(e&&mt&&e.pointerId!==mt.id)return;if(Ke.classList.remove("gesturing"),!mt)return;let t=mt;if(mt=null,t.moved<=6){if(ut<70)Gt(174);else bt("✋ Tap ● Close in the gold dock, or drag hinge down"),Ee("Pie Duo stays open — tap ● Close in the gold dock at the bottom, or drag the gold hinge down to close, up to open, sideways to rotate.");return}if(!_.gestures.hingeSwipe)return;if(it(),t.axis==="rotate")Ft(_.deviceYaw,_.devicePitch);else Gt(Tu(ut,performance.now()-t.lastT>80?0:-t.velY));bt(`\uD83E\uDD67 Hinge ${Math.round(ut)}° · turned ${Math.round(_.deviceYaw)}°`)};Fn.addEventListener("pointerup",zy);Fn.addEventListener("pointercancel",()=>{mt=null,Ke.classList.remove("gesturing")});Fn.addEventListener("lostpointercapture",()=>{mt=null,Ke.classList.remove("gesturing")});Fn.addEventListener("click",(e)=>{if(e.detail===0)Gt(ut>=70?0:174)});Fn.addEventListener("keydown",(e)=>{if(e.stopPropagation(),e.key==="ArrowUp")e.preventDefault(),Gt(ut+17);if(e.key==="ArrowDown")e.preventDefault(),Gt(ut-17);if(e.key==="ArrowLeft")e.preventDefault(),Ft(_.deviceYaw-8,_.devicePitch);if(e.key==="ArrowRight")e.preventDefault(),Ft(_.deviceYaw+8,_.devicePitch)});var cn=new Map,Os=0,Hc=0,xn=1,jn=1,qi=!1,Fs=0,Mi=()=>{document.documentElement.style.setProperty("--device-scale",String(jn*xn)),Ke.dataset.scale=String(Math.round(xn*100))},lf=()=>{let[e,t]=[...cn.values()];Os=Math.hypot(e.x-t.x,e.y-t.y),Hc=Math.atan2(t.y-e.y,t.x-e.x)*180/Math.PI};window.addEventListener("pointerdown",(e)=>{let t=e.target;if(t===Fn||t.closest("#closed, #back, #grab-handle, #control-dock"))return;let n=t.closest(".screen, #customize");cn.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,lastX:e.clientX,lastY:e.clientY,lastT:performance.now(),velX:0,axis:null,scroller:n,form:Zu(t)});let[i]=[...cn.values()];if(cn.size===2&&!t.closest("#customize")&&!Zu(t)&&!i.form&&(_.gestures.pinch||_.gestures.twist))qi=!0,Fs=0,lf(),Ke.classList.add("gesturing"),Si=performance.now()+600,bt("\uD83E\uDD0F Pinch bigger/smaller · twist to turn")});window.addEventListener("pointermove",(e)=>{let t=cn.get(e.pointerId);if(!t)return;let n=performance.now(),i=Math.max(1,n-t.lastT),s=e.clientX-t.x,r=e.clientY-t.y;if(t.velX=s/i,t.x=e.clientX,t.y=e.clientY,t.lastX=e.clientX,t.lastY=e.clientY,t.lastT=n,qi&&cn.size===2){let[l,c]=[...cn.values()],d=Math.hypot(l.x-c.x,l.y-c.y),h=Math.atan2(c.y-l.y,c.x-l.x)*180/Math.PI;if(Os>0){let f=_.gestureMode==="pro";if(_.gestures.twist){if(Fs+=xu(Hc,h),Math.abs(Fs)>0.3)Ft(_.deviceYaw+Fs*(f?1.6:1.15),_.devicePitch,!1),Fs=0,bt(`⟳ Turning ${Math.round(_.deviceYaw)}°`)}if(_.gestures.pinch&&d>0)xn=Mc(xn,d/Os),Mi(),bt(`\uD83E\uDD0F Pie Duo ${Math.round(xn*100)}%`)}Os=d,Hc=h,Si=n+600;return}if(cn.size!==1||t.form||!t.scroller)return;let a=t.scroller?.id==="customize",o=t.axis!==null;if(t.axis??=a?Math.hypot(e.clientX-t.startX,e.clientY-t.startY)>=10?"scroll":null:bu(e.clientX-t.startX,e.clientY-t.startY),!t.axis)return;if(Si=n+140,t.axis==="scroll"){if(t.scroller)t.scroller.scrollTop-=o?r:e.clientY-t.startY}else if(_.gestures.roomFlick)Hr?.(o?s:e.clientX-t.startX,0,0),bt("\uD83E\uDDED Looking around the space")});var cf=(e)=>{let t=cn.get(e.pointerId);if(cn.delete(e.pointerId),qi&&cn.size===2){lf(),Fs=0;return}if(qi&&cn.size<2){if(qi=!1,Os=0,Ke.classList.remove("gesturing"),Si=performance.now()+400,_.gestures.pinch||_.gestures.twist)it(),Ee(`Pinch/twist done — Pie Duo ${Math.round(xn*100)}% size, hinge ${Math.round(ut)}°, rotated ${Math.round(_.deviceYaw)}°. Pie OS live on both screens.`);cn.forEach((n)=>{n.startX=n.x,n.startY=n.y,n.axis=null});return}if(t?.axis)Si=performance.now()+350;if(t?.axis==="room"&&_.gestures.roomFlick&&Hr){let n=performance.now()-t.lastT>80?0:Ec(t.velX*16,16,!0);if(n!==0)Hr?.(0,0,n),it(),Ee("Room flick — the space glides. Drag again or use Views any time.")}};window.addEventListener("pointerup",cf);window.addEventListener("pointercancel",cf);var qc=()=>{cn.clear(),qi=!1,Os=0,mt=null,Ke.classList.remove("gesturing")};window.addEventListener("blur",qc);window.addEventListener("pagehide",()=>{qc();try{window.localStorage.setItem(io,JSON.stringify(_))}catch{}});window.addEventListener("pageshow",qc);function Ft(e,t,n=!0){_.deviceYaw=Mr(e),_.devicePitch=Er(t),je(),Ke.dataset.yaw=String(Math.round(_.deviceYaw)),Ke.dataset.pitch=String(Math.round(_.devicePitch));let i=document.documentElement.style;if(i.setProperty("--device-yaw",`${_.deviceYaw}deg`),i.setProperty("--device-pitch",`${_.devicePitch}deg`),Q("rotate-deg").textContent=`${Math.round(_.deviceYaw)}°`,Q("tilt-deg").textContent=`${Math.round(_.devicePitch)}°`,Q("rotate-slider").value=String(_.deviceYaw),Q("tilt-slider").value=String(_.devicePitch),document.querySelectorAll("#rotate-presets button").forEach((s)=>s.setAttribute("aria-pressed",String(Number(s.dataset.yaw)===_.deviceYaw&&Number(s.dataset.pitch)===_.devicePitch))),n)Ee(_.deviceYaw===0&&_.devicePitch===0?"Pie Duo front — both screens to you, Pie OS live.":`Pie Duo rotated ${Math.round(_.deviceYaw)}°, tilt ${Math.round(_.devicePitch)}° — pick it up, OS stays on its screens.`)}function Hy(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){Ft(0,0),Ee("Fun spin rests under Reduced Motion — Pie Duo front, calm.");return}Ke.classList.add("spinning"),document.documentElement.style.setProperty("--device-yaw",`${_.deviceYaw+360}deg`),it([10,40,10,40,18]),Qt(),So(),Ee("⟳ Fun spin — Pie Duo turns in your hands and lands back with Pie OS live."),window.setTimeout(()=>{Ke.classList.remove("spinning"),Ft(_.deviceYaw,_.devicePitch,!1)},1150)}var Gr=()=>{let t=[-24,0,24].find((n)=>n>_.deviceYaw+1)??-24;it(),Ft(t,_.devicePitch),bt(`⟳ Turning ${Math.round(_.deviceYaw)}° — hold ✋ Drag to turn your way`)};Q("btn-rotate").addEventListener("click",Gr);Q("dock-rotate").addEventListener("click",Gr);{let e=Q("grab-handle"),t=null;e.addEventListener("pointerdown",(i)=>{if(t)return;t={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:_.deviceYaw,pitch:_.devicePitch,moved:0};try{e.setPointerCapture(i.pointerId)}catch{}bt("✋ Move your finger — Pie Duo turns")}),e.addEventListener("pointermove",(i)=>{if(!t||i.pointerId!==t.id)return;let s=i.clientX-t.x,r=i.clientY-t.y;if(t.moved=Math.max(t.moved,Math.hypot(s,r)),t.moved<=5)return;if(!_.gestures.hingeSwipe){bt("Drag is off — Customize → Gesture options");return}Si=performance.now()+300,Ke.classList.add("gesturing");let a=Su(t.yaw,t.pitch,s,r);Ft(a.yaw,a.pitch,!1),bt(`✋ Turning ${Math.round(_.deviceYaw)}° · tilt ${Math.round(_.devicePitch)}°`)});let n=(i)=>{if(i&&t&&i.pointerId!==t.id)return;if(Ke.classList.remove("gesturing"),!t)return;let s=t.moved;if(t=null,s<=5)it(),Gr(),bt(`⟳ Turning ${Math.round(_.deviceYaw)}° — hold and drag to turn your way`);else it(),Ft(_.deviceYaw,_.devicePitch)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",()=>{t=null,Ke.classList.remove("gesturing")}),e.addEventListener("lostpointercapture",()=>{t=null,Ke.classList.remove("gesturing")}),Ke.addEventListener("contextmenu",(i)=>i.preventDefault()),Fn.addEventListener("contextmenu",(i)=>i.preventDefault()),e.addEventListener("click",(i)=>{if(i.detail===0)it(),Gr()})}Q("btn-open").addEventListener("click",()=>{it([10,30,10]),Gt(174),gn(!1)});Q("btn-close").addEventListener("click",()=>{it([10,30,10]),Gt(0)});Q("btn-spin").addEventListener("click",Hy);function hf(){if(tn)Hs(!1,!1);if(Q("customize").hidden=!0,Q("btn-customize").setAttribute("aria-expanded","false"),_.screenSize!=="wide")qr("wide",!1);bn=!0,Gt(105,!1),bn=!0,Ft(0,-9,!1),jn=1,Mi(),Sn(),Xi(),it([10,30,10]),Qt(),bt("\uD83D\uDCBB Laptop mode — wide screens on the deck"),Ee("Laptop mode — hinge 105°, wide Pie OS screens tilted up on the Pie Duo deck. Both screens live. Home or Flat returns.")}Q("btn-laptop").addEventListener("click",hf);Q("rotate-hint").addEventListener("click",()=>{nf=!0,Sn()});var df=(e)=>{xn=Mc(xn,e),Mi(),it(),bt(`\uD83E\uDD0F Pie Duo ${Math.round(xn*100)}%`),Ee(`Pie Duo ${Math.round(xn*100)}% size — pinch does this too, buttons always work.`)};Q("btn-zoom-in").addEventListener("click",()=>df(1.14));Q("btn-zoom-out").addEventListener("click",()=>df(0.88));Mu.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.yaw=String(e.yaw),t.dataset.pitch=String(e.pitch),t.setAttribute("aria-label",`${e.label} — rotate ${e.yaw} degrees, tilt ${e.pitch} degrees`),t.addEventListener("click",()=>{it(),Ft(e.yaw,e.pitch)}),Q("rotate-presets").append(t)});Q("rotate-slider").addEventListener("input",(e)=>{Ke.classList.add("gesturing"),Ft(Number(e.target.value),_.devicePitch,!1)});Q("rotate-slider").addEventListener("change",()=>Ke.classList.remove("gesturing"));Q("tilt-slider").addEventListener("input",(e)=>{Ke.classList.add("gesturing"),Ft(_.deviceYaw,Number(e.target.value),!1)});Q("tilt-slider").addEventListener("change",()=>Ke.classList.remove("gesturing"));function Gy(e,t=!0){let n=Sr(e);if(_.gestureMode=n.id,_.gestures=xr(null,n.id),je(),bo(),t)Ee(`${n.name} gestures — ${n.plain}. Screen taps always belong to Pie OS.`)}function bo(){document.querySelectorAll("#gesture-modes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.mode===_.gestureMode))),document.querySelectorAll("#gesture-toggles button").forEach((i)=>i.setAttribute("aria-pressed",String(_.gestures[i.dataset.gesture]))),document.querySelectorAll("[data-guide-gesture]").forEach((i)=>{let s=Cr.find((o)=>o.id===i.dataset.guideGesture);if(!s)return;let r=_.gestures[s.id],a=i.querySelector(".guide-state");if(a)a.textContent=r?"On":"Off";i.classList.toggle("guide-off",!r)}),document.querySelectorAll("[data-guide-mode]").forEach((i)=>{let s=ws.find((o)=>o.id===i.dataset.guideMode);if(!s)return;let r=_.gestureMode===s.id,a=i.querySelector(".guide-state");if(a)a.textContent=r?"Your hands now":"";i.classList.toggle("guide-current",r)});let e=document.querySelector("[data-guide-custom]");if(e){let i=_.gestureMode==="custom",s=e.querySelector(".guide-state");if(s)s.textContent=i?"Your hands now":"";e.classList.toggle("guide-current",i)}let t=_.gestures,n=["Tap to use"];if(t.pinch)n.push("pinch anywhere bigger/smaller");if(t.twist)n.push("twist to rotate");if(t.hingeSwipe)n.push("hold gold ✋ handle to turn");if(t.roomFlick)n.push("flick sideways for the room");if(t.tapCart3d)n.push("tap a 3D cartridge (Look at desk)");if(n.length===1)n.push("buttons do every move");Q("gesture-hint").textContent=`${n.join(" · ")}. Guide + switches: Customize.`}function Wy(){let e=Q("gesture-guide-body"),t=(l,c,d)=>{let h=document.createElement(l);if(h.textContent=c,d)h.className=d;return e.append(h),h};t("p",Cs.motto,"guide-motto"),t("p",Cs.intro,"guide-intro"),t("h3",Cs.gesturesTitle,"guide-h");let n=document.createElement("ul");n.className="guide-list",e.append(n),Cr.forEach((l)=>{let c=document.createElement("li");c.dataset.guideGesture=l.id;let d=document.createElement("strong");d.textContent=l.name;let h=document.createElement("span");h.textContent=` — ${l.plain}`;let f=document.createElement("span");f.className="guide-state",c.append(d,h,f),n.append(c)}),t("h3",Cs.modesTitle,"guide-h");let i=document.createElement("ul");i.className="guide-list",e.append(i),ws.forEach((l)=>{let c=document.createElement("li");c.dataset.guideMode=l.id;let d=document.createElement("strong");d.textContent=l.name;let h=document.createElement("span");h.textContent=` — ${l.plain}`;let f=document.createElement("span");f.className="guide-state",c.append(d,h,f),i.append(c)});let s=document.createElement("li");s.dataset.guideCustom="true";let r=document.createElement("strong");r.textContent="Custom";let a=document.createElement("span");a.textContent=" — your own mix from the switches below.";let o=document.createElement("span");o.className="guide-state",s.append(r,a,o),i.append(s),t("p",Cs.closing,"guide-closing")}Wy();ws.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.mode=e.id,t.title=e.plain,t.setAttribute("aria-label",`${e.name} gesture mode — ${e.plain}`),t.addEventListener("click",()=>{it(),Gy(e.id),gn(!1),bt("✋ Try it now — hold the gold handle and move")}),Q("gesture-modes").append(t)});Cr.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.gesture=e.id,t.title=e.plain,t.setAttribute("aria-label",`${e.name} — ${e.plain}`),t.addEventListener("click",()=>{_.gestures[e.id]=!_.gestures[e.id],_.gestureMode="custom",je(),bo(),it(),Ee(`${e.name} ${_.gestures[e.id]?"on":"off"} — ${e.plain}. Close Customize to try it.`)}),Q("gesture-toggles").append(t)});document.addEventListener("keydown",(e)=>{let t=e.target;if(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key.toLowerCase()==="o")Gt(ut>=70?0:174);else if(e.key.toLowerCase()==="r")Gr();else if(e.key.toLowerCase()==="f")Xc();else if(e.key==="ArrowLeft"&&t===document.body)Ft(_.deviceYaw-8,_.devicePitch);else if(e.key==="ArrowRight"&&t===document.body)Ft(_.deviceYaw+8,_.devicePitch)});function Ju(){vo(),vi="",window.clearInterval(Us),Ds=[],go="",Wi=!1,Bc.clear(),Oc=[0,0],jn=1,xn=1,Mi(),Kn=null,je(),Qn(),Wr(),bo(),Ft(_.deviceYaw,_.devicePitch,!1),Gt(_.hingeDeg,!1),Sn(),Xi();let e=Kt(_.cartLoaded);Or?.(e),Br?.(e),zr?.(e),$c(_.glass),Yc(_.shell),Xr("north",_.wallNorth,!1),Xr("entry",_.wallEntry,!1),ei(_.zenCalm,!1),Gs(),qr(_.screenSize,!1),Jc(_.idleStyle,!1),Hs(!1,!1)}function So(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=Ke.getBoundingClientRect();for(let t=0;t<10;t++){let n=document.createElement("span");n.className="sparkle",n.textContent=t%3?"✦":"✝",n.style.left=`${e.left+e.width*(0.2+t%5*0.15)}px`,n.style.top=`${e.top+e.height*0.72}px`,n.style.color=Kt(_.cartLoaded)?.color??"#ffe9a8",document.body.append(n),window.setTimeout(()=>n.remove(),950)}}function Wr(){let e=Kt(_.cartLoaded),t=Q("cart-slot");if(t.classList.toggle("loaded",Boolean(e)),e)t.style.setProperty("--cart",e.color);else t.style.removeProperty("--cart");t.innerHTML=e?`<span class="slot-cart" lang="he">${e.letter}</span><span><strong>${e.icon} ${e.name} — inside Pie Duo</strong><small>${e.integration}</small></span>`:'<span class="slot-cart">\uD83D\uDC8E</span><span><strong>Cartridge bay empty</strong><small>Tap a clear cartridge below — it slides inside the Pie Duo, nothing lost.</small></span>',document.querySelectorAll("#cart-shelf button").forEach((s)=>s.setAttribute("aria-pressed",String(s.dataset.cart===_.cartLoaded))),Q("cart-drawer").textContent=_.cartAdded.length?`✝ Cartridges placed inside: ${_.cartAdded.map((s)=>Kt(s)?.name).filter(Boolean).join(" · ")}`:"✝ Cartridges placed inside: load one and its app joins here — progress always kept.",Q("cart-stamps").textContent=`\uD83C\uDFC6 Stamps ${_.cartStamps.length}/${Rs.stampsTotal} — ${Rs.plain}`,Q("btn-cart-open").disabled=!e,Q("btn-cart-unload").disabled=!e;let n=document.getElementById("cart-bay"),i=document.getElementById("bay-cart");if(n&&i){if(n.dataset.phase=e?"inside":"empty",n.setAttribute("aria-label",wu(_.cartLoaded)),i.hidden=!e,e)i.style.setProperty("--cart",e.color),i.innerHTML=`<span lang="he">${e.letter}</span> ${e.icon}`;let s=document.getElementById("bay-label");if(s)s.textContent=e?`${e.icon} ${e.name} inside Pie Duo — tap bay to open`:"\uD83D\uDC8E Cartridge bay — place a cartridge inside Pie Duo"}Ke.dataset.cart=_.cartLoaded??""}var zs=0,yo=0;function Vi(e,t=!0){if(t&&performance.now()<zs){Ee("Cartridge sliding inside — one moment, nothing lost.");return}let n=wc(_.cartLoaded,e),i=Kt(e);if(!i||n==="refuse"){Ee("That cartridge is not in this space yet — nothing loaded, nothing lost.");return}if(n==="already"){if(t)Mo();else{let r=Kt(e);Or?.(r),Br?.(r),zr?.(r),Wr()}return}if(_.cartLoaded==="music"&&i.id!=="music")vo();if(_.cartLoaded=i.id,!_.cartAdded.includes(i.id))_.cartAdded.push(i.id);let s=!_.cartStamps.includes(i.id);if(s)_.cartStamps.push(i.id);if(je(),Wr(),Or?.(i),Br?.(i),zr?.(i),Qn(),bi(),t){zs=performance.now()+(n==="swap"?640:400);let r=document.getElementById("cart-bay"),a=Eu(n==="swap"?"swap":null,i.id);if(r&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){let o=++yo;r.dataset.phase=a[0]??"inserting",window.setTimeout(()=>{if(o===yo)r.dataset.phase="inserting"},n==="swap"?260:0),window.setTimeout(()=>{if(o===yo)r.dataset.phase="inside"},n==="swap"?620:380)}if(it([14,35,14,35,22]),Qt(),So(),Ee(`${n==="swap"?"Swapped":"Loaded"} ${i.icon} ${i.name} ${i.letter} — ${i.integration}.${s?` Stamp ${_.cartStamps.length}/${Rs.stampsTotal}!`:""} Tap the bay or Open cartridge.`),bt(`\uD83D\uDC8E ${i.name} inside Pie Duo`),["home","cartridges","library","books","store"].includes(mn))Mt(mn)}}function uf(){if(performance.now()<zs){Ee("Cartridge sliding — one moment, nothing lost.");return}yo++;let e=Kt(_.cartLoaded);if(!e)return;if(e.id==="music")vo();let t=document.getElementById("cart-bay");if(t&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)t.dataset.phase="ejecting";if(_.cartLoaded=null,je(),window.setTimeout(Wr,t&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches?300:0),Or?.(null),Br?.(null),zr?.(null),it([18,30,10]),Qn(),Ee(`Ejected ${e.name} — back on the shelf, stamp kept. Nothing lost.`),mn===e.door)xt("home");else if(["cartridges","library"].includes(mn))Mt(mn)}function Mo(){let e=Kt(_.cartLoaded);if(!e){Ee("Cartridge bay empty — tap a clear cartridge to place it inside Pie Duo first.");return}if(it(),Qt(),So(),e.id==="book")ln("home");else if(e.id==="zen")ei(!0,!1),ln("zen");else if(e.place==="cinema")ln("cinema");else if(e.place==="office")ln("office");else if(e.place==="walls")ln("walls");else if(e.place==="desk")ln("desk");xt(e.door),Ee(`▶ ${e.name} open — ${e.integration}.`)}_i.forEach((e)=>{let t=document.createElement("button");t.type="button",t.dataset.cart=e.id,t.style.setProperty("--cart",e.color),t.setAttribute("aria-label",`Place ${e.name} cartridge inside Pie Duo — ${e.plain}`),t.title=`${e.name} — ${e.plain}`,t.innerHTML=`<span class="cart-letter" lang="he">${e.letter}</span><small>${e.icon} ${e.name.replace(" Pie","")}</small>`,t.addEventListener("click",()=>Vi(e.id)),Q("cart-shelf").append(t)});document.getElementById("cart-bay")?.addEventListener("click",()=>{if(performance.now()<zs){Ee("Cartridge sliding inside — one moment.");return}if(_.cartLoaded)Mo();else xt("cartridges"),Ee("Cartridge bay empty — tap a clear cartridge on the shelf and it slides inside Pie Duo.")});var Dc=["home","desk","office","cinema","zen"];document.getElementById("dock-space")?.addEventListener("click",()=>{let e=Dc[(Dc.indexOf(on)+1)%Dc.length];ln(e),bt(e==="home"?"\uD83E\uDD67 Fill your screen":`\uD83C\uDF0D Space peek — ${e}`)});Q("btn-cart-open").addEventListener("click",Mo);Q("btn-cart-unload").addEventListener("click",uf);var Vr=Q("customize"),gn=(e,t)=>{if(e&&(tn||Ps(ut)==="closed")){bt(tn?"↻ Flip back first — gold dock":"◐ Open Pie Duo first — gold dock"),Ee(tn?"Pie Duo is flipped — tap ↻ Flip in the gold dock, then Customize.":"Pie Duo is closed — tap ◐ Open in the gold dock, then Customize.");return}if(Vr.hidden=!e,e)bn=!1,jn=1,xn=1,Mi(),Ft(0,0,!1);if(Xi(),Sn(),Q("btn-customize").setAttribute("aria-expanded",String(e)),e){let n=t?document.getElementById(t):null;if(n)Vr.scrollTo({top:Math.max(0,n.offsetTop-64)});Q("btn-customize-close").focus()}else if(document.activeElement?.closest?.("#customize"))Q("btn-customize").focus()};document.addEventListener("keydown",(e)=>{if(e.key==="Escape"&&!Vr.hidden)gn(!1)});Q("btn-customize").addEventListener("click",()=>gn(Vr.hidden));Q("btn-customize-close").addEventListener("click",()=>gn(!1));var on="home",xi=0,Ur=0,Vy={screen:0,desk:0,office:0.52,cinema:-0.52,walls:Math.PI,zen:0,home:0};function ln(e){if(on=e,e==="zen"){if(Kn===null)Kn=_.zenCalm;ei(!0,!1)}else if(Kn!==null&&e==="home"){let s=Kn;if(Kn=null,_.zenCalm!==s)ei(s,!1)}let t=Vy[e]-xi;while(t>Math.PI)t-=Math.PI*2;while(t<-Math.PI)t+=Math.PI*2;Ur=xi+t;let n=Ke.dataset.layout==="wide",i=Ke.dataset.layout==="fill";if(jn=e==="screen"||e==="home"?1:i?e==="office"||e==="cinema"?0.72:0.62:n?e==="office"||e==="cinema"?0.92:0.88:e==="desk"||e==="walls"||e==="zen"?0.68:e==="office"||e==="cinema"?0.8:1,Mi(),document.querySelectorAll("#views button").forEach((s)=>s.setAttribute("aria-pressed",String(s.dataset.view===e))),Ee(e==="screen"?"Look at screen — both Pie OS screens, gold hinge crease.":e==="desk"?"Look at desk — office one side, giant cinema the other, Pie Duo centre.":e==="office"?"Office side — desk, monitor, lamp, books, plant, skyline window.":e==="cinema"?"Cinema side — IMAX-type giant Pie Cinema Wall (original, not IMAX), curtains, seats, projector beam.":e==="walls"?"Other walls — entry wall behind you, your choice. North wall is behind Pie Duo at Home view.":e==="zen"?"\uD83C\uDF3F Zen Calm — quiet garden around Pie Duo. Bamboo, lanterns, still pond. Be a light. Be saved.":"Home view — screens to you, Pie OS live, office left and cinema right."),e!=="zen")it(),Qt()}yu.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.view=e.id,t.title=e.plain,t.setAttribute("aria-pressed",String(e.id==="home")),t.addEventListener("click",()=>{ln(e.id),gn(!1)}),Q("views").append(t)});function Xr(e,t,n=!0){let i=Sc(t);if(e==="north")_.wallNorth=i.id,Uc?.(i.id);else _.wallEntry=i.id,Fc?.(i.id);if(je(),document.querySelectorAll(`#wall-${e} button`).forEach((s)=>s.setAttribute("aria-pressed",String(s.dataset.wall===i.id))),n)Ee((e==="north"?Uc:Fc)?`${e==="north"?"North wall":"Entry wall"}: ${i.name} — ${i.plain}. Office and cinema sides stay.`:`${i.name} chosen — 3D room paused on this device, Pie OS on the screens still works.`)}["north","entry"].forEach((e)=>{Es.forEach((t)=>{let n=document.createElement("button");n.type="button",n.textContent=t.name,n.dataset.wall=t.id,n.title=t.plain,n.setAttribute("aria-label",`${e==="north"?"North wall":"Entry wall"} — ${t.name}: ${t.plain}`),n.addEventListener("click",()=>{it(),Xr(e,t.id),Qt()}),Q(`wall-${e}`).append(n)})});mu.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`${e.label} ${e.deg}°`,t.dataset.deg=String(e.deg),t.setAttribute("aria-label",`Hinge ${e.label} ${e.deg} degrees`),t.addEventListener("click",()=>{if(e.id==="laptop")hf();else it(),Gt(e.deg)}),Q("hinge-presets").append(t)});Q("hinge-slider").addEventListener("input",(e)=>{Ke.classList.add("gesturing"),Gt(Number(e.target.value),!1),bt(`\uD83E\uDD67 Hinge ${Math.round(ut)}°`)});Q("hinge-slider").addEventListener("change",()=>Ke.classList.remove("gesturing"));function $c(e){let t=bc(e);_.glass=t.id,je();let n=document.documentElement.style;n.setProperty("--glass-bg",t.glassBg),n.setProperty("--glass-border",t.glassBorder),n.setProperty("--accent",t.accent),n.setProperty("--glow",t.glow),document.querySelectorAll("#glass-themes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.glass===t.id))),Gc?.(),Ee(`${t.name} glass — ${t.plain}. Shell colour stays yours.`)}Qa.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.glass=e.id,t.title=e.plain,t.addEventListener("click",()=>{it(),$c(e.id)}),Q("glass-themes").append(t)});function Yc(e){let t=Tr(e);if(_.shell=t.id,je(),document.documentElement.style.setProperty("--shell",t.hex),document.documentElement.style.setProperty("--shell-glow",t.hex),Q("shell-name").textContent=`${t.name} — clear translucent shell, gold trim. Idle glow follows this colour.`,tn)Q("back-color").textContent=`${t.name} translucent shell · Pie OS rests on the other side`;if(ks)ks.color.set(t.hex),ks.opacity=t.opacity;document.querySelectorAll("#shell-colors button").forEach((n)=>n.setAttribute("aria-pressed",String(n.dataset.shell===t.id))),Gc?.(),Ee(`${t.name} — clear translucent shell frame and cartridges with gold trim.`)}ja.forEach((e)=>{let t=document.createElement("button");t.type="button",t.className="swatch",t.dataset.shell=e.id,t.title=e.name,t.setAttribute("aria-label",`${e.name} translucent shell`),t.style.setProperty("--sw",e.hex),t.addEventListener("click",()=>{it(),Yc(e.id)}),Q("shell-colors").append(t)});function qr(e,t=!0){let n=Rr(e);if(_.screenSize=n.id,je(),Ke.dataset.screenSize=n.id,document.querySelectorAll("#screen-sizes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.size===n.id))),Sn(),Zc(),t)it(),bt(`\uD83E\uDD67 Screens ${n.name}`),Ee(`Pie Duo screens ${n.name} — ${n.plain}.${n.id==="wide"&&mn!=="home"?" Home shows the wide band.":""}`)}to.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`\uD83E\uDD67 ${e.name}`,t.dataset.size=e.id,t.title=e.plain,t.setAttribute("aria-label",`Screen size ${e.name} — ${e.plain}`),t.addEventListener("click",()=>qr(e.id)),Q("screen-sizes").append(t)});function Zc(){let e=Cu(ut,_.screenSize);document.querySelectorAll("#orientations button").forEach((t)=>t.setAttribute("aria-pressed",String(t.dataset.orientation===e)))}function Xy(e){let t=oo.find((n)=>n.id===e)??oo[0];if(tn)Hs(!1,!1);bn=t.id==="laptop",qr(t.screenSize,!1),Gt(t.hingeDeg,!1),bn=t.id==="laptop",Ft(_.deviceYaw,t.pitch,!1),jn=1,Mi(),Sn(),Zc(),gn(!1),it([10,30,10]),Qt(),bt(`\uD83E\uDD67 ${t.name} orientation`),Ee(`${t.name} orientation — ${t.plain}. Both Pie OS screens live, one unity.`)}oo.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`\uD83E\uDDED ${e.name}`,t.dataset.orientation=e.id,t.title=e.plain,t.setAttribute("aria-label",`Orientation ${e.name} — ${e.plain}`),t.addEventListener("click",()=>Xy(e.id)),Q("orientations").append(t)});function Jc(e,t=!0){let n=lo(e);if(_.idleStyle=n.id,je(),Ke.dataset.idle=n.id,document.querySelectorAll("#idle-styles button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.idle===n.id))),mf(),t)it(),Ee(`Idle ${n.name} — ${n.plain}. Still under Reduced Motion.`)}no.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.id==="float"?"\uD83D\uDD4A️ Float":e.id==="glow"?"✨ Glow":"⏸ Still",t.dataset.idle=e.id,t.title=e.plain,t.setAttribute("aria-label",`Idle style ${e.name} — ${e.plain}`),t.addEventListener("click",()=>Jc(e.id)),Q("idle-styles").append(t)});var ff=performance.now(),pf=0,Ku=0,Qu="";function mf(){ff=performance.now()}["pointerdown","keydown","wheel","touchstart"].forEach((e)=>window.addEventListener(e,mf,{passive:!0}));function gf(e){if(pf=requestAnimationFrame(gf),e-Ku<50)return;Ku=e;let t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,n=document.hidden||!Vr.hidden||!kr.hidden||tn||bn||Ke.classList.contains("gesturing")||Ke.classList.contains("spinning")||e-ff<2600,i=n?Tc(0,"still",!0):Tc(e,_.idleStyle,t),s=_.screenSize==="fill"&&!bn?{...i,y:0,yaw:0,pitch:0}:i,r=`${s.y}|${s.yaw}|${s.pitch}|${Math.round(s.glow*100)}`;if(r===Qu)return;Qu=r,Ke.classList.toggle("idle-on",!n&&_.idleStyle!=="still"&&!t);let a=document.documentElement.style;a.setProperty("--idle-y",`${s.y}px`),a.setProperty("--idle-yaw",`${s.yaw}deg`),a.setProperty("--idle-pitch",`${s.pitch}deg`),a.setProperty("--idle-glow",String(Math.round(s.glow*100)/100))}pf=requestAnimationFrame(gf);function ei(e,t=!0){if(_.zenCalm=e,je(),document.body.classList.toggle("zen-calm",e),Q("opt-zen").setAttribute("aria-pressed",String(e)),kc?.(e),!e&&on==="zen")ln("home");if(t)Ee(e?kc?`\uD83C\uDF3F ${so.name} on — ${so.plain}`:"\uD83C\uDF3F Zen Calm on — screens softened; 3D garden paused on this device.":"Zen Calm off — office and cinema light back.")}function Gs(){document.body.classList.toggle("no-labels",!_.labels),Q("opt-labels").setAttribute("aria-pressed",String(_.labels)),Q("opt-sound").setAttribute("aria-pressed",String(_.sound)),Q("opt-starfield").setAttribute("aria-pressed",String(_.starfield)),Q("starfield").style.display=_.starfield?"":"none",document.documentElement.style.fontSize=`${_.textSize}%`;let e=document.getElementById("opt-text");if(e)e.textContent=`Aa Text ${_.textSize}%`;je()}Q("opt-labels").addEventListener("click",()=>{_.labels=!_.labels,Gs(),Ee(_.labels?"Labels on — plain words everywhere.":"Labels off — clean screens.")});Q("opt-sound").addEventListener("click",()=>{_.sound=!_.sound,Gs(),Qt(),Ee(_.sound?"Sound on — gentle chimes.":"Sound off.")});Q("opt-starfield").addEventListener("click",()=>{_.starfield=!_.starfield,Gs(),tf?.(_.starfield),Ee(_.starfield?"Starfield on — Gemini glass sky.":"Starfield off.")});Q("opt-text").addEventListener("click",()=>{if(_.textSize=_.textSize>=125?100:_.textSize+12,![100,112,125].includes(_.textSize))_.textSize=125;Gs(),Q("opt-text").textContent=`Aa Text ${_.textSize}%`,Ee(`Text size ${_.textSize}% — bigger words, same Pie Duo.`)});Q("opt-zen").addEventListener("click",()=>{let e=!_.zenCalm;if(ei(e),e)ln("zen")});function qy(e){if(e==="side")return`<svg viewBox="0 0 320 180" role="img" aria-label="Side blueprint — hinge fold"><path d="M60 150 L160 60 L260 150" fill="none" stroke="${"var(--glow)"}" stroke-width="10" stroke-linecap="round"/><circle cx="160" cy="60" r="12" fill="${"var(--accent)"}"/><path d="M30 160 H290" stroke="${"var(--accent)"}" stroke-width="3" stroke-dasharray="8 6"/><text x="160" y="40" fill="#fff" text-anchor="middle" font-size="13">gold hinge 0–180°</text></svg>`;if(e==="top")return`<svg viewBox="0 0 320 180" role="img" aria-label="Top blueprint — cartridge slot"><rect x="40" y="45" width="240" height="90" rx="24" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="150" y="45" width="20" height="90" fill="${"var(--accent)"}"/><rect x="205" y="70" width="52" height="14" rx="7" fill="none" stroke="${"var(--accent)"}" stroke-width="4"/><text x="160" y="160" fill="#fff" text-anchor="middle" font-size="13">cartridge slot · gold spine</text></svg>`;return`<svg viewBox="0 0 320 180" role="img" aria-label="Front blueprint — two wide screens on deck"><rect x="18" y="42" width="136" height="104" rx="16" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="166" y="42" width="136" height="104" rx="16" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="154" y="42" width="12" height="104" fill="${"var(--accent)"}"/><rect x="28" y="150" width="264" height="14" rx="7" fill="${"var(--accent)"}"/><text x="160" y="100" fill="${"var(--accent)"}" text-anchor="middle" font-size="26">✝</text><text x="160" y="178" fill="#fff" text-anchor="middle" font-size="13">two wide screens · deck · Pie OS live</text></svg>`}function yf(e){let t=_u(e);Q("blueprint").innerHTML=`${qy(t.id)}<figcaption>${t.label} — ${t.plain}</figcaption>`,document.querySelectorAll("#blueprint-btns button").forEach((n)=>n.setAttribute("aria-pressed",String(n.dataset.bp===t.id)))}eo.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.bp=e.id,t.title=e.plain,t.addEventListener("click",()=>yf(e.id)),Q("blueprint-btns").append(t)});Q("credit").textContent=vu.credit;try{let e=Q("starfield"),t=e.getContext("2d");if(t){let n=()=>{e.width=window.innerWidth,e.height=window.innerHeight,t.clearRect(0,0,e.width,e.height);for(let i=0;i<220;i++)t.fillStyle=`rgba(255,255,255,${0.25+i%5*0.14})`,t.beginPath(),t.arc(i*137%e.width,i*89%e.height,i%7===0?1.8:1,0,Math.PI*2),t.fill()};n(),window.addEventListener("resize",n)}}catch{}function Nc(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"));let s=new mi(i);return s.colorSpace=di,s.anisotropy=8,s}try{let p=function(x,D){let V=Sc(D);if(x.fillStyle=V.bg,x.fillRect(0,0,1024,512),x.fillStyle=V.panel,x.fillRect(36,36,952,440),x.strokeStyle=V.accent,x.lineWidth=6,x.strokeRect(36,36,952,440),x.textAlign="center",V.pattern==="shelves"){let j=["#38bdf8","#f2c94c","#a9744f","#14b8a6","#ef4444","#a855f7","#e8f4ff"];for(let ye=0;ye<3;ye++){let Ae=120+ye*130;for(let De=0;De<34;De++)x.fillStyle=j[(De+ye)%j.length],x.globalAlpha=0.82,x.fillRect(80+De*26,Ae-78-De%3*8,18,78+De%3*8),x.globalAlpha=1;x.fillStyle="#f2c94c",x.fillRect(64,Ae,896,10)}x.fillStyle="#ffe9a8",x.font="900 44px system-ui,sans-serif",x.fillText("✝ Library",512,84)}else if(V.pattern==="frames")[["\uD83C\uDFF0","The Journey"],["✝","Be a light"],["\uD83C\uDF0D","Universe"],["א","Alef to Tav"]].forEach(([j,ye],Ae)=>{let De=110+Ae*215;x.strokeStyle="#f2c94c",x.lineWidth=8,x.strokeRect(De,110,180,240),x.fillStyle="#0a1c3f",x.fillRect(De+10,120,160,220),x.font="84px system-ui,sans-serif",x.fillText(j,De+90,240),x.fillStyle="#fff",x.font="800 26px system-ui,sans-serif",x.fillText(ye,De+90,315)}),x.fillStyle="#ffe9a8",x.font="900 44px system-ui,sans-serif",x.fillText("Gallery",512,84);else if(V.pattern==="letters"){let j="אבגדהוזחטיכלמנסעפצקרשת".split("");x.font="900 62px system-ui,sans-serif",j.forEach((ye,Ae)=>{x.fillStyle=Ae===21?"#f2c94c":"#ecfdf5",x.fillText(ye,130+Ae%11*78,190+Math.floor(Ae/11)*130)}),x.fillStyle="#a7f3d0",x.font="900 44px system-ui,sans-serif",x.fillText("Cohen Academy — letters are allies",512,96),x.font="800 30px system-ui,sans-serif",x.fillText("Learn · Play · Collect · Interact",512,440)}else if(V.pattern==="shelf-cards"){let j=["#38bdf8","#f472b6","#2dd4bf","#fbbf24","#a855f7","#ef4444"];for(let ye=0;ye<2;ye++){let Ae=250+ye*170;for(let De=0;De<6;De++){let jt=110+De*140;x.strokeStyle=j[De],x.lineWidth=6,x.strokeRect(jt,Ae-130,96,130),x.fillStyle="rgba(232,244,255,.28)",x.fillRect(jt,Ae-130,96,130),x.fillStyle="#f2c94c",x.font="900 54px system-ui,sans-serif",x.fillText("אבגדהו"[De],jt+48,Ae-48)}x.fillStyle="#f2c94c",x.fillRect(80,Ae+8,864,10)}x.fillStyle="#ffe9a8",x.font="900 44px system-ui,sans-serif",x.fillText("Storehouse — enquiries only",512,92)}else if(V.pattern==="window"){let j=x.createLinearGradient(0,60,0,460);j.addColorStop(0,"#bae6fd"),j.addColorStop(0.55,"#fef3c7"),j.addColorStop(1,"#86efac"),x.fillStyle=j,x.fillRect(90,70,844,380),x.fillStyle="#fde68a",x.beginPath(),x.arc(790,150,52,0,Math.PI*2),x.fill(),x.fillStyle="#2e6b3e",x.beginPath(),x.moveTo(90,450),x.quadraticCurveTo(360,270,620,450),x.fill(),x.beginPath(),x.moveTo(430,450),x.quadraticCurveTo(700,300,934,450),x.fill(),x.strokeStyle="#3a2a18",x.lineWidth=14,x.strokeRect(90,70,844,380),x.beginPath(),x.moveTo(512,70),x.lineTo(512,450),x.moveTo(90,260),x.lineTo(934,260),x.stroke()}else if(V.pattern==="stars"){for(let j=0;j<260;j++)x.fillStyle=`rgba(255,255,255,${0.3+j%5*0.14})`,x.beginPath(),x.arc(60+j*137%900,60+j*89%390,j%9===0?3:1.6,0,Math.PI*2),x.fill();x.fillStyle="#7dd3fc",x.font="900 120px system-ui,sans-serif",x.fillText("✝",512,290),x.fillStyle="#fff",x.font="900 40px system-ui,sans-serif",x.fillText("Be a light. Be saved.",512,380)}else if(V.pattern==="zen"){x.fillStyle="#dff5e6";for(let j=0;j<9;j++){let ye=110+j*100;x.fillStyle=j%2?"#2e7d5b":"#3f9d72",x.fillRect(ye,70,22,300),x.fillStyle="#f2c94c",[150,230,310].forEach((Ae)=>x.fillRect(ye-3,Ae,28,7)),x.fillStyle="#57b47e",x.beginPath(),x.ellipse(ye+34,110+j%3*34,42,13,-0.5,0,Math.PI*2),x.fill()}x.fillStyle="#e8e0c8",x.beginPath(),x.ellipse(512,430,400,52,0,0,Math.PI*2),x.fill(),x.strokeStyle="#b8a888",x.lineWidth=4,[330,255,180].forEach((j)=>{x.beginPath(),x.ellipse(512,430,j,j*0.13,0,0,Math.PI*2),x.stroke()}),x.fillStyle="#7dd3fc",x.beginPath(),x.ellipse(512,428,120,22,0,0,Math.PI*2),x.fill(),x.fillStyle="#8a94a6",[[330,408,46],[690,412,56],[512,398,34]].forEach(([j,ye,Ae])=>{x.beginPath(),x.ellipse(j,ye,Ae,Ae*0.55,0,0,Math.PI*2),x.fill()}),x.fillStyle="#f2c94c",x.font="900 110px system-ui,sans-serif",x.fillText("✝",512,250),x.fillStyle="#ecfdf5",x.font="900 40px system-ui,sans-serif",x.fillText("Zen Calm — Be a light. Be saved.",512,345)}else if(V.pattern==="city"){let j=x.createLinearGradient(0,0,0,512);j.addColorStop(0,"#1b2a6b"),j.addColorStop(0.55,"#7c4a6e"),j.addColorStop(1,"#e8a04c"),x.fillStyle=j,x.fillRect(0,0,1024,512),x.fillStyle="#fff3c4",x.beginPath(),x.arc(512,300,54,0,Math.PI*2),x.fill(),x.fillStyle="#8a6f52",[40,170,300,640,770,890].forEach((ye,Ae)=>x.fillRect(ye,250+Ae%3*36,120,262)),x.fillStyle="#a8895f",x.fillRect(420,320,190,192),x.fillStyle="#f2c94c",x.beginPath(),x.arc(515,322,72,Math.PI,0),x.fill(),x.fillRect(510,218,10,42),x.font="900 44px system-ui,sans-serif",x.fillText("✝",515,215),x.fillStyle="#ffe9a8";for(let ye=0;ye<60;ye++)x.fillRect(60+ye*149%900,300+ye*67%180,10,14);x.fillStyle="#fff",x.font="900 40px Georgia,serif",x.fillText("Be a light. Be saved.",512,478)}else x.fillStyle="#f2c94c",x.font="900 150px system-ui,sans-serif",x.fillText("✝",512,300),x.fillStyle="#fff",x.font="900 42px system-ui,sans-serif",x.fillText("Be a light. Be saved.",512,400)},P=function(x,D){let V=document.createElement("canvas");V.width=1024,V.height=512;let j=new mi(V);j.colorSpace=di,j.anisotropy=n;let ye=new Lt({map:j,toneMapped:!1});return a.push(ye),{mesh:new Ve(new an(x,D),ye),paint:(jt)=>{p(V.getContext("2d"),jt),j.needsUpdate=!0,b=!0}}},e=Q("stage"),t=new xc({antialias:!0,alpha:!0,powerPreference:"low-power"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));let n=Math.min(8,t.capabilities.getMaxAnisotropy());t.outputColorSpace=di,t.toneMapping=Ta,t.toneMappingExposure=1.15,e.append(t.domElement);let i=new Ba;i.fog=new dr(662591,17,34);try{let x=document.createElement("canvas");x.width=256,x.height=128;let D=x.getContext("2d"),V=D.createLinearGradient(0,0,0,128);V.addColorStop(0,"#0b1e5c"),V.addColorStop(0.38,"#7c4a6e"),V.addColorStop(0.58,"#f2c94c"),V.addColorStop(0.78,"#1646b8"),V.addColorStop(1,"#050a1c"),D.fillStyle=V,D.fillRect(0,0,256,128),D.fillStyle="#ffffff",D.fillRect(30,18,46,10),D.fillRect(170,14,56,10),D.fillStyle="rgba(255,233,168,.9)",D.fillRect(96,44,64,7),D.fillRect(8,62,34,6),D.fillRect(214,58,34,6),D.fillStyle="rgba(125,211,252,.85)",D.fillRect(58,88,52,6),D.fillRect(150,96,60,6);let j=new mi(x);j.mapping=fs;let ye=new vr(t);i.environment=ye.fromEquirectangular(j).texture}catch{}let s=new $t(38,1,0.1,60),r=new Xa(14412542,1.7);i.add(r);let a=[],o=new gr(16777215,3.2);o.position.set(4,7,6),i.add(o);let l=new mr(16761963,18,14);l.position.set(-3.4,1.2,2),i.add(l);let c=new gr(8246268,1.5);c.position.set(-6,4,-5),i.add(c);let d=new mr(11032055,7,16);d.position.set(5.5,-1,3.5),i.add(d);let h=(x,D=0.5,V=0.15,j=1)=>new Zn({color:x,roughness:D,metalness:V,transparent:j<1,opacity:j,envMapIntensity:1.45}),f=h("#f2c94c",0.26,0.9);f.emissive=new et(7032320),f.emissiveIntensity=0.4;let m=new kt;i.add(m);let b=!0,y=(x,D=0,V=0,j=0)=>(x.position.set(D,V,j),m.add(x),x),u=(x,D,V,j)=>new Ve(new Yn(x,D,V),j),S=P(17,9.5);y(S.mesh,0,1.5,-5.35),Uc=S.paint,S.paint(_.wallNorth);let T=P(17,9.5);T.mesh.rotation.y=Math.PI,y(T.mesh,0,1.5,7.6),Fc=T.paint,T.paint(_.wallEntry);let U=new Ve(new an(13,9.5),h("#2b3350",0.9,0.02));U.rotation.y=Math.PI/2.6,y(U,-8.6,1.5,0.6);let C=new Ve(new an(13,9.5),h("#1d1430",0.9,0.02));C.rotation.y=-Math.PI/2.6,y(C,8.6,1.5,0.6);let L=Nc(512,320,(x)=>{let D=x.createLinearGradient(0,0,0,320);D.addColorStop(0,"#1b2a6b"),D.addColorStop(0.6,"#7c3aed"),D.addColorStop(1,"#f59e0b"),x.fillStyle=D,x.fillRect(0,0,512,320);for(let V=0;V<26;V++){let j=26+V%4*10,ye=90+V*53%150,Ae=V*20;x.fillStyle="#0b1226",x.fillRect(Ae,320-ye,j,ye),x.fillStyle="#fde68a";for(let De=0;De<8;De++)if((V+De)%3)x.fillRect(Ae+4+De%3*8,330-ye+Math.floor(De/3)*18,4,6)}});y(u(5.6,4.4,0.14,h("#141a2a",0.4,0.6)),-4.7,2.9,-5.15);let G=new Lt({map:L,toneMapped:!1});a.push(G),y(new Ve(new an(5.25,4.05),G),-4.7,2.9,-5.05),[-6,-4.7,-3.4].forEach((x)=>y(u(0.09,4.05,0.05,h("#141a2a",0.4,0.6)),x,2.9,-4.98));let E=document.createElement("canvas");E.width=1024,E.height=640;let M=(x)=>{let D=E.getContext("2d"),V=D.createLinearGradient(0,0,0,640);V.addColorStop(0,"#0b1e5c"),V.addColorStop(0.55,"#1646b8"),V.addColorStop(1,"#7c3aed"),D.fillStyle=V,D.fillRect(0,0,1024,640);for(let j=0;j<180;j++)D.fillStyle=`rgba(255,255,255,${0.3+j%5*0.14})`,D.beginPath(),D.arc(j*137%1024,j*89%430,j%9===0?3:1.7,0,Math.PI*2),D.fill();if(D.fillStyle="#7dd3fc",D.beginPath(),D.arc(512,300,150,0,Math.PI*2),D.fill(),D.fillStyle="#22c55e",D.beginPath(),D.ellipse(460,260,95,58,-0.5,0,Math.PI*2),D.fill(),D.beginPath(),D.ellipse(585,350,80,48,0.4,0,Math.PI*2),D.fill(),D.strokeStyle="#ffe9a8",D.lineWidth=7,D.beginPath(),D.ellipse(512,300,205,62,-0.22,0,Math.PI*2),D.stroke(),D.textAlign="center",D.fillStyle="#ffe9a8",D.font="900 92px system-ui,sans-serif",D.fillText("✝",512,150),D.fillStyle="#fff",D.font="900 74px system-ui,sans-serif",D.fillText("COHEN LABAN",512,540),D.font="800 38px system-ui,sans-serif",D.fillStyle="#ffe9a8",D.fillText("The Journey Continues · Giant Pie Cinema",512,595),x)D.fillStyle="rgba(4,16,44,.88)",D.fillRect(112,452,800,92),D.strokeStyle=x.color,D.lineWidth=6,D.strokeRect(112,452,800,92),D.fillStyle=x.color,D.font="900 54px system-ui,sans-serif",D.fillText(`${x.letter}  ${x.name} — inside Pie Duo`,512,514)};M(Kt(_.cartLoaded));let R=new mi(E);R.colorSpace=di,R.anisotropy=n,Br=(x)=>{M(x),R.needsUpdate=!0,b=!0};let H=new kt;H.position.set(4.65,2.15,-4.15),H.rotation.y=-0.3,m.add(H);let Y=u(5.9,3.95,0.16,h("#0b1226",0.35,0.5));H.add(Y);let W=u(6.02,0.12,0.2,f);W.position.y=2.02,H.add(W);let te=u(6.02,0.12,0.2,f);te.position.y=-2.02,H.add(te);let Z=new Lt({map:R,toneMapped:!1});a.push(Z);let re=new Ve(new an(5.55,3.6),Z);re.position.z=0.1,H.add(re);let X=h("#8a1f2d",0.85,0.05);[-3.18,3.18].forEach((x)=>{for(let V=0;V<4;V++){let j=new Ve(new Jt(0.13,0.16,4.3,10),X);j.position.set(x+(V-1.5)*0.17,0,0.16),H.add(j)}let D=u(0.62,0.14,0.3,f);D.position.set(x,-0.7,0.2),H.add(D)});let fe=u(6.9,0.55,0.24,X);fe.position.set(0,2.32,0.14),H.add(fe);let _e=u(6.9,0.1,0.26,f);_e.position.set(0,2.06,0.14),H.add(_e),[-3.85,3.85].forEach((x)=>{let D=u(0.62,2.3,0.55,h("#111827",0.5,0.3));D.position.set(x,-0.7,0.1),H.add(D),[0.05,-0.65,-1.25].forEach((V,j)=>{let ye=new Ve(new Jt(0.2-j*0.035,0.2-j*0.035,0.08,20),f);ye.rotation.x=Math.PI/2,ye.position.set(x,V,0.42),H.add(ye)})});let He=h("#5b21b6",0.8,0.05);for(let x=0;x<2;x++)for(let D=0;D<4;D++){let V=new kt;V.position.set(2.75+D*1.18,-2.75+x*0.28,0.9+x*1.55),V.rotation.y=-0.3,m.add(V);let j=u(0.92,1.15,0.22,He);j.position.y=0.55,V.add(j);let ye=u(0.92,0.2,0.8,He);ye.position.set(0,0.05,-0.32),V.add(ye);let Ae=u(0.6,0.28,0.16,f);Ae.position.set(0,1.22,0.02),V.add(Ae),[-0.52,0.52].forEach((De)=>{let jt=u(0.14,0.5,0.75,h("#2a1a4a",0.7,0.1));jt.position.set(De,0.32,-0.25),V.add(jt)})}let tt=u(0.55,0.34,0.7,h("#111827",0.4,0.5));y(tt,1.7,5.55,1.9);let Tt=new Ve(new Jt(0.11,0.13,0.16,16),new Lt({color:16774084,toneMapped:!1}));Tt.rotation.x=Math.PI/2,y(Tt,1.85,5.5,1.5);let st=new k(1.85,5.5,1.45),J=new k(4.65,2.3,-4),ue=st.distanceTo(J),le=new Ve(new Jt(0.09,1.55,ue,20,1,!0),new Lt({color:16774084,transparent:!0,opacity:0.13,side:rn,depthWrite:!1}));le.position.copy(st).add(J).multiplyScalar(0.5),le.quaternion.setFromUnitVectors(new k(0,1,0),st.clone().sub(J).normalize()),m.add(le);let Ie=Nc(512,256,(x)=>{x.fillStyle="#e8e2d6",x.fillRect(0,0,512,256),x.strokeStyle="rgba(150,140,120,.55)",x.lineWidth=2;for(let D=0;D<14;D++)x.beginPath(),x.moveTo(D*67%512,0),x.bezierCurveTo(D*91%512,80,D*43%512,170,D*113%512,256),x.stroke()});y(new Ve(new Yn(8.2,0.32,6.6),new Zn({map:Ie,roughness:0.24,metalness:0.08})),-3.6,-2.35,0.8),y(u(8.2,0.07,0.07,f),-3.6,-2.2,4.05);let Xe=u(7.6,0.24,7.2,h("#241040",0.9,0.02));y(Xe,4.3,-3.05,0.6),y(u(7.6,0.06,0.06,f),4.3,-2.92,4.15);let Ge=new Ve(new vs(4.6,40),h("#1d3a6e",0.9,0));Ge.rotation.x=-Math.PI/2,Ge.scale.set(1.35,0.55,1),y(Ge,-3.6,-3.15,2.6);let Pt=new Ve(new Cn(4.2,0.05,6,64),new Lt({color:15911244,transparent:!0,opacity:0.8}));Pt.rotation.x=Math.PI/2,Pt.scale.set(1.35,0.55,1),y(Pt,-3.6,-3.12,2.6),y(u(2.4,2.6,0.35,h("#2a3350",0.8,0.05)),-3.6,-3.4,4.6),y(u(2.6,0.18,0.4,f),-3.6,-2.15,4.6);let A=document.createElement("canvas");A.width=384,A.height=256;let _t=(x)=>{let D=A.getContext("2d"),V=D.createLinearGradient(0,0,384,256);if(V.addColorStop(0,"#1646b8"),V.addColorStop(1,"#7c3aed"),D.fillStyle=V,D.fillRect(0,0,384,256),D.fillStyle="#ffe9a8",D.font="900 64px system-ui,sans-serif",D.textAlign="center",D.fillText("✝",192,110),D.fillStyle="#fff",D.font="800 30px system-ui,sans-serif",D.fillText("Pie Duo",192,165),D.font="700 20px system-ui,sans-serif",D.fillText("Be a light. Be saved.",192,205),x)D.fillStyle="rgba(4,16,44,.9)",D.fillRect(22,196,340,46),D.strokeStyle=x.color,D.lineWidth=4,D.strokeRect(22,196,340,46),D.fillStyle=x.color,D.font="900 26px system-ui,sans-serif",D.fillText(`${x.letter} ${x.name}`,192,228)};_t(Kt(_.cartLoaded));let qe=new mi(A);qe.colorSpace=di,zr=(x)=>{_t(x),qe.needsUpdate=!0,b=!0};let Ue=new kt;Ue.position.set(-4.9,-0.4,-1.6),Ue.rotation.y=0.35,m.add(Ue),Ue.add(u(2.7,1.8,0.1,h("#111827",0.4,0.5)));let we=new Lt({map:qe,toneMapped:!1});a.push(we);let vt=new Ve(new an(2.5,1.6),we);vt.position.z=0.06,Ue.add(vt);let Ne=u(0.16,1.1,0.16,f);Ne.position.y=-1.4,Ue.add(Ne);let ke=u(1.1,0.08,0.6,f);ke.position.y=-1.95,Ue.add(ke);let Rt=new kt;Rt.position.set(-6.9,-2.2,-0.4),m.add(Rt);let Dt=new Ve(new Jt(0.42,0.5,0.12,20),f);Rt.add(Dt);let At=new Ve(new Jt(0.05,0.05,4.4,10),f);At.position.y=2.2,Rt.add(At);let w=new Ve(new Di(0.75,0.9,24,1,!0),new Zn({color:16180148,roughness:0.6,side:rn,emissive:16761963,emissiveIntensity:0.7}));w.position.y=4.6,Rt.add(w);let g=new Ve(new Jt(0.3,0.38,0.12,20),f);y(g,-3.6,-2.12,1.4);let O=new Ve(new Jt(0.045,0.045,1.7,10),f);O.rotation.z=0.22,y(O,-3.6,-1.25,1.4);let K=new Ve(new Di(0.52,0.62,24,1,!0),new Zn({color:16180148,roughness:0.6,side:rn,emissive:16761963,emissiveIntensity:0.65}));y(K,-3.4,-0.35,1.4);let ie=new Ve(new Jt(0.34,0.26,0.55,16),h("#8a5a33",0.8,0.02));y(ie,-0.6,-1.9,1.2),[[0,0.75,0],[-0.3,0.5,0.12],[0.3,0.55,-0.1]].forEach(([x,D,V])=>{let j=new Ve(new gi(0.42,12,10),h("#2e6b3e",0.85,0));j.scale.y=1.25,y(j,-0.6+x,-1.6+D,1.2+V)}),[[-1.9,"#1d4e89",-0.35],[-1.75,"#7c2d12",-0.2]].forEach(([x,D,V],j)=>{let ye=u(1.15,0.15,0.85,h(D,0.55,0.1));ye.rotation.y=V,y(ye,x,-2.1+j*0.16,2.5);let Ae=u(1.17,0.05,0.2,f);Ae.rotation.y=V,y(Ae,x,-2.03+j*0.16,2.5)});let q=[];[-7.5,7.5].forEach((x)=>{let D=h("#38bdf8",0.08,0.1,0.3);q.push(D);let V=u(1.1,6.4,0.09,D);V.rotation.y=x<0?0.3:-0.3,y(V,x,1.2,-3.4)});let xe=Tr(_.shell);ks=h(xe.hex,0.08,0.18,xe.opacity);let oe=[],Te=(x)=>Nc(128,176,(D)=>{D.clearRect(0,0,128,176),D.strokeStyle=x.color,D.lineWidth=7,D.strokeRect(6,6,116,164),D.fillStyle=x.color,D.globalAlpha=0.22,D.fillRect(6,6,116,164),D.globalAlpha=1,D.fillStyle="#f2c94c",D.font="900 68px system-ui,sans-serif",D.textAlign="center",D.fillText(x.letter,64,100),D.font="800 20px system-ui,sans-serif",D.fillText("✝ Pie",64,140),D.font="700 15px system-ui,sans-serif",D.fillText(x.name.replace(" Pie",""),64,163)}),Oe=new kt;m.add(Oe);let ae=u(6.5,0.12,0.55,f);ae.position.set(0,-3.98,4.6),Oe.add(ae),_i.forEach((x,D)=>{let V=-2.8+D*0.56,j=new kt;j.position.set(V,-3.52,4.6),j.rotation.y=0.04,Oe.add(j);let ye=u(0.42,0.78,0.09,ks);ye.userData.cartId=x.id,j.add(ye);let Ae=new Ve(new an(0.42,0.72),new Lt({map:Te(x),transparent:!0,toneMapped:!1}));Ae.position.z=0.055,Ae.userData.cartId=x.id,j.add(Ae);let De=u(0.48,1.05,0.34,new Lt({transparent:!0,opacity:0,depthWrite:!1}));De.userData.cartId=x.id,j.add(De),oe.push(De,ye,Ae)});let de=new kt;de.position.set(0,-4.35,1.2),m.add(de);let Le=new Ve(new Jt(3.4,3.7,0.28,56),h("#141a2a",0.3,0.75));de.add(Le);let Ce=new Ve(new Cn(3.45,0.07,10,72),new Lt({color:15911244,transparent:!0,opacity:0.9}));Ce.rotation.x=Math.PI/2,Ce.position.y=0.16,de.add(Ce);let ge=new Ve(new Cn(2.7,0.05,8,64),new Lt({color:3718648,transparent:!0,opacity:0.55}));ge.rotation.x=Math.PI/2,ge.position.y=0.17,de.add(ge);let $e=new kt;$e.position.set(0,-3.05,3.35),m.add($e);let I=u(1.25,0.22,0.7,h("#141a2a",0.35,0.6));I.position.y=0.1,$e.add(I);let pe=u(1.3,0.07,0.74,f);pe.position.y=0.24,$e.add(pe);let ce=new Lt({color:15911244,transparent:!0,opacity:0.35}),be=new Ve(new Cn(0.72,0.045,8,48),ce);be.rotation.x=Math.PI/2,be.position.y=0.3,$e.add(be);let ne=new kt;$e.add(ne);let ee=u(0.72,1.18,0.13,ks);ne.add(ee);let Se=null,We=-0.75,at=-0.75,ht=(x)=>{if(Se)Se.map?.dispose(),Se.dispose(),Se=null;if(ne.children.filter((D)=>D!==ee).forEach((D)=>ne.remove(D)),We=x?0.92:-0.75,ce.color.set(x?.color??"#f2c94c"),ce.opacity=x?0.9:0.35,l.color.set(x?.color??"#ffc46b"),x){Se=new Lt({map:Te(x),transparent:!0,toneMapped:!1});let D=new Ve(new an(0.66,1.1),Se);D.position.z=0.075,ne.add(D);let V=new Ve(new Cn(0.62,0.03,8,48),new Lt({color:new et(x.color),transparent:!0,opacity:0.85}));V.position.z=0.02,ne.add(V)}b=!0};Or=ht,ne.position.y=at,ht(Kt(_.cartLoaded)),at=We,ne.position.y=at;let Wt=new kt;Wt.visible=_.zenCalm,m.add(Wt);let Nt=(x,D=0,V=0,j=0)=>(x.position.set(D,V,j),Wt.add(x),x),kn=u(4.9,0.22,2,h("#e8e0c8",0.95,0));Nt(kn,0,-3.18,4.55);let Ws=u(4.9,0.07,0.07,f);Nt(Ws,0,-3.08,5.52);let Vs=new Lt({color:15911244,transparent:!0,opacity:0.55}),$r=h("#b8a888",0.9,0);[1.55,1.12,0.72].forEach((x,D)=>{let V=new Ve(new Cn(x,0.032,6,64),D===0?Vs:$r);V.rotation.x=Math.PI/2,V.scale.set(1.25,0.55,1),Nt(V,-0.95,-3.05+D*0.012,4.55)});let ti=new Ve(new vs(0.78,36),new Zn({color:2785192,roughness:0.15,metalness:0.25,transparent:!0,opacity:0.9}));ti.rotation.x=-Math.PI/2,ti.scale.set(1.25,0.62,1),Nt(ti,1.35,-3.04,4.55);let $i=new Ve(new Cn(0.78,0.055,6,48),h("#8a94a6",0.9,0));$i.rotation.x=Math.PI/2,$i.scale.set(1.25,0.62,1),Nt($i,1.35,-3.03,4.55);let Yi=h("#8a94a6",0.85,0.02);[[-0.95,4.5,0.3],[0.25,4.95,0.24],[1.95,4.15,0.28],[-2,4.9,0.22]].forEach(([x,D,V])=>{let j=new Ve(new gi(V,16,10),Yi);j.scale.y=0.55,Nt(j,x,-3.06+V*0.4,D)});let Yr=h("#3f9d72",0.7,0.02),Zr=h("#57b47e",0.85,0),Eo=new Jt(0.075,0.095,1,8),wo=new gi(0.4,10,8);[-1.9,1.9].forEach((x)=>{for(let D=0;D<4;D++){let V=x+(D-1.5)*0.26,j=7.4+D%3*0.7,ye=0.7+D%2*0.8,Ae=new Ve(Eo,Yr);Ae.scale.y=j,Nt(Ae,V,-3.2+j/2,ye);let De=new Ve(wo,Zr);De.scale.set(1.6,0.3,0.55),De.rotation.z=x<0?0.45:-0.45,Nt(De,V+(x<0?-0.3:0.3),-3.2+j-0.35,ye)}});let Jr=[];[-2.15,2.15].forEach((x)=>{let D=new kt;D.position.set(x,-3.07,4.45),D.scale.setScalar(0.82),Wt.add(D);let V=h("#7c8698",0.9,0.02),j=u(0.72,0.22,0.72,V);j.position.y=0.11,D.add(j);let ye=u(0.3,1.05,0.3,V);ye.position.y=0.74,D.add(ye);let Ae=new Zn({color:16774084,emissive:16761963,emissiveIntensity:1.1,roughness:0.4});Jr.push(Ae);let De=u(0.62,0.55,0.62,Ae);De.position.y=1.55,D.add(De);let jt=u(0.7,0.1,0.7,V);jt.position.y=1.28,D.add(jt);let Mn=new Ve(new Di(0.72,0.5,4),V);Mn.rotation.y=Math.PI/4,Mn.position.y=2.08,D.add(Mn);let Kc=u(0.09,0.42,0.09,f);Kc.position.y=2.52,D.add(Kc);let Qc=u(0.3,0.09,0.09,f);Qc.position.y=2.58,D.add(Qc)});let To=new Lt({color:15269874,transparent:!0,opacity:0.1,depthWrite:!1});[[-1.4,4.8],[1.4,4.8]].forEach(([x,D])=>{let V=new Ve(new gi(1.15,14,8),To);V.scale.set(1.5,0.2,0.55),Nt(V,x,-2.78,D)});let Kr=new en,Zi=new Float32Array(1080);for(let x=0;x<360;x++)Zi[x*3]=x*137%170/10-8.5,Zi[x*3+1]=x*89%110/10-2.5,Zi[x*3+2]=-4.6-x%4*0.3;Kr.setAttribute("position",new sn(Zi,3));let v=new za(Kr,new fr({color:13625855,size:0.045,transparent:!0,opacity:0.9}));m.add(v);let F=(x)=>{Wt.visible=x,Oe.visible=!x,a.forEach((D)=>D.color.setScalar(x?0.48:1)),le.visible=!x,v.visible=!x,r.intensity=x?1.05:1.7,o.intensity=x?1.7:3.2,b=!0};kc=F,F(_.zenCalm),Gc=()=>{b=!0},tf=(x)=>{v.visible=x&&!_.zenCalm,b=!0},v.visible=_.starfield&&!_.zenCalm;let B=0,z=0,N=0,se=!1,he=-1,Me=0,ve=0,Be=0,ze=0,Re=0,Ze=0;Hr=(x,D,V)=>{if(V!==0){N=V,b=!0;return}B=ro(B+x*(_.gestureMode==="pro"?0.008:0.006),-0.65,0.65),z=ro(z+D*0.003,-0.16,0.2),b=!0},e.addEventListener("pointerdown",(x)=>{if(se)return;se=!0,he=x.pointerId,Me=Be=x.clientX,ve=ze=x.clientY,Re=performance.now(),Ze=0;try{e.setPointerCapture(x.pointerId)}catch{}}),e.addEventListener("pointermove",(x)=>{if(!se||x.pointerId!==he||qi)return;let D=performance.now(),V=Math.max(1,D-Re);if(Ze=(x.clientX-Me)/V,Re=D,_.gestures.roomFlick){if(Hr?.(x.clientX-Me,x.clientY-ve,0),Math.abs(x.clientX-Be)>18)bt("\uD83E\uDDED Looking around the space")}Me=x.clientX,ve=x.clientY}),e.addEventListener("pointerup",(x)=>{if(x.pointerId!==he)return;if(se=!1,he=-1,Math.hypot(x.clientX-Be,x.clientY-ze)<=14){if(!_.gestures.tapCart3d||_.zenCalm||!Oe.visible)return;let j=new nt(x.clientX/window.innerWidth*2-1,-(x.clientY/window.innerHeight)*2+1),ye=new qa;ye.setFromCamera(j,s);let De=ye.intersectObjects(oe,!1)[0]?.object.userData.cartId;if(De)Vi(De);return}let V=performance.now()-Re>80?0:Ec(Ze*16,16,_.gestures.roomFlick);if(V!==0)N=V,b=!0}),e.addEventListener("pointercancel",()=>{se=!1,he=-1,N=0}),t.domElement.addEventListener("webglcontextlost",(x)=>{x.preventDefault(),Ee("3D room paused to protect memory — Pie OS on the screens still works.")}),t.domElement.addEventListener("webglcontextrestored",()=>{b=!0,Ee("3D room back — office one side, giant cinema the other.")});let dt=1,Et=()=>{t.setSize(window.innerWidth,window.innerHeight),s.aspect=window.innerWidth/window.innerHeight,s.fov=s.aspect<0.8?57:s.aspect<1.1?47:38,dt=s.aspect<0.8?1.32:s.aspect<1.1?1.14:1,s.updateProjectionMatrix(),b=!0};Et(),window.addEventListener("resize",Et);let gt=window.matchMedia("(prefers-reduced-motion: reduce)"),rt=gt.matches;gt.addEventListener?.("change",(x)=>{rt=x.matches,b=!0});let Fe=performance.now(),yt=0,Qe=11.5,Vt=(x)=>{requestAnimationFrame(Vt);let D=Math.min(0.05,(x-Fe)/1000);if(Fe=x,document.hidden)return;if(!se&&N!==0){if(B=ro(B+N*D*60,-0.65,0.65),N*=rt?0:0.82,Math.abs(N)<0.0004)N=0;b=!0}if(Math.abs(Ur-xi)>0.001)xi+=(Ur-xi)*Math.min(1,D*(rt?12:2.6)),b=!0;else if(xi!==Ur)xi=Ur,b=!0;let V=(on==="desk"||on==="walls"||on==="zen"?13.5:on==="screen"?9.5:on==="office"||on==="cinema"?12.2:11.5)*dt;if(Math.abs(V-Qe)>0.01)Qe+=(V-Qe)*Math.min(1,D*(rt?12:2.6)),b=!0;else Qe=V;let j=Ke.dataset.layout==="fill"&&jn>=0.99&&(on==="home"||on==="screen");if(_.zenCalm&&!j){let Ae=fu(x,rt);if(Vs.opacity=0.32+Ae*0.42,Jr.forEach((De)=>{De.emissiveIntensity=0.75+Ae*0.85}),l.intensity=13+Ae*8,!rt&&x-yt>66)yt=x,b=!0}else if(l.intensity!==18)l.intensity=18,b=!0;if(Math.abs(We-at)>0.005)at+=(We-at)*Math.min(1,D*(rt?14:5)),ne.position.y=at,b=!0;if(_.cartLoaded&&!rt&&!_.zenCalm&&!j){if(ne.rotation.y=Math.sin(x/900)*0.16,ce.opacity=0.72+Math.sin(x/500)*0.2,x-yt>66)yt=x,b=!0}let ye=B+xi;if(s.position.set(Math.sin(ye)*Qe,0.6+z*8,Math.cos(ye)*Qe),s.lookAt(0,0.4,0),!b&&N===0)return;b=!1,t.render(i,s)};requestAnimationFrame(Vt);let On="";window.setInterval(()=>{let x=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();if(x===On)return;On=x,q.forEach((D)=>D.color.set(x||"#38bdf8")),b=!0},600)}catch{sf=!0,Ee("3D room could not start on this device — Pie OS on the screens still works.")}$c(_.glass);Yc(_.shell);Gs();qr(_.screenSize,!1);Jc(_.idleStyle,!1);yf("front");Xr("north",_.wallNorth,!1);Xr("entry",_.wallEntry,!1);ei(_.zenCalm,!1);Ft(_.deviceYaw,_.devicePitch,!1);bo();Wr();Qn();bi();Mt("home");if(_.cartLoaded)Vi(_.cartLoaded,!1);if(_.zenCalm)ln("zen");Gt(_.hingeDeg,!1);Ee(Ps(_.hingeDeg)==="closed"?"Pie Duo closed — translucent shell, Pie OS rests inside. Open any time.":_.zenCalm?"\uD83C\uDF3F Zen Calm — quiet garden around Pie Duo. Be a light. Be saved.":"Pie Duo v0.9 ✝️ Christmas Eve Nun observance card added to your collection — find it in \uD83C\uDFC6 Collection or Library, or search christmas. Wide screens fill your screen, cartridges slide inside. Be a light. Be saved."+(sf?" 3D room paused on this device — Pie OS on the screens still works.":""));
