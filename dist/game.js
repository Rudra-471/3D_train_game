(()=>{var gx=Object.defineProperty;var _x=(i,t)=>{for(var e in t)gx(i,e,{get:t[e],enumerable:!0})};var Om=0,Rd=1,Um=2;var gr=1,Fm=2,bo=3,Os=0,gn=1,Fn=2,cs=0,To=1,Us=2,Cd=3,Pd=4,Bm=5;var _r=100,zm=101,km=102,Hm=103,Gm=104,Vm=200,Wm=201,Xm=202,qm=203,Id=204,Ld=205,Ym=206,$m=207,Zm=208,Jm=209,Km=210,Qm=211,jm=212,t0=213,e0=214,gc=0,_c=1,xc=2,ao=3,yc=4,vc=5,Mc=6,Sc=7,$c=0,n0=1,i0=2,zi=0,Xa=1,qa=2,Ya=3,$a=4,Za=5,Ja=6,xr=7;var Dd=300,yr=301,Eo=302,Zc=303,Jc=304,lo=1e3,Li=1001,bc=1002,un=1003,s0=1004;var Ka=1005;var On=1006,Kc=1007;var hs=1008;var Wn=1009,Nd=1010,Od=1011,wo=1012,Qc=1013,Ri=1014,_i=1015,_n=1016,jc=1017,th=1018,vr=1020,Ud=35902,Fd=35899,Bd=1021,zd=1022,Ci=1023,is=1026,us=1027,eh=1028,nh=1029,Fs=1030,ih=1031;var sh=1033,Qa=33776,ja=33777,tl=33778,el=33779,rh=35840,oh=35841,ah=35842,lh=35843,ch=36196,hh=37492,uh=37496,dh=37488,fh=37489,nl=37490,ph=37491,mh=37808,gh=37809,_h=37810,xh=37811,yh=37812,vh=37813,Mh=37814,Sh=37815,bh=37816,Th=37817,Eh=37818,wh=37819,Ah=37820,Rh=37821,Ch=36492,Ph=36494,Ih=36495,Lh=36283,Dh=36284,il=36285,Nh=36286;var ha=2300,Tc=2301,pc=2302,gd=2303,_d=2400,xd=2401,yd=2402;var r0=3200;var sl=0,o0=1,ds="",nn="srgb",ua="srgb-linear",da="linear",we="srgb";var mc=7680;var a0=519,l0=512,c0=513,h0=514,kd=515,u0=516,d0=517,Hd=518,Gd=519,Vd=35044;var Wd="300 es",di=2e3,co=2001;function xx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function f0(){let i=fa("canvas");return i.style.display="block",i}var Qp={},ho=null;function pa(...i){let t="THREE."+i.shift();ho?ho("log",t,...i):console.log(t,...i)}function p0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=p0(i);let t="THREE."+i.shift();if(ho)ho("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=p0(i);let t="THREE."+i.shift();if(ho)ho("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ra(...i){let t=i.join(" ");t in Qp||(Qp[t]=!0,ne(...i))}function m0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var g0={[gc]:gc,[xc]:Mc,[yc]:yc,[ao]:vc,[_c]:_c,[Mc]:xc,[Sc]:Sc,[vc]:ao},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jp=1234567,oa=Math.PI/180,uo=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function Xd(i,t){return(i%t+t)%t}function vx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Mx(i,t,e){return i!==t?(e-i)/(t-i):0}function aa(i,t,e){return(1-e)*i+e*t}function Sx(i,t,e,n){return aa(i,t,1-Math.exp(-e*n))}function bx(i,t=1){return t-Math.abs(Xd(i,t*2)-t)}function Tx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ex(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ax(i,t){return i+Math.random()*(t-i)}function Rx(i){return i*(.5-Math.random())}function Cx(i){i!==void 0&&(jp=i);let t=jp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Px(i){return i*oa}function Ix(i){return i*uo}function Lx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nx(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yd(i,t){if(t.constructor===Float32Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $d(i,t){if(t.constructor===Float32Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Mr={DEG2RAD:oa,RAD2DEG:uo,generateUUID:fs,clamp:ye,euclideanModulo:Xd,mapLinear:vx,inverseLerp:Mx,lerp:aa,damp:Sx,pingpong:bx,smoothstep:Tx,smootherstep:Ex,randInt:wx,randFloat:Ax,randFloatSpread:Rx,seededRandom:Cx,degToRad:Px,radToDeg:Ix,isPowerOfTwo:Lx,ceilPowerOfTwo:Dx,floorPowerOfTwo:qd,setQuaternionFromProperEuler:Nx,normalize:$d,denormalize:Yd},lt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*_;p<0&&(d=-d,f=-f,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+d*a,c=c*g+f*a,h=h*g+m*a,u=u*g+_*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+m*a,u=u*g+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qu.copy(this).projectOnVector(t),this.sub(qu)}reflect(t){return this.sub(qu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qu=new D,tm=new jn,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],p=s[3],g=s[6],y=s[1],M=s[4],v=s[7],b=s[2],T=s[5],x=s[8];return r[0]=o*_+a*y+l*b,r[3]=o*p+a*M+l*T,r[6]=o*g+a*v+l*x,r[1]=c*_+h*y+u*b,r[4]=c*p+h*M+u*T,r[7]=c*g+h*v+u*x,r[2]=d*_+f*y+m*b,r[5]=d*p+f*M+m*T,r[8]=d*g+f*v+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yu.makeScale(t,e)),this}rotate(t){return ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yu.makeRotation(-t)),this}translate(t,e){return ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yu=new le,em=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nm=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ox(){let i={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=oo(s.r),s.g=oo(s.g),s.b=oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ua]:{primaries:t,whitePoint:n,transfer:da,toXYZ:em,fromXYZ:nm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:em,fromXYZ:nm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var xe=Ox();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,Ec=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gr===void 0&&(Gr=fa("canvas")),Gr.width=t.width,Gr.height=t.height;let s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ux=0,fo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($u(s[o].image)):r.push($u(s[o]))}else r=$u(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $u(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ec.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Fx=0,Zu=new D,Un=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Li,s=Li,r=On,o=hs,a=Ci,l=Wn,c=i.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=fs(),this.name="",this.source=new fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lo:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lo:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Dd;Un.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,b=(g+1)/2,T=(h+d)/4,x=(u+_)/4,S=(m+p)/4;return M>v&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=x/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends Ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends wc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ma=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ac=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ee=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,_,p)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vr.setFromMatrixColumn(t,0).length(),r=1/Vr.setFromMatrixColumn(t,1).length(),o=1/Vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bx,t,zx)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Es.crossVectors(n,Kn),Es.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Es.crossVectors(n,Kn)),Es.normalize(),Gl.crossVectors(Kn,Es),s[0]=Es.x,s[4]=Gl.x,s[8]=Kn.x,s[1]=Es.y,s[5]=Gl.y,s[9]=Kn.y,s[2]=Es.z,s[6]=Gl.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],p=n[10],g=n[14],y=n[3],M=n[7],v=n[11],b=n[15],T=s[0],x=s[4],S=s[8],R=s[12],A=s[1],L=s[5],P=s[9],N=s[13],C=s[2],U=s[6],k=s[10],z=s[14],ot=s[3],X=s[7],Q=s[11],et=s[15];return r[0]=o*T+a*A+l*C+c*ot,r[4]=o*x+a*L+l*U+c*X,r[8]=o*S+a*P+l*k+c*Q,r[12]=o*R+a*N+l*z+c*et,r[1]=h*T+u*A+d*C+f*ot,r[5]=h*x+u*L+d*U+f*X,r[9]=h*S+u*P+d*k+f*Q,r[13]=h*R+u*N+d*z+f*et,r[2]=m*T+_*A+p*C+g*ot,r[6]=m*x+_*L+p*U+g*X,r[10]=m*S+_*P+p*k+g*Q,r[14]=m*R+_*N+p*z+g*et,r[3]=y*T+M*A+v*C+b*ot,r[7]=y*x+M*L+v*U+b*X,r[11]=y*S+M*P+v*k+b*Q,r[15]=y*R+M*N+v*z+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15],y=l*f-c*d,M=a*f-c*u,v=a*d-l*u,b=o*f-c*h,T=o*d-l*h,x=o*u-a*h;return e*(_*y-p*M+g*v)-n*(m*y-p*b+g*T)+s*(m*M-_*b+g*x)-r*(m*v-_*T+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],y=e*a-n*o,M=e*l-s*o,v=e*c-r*o,b=n*l-s*a,T=n*c-r*a,x=s*c-r*l,S=h*_-u*m,R=h*p-d*m,A=h*g-f*m,L=u*p-d*_,P=u*g-f*_,N=d*g-f*p,C=y*N-M*P+v*L+b*A-T*R+x*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/C;return t[0]=(a*N-l*P+c*L)*U,t[1]=(s*P-n*N-r*L)*U,t[2]=(_*x-p*T+g*b)*U,t[3]=(d*T-u*x-f*b)*U,t[4]=(l*A-o*N-c*R)*U,t[5]=(e*N-s*A+r*R)*U,t[6]=(p*v-m*x-g*M)*U,t[7]=(h*x-d*v+f*M)*U,t[8]=(o*P-a*A+c*S)*U,t[9]=(n*A-e*P-r*S)*U,t[10]=(m*T-_*v+g*y)*U,t[11]=(u*v-h*T-f*y)*U,t[12]=(a*R-o*L-l*S)*U,t[13]=(e*L-n*R+s*S)*U,t[14]=(_*M-m*b-p*y)*U,t[15]=(h*b-u*M+d*y)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,p=o*u,g=a*u,y=l*c,M=l*h,v=l*u,b=n.x,T=n.y,x=n.z;return s[0]=(1-(_+g))*b,s[1]=(f+v)*b,s[2]=(m-M)*b,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+g))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(m+M)*x,s[9]=(p-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Vr.set(s[0],s[1],s[2]).length(),a=Vr.set(s[4],s[5],s[6]).length(),l=Vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),bi.copy(this);let c=1/o,h=1/a,u=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,e.setFromRotationMatrix(bi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=di,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===di)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===co)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=di,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===di)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===co)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vr=new D,bi=new Ee,Bx=new D(0,0,0),zx=new D(1,1,1),Es=new D,Gl=new D,Kn=new D,im=new Ee,sm=new jn,pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return im.makeRotationFromQuaternion(t),this.setFromRotationMatrix(im,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sm.setFromEuler(this),this.setFromQuaternion(sm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kx=0,rm=new D,Wr=new jn,Ji=new Ee,Vl=new D,Zo=new D,Hx=new D,Gx=new jn,om=new D(1,0,0),am=new D(0,1,0),lm=new D(0,0,1),cm={type:"added"},Vx={type:"removed"},Xr={type:"childadded",child:null},Ju={type:"childremoved",child:null},Ke=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new pi,n=new jn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new le}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(om,t)}rotateY(t){return this.rotateOnAxis(am,t)}rotateZ(t){return this.rotateOnAxis(lm,t)}translateOnAxis(t,e){return rm.copy(t).applyQuaternion(this.quaternion),this.position.add(rm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(om,t)}translateY(t){return this.translateOnAxis(am,t)}translateZ(t){return this.translateOnAxis(lm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vl.copy(t):Vl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Zo,Vl,this.up):Ji.lookAt(Vl,Zo,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cm),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vx),Ju.child=t,this.dispatchEvent(Ju),Ju.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cm),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,t,Hx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,Gx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ke.DEFAULT_UP=new D(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jt=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wx={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Wl={h:0,s:0,l:0};function Ku(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Xd(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ku(o,r,t+1/3),this.g=Ku(o,r,t),this.b=Ku(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=_0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=oo(t.r),this.g=oo(t.g),this.b=oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return xe.workingToColorSpace(Tn.copy(this),t),Math.round(ye(Tn.r*255,0,255))*65536+Math.round(ye(Tn.g*255,0,255))*256+Math.round(ye(Tn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=nn){xe.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(Wl);let n=aa(ws.h,Wl.h,e),s=aa(ws.s,Wl.s,e),r=aa(ws.l,Wl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Bt;Bt.NAMES=_0;var cr=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new D,Ki=new D,Qu=new D,Qi=new D,qr=new D,Yr=new D,hm=new D,ju=new D,td=new D,ed=new D,nd=new Fe,id=new Fe,sd=new Fe,es=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ti.subVectors(s,e),Ki.subVectors(n,e),Qu.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(Ki),l=Ti.dot(Qu),c=Ki.dot(Ki),h=Ki.dot(Qu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return nd.setScalar(0),id.setScalar(0),sd.setScalar(0),nd.fromBufferAttribute(t,e),id.fromBufferAttribute(t,n),sd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nd,r.x),o.addScaledVector(id,r.y),o.addScaledVector(sd,r.z),o}static isFrontFacing(t,e,n,s){return Ti.subVectors(n,e),Ki.subVectors(t,e),Ti.cross(Ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Ti.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,n),Yr.subVectors(r,n),ju.subVectors(t,n);let l=qr.dot(ju),c=Yr.dot(ju);if(l<=0&&c<=0)return e.copy(n);td.subVectors(t,s);let h=qr.dot(td),u=Yr.dot(td);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(qr,o);ed.subVectors(t,r);let f=qr.dot(ed),m=Yr.dot(ed);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Yr,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return hm.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(hm,a);let g=1/(p+_+d);return o=_*g,a=d*g,e.copy(n).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xl.copy(n.boundingBox)),Xl.applyMatrix4(t.matrixWorld),this.union(Xl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jo),ql.subVectors(this.max,Jo),$r.subVectors(t.a,Jo),Zr.subVectors(t.b,Jo),Jr.subVectors(t.c,Jo),As.subVectors(Zr,$r),Rs.subVectors(Jr,Zr),rr.subVectors($r,Jr);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-rr.z,rr.y,As.z,0,-As.x,Rs.z,0,-Rs.x,rr.z,0,-rr.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-rr.y,rr.x,0];return!rd(e,$r,Zr,Jr,ql)||(e=[1,0,0,0,1,0,0,0,1],!rd(e,$r,Zr,Jr,ql))?!1:(Yl.crossVectors(As,Rs),e=[Yl.x,Yl.y,Yl.z],rd(e,$r,Zr,Jr,ql))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new D,new D,new D,new D,new D,new D,new D,new D],Ei=new D,Xl=new Oi,$r=new D,Zr=new D,Jr=new D,As=new D,Rs=new D,rr=new D,Jo=new D,ql=new D,Yl=new D,or=new D;function rd(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){or.fromArray(i,r);let a=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),l=t.dot(or),c=e.dot(or),h=n.dot(or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tn=new D,$l=new lt,Xx=0,fi=class extends Ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vd,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?Oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$l.fromBufferAttribute(this,e),$l.applyMatrix3(t),this.setXY(e,$l.x,$l.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.array)}};var ga=class extends fi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _a=class extends fi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends fi{constructor(t,e,n){super(new Float32Array(t),e,n)}},qx=new Oi,Ko=new D,od=new D,Ps=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ko.subVectors(t,this.center);let e=Ko.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ko,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(od.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ko.copy(t.center).add(od)),this.expandByPoint(Ko.copy(t.center).sub(od))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yx=0,ui=new Ee,ad=new Ke,Kr=new D,Qn=new Oi,Qo=new Oi,hn=new D,He=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xx(t)?_a:ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,n){return ui.makeTranslation(t,e,n),this.applyMatrix4(ui),this}scale(t,e,n){return ui.makeScale(t,e,n),this.applyMatrix4(ui),this}lookAt(t){return ad.lookAt(t),ad.updateMatrix(),this.applyMatrix4(ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qo.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Qn.min,Qo.min),Qn.expandByPoint(hn),hn.addVectors(Qn.max,Qo.max),Qn.expandByPoint(hn)):(Qn.expandByPoint(Qo.min),Qn.expandByPoint(Qo.max))}Qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hn.fromBufferAttribute(a,c),l&&(Kr.fromBufferAttribute(t,c),hn.add(Kr)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;let h=new D,u=new D,d=new D,f=new lt,m=new lt,_=new lt,p=new D,g=new D;function y(R,A,L){c[R]=c[A]=c[L]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),u.sub(h),d.sub(h),m.sub(f),_.sub(f);let P=1/(m.x*_.y-_.x*m.y);isFinite(P)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(P),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(P),a[R].add(p),a[A].add(p),a[L].add(p),l[R].add(g),l[A].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,A=M.length;R<A;++R){let L=M[R],P=L.start,N=L.count;for(let C=P,U=P+N;C<U;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new D,b=new D,T=new D,x=new D;function S(R){T.fromBufferAttribute(s,R),x.copy(T);let A=a[R];v.copy(A),v.sub(T.multiplyScalar(T.dot(A))).normalize(),b.crossVectors(x,A);let P=b.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,A=n.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new fi(d,h,u)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vd,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=um(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=um(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function um(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Nn=new D,xa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Oh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.data.array)}},ld=new D,$x=new D,Zx=new le,Hn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ld.subVectors(n,e).cross($x.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ld),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zx.getNormalMatrix(t),s=this.coplanarPoint(ld).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jx=0,Ui=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=To,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Ld,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=a0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mc,this.stencilZFail=mc,this.stencilZPass=mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fi=class extends Ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qr,jo=new D,jr=new D,to=new D,eo=new lt,ta=new lt,x0=new Ee,Zl=new D,ea=new D,Jl=new D,dm=new lt,cd=new lt,fm=new lt,ss=class extends Ke{constructor(t=new Fi){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rc(e,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new xa(n,3,0,!1)),Qr.setAttribute("uv",new xa(n,2,3,!1))}this.geometry=Qr,this.material=t,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jr.setFromMatrixScale(this.matrixWorld),x0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),to.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jr.multiplyScalar(-to.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Kl(Zl.set(-.5,-.5,0),to,o,jr,s,r),Kl(ea.set(.5,-.5,0),to,o,jr,s,r),Kl(Jl.set(.5,.5,0),to,o,jr,s,r),dm.set(0,0),cd.set(1,0),fm.set(1,1);let a=t.ray.intersectTriangle(Zl,ea,Jl,!1,jo);if(a===null&&(Kl(ea.set(-.5,.5,0),to,o,jr,s,r),cd.set(0,1),a=t.ray.intersectTriangle(Zl,Jl,ea,!1,jo),a===null))return;let l=t.ray.origin.distanceTo(jo);l<t.near||l>t.far||e.push({distance:l,point:jo.clone(),uv:es.getInterpolation(jo,Zl,ea,Jl,dm,cd,fm,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Kl(i,t,e,n,s,r){eo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ta.x=r*eo.x-s*eo.y,ta.y=s*eo.x+r*eo.y):ta.copy(eo),i.copy(t),i.x+=ta.x,i.y+=ta.y,i.applyMatrix4(x0)}var ts=new D,hd=new D,Ql=new D,jl=new D,ya=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hd.copy(t).add(e).multiplyScalar(.5),Ql.copy(e).sub(t).normalize(),jl.copy(this.origin).sub(hd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ql),a=jl.dot(this.direction),l=-jl.dot(Ql),c=jl.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hd).addScaledVector(Ql,d),f}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,m=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,v=Math.abs(l),b=Math.abs(c),T=Math.abs(h),x,S,R,A,L,P,N,C,U,k,z,ot;if(v>=b&&v>=T?(R=l,P=u,U=m,ot=g,l>=0?(x=c,S=h,A=d,L=f,N=_,C=p,k=y,z=M):(x=h,S=c,A=f,L=d,N=p,C=_,k=M,z=y)):b>=T?(R=c,P=d,U=_,ot=y,c>=0?(x=h,S=l,A=f,L=u,N=p,C=m,k=M,z=g):(x=l,S=h,A=u,L=f,N=m,C=p,k=g,z=M)):(R=h,P=f,U=p,ot=M,h>=0?(x=l,S=c,A=u,L=d,N=m,C=_,k=g,z=y):(x=c,S=l,A=d,L=u,N=_,C=m,k=y,z=g)),R===0)return null;let X=x/R,Q=S/R,et=1/R,Pt=A-X*P,Wt=L-Q*P,Z=N-X*U,ft=C-Q*U,st=k-X*ot,_t=z-Q*ot,J=st*ft-_t*Z,mt=Pt*_t-Wt*st,ce=Z*Wt-ft*Pt;if(s){if(J<0||mt<0||ce<0)return null}else if((J<0||mt<0||ce<0)&&(J>0||mt>0||ce>0))return null;let Ct=J+mt+ce;if(Ct===0)return null;let Kt=et*(J*P+mt*U+ce*ot);return(Ct>0?Kt<0:Kt>0)?null:this.at(Kt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pm=new Ee,ar=new ya,tc=new Ps,mm=new D,ec=new D,nc=new D,ic=new D,ud=new D,sc=new D,gm=new D,rc=new D,W=class extends Ke{constructor(t=new He,e=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){sc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ud.fromBufferAttribute(u,t),o?sc.addScaledVector(ud,h):sc.addScaledVector(ud.sub(e),h))}e.add(sc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),ar.copy(t.ray).recast(t.near),!(tc.containsPoint(ar.origin)===!1&&(ar.intersectSphere(tc,mm)===null||ar.origin.distanceToSquared(mm)>(t.far-t.near)**2))&&(pm.copy(r).invert(),ar.copy(t.ray).applyMatrix4(pm),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ar)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,b=M;v<b;v+=3){let T=a.getX(v),x=a.getX(v+1),S=a.getX(v+2);s=oc(this,g,t,n,c,h,u,T,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let y=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);s=oc(this,o,t,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,b=M;v<b;v+=3){let T=v,x=v+1,S=v+2;s=oc(this,g,t,n,c,h,u,T,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let y=p,M=p+1,v=p+2;s=oc(this,o,t,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Kx(i,t,e,n,s,r,o,a){let l;if(t.side===gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Os,a),l===null)return null;rc.copy(a),rc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(rc);return c<e.near||c>e.far?null:{distance:c,point:rc.clone(),object:i}}function oc(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ec),i.getVertexPosition(l,nc),i.getVertexPosition(c,ic);let h=Kx(i,t,e,n,ec,nc,ic,gm);if(h){let u=new D;es.getBarycoord(gm,ec,nc,ic,u),s&&(h.uv=es.getInterpolatedAttribute(s,a,l,c,u,new lt)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,l,c,u,new lt)),o&&(h.normal=es.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};es.getNormal(ec,nc,ic,d.normal),h.face=d,h.barycoord=u}return h}var va=class extends Un{constructor(t=null,e=1,n=1,s,r,o,a,l,c=un,h=un,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ma=class extends fi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},no=new Ee,_m=new Ee,ac=[],xm=new Oi,Qx=new Ee,na=new W,ia=new Ps,Bi=class extends W{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ma(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),xm.copy(t.boundingBox).applyMatrix4(no),this.boundingBox.union(xm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),ia.copy(t.boundingSphere).applyMatrix4(no),this.boundingSphere.union(ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),t.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,no),_m.multiplyMatrices(n,no),na.matrixWorld=_m,na.raycast(t,ac);for(let o=0,a=ac.length;o<a;o++){let l=ac[o];l.instanceId=r,l.object=this,e.push(l)}ac.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new va(new Float32Array(s*this.count),s,this.count,eh,_i));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lr=new Ps,jx=new lt(.5,.5),lc=new D,Is=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],p=r[10],g=r[11],y=r[12],M=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,f-h,g-m,b-y).normalize(),s[1].setComponents(c+o,f+h,g+m,b+y).normalize(),s[2].setComponents(c+a,f+u,g+_,b+M).normalize(),s[3].setComponents(c-a,f-u,g-_,b-M).normalize(),n)s[4].setComponents(l,d,p,v).normalize(),s[5].setComponents(c-l,f-d,g-p,b-v).normalize();else if(s[4].setComponents(c-l,f-d,g-p,b-v).normalize(),e===di)s[5].setComponents(c+l,f+d,g+p,b+v).normalize();else if(e===co)s[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(t){lr.center.set(0,0,0);let e=jx.distanceTo(t.center);return lr.radius=.7071067811865476+e,lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lc.x=s.normal.x>0?t.max.x:t.min.x,lc.y=s.normal.y>0?t.max.y:t.min.y,lc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ym=new Ee,Cc=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ym.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Is),n[s].setFromProjectionMatrix(ym,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Sa=class extends Un{constructor(t=[],e=yr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rs=class extends Un{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class extends Un{constructor(t,e,n=Ri,s,r,o,a=un,l=un,c,h=is,u=1){if(h!==is&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ba=class extends os{constructor(t,e=Ri,n=yr,s,r,o=un,a=un,l,c=is){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ta=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oe=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function m(_,p,g,y,M,v,b,T,x,S,R){let A=v/x,L=b/S,P=v/2,N=b/2,C=T/2,U=x+1,k=S+1,z=0,ot=0,X=new D;for(let Q=0;Q<k;Q++){let et=Q*L-N;for(let Pt=0;Pt<U;Pt++){let Wt=Pt*A-P;X[_]=Wt*y,X[p]=et*M,X[g]=C,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[g]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(Pt/x),u.push(1-Q/S),z+=1}}for(let Q=0;Q<S;Q++)for(let et=0;et<x;et++){let Pt=d+et+U*Q,Wt=d+et+U*(Q+1),Z=d+(et+1)+U*(Q+1),ft=d+(et+1)+U*Q;l.push(Pt,Wt,ft),l.push(Wt,Z,ft),ot+=6}a.addGroup(f,ot,R),f+=ot,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wi=class i extends He{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,m=n*2+r,_=s+1,p=new D,g=new D;for(let y=0;y<=m;y++){let M=0,v=0,b=0,T=0;if(y<=n){let R=y/n,A=R*Math.PI/2;v=-h-t*Math.cos(A),b=t*Math.sin(A),T=-t*Math.cos(A),M=R*u}else if(y<=n+r){let R=(y-n)/r;v=-h+R*e,b=t,T=0,M=u+R*d}else{let R=(y-n-r)/n,A=R*Math.PI/2;v=h+t*Math.sin(A),b=t*Math.cos(A),T=t*Math.sin(A),M=u+d+R*u}let x=Math.max(0,Math.min(1,M/f)),S=0;y===0?S=.5/s:y===m&&(S=-.5/s);for(let R=0;R<=s;R++){let A=R/s,L=A*Math.PI*2,P=Math.sin(L),N=Math.cos(L);g.x=-b*N,g.y=v,g.z=b*P,a.push(g.x,g.y,g.z),p.set(-b*N,T,b*P),p.normalize(),l.push(p.x,p.y,p.z),c.push(A+S,x)}if(y>0){let R=(y-1)*_;for(let A=0;A<s;A++){let L=R+A,P=R+A+1,N=y*_+A,C=y*_+A+1;o.push(L,P,N),o.push(P,C,N)}}}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ea=class i extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ue=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],p=n/2,g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function y(){let v=new D,b=new D,T=0,x=(e-t)/n;for(let S=0;S<=r;S++){let R=[],A=S/r,L=A*(e-t)+t;for(let P=0;P<=s;P++){let N=P/s,C=N*l+a,U=Math.sin(C),k=Math.cos(C);b.x=L*U,b.y=-A*n+p,b.z=L*k,u.push(b.x,b.y,b.z),v.set(U,x,k).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-A),R.push(m++)}_.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let A=_[R][S],L=_[R+1][S],P=_[R+1][S+1],N=_[R][S+1];(t>0||R!==0)&&(h.push(A,L,N),T+=3),(e>0||R!==r-1)&&(h.push(L,P,N),T+=3)}c.addGroup(g,T,0),g+=T}function M(v){let b=m,T=new lt,x=new D,S=0,R=v===!0?t:e,A=v===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,p*A,0),d.push(0,A,0),f.push(.5,.5),m++;let L=m;for(let P=0;P<=s;P++){let C=P/s*l+a,U=Math.cos(C),k=Math.sin(C);x.x=R*k,x.y=p*A,x.z=R*U,u.push(x.x,x.y,x.z),d.push(0,A,0),T.x=U*.5+.5,T.y=k*.5*A+.5,f.push(T.x,T.y),m++}for(let P=0;P<s;P++){let N=b+P,C=L+P;v===!0?h.push(C,C+1,N):h.push(C+1,C,N),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vn=class i extends ue{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},go=class i extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new D,v=new D,b=new D;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],v),f(e[T+2],b),l(M,v,b,y)}function l(y,M,v,b){let T=b+1,x=[];for(let S=0;S<=T;S++){x[S]=[];let R=y.clone().lerp(v,S/T),A=M.clone().lerp(v,S/T),L=T-S;for(let P=0;P<=L;P++)P===0&&S===T?x[S][P]=R:x[S][P]=R.clone().lerp(A,P/L)}for(let S=0;S<T;S++)for(let R=0;R<2*(T-S)-1;R++){let A=Math.floor(R/2);R%2===0?(d(x[S][A+1]),d(x[S+1][A]),d(x[S][A])):(d(x[S][A+1]),d(x[S+1][A+1]),d(x[S+1][A]))}}function c(y){let M=new D;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new D;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=p(y)/2/Math.PI+.5,b=g(y)/Math.PI+.5;o.push(v,1-b)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],v=o[y+2],b=o[y+4],T=Math.max(M,v,b),x=Math.min(M,v,b);T>.9&&x<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){let y=new D,M=new D,v=new D,b=new D,T=new lt,x=new lt,S=new lt;for(let R=0,A=0;R<r.length;R+=9,A+=6){y.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),T.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),b.copy(y).add(M).add(v).divideScalar(3);let L=p(b);_(T,A+0,y,L),_(x,A+2,M,L),_(S,A+4,v,L)}}function _(y,M,v,b){b<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=b/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},hr=class i extends go{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new lt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new Ee;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},_o=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pc=class extends _o{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var vm=new D,Mm=new D,dd=new Zd,fd=new Zd,pd=new Zd,xo=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Mm.subVectors(s[0],s[1]).add(s[0]),c=Mm);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),dd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,p),fd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,p),pd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(dd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),pd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(dd.calc(l),fd.calc(l),pd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sm(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ty(i,t){let e=1-i;return e*e*t}function ey(i,t){return 2*(1-i)*i*t}function ny(i,t){return i*i*t}function la(i,t,e,n){return ty(i,t)+ey(i,e)+ny(i,n)}function iy(i,t){let e=1-i;return e*e*e*t}function sy(i,t){let e=1-i;return 3*e*e*i*t}function ry(i,t){return 3*(1-i)*i*i*t}function oy(i,t){return i*i*i*t}function ca(i,t,e,n,s){return iy(i,t)+sy(i,e)+ry(i,n)+oy(i,s)}var wa=class extends ti{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(t,s.x,r.x,o.x,a.x),ca(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ic=class extends ti{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(t,s.x,r.x,o.x,a.x),ca(t,s.y,r.y,o.y,a.y),ca(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends ti{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends ti{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends ti{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(la(t,s.x,r.x,o.x),la(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends ti{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(la(t,s.x,r.x,o.x),la(t,s.y,r.y,o.y),la(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Sm(a,l.x,c.x,h.x,u.x),Sm(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},Dc=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:xo,CubicBezierCurve:wa,CubicBezierCurve3:Ic,EllipseCurve:_o,LineCurve:Aa,LineCurve3:Lc,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Ca,SplineCurve:Pa}),Nc=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Dc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ia=class extends Nc{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Aa(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ra(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new wa(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new _o(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ai=class extends Ia{constructor(t){super(t),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ia().fromJSON(s))}return this}};function ay(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=y0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=dy(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return La(r,o,e,a,l,c,0),o}function y0(i,t,e,n,s){let r;if(s===by(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=bm(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=bm(o/n|0,i[o],i[o+1],r);return r&&yo(r,r.next)&&(Na(r),r=r.next),r}function ur(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(yo(e,e.next)||ke(e.prev,e,e.next)===0)){if(Na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function La(i,t,e,n,s,r,o){if(!i)return;!o&&r&&_y(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?cy(i,n,s,r):ly(i)){t.push(l.i,i.i,c.i),Na(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=hy(ur(i),t),La(i,t,e,n,s,r,2)):o===2&&uy(i,t,e,n,s,r):La(ur(i),t,e,n,s,r,1);break}}}function ly(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&sa(s,a,r,l,o,c,m.x,m.y)&&ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cy(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),_=Math.max(a,l,c),p=Math.max(h,u,d),g=vd(f,m,t,e,n),y=vd(_,p,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&sa(a,h,l,u,c,d,M.x,M.y)&&ke(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&sa(a,h,l,u,c,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&sa(a,h,l,u,c,d,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&sa(a,h,l,u,c,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function hy(i,t){let e=i;do{let n=e.prev,s=e.next.next;!yo(n,s)&&M0(n,e,e.next,s)&&Da(n,s)&&Da(s,n)&&(t.push(n.i,e.i,s.i),Na(e),Na(e.next),e=i=s),e=e.next}while(e!==i);return ur(e)}function uy(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vy(o,a)){let l=S0(o,a);o=ur(o,o.next),l=ur(l,l.next),La(o,t,e,n,s,r,0),La(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function dy(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=y0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(yy(c))}s.sort(fy);for(let r=0;r<s.length;r++)e=py(s[r],e);return e}function fy(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function py(i,t){let e=my(i,t);if(!e)return t;let n=S0(e,i);return ur(n,n.next),ur(e,e.next)}function my(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(yo(i,e))return e;do{if(yo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&v0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Da(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&gy(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function gy(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function _y(i,t,e,n){let s=i;do s.z===0&&(s.z=vd(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xy(s)}function xy(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function vd(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function yy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function v0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function sa(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&v0(i,t,e,n,s,r,o,a)}function vy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!My(i,t)&&(Da(i,t)&&Da(t,i)&&Sy(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||yo(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function yo(i,t){return i.x===t.x&&i.y===t.y}function M0(i,t,e,n){let s=hc(ke(i,t,e)),r=hc(ke(i,t,n)),o=hc(ke(e,n,i)),a=hc(ke(e,n,t));return!!(s!==r&&o!==a||s===0&&cc(i,e,t)||r===0&&cc(i,n,t)||o===0&&cc(e,i,n)||a===0&&cc(e,t,n))}function cc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function hc(i){return i>0?1:i<0?-1:0}function My(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&M0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Da(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function Sy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function S0(i,t){let e=Md(i.i,i.x,i.y),n=Md(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bm(i,t,e,n){let s=Md(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Md(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function by(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Sd=class{static triangulate(t,e,n=2){return ay(t,e,n)}},Di=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Tm(t),Em(n,t);let o=t.length;e.forEach(Tm);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Em(n,e[l]);let a=Sd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Tm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Em(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ei=class i extends He{constructor(t=new Ai([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Ty,M,v=!1,b,T,x,S;if(g){M=g.getSpacedPoints(h),v=!0,d=!1;let it=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,it),T=new D,x=new D,S=new D}d||(p=0,f=0,m=0,_=0);let R=a.extractPoints(c),A=R.shape,L=R.holes;if(!Di.isClockWise(A)){A=A.reverse();for(let it=0,xt=L.length;it<xt;it++){let ht=L[it];Di.isClockWise(ht)&&(L[it]=ht.reverse())}}function N(it){let ht=10000000000000001e-36,Nt=it[0];for(let yt=1;yt<=it.length;yt++){let ae=yt%it.length,Gt=it[ae],fe=Gt.x-Nt.x,me=Gt.y-Nt.y,ve=fe*fe+me*me,B=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Nt.x),Math.abs(Nt.y)),Et=ht*B*B;if(ve<=Et){it.splice(ae,1),yt--;continue}Nt=Gt}}N(A),L.forEach(N);let C=L.length,U=A;for(let it=0;it<C;it++){let xt=L[it];A=A.concat(xt)}function k(it,xt,ht){return xt||ie("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(xt,ht)}let z=A.length;function ot(it,xt,ht){let Nt,yt,ae,Gt=it.x-xt.x,fe=it.y-xt.y,me=ht.x-it.x,ve=ht.y-it.y,B=Gt*Gt+fe*fe,Et=Gt*ve-fe*me;if(Math.abs(Et)>Number.EPSILON){let Rt=Math.sqrt(B),Vt=Math.sqrt(me*me+ve*ve),ct=xt.x-fe/Rt,Re=xt.y+Gt/Rt,Xt=ht.x-ve/Vt,Qt=ht.y+me/Vt,I=((Xt-ct)*ve-(Qt-Re)*me)/(Gt*ve-fe*me);Nt=ct+Gt*I-it.x,yt=Re+fe*I-it.y;let E=Nt*Nt+yt*yt;if(E<=2)return new lt(Nt,yt);ae=Math.sqrt(E/2)}else{let Rt=!1;Gt>Number.EPSILON?me>Number.EPSILON&&(Rt=!0):Gt<-Number.EPSILON?me<-Number.EPSILON&&(Rt=!0):Math.sign(fe)===Math.sign(ve)&&(Rt=!0),Rt?(Nt=-fe,yt=Gt,ae=Math.sqrt(B)):(Nt=Gt,yt=fe,ae=Math.sqrt(B/2))}return new lt(Nt/ae,yt/ae)}let X=[];for(let it=0,xt=U.length,ht=xt-1,Nt=it+1;it<xt;it++,ht++,Nt++)ht===xt&&(ht=0),Nt===xt&&(Nt=0),X[it]=ot(U[it],U[ht],U[Nt]);let Q=[],et,Pt=X.concat();for(let it=0,xt=C;it<xt;it++){let ht=L[it];et=[];for(let Nt=0,yt=ht.length,ae=yt-1,Gt=Nt+1;Nt<yt;Nt++,ae++,Gt++)ae===yt&&(ae=0),Gt===yt&&(Gt=0),et[Nt]=ot(ht[Nt],ht[ae],ht[Gt]);Q.push(et),Pt=Pt.concat(et)}let Wt;if(p===0)Wt=Di.triangulateShape(U,L);else{let it=[],xt=[];for(let ht=0;ht<p;ht++){let Nt=ht/p,yt=f*Math.cos(Nt*Math.PI/2),ae=m*Math.sin(Nt*Math.PI/2)+_;for(let Gt=0,fe=U.length;Gt<fe;Gt++){let me=k(U[Gt],X[Gt],ae);mt(me.x,me.y,-yt),Nt===0&&it.push(me)}for(let Gt=0,fe=C;Gt<fe;Gt++){let me=L[Gt];et=Q[Gt];let ve=[];for(let B=0,Et=me.length;B<Et;B++){let Rt=k(me[B],et[B],ae);mt(Rt.x,Rt.y,-yt),Nt===0&&ve.push(Rt)}Nt===0&&xt.push(ve)}}Wt=Di.triangulateShape(it,xt)}let Z=Wt.length,ft=m+_;for(let it=0;it<z;it++){let xt=d?k(A[it],Pt[it],ft):A[it];v?(x.copy(b.normals[0]).multiplyScalar(xt.x),T.copy(b.binormals[0]).multiplyScalar(xt.y),S.copy(M[0]).add(x).add(T),mt(S.x,S.y,S.z)):mt(xt.x,xt.y,0)}for(let it=1;it<=h;it++)for(let xt=0;xt<z;xt++){let ht=d?k(A[xt],Pt[xt],ft):A[xt];v?(x.copy(b.normals[it]).multiplyScalar(ht.x),T.copy(b.binormals[it]).multiplyScalar(ht.y),S.copy(M[it]).add(x).add(T),mt(S.x,S.y,S.z)):mt(ht.x,ht.y,u/h*it)}for(let it=p-1;it>=0;it--){let xt=it/p,ht=f*Math.cos(xt*Math.PI/2),Nt=m*Math.sin(xt*Math.PI/2)+_;for(let yt=0,ae=U.length;yt<ae;yt++){let Gt=k(U[yt],X[yt],Nt);mt(Gt.x,Gt.y,u+ht)}for(let yt=0,ae=L.length;yt<ae;yt++){let Gt=L[yt];et=Q[yt];for(let fe=0,me=Gt.length;fe<me;fe++){let ve=k(Gt[fe],et[fe],Nt);v?mt(ve.x,ve.y+M[h-1].y,M[h-1].x+ht):mt(ve.x,ve.y,u+ht)}}}st(),_t();function st(){let it=s.length/3;if(d){let xt=0,ht=z*xt;for(let Nt=0;Nt<Z;Nt++){let yt=Wt[Nt];ce(yt[2]+ht,yt[1]+ht,yt[0]+ht)}xt=h+p*2,ht=z*xt;for(let Nt=0;Nt<Z;Nt++){let yt=Wt[Nt];ce(yt[0]+ht,yt[1]+ht,yt[2]+ht)}}else{for(let xt=0;xt<Z;xt++){let ht=Wt[xt];ce(ht[2],ht[1],ht[0])}for(let xt=0;xt<Z;xt++){let ht=Wt[xt];ce(ht[0]+z*h,ht[1]+z*h,ht[2]+z*h)}}n.addGroup(it,s.length/3-it,0)}function _t(){let it=s.length/3,xt=0;J(U,xt),xt+=U.length;for(let ht=0,Nt=L.length;ht<Nt;ht++){let yt=L[ht];J(yt,xt),xt+=yt.length}n.addGroup(it,s.length/3-it,1)}function J(it,xt){let ht=it.length;for(;--ht>=0;){let Nt=ht,yt=ht-1;yt<0&&(yt=it.length-1);for(let ae=0,Gt=h+p*2;ae<Gt;ae++){let fe=z*ae,me=z*(ae+1),ve=xt+Nt+fe,B=xt+yt+fe,Et=xt+yt+me,Rt=xt+Nt+me;Ct(ve,B,Et,Rt)}}}function mt(it,xt,ht){l.push(it),l.push(xt),l.push(ht)}function ce(it,xt,ht){Kt(it),Kt(xt),Kt(ht);let Nt=s.length/3,yt=y.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);$t(yt[0]),$t(yt[1]),$t(yt[2])}function Ct(it,xt,ht,Nt){Kt(it),Kt(xt),Kt(Nt),Kt(xt),Kt(ht),Kt(Nt);let yt=s.length/3,ae=y.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);$t(ae[0]),$t(ae[1]),$t(ae[3]),$t(ae[1]),$t(ae[2]),$t(ae[3])}function Kt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function $t(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ey(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Dc[s.type]().fromJSON(s)),new i(n,t.options)}},Ty={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new lt(r,o),new lt(a,l),new lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-u),new lt(d,1-m),new lt(_,1-g)]:[new lt(a,1-l),new lt(h,1-u),new lt(f,1-m),new lt(p,1-g)]}};function Ey(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var as=class i extends go{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var dr=class i extends go{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fr=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let y=g*d-o;for(let M=0;M<c;M++){let v=M*u-r;m.push(v,-y,0),_.push(0,0,1),p.push(M/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,v=y+c*(g+1),b=y+1+c*(g+1),T=y+1+c*g;f.push(M,v,T),f.push(v,b,T)}this.setIndex(f),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ls=class i extends He{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new D,m=new lt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let g=r+p/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let g=0;g<n;g++){let y=g+p,M=y,v=y+n+1,b=y+n+2,T=y+1;a.push(M,v,T),a.push(v,b,T)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Oa=class i extends He{constructor(t=new Ai([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,m=d.holes;Di.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];Di.isClockWise(y)===!0&&(m[p]=y.reverse())}let _=Di.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];f=f.concat(y)}for(let p=0,g=f.length;p<g;p++){let y=f[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,g=_.length;p<g;p++){let y=_[p],M=y[0]+u,v=y[1]+u,b=y[2]+u;n.push(M,v,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return wy(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function wy(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var mi=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,f=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let y=[],M=g/n,v=o+M*a,b=t*Math.cos(v),T=Math.sqrt(t*t-b*b),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let R=S/e,A=s+R*r;u.x=-T*Math.cos(A),u.y=b,u.z=T*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(R+x,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=h[g][y+1],v=h[g][y],b=h[g+1][y],T=h[g+1][y+1];(g!==0||o>0)&&f.push(M,v,T),(g!==n-1||l<Math.PI)&&f.push(v,b,T)}this.setIndex(f),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ni=class i extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new D,f=new D,m=new D;for(let _=0;_<=n;_++){let p=o+_/n*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,M=(s+1)*(_-1)+p,v=(s+1)*_+p;l.push(g,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ua=class i extends He{constructor(t=new Ca(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new lt,h=new D,u=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function _(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),y(),g()}function p(M){h=t.getPointAt(M/e,h);let v=o.normals[M],b=o.binormals[M];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*v.x+S*b.x,l.y=R*v.y+S*b.y,l.z=R*v.z+S*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let b=(s+1)*(M-1)+(v-1),T=(s+1)*M+(v-1),x=(s+1)*M+v,S=(s+1)*(M-1)+v;m.push(b,T,S),m.push(T,x,S)}}function y(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Dc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wm(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=Sr(i[e]);for(let s in n)t[s]=n[s]}return t}function wm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ay(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var ps={clone:Sr,merge:wn},Ry=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ry,this.fragmentShader=Cy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=Ay(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vo=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gi=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fa=class extends Ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=$c,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Oc=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uc=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function io(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_d,endingEnd:_d}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xd:r=t,a=2*e-n;break;case yd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xd:o=t,l=2*n-e;break;case yd:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,p=_*m,g=-d*p+2*d*_-d*m,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*m+1,M=(-1-f)*p+(1.5+f)*_+.5*m,v=f*p-f*_;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+y*o[c+b]+M*o[l+b]+v*o[u+b];return r}},Bc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},zc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kc=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),_=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*m;return r}let d=a*2,f=t-1;for(let m=0;m!==a;++m){let _=o[c+m],p=o[l+m],g=f*d+m*2,y=u[g],M=u[g+1],v=t*d+m*2,b=h[v],T=h[v+1],x=Iy(n,e,y,b,s);r[m]=b0(x,_,M,T,p)}return r}};function b0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Py(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Iy(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=b0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Py(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=io(e,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:io(t.times,Array),values:io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),uc(t.settings)&&(n.settings={inTangents:io(t.settings.inTangents,Array),outTangents:io(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new kc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case Tc:e=this.InterpolantFactoryMethodLinear;break;case pc:e=this.InterpolantFactoryMethodSmooth;break;case gd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return pc;case this.InterpolantFactoryMethodBezier:return gd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;uc(this.settings)&&(Am(this.settings.inTangents,t),Am(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;uc(this.settings)&&(Rm(this.settings.inTangents,t),Rm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ie("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&yx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Am(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Rm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Tc;var Ds=class extends ii{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=ha;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Hc.prototype.ValueTypeName="color";var Gc=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Gc.prototype.ValueTypeName="number";var Vc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)jn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ba=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends ii{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=ha;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Wc.prototype.ValueTypeName="vector";var Xc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},T0=new Xc,qc=class{constructor(t){this.manager=t!==void 0?t:T0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},za=class extends Mo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},md=new Ee,Cm=new D,Pm=new D,ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cm),Pm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){md.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(md,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===co||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(md)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dc=new D,fc=new jn,Ii=new D,Ha=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dc,fc,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,fc,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(dc,fc,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,fc,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new D,Im=new lt,Lm=new lt,En=class extends Ha{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,Im,Lm),e.subVectors(Lm,Im)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bd=class extends ka{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},Ga=class extends Mo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},pr=class extends Ha{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Td=class extends ka{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends Mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Td}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var so=-90,ro=1,So=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(so,ro,t,e);s.layers=this.layers,this.add(s);let r=new En(so,ro,t,e);r.layers=this.layers,this.add(r);let o=new En(so,ro,t,e);o.layers=this.layers,this.add(o);let a=new En(so,ro,t,e);a.layers=this.layers,this.add(a);let l=new En(so,ro,t,e);l.layers=this.layers,this.add(l);let c=new En(so,ro,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Yc=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},mr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ly.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ly(){this._document.hidden===!1&&this.reset()}var Kd="\\[\\]\\.:\\/",Dy=new RegExp("["+Kd+"]","g"),Qd="[^"+Kd+"]",Ny="[^"+Kd.replace("\\.","")+"]",Oy=/((?:WC+[\/:])*)/.source.replace("WC",Qd),Uy=/(WCOD+)?/.source.replace("WCOD",Ny),Fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qd),By=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qd),zy=new RegExp("^"+Oy+Uy+Fy+By+"$"),ky=["material","materials","bones","map"],Ed=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dy,"")}static parseTrackName(t){let e=zy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ky.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Ed;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fw=new Float32Array(1);var Dm=new Ee,Wa=class{constructor(t,e,n=0,s=1/0){this.ray=new ya(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dm),this}intersectObject(t,e=!0,n=[]){return wd(t,this,n,e),n.sort(Nm),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)wd(t[s],this,n,e);return n.sort(Nm),n}};function Nm(i,t){return i.distance-t.distance}function wd(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)wd(r[o],t,e,!0)}}var Ad=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function jd(i,t,e,n){let s=Hy(n);switch(e){case Bd:return i*t;case eh:return i*t/s.components*s.byteLength;case nh:return i*t/s.components*s.byteLength;case Fs:return i*t*2/s.components*s.byteLength;case ih:return i*t*2/s.components*s.byteLength;case zd:return i*t*3/s.components*s.byteLength;case Ci:return i*t*4/s.components*s.byteLength;case sh:return i*t*4/s.components*s.byteLength;case Qa:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:case lh:return Math.max(i,16)*Math.max(t,8)/4;case rh:case ah:return Math.max(i,8)*Math.max(t,8)/2;case ch:case hh:case dh:case fh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uh:case nl:case ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _h:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Th:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ch:case Ph:case Ih:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lh:case Dh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case il:case Nh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hy(i){switch(i){case Wn:case Nd:return{byteLength:1,components:1};case wo:case Od:case _n:return{byteLength:2,components:1};case jc:case th:return{byteLength:2,components:4};case Ri:case Qc:case _i:return{byteLength:4,components:1};case Ud:case Fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function q0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vy(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Wy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xy=`#ifdef USE_ALPHAHASH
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
#endif`,qy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$y=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jy=`#ifdef USE_AOMAP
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
#endif`,Ky=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qy=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,jy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ev=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iv=`#ifdef USE_IRIDESCENCE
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
#endif`,sv=`#ifdef USE_BUMPMAP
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
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,fv=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,pv=`vec3 transformedNormal = objectNormal;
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
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yv="gl_FragColor = linearToOutputTexel( gl_FragColor );",vv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pv=`#ifdef USE_GRADIENTMAP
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
}`,Iv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nv=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Ov=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Hv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gv=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jv=`#if defined( USE_POINTS_UV )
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
#endif`,t1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`#ifdef USE_MORPHTARGETS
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
#endif`,o1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,l1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d1=`#ifdef USE_NORMALMAP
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
#endif`,f1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,A1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,R1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,C1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P1=`#ifdef USE_SKINNING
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
#endif`,I1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,D1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,G1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W1=`uniform sampler2D t2D;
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`#include <common>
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
}`,J1=`#if DEPTH_PACKING == 3200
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
}`,K1=`#define DISTANCE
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
}`,Q1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`uniform float scale;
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#include <common>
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
}`,sM=`uniform vec3 diffuse;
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
}`,rM=`#define LAMBERT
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
}`,oM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,aM=`#define MATCAP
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
}`,lM=`#define MATCAP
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
}`,cM=`#define NORMAL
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
}`,hM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,uM=`#define PHONG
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
}`,dM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,fM=`#define STANDARD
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
}`,pM=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,mM=`#define TOON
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
}`,gM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,_M=`uniform float size;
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
}`,xM=`uniform vec3 diffuse;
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
}`,yM=`#include <common>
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
}`,vM=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,MM=`uniform float rotation;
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
}`,SM=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Wy,alphahash_pars_fragment:Xy,alphamap_fragment:qy,alphamap_pars_fragment:Yy,alphatest_fragment:$y,alphatest_pars_fragment:Zy,aomap_fragment:Jy,aomap_pars_fragment:Ky,batching_pars_vertex:Qy,batching_vertex:jy,begin_vertex:tv,beginnormal_vertex:ev,bsdfs:nv,iridescence_fragment:iv,bumpmap_pars_fragment:sv,clipping_planes_fragment:rv,clipping_planes_pars_fragment:ov,clipping_planes_pars_vertex:av,clipping_planes_vertex:lv,color_fragment:cv,color_pars_fragment:hv,color_pars_vertex:uv,color_vertex:dv,common:fv,defaultnormal_vertex:pv,displacementmap_pars_vertex:mv,displacementmap_vertex:gv,emissivemap_fragment:_v,emissivemap_pars_fragment:xv,colorspace_fragment:yv,colorspace_pars_fragment:vv,envmap_fragment:Mv,envmap_common_pars_fragment:Sv,envmap_pars_fragment:bv,envmap_pars_vertex:Tv,envmap_physical_pars_fragment:Ov,envmap_vertex:Ev,fog_vertex:wv,fog_pars_vertex:Av,fog_fragment:Rv,fog_pars_fragment:Cv,gradientmap_pars_fragment:Pv,lightmap_pars_fragment:Iv,lights_lambert_fragment:Lv,lights_lambert_pars_fragment:Dv,lights_pars_begin:Nv,lights_toon_fragment:Uv,lights_toon_pars_fragment:Fv,lights_phong_fragment:Bv,lights_phong_pars_fragment:zv,lights_physical_fragment:kv,lights_physical_pars_fragment:Hv,lights_fragment_begin:Gv,lights_fragment_maps:Vv,lights_fragment_end:Wv,lightprobes_pars_fragment:Xv,logdepthbuf_fragment:qv,logdepthbuf_pars_fragment:Yv,logdepthbuf_pars_vertex:$v,logdepthbuf_vertex:Zv,map_fragment:Jv,map_pars_fragment:Kv,map_particle_fragment:Qv,map_particle_pars_fragment:jv,metalnessmap_fragment:t1,metalnessmap_pars_fragment:e1,morphinstance_vertex:n1,morphcolor_vertex:i1,morphnormal_vertex:s1,morphtarget_pars_vertex:r1,morphtarget_vertex:o1,normal_fragment_begin:a1,normal_fragment_maps:l1,normal_pars_fragment:c1,normal_pars_vertex:h1,normal_vertex:u1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:f1,clearcoat_normal_fragment_maps:p1,clearcoat_pars_fragment:m1,iridescence_pars_fragment:g1,opaque_fragment:_1,packing:x1,premultiplied_alpha_fragment:y1,project_vertex:v1,dithering_fragment:M1,dithering_pars_fragment:S1,roughnessmap_fragment:b1,roughnessmap_pars_fragment:T1,shadowmap_pars_fragment:E1,shadowmap_pars_vertex:w1,shadowmap_vertex:A1,shadowmask_pars_fragment:R1,skinbase_vertex:C1,skinning_pars_vertex:P1,skinning_vertex:I1,skinnormal_vertex:L1,specularmap_fragment:D1,specularmap_pars_fragment:N1,tonemapping_fragment:O1,tonemapping_pars_fragment:U1,transmission_fragment:F1,transmission_pars_fragment:B1,uv_pars_fragment:z1,uv_pars_vertex:k1,uv_vertex:H1,worldpos_vertex:G1,background_vert:V1,background_frag:W1,backgroundCube_vert:X1,backgroundCube_frag:q1,cube_vert:Y1,cube_frag:$1,depth_vert:Z1,depth_frag:J1,distance_vert:K1,distance_frag:Q1,equirect_vert:j1,equirect_frag:tM,linedashed_vert:eM,linedashed_frag:nM,meshbasic_vert:iM,meshbasic_frag:sM,meshlambert_vert:rM,meshlambert_frag:oM,meshmatcap_vert:aM,meshmatcap_frag:lM,meshnormal_vert:cM,meshnormal_frag:hM,meshphong_vert:uM,meshphong_frag:dM,meshphysical_vert:fM,meshphysical_frag:pM,meshtoon_vert:mM,meshtoon_frag:gM,points_vert:_M,points_frag:xM,shadow_vert:yM,shadow_frag:vM,sprite_vert:MM,sprite_frag:SM},Dt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Hi={basic:{uniforms:wn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:wn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:wn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:wn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:wn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:wn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:wn([Dt.points,Dt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:wn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:wn([Dt.common,Dt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:wn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:wn([Dt.sprite,Dt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:wn([Dt.common,Dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:wn([Dt.lights,Dt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Hi.physical={uniforms:wn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Uh={r:0,b:0,g:0},bM=new Ee,Y0=new le;Y0.set(-1,0,0,0,1,0,0,0,1);function TM(i,t,e,n,s,r){let o=new Bt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=t.get(M,v)}return M}function m(y){let M=!1,v=f(y);v===null?p(o,a):v&&v.isColor&&(p(v,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,M){let v=f(M);v&&v.isCubeTexture?(c===void 0&&(c=new W(new oe(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Sr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bM.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Y0),c.material.toneMapped=xe.getTransfer(v.colorSpace)!==we,(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new W(new fr(2,2),new dn({name:"BackgroundMaterial",uniforms:Sr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=xe.getTransfer(v.colorSpace)!==we,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(Uh,Jd(i)),e.buffers.color.setClear(Uh.r,Uh.g,Uh.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:_,dispose:g}}function EM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,P,N,C,U){let k=!1,z=u(L,C,N,P);r!==z&&(r=z,c(r.object)),k=f(L,C,N,U),k&&m(L,C,N,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(L,P,N,C),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,P,N,C){let U=C.wireframe===!0,k=n[P.id];k===void 0&&(k={},n[P.id]=k);let z=L.isInstancedMesh===!0?L.id:0,ot=k[z];ot===void 0&&(ot={},k[z]=ot);let X=ot[N.id];X===void 0&&(X={},ot[N.id]=X);let Q=X[U];return Q===void 0&&(Q=d(l()),X[U]=Q),Q}function d(L){let P=[],N=[],C=[];for(let U=0;U<e;U++)P[U]=0,N[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:C,object:L,attributes:{},index:null}}function f(L,P,N,C){let U=r.attributes,k=P.attributes,z=0,ot=N.getAttributes();for(let X in ot)if(ot[X].location>=0){let et=U[X],Pt=k[X];if(Pt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Pt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Pt=L.instanceColor)),et===void 0||et.attribute!==Pt||Pt&&et.data!==Pt.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function m(L,P,N,C){let U={},k=P.attributes,z=0,ot=N.getAttributes();for(let X in ot)if(ot[X].location>=0){let et=k[X];et===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(et=L.instanceColor));let Pt={};Pt.attribute=et,et&&et.data&&(Pt.data=et.data),U[X]=Pt,z++}r.attributes=U,r.attributesNum=z,r.index=C}function _(){let L=r.newAttributes;for(let P=0,N=L.length;P<N;P++)L[P]=0}function p(L){g(L,0)}function g(L,P){let N=r.newAttributes,C=r.enabledAttributes,U=r.attributeDivisors;N[L]=1,C[L]===0&&(i.enableVertexAttribArray(L),C[L]=1),U[L]!==P&&(i.vertexAttribDivisor(L,P),U[L]=P)}function y(){let L=r.newAttributes,P=r.enabledAttributes;for(let N=0,C=P.length;N<C;N++)P[N]!==L[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function M(L,P,N,C,U,k,z){z===!0?i.vertexAttribIPointer(L,P,N,U,k):i.vertexAttribPointer(L,P,N,C,U,k)}function v(L,P,N,C){_();let U=C.attributes,k=N.getAttributes(),z=P.defaultAttributeValues;for(let ot in k){let X=k[ot];if(X.location>=0){let Q=U[ot];if(Q===void 0&&(ot==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),ot==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let et=Q.normalized,Pt=Q.itemSize,Wt=t.get(Q);if(Wt===void 0)continue;let Z=Wt.buffer,ft=Wt.type,st=Wt.bytesPerElement,_t=ft===i.INT||ft===i.UNSIGNED_INT||Q.gpuType===Qc;if(Q.isInterleavedBufferAttribute){let J=Q.data,mt=J.isInterleavedBuffer===!0?J.stride:J.itemSize,ce=Q.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let Ct=0;Ct<X.locationSize;Ct++)g(X.location+Ct,J.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ct=0;Ct<X.locationSize;Ct++)p(X.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ct=0;Ct<X.locationSize;Ct++)M(X.location+Ct,Pt/X.locationSize,ft,et,mt*st,(ce+Pt/X.locationSize*Ct)*st,_t)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<X.locationSize;J++)g(X.location+J,Q.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<X.locationSize;J++)p(X.location+J);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let J=0;J<X.locationSize;J++)M(X.location+J,Pt/X.locationSize,ft,et,Pt*st,Pt/X.locationSize*J*st,_t)}}else if(z!==void 0){let et=z[ot];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(X.location,et);break;case 3:i.vertexAttrib3fv(X.location,et);break;case 4:i.vertexAttrib4fv(X.location,et);break;default:i.vertexAttrib1fv(X.location,et)}}}}y()}function b(){R();for(let L in n){let P=n[L];for(let N in P){let C=P[N];for(let U in C){let k=C[U];for(let z in k)h(k[z].object),delete k[z];delete C[U]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let P=n[L.id];for(let N in P){let C=P[N];for(let U in C){let k=C[U];for(let z in k)h(k[z].object),delete k[z];delete C[U]}}delete n[L.id]}function x(L){for(let P in n){let N=n[P];for(let C in N){let U=N[C];if(U[L.id]===void 0)continue;let k=U[L.id];for(let z in k)h(k[z].object),delete k[z];delete U[L.id]}}}function S(L){for(let P in n){let N=n[P],C=L.isInstancedMesh===!0?L.id:0,U=N[C];if(U!==void 0){for(let k in U){let z=U[k];for(let ot in z)h(z[ot].object),delete z[ot];delete U[k]}delete N[C],Object.keys(N).length===0&&delete n[P]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function wM(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function AM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Ci&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Wn&&x!==_i&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:T}}function RM(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Hn,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,M=y*4,v=g.clippingState||null;l.value=v,v=h(m,d,M,f);for(let b=0;b!==M;++b)v[b]=e[b];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var al=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oe(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:cs});r.uniforms.tEquirect.value=e;let o=new W(s,r),a=e.minFilter;return e.minFilter===hs&&(e.minFilter=On),new So(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},E0=256,CM=3,PM=20,$0=256,Z0=16,IM=3,LM=new D,DM=new Bt,Ro=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new So(1,10,null),this._boxMesh=new W(new oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=LM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(DM));let p=new So(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=R0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=A0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(E0,qd(t))}_fromTexture(t,e){t.mapping===yr||t.mapping===Eo?this._setSize(t.image.length===0?E0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=w0(t,!1,!1),n=Math.log2(t)-CM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=w0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===yr||t.mapping===Eo?(this._cubemapMaterial===null&&(this._cubemapMaterial=R0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=A0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=NM(),this._integrationMaterial=OM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Z0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-IM)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/($0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=UM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function w0(i,t,e){return new al(i,{minFilter:hs,generateMipmaps:t,type:_n,colorSpace:ua,depthBuffer:e})}function ll(i,t,e){return new dn({name:i,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:gn,blending:cs,depthTest:!1,depthWrite:!1})}function NM(){return ll("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function OM(){return ll("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Z0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function UM(){return ll("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${PM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function A0(){return ll("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function R0(){return ll("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function FM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Zc||f===Jc)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new al(m.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Zc||f===Jc,_=f===yr||f===Eo;if(m||_){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ro(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return m&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Ro(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===Zc?d.mapping=yr:f===Jc&&(d.mapping=Eo),d}function l(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function BM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ra("WebGLRenderer: "+n+" extension not supported."),s}}}function zM(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function u(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,M=p.count>=65535?_a:ga,v=new M(Math.ceil(y/3)*6,1),b=v.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,R=0;S<y;S+=3){let A=x[S+0],L=x[S+1],P=x[S+2];b[R++]=A,b[R++]=L,b[R++]=L,b[R++]=P,b[R++]=P,b[R++]=A}}else{g=p.version;for(let x=0,S=0;x<y;x+=3){let R=x+0,A=x+1,L=x+2;b[S++]=R,b[S++]=A,b[S++]=A,b[S++]=L,b[S++]=L,b[S++]=R}}v.version=g;let T=r.get(m);T&&t.remove(T),r.set(m,v)}function d(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function kM(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function HM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function GM(i,t,e){let n=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*b*4*u),x=new ma(T,v,b,u);x.type=_i,x.needsUpdate=!0;let S=M*4;for(let A=0;A<u;A++){let L=p[A],P=g[A],N=y[A],C=v*b*4*A;for(let U=0;U<L.count;U++){let k=U*S;f===!0&&(s.fromBufferAttribute(L,U),T[C+k+0]=s.x,T[C+k+1]=s.y,T[C+k+2]=s.z,T[C+k+3]=0),m===!0&&(s.fromBufferAttribute(P,U),T[C+k+4]=s.x,T[C+k+5]=s.y,T[C+k+6]=s.z,T[C+k+7]=0),_===!0&&(s.fromBufferAttribute(N,U),T[C+k+8]=s.x,T[C+k+9]=s.y,T[C+k+10]=s.z,T[C+k+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new lt(v,b)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function VM(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var WM={[Xa]:"LINEAR_TONE_MAPPING",[qa]:"REINHARD_TONE_MAPPING",[Ya]:"CINEON_TONE_MAPPING",[$a]:"ACES_FILMIC_TONE_MAPPING",[Ja]:"AGX_TONE_MAPPING",[xr]:"NEUTRAL_TONE_MAPPING",[Za]:"CUSTOM_TONE_MAPPING"};function XM(i,t,e,n,s,r){let o=new sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new He;h.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new re([0,2,0,0,2,0],2));let u=new vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new W(h,u),f=new pr(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,y=null,M=[],v=!1;this.setSize=function(b,T){o.setSize(b,T),a!==null&&a.setSize(b,T),l!==null&&l.setSize(b,T);for(let x=0;x<M.length;x++){let S=M[x];S.setSize&&S.setSize(b,T)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let T=o.width,x=o.height;M.length>0&&a===null&&(a=new sn(T,x,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new sn(T,x,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new os(T,x),r===!0&&(c.format=us,c.type=vr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<M.length;R++){let A=M[R];A.setSize&&A.setSize(T,x),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,T){if(p||b.toneMapping===zi&&M.length===0)return!1;if(y=T,T!==null){let x=T.width,S=T.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=zi,!0},this.hasRenderPass=function(){return v},this.end=function(b,T){b.toneMapping=g,p=!0;let x=o,S=a;for(let R=0;R<M.length;R++){let A=M[R];A.enabled!==!1&&(A.render(b,S,x,T),A.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(m!==b.outputColorSpace||_!==b.toneMapping){m=b.outputColorSpace,_=b.toneMapping,u.defines={},xe.getTransfer(m)===we&&(u.defines.SRGB_TRANSFER="");let R=WM[_];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(y),b.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var J0=new Un,K0=new os(1,1),Q0=new ba(1),j0=new ma,tg=new Ac,eg=new Sa,C0=[],P0=[],I0=new Float32Array(16),L0=new Float32Array(9),D0=new Float32Array(4);function Co(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=C0[s];if(r===void 0&&(r=new Float32Array(s),C0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zh(i,t){let e=P0[t];e===void 0&&(e=new Int32Array(t),P0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function YM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function $M(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function ZM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function JM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;D0.set(n),i.uniformMatrix2fv(this.addr,!1,D0),on(e,n)}}function KM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;L0.set(n),i.uniformMatrix3fv(this.addr,!1,L0),on(e,n)}}function QM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;I0.set(n),i.uniformMatrix4fv(this.addr,!1,I0),on(e,n)}}function jM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function eS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function nS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function iS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function rS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function oS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function kh(i){return i.version===0&&(i.compareFunction=Gd,i.needsUpdate=!0),i}function aS(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kh(K0):r=J0,e.setTexture2D(t||r,s)}function lS(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tg,s)}function cS(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kh(Q0):r=eg,e.setTextureCube(t||r,s)}function hS(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||j0,s)}function uS(i){switch(i){case 5126:return qM;case 35664:return YM;case 35665:return $M;case 35666:return ZM;case 35674:return JM;case 35675:return KM;case 35676:return QM;case 5124:case 35670:return jM;case 35667:case 35671:return tS;case 35668:case 35672:return eS;case 35669:case 35673:return nS;case 5125:return iS;case 36294:return sS;case 36295:return rS;case 36296:return oS;case 35678:case 36198:case 36298:case 36306:case 35682:return aS;case 35679:case 36299:case 36307:return lS;case 35680:case 36300:case 36308:case 36293:return cS;case 36289:case 36303:case 36311:case 36292:return hS}}function dS(i,t){i.uniform1fv(this.addr,t)}function fS(i,t){let e=Co(t,this.size,2);i.uniform2fv(this.addr,e)}function pS(i,t){let e=Co(t,this.size,3);i.uniform3fv(this.addr,e)}function mS(i,t){let e=Co(t,this.size,4);i.uniform4fv(this.addr,e)}function gS(i,t){let e=Co(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _S(i,t){let e=Co(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xS(i,t){let e=Co(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function yS(i,t){i.uniform1iv(this.addr,t)}function vS(i,t){i.uniform2iv(this.addr,t)}function MS(i,t){i.uniform3iv(this.addr,t)}function SS(i,t){i.uniform4iv(this.addr,t)}function bS(i,t){i.uniform1uiv(this.addr,t)}function TS(i,t){i.uniform2uiv(this.addr,t)}function ES(i,t){i.uniform3uiv(this.addr,t)}function wS(i,t){i.uniform4uiv(this.addr,t)}function AS(i,t,e){let n=this.cache,s=t.length,r=zh(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=kh(K0):o=J0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function RS(i,t,e){let n=this.cache,s=t.length,r=zh(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tg,r[o])}function CS(i,t,e){let n=this.cache,s=t.length,r=zh(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=kh(Q0):o=eg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function PS(i,t,e){let n=this.cache,s=t.length,r=zh(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||j0,r[o])}function IS(i){switch(i){case 5126:return dS;case 35664:return fS;case 35665:return pS;case 35666:return mS;case 35674:return gS;case 35675:return _S;case 35676:return xS;case 5124:case 35670:return yS;case 35667:case 35671:return vS;case 35668:case 35672:return MS;case 35669:case 35673:return SS;case 5125:return bS;case 36294:return TS;case 36295:return ES;case 36296:return wS;case 35678:case 36198:case 36298:case 36306:case 35682:return AS;case 35679:case 36299:case 36307:return RS;case 35680:case 36300:case 36308:case 36293:return CS;case 36289:case 36303:case 36311:case 36292:return PS}}var nf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=uS(e.type)}},sf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=IS(e.type)}},rf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},tf=/(\w+)(\])?(\[|\.)?/g;function N0(i,t){i.seq.push(t),i.map[t.id]=t}function LS(i,t,e){let n=i.name,s=n.length;for(tf.lastIndex=0;;){let r=tf.exec(n),o=tf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){N0(e,c===void 0?new nf(a,i,t):new sf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new rf(a),N0(e,u)),e=u}}}var Ao=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);LS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function O0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var DS=37297,NS=0;function OS(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var U0=new le;function US(i){xe._getMatrix(U0,xe.workingColorSpace,i);let t=`mat3( ${U0.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case da:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function F0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+OS(i.getShaderSource(t),a)}else return r}function FS(i,t){let e=US(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var BS={[Xa]:"Linear",[qa]:"Reinhard",[Ya]:"Cineon",[$a]:"ACESFilmic",[Ja]:"AgX",[xr]:"Neutral",[Za]:"Custom"};function zS(i,t){let e=BS[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fh=new D;function kS(){xe.getLuminanceCoefficients(Fh);let i=Fh.x.toFixed(4),t=Fh.y.toFixed(4),e=Fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function GS(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function VS(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ol(i){return i!==""}function B0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function z0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var WS=/^[ \t]*#include +<([\w\d./]+)>/gm;function of(i){return i.replace(WS,XS)}function XS(i,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return of(e)}var qS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k0(i){return i.replace(qS,YS)}function YS(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function H0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var $S={[gr]:"SHADOWMAP_TYPE_PCF",[bo]:"SHADOWMAP_TYPE_VSM"};function ZS(i){return $S[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var JS={[Eo]:"ENVMAP_MODE_REFRACTION"};function KS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":JS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QS={[$c]:"ENVMAP_BLENDING_MULTIPLY",[n0]:"ENVMAP_BLENDING_MIX",[i0]:"ENVMAP_BLENDING_ADD"};function jS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":QS[i.combine]||"ENVMAP_BLENDING_NONE"}function tb(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ZS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=KS(e),u=jS(e),d=HS(e),f=GS(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ol).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ol).join(`
`),p.length>0&&(p+=`
`)):(_=[H0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),p=[H0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?_e.tonemapping_pars_fragment:"",e.toneMapping!==zi?zS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,FS("linearToOutputTexel",e.outputColorSpace),kS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ol).join(`
`)),o=of(o),o=B0(o,e),o=z0(o,e),a=of(a),a=B0(a,e),a=z0(a,e),o=k0(o),a=k0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+_+o,M=g+p+a,v=O0(s,s.VERTEX_SHADER,y),b=O0(s,s.FRAGMENT_SHADER,M);s.attachShader(m,v),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(b)||"",C=L.trim(),U=P.trim(),k=N.trim(),z=!0,ot=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,b);else{let X=F0(s,v,"vertex"),Q=F0(s,b,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+X+`
`+Q)}else C!==""?ne("WebGLProgram: Program Info Log:",C):(U===""||k==="")&&(ot=!1);ot&&(A.diagnostics={runnable:z,programLog:C,vertexShader:{log:U,prefix:_},fragmentShader:{log:k,prefix:p}})}s.deleteShader(v),s.deleteShader(b),x=new Ao(s,m),S=VS(s,m)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,DS)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=NS++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=b,this}var eb=0,af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lf(t),e.set(t,n)),n}},lf=class{constructor(t){this.id=eb++,this.code=t,this.usedTimes=0}};function nb(i){return i===Fs||i===nl||i===il}function ib(i,t,e,n,s,r){let o=new po,a=new af,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,R,A,L,P){let N=A.fog,C=L.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||U,k),ot=d[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&ne("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,et=Q!==void 0?Q.length:0,Pt=0;C.morphAttributes.position!==void 0&&(Pt=1),C.morphAttributes.normal!==void 0&&(Pt=2),C.morphAttributes.color!==void 0&&(Pt=3);let Wt,Z,ft,st;if(ot){let Lt=Hi[ot];Wt=Lt.vertexShader,Z=Lt.fragmentShader}else{Wt=x.vertexShader,Z=x.fragmentShader;let Lt=a.getVertexShaderStage(x),Ie=a.getFragmentShaderStage(x);a.update(x,Lt,Ie),ft=Lt.id,st=Ie.id}let _t=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),mt=L.isInstancedMesh===!0,ce=L.isBatchedMesh===!0,Ct=!!x.map,Kt=!!x.matcap,$t=!!z,it=$t&&z.isPMREMTexture===!0,xt=!!x.aoMap,ht=!!x.lightMap,Nt=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,ae=!!x.displacementMap,Gt=!!x.emissiveMap,fe=!!x.metalnessMap,me=!!x.roughnessMap,ve=x.anisotropy>0,B=x.clearcoat>0,Et=x.diffuseRoughness>0,Rt=x.dispersion>0,Vt=x.retroreflectivity>0,ct=x.iridescence>0,Re=x.sheen>0,Xt=x.transmission>0,Qt=ve&&!!x.anisotropyMap,I=B&&!!x.clearcoatMap,E=B&&!!x.clearcoatNormalMap,G=B&&!!x.clearcoatRoughnessMap,ut=Et&&!!x.diffuseRoughnessMap,at=ct&&!!x.iridescenceMap,vt=ct&&!!x.iridescenceThicknessMap,wt=Re&&!!x.sheenColorMap,j=Re&&!!x.sheenRoughnessMap,tt=!!x.specularMap,St=!!x.specularColorMap,O=!!x.specularIntensityMap,nt=Xt&&!!x.transmissionMap,K=Xt&&!!x.thicknessMap,bt=!!x.gradientMap,gt=!!x.alphaMap,Mt=x.alphaTest>0,Zt=!!x.alphaHash,ge=!!x.extensions,dt=zi;x.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(dt=i.toneMapping);let jt=it?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,pe={shaderID:ot,shaderType:x.type,shaderName:x.name,vertexShader:Wt,fragmentShader:Z,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:st,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:ce,batchingColor:ce&&L._colorsTexture!==null,instancing:mt,instancingColor:mt&&L.instanceColor!==null,instancingMorph:mt&&L.morphTexture!==null,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:Kt,envMap:$t,envMapMode:$t&&z.mapping,envMapPMREM:it,envMapMaxLod:it?jt.length-1:null,envMapSize:it?jt[0].width:null,aoMap:xt,lightMap:ht,bumpMap:Nt,normalMap:yt,displacementMap:ae,emissiveMap:Gt,normalMapObjectSpace:yt&&x.normalMapType===o0,normalMapTangentSpace:yt&&x.normalMapType===sl,packedNormalMap:yt&&x.normalMapType===sl&&nb(x.normalMap.format),metalnessMap:fe,roughnessMap:me,anisotropy:ve,anisotropyMap:Qt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Et,diffuseRoughnessMap:ut,dispersion:Rt,retroreflection:Vt,iridescence:ct,iridescenceMap:at,iridescenceThicknessMap:vt,sheen:Re,sheenColorMap:wt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:St,specularIntensityMap:O,transmission:Xt,transmissionMap:nt,thicknessMap:K,gradientMap:bt,opaque:x.transparent===!1&&x.blending===To&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:Mt,alphaHash:Zt,combine:x.combine,mapUv:Ct&&f(x.map.channel),aoMapUv:xt&&f(x.aoMap.channel),lightMapUv:ht&&f(x.lightMap.channel),bumpMapUv:Nt&&f(x.bumpMap.channel),normalMapUv:yt&&f(x.normalMap.channel),displacementMapUv:ae&&f(x.displacementMap.channel),emissiveMapUv:Gt&&f(x.emissiveMap.channel),metalnessMapUv:fe&&f(x.metalnessMap.channel),roughnessMapUv:me&&f(x.roughnessMap.channel),anisotropyMapUv:Qt&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:St&&f(x.specularColorMap.channel),specularIntensityMapUv:O&&f(x.specularIntensityMap.channel),transmissionMapUv:nt&&f(x.transmissionMap.channel),thicknessMapUv:K&&f(x.thicknessMap.channel),alphaMapUv:gt&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(yt||ve),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(Ct||gt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Pt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:Gt&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fn,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ge&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&x.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=d[x.type],R;if(S){let A=Hi[S];R=ps.clone(A.uniforms)}else R=x.uniforms;return R}function M(x,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new tb(i,S,x,s),c.push(R),h.set(S,R)),R}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:T}}function sb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function rb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function G0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function V0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,p,g){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=p,y.group=g),t++,y}function l(d,f,m,_,p,g,y){y.reversedDepth===!0&&(p=-p);let M=a(d,f,m,_,p,g);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function c(d,f,m,_,p,g){let y=a(d,f,m,_,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||rb),n.length>1&&n.sort(f||G0),s.length>1&&s.sort(f||G0)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ob(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new V0,i.set(n,[o])):s>=r.length?(o=new V0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ab(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Bt};break;case"SpotLight":e={position:new D,direction:new D,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function lb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cb=0;function hb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ub(i){let t=new ab,e=lb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Ee,o=new Ee;function a(c){let h=0,u=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,y=0,M=0,v=0,b=0,T=0,x=0,S=0,R=0,A=0;c.sort(hb);for(let P=0,N=c.length;P<N;P++){let C=c[P],U=C.color,k=C.intensity,z=C.distance,ot=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Fs?ot=C.shadow.map.texture:ot=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=U.r*k,u+=U.g*k,d+=U.b*k;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],k);A++}else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,et=e.get(C);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[m]=et,n.sunShadowMap[m]=ot;let Pt=Q.getViewportCount();for(let Wt=0;Wt<Pt;Wt++)n.sunShadowMatrix[_+Wt]=Q.getMatrix(Wt),n.sunShadowCascade[_+Wt]=Q._cascadeData[Wt];_+=Pt,m++}n.sun[f]=X,f++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,et=e.get(C);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.directionalShadow[p]=et,n.directionalShadowMap[p]=ot,n.directionalShadowMatrix[p]=C.shadow.matrix,b++}n.directional[p]=X,p++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(U).multiplyScalar(k),X.distance=z,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[y]=X;let Q=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,Q.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[y]=Q.matrix,C.castShadow){let et=e.get(C);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.spotShadow[y]=et,n.spotShadowMap[y]=ot,x++}y++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(U).multiplyScalar(k),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=X,M++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let Q=C.shadow,et=e.get(C);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,et.shadowCameraNear=Q.camera.near,et.shadowCameraFar=Q.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=ot,n.pointShadowMatrix[g]=C.shadow.matrix,T++}n.point[g]=X,g++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(k),X.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[v]=X,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==M||L.hemiLength!==v||L.numSunShadows!==m||L.numDirectionalShadows!==b||L.numPointShadows!==T||L.numSpotShadows!==x||L.numSpotMaps!==S||L.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,L.sunLength=f,L.directionalLength=p,L.pointLength=g,L.spotLength=y,L.rectAreaLength=M,L.hemiLength=v,L.numSunShadows=m,L.numDirectionalShadows=b,L.numPointShadows=T,L.numSpotShadows=x,L.numSpotMaps=S,L.numLightProbes=A,n.version=cb++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(v.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function W0(i){let t=new ub(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function db(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new W0(i),t.set(s,[a])):r>=o.length?(a=new W0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],gb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],X0=new Ee,rl=new D,ef=new D;function _b(i,t,e){let n=new Is,s=new lt,r=new lt,o=new Fe,a=new Oc,l=new Uc,c={},h=e.maxTextureSize,u={[Os]:gn,[gn]:Os,[Fn]:Fn},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:fb,fragmentShader:pb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new He;m.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new W(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let g=this.type;this.render=function(T,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Fm&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gr);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(cs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(U=>U.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,U=T.length;C<U;C++){let k=T[C],z=k.shadow;if(z===void 0){ne("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ot=z.getFrameExtents();s.multiply(ot),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===bo){if(k.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new sn(s.x,s.y,{format:Fs,type:_n,minFilter:On,magFilter:On,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new os(s.x,s.y,_i),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=is,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un}else k.isPointLight?(z.map=new al(s.x),z.map.depthTexture=new ba(s.x,Ri)):(z.map=new sn(s.x,s.y),z.map.depthTexture=new os(s.x,s.y,Ri)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=is,this.type===gr?(z.map.depthTexture.compareFunction=X?Hd:kd,z.map.depthTexture.minFilter=On,z.map.depthTexture.magFilter=On):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,S);let et=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Pt=0;Pt<Q;Pt++){let Wt=z.getCamera(Pt);if(k.isPointLight){let Z=z.camera,ft=z.matrix,st=k.distance||Z.far;st!==Z.far&&(Z.far=st,Z.updateProjectionMatrix()),rl.setFromMatrixPosition(k.matrixWorld),Z.position.copy(rl),ef.copy(Z.position),ef.add(mb[Pt]),Z.up.copy(gb[Pt]),Z.lookAt(ef),Z.updateMatrixWorld(),ft.makeTranslation(-rl.x,-rl.y,-rl.z),X0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(X0,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(Pt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),P.viewport(o)}n=z.getFrustum(Pt),v(x,S,Wt,k,et,this.type)}z.isPointLightShadow!==!0&&this.type===bo&&y(z,S),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,A,L)};function y(T,x){let S=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new sn(s.x,s.y,{format:Fs,type:_n}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,S,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function M(T,x,S,R){let A=null,L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=A.uuid,N=x.uuid,C=c[P];C===void 0&&(C={},c[P]=C);let U=C[N];U===void 0&&(U=A.clone(),C[N]=U,x.addEventListener("dispose",b)),A=U}if(A.visible=x.visible,A.wireframe=x.wireframe,R===bo?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=i.properties.get(A);P.light=S}return A}function v(T,x,S,R,A,L){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===bo)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let C=t.update(T),U=T.material;if(Array.isArray(U)){let k=C.groups;for(let z=0,ot=k.length;z<ot;z++){let X=k[z],Q=U[X.materialIndex];if(Q&&Q.visible){let et=M(T,Q,R,L);T.onBeforeShadow(i,T,x,S,C,et,X),i.renderBufferDirect(S,null,C,et,T,X),T.onAfterShadow(i,T,x,S,C,et,X)}}}else if(U.visible){let k=M(T,U,R,L);T.onBeforeShadow(i,T,x,S,C,k,null),i.renderBufferDirect(S,null,C,k,T,null),T.onAfterShadow(i,T,x,S,C,k,null)}}let N=T.children;for(let C=0,U=N.length;C<U;C++)v(N[C],x,S,R,A,L)}function b(T){T.target.removeEventListener("dispose",b);for(let S in c){let R=c[S],A=T.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function xb(i,t){function e(){let O=!1,nt=new Fe,K=null,bt=new Fe(0,0,0,0);return{setMask:function(gt){K!==gt&&!O&&(i.colorMask(gt,gt,gt,gt),K=gt)},setLocked:function(gt){O=gt},setClear:function(gt,Mt,Zt,ge,dt){dt===!0&&(gt*=ge,Mt*=ge,Zt*=ge),nt.set(gt,Mt,Zt,ge),bt.equals(nt)===!1&&(i.clearColor(gt,Mt,Zt,ge),bt.copy(nt))},reset:function(){O=!1,K=null,bt.set(-1,0,0,0)}}}function n(){let O=!1,nt=!1,K=null,bt=null,gt=null;return{setReversed:function(Mt){if(nt!==Mt){let Zt=t.get("EXT_clip_control");Mt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),nt=Mt;let ge=gt;gt=null,this.setClear(ge)}},getReversed:function(){return nt},setTest:function(Mt){Mt?J(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(Mt){K!==Mt&&!O&&(i.depthMask(Mt),K=Mt)},setFunc:function(Mt){if(nt&&(Mt=g0[Mt]),bt!==Mt){switch(Mt){case gc:i.depthFunc(i.NEVER);break;case _c:i.depthFunc(i.ALWAYS);break;case xc:i.depthFunc(i.LESS);break;case ao:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case vc:i.depthFunc(i.GEQUAL);break;case Mc:i.depthFunc(i.GREATER);break;case Sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Mt}},setLocked:function(Mt){O=Mt},setClear:function(Mt){gt!==Mt&&(gt=Mt,nt&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){O=!1,K=null,bt=null,gt=null,nt=!1}}}function s(){let O=!1,nt=null,K=null,bt=null,gt=null,Mt=null,Zt=null,ge=null,dt=null;return{setTest:function(jt){O||(jt?J(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(jt){nt!==jt&&!O&&(i.stencilMask(jt),nt=jt)},setFunc:function(jt,pe,Lt){(K!==jt||bt!==pe||gt!==Lt)&&(i.stencilFunc(jt,pe,Lt),K=jt,bt=pe,gt=Lt)},setOp:function(jt,pe,Lt){(Mt!==jt||Zt!==pe||ge!==Lt)&&(i.stencilOp(jt,pe,Lt),Mt=jt,Zt=pe,ge=Lt)},setLocked:function(jt){O=jt},setClear:function(jt){dt!==jt&&(i.clearStencil(jt),dt=jt)},reset:function(){O=!1,nt=null,K=null,bt=null,gt=null,Mt=null,Zt=null,ge=null,dt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,y=null,M=null,v=null,b=null,T=null,x=null,S=new Bt(0,0,0),R=0,A=!1,L=null,P=null,N=null,C=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ot=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=ot>=1):X.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=ot>=2);let Q=null,et={},Pt=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),Z=new Fe().fromArray(Pt),ft=new Fe().fromArray(Wt);function st(O,nt,K,bt){let gt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(O,Mt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<K;Zt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(nt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return Mt}let _t={};_t[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(ao),Nt(!1),yt(Rd),J(i.CULL_FACE),xt(cs);function J(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function mt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function ce(O,nt){return d[O]!==nt?(i.bindFramebuffer(O,nt),d[O]=nt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=nt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Ct(O,nt){let K=m,bt=!1;if(O){K=f.get(nt),K===void 0&&(K=[],f.set(nt,K));let gt=O.textures;if(K.length!==gt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Zt=gt.length;Mt<Zt;Mt++)K[Mt]=i.COLOR_ATTACHMENT0+Mt;K.length=gt.length,bt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,bt=!0);bt&&i.drawBuffers(K)}function Kt(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let $t={[_r]:i.FUNC_ADD,[zm]:i.FUNC_SUBTRACT,[km]:i.FUNC_REVERSE_SUBTRACT};$t[Hm]=i.MIN,$t[Gm]=i.MAX;let it={[Vm]:i.ZERO,[Wm]:i.ONE,[Xm]:i.SRC_COLOR,[Id]:i.SRC_ALPHA,[Km]:i.SRC_ALPHA_SATURATE,[Zm]:i.DST_COLOR,[Ym]:i.DST_ALPHA,[qm]:i.ONE_MINUS_SRC_COLOR,[Ld]:i.ONE_MINUS_SRC_ALPHA,[Jm]:i.ONE_MINUS_DST_COLOR,[$m]:i.ONE_MINUS_DST_ALPHA,[Qm]:i.CONSTANT_COLOR,[jm]:i.ONE_MINUS_CONSTANT_COLOR,[t0]:i.CONSTANT_ALPHA,[e0]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(O,nt,K,bt,gt,Mt,Zt,ge,dt,jt){if(O===cs){p===!0&&(mt(i.BLEND),p=!1);return}if(p===!1&&(J(i.BLEND),p=!0),O!==Bm){if(O!==g||jt!==A){if((y!==_r||b!==_r)&&(i.blendEquation(i.FUNC_ADD),y=_r,b=_r),jt)switch(O){case To:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.ONE,i.ONE);break;case Cd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",O);break}else switch(O){case To:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cd:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pd:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",O);break}M=null,v=null,T=null,x=null,S.set(0,0,0),R=0,g=O,A=jt}return}gt=gt||nt,Mt=Mt||K,Zt=Zt||bt,(nt!==y||gt!==b)&&(i.blendEquationSeparate($t[nt],$t[gt]),y=nt,b=gt),(K!==M||bt!==v||Mt!==T||Zt!==x)&&(i.blendFuncSeparate(it[K],it[bt],it[Mt],it[Zt]),M=K,v=bt,T=Mt,x=Zt),(ge.equals(S)===!1||dt!==R)&&(i.blendColor(ge.r,ge.g,ge.b,dt),S.copy(ge),R=dt),g=O,A=!1}function ht(O,nt){O.side===Fn?mt(i.CULL_FACE):J(i.CULL_FACE);let K=O.side===gn;nt&&(K=!K),Nt(K),O.blending===To&&O.transparent===!1?xt(cs):xt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let bt=O.stencilWrite;a.setTest(bt),bt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Gt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}function yt(O){O!==Om?(J(i.CULL_FACE),O!==P&&(O===Rd?i.cullFace(i.BACK):O===Um?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),P=O}function ae(O){O!==N&&(z&&i.lineWidth(O),N=O)}function Gt(O,nt,K){O?(J(i.POLYGON_OFFSET_FILL),(C!==nt||U!==K)&&(C=nt,U=K,o.getReversed()&&(nt=-nt,K=-K),i.polygonOffset(nt,K))):mt(i.POLYGON_OFFSET_FILL)}function fe(O){O?J(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function me(O){O===void 0&&(O=i.TEXTURE0+k-1),Q!==O&&(i.activeTexture(O),Q=O)}function ve(O,nt,K){K===void 0&&(Q===null?K=i.TEXTURE0+k-1:K=Q);let bt=et[K];bt===void 0&&(bt={type:void 0,texture:void 0},et[K]=bt),(bt.type!==O||bt.texture!==nt)&&(Q!==K&&(i.activeTexture(K),Q=K),i.bindTexture(O,nt||_t[O]),bt.type=O,bt.texture=nt)}function B(){let O=et[Q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(O){ie("WebGLState:",O)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(O){ie("WebGLState:",O)}}function Vt(){try{i.texSubImage2D(...arguments)}catch(O){ie("WebGLState:",O)}}function ct(){try{i.texSubImage3D(...arguments)}catch(O){ie("WebGLState:",O)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ie("WebGLState:",O)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ie("WebGLState:",O)}}function Qt(){try{i.texStorage2D(...arguments)}catch(O){ie("WebGLState:",O)}}function I(){try{i.texStorage3D(...arguments)}catch(O){ie("WebGLState:",O)}}function E(){try{i.texImage2D(...arguments)}catch(O){ie("WebGLState:",O)}}function G(){try{i.texImage3D(...arguments)}catch(O){ie("WebGLState:",O)}}function ut(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function at(O,nt){u[O]!==nt&&(i.pixelStorei(O,nt),u[O]=nt)}function vt(O){Z.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function wt(O){ft.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ft.copy(O))}function j(O,nt){let K=c.get(nt);K===void 0&&(K=new WeakMap,c.set(nt,K));let bt=K.get(O);bt===void 0&&(bt=i.getUniformBlockIndex(nt,O.name),i.uniformBlockBinding(nt,bt,bt),K.set(O,bt))}function tt(O,nt,K){let gt=c.get(nt).get(O);l[gt]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,K),l[gt]=K)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,et={},d={},l={},f=new WeakMap,m=[],_=null,p=!1,g=null,y=null,M=null,v=null,b=null,T=null,x=null,S=new Bt(0,0,0),R=0,A=!1,L=null,P=null,N=null,C=null,U=null,Z.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:mt,bindFramebuffer:ce,drawBuffers:Ct,useProgram:Kt,setBlending:xt,setMaterial:ht,setFlipSided:Nt,setCullFace:yt,setLineWidth:ae,setPolygonOffset:Gt,setScissorTest:fe,activeTexture:me,bindTexture:ve,unbindTexture:B,compressedTexImage2D:Et,compressedTexImage3D:Rt,texImage2D:E,texImage3D:G,pixelStorei:at,getParameter:ut,updateUBOMapping:j,uniformBlockBinding:tt,texStorage2D:Qt,texStorage3D:I,texSubImage2D:Vt,texSubImage3D:ct,compressedTexSubImage2D:Re,compressedTexSubImage3D:Xt,scissor:vt,viewport:wt,reset:St}}function yb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return p?new OffscreenCanvas(I,E):fa("canvas")}function y(I,E,G){let ut=1,at=Qt(I);if((at.width>G||at.height>G)&&(ut=G/Math.max(at.width,at.height)),ut<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let vt=Math.floor(ut*at.width),wt=Math.floor(ut*at.height);d===void 0&&(d=g(vt,wt));let j=E?g(vt,wt):d;return j.width=vt,j.height=wt,j.getContext("2d").drawImage(I,0,0,vt,wt),ne("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+vt+"x"+wt+")."),j}else return"data"in I&&ne("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function M(I){return I.generateMipmaps}function v(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,E,G,ut,at,vt=!1){if(I!==null){if(i[I]!==void 0)return i[I];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let wt;ut&&(wt=t.get("EXT_texture_norm16"),wt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&wt&&(j=wt.R16_EXT),G===i.SHORT&&wt&&(j=wt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),E===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&wt&&(j=wt.RG16_EXT),G===i.SHORT&&wt&&(j=wt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&wt&&(j=wt.RGB16_EXT),G===i.SHORT&&wt&&(j=wt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let tt=vt?da:xe.getTransfer(at);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=tt===we?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&wt&&(j=wt.RGBA16_EXT),G===i.SHORT&&wt&&(j=wt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(I,E){let G;return I?E===null||E===Ri||E===vr?G=i.DEPTH24_STENCIL8:E===_i?G=i.DEPTH32F_STENCIL8:E===wo&&(G=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ri||E===vr?G=i.DEPTH_COMPONENT24:E===_i?G=i.DEPTH_COMPONENT32F:E===wo&&(G=i.DEPTH_COMPONENT16),G}function S(I,E){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==un&&I.minFilter!==On?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function R(I){let E=new WeakRef(I);n.get(I).__ref=E,m.add(E),_.register(I,E,E)}function A(I){let E=n.get(I).__ref;E!==void 0&&(m.delete(E),_.unregister(E))}function L(I){N(I.target)}function P(I){C(I.target)}function N(I){I.removeEventListener("dispose",L),A(I),k(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function C(I){I.removeEventListener("dispose",P),A(I),ot(I)}function U(){for(let I of m){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):N(E))}m.clear(),u.clear()}function k(I){let E=n.get(I);if(E.__webglInit===void 0)return;let G=I.source,ut=f.get(G);if(ut){let at=ut[E.__cacheKey];at.usedTimes--,at.usedTimes===0&&z(I),Object.keys(ut).length===0&&f.delete(G)}n.remove(I)}function z(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let G=I.source,ut=f.get(G);delete ut[E.__cacheKey],o.memory.textures--}function ot(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&N(G),I.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(E.__webglFramebuffer[at]))for(let vt=0;vt<E.__webglFramebuffer[at].length;vt++)i.deleteFramebuffer(E.__webglFramebuffer[at][vt]);else i.deleteFramebuffer(E.__webglFramebuffer[at]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[at])}else{if(Array.isArray(E.__webglFramebuffer))for(let at=0;at<E.__webglFramebuffer.length;at++)i.deleteFramebuffer(E.__webglFramebuffer[at]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let at=0;at<E.__webglColorRenderbuffer.length;at++)E.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[at]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ut=I.textures;for(let at=0,vt=ut.length;at<vt;at++){let wt=n.get(ut[at]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(ut[at])}n.remove(I)}let X=0;function Q(){X=0}function et(){return X}function Pt(I){X=I}function Wt(){let I=X;return I>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function Z(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ft(I,E){let G=n.get(I);if(I.isVideoTexture&&Re(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let ut=I.image;if(ut===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function st(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ht(G,I,E);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function _t(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ht(G,I,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function J(I,E){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Nt(G,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let mt={[lo]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[bc]:i.MIRRORED_REPEAT},ce={[un]:i.NEAREST,[s0]:i.NEAREST_MIPMAP_NEAREST,[Ka]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[Kc]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},Ct={[l0]:i.NEVER,[Gd]:i.ALWAYS,[c0]:i.LESS,[kd]:i.LEQUAL,[h0]:i.EQUAL,[Hd]:i.GEQUAL,[u0]:i.GREATER,[d0]:i.NOTEQUAL};function Kt(I,E){if(E.type===_i&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===On||E.magFilter===Kc||E.magFilter===Ka||E.magFilter===hs||E.minFilter===On||E.minFilter===Kc||E.minFilter===Ka||E.minFilter===hs)&&ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,mt[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,mt[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,mt[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ce[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ce[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ct[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===un||E.minFilter!==Ka&&E.minFilter!==hs||E.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function $t(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",L),R(E));let ut=E.source,at=f.get(ut);at===void 0&&(at={},f.set(ut,at));let vt=Z(E);if(vt!==I.__cacheKey){at[vt]===void 0&&(at[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),at[vt].usedTimes++;let wt=at[I.__cacheKey];wt!==void 0&&(at[I.__cacheKey].usedTimes--,wt.usedTimes===0&&z(E)),I.__cacheKey=vt,I.__webglTexture=at[vt].texture}return G}function it(I,E,G){return Math.floor(Math.floor(I/G)/E)}function xt(I,E,G,ut){let vt=I.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,ut,E.data);else{vt.sort((O,nt)=>O.start-nt.start);let wt=0;for(let O=1;O<vt.length;O++){let nt=vt[wt],K=vt[O],bt=nt.start+nt.count,gt=it(K.start,E.width,4),Mt=it(nt.start,E.width,4);K.start<=bt+1&&gt===Mt&&it(K.start+K.count-1,E.width,4)===gt?nt.count=Math.max(nt.count,K.start+K.count-nt.start):(++wt,vt[wt]=K)}vt.length=wt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let O=0,nt=vt.length;O<nt;O++){let K=vt[O],bt=Math.floor(K.start/4),gt=Math.ceil(K.count/4),Mt=bt%E.width,Zt=Math.floor(bt/E.width),ge=gt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Zt,ge,dt,G,ut,E.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function ht(I,E,G){let ut=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ut=i.TEXTURE_3D);let at=$t(I,E),vt=E.source;e.bindTexture(ut,I.__webglTexture,i.TEXTURE0+G);let wt=n.get(vt);if(vt.version!==wt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let dt=xe.getPrimaries(xe.workingColorSpace),jt=E.colorSpace===ds?null:xe.getPrimaries(E.colorSpace),pe=E.colorSpace===ds||dt===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let tt=y(E.image,!1,s.maxTextureSize);tt=Xt(E,tt);let St=r.convert(E.format,E.colorSpace),O=r.convert(E.type),nt=T(E.internalFormat,St,O,E.normalized,E.colorSpace,E.isVideoTexture);Kt(ut,E);let K,bt=E.mipmaps,gt=E.isVideoTexture!==!0,Mt=wt.__version===void 0||at===!0,Zt=vt.dataReady,ge=S(E,tt);if(E.isDepthTexture)nt=x(E.format===us,E.type),Mt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,nt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,nt,tt.width,tt.height,0,St,O,null));else if(E.isDataTexture)if(bt.length>0){gt&&Mt&&e.texStorage2D(i.TEXTURE_2D,ge,nt,bt[0].width,bt[0].height);for(let dt=0,jt=bt.length;dt<jt;dt++)K=bt[dt],gt?Zt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,K.width,K.height,St,O,K.data):e.texImage2D(i.TEXTURE_2D,dt,nt,K.width,K.height,0,St,O,K.data);E.generateMipmaps=!1}else gt?(Mt&&e.texStorage2D(i.TEXTURE_2D,ge,nt,tt.width,tt.height),Zt&&xt(E,tt,St,O)):e.texImage2D(i.TEXTURE_2D,0,nt,tt.width,tt.height,0,St,O,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){gt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,nt,bt[0].width,bt[0].height,tt.depth);for(let dt=0,jt=bt.length;dt<jt;dt++)if(K=bt[dt],E.format!==Ci)if(St!==null)if(gt){if(Zt)if(E.layerUpdates.size>0){let pe=jd(K.width,K.height,E.format,E.type);for(let Lt of E.layerUpdates){let Ie=K.data.subarray(Lt*pe/K.data.BYTES_PER_ELEMENT,(Lt+1)*pe/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Lt,K.width,K.height,1,St,Ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,K.width,K.height,tt.depth,St,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,nt,K.width,K.height,tt.depth,0,K.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,K.width,K.height,tt.depth,St,O,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,nt,K.width,K.height,tt.depth,0,St,O,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{gt&&Mt&&e.texStorage2D(i.TEXTURE_2D,ge,nt,bt[0].width,bt[0].height);for(let dt=0,jt=bt.length;dt<jt;dt++)K=bt[dt],E.format!==Ci?St!==null?gt?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,K.width,K.height,St,K.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,nt,K.width,K.height,0,K.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Zt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,K.width,K.height,St,O,K.data):e.texImage2D(i.TEXTURE_2D,dt,nt,K.width,K.height,0,St,O,K.data)}else if(E.isDataArrayTexture)if(gt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,nt,tt.width,tt.height,tt.depth),Zt)if(E.layerUpdates.size>0){let dt=jd(tt.width,tt.height,E.format,E.type);for(let jt of E.layerUpdates){let pe=tt.data.subarray(jt*dt/tt.data.BYTES_PER_ELEMENT,(jt+1)*dt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,tt.width,tt.height,1,St,O,pe)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,St,O,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,tt.width,tt.height,tt.depth,0,St,O,tt.data);else if(E.isData3DTexture)gt?(Mt&&e.texStorage3D(i.TEXTURE_3D,ge,nt,tt.width,tt.height,tt.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,St,O,tt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,tt.width,tt.height,tt.depth,0,St,O,tt.data);else if(E.isFramebufferTexture){if(Mt)if(gt)e.texStorage2D(i.TEXTURE_2D,ge,nt,tt.width,tt.height);else{let dt=tt.width,jt=tt.height;for(let pe=0;pe<ge;pe++)e.texImage2D(i.TEXTURE_2D,pe,nt,dt,jt,0,St,O,null),dt>>=1,jt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),tt.parentNode!==dt){dt.appendChild(tt),u.add(E),dt.onpaint=jt=>{let pe=jt.changedElements;for(let Lt of u)pe.includes(Lt.image)&&(Lt.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,tt);else{let pe=i.RGBA,Lt=i.RGBA,Ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pe,Lt,Ie,tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(gt&&Mt){let dt=Qt(bt[0]);e.texStorage2D(i.TEXTURE_2D,ge,nt,dt.width,dt.height)}for(let dt=0,jt=bt.length;dt<jt;dt++)K=bt[dt],gt?Zt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,St,O,K):e.texImage2D(i.TEXTURE_2D,dt,nt,St,O,K);E.generateMipmaps=!1}else if(gt){if(Mt){let dt=Qt(tt);e.texStorage2D(i.TEXTURE_2D,ge,nt,dt.width,dt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,O,tt)}else e.texImage2D(i.TEXTURE_2D,0,nt,St,O,tt);M(E)&&E.mipmapsAutoUpdate===!0&&v(ut),wt.__version=vt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Nt(I,E,G){if(E.image.length!==6)return;let ut=$t(I,E),at=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let vt=n.get(at);if(at.version!==vt.__version||ut===!0){e.activeTexture(i.TEXTURE0+G);let wt=xe.getPrimaries(xe.workingColorSpace),j=E.colorSpace===ds?null:xe.getPrimaries(E.colorSpace),tt=E.colorSpace===ds||wt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let St=E.isCompressedTexture||E.image[0].isCompressedTexture,O=E.image[0]&&E.image[0].isDataTexture,nt=[];for(let Lt=0;Lt<6;Lt++)!St&&!O?nt[Lt]=y(E.image[Lt],!0,s.maxCubemapSize):nt[Lt]=O?E.image[Lt].image:E.image[Lt],nt[Lt]=Xt(E,nt[Lt]);let K=nt[0],bt=r.convert(E.format,E.colorSpace),gt=r.convert(E.type),Mt=T(E.internalFormat,bt,gt,E.normalized,E.colorSpace),Zt=E.isVideoTexture!==!0,ge=vt.__version===void 0||ut===!0,dt=at.dataReady,jt=S(E,K);Kt(i.TEXTURE_CUBE_MAP,E);let pe;if(E.isDepthTexture){if(Mt=x(E.format===us,E.type),ge)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,K.width,K.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Mt,K.width,K.height,0,bt,gt,null)}else if(St){Zt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Mt,K.width,K.height);for(let Lt=0;Lt<6;Lt++){pe=nt[Lt].mipmaps;for(let Ie=0;Ie<pe.length;Ie++){let ln=pe[Ie];E.format!==Ci?bt!==null?Zt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ie,0,0,ln.width,ln.height,bt,ln.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ie,Mt,ln.width,ln.height,0,ln.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ie,0,0,ln.width,ln.height,bt,gt,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ie,Mt,ln.width,ln.height,0,bt,gt,ln.data)}}}else{if(pe=E.mipmaps,Zt&&ge){pe.length>0&&jt++;let Lt=Qt(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Mt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(O){Zt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,nt[Lt].width,nt[Lt].height,bt,gt,nt[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Mt,nt[Lt].width,nt[Lt].height,0,bt,gt,nt[Lt].data);for(let Ie=0;Ie<pe.length;Ie++){let bs=pe[Ie].image[Lt].image;Zt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ie+1,0,0,bs.width,bs.height,bt,gt,bs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ie+1,Mt,bs.width,bs.height,0,bt,gt,bs.data)}}else{Zt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,bt,gt,nt[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Mt,bt,gt,nt[Lt]);for(let Ie=0;Ie<pe.length;Ie++){let ln=pe[Ie];Zt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ie+1,0,0,bt,gt,ln.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ie+1,Mt,bt,gt,ln.image[Lt])}}}M(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),vt.__version=at.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function yt(I,E,G,ut,at,vt){let wt=r.convert(G.format,G.colorSpace),j=r.convert(G.type),tt=T(G.internalFormat,wt,j,G.normalized,G.colorSpace),St=n.get(E),O=n.get(G);if(O.__renderTarget=E,!St.__hasExternalTextures){let nt=Math.max(1,E.width>>vt),K=Math.max(1,E.height>>vt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,vt,tt,nt,K,E.depth,0,wt,j,null):e.texImage2D(at,vt,tt,nt,K,0,wt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ct(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,at,O.__webglTexture,0,Vt(E)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,at,O.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(I,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let ut=E.depthTexture,at=ut&&ut.isDepthTexture?ut.type:null,vt=x(E.stencilBuffer,at),wt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(E),vt,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(E),vt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,vt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,I)}else{let ut=E.textures;for(let at=0;at<ut.length;at++){let vt=ut[at],wt=r.convert(vt.format,vt.colorSpace),j=r.convert(vt.type),tt=T(vt.internalFormat,wt,j,vt.normalized,vt.colorSpace);ct(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(E),tt,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(E),tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,tt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(I,E,G){let ut=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(E.depthTexture);at.__renderTarget=E;let vt=ut?E.depthTexture.image[0]:E.depthTexture.image;(!at.__webglTexture||vt.width!==E.width||vt.height!==E.height)&&(vt.width=E.width,vt.height=E.height,E.depthTexture.needsUpdate=!0),ut?J(E.depthTexture,0):ft(E.depthTexture,0);let wt=at.__webglTexture,j=Vt(E),tt=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,St=E.depthTexture.format===us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===is)ct(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,tt,wt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,St,tt,wt,0);else if(E.depthTexture.format===us)ct(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,tt,wt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,St,tt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(I){let E=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ut=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ut){let at=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ut.removeEventListener("dispose",at)};ut.addEventListener("dispose",at),E.__depthDisposeCallback=at}E.__boundDepthTexture=ut}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let ut=0;ut<6;ut++)Gt(E.__webglFramebuffer[ut],I,ut);else I.texture.mipmaps.length>0?Gt(E.__webglFramebuffer[0],I,0):Gt(E.__webglFramebuffer,I,0);else if(G){E.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ut]),E.__webglDepthbuffer[ut]===void 0)E.__webglDepthbuffer[ut]=i.createRenderbuffer(),ae(E.__webglDepthbuffer[ut],I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,vt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ae(E.__webglDepthbuffer,I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(I,E,G){let ut=n.get(I);E!==void 0&&yt(ut.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&fe(I)}function ve(I){let E=I.texture,G=n.get(I),ut=n.get(E);I.addEventListener("dispose",P),R(I);let at=I.textures,vt=I.isWebGLCubeRenderTarget===!0,wt=at.length>1;if(wt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=E.version,o.memory.textures++),vt){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let tt=0;tt<E.mipmaps.length;tt++)G.__webglFramebuffer[j][tt]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(wt)for(let j=0,tt=at.length;j<tt;j++){let St=n.get(at[j]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ct(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<at.length;j++){let tt=at[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let St=r.convert(tt.format,tt.colorSpace),O=r.convert(tt.type),nt=T(tt.internalFormat,St,O,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),K=Vt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,nt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)yt(G.__webglFramebuffer[j][tt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else yt(G.__webglFramebuffer[j],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let j=0,tt=at.length;j<tt;j++){let St=at[j],O=n.get(St),nt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(nt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,O.__webglTexture),Kt(nt,St),yt(G.__webglFramebuffer,I,St,i.COLOR_ATTACHMENT0+j,nt,0),M(St)&&v(nt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ut.__webglTexture),Kt(j,E),E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)yt(G.__webglFramebuffer[tt],I,E,i.COLOR_ATTACHMENT0,j,tt);else yt(G.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,j,0);M(E)?v(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&fe(I)}function B(I){let E=I.textures;for(let G=0,ut=E.length;G<ut;G++){let at=E[G];if(M(at)&&at.mipmapsAutoUpdate===!0){let vt=b(I),wt=n.get(at).__webglTexture;e.bindTexture(vt,wt),v(vt),e.unbindTexture()}}}let Et=[];function Rt(I){if(I.samples>0){if(ct(I)===!1){let E=I.textures,G=I.width,ut=I.height,at=i.COLOR_BUFFER_BIT,vt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(I),j=E.length>1;if(j)for(let St=0;St<E.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<E.length;St++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let O=n.get(E[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,G,ut,0,0,G,ut,at,i.NEAREST),l===!0&&(Et.length=0,Et.push(i.COLOR_ATTACHMENT0+St),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Et.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let St=0;St<E.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let O=n.get(E[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Vt(I){return Math.min(s.maxSamples,I.samples)}function ct(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Re(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Xt(I,E){let G=I.colorSpace,ut=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==ua&&G!==ds&&(xe.getTransfer(G)===we?(ut!==Ci||at!==Wn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",G)),E}function Qt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=Q,this.getTextureUnits=et,this.setTextureUnits=Pt,this.setTexture2D=ft,this.setTexture2DArray=st,this.setTexture3D=_t,this.setTextureCube=J,this.rebindTextures=me,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ct,this.dispose=U}function vb(i,t){function e(n,s=ds){let r,o=xe.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ud)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nd)return i.BYTE;if(n===Od)return i.SHORT;if(n===wo)return i.UNSIGNED_SHORT;if(n===Qc)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===Bd)return i.ALPHA;if(n===zd)return i.RGB;if(n===Ci)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===nh)return i.RED_INTEGER;if(n===Fs)return i.RG;if(n===ih)return i.RG_INTEGER;if(n===sh)return i.RGBA_INTEGER;if(n===Qa||n===ja||n===tl||n===el)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rh||n===oh||n===ah||n===lh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ch||n===hh||n===uh||n===dh||n===fh||n===nl||n===ph)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ch||n===hh)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dh)return r.COMPRESSED_R11_EAC;if(n===fh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nl)return r.COMPRESSED_RG11_EAC;if(n===ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mh||n===gh||n===_h||n===xh||n===yh||n===vh||n===Mh||n===Sh||n===bh||n===Th||n===Eh||n===wh||n===Ah||n===Rh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_h)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Th)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ah)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ch||n===Ph||n===Ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ch)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lh||n===Dh||n===il||n===Nh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sb=`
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

}`,cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:Mb,fragmentShader:Sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new W(new fr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hf=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",p=new cf,g={},y=e.getContextAttributes(),M=null,v=null,b=[],T=[],x=new lt,S=null,R=null,A=new En;A.viewport=new Fe;let L=new En;L.viewport=new Fe;let P=[A,L],N=new Yc,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=b[Z];return ft===void 0&&(ft=new mo,b[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=b[Z];return ft===void 0&&(ft=new mo,b[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=b[Z];return ft===void 0&&(ft=new mo,b[Z]=ft),ft.getHandSpace()};function k(Z){let ft=T.indexOf(Z.inputSource);if(ft===-1)return;let st=b[ft];st!==void 0&&(st.update(Z.inputSource,Z.frame,c||o),st.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",ot);for(let Z=0;Z<b.length;Z++){let ft=T[Z];ft!==null&&(T[Z]=null,b[Z].disconnect(ft))}C=null,U=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,v=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",ot),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,_t=null,J=null;y.depth&&(J=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=y.stencil?us:is,_t=y.stencil?vr:Ri);let mt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new sn(d.textureWidth,d.textureHeight,{format:Ci,type:Wn,depthTexture:new os(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let st={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new sn(f.framebufferWidth,f.framebufferHeight,{format:Ci,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ot(Z){for(let ft=0;ft<Z.removed.length;ft++){let st=Z.removed[ft],_t=T.indexOf(st);_t>=0&&(T[_t]=null,b[_t].disconnect(st))}for(let ft=0;ft<Z.added.length;ft++){let st=Z.added[ft],_t=T.indexOf(st);if(_t===-1){for(let mt=0;mt<b.length;mt++)if(mt>=T.length){T.push(st),_t=mt;break}else if(T[mt]===null){T[mt]=st,_t=mt;break}if(_t===-1)break}let J=b[_t];J&&J.connect(st)}}function X(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ft=Z.near,st=Z.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(st=p.depthFar)),N.near=L.near=A.near=ft,N.far=L.far=A.far=st,(C!==N.near||U!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,U=N.far),N.layers.mask=Z.layers.mask|6,A.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let _t=Z.parent,J=N.cameras;X(N,_t);for(let mt=0;mt<J.length;mt++)X(J[mt],_t);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,N,_t)};function Q(Z,ft,st){st===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(st.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=uo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Z){return g[Z]};let et=null;function Pt(Z,ft){if(h=ft.getViewerPose(c||o),m=ft,h!==null){let st=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let _t=!1;st.length!==N.cameras.length&&(N.cameras.length=0,_t=!0);for(let Ct=0;Ct<st.length;Ct++){let Kt=st[Ct],$t=null;if(f!==null)$t=f.getViewport(Kt);else{let xt=u.getViewSubImage(d,Kt);$t=xt.viewport,Ct===0&&(t.setRenderTargetTextures(v,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(v))}let it=P[Ct];it===void 0&&(it=new En,it.layers.enable(Ct),it.viewport=new Fe,P[Ct]=it),it.matrix.fromArray(Kt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Kt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set($t.x,$t.y,$t.width,$t.height),Ct===0&&(N.matrix.copy(it.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),_t===!0&&N.cameras.push(it)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ct=u.getDepthInformation(st[0]);Ct&&Ct.isValid&&Ct.texture&&p.init(Ct,s.renderState)}if(J&&J.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Ct=0;Ct<st.length;Ct++){let Kt=st[Ct].camera;if(Kt){let $t=g[Kt];$t||($t=new Ta,g[Kt]=$t);let it=u.getCameraImage(Kt);$t.sourceTexture=it}}}}for(let st=0;st<b.length;st++){let _t=T[st],J=b[st];_t!==null&&J!==void 0&&J.update(_t,ft,c||o)}et&&et(Z,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),m=null}let Wt=new q0;Wt.setAnimationLoop(Pt),this.setAnimationLoop=function(Z){et=Z},this.dispose=function(){}}},bb=new Ee,ng=new le;ng.set(-1,0,0,0,1,0,0,0,1);function Tb(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Jd(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===gn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===gn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,v=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(bb.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ng),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eb(i,t,e,n){let s={},r={};function o(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,M){let v=s[y.id];v===void 0&&(m(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",p));let b=M.program;n.updateUBOMapping(y,b);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let M=i.createBuffer(),v=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,x=v.length;T<x;T++){let S=v[T];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],T,R,b);else h(S,T,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,v,b){if(d(y,M,v,b)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let A=x[R],L=_(A,!0);u(A,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function u(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function d(y,M,v,b){let T=y.value,x=M+"_"+v;if(Array.isArray(T)){b[x]===void 0&&(b[x]=[]);let S=b[x],R=!1;for(let A=0;A<T.length;A++)f(T[A],S,A)===!0&&(R=!0);return R}return f(T,b,x)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let b=M[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function m(y){let M=y.uniforms,v=0,b=16;for(let x=0,S=M.length;x<S;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,L=R.length;A<L;A++){let P=R[A],N=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(M[x])||Array.isArray(P.value),U=v;for(let z=0,ot=N.length;z<ot;z++){let X=N[z],Q=_(X,C),et=v%b,Pt=et%Q.boundary,Wt=et+Pt;v+=Pt,Wt!==0&&b-Wt<Q.storage&&(v+=b-Wt),z===0&&(U=v),v+=Q.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((v-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let T=v%b;return T>0&&(v+=b-T),y.__size=v,y.__cache={},this}function _(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let M=y.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var wb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function Ab(){return ki===null&&(ki=new va(wb,16,16,Fs,_n),ki.name="DFG_LUT",ki.minFilter=On,ki.magFilter=On,ki.wrapS=Li,ki.wrapT=Li,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Bh=class{constructor(t={}){let{canvas:e=f0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Wn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=f,p=new Set([sh,ih,nh]),g=new Set([Wn,Ri,wo,vr,jc,th]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,T=null,x=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,P=null,N=null,C=null,U=null;this._outputColorSpace=nn;let k=0,z=0,ot=null,X=-1,Q=null,et=new Fe,Pt=new Fe,Wt=null,Z=new Bt(0),ft=0,st=e.width,_t=e.height,J=1,mt=null,ce=null,Ct=new Fe(0,0,st,_t),Kt=new Fe(0,0,st,_t),$t=!1,it=new Is,xt=new Cc,ht=!1,Nt=!1,yt=new Ee,ae=new D,Gt=new Fe,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function ve(){return ot===null?J:1}let B=n;function Et(w,F){return e.getContext(w,F)}let Rt,Vt,ct,Re,Xt,Qt,I,E,G,ut,at,vt,wt,j,tt,St,O,nt,K,bt,gt,Mt,Zt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),B===null){let F="webgl2";if(B=Et(F,w),B===null)throw Et(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(w){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),ie("WebGLRenderer: "+w.message),w}function ge(){Rt=new BM(B),Rt.init(),gt=new vb(B,Rt),Vt=new AM(B,Rt,t,gt),ct=new xb(B,Rt),Vt.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),N=B.createFramebuffer(),C=B.createFramebuffer(),U=B.createFramebuffer(),Re=new HM(B),Xt=new sb,Qt=new yb(B,Rt,ct,Xt,Vt,gt,Re),I=new FM(A),E=new Vy(B),Mt=new EM(B,E),G=new zM(B,E,Re,Mt),ut=new VM(B,G,E,Mt,Re),nt=new GM(B,Vt,Qt),tt=new RM(Xt),at=new ib(A,I,Rt,Vt,Mt,tt),vt=new Tb(A,Xt),wt=new ob,j=new db(Rt),O=new TM(A,I,ct,ut,m,l),St=new _b(A,ut,Vt),Zt=new Eb(B,Re,Vt,ct),K=new wM(B,Rt,Re),bt=new kM(B,Rt,Re),Re.programs=at.programs,A.capabilities=Vt,A.extensions=Rt,A.properties=Xt,A.renderLists=wt,A.shadowMap=St,A.state=ct,A.info=Re}_!==Wn&&(R=new XM(_,e.width,e.height,a,s,r));let dt=new hf(A,B);this.xr=dt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(w){w!==void 0&&(J=w,this.setSize(st,_t,!1))},this.getSize=function(w){return w.set(st,_t)},this.setSize=function(w,F,$=!0){if(dt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}st=w,_t=F,e.width=Math.floor(w*J),e.height=Math.floor(F*J),$===!0&&(e.style.width=w+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(st*J,_t*J).floor()},this.setDrawingBufferSize=function(w,F,$){st=w,_t=F,J=$,e.width=Math.floor(w*$),e.height=Math.floor(F*$),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(_===Wn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(et)},this.getViewport=function(w){return w.copy(Ct)},this.setViewport=function(w,F,$,H){w.isVector4?Ct.set(w.x,w.y,w.z,w.w):Ct.set(w,F,$,H),ct.viewport(et.copy(Ct).multiplyScalar(ve()).round())},this.getScissor=function(w){return w.copy(Kt)},this.setScissor=function(w,F,$,H){w.isVector4?Kt.set(w.x,w.y,w.z,w.w):Kt.set(w,F,$,H),ct.scissor(Pt.copy(Kt).multiplyScalar(ve()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(w){ct.setScissorTest($t=w)},this.setOpaqueSort=function(w){mt=w},this.setTransparentSort=function(w){ce=w},this.getClearColor=function(w){return w.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,$=!0){let H=0;if(w){let V=!1;if(ot!==null){let At=ot.texture.format;V=p.has(At)}if(V){let At=ot.texture.type,zt=g.has(At),Tt=O.getClearColor(),Ot=O.getClearAlpha(),qt=Tt.r,he=Tt.g,Me=Tt.b;zt?(y[0]=qt,y[1]=he,y[2]=Me,y[3]=Ot,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=qt,M[1]=he,M[2]=Me,M[3]=Ot,B.clearBufferiv(B.COLOR,0,M))}else H|=B.COLOR_BUFFER_BIT}F&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),P=w},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),O.dispose(),wt.dispose(),j.dispose(),Qt.dispose(),Xt.dispose(),I.dispose(),ut.dispose(),G.dispose(),Mt.dispose(),Zt.dispose(),at.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Gp),dt.removeEventListener("sessionend",Vp),nr.stop()};function jt(w){w.preventDefault(),pa("WebGLRenderer: Context Lost."),L=!0}function pe(){pa("WebGLRenderer: Context Restored."),L=!1;let w=Re.autoReset,F=St.enabled,$=St.autoUpdate,H=St.needsUpdate,V=St.type;ge(),Re.autoReset=w,St.enabled=F,St.autoUpdate=$,St.needsUpdate=H,St.type=V}function Lt(w){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ie(w){let F=w.target;F.removeEventListener("dispose",Ie),ln(F)}function ln(w){bs(w),Xt.remove(w)}function bs(w){let F=Xt.get(w).programs;F!==void 0&&(F.forEach(function($){at.releaseProgram($)}),w.isShaderMaterial&&at.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,$,H,V,At){F===null&&(F=fe);let zt=V.isMesh&&V.matrixWorld.determinantAffine()<0,Tt=fx(w,F,$,H,V);ct.setMaterial(H,zt);let Ot=$.index,qt=1;if(H.wireframe===!0){if(Ot=G.getWireframeAttribute($),Ot===void 0)return;qt=2}let he=$.drawRange,Me=$.attributes.position,kt=he.start*qt,Se=(he.start+he.count)*qt;At!==null&&(kt=Math.max(kt,At.start*qt),Se=Math.min(Se,(At.start+At.count)*qt)),Ot!==null?(kt=Math.max(kt,0),Se=Math.min(Se,Ot.count)):Me!=null&&(kt=Math.max(kt,0),Se=Math.min(Se,Me.count));let je=Se-kt;if(je<0||je===1/0)return;Mt.setup(V,H,Tt,$,Ot);let Oe,De=K;if(Ot!==null&&(Oe=E.get(Ot),De=bt,De.setIndex(Oe)),V.isMesh)H.wireframe===!0?(ct.setLineWidth(H.wireframeLinewidth*ve()),De.setMode(B.LINES)):De.setMode(B.TRIANGLES);else if(V.isLine){let Mn=H.linewidth;Mn===void 0&&(Mn=1),ct.setLineWidth(Mn*ve()),V.isLineSegments?De.setMode(B.LINES):V.isLineLoop?De.setMode(B.LINE_LOOP):De.setMode(B.LINE_STRIP)}else V.isPoints?De.setMode(B.POINTS):V.isSprite&&De.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))De.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Mn=V._multiDrawStarts,Ht=V._multiDrawCounts,Dn=V._multiDrawCount,Ce=Ot?E.get(Ot).bytesPerElement:1,ir=Xt.get(H).currentProgram.getUniforms();for(let Sn=0;Sn<Dn;Sn++)ir.setValue(B,"_gl_DrawID",Sn),De.render(Mn[Sn]/Ce,Ht[Sn])}else if(V.isInstancedMesh)De.renderInstances(kt,je,V.count);else if($.isInstancedBufferGeometry){let Mn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ht=Math.min($.instanceCount,Mn);De.renderInstances(kt,je,Ht)}else De.render(kt,je)};function Hp(w,F,$,H){P!==null&&w.isNodeMaterial&&P.setObject(H,w),ht===!0&&tt.setState(w,$,!1),w.transparent===!0&&w.side===Fn&&w.forceSinglePass===!1?(w.side=gn,w.needsUpdate=!0,$o(w,F,H),w.side=Os,w.needsUpdate=!0,$o(w,F,H),w.side=Fn):$o(w,F,H)}this.compile=function(w,F,$=null){$===null&&($=w),P!==null&&P.renderStart(w,F,$),T=j.get($),T.init(F),S.push(T),$.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),w!==$&&w.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),Nt=this.localClippingEnabled,ht=tt.init(this.clippingPlanes,Nt),ht===!0&&tt.setGlobalState(this.clippingPlanes,F),P!==null&&St.render(T.state.shadowsArray,$,F);let H=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let At=V.material;if(At)if(Array.isArray(At))for(let zt=0;zt<At.length;zt++){let Tt=At[zt];Hp(Tt,$,F,V),H.add(Tt)}else Hp(At,$,F,V),H.add(At)}),T=S.pop(),P!==null&&P.renderEnd(),H},this.compileAsync=function(w,F,$=null){let H=this.compile(w,F,$);return new Promise(V=>{function At(){if(H.forEach(function(zt){let Ot=Xt.get(zt).currentProgram;(Ot===void 0||Ot.isReady())&&H.delete(zt)}),H.size===0){V(w);return}setTimeout(At,10)}Rt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Wu=null;function ux(w){Wu&&Wu(w)}function Gp(){nr.stop()}function Vp(){nr.start()}let nr=new q0;nr.setAnimationLoop(ux),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(w){Wu=w,dt.setAnimationLoop(w),w===null?nr.stop():nr.start()},dt.addEventListener("sessionstart",Gp),dt.addEventListener("sessionend",Vp),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(w,F);let $=dt.enabled===!0&&dt.isPresenting===!0,H=R!==null&&(ot===null||$)&&R.begin(A,ot);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(F),F=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,F,ot),T=j.get(w,S.length),T.init(F),T.state.textureUnits=Qt.getTextureUnits(),S.push(T),yt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?xt.setFromArrayCamera(F):it.setFromProjectionMatrix(yt,di,F.reversedDepth),Nt=this.localClippingEnabled,ht=tt.init(this.clippingPlanes,Nt),b=wt.get(w,x.length),b.init(),x.push(b),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let zt=A.xr.getDepthSensingMesh();zt!==null&&Xu(zt,F,-1/0,A.sortObjects)}Xu(w,F,0,A.sortObjects),b.finish(),P!==null&&P.updateLights(T.state.lightsArray),A.sortObjects===!0&&b.sort(mt,ce),me=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,me&&O.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),ht===!0&&tt.beginShadows();let V=T.state.shadowsArray;if(St.render(V,w,F),ht===!0&&tt.endShadows(),(H&&R.hasRenderPass())===!1){let zt=b.opaque,Tt=b.transmissive;if(T.setupLights(),F.isArrayCamera){let Ot=F.cameras;if(Tt.length>0)for(let qt=0,he=Ot.length;qt<he;qt++){let Me=Ot[qt];Xp(zt,Tt,w,Me)}me&&O.render(w);for(let qt=0,he=Ot.length;qt<he;qt++){let Me=Ot[qt];Wp(b,w,Me,Me.viewport)}}else Tt.length>0&&Xp(zt,Tt,w,F),me&&O.render(w),Wp(b,w,F)}ot!==null&&z===0&&(Qt.updateMultisampleRenderTarget(ot),Qt.updateRenderTargetMipmap(ot)),H&&R.end(A),w.isScene===!0&&w.onAfterRender(A,w,F),Mt.resetDefaultState(),X=-1,Q=null,S.pop(),S.length>0?(T=S[S.length-1],Qt.setTextureUnits(T.state.textureUnits),ht===!0&&tt.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,P!==null&&P.renderEnd()};function Xu(w,F,$,H){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let zt=F.isArrayCamera?xt:it;if(!w.frustumCulled||w.intersectsFrustum(zt)){H&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(yt);let Tt=ut.update(w),Ot=w.material;Ot.visible&&b.push(w,Tt,Ot,$,Gt.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let zt=F.isArrayCamera?xt:it;if(!w.frustumCulled||w.intersectsFrustum(zt)){let Tt=ut.update(w),Ot=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Gt.copy(Tt.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(yt)),Array.isArray(Ot)){let qt=Tt.groups;for(let he=0,Me=qt.length;he<Me;he++){let kt=qt[he],Se=Ot[kt.materialIndex];Se&&Se.visible&&b.push(w,Tt,Se,$,Gt.z,kt,F)}}else Ot.visible&&b.push(w,Tt,Ot,$,Gt.z,null,F)}}}let At=w.children;for(let zt=0,Tt=At.length;zt<Tt;zt++)Xu(At[zt],F,$,H)}function Wp(w,F,$,H){let{opaque:V,transmissive:At,transparent:zt}=w;T.setupLightsView($),ht===!0&&tt.setGlobalState(A.clippingPlanes,$),H&&ct.viewport(et.copy(H)),V.length>0&&kl(V,F,$),At.length>0&&kl(At,F,$),zt.length>0&&kl(zt,F,$),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Xp(w,F,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let kt=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new sn(1,1,{generateMipmaps:!0,type:kt?_n:Wn,minFilter:hs,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let At=T.state.transmissionRenderTarget[H.id],zt=H.viewport||et;At.setSize(zt.z*A.transmissionResolutionScale,zt.w*A.transmissionResolutionScale);let Tt=A.getRenderTarget(),Ot=A.getActiveCubeFace(),qt=A.getActiveMipmapLevel();A.setRenderTarget(At),A.getClearColor(Z),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),me&&O.render($);let he=A.toneMapping;A.toneMapping=zi;let Me=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),ht===!0&&tt.setGlobalState(A.clippingPlanes,H),kl(w,$,H),Qt.updateMultisampleRenderTarget(At),Qt.updateRenderTargetMipmap(At),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Se=0,je=F.length;Se<je;Se++){let Oe=F[Se],{object:De,geometry:Mn,material:Ht,group:Dn}=Oe;if(Ht.side===Fn&&De.layers.test(H.layers)){let Ce=Ht.side;Ht.side=gn,Ht.needsUpdate=!0,qp(De,$,H,Mn,Ht,Dn),Ht.side=Ce,Ht.needsUpdate=!0,kt=!0}}kt===!0&&(Qt.updateMultisampleRenderTarget(At),Qt.updateRenderTargetMipmap(At))}A.setRenderTarget(Tt,Ot,qt),A.setClearColor(Z,ft),Me!==void 0&&(H.viewport=Me),A.toneMapping=he}function kl(w,F,$){let H=F.isScene===!0?F.overrideMaterial:null;for(let V=0,At=w.length;V<At;V++){let zt=w[V],{object:Tt,geometry:Ot,group:qt}=zt,he=zt.material;he.allowOverride===!0&&H!==null&&(he=H),Tt.layers.test($.layers)&&qp(Tt,F,$,Ot,he,qt)}}function qp(w,F,$,H,V,At){P!==null&&V.isNodeMaterial&&P.setObject(w,V),w.onBeforeRender(A,F,$,H,V,At),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(A,F,$,H,w,At),V.transparent===!0&&V.side===Fn&&V.forceSinglePass===!1?(V.side=gn,V.needsUpdate=!0,A.renderBufferDirect($,F,H,V,w,At),V.side=Os,V.needsUpdate=!0,A.renderBufferDirect($,F,H,V,w,At),V.side=Fn):A.renderBufferDirect($,F,H,V,w,At),w.onAfterRender(A,F,$,H,V,At)}function Yp(w){let F=0;for(let $ of w)$.texture!==null&&F++;return F}function $o(w,F,$){F.isScene!==!0&&(F=fe);let H=Xt.get(w),V=T.state.lights,At=T.state.shadowsArray,zt=V.state.version,Tt=at.getParameters(w,V.state,At,F,$,T.state.lightProbeGridArray),Ot=at.getProgramCacheKey(Tt),qt=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let he=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=I.get(w.envMap||H.environment,he),H.envMapRotation=H.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",Ie),qt=new Map,H.programs=qt,H.programVariants=new Map);let Me=qt.get(Ot);if(Me!==void 0){if(H.currentProgram===Me&&H.lightsStateVersion===zt)return Zp(w,Tt),Me}else Tt.uniforms=at.getUniforms(w),P!==null&&w.isNodeMaterial&&P.build(w,$,Tt),w.onBeforeCompile(Tt,A),Me=at.acquireProgram(Tt,Ot),qt.set(Ot,Me),H.uniforms=Tt.uniforms;let kt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=tt.uniform),Zp(w,Tt),H.needsLights=mx(w),H.lightsStateVersion=zt,H.needsLights&&(kt.ambientLightColor.value=V.state.ambient,kt.lightProbe.value=V.state.probe,kt.sunLights.value=V.state.sun,kt.sunLightShadows.value=V.state.sunShadow,kt.directionalLights.value=V.state.directional,kt.directionalLightShadows.value=V.state.directionalShadow,kt.spotLights.value=V.state.spot,kt.spotLightShadows.value=V.state.spotShadow,kt.rectAreaLights.value=V.state.rectArea,kt.ltc_1.value=V.state.rectAreaLTC1,kt.ltc_2.value=V.state.rectAreaLTC2,kt.pointLights.value=V.state.point,kt.pointLightShadows.value=V.state.pointShadow,kt.hemisphereLights.value=V.state.hemi,kt.sunShadowMatrix.value=V.state.sunShadowMatrix,kt.sunShadowCascade.value=V.state.sunShadowCascade,kt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,kt.spotLightMatrix.value=V.state.spotLightMatrix,kt.spotLightMap.value=V.state.spotLightMap,kt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Yp(T.state.lightProbeGridArray),H.currentProgram=Me,H.uniformsList=null,Me}function dx(w,F,$,H,V){let At=Xt.get(w),zt=At.currentProgram.id+","+H+","+V,Tt=At.programVariants.get(zt);return Tt===void 0?(Tt=$o(w,F,$),At.programVariants.set(zt,Tt)):(At.currentProgram=Tt,At.uniformsList=null,At.outputColorSpace=H,At.toneMapping=V),Tt}function $p(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Ao.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Zp(w,F){let $=Xt.get(w);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function fx(w,F,$,H,V){F.isScene!==!0&&(F=fe),Qt.resetTextureUnits();let At=F.fog,zt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,Tt=ot===null?A.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:xe.workingColorSpace,Ot=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,qt=I.get(H.envMap||zt,Ot),he=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Me=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),kt=!!$.morphAttributes.position,Se=!!$.morphAttributes.normal,je=!!$.morphAttributes.color,Oe=zi;H.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Oe=A.toneMapping);let De=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Mn=De!==void 0?De.length:0,Ht=Xt.get(H),Dn=T.state.lights;if(ht===!0&&(Nt===!0||w!==Q)){let ze=w===Q&&H.id===X;tt.setState(H,w,ze)}let Ce=!1,ir=!1;H.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Dn.state.version||V.isBatchedMesh&&Ht.batching===!1||!V.isBatchedMesh&&Ht.batching===!0||V.isBatchedMesh&&Ht.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ht.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ht.instancing===!1||!V.isInstancedMesh&&Ht.instancing===!0||V.isSkinnedMesh&&Ht.skinning===!1||!V.isSkinnedMesh&&Ht.skinning===!0||V.isInstancedMesh&&Ht.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ht.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ht.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ht.instancingMorph===!1&&V.morphTexture!==null||Ht.envMap!==qt||H.fog===!0&&Ht.fog!==At||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==tt.numPlanes||Ht.numIntersection!==tt.numIntersection)||Ht.vertexAlphas!==he||Ht.vertexTangents!==Me||Ht.morphTargets!==kt||Ht.morphNormals!==Se||Ht.morphColors!==je||Ht.morphTargetsCount!==Mn||Ht.numLightProbeGrids!==Yp(T.state.lightProbeGridArray)?Ce=!0:(Ht.outputColorSpace!==Tt||Ht.toneMapping!==Oe)&&(ir=!0):(Ce=!0,Ht.__version=H.version);let Sn=Ht.currentProgram;(Ce===!0||ir===!0)&&(Sn=ir===!0?dx(H,F,V,Tt,Oe):$o(H,F,V),P&&H.isNodeMaterial&&P.onUpdateProgram(H,Sn,Ht));let Hl=!1,Ts=!1,sr=!1,Te=Sn.getUniforms(),mn=Ht.uniforms;if(ct.useProgram(Sn.program)&&(Hl=!0,Ts=!0,sr=!0),H.id!==X&&(X=H.id,Ts=!0),Hl||Q!==w){ct.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Te.setValue(B,"projectionMatrix",w.projectionMatrix),Te.setValue(B,"viewMatrix",w.matrixWorldInverse);let cn=Te.map.cameraPosition;cn!==void 0&&cn.setValue(B,ae.setFromMatrixPosition(w.matrixWorld)),Vt.logarithmicDepthBuffer&&Te.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Te.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,Ts=!0,sr=!0)}if(Ht.needsLights&&(Dn.state.sunShadowMap.length>0&&Te.setValue(B,"sunShadowMap",Dn.state.sunShadowMap,Qt),Dn.state.directionalShadowMap.length>0&&Te.setValue(B,"directionalShadowMap",Dn.state.directionalShadowMap,Qt),Dn.state.spotShadowMap.length>0&&Te.setValue(B,"spotShadowMap",Dn.state.spotShadowMap,Qt),Dn.state.pointShadowMap.length>0&&Te.setValue(B,"pointShadowMap",Dn.state.pointShadowMap,Qt)),V.isSkinnedMesh){Te.setOptional(B,V,"bindMatrix"),Te.setOptional(B,V,"bindMatrixInverse");let ze=V.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Te.setValue(B,"boneTexture",ze.boneTexture,Qt))}V.isBatchedMesh&&(Te.setOptional(B,V,"batchingTexture"),Te.setValue(B,"batchingTexture",V._matricesTexture,Qt),Te.setOptional(B,V,"batchingIdTexture"),Te.setValue(B,"batchingIdTexture",V._indirectTexture,Qt),Te.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&Te.setValue(B,"batchingColorTexture",V._colorsTexture,Qt));let Si=$.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&nt.update(V,$,Sn),(Ts||Ht.receiveShadow!==V.receiveShadow)&&(Ht.receiveShadow=V.receiveShadow,Te.setValue(B,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(mn.envMapIntensity.value=F.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=Ab()),Ts){if(Te.setValue(B,"toneMappingExposure",A.toneMappingExposure),Ht.needsLights&&px(mn,sr),At&&H.fog===!0&&vt.refreshFogUniforms(mn,At),vt.refreshMaterialUniforms(mn,H,J,_t,T.state.transmissionRenderTarget[w.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let ze=v,cn=0;for(let Zi of T.state.lightProbeGridArray)Zi.texture!==null&&(ze.textures[cn]=Zi.texture,ze.min[cn]=Zi.boundingBox.min,ze.max[cn]=Zi.boundingBox.max,ze.resolution[cn]=Zi.resolution,cn++);for(let Zi in ze)ze[Zi].length=cn;mn.probesSH.value=ze.textures,mn.probesMin.value=ze.min,mn.probesMax.value=ze.max,mn.probesResolution.value=ze.resolution}Ao.upload(B,$p(Ht),mn,Qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ao.upload(B,$p(Ht),mn,Qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Te.setValue(B,"center",V.center),Te.setValue(B,"modelViewMatrix",V.modelViewMatrix),Te.setValue(B,"normalMatrix",V.normalMatrix),Te.setValue(B,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let ze=H.uniformsGroups;for(let cn=0,Zi=ze.length;cn<Zi;cn++){let Kp=ze[cn];Zt.update(Kp,Sn),Zt.bind(Kp,Sn)}}return Sn}function px(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function mx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(w,F,$){let H=Xt.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Xt.get(w.texture).__webglTexture=F,Xt.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let $=Xt.get(w);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,$=0){ot=w,k=F,z=$;let H=null,V=!1,At=!1;if(w){let Tt=Xt.get(w);if(Tt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(B.FRAMEBUFFER,Tt.__webglFramebuffer),et.copy(w.viewport),Pt.copy(w.scissor),Wt=w.scissorTest,ct.viewport(et),ct.scissor(Pt),ct.setScissorTest(Wt),X=-1;return}else if(Tt.__webglFramebuffer===void 0)Qt.setupRenderTarget(w);else if(Tt.__hasExternalTextures)Qt.rebindTextures(w,Xt.get(w.texture).__webglTexture,Xt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let he=w.depthTexture;if(Tt.__boundDepthTexture!==he){if(he!==null&&Xt.has(he)&&(w.width!==he.image.width||w.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(w)}}let Ot=w.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(At=!0);let qt=Xt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[F])?H=qt[F][$]:H=qt[F],V=!0):w.samples>0&&Qt.useMultisampledRTT(w)===!1?H=Xt.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?H=qt[$]:H=qt,et.copy(w.viewport),Pt.copy(w.scissor),Wt=w.scissorTest}else et.copy(Ct).multiplyScalar(J).floor(),Pt.copy(Kt).multiplyScalar(J).floor(),Wt=$t;if($!==0&&(H=N),ct.bindFramebuffer(B.FRAMEBUFFER,H)&&ct.drawBuffers(w,H),ct.viewport(et),ct.scissor(Pt),ct.setScissorTest(Wt),V){let Tt=Xt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,$)}else if(At){let Tt=F;for(let Ot=0;Ot<w.textures.length;Ot++){let qt=Xt.get(w.textures[Ot]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ot,qt.__webglTexture,$,Tt)}}else if(w!==null&&$!==0){let Tt=Xt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tt.__webglTexture,$)}X=-1};function Jp(w){let F=Xt.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Vt.textureFormatReadable(w.format),F.__typeReadable=Vt.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,$,H,V,At,zt,Tt=0){if(!(w&&w.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Ot=Ot[zt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){ct.bindFramebuffer(B.FRAMEBUFFER,Ot);try{let qt=w.textures[Tt],he=qt.format,Me=qt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);let kt=Jp(qt);if(kt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-H&&$>=0&&$<=w.height-V&&B.readPixels(F,$,H,V,gt.convert(he),gt.convert(Me),At)}finally{let qt=ot!==null?Xt.get(ot).__webglFramebuffer:null;ct.bindFramebuffer(B.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(w,F,$,H,V,At,zt,Tt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Ot=Ot[zt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(F>=0&&F<=w.width-H&&$>=0&&$<=w.height-V){ct.bindFramebuffer(B.FRAMEBUFFER,Ot);let qt=w.textures[Tt],he=qt.format,Me=qt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);let kt=Jp(qt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Se),B.bufferData(B.PIXEL_PACK_BUFFER,At.byteLength,B.STREAM_READ),B.readPixels(F,$,H,V,gt.convert(he),gt.convert(Me),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let je=ot!==null?Xt.get(ot).__webglFramebuffer:null;ct.bindFramebuffer(B.FRAMEBUFFER,je);let Oe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await m0(B,Oe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Se),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,At),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Se),B.deleteSync(Oe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,$=0){let H=Math.pow(2,-$),V=Math.floor(w.image.width*H),At=Math.floor(w.image.height*H),zt=F!==null?F.x:0,Tt=F!==null?F.y:0;Qt.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,zt,Tt,V,At),ct.unbindTexture()},this.copyTextureToTexture=function(w,F,$=null,H=null,V=0,At=0){let zt,Tt,Ot,qt,he,Me,kt,Se,je,Oe=w.isCompressedTexture?w.mipmaps[At]:w.image;if($!==null)zt=$.max.x-$.min.x,Tt=$.max.y-$.min.y,Ot=$.isBox3?$.max.z-$.min.z:1,qt=$.min.x,he=$.min.y,Me=$.isBox3?$.min.z:0;else{let Te=Math.pow(2,-V);zt=Math.floor(Oe.width*Te),Tt=Math.floor(Oe.height*Te),w.isDataArrayTexture?Ot=Oe.depth:w.isData3DTexture?Ot=Math.floor(Oe.depth*Te):Ot=1,qt=0,he=0,Me=0}H!==null?(kt=H.x,Se=H.y,je=H.z):(kt=0,Se=0,je=0);let De=gt.convert(F.format),Mn=gt.convert(F.type),Ht;F.isData3DTexture?(Qt.setTexture3D(F,0),Ht=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Qt.setTexture2DArray(F,0),Ht=B.TEXTURE_2D_ARRAY):(Qt.setTexture2D(F,0),Ht=B.TEXTURE_2D),ct.activeTexture(B.TEXTURE0),ct.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),ct.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ct.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let Dn=ct.getParameter(B.UNPACK_ROW_LENGTH),Ce=ct.getParameter(B.UNPACK_IMAGE_HEIGHT),ir=ct.getParameter(B.UNPACK_SKIP_PIXELS),Sn=ct.getParameter(B.UNPACK_SKIP_ROWS),Hl=ct.getParameter(B.UNPACK_SKIP_IMAGES);ct.pixelStorei(B.UNPACK_ROW_LENGTH,Oe.width),ct.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Oe.height),ct.pixelStorei(B.UNPACK_SKIP_PIXELS,qt),ct.pixelStorei(B.UNPACK_SKIP_ROWS,he),ct.pixelStorei(B.UNPACK_SKIP_IMAGES,Me);let Ts=w.isDataArrayTexture||w.isData3DTexture,sr=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Te=Xt.get(w),mn=Xt.get(F),Si=Xt.get(Te.__renderTarget),ze=Xt.get(mn.__renderTarget);ct.bindFramebuffer(B.READ_FRAMEBUFFER,Si.__webglFramebuffer),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let cn=0;cn<Ot;cn++)Ts&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.get(w).__webglTexture,V,Me+cn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.get(F).__webglTexture,At,je+cn)),B.blitFramebuffer(qt,he,qt+zt,he+Tt,kt,Se,kt+zt,Se+Tt,B.DEPTH_BUFFER_BIT,B.NEAREST);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Xt.has(w)){let Te=Xt.get(w),mn=Xt.get(F);ct.bindFramebuffer(B.READ_FRAMEBUFFER,C),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let Si=0;Si<Ot;Si++)Ts?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.__webglTexture,V,Me+Si):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,V),sr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mn.__webglTexture,At,je+Si):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mn.__webglTexture,At),V!==0?B.blitFramebuffer(qt,he,qt+zt,he+Tt,kt,Se,kt+zt,Se+Tt,B.COLOR_BUFFER_BIT,B.NEAREST):sr?B.copyTexSubImage3D(Ht,At,kt,Se,je+Si,qt,he,zt,Tt):B.copyTexSubImage2D(Ht,At,kt,Se,qt,he,zt,Tt);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else sr?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Ht,At,kt,Se,je,zt,Tt,Ot,De,Mn,Oe.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Ht,At,kt,Se,je,zt,Tt,Ot,De,Oe.data):B.texSubImage3D(Ht,At,kt,Se,je,zt,Tt,Ot,De,Mn,Oe):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,At,kt,Se,zt,Tt,De,Mn,Oe.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,At,kt,Se,Oe.width,Oe.height,De,Oe.data):B.texSubImage2D(B.TEXTURE_2D,At,kt,Se,zt,Tt,De,Mn,Oe);ct.pixelStorei(B.UNPACK_ROW_LENGTH,Dn),ct.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ce),ct.pixelStorei(B.UNPACK_SKIP_PIXELS,ir),ct.pixelStorei(B.UNPACK_SKIP_ROWS,Sn),ct.pixelStorei(B.UNPACK_SKIP_IMAGES,Hl),At===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Ht),ct.unbindTexture()},this.initRenderTarget=function(w){Xt.get(w).__webglFramebuffer===void 0&&Qt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Qt.setTextureCube(w,0):w.isData3DTexture?Qt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Qt.setTexture2DArray(w,0):Qt.setTexture2D(w,0),ct.unbindTexture()},this.resetState=function(){k=0,z=0,ot=null,ct.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};function ms(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function ug(i,t){i.prototype=Object.create(t.prototype),i.prototype.constructor=i,i.__proto__=t}var $n={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},pl={duration:.5,overwrite:!1,delay:0},wf,xn,Be,yi=1e8,Le=1/yi,xf=Math.PI*2,Rb=xf/4,Cb=0,dg=Math.sqrt,Pb=Math.cos,Ib=Math.sin,an=function(t){return typeof t=="string"},qe=function(t){return typeof t=="function"},_s=function(t){return typeof t=="number"},jh=function(t){return typeof t>"u"},Wi=function(t){return typeof t=="object"},Yn=function(t){return t!==!1},Af=function(){return typeof window<"u"},Gh=function(t){return qe(t)||an(t)},fg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Rn=Array.isArray,Lb=/random\([^)]+\)/g,Db=/,\s*/g,ig=/(?:-?\.?\d|\.)+/gi,Rf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,wr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,uf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Cf=/[+-]=-?[.\d]+/,Nb=/[^,'"\[\]\s]+/gi,Ob=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ve,Gi,yf,Pf,ri={},qh={},pg,mg=function(t){return(qh=Io(t,ri))&&Cn},tu=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},ml=function(t,e){return!e&&console.warn(t)},gg=function(t,e){return t&&(ri[t]=e)&&qh&&(qh[t]=e)||ri},gl=function(){return 0},Ub={suppressEvents:!0,isStart:!0,kill:!1},Vh={suppressEvents:!0,kill:!1},Fb={suppressEvents:!0},If={},zs=[],vf={},_g,Xn={},df={},sg=30,Wh=[],Lf="",Df=function(t){var e=t[0],n,s;if(Wi(e)||qe(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(s=Wh.length;s--&&!Wh[s].targetTest(e););n=Wh[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new Ff(t[s],n)))||t.splice(s,1);return t},ks=function(t){return t._gsap||Df(vi(t))[0]._gsap},Nf=function(t,e,n){return(n=t[e])&&qe(n)?t[e]():jh(n)&&t.getAttribute&&t.getAttribute(e)||n},Bn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ye=function(t){return Math.round(t*1e5)/1e5||0},Ge=function(t){return Math.round(t*1e7)/1e7||0},Ar=function(t,e){var n=e.charAt(0),s=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+s:n==="-"?t-s:n==="*"?t*s:t/s},Bb=function(t,e){for(var n=e.length,s=0;t.indexOf(e[s])<0&&++s<n;);return s<n},Yh=function(){var t=zs.length,e=zs.slice(0),n,s;for(vf={},zs.length=0,n=0;n<t;n++)s=e[n],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},Of=function(t){return!!(t._initted||t._startAt||t.add)},xg=function(t,e,n,s){zs.length&&!xn&&Yh(),t.render(e,n,s||!!(xn&&e<0&&Of(t))),zs.length&&!xn&&Yh()},yg=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Nb).length<2?e:an(t)?t.trim():t},vg=function(t){return t},oi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},zb=function(t){return function(e,n){for(var s in n)s in e||s==="duration"&&t||s==="ease"||(e[s]=n[s])}},Io=function(t,e){for(var n in e)t[n]=e[n];return t},rg=function i(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Wi(e[n])?i(t[n]||(t[n]={}),e[n]):e[n]);return t},$h=function(t,e){var n={},s;for(s in t)s in e||(n[s]=t[s]);return n},ul=function(t){var e=t.parent||Ve,n=t.keyframes?zb(Rn(t.keyframes)):oi;if(Yn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},kb=function(t,e){for(var n=t.length,s=n===e.length;s&&n--&&t[n]===e[n];);return n<0},Mg=function(t,e,n,s,r){n===void 0&&(n="_first"),s===void 0&&(s="_last");var o=t[s],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[s]=e,e._prev=o,e.parent=e._dp=t,e},eu=function(t,e,n,s){n===void 0&&(n="_first"),s===void 0&&(s="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[s]===e&&(t[s]=r),e._next=e._prev=e.parent=null},Hs=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},br=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Hb=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Mf=function(t,e,n,s){return t._startAt&&(xn?t._startAt.revert(Vh):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,s))},Gb=function i(t){return!t||t._ts&&i(t.parent)},og=function(t){return t._repeat?Lo(t._tTime,t=t.duration()+t._rDelay)*t:0},Lo=function(t,e){var n=Math.floor(t=Ge(t/e));return t&&n===t?n-1:n},Zh=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},nu=function(t){return t._end=Ge(t._start+(t._tDur/Math.abs(t._ts||t._rts||Le)||0))},iu=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Ge(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),nu(t),n._dirty||br(n,t)),t},Sg=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Zh(t.rawTime(),e),(!e._dur||vl(0,e.totalDuration(),n)-e._tTime>Le)&&e.render(n,!0)),br(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Le}},Vi=function(t,e,n,s){return e.parent&&Hs(e),e._start=Ge((_s(n)?n:!n&&Jh(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Ve?xi(t,n,e):t._time)+e._delay),e._end=Ge(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Mg(t,e,"_first","_last",t._sort?"_start":0),Jh(e)||(t._recent=e),s||Sg(t,e),t._ts<0&&iu(t,t._tTime),t},bg=function(t,e){return(ri.ScrollTrigger||tu("scrollTrigger",e))&&ri.ScrollTrigger.create(e,t)},Tg=function(t,e,n,s,r){if(kf(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!xn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&_g!==qn.frame)return zs.push(t),t._lazy=[r,s],1},Vb=function i(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||i(e))},Jh=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Wb=function(t,e,n,s){var r=t.ratio,o=e<0||!e&&(!t._start&&Vb(t)&&!(!t._initted&&Jh(t))||(t._ts<0||t._dp._ts<0)&&!Jh(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=vl(0,t._tDur,e),h=Lo(l,a),t._yoyo&&h&1&&(o=1-o),h!==Lo(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||xn||s||t._zTime===Le||!e&&t._zTime){if(!t._initted&&Tg(t,e,s,n,l))return;for(u=t._zTime,t._zTime=e||(n?Le:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Mf(t,e,n,!0),t._onUpdate&&!n&&si(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&si(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Hs(t,1),!n&&!xn&&(si(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Xb=function(t,e,n){var s;if(n>e)for(s=t._first;s&&s._start<=n;){if(s.data==="isPause"&&s._start>e)return s;s=s._next}else for(s=t._last;s&&s._start>=n;){if(s.data==="isPause"&&s._start<e)return s;s=s._prev}},Do=function(t,e,n,s){var r=t._repeat,o=Ge(e)||0,a=t._tTime/t._tDur;return a&&!s&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Ge(o*(r+1)+t._rDelay*r):o,a>0&&!s&&iu(t,t._tTime=t._tDur*a),t.parent&&nu(t),n||br(t.parent,t),t},ag=function(t){return t instanceof An?br(t):Do(t,t._dur)},qb={_start:0,endTime:gl,totalDuration:gl},xi=function i(t,e,n){var s=t.labels,r=t._recent||qb,o=t.duration()>=yi?r.endTime(!1):t._dur,a,l,c;return an(e)&&(isNaN(e)||e in s)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in s||(s[e]=o),s[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Rn(n)?n[0]:n).totalDuration()),a>1?i(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},dl=function(t,e,n){var s=_s(e[1]),r=(s?2:1)+(t<2?0:1),o=e[r],a,l;if(s&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Yn(l.vars.inherit)&&l.parent;o.immediateRender=Yn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new Qe(e[0],o,e[r+1])},Gs=function(t,e){return t||t===0?e(t):e},vl=function(t,e,n){return n<t?t:n>e?e:n},yn=function(t,e){return!an(t)||!(e=Ob.exec(t))?"":e[1]},Yb=function(t,e,n){return Gs(n,function(s){return vl(t,e,s)})},Sf=[].slice,Eg=function(t,e){return t&&Wi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Wi(t[0]))&&!t.nodeType&&t!==Gi},$b=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(s){var r;return an(s)&&!e||Eg(s,1)?(r=n).push.apply(r,vi(s)):n.push(s)})||n},vi=function(t,e,n){return Be&&!e&&Be.selector?Be.selector(t):an(t)&&!n&&(yf||!No())?Sf.call((e||Pf).querySelectorAll(t),0):Rn(t)?$b(t,n):Eg(t)?Sf.call(t,0):t?[t]:[]},bf=function(t){return t=vi(t)[0]||ml("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return vi(e,n.querySelectorAll?n:n===t?ml("Invalid scope")||Pf.createElement("div"):t)}},wg=function(t){return t.sort(function(){return .5-Math.random()})},Ag=function(t){if(qe(t))return t;var e=Wi(t)?t:{each:t},n=Tr(e.ease),s=e.from||0,r=parseFloat(e.base)||0,o={},a=s>0&&s<1,l=isNaN(s)||a,c=e.axis,h=s,u=s;return an(s)?h=u={center:.5,edges:.5,end:1}[s]||0:!a&&l&&(h=s[0],u=s[1]),function(d,f,m){var _=(m||e).length,p=o[_],g,y,M,v,b,T,x,S,R;if(!p){if(R=e.grid==="auto"?0:(e.grid||[1,yi])[1],!R){for(x=-yi;x<(x=m[R++].getBoundingClientRect().left)&&R<_;);R<_&&R--}for(p=o[_]=[],g=l?Math.min(R,_)*h-.5:s%R,y=R===yi?0:l?_*u/R-.5:s/R|0,x=0,S=yi,T=0;T<_;T++)M=T%R-g,v=y-(T/R|0),p[T]=b=c?Math.abs(c==="y"?v:M):dg(M*M+v*v),b>x&&(x=b),b<S&&(S=b);s==="random"&&wg(p),p.max=x-S,p.min=S,p.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(R>_?_-1:c?c==="y"?_/R:R:Math.max(R,_/R))||0)*(s==="edges"?-1:1),p.b=_<0?r-_:r,p.u=yn(e.amount||e.each)||0,n=n&&_<0?aT(n):n}return _=(p[d]-p.min)/p.max||0,Ge(p.b+(n?n(_):_)*p.v)+p.u}},Tf=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var s=Ge(Math.round(parseFloat(n)/t)*t*e);return(s-s%1)/e+(_s(n)?0:yn(n))}},Rg=function(t,e){var n=Rn(t),s,r;return!n&&Wi(t)&&(s=n=t.radius||yi,t.values?(t=vi(t.values),(r=!_s(t[0]))&&(s*=s)):t=Tf(t.increment)),Gs(e,n?qe(t)?function(o){return r=t(o),Math.abs(r-o)<=s?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=yi,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!s||c<=s?t[h]:o,r||h===o||_s(o)?h:h+yn(o)}:Tf(t))},Cg=function(t,e,n,s){return Gs(Rn(t)?!e:n===!0?!!(n=0):!s,function(){return Rn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(s=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*s)/s})},Zb=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(s){return e.reduce(function(r,o){return o(r)},s)}},Jb=function(t,e){return function(n){return t(parseFloat(n))+(e||yn(n))}},Kb=function(t,e,n){return Ig(t,e,0,1,n)},Pg=function(t,e,n){return Gs(n,function(s){return t[~~e(s)]})},Qb=function i(t,e,n){var s=e-t;return Rn(t)?Pg(t,i(0,t.length),e):Gs(n,function(r){return(s+(r-t)%s)%s+t})},jb=function i(t,e,n){var s=e-t,r=s*2;return Rn(t)?Pg(t,i(0,t.length-1),e):Gs(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>s?r-o:o)})},Oo=function(t){return t.replace(Lb,function(e){var n=e.indexOf("[")+1,s=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Db);return Cg(n?s:+s[0],n?0:+s[1],+s[2]||1e-5)})},Ig=function(t,e,n,s,r){var o=e-t,a=s-n;return Gs(r,function(l){return n+((l-t)/o*a||0)})},tT=function i(t,e,n,s){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var o=an(t),a={},l,c,h,u,d;if(n===!0&&(s=1)&&(n=null),o)t={p:t},e={p:e};else if(Rn(t)&&!Rn(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(i(t[c-1],t[c]));u--,r=function(m){m*=u;var _=Math.min(d,~~m);return h[_](m-_)},n=e}else s||(t=Io(Rn(t)?[]:{},t));if(!h){for(l in e)Bf.call(a,t,l,"get",e[l]);r=function(m){return Vf(m,a)||(o?t.p:t)}}}return Gs(n,r)},lg=function(t,e,n){var s=t.labels,r=yi,o,a,l;for(o in s)a=s[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},si=function(t,e,n){var s=t.vars,r=s[e],o=Be,a=t._ctx,l,c,h;if(r)return l=s[e+"Params"],c=s.callbackScope||t,n&&zs.length&&Yh(),a&&(Be=a),h=l?r.apply(c,l):r.call(c),Be=o,h},cl=function(t){return Hs(t),t.scrollTrigger&&t.scrollTrigger.kill(!!xn),t.progress()<1&&si(t,"onInterrupt"),t},Po,Lg=[],Dg=function(t){if(t)if(t=!t.name&&t.default||t,Af()||t.headless){var e=t.name,n=qe(t),s=e&&!n&&t.init?function(){this._props=[]}:t,r={init:gl,render:Vf,add:Bf,kill:_T,modifier:gT,rawVars:0},o={targetTest:0,get:0,getSetter:su,aliases:{},register:0};if(No(),t!==s){if(Xn[e])return;oi(s,oi($h(t,r),o)),Io(s.prototype,Io(r,$h(t,o))),Xn[s.prop=e]=s,t.targetTest&&(Wh.push(s),If[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}gg(e,s),t.register&&t.register(Cn,s,zn)}else Lg.push(t)},Ne=255,hl={aqua:[0,Ne,Ne],lime:[0,Ne,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ne],navy:[0,0,128],white:[Ne,Ne,Ne],olive:[128,128,0],yellow:[Ne,Ne,0],orange:[Ne,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ne,0,0],pink:[Ne,192,203],cyan:[0,Ne,Ne],transparent:[Ne,Ne,Ne,0]},ff=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Ne+.5|0},Ng=function(t,e,n){var s=t?_s(t)?[t>>16,t>>8&Ne,t&Ne]:0:hl.black,r,o,a,l,c,h,u,d,f,m;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),hl[t])s=hl[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&Ne,s&Ne,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&Ne,t&Ne]}else if(t.substr(0,3)==="hsl"){if(s=m=t.match(ig),!e)l=+s[0]%360/360,c=+s[1]/100,h=+s[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,s.length>3&&(s[3]*=1),s[0]=ff(l+1/3,r,o),s[1]=ff(l,r,o),s[2]=ff(l-1/3,r,o);else if(~t.indexOf("="))return s=t.match(Rf),n&&s.length<4&&(s[3]=1),s}else s=t.match(ig)||hl.transparent;s=s.map(Number)}return e&&!m&&(r=s[0]/Ne,o=s[1]/Ne,a=s[2]/Ne,u=Math.max(r,o,a),d=Math.min(r,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(o-a)/f+(o<a?6:0):u===o?(a-r)/f+2:(r-o)/f+4,l*=60),s[0]=~~(l+.5),s[1]=~~(c*100+.5),s[2]=~~(h*100+.5)),n&&s.length<4&&(s[3]=1),s},Og=function(t){var e=[],n=[],s=-1;return t.split(gs).forEach(function(r){var o=r.match(wr)||[];e.push.apply(e,o),n.push(s+=o.length+1)}),e.c=n,e},cg=function(t,e,n){var s="",r=(t+s).match(gs),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return t;if(r=r.map(function(d){return(d=Ng(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=Og(t),l=n.c,l.join(s)!==h.c.join(s)))for(c=t.replace(gs,"1").split(wr),u=c.length-1;a<u;a++)s+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(gs),u=c.length-1;a<u;a++)s+=c[a]+r[a];return s+c[u]},gs=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in hl)i+="|"+t+"\\b";return new RegExp(i+")","gi")})(),eT=/hsl[a]?\(/,Uf=function(t){var e=t.join(" "),n;if(gs.lastIndex=0,gs.test(e))return n=eT.test(e),t[1]=cg(t[1],n),t[0]=cg(t[0],n,Og(t[1])),!0},_l,qn=(function(){var i=Date.now,t=500,e=33,n=i(),s=n,r=1e3/240,o=r,a=[],l,c,h,u,d,f,m=function _(p){var g=i()-s,y=p===!0,M,v,b,T;if((g>t||g<0)&&(n+=g-e),s+=g,b=s-n,M=b-o,(M>0||y)&&(T=++u.frame,d=b-u.time*1e3,u.time=b=b/1e3,o+=M+(M>=r?0:r-M),v=1),y||(l=c(_)),v)for(f=0;f<a.length;f++)a[f](b,d,T,p)};return u={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){pg&&(!yf&&Af()&&(Gi=yf=window,Pf=Gi.document||{},ri.gsap=Cn,(Gi.gsapVersions||(Gi.gsapVersions=[])).push(Cn.version),mg(qh||Gi.GreenSockGlobals||!Gi.gsap&&Gi||{}),Lg.forEach(Dg)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(p){return setTimeout(p,o-u.time*1e3+1|0)},_l=1,m(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),_l=0,c=gl},lagSmoothing:function(p,g){t=p||1/0,e=Math.min(g||33,t)},fps:function(p){r=1e3/(p||240),o=u.time*1e3+r},add:function(p,g,y){var M=g?function(v,b,T,x){p(v,b,T,x),u.remove(M)}:p;return u.remove(p),a[y?"unshift":"push"](M),No(),M},remove:function(p,g){~(g=a.indexOf(p))&&a.splice(g,1)&&f>=g&&f--},_listeners:a},u})(),No=function(){return!_l&&qn.wake()},be={},nT=/^[\d.\-M][\d.\-,\s]/,iT=/["']/g,sT=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),s=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[s]=isNaN(c)?c.replace(iT,"").trim():+c,s=l.substr(a+1).trim();return e},rT=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),s=t.indexOf("(",e);return t.substring(e,~s&&s<n?t.indexOf(")",n+1):n)},oT=function(t){var e=(t+"").split("("),n=be[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[sT(e[1])]:rT(t).split(",").map(yg)):be._CE&&nT.test(t)?be._CE("",t):n},aT=function(t){return function(e){return 1-t(1-e)}},Tr=function(t,e){return t&&(qe(t)?t:be[t]||oT(t))||e},Rr=function(t,e,n,s){n===void 0&&(n=function(l){return 1-e(1-l)}),s===void 0&&(s=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:s},o;return Bn(t,function(a){be[a]=ri[a]=r,be[o=a.toLowerCase()]=n;for(var l in r)be[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=be[a+"."+l]=r[l]}),r},Ug=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},pf=function i(t,e,n){var s=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/xf*(Math.asin(1/s)||0),a=function(h){return h===1?1:s*Math.pow(2,-10*h)*Ib((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Ug(a);return r=xf/r,l.config=function(c,h){return i(t,c,h)},l},mf=function i(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},s=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:Ug(n);return s.config=function(r){return i(t,r)},s};Bn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,t){var e=t<5?t+1:t;Rr(i+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});be.Linear.easeNone=be.none=be.Linear.easeIn;Rr("Elastic",pf("in"),pf("out"),pf());(function(i,t){var e=1/t,n=2*e,s=2.5*e,r=function(a){return a<e?i*a*a:a<n?i*Math.pow(a-1.5/t,2)+.75:a<s?i*(a-=2.25/t)*a+.9375:i*Math.pow(a-2.625/t,2)+.984375};Rr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Rr("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});Rr("Circ",function(i){return-(dg(1-i*i)-1)});Rr("Sine",function(i){return i===1?1:-Pb(i*Rb)+1});Rr("Back",mf("in"),mf("out"),mf());be.SteppedEase=be.steps=ri.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,s=t+(e?0:1),r=e?1:0,o=1-Le;return function(a){return((s*vl(0,o,a)|0)+r)*n}}};pl.ease=be["quad.out"];Bn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return Lf+=i+","+i+"Params,"});var Ff=function(t,e){this.id=Cb++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Nf,this.set=e?e.getSetter:su},xl=(function(){function i(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Do(this,+e.duration,1,1),this.data=e.data,Be&&(this._ctx=Be,Be.data.push(this)),_l||qn.wake()}var t=i.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Do(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,s){if(No(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(iu(this,n),!r._dp||r.parent||Sg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Vi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===Le||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),xg(this,n,s)),this},t.time=function(n,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+og(this))%(this._dur+this._rDelay)||(n?this._dur:0),s):this._time},t.totalProgress=function(n,s){return arguments.length?this.totalTime(this.totalDuration()*n,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+og(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,s){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,s):this._repeat?Lo(this._tTime,r)+1:1},t.timeScale=function(n,s){if(!arguments.length)return this._rts===-Le?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Zh(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Le?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(vl(-Math.abs(this._delay),a,r),s!==!1),nu(this),Hb(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{No(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Le,o;if(r)for(this._tTime-=Le,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=s+Le){r=!1;break}o=o._next}this.totalTime(s,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Ge(n);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&Vi(s,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Yn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var s=this.parent||this._dp;return s?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Zh(s.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Fb);var s=xn;return xn=n,Of(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),xn=s,this},t.globalTime=function(n){for(var s=this,r=arguments.length?n:s.rawTime();s;)r=s._start+r/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,ag(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var s=this._time;return this._rDelay=n,ag(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,s){return this.totalTime(xi(this,n),Yn(s))},t.restart=function(n,s){return this.play().totalTime(n?-this._delay:0,Yn(s)),this._dur||(this._zTime=-Le),this},t.play=function(n,s){return n!=null&&this.seek(n,s),this.reversed(!1).paused(!1)},t.reverse=function(n,s){return n!=null&&this.seek(n||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(n,s){return n!=null&&this.seek(n,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Le:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Le,this},t.isActive=function(){var n=this.parent||this._dp,s=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=s&&r<this.endTime(!0)-Le)},t.eventCallback=function(n,s,r){var o=this.vars;return arguments.length>1?(s?(o[n]=s,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=s)):delete o[n],this):o[n]},t.then=function(n){var s=this,r=s._prom;return new Promise(function(o){var a=qe(n)?n:vg,l=function(){var h=s.then;s.then=null,r&&r(),qe(a)&&(a=a(s))&&(a.then||a===s)&&(s.then=h),o(a),s.then=h};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?l():s._prom=l})},t.kill=function(){cl(this)},i})();oi(xl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Le,_prom:0,_ps:!1,_rts:1});var An=(function(i){ug(t,i);function t(n,s){var r;return n===void 0&&(n={}),r=i.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Yn(n.sortChildren),Ve&&Vi(n.parent||Ve,ms(r),s),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&bg(ms(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(s,r,o){return dl(0,arguments,this),this},e.from=function(s,r,o){return dl(1,arguments,this),this},e.fromTo=function(s,r,o,a){return dl(2,arguments,this),this},e.set=function(s,r,o){return r.duration=0,r.parent=this,ul(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Qe(s,r,xi(this,o),1),this},e.call=function(s,r,o){return Vi(this,Qe.delayedCall(0,s,r),o)},e.staggerTo=function(s,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Qe(s,o,xi(this,l)),this},e.staggerFrom=function(s,r,o,a,l,c,h){return o.runBackwards=1,ul(o).immediateRender=Yn(o.immediateRender),this.staggerTo(s,r,o,a,l,c,h)},e.staggerFromTo=function(s,r,o,a,l,c,h,u){return a.startAt=o,ul(a).immediateRender=Yn(a.immediateRender),this.staggerTo(s,r,a,l,c,h,u)},e.render=function(s,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=s<=0?0:Ge(s),u=this._zTime<0!=s<0&&(this._initted||!c),d,f,m,_,p,g,y,M,v,b,T,x;if(this!==Ve&&h>l&&s>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,s+=this._time-a),d=h,v=this._start,M=this._ts,g=!M,u&&(c||(a=this._zTime),(s||!r)&&(this._zTime=s)),this._repeat){if(T=this._yoyo,p=c+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(p*100+s,r,o);if(d=Ge(h%p),h===l?(_=this._repeat,d=c):(b=Ge(h/p),_=~~b,_&&_===b&&(d=c,_--),d>c&&(d=c)),b=Lo(this._tTime,p),!a&&this._tTime&&b!==_&&this._tTime-b*p-this._dur<=0&&(b=_),T&&_&1&&(d=c-d,x=1),_!==b&&!this._lock){var S=T&&b&1,R=S===(T&&_&1);if(_<b&&(S=!S),a=S?0:h%c?c:h,this._lock=1,this.render(a||(x?0:Ge(_*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&si(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,b=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,R&&(this._lock=2,a=S?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Xb(this,Ge(a),Ge(d)),y&&(h-=d-(d=y._start))),this._tTime=h,this._time=d,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,a=0),!a&&h&&c&&!r&&!b&&(si(this,"onStart"),this._tTime!==h))return this;if(d>=a&&s>=0)for(f=this._first;f;){if(m=f._next,(f._act||d>=f._start)&&f._ts&&y!==f){if(f.parent!==this)return this.render(s,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!g){y=0,m&&(h+=this._zTime=-Le);break}}f=m}else{f=this._last;for(var A=s<0?s:d;f;){if(m=f._prev,(f._act||A<=f._end)&&f._ts&&y!==f){if(f.parent!==this)return this.render(s,r,o);if(f.render(f._ts>0?(A-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(A-f._start)*f._ts,r,o||xn&&Of(f)),d!==this._time||!this._ts&&!g){y=0,m&&(h+=this._zTime=A?-Le:Le);break}}f=m}}if(y&&!r&&(this.pause(),y.render(d>=a?0:-Le)._zTime=d>=a?1:-1,this._ts))return this._start=v,nu(this),this.render(s,r,o);this._onUpdate&&!r&&si(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(v===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((s||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Hs(this,1),!r&&!(s<0&&!a)&&(h||a||!l)&&(si(this,h===l&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(s,r){var o=this;if(_s(r)||(r=xi(this,r,s)),!(s instanceof xl)){if(Rn(s))return s.forEach(function(a){return o.add(a,r)}),this;if(an(s))return this.addLabel(s,r);if(qe(s))s=Qe.delayedCall(0,s);else return this}return this!==s?Vi(this,s,r):this},e.getChildren=function(s,r,o,a){s===void 0&&(s=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-yi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Qe?r&&l.push(c):(o&&l.push(c),s&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(s){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===s)return r[o]},e.remove=function(s){return an(s)?this.removeLabel(s):qe(s)?this.killTweensOf(s):(s.parent===this&&eu(this,s),s===this._recent&&(this._recent=this._last),br(this))},e.totalTime=function(s,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ge(qn.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),i.prototype.totalTime.call(this,s,r),this._forcing=0,this):this._tTime},e.addLabel=function(s,r){return this.labels[s]=xi(this,r),this},e.removeLabel=function(s){return delete this.labels[s],this},e.addPause=function(s,r,o){var a=Qe.delayedCall(0,r||gl,o);return a.data="isPause",this._hasPause=1,Vi(this,a,xi(this,s))},e.removePause=function(s){var r=this._first;for(s=xi(this,s);r;)r._start===s&&r.data==="isPause"&&Hs(r),r=r._next},e.killTweensOf=function(s,r,o){for(var a=this.getTweensOf(s,o),l=a.length;l--;)Bs!==a[l]&&a[l].kill(s,r);return this},e.getTweensOf=function(s,r){for(var o=[],a=vi(s),l=this._first,c=_s(r),h;l;)l instanceof Qe?Bb(l._targets,a)&&(c?(!Bs||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(s,r){r=r||{};var o=this,a=xi(o,s),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,m=Qe.to(o,oi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Le,onStart:function(){if(o.pause(),!f){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&Do(m,p,0,1).render(m._time,!0,!0),f=1}h&&h.apply(m,u||[])}},r));return d?m.render(0):m},e.tweenFromTo=function(s,r,o){return this.tweenTo(r,oi({startAt:{time:xi(this,s)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(s){return s===void 0&&(s=this._time),lg(this,xi(this,s))},e.previousLabel=function(s){return s===void 0&&(s=this._time),lg(this,xi(this,s),1)},e.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+Le)},e.shiftChildren=function(s,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(s=Ge(s);a;)a._start>=o&&(a._start+=s,a._end+=s),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=s);return br(this)},e.invalidate=function(s){var r=this._first;for(this._lock=0;r;)r.invalidate(s),r=r._next;return i.prototype.invalidate.call(this,s)},e.clear=function(s){s===void 0&&(s=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),br(this)},e.totalDuration=function(s){var r=0,o=this,a=o._last,l=yi,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-s:s));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Vi(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=Ge(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Do(o,o===Ve&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(s){if(Ve._ts&&(xg(Ve,Zh(s,Ve)),_g=qn.frame),qn.frame>=sg){sg+=$n.autoSleep||120;var r=Ve._first;if((!r||!r._ts)&&$n.autoSleep&&qn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||qn.sleep()}}},t})(xl);oi(An.prototype,{_lock:0,_hasPause:0,_forcing:0});var lT=function(t,e,n,s,r,o,a){var l=new zn(this._pt,t,e,0,1,Gf,null,r),c=0,h=0,u,d,f,m,_,p,g,y;for(l.b=n,l.e=s,n+="",s+="",(g=~s.indexOf("random("))&&(s=Oo(s)),o&&(y=[n,s],o(y,t,e),n=y[0],s=y[1]),d=n.match(uf)||[];u=uf.exec(s);)m=u[0],_=s.substring(c,u.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),m!==d[h++]&&(p=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:p,c:m.charAt(1)==="="?Ar(p,m)-p:parseFloat(m)-p,m:f&&f<4?Math.round:0},c=uf.lastIndex);return l.c=c<s.length?s.substring(c,s.length):"",l.fp=a,(Cf.test(s)||g)&&(l.e=0),this._pt=l,l},Bf=function(t,e,n,s,r,o,a,l,c,h){qe(s)&&(s=s(r||0,t,o));var u=t[e],d=n!=="get"?n:qe(u)?c?t[e.indexOf("set")||!qe(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=qe(u)?c?fT:Bg:Hf,m;if(an(s)&&(~s.indexOf("random(")&&(s=Oo(s)),s.charAt(1)==="="&&(m=Ar(d,s)+(yn(d)||0),(m||m===0)&&(s=m))),!h||d!==s||Ef)return!isNaN(d*s)&&s!==""?(m=new zn(this._pt,t,e,+d||0,s-(d||0),typeof u=="boolean"?mT:zg,0,f),c&&(m.fp=c),a&&m.modifier(a,this,t),this._pt=m):(!u&&!(e in t)&&tu(e,s),lT.call(this,t,e,d,s,f,l||$n.stringFilter,c))},cT=function(t,e,n,s,r){if(qe(t)&&(t=fl(t,r,e,n,s)),!Wi(t)||t.style&&t.nodeType||Rn(t)||fg(t))return an(t)?fl(t,r,e,n,s):t;var o={},a;for(a in t)o[a]=fl(t[a],r,e,n,s);return o},zf=function(t,e,n,s,r,o){var a,l,c,h;if(Xn[t]&&(a=new Xn[t]).init(r,a.rawVars?e[t]:cT(e[t],s,r,o,n),n,s,o)!==!1&&(n._pt=l=new zn(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==Po))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Bs,Ef,kf=function i(t,e,n){var s=t.vars,r=s.ease,o=s.startAt,a=s.immediateRender,l=s.lazy,c=s.onUpdate,h=s.runBackwards,u=s.yoyoEase,d=s.keyframes,f=s.autoRevert,m=t._dur,_=t._startAt,p=t._targets,g=t.parent,y=g&&g.data==="nested"?g.vars.targets:p,M=t._overwrite==="auto"&&!wf,v=t.timeline,b=s.easeReverse||u,T,x,S,R,A,L,P,N,C,U,k,z,ot;if(v&&(!d||!r)&&(r="none"),t._ease=Tr(r,pl.ease),t._rEase=b&&(Tr(b)||t._ease),t._from=!v&&!!s.runBackwards,t._from&&(t.ratio=1),!v||d&&!s.stagger){if(N=p[0]?ks(p[0]).harness:0,z=N&&s[N.prop],T=$h(s,If),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!f?_.render(-1,!0):_.revert(h&&m?Vh:Ub),_._lazy=0),o){if(Hs(t._startAt=Qe.set(p,oi({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&Yn(l),startAt:null,delay:0,onUpdate:c&&function(){return si(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(xn||!a&&!f)&&t._startAt.revert(Vh),a&&m&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&m&&!_){if(e&&(a=!1),S=oi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&Yn(l),immediateRender:a,stagger:0,parent:g},T),z&&(S[N.prop]=z),Hs(t._startAt=Qe.set(p,S)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(xn?t._startAt.revert(Vh):t._startAt.render(-1,!0)),t._zTime=e,!a)i(t._startAt,Le,Le);else if(!e)return}for(t._pt=t._ptCache=0,l=m&&Yn(l)||l&&!m,x=0;x<p.length;x++){if(A=p[x],P=A._gsap||Df(p)[x]._gsap,t._ptLookup[x]=U={},vf[P.id]&&zs.length&&Yh(),k=y===p?x:y.indexOf(A),N&&(C=new N).init(A,z||T,t,k,y)!==!1&&(t._pt=R=new zn(t._pt,A,C.name,0,1,C.render,C,0,C.priority),C._props.forEach(function(X){U[X]=R}),C.priority&&(L=1)),!N||z)for(S in T)Xn[S]&&(C=zf(S,T,t,k,A,y))?C.priority&&(L=1):U[S]=R=Bf.call(t,A,S,"get",T[S],k,y,0,s.stringFilter);t._op&&t._op[x]&&t.kill(A,t._op[x]),M&&t._pt&&(Bs=t,Ve.killTweensOf(A,U,t.globalTime(e)),ot=!t.parent,Bs=0),t._pt&&l&&(vf[P.id]=1)}L&&Wf(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!ot,d&&e<=0&&v.render(yi,!0,!0)},hT=function(t,e,n,s,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Ef=1,t.vars[e]="+=0",kf(t,a),Ef=0,l?ml(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(s||s===0)&&!r?s:h.s+(s||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=Ye(n)+yn(u.e)),u.b&&(u.b=h.s+yn(u.b))},uT=function(t,e){var n=t[0]?ks(t[0]).harness:0,s=n&&n.aliases,r,o,a,l;if(!s)return e;r=Io({},e);for(o in s)if(o in r)for(l=s[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},dT=function(t,e,n,s){var r=e.ease||s||"power1.inOut",o,a;if(Rn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},fl=function(t,e,n,s,r){return qe(t)?t.call(e,n,s,r):an(t)&&~t.indexOf("random(")?Oo(t):t},Kh=Lf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Fg={};Bn(Kh+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return Fg[i]=1});Kh=Kh.split(",");var Qe=(function(i){ug(t,i);function t(n,s,r,o){var a;typeof s=="number"&&(r.duration=s,s=r,r=null),a=i.call(this,o?s:ul(s))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,m=l.keyframes,_=l.defaults,p=l.scrollTrigger,g=s.parent||Ve,y=(Rn(n)||fg(n)?_s(n[0]):"length"in s)?[n]:vi(n),M,v,b,T,x,S,R,A;if(a._targets=y.length?Df(y):ml("GSAP target "+n+" not found. https://gsap.com",!$n.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,m||d||Gh(c)||Gh(h)){s=a.vars;var L=s.easeReverse||s.yoyoEase;if(M=a.timeline=new An({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:y}),M.kill(),M.parent=M._dp=ms(a),M._start=0,d||Gh(c)||Gh(h)){if(T=y.length,R=d&&Ag(d),Wi(d))for(x in d)~Kh.indexOf(x)&&(A||(A={}),A[x]=d[x]);for(v=0;v<T;v++)b=$h(s,Fg),b.stagger=0,L&&(b.easeReverse=L),A&&Io(b,A),S=y[v],b.duration=+fl(c,ms(a),v,S,y),b.delay=(+fl(h,ms(a),v,S,y)||0)-a._delay,!d&&T===1&&b.delay&&(a._delay=h=b.delay,a._start+=h,b.delay=0),M.to(S,b,R?R(v,S,y):0),M._ease=be.none;M.duration()?c=h=0:a.timeline=0}else if(m){ul(oi(M.vars.defaults,{ease:"none"})),M._ease=Tr(m.ease||s.ease||"none");var P=0,N,C,U;if(Rn(m))m.forEach(function(k){return M.to(y,k,">")}),M.duration();else{b={};for(x in m)x==="ease"||x==="easeEach"||dT(x,m[x],b,m.easeEach);for(x in b)for(N=b[x].sort(function(k,z){return k.t-z.t}),P=0,v=0;v<N.length;v++)C=N[v],U={ease:C.e,duration:(C.t-(v?N[v-1].t:0))/100*c},U[x]=C.v,M.to(y,U,P),P+=U.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||a.duration(c=M.duration())}else a.timeline=0;return f===!0&&!wf&&(Bs=ms(a),Ve.killTweensOf(y),Bs=0),Vi(g,ms(a),r),s.reversed&&a.reverse(),s.paused&&a.paused(!0),(u||!c&&!m&&a._start===Ge(g._time)&&Yn(u)&&Gb(ms(a))&&g.data!=="nested")&&(a._tTime=-Le,a.render(Math.max(0,-h)||0)),p&&bg(ms(a),p),a}var e=t.prototype;return e.render=function(s,r,o){var a=this._time,l=this._tDur,c=this._dur,h=s<0,u=s>l-Le&&!h?l:s<Le?0:s,d,f,m,_,p,g,y,M;if(!c)Wb(this,s,r,o);else if(u!==this._tTime||!s||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,M=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+s,r,o);if(d=Ge(u%_),u===l?(m=this._repeat,d=c):(p=Ge(u/_),m=~~p,m&&m===p?(d=c,m--):d>c&&(d=c)),g=this._yoyo&&m&1,g&&(d=c-d),p=Lo(this._tTime,_),d===a&&!o&&this._initted&&m===p)return this._tTime=u,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(Ge(_*m),!0).invalidate()._lock=0)}if(!this._initted){if(Tg(this,h?s:d,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(s,r,o)}if(this._rEase){var v=d<a;if(v!==this._inv){var b=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(v?-1:1)/b:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(d/c);if(this._from&&(this.ratio=y=1-y),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!p&&(si(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(y,f.d),f=f._next;M&&M.render(s<0?s:M._dur*M._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=s),this._onUpdate&&!r&&(h&&Mf(this,s,r,o),si(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!r&&this.parent&&si(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&Mf(this,s,!0,!0),(s||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Hs(this,1),!r&&!(h&&!a)&&(u||a||g)&&(si(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),i.prototype.invalidate.call(this,s)},e.resetTo=function(s,r,o,a,l){_l||qn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||kf(this,c),h=this._ease(c/this._dur),hT(this,s,r,o,a,h,c,l)?this.resetTo(s,r,o,a,1):(iu(this,0),this.parent||Mg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(s,r){if(r===void 0&&(r="all"),!s&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?cl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!xn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(s,r,Bs&&Bs.vars.overwrite!==!0)._first||cl(this),this.parent&&o!==this.timeline.totalDuration()&&Do(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=s?vi(s):a,c=this._ptLookup,h=this._pt,u,d,f,m,_,p,g;if((!r||r==="all")&&kb(a,l))return r==="all"&&(this._pt=0),cl(this);for(u=this._op=this._op||[],r!=="all"&&(an(r)&&(_={},Bn(r,function(y){return _[y]=1}),r=_),r=uT(a,r)),g=a.length;g--;)if(~l.indexOf(a[g])){d=c[g],r==="all"?(u[g]=r,m=d,f={}):(f=u[g]=u[g]||{},m=r);for(_ in m)p=d&&d[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&eu(this,p,"_pt"),delete d[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&h&&cl(this),this},t.to=function(s,r){return new t(s,r,arguments[2])},t.from=function(s,r){return dl(1,arguments)},t.delayedCall=function(s,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(s,r,o){return dl(2,arguments)},t.set=function(s,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(s,r)},t.killTweensOf=function(s,r,o){return Ve.killTweensOf(s,r,o)},t})(xl);oi(Qe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Bn("staggerTo,staggerFrom,staggerFromTo",function(i){Qe[i]=function(){var t=new An,e=Sf.call(arguments,0);return e.splice(i==="staggerFromTo"?5:4,0,0),t[i].apply(t,e)}});var Hf=function(t,e,n){return t[e]=n},Bg=function(t,e,n){return t[e](n)},fT=function(t,e,n,s){return t[e](s.fp,n)},pT=function(t,e,n){return t.setAttribute(e,n)},su=function(t,e){return qe(t[e])?Bg:jh(t[e])&&t.setAttribute?pT:Hf},zg=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},mT=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Gf=function(t,e){var n=e._pt,s="";if(!t&&e.b)s=e.b;else if(t===1&&e.e)s=e.e;else{for(;n;)s=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+s,n=n._next;s+=e.c}e.set(e.t,e.p,s,e)},Vf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},gT=function(t,e,n,s){for(var r=this._pt,o;r;)o=r._next,r.p===s&&r.modifier(t,e,n),r=o},_T=function(t){for(var e=this._pt,n,s;e;)s=e._next,e.p===t&&!e.op||e.op===t?eu(this,e,"_pt"):e.dep||(n=1),e=s;return!n},xT=function(t,e,n,s){s.mSet(t,e,s.m.call(s.tween,n,s.mt),s)},Wf=function(t){for(var e=t._pt,n,s,r,o;e;){for(n=e._next,s=r;s&&s.pr>e.pr;)s=s._next;(e._prev=s?s._prev:o)?e._prev._next=e:r=e,(e._next=s)?s._prev=e:o=e,e=n}t._pt=r},zn=(function(){function i(e,n,s,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=s,this.r=a||zg,this.d=l||this,this.set=c||Hf,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=i.prototype;return t.modifier=function(n,s,r){this.mSet=this.mSet||this.set,this.set=xT,this.m=n,this.mt=r,this.tween=s},i})();Bn(Lf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return If[i]=1});ri.TweenMax=ri.TweenLite=Qe;ri.TimelineLite=ri.TimelineMax=An;Ve=new An({sortChildren:!1,defaults:pl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});$n.stringFilter=Uf;var Er=[],Xh={},yT=[],hg=0,vT=0,gf=function(t){return(Xh[t]||yT).map(function(e){return e()})},yl=function(){var t=Date.now(),e=[];t-hg>2&&(gf("matchMediaInit"),Er.forEach(function(n){var s=n.queries,r=n.conditions,o,a,l,c;for(a in s)o=Gi.matchMedia(s[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),gf("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(s){return n.add(null,s)})}),hg=t,gf("matchMedia"))},kg=(function(){function i(e,n){this.selector=n&&bf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=vT++,e&&this.add(e)}var t=i.prototype;return t.add=function(n,s,r){qe(n)&&(r=s,s=n,n=qe);var o=this,a=function(){var c=Be,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=bf(r)),Be=o,u=s.apply(o,arguments),qe(u)&&o._r.push(u),Be=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===qe?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var s=Be;Be=null,n(this),Be=s},t.getTweens=function(){var n=[];return this.data.forEach(function(s){return s instanceof i?n.push.apply(n,s.getTweens()):s instanceof Qe&&!(s.parent&&s.parent.data==="nested")&&n.push(s)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,s){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof An?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Qe)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),s){for(var o=Er.length;o--;)Er[o].id===this.id&&Er.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(yl):a.removeEventListener("change",yl)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},i})(),MT=(function(){function i(e){this.contexts=[],this.scope=e,Be&&Be.data.push(this)}var t=i.prototype;return t.add=function(n,s,r){Wi(n)||(n={matches:n});var o=new kg(0,r||this.scope),a=o.conditions={},l,c,h;Be&&!o.selector&&(o.selector=Be.selector),this.contexts.push(o),s=o.add("onMatch",s),o.queries=n;for(c in n)c==="all"?h=1:(l=Gi.matchMedia(n[c]),l&&(Er.indexOf(o)<0&&Er.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(yl):l.addEventListener("change",yl),(o._mqs||(o._mqs=[])).push(l)));return h&&s(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(s){return s.kill(n,!0)})},i})(),Qh={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(s){return Dg(s)})},timeline:function(t){return new An(t)},getTweensOf:function(t,e){return Ve.getTweensOf(t,e)},getProperty:function(t,e,n,s){an(t)&&(t=vi(t)[0]);var r=ks(t||{}).get,o=n?vg:yg;return n==="native"&&(n=""),t&&(e?o((Xn[e]&&Xn[e].get||r)(t,e,n,s)):function(a,l,c){return o((Xn[a]&&Xn[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=vi(t),t.length>1){var s=t.map(function(h){return Cn.quickSetter(h,e,n)}),r=s.length;return function(h){for(var u=r;u--;)s[u](h)}}t=t[0]||{};var o=Xn[e],a=ks(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;Po._pt=0,u.init(t,n?h+n:h,Po,0,[t]),u.render(1,u),Po._pt&&Vf(1,Po)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var s,r=Cn.to(t,oi((s={},s[e]="+=0.1",s.paused=!0,s.stagger=0,s),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Ve.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Tr(t.ease,pl.ease)),rg(pl,t||{})},config:function(t){return rg($n,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,s=t.plugins,r=t.defaults,o=t.extendTimeline;(s||"").split(",").forEach(function(a){return a&&!Xn[a]&&!ri[a]&&ml(e+" effect requires "+a+" plugin.")}),df[e]=function(a,l,c){return n(vi(a),oi(l||{},r),c)},o&&(An.prototype[e]=function(a,l,c){return this.add(df[e](a,Wi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){be[t]=Tr(e)},parseEase:function(t,e){return arguments.length?Tr(t,e):be},getById:function(t){return Ve.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new An(t),s,r;for(n.smoothChildTiming=Yn(t.smoothChildTiming),Ve.remove(n),n._dp=0,n._time=n._tTime=Ve._time,s=Ve._first;s;)r=s._next,(e||!(!s._dur&&s instanceof Qe&&s.vars.onComplete===s._targets[0]))&&Vi(n,s,s._start-s._delay),s=r;return Vi(Ve,n,0),n},context:function(t,e){return t?new kg(t,e):Be},matchMedia:function(t){return new MT(t)},matchMediaRefresh:function(){return Er.forEach(function(t){var e=t.conditions,n,s;for(s in e)e[s]&&(e[s]=!1,n=1);n&&t.revert()})||yl()},addEventListener:function(t,e){var n=Xh[t]||(Xh[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Xh[t],s=n&&n.indexOf(e);s>=0&&n.splice(s,1)},utils:{wrap:Qb,wrapYoyo:jb,distribute:Ag,random:Cg,snap:Rg,normalize:Kb,getUnit:yn,clamp:Yb,splitColor:Ng,toArray:vi,selector:bf,mapRange:Ig,pipe:Zb,unitize:Jb,interpolate:tT,shuffle:wg},install:mg,effects:df,ticker:qn,updateRoot:An.updateRoot,plugins:Xn,globalTimeline:Ve,core:{PropTween:zn,globals:gg,Tween:Qe,Timeline:An,Animation:xl,getCache:ks,_removeLinkedListItem:eu,reverting:function(){return xn},context:function(t){return t&&Be&&(Be.data.push(t),t._ctx=Be),Be},suppressOverwrites:function(t){return wf=t}}};Bn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Qh[i]=Qe[i]});qn.add(An.updateRoot);Po=Qh.to({},{duration:0});var ST=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},bT=function(t,e){var n=t._targets,s,r,o;for(s in e)for(r=n.length;r--;)o=t._ptLookup[r][s],o&&(o=o.d)&&(o._pt&&(o=ST(o,s)),o&&o.modifier&&o.modifier(e[s],t,n[r],s))},_f=function(t,e){return{name:t,headless:1,rawVars:1,init:function(s,r,o){o._onInit=function(a){var l,c;if(an(r)&&(l={},Bn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}bT(a,r)}}}},Cn=Qh.registerPlugin({name:"attr",init:function(t,e,n,s,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],s,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)xn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},_f("roundProps",Tf),_f("modifiers"),_f("snap",Rg))||Qh;Qe.version=An.version=Cn.version="3.15.1";pg=1;Af()&&No();var TT=be.Power0,ET=be.Power1,wT=be.Power2,AT=be.Power3,RT=be.Power4,CT=be.Linear,PT=be.Quad,IT=be.Cubic,LT=be.Quart,DT=be.Quint,NT=be.Strong,OT=be.Elastic,UT=be.Back,FT=be.SteppedEase,BT=be.Bounce,zT=be.Sine,kT=be.Expo,HT=be.Circ;var Hg,Vs,Fo,Jf,Lr,GT,Gg,Kf,VT=function(){return typeof window<"u"},ys={},Ir=180/Math.PI,Bo=Math.PI/180,Uo=Math.atan2,Vg=1e8,Qf=/([A-Z])/g,WT=/(left|right|width|margin|padding|x)/i,XT=/[\s,\(]\S/,Xi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},qf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},qT=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},YT=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},$T=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},ZT=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Kg=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Qg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},JT=function(t,e,n){return t.style[e]=n},KT=function(t,e,n){return t.style.setProperty(e,n)},QT=function(t,e,n){return t._gsap[e]=n},jT=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},tE=function(t,e,n,s,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},eE=function(t,e,n,s,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},We="transform",Zn=We+"Origin",nE=function i(t,e){var n=this,s=this.target,r=s.style,o=s._gsap;if(t in ys&&r){if(this.tfm=this.tfm||{},t!=="transform")t=Xi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=xs(s,a)}):this.tfm[t]=o.x?o[t]:xs(s,t),t===Zn&&(this.tfm.zOrigin=o.zOrigin);else return Xi.transform.split(",").forEach(function(a){return i.call(n,a,e)});if(this.props.indexOf(We)>=0)return;o.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(Zn,e,"")),t=We}(r||e)&&this.props.push(t,e,r[t])},jg=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},iE=function(){var t=this.props,e=this.target,n=e.style,s=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Qf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)s[o]=this.tfm[o];s.svg&&(s.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=Kf(),(!r||!r.isStart)&&!n[We]&&(jg(n),s.zOrigin&&n[Zn]&&(n[Zn]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},t_=function(t,e){var n={target:t,props:[],revert:iE,save:nE};return t._gsap||Cn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(s){return n.save(s)}),n},e_,Yf=function(t,e){var n=Vs.createElementNS?Vs.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Vs.createElement(t);return n&&n.style?n:Vs.createElement(t)},ai=function i(t,e,n){var s=getComputedStyle(t);return s[e]||s.getPropertyValue(e.replace(Qf,"-$1").toLowerCase())||s.getPropertyValue(e)||!n&&i(t,zo(e)||e,1)||""},Wg="O,Moz,ms,Ms,Webkit".split(","),zo=function(t,e,n){var s=e||Lr,r=s.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Wg[o]+t in r););return o<0?null:(o===3?"ms":o>=0?Wg[o]:"")+t},$f=function(){VT()&&window.document&&(Hg=window,Vs=Hg.document,Fo=Vs.documentElement,Lr=Yf("div")||{style:{}},GT=Yf("div"),We=zo(We),Zn=We+"Origin",Lr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",e_=!!zo("perspective"),Kf=Cn.core.reverting,Jf=1)},Xg=function(t){var e=t.ownerSVGElement,n=Yf("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=t.cloneNode(!0),r;s.style.display="block",n.appendChild(s),Fo.appendChild(n);try{r=s.getBBox()}catch{}return n.removeChild(s),Fo.removeChild(n),r},qg=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},n_=function(t){var e,n;try{e=t.getBBox()}catch{e=Xg(t),n=1}return e&&(e.width||e.height)||n||(e=Xg(t)),e&&!e.width&&!e.x&&!e.y?{x:+qg(t,["x","cx","x1"])||0,y:+qg(t,["y","cy","y1"])||0,width:0,height:0}:e},i_=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&n_(t))},Xs=function(t,e){if(e){var n=t.style,s;e in ys&&e!==Zn&&(e=We),n.removeProperty?(s=e.substr(0,2),(s==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(s==="--"?e:e.replace(Qf,"-$1").toLowerCase())):n.removeAttribute(e)}},Ws=function(t,e,n,s,r,o){var a=new zn(t._pt,e,n,0,1,o?Qg:Kg);return t._pt=a,a.b=s,a.e=r,t._props.push(n),a},Yg={deg:1,rad:1,turn:1},sE={grid:1,flex:1},qs=function i(t,e,n,s){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Lr.style,l=WT.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=s==="px",f=s==="%",m,_,p,g;if(s===o||!r||Yg[s]||Yg[o])return r;if(o!=="px"&&!d&&(r=i(t,e,n,"px")),g=t.getCTM&&i_(t),(f||o==="%")&&(ys[e]||~e.indexOf("adius")))return m=g?t.getBBox()[l?"width":"height"]:t[h],Ye(f?r/m*u:r/100*m);if(a[l?"width":"height"]=u+(d?o:s),_=s!=="rem"&&~e.indexOf("adius")||s==="em"&&t.appendChild&&!c?t:t.parentNode,g&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===Vs||!_.appendChild)&&(_=Vs.body),p=_._gsap,p&&f&&p.width&&l&&p.time===qn.time&&!p.uncache)return Ye(r/p.width*u);if(f&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=u+s,m=t[h],y?t.style[e]=y:Xs(t,e)}else(f||o==="%")&&!sE[ai(_,"display")]&&(a.position=ai(t,"position")),_===t&&(a.position="static"),_.appendChild(Lr),m=Lr[h],_.removeChild(Lr),a.position="absolute";return l&&f&&(p=ks(_),p.time=qn.time,p.width=_[h]),Ye(d?m*r/u:m&&r?u/m*r:0)},xs=function(t,e,n,s){var r;return Jf||$f(),e in Xi&&e!=="transform"&&(e=Xi[e],~e.indexOf(",")&&(e=e.split(",")[0])),ys[e]&&e!=="transform"?(r=bl(t,s),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:ou(ai(t,Zn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||s||~(r+"").indexOf("calc("))&&(r=ru[e]&&ru[e](t,e,n)||ai(t,e)||Nf(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?qs(t,e,r,n)+n:r},rE=function(t,e,n,s){if(!n||n==="none"){var r=zo(e,t,1),o=r&&ai(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=ai(t,"borderTopColor"))}var a=new zn(this._pt,t.style,e,0,1,Gf),l=0,c=0,h,u,d,f,m,_,p,g,y,M,v,b;if(a.b=n,a.e=s,n+="",s+="",s.substring(0,6)==="var(--"&&(s=ai(t,s.substring(4,s.indexOf(")")))),s==="auto"&&(_=t.style[e],t.style[e]=s,s=ai(t,e)||s,_?t.style[e]=_:Xs(t,e)),h=[n,s],Uf(h),n=h[0],s=h[1],d=n.match(wr)||[],b=s.match(wr)||[],b.length){for(;u=wr.exec(s);)p=u[0],y=s.substring(l,u.index),m?m=(m+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(m=1),p!==(_=d[c++]||"")&&(f=parseFloat(_)||0,v=_.substr((f+"").length),p.charAt(1)==="="&&(p=Ar(f,p)+v),g=parseFloat(p),M=p.substr((g+"").length),l=wr.lastIndex-M.length,M||(M=M||$n.units[e]||v,l===s.length&&(s+=M,a.e+=M)),v!==M&&(f=qs(t,e,_,M)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:f,c:g-f,m:m&&m<4||e==="zIndex"?Math.round:0});a.c=l<s.length?s.substring(l,s.length):""}else a.r=e==="display"&&s==="none"?Qg:Kg;return Cf.test(s)&&(a.e=0),this._pt=a,a},$g={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},oE=function(t){var e=t.split(" "),n=e[0],s=e[1]||"50%";return(n==="top"||n==="bottom"||s==="left"||s==="right")&&(t=n,n=s,s=t),e[0]=$g[n]||n,e[1]=$g[s]||s,e.join(" ")},aE=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,s=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)s.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],ys[a]&&(l=1,a=a==="transformOrigin"?Zn:We),Xs(n,a);l&&(Xs(n,We),o&&(o.svg&&n.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",bl(n,1),o.uncache=1,jg(s)))}},ru={clearProps:function(t,e,n,s,r){if(r.data!=="isFromStart"){var o=t._pt=new zn(t._pt,e,n,0,0,aE);return o.u=s,o.pr=-10,o.tween=r,t._props.push(n),1}}},Sl=[1,0,0,1,0,0],s_={},r_=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Zg=function(t){var e=ai(t,We);return r_(e)?Sl:e.substr(7).match(Rf).map(Ye)},jf=function(t,e){var n=t._gsap||ks(t),s=t.style,r=Zg(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Sl:r):(r===Sl&&!t.offsetParent&&t!==Fo&&!n.svg&&(l=s.display,s.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Fo.appendChild(t)),r=Zg(t),l?s.display=l:Xs(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Fo.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Zf=function(t,e,n,s,r,o){var a=t._gsap,l=r||jf(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],m=l[1],_=l[2],p=l[3],g=l[4],y=l[5],M=e.split(" "),v=parseFloat(M[0])||0,b=parseFloat(M[1])||0,T,x,S,R;n?l!==Sl&&(x=f*p-m*_)&&(S=v*(p/x)+b*(-_/x)+(_*y-p*g)/x,R=v*(-m/x)+b*(f/x)-(f*y-m*g)/x,v=S,b=R):(T=n_(t),v=T.x+(~M[0].indexOf("%")?v/100*T.width:v),b=T.y+(~(M[1]||M[0]).indexOf("%")?b/100*T.height:b)),s||s!==!1&&a.smooth?(g=v-c,y=b-h,a.xOffset=u+(g*f+y*_)-g,a.yOffset=d+(g*m+y*p)-y):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=b,a.smooth=!!s,a.origin=e,a.originIsAbsolute=!!n,t.style[Zn]="0px 0px",o&&(Ws(o,a,"xOrigin",c,v),Ws(o,a,"yOrigin",h,b),Ws(o,a,"xOffset",u,a.xOffset),Ws(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+b)},bl=function(t,e){var n=t._gsap||new Ff(t);if("x"in n&&!e&&!n.uncache)return n;var s=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=ai(t,Zn)||"0",h,u,d,f,m,_,p,g,y,M,v,b,T,x,S,R,A,L,P,N,C,U,k,z,ot,X,Q,et,Pt,Wt,Z,ft;return h=u=d=_=p=g=y=M=v=0,f=m=1,n.svg=!!(t.getCTM&&i_(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(s[We]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[We]!=="none"?l[We]:"")),s.scale=s.rotate=s.translate="none"),x=jf(t,n.svg),n.svg&&(n.uncache?(ot=t.getBBox(),c=n.xOrigin-ot.x+"px "+(n.yOrigin-ot.y)+"px",z=""):z=!e&&t.getAttribute("data-svg-origin"),Zf(t,z||c,!!z||n.originIsAbsolute,n.smooth!==!1,x)),b=n.xOrigin||0,T=n.yOrigin||0,x!==Sl&&(L=x[0],P=x[1],N=x[2],C=x[3],h=U=x[4],u=k=x[5],x.length===6?(f=Math.sqrt(L*L+P*P),m=Math.sqrt(C*C+N*N),_=L||P?Uo(P,L)*Ir:0,y=N||C?Uo(N,C)*Ir+_:0,y&&(m*=Math.abs(Math.cos(y*Bo))),n.svg&&(h-=b-(b*L+T*N),u-=T-(b*P+T*C))):(ft=x[6],Wt=x[7],Q=x[8],et=x[9],Pt=x[10],Z=x[11],h=x[12],u=x[13],d=x[14],S=Uo(ft,Pt),p=S*Ir,S&&(R=Math.cos(-S),A=Math.sin(-S),z=U*R+Q*A,ot=k*R+et*A,X=ft*R+Pt*A,Q=U*-A+Q*R,et=k*-A+et*R,Pt=ft*-A+Pt*R,Z=Wt*-A+Z*R,U=z,k=ot,ft=X),S=Uo(-N,Pt),g=S*Ir,S&&(R=Math.cos(-S),A=Math.sin(-S),z=L*R-Q*A,ot=P*R-et*A,X=N*R-Pt*A,Z=C*A+Z*R,L=z,P=ot,N=X),S=Uo(P,L),_=S*Ir,S&&(R=Math.cos(S),A=Math.sin(S),z=L*R+P*A,ot=U*R+k*A,P=P*R-L*A,k=k*R-U*A,L=z,U=ot),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,g=180-g),f=Ye(Math.sqrt(L*L+P*P+N*N)),m=Ye(Math.sqrt(k*k+ft*ft)),S=Uo(U,k),y=Math.abs(S)>2e-4?S*Ir:0,v=Z?1/(Z<0?-Z:Z):0),n.svg&&(z=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!r_(ai(t,We)),z&&t.setAttribute("transform",z))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(f*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(m*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Ye(f),n.scaleY=Ye(m),n.rotation=Ye(_)+a,n.rotationX=Ye(p)+a,n.rotationY=Ye(g)+a,n.skewX=y+a,n.skewY=M+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(s[Zn]=ou(c)),n.xOffset=n.yOffset=0,n.force3D=$n.force3D,n.renderTransform=n.svg?cE:e_?o_:lE,n.uncache=0,n},ou=function(t){return(t=t.split(" "))[0]+" "+t[1]},Xf=function(t,e,n){var s=yn(e);return Ye(parseFloat(e)+parseFloat(qs(t,"x",n+"px",s)))+s},lE=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,o_(t,e)},Cr="0deg",Ml="0px",Pr=") ",o_=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,m=n.scaleX,_=n.scaleY,p=n.transformPerspective,g=n.force3D,y=n.target,M=n.zOrigin,v="",b=g==="auto"&&t&&t!==1||g===!0;if(M&&(u!==Cr||h!==Cr)){var T=parseFloat(h)*Bo,x=Math.sin(T),S=Math.cos(T),R;T=parseFloat(u)*Bo,R=Math.cos(T),o=Xf(y,o,x*R*-M),a=Xf(y,a,-Math.sin(T)*-M),l=Xf(y,l,S*R*-M+M)}p!==Ml&&(v+="perspective("+p+Pr),(s||r)&&(v+="translate("+s+"%, "+r+"%) "),(b||o!==Ml||a!==Ml||l!==Ml)&&(v+=l!==Ml||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Pr),c!==Cr&&(v+="rotate("+c+Pr),h!==Cr&&(v+="rotateY("+h+Pr),u!==Cr&&(v+="rotateX("+u+Pr),(d!==Cr||f!==Cr)&&(v+="skew("+d+", "+f+Pr),(m!==1||_!==1)&&(v+="scale("+m+", "+_+Pr),y.style[We]=v||"translate(0, 0)"},cE=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,m=n.xOrigin,_=n.yOrigin,p=n.xOffset,g=n.yOffset,y=n.forceCSS,M=parseFloat(o),v=parseFloat(a),b,T,x,S,R;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Bo,c*=Bo,b=Math.cos(l)*u,T=Math.sin(l)*u,x=Math.sin(l-c)*-d,S=Math.cos(l-c)*d,c&&(h*=Bo,R=Math.tan(c-h),R=Math.sqrt(1+R*R),x*=R,S*=R,h&&(R=Math.tan(h),R=Math.sqrt(1+R*R),b*=R,T*=R)),b=Ye(b),T=Ye(T),x=Ye(x),S=Ye(S)):(b=u,S=d,T=x=0),(M&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(M=qs(f,"x",o,"px"),v=qs(f,"y",a,"px")),(m||_||p||g)&&(M=Ye(M+m-(m*b+_*x)+p),v=Ye(v+_-(m*T+_*S)+g)),(s||r)&&(R=f.getBBox(),M=Ye(M+s/100*R.width),v=Ye(v+r/100*R.height)),R="matrix("+b+","+T+","+x+","+S+","+M+","+v+")",f.setAttribute("transform",R),y&&(f.style[We]=R)},hE=function(t,e,n,s,r){var o=360,a=an(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Ir:1),c=l-s,h=s+c+"deg",u,d;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*Vg)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*Vg)%o-~~(c/o)*o)),t._pt=d=new zn(t._pt,e,n,s,c,qT),d.e=h,d.u="deg",t._props.push(n),d},Jg=function(t,e){for(var n in e)t[n]=e[n];return t},uE=function(t,e,n){var s=Jg({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,d,f,m;s.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[We]=e,a=bl(n,1),Xs(n,We),n.setAttribute("transform",c)):(c=getComputedStyle(n)[We],o[We]=e,a=bl(n,1),o[We]=c);for(l in ys)c=s[l],h=a[l],c!==h&&r.indexOf(l)<0&&(f=yn(c),m=yn(h),u=f!==m?qs(n,l,c,m):parseFloat(c),d=parseFloat(h),t._pt=new zn(t._pt,a,l,u,d-u,qf),t._pt.u=m||0,t._props.push(l));Jg(a,s)};Bn("padding,margin,Width,Radius",function(i,t){var e="Top",n="Right",s="Bottom",r="Left",o=(t<3?[e,n,s,r]:[e+r,e+n,s+n,s+r]).map(function(a){return t<2?i+a:"border"+a+i});ru[t>1?"border"+i:i]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(m){return xs(a,m,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(m,_){return f[m]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,f,u)}});var tp={name:"css",register:$f,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,s,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,d,f,m,_,p,g,y,M,v,b,T,x,S,R;Jf||$f(),this.styles=this.styles||t_(t),S=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(Xn[_]&&zf(_,e,n,s,t,r)))){if(f=typeof h,m=ru[_],f==="function"&&(h=h.call(n,s,t,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=Oo(h)),m)m(this,t,_,h,n)&&(x=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",gs.lastIndex=0,gs.test(c)||(p=yn(c),g=yn(h),g?p!==g&&(c=qs(t,_,c,g)+g):p&&(h+=p)),this.add(a,"setProperty",c,h,s,r,0,0,_),o.push(_),S.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,s,t,r):l[_],an(c)&&~c.indexOf("random(")&&(c=Oo(c)),yn(c+"")||c==="auto"||(c+=$n.units[_]||yn(xs(t,_))||""),(c+"").charAt(1)==="="&&(c=xs(t,_))):c=xs(t,_),d=parseFloat(c),y=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),u=parseFloat(h),_ in Xi&&(_==="autoAlpha"&&(d===1&&xs(t,"visibility")==="hidden"&&u&&(d=0),S.push("visibility",0,a.visibility),Ws(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),_!=="scale"&&_!=="transform"&&(_=Xi[_],~_.indexOf(",")&&(_=_.split(",")[0]))),M=_ in ys,M){if(this.styles.save(_),R=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=ai(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=h,h=ai(t,"perspective"),A?t.style.perspective=A:Xs(t,"perspective")}u=parseFloat(h)}if(v||(b=t._gsap,b.renderTransform&&!e.parseTransform||bl(t,e.parseTransform),T=e.smoothOrigin!==!1&&b.smooth,v=this._pt=new zn(this._pt,a,We,0,1,b.renderTransform,b,0,-1),v.dep=1),_==="scale")this._pt=new zn(this._pt,b,"scaleY",b.scaleY,(y?Ar(b.scaleY,y+u):u)-b.scaleY||0,qf),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){S.push(Zn,0,a[Zn]),h=oE(h),b.svg?Zf(t,h,0,T,0,this):(g=parseFloat(h.split(" ")[2])||0,g!==b.zOrigin&&Ws(this,b,"zOrigin",b.zOrigin,g),Ws(this,a,_,ou(c),ou(h)));continue}else if(_==="svgOrigin"){Zf(t,h,1,T,0,this);continue}else if(_ in s_){hE(this,b,_,d,y?Ar(d,y+h):h);continue}else if(_==="smoothOrigin"){Ws(this,b,"smooth",b.smooth,h);continue}else if(_==="force3D"){b[_]=h;continue}else if(_==="transform"){uE(this,h,t);continue}}else _ in a||(_=zo(_)||_);if(M||(u||u===0)&&(d||d===0)&&!XT.test(h)&&_ in a)p=(c+"").substr((d+"").length),u||(u=0),g=yn(h)||(_ in $n.units?$n.units[_]:p),p!==g&&(d=qs(t,_,c,g)),this._pt=new zn(this._pt,M?b:a,_,d,(y?Ar(d,y+u):u)-d,!M&&(g==="px"||_==="zIndex")&&e.autoRound!==!1?ZT:qf),this._pt.u=g||0,M&&R!==h?(this._pt.b=c,this._pt.e=R,this._pt.r=$T):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=YT);else if(_ in a)rE.call(this,t,_,c,y?y+h:h);else if(_ in t)this.add(t,_,c||t[_],y?y+h:h,s,r);else if(_!=="parseTransform"){tu(_,h);continue}M||(_ in a?S.push(_,0,a[_]):typeof t[_]=="function"?S.push(_,2,t[_]()):S.push(_,1,c||t[_])),o.push(_)}}x&&Wf(this)},render:function(t,e){if(e.tween._time||!Kf())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:xs,aliases:Xi,getSetter:function(t,e,n){var s=Xi[e];return s&&s.indexOf(",")<0&&(e=s),e in ys&&e!==Zn&&(t._gsap.x||xs(t,"x"))?n&&Gg===n?e==="scale"?jT:QT:(Gg=n||{})&&(e==="scale"?tE:eE):t.style&&!jh(t.style[e])?JT:~e.indexOf("-")?KT:su(t,e)},core:{_removeProperty:Xs,_getMatrix:jf}};Cn.utils.checkPrefix=zo;Cn.core.getStyleSaver=t_;(function(i,t,e,n){var s=Bn(i+","+t+","+e,function(r){ys[r]=1});Bn(t,function(r){$n.units[r]="deg",s_[r]=1}),Xi[s[13]]=i+","+t,Bn(n,function(r){var o=r.split(":");Xi[o[1]]=s[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Bn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){$n.units[i]="px"});Cn.registerPlugin(tp);var pt=Cn.registerPlugin(tp)||Cn,xR=pt.core.Tween;var au=class extends cr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new oe;t.deleteAttribute("uv");let e=new gi({side:gn}),n=new gi,s=new Ga(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new W(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Bi(t,n,6),a=new Ke;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new W(t,ko(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new W(t,ko(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new W(t,ko(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new W(t,ko(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new W(t,ko(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new W(t,ko(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ko(i){return new Fa({color:0,emissive:16777215,emissiveIntensity:i})}var Ho={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dE=new pr(-1,1,1,-1,0,1),ep=class extends He{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}},fE=new ep,Ys=class{constructor(t){this._mesh=new W(fE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,dE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var lu=class extends li{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof dn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ps.clone(t.uniforms),this.material=new dn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ys(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Tl=class extends li{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},cu=class extends li{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var hu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new lt);this._width=n.width,this._height=n.height,e=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lu(Ho),this.copyPass.material.blending=cs,this.timer=new mr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Tl!==void 0&&(o instanceof Tl?n=!0:o instanceof cu&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var uu=class extends li{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Bt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var a_={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Bt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Go=class i extends li{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new Bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,o,{type:_n,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new sn(r,o,{type:_n,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new sn(r,o,{type:_n,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=a_;this.highPassUniforms=ps.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new lt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ps.clone(Ho.uniforms),this.blendMaterial=new dn({uniforms:this.copyUniforms,vertexShader:Ho.vertexShader,fragmentShader:Ho.fragmentShader,premultipliedAlpha:!0,blending:Us,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Bt,this._oldClearAlpha=1,this._basic=new Gn,this._fsQuad=new Ys(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new lt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new dn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new dn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Go.BlurDirectionX=new lt(1,0);Go.BlurDirectionY=new lt(0,1);var El={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var du=class extends li{constructor(){super(),this.isOutputPass=!0,this.uniforms=ps.clone(El.uniforms),this.material=new vo({name:El.name,uniforms:this.uniforms,vertexShader:El.vertexShader,fragmentShader:El.fragmentShader}),this._fsQuad=new Ys(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===we&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Za&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var l_=Math.PI/180;function Yt(i,t,e,n,s){return[i+e*Math.cos(s*l_),t+n*Math.sin(s*l_)]}function ee(i,t,e,n,s,r){return{arc:[i,t,e,n,s,r]}}var np=(i,t)=>i<t?i+"|"+t:t+"|"+i;function ip(i,t=0,e="classic"){let n=Object.keys(i.nodes),s=new Map(n.map((u,d)=>[u,d])),r=n.map((u,d)=>({i:d,name:u,x:i.nodes[u][0],y:i.nodes[u][1]})),o=r.map(()=>[]),a=[],l=new Map;for(let[u,d,f]of i.edges){if(!s.has(u)||!s.has(d))throw new Error(`${i.name}: unknown node in edge ${u}-${d}`);let m=s.get(u),_=s.get(d),p=np(m,_);if(l.has(p))throw new Error(`${i.name}: duplicate edge ${u}-${d}`);let g={i:a.length,a:m,b:_,shape:f||null};g.points=pE(g,r,48),g.length=c_(g.points),a.push(g),l.set(p,g.i),o[m].push({to:_,edge:g.i}),o[_].push({to:m,edge:g.i})}let h=(e==="target"?i.target.coins:i.coins).map(([u,d,f=.5,m=1])=>{let _=np(s.get(u),s.get(d));if(!l.has(_))throw new Error(`${i.name}: coin on missing edge ${u}-${d}`);let p=a[l.get(_)],g=mE(p.points,f);return{edge:p.i,t:f,x:g[0],y:g[1],value:m}});return{index:t,name:i.name,difficulty:i.difficulty,theme:i.theme,mode:e,target:e==="target"?i.target.value:null,nodes:r,edges:a,adj:o,coins:h,edgeIndex:l,start:s.get(i.start),station:s.get(i.station),edgeBetween(u,d){let f=l.get(np(u,d));return f===void 0?-1:f}}}function pE(i,t,e){let n=[t[i.a].x,t[i.a].y],s=[t[i.b].x,t[i.b].y],r=[],o=i.shape;if(o&&o.arc){let[a,l,c,h,u,d]=o.arc;for(let f=0;f<=e;f++)r.push(Yt(a,l,c,h,u+(d-u)*(f/e)));r[0]=n,r[e]=s}else if(o&&o.via){let a=[2*o.via[0]-(n[0]+s[0])/2,2*o.via[1]-(n[1]+s[1])/2];for(let l=0;l<=e;l++){let c=l/e,h=1-c;r.push([h*h*n[0]+2*h*c*a[0]+c*c*s[0],h*h*n[1]+2*h*c*a[1]+c*c*s[1]])}}else for(let a=0;a<=e;a++){let l=a/e;r.push([n[0]+(s[0]-n[0])*l,n[1]+(s[1]-n[1])*l])}return r}function c_(i){let t=0;for(let e=1;e<i.length;e++)t+=Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]);return t}function mE(i,t){let e=c_(i)*t,n=0;for(let s=1;s<i.length;s++){let r=Math.hypot(i[s][0]-i[s-1][0],i[s][1]-i[s-1][1]);if(n+r>=e){let o=r?(e-n)/r:0;return[i[s-1][0]+(i[s][0]-i[s-1][0])*o,i[s-1][1]+(i[s][1]-i[s-1][1])*o]}n+=r}return i[i.length-1]}function h_(i,{limit:t=1/0,keep:e=1,coinEdges:n}={}){let s=i.nodes.length,r=n?[...new Set(n)]:[...new Set(i.coins.map(M=>M.edge))],o=new Set(r),a=new Uint8Array(s),l=new Uint8Array(i.edges.length),c=[i.start],h=[],u=0,d=r.length,f=i.station,m=new Int32Array(s),_=0,p=new Int32Array(s);function g(M){for(let b of r){if(l[b])continue;let T=i.edges[b];if(a[T.a]&&T.a!==M||a[T.b]&&T.b!==M)return!1}_++;let v=0;for(p[v++]=M,m[M]=_;v;){let b=p[--v];for(let{to:T}of i.adj[b])m[T]===_||a[T]||(m[T]=_,T!==f&&(p[v++]=T))}if(m[f]!==_)return!1;for(let b of r){if(l[b])continue;let T=i.edges[b];if(m[T.a]!==_||m[T.b]!==_)return!1}return!0}function y(M){if(!(u>=t)){if(M===f){d===0&&(u++,h.length<e&&h.push(c.slice()));return}if(g(M))for(let{to:v,edge:b}of i.adj[M]){if(a[v])continue;a[v]=1,l[b]=1,c.push(v);let T=o.has(b);if(T&&d--,y(v),T&&d++,a[v]=0,l[b]=0,c.pop(),u>=t)return}}}return a[i.start]=1,y(i.start),{count:u,paths:h}}function gE(i){let t=new Float64Array(i.edges.length);for(let e of i.coins)t[e.edge]+=e.value;return t}function u_(i,{limit:t=1/0,keep:e=1,target:n=i.target}={}){let s=i.nodes.length,r=i.station,o=gE(i),a=new Uint8Array(s),l=[i.start],c=[],h=0,u=0,d=new Int32Array(s),f=new Int32Array(s),m=0;function _(g){m++;let y=0;for(f[y++]=g,d[g]=m;y;){let M=f[--y];for(let{to:v}of i.adj[M]){if(v===r)return!0;d[v]===m||a[v]||(d[v]=m,f[y++]=v)}}return!1}function p(g){if(!(h>=t)){if(g===r){u===n&&(h++,c.length<e&&c.push(l.slice()));return}if(_(g)){for(let{to:y,edge:M}of i.adj[g])if(!(a[y]||u+o[M]>n)&&(a[y]=1,l.push(y),u+=o[M],p(y),a[y]=0,l.pop(),u-=o[M],h>=t))return}}}return a[i.start]=1,p(i.start),{count:h,paths:c}}function fu(i){let t={},e=(r,o)=>{let a=`${r},${o}`;return t[a]=[r,o],a},n=i.segs.map(([r,o,a,l,c])=>[e(r,o),e(a,l),c]),s=i.coins.map(([r,o,a,l,c])=>[`${r},${o}`,`${a},${l}`,c]);return{...i,nodes:t,edges:n,coins:s,start:e(...i.start),station:e(...i.station)}}var _E={name:"Apple Orchard Line",difficulty:"easy",theme:"orchard",nodes:{S:[245,915],a:[354,915],b:[614,703],c:[614,1128],x1:[875,868],d:[1137,615],e:[1137,1171],x2:[1398,956],f:[1659,670],g:[1659,1106],h:[1920,888],T:[2028,888]},start:"S",station:"T",edges:[["S","a"],["a","b",{via:[452,762]}],["b","x1",{via:[790,758]}],["a","c",{via:[452,1062]}],["c","x1",{via:[792,1030]}],["x1","d",{via:[960,690]}],["d","x2",{via:[1310,730]}],["x1","e",{via:[960,1105]}],["e","x2",{via:[1305,1100]}],["x2","f",{via:[1490,750]}],["f","h",{via:[1835,735]}],["x2","g",{via:[1500,1068]}],["g","h",{via:[1820,1050]}],["h","T"]],coins:[["a","c"],["x1","d"],["x2","g",.3],["g","h",.7]]},vs=[1137,944,725,391],xE={name:"Lighthouse Fan",difficulty:"easy",theme:"lighthouse",nodes:{S:[2028,944],E:Yt(...vs,0),D:Yt(...vs,-45),C:Yt(...vs,-90),B:Yt(...vs,-135),A:Yt(...vs,-180),T:[245,944],H:[1187,1233]},start:"S",station:"T",edges:[["S","E"],["E","D",ee(...vs,0,-45)],["D","C",ee(...vs,-45,-90)],["C","B",ee(...vs,-90,-135)],["B","A",ee(...vs,-135,-180)],["A","T"],["H","A"],["H","B"],["H","C"],["H","D"],["H","E"]],coins:[["A","B"],["B","C"],["D","E"],["D","H"]]},yE=fu({name:"Copper Canyon Steps",difficulty:"easy",theme:"canyon",start:[245,786],station:[2028,1216],segs:[[245,786,367,786],[367,786,777,786],[777,786,777,571],[777,571,1188,571],[1188,571,1188,786],[1188,786,1598,786],[1598,786,1598,1001],[367,786,367,1001],[367,1001,777,1001],[777,786,777,1001],[777,1001,1188,1001],[1188,786,1188,1001],[1188,1001,1598,1001],[1598,1001,1598,1216],[777,1001,777,1216],[777,1216,1188,1216],[1188,1216,1598,1216],[1598,1216,1906,1216],[1906,1216,2028,1216]],coins:[[777,786,777,571],[1188,571,1188,786],[1188,1001,1598,1001],[777,1216,1188,1216]]}),vE={name:"Butterfly Meadow",difficulty:"easy",theme:"meadow",nodes:{T:[245,828],L:[367,828],a:[547,560],b:[882,677],C:[1101,884],c:[535,1215],d:[882,1108],e:[1372,657],f:[1746,575],R:[1906,898],g:[1398,1106],h:[1743,1226],S:[2028,898]},start:"S",station:"T",edges:[["T","L"],["L","a"],["a","b"],["b","C"],["L","c"],["c","d"],["d","C"],["L","C"],["C","e"],["e","f"],["f","R"],["C","g"],["g","h"],["h","R"],["C","R"],["R","S"]],coins:[["c","d"],["C","e"],["e","f"],["f","R"]]},Pn=[1137,894,695,334],In=[1137,894,354,170],ME={name:"Lotus Pond Loop",difficulty:"easy",theme:"lotus",nodes:{S:[245,894],T:[2028,894],OL:Yt(...Pn,180),OTL:Yt(...Pn,225),OT:Yt(...Pn,270),OTR:Yt(...Pn,315),OR:Yt(...Pn,360),OBR:Yt(...Pn,45),OB:Yt(...Pn,90),OBL:Yt(...Pn,135),IL:Yt(...In,180),ITL:Yt(...In,225),IT:Yt(...In,270),ITR:Yt(...In,315),IR:Yt(...In,360),IBR:Yt(...In,45),IB:Yt(...In,90),IBL:Yt(...In,135)},start:"S",station:"T",edges:[["S","OL"],["OR","T"],["OL","OTL",ee(...Pn,180,225)],["OTL","OT",ee(...Pn,225,270)],["OT","OTR",ee(...Pn,270,315)],["OTR","OR",ee(...Pn,315,360)],["OR","OBR",ee(...Pn,0,45)],["OBR","OB",ee(...Pn,45,90)],["OB","OBL",ee(...Pn,90,135)],["OBL","OL",ee(...Pn,135,180)],["IL","ITL",ee(...In,180,225)],["ITL","IT",ee(...In,225,270)],["IT","ITR",ee(...In,270,315)],["ITR","IR",ee(...In,315,360)],["IR","IBR",ee(...In,0,45)],["IBR","IB",ee(...In,45,90)],["IB","IBL",ee(...In,90,135)],["IBL","IL",ee(...In,135,180)],["OL","IL"],["OT","IT"],["IR","OR"],["IB","OB"]],coins:[["ITL","IT"],["ITR","IR"],["IBL","IL"],["IB","OB"]]},SE=fu({name:"Pine Ridge Climb",difficulty:"medium",theme:"pine",start:[245,1253],station:[2028,1253],segs:[[245,1253,392,1253],[392,1253,777,1253],[777,1253,1141,1253],[1141,1253,1504,1253],[1504,1253,1881,1253],[1881,1253,2028,1253],[392,1253,565,1013],[565,1013,768,773],[768,773,1128,533],[1128,533,1488,773],[1488,773,1676,1013],[1676,1013,1881,1253],[565,1013,924,1013],[924,1013,1312,1013],[1312,1013,1676,1013],[768,773,1128,773],[1128,773,1488,773],[768,773,924,1013],[924,1013,777,1253],[1128,773,1312,1013],[1312,1013,1141,1253],[1312,1013,1504,1253]],coins:[[392,1253,565,1013],[924,1013,777,1253],[1128,773,1488,773],[1488,773,1676,1013],[1504,1253,1881,1253]]}),bE={name:"Ribbon River Railway",difficulty:"medium",theme:"river",nodes:{S:[2028,575],A:[1885,575],B:[1885,836],C:[1885,1097],D:[1511,562],E:[1511,823],F:[1511,1084],G:[1137,773],H:[1137,1004],I:[1137,1235],J:[762,754],K:[762,998],L:[762,1242],M:[388,545],N:[388,813],O:[388,1081],T:[245,1081]},start:"S",station:"T",edges:[["S","A"],["A","B"],["B","C"],["A","D",{via:[1690,522]}],["D","G",{via:[1320,672]}],["G","J",{via:[947,806]}],["J","M",{via:[575,642]}],["B","E",{via:[1699,789]}],["E","H",{via:[1320,912]}],["H","K",{via:[950,1040]}],["K","N",{via:[575,900]}],["C","F",{via:[1700,1060]}],["F","I",{via:[1323,1157]}],["I","L",{via:[950,1268]}],["L","O",{via:[575,1162]}],["M","N"],["N","O"],["J","K"],["H","I"],["D","E"],["E","F"],["O","T"]],coins:[["G","J"],["K","N"],["H","K"],["B","C"],["F","I"]]},TE={name:"Coral Atoll Circuit",difficulty:"medium",theme:"coral",nodes:{T:[245,883],L1:[373,883],I1:[708,883],R1:[1486,883],R0:[1899,883],S:[2028,883],a:[465,612],b:[1055,543],c:[1564,650],d:[1544,1108],e:[1055,1245],f:[485,1145],g:[754,745],h:[1055,710],i:[1314,765],j:[1305,998],k:[1055,1068],l:[764,1018],m:[1055,883]},start:"S",station:"T",edges:[["T","L1"],["L1","I1"],["R1","R0"],["R0","S"],["L1","a",{via:[380,728]}],["a","b",{via:[740,538]}],["b","c",{via:[1310,592]}],["c","R0",{via:[1795,740]}],["R0","d",{via:[1780,1030]}],["d","e",{via:[1300,1185]}],["e","f",{via:[760,1242]}],["f","L1",{via:[398,1030]}],["I1","g",{via:[712,803]}],["g","h",{via:[900,704]}],["h","i",{via:[1185,735]}],["i","R1",{via:[1455,812]}],["R1","j",{via:[1432,958]}],["j","k",{via:[1180,1043]}],["k","l",{via:[903,1068]}],["l","I1",{via:[718,960]}],["a","g"],["g","m"],["m","j"],["j","d"],["b","h"],["i","c"],["k","e"]],coins:[["c","R0"],["b","c"],["i","R1"],["g","m"],["k","l"]]},EE=fu({name:"Canal Lock Yard",difficulty:"medium",theme:"canal",start:[245,1002],station:[2028,785],segs:[[245,1002,352,1002],[352,1002,586,1002],[586,1002,844,1002],[844,1002,1172,1002],[1172,1002,1570,1002],[1570,1002,1921,1002],[352,785,586,785],[586,785,844,785],[844,785,1172,785],[1172,785,1570,785],[1570,785,1921,785],[1921,785,2028,785],[586,567,1172,567],[1172,567,1570,567],[586,1220,1172,1220],[1172,1220,1570,1220],[352,1002,352,785],[586,785,586,567],[586,785,586,1002],[586,1002,586,1220],[844,785,844,1002],[1172,785,1172,567],[1172,785,1172,1002],[1172,1002,1172,1220],[1570,785,1570,567],[1570,785,1570,1002],[1570,1002,1570,1220],[1921,785,1921,1002]],coins:[[586,1002,844,1002],[844,785,844,1002],[1172,785,1172,1002],[1172,567,1570,567],[1570,785,1570,1002]]}),wE={name:"Twin Peaks Pass",difficulty:"medium",theme:"peaks",nodes:{T:[245,1196],A:[356,1196],B:[551,935],C:[795,584],D:[756,921],E:[995,868],F:[759,1214],G:[1173,1026],H:[1122,1248],I:[1489,1208],J:[1356,777],K:[1507,538],L:[1702,868],M:[1509,916],N:[1916,1196],S:[2028,1196]},start:"S",station:"T",edges:[["T","A"],["A","B"],["B","C"],["C","E"],["E","G"],["B","D"],["D","E"],["D","F"],["A","F"],["F","G"],["G","J"],["J","K"],["K","L"],["L","N"],["J","M"],["M","L"],["M","I"],["M","N"],["G","H"],["H","I"],["G","I"],["I","N"],["F","H"],["N","S"]],coins:[["C","E"],["E","G"],["D","F"],["J","K"],["H","I"]]},AE=fu({name:"Honeycomb Works",difficulty:"hard",theme:"honey",start:[245,838],station:[2028,1058],segs:[[245,838,355,838],[1918,1058,2028,1058],[1040,508,1235,508],[746,618,941,618],[1332,618,1527,618],[453,728,648,728],[1040,728,1235,728],[1625,728,1820,728],[746,838,941,838],[1332,838,1527,838],[453,948,648,948],[1040,948,1235,948],[1625,948,1820,948],[746,1058,941,1058],[1332,1058,1527,1058],[453,1168,648,1168],[1040,1168,1235,1168],[1625,1168,1820,1168],[746,1278,941,1278],[1332,1278,1527,1278],[355,838,453,728],[355,838,453,948],[648,728,746,618],[648,728,746,838],[941,618,1040,508],[941,618,1040,728],[1235,508,1332,618],[1235,728,1332,618],[1235,728,1332,838],[1527,618,1625,728],[1820,728,1918,838],[941,838,1040,728],[746,838,648,948],[648,948,746,1058],[453,948,355,1058],[355,1058,453,1168],[648,1168,746,1058],[648,1168,746,1278],[941,1278,1040,1168],[941,1058,1040,1168],[941,1058,1040,948],[1235,948,1332,838],[1235,948,1332,1058],[1527,838,1625,728],[1527,838,1625,948],[1527,1058,1625,948],[1820,948,1918,838],[1820,948,1918,1058],[1235,1168,1332,1278],[1527,1278,1625,1168],[1820,1168,1918,1058]],coins:[[355,838,453,728],[746,838,648,948],[453,948,648,948],[746,1058,941,1058],[1040,1168,1235,1168],[1235,728,1332,618]]}),$e=[1137,893,612,381],Xe=[1137,893,428,266],Ze=[1137,893,220,137],RE={name:"Clocktower Junction",difficulty:"hard",theme:"clock",nodes:{S:[245,893],T:[2028,893],H:[1137,893],a:Yt(...$e,180),o150:Yt(...$e,150),o120:Yt(...$e,120),o90:Yt(...$e,90),o60:Yt(...$e,60),o30:Yt(...$e,30),o0:Yt(...$e,0),om30:Yt(...$e,-30),om60:Yt(...$e,-60),om90:Yt(...$e,-90),om120:Yt(...$e,-120),om150:Yt(...$e,-150),b:Yt(...Xe,180),m210:Yt(...Xe,210),m240:Yt(...Xe,240),m270:Yt(...Xe,270),m300:Yt(...Xe,300),m330:Yt(...Xe,330),m0:Yt(...Xe,360),m30:Yt(...Xe,390),m150:Yt(...Xe,150),m120:Yt(...Xe,120),m90:Yt(...Xe,90),m60:Yt(...Xe,60),c:Yt(...Ze,180),c2:Yt(...Ze,210),i240:Yt(...Ze,240),i270:Yt(...Ze,270),i300:Yt(...Ze,300),i330:Yt(...Ze,330),i0:Yt(...Ze,360),i150:Yt(...Ze,150),i120:Yt(...Ze,120),i90:Yt(...Ze,90),i60:Yt(...Ze,60),i30:Yt(...Ze,30)},start:"S",station:"T",edges:[["S","a"],["a","b"],["b","c"],["c","c2",ee(...Ze,180,210)],["a","o150",ee(...$e,180,150)],["o150","o120",ee(...$e,150,120)],["o120","o90",ee(...$e,120,90)],["o90","o60",ee(...$e,90,60)],["o60","o30",ee(...$e,60,30)],["o30","o0",ee(...$e,30,0)],["o0","om30",ee(...$e,0,-30)],["om150","om120",ee(...$e,-150,-120)],["om120","om90",ee(...$e,-120,-90)],["om90","om60",ee(...$e,-90,-60)],["om90","m270"],["b","m210",ee(...Xe,180,210)],["m210","m240",ee(...Xe,210,240)],["m240","m270",ee(...Xe,240,270)],["m270","m300",ee(...Xe,270,300)],["m300","m330",ee(...Xe,300,330)],["m330","m0",ee(...Xe,330,360)],["m0","m30",ee(...Xe,360,390)],["b","m150",ee(...Xe,180,150)],["m150","m120",ee(...Xe,150,120)],["m120","m90",ee(...Xe,120,90)],["m90","m60",ee(...Xe,90,60)],["m240","i240"],["i240","i270",ee(...Ze,240,270)],["i270","i300",ee(...Ze,270,300)],["i300","i330",ee(...Ze,300,330)],["i330","i0",ee(...Ze,330,360)],["i300","m300"],["c","i150",ee(...Ze,180,150)],["i150","i120",ee(...Ze,150,120)],["i120","i90",ee(...Ze,120,90)],["i90","i60",ee(...Ze,90,60)],["i60","i30",ee(...Ze,60,30)],["H","i270"],["H","i150"],["H","i30"],["i120","m120"],["i60","m60"],["m90","o90"],["m150","o150"],["m330","om30"],["m30","o30"],["i0","m0"],["m0","o0"],["o0","T"]],coins:[["b","c"],["m150","m120"],["m90","o90"],["i240","i270"],["i300","m300"],["m300","m330"]]},CE={name:"Mangrove Delta",difficulty:"hard",theme:"mangrove",nodes:{T:[245,907],A:[364,907],B:[388,1218],C:[860,1225],D:[637,1050],E:[535,717],F:[683,558],G:[813,778],H:[1073,560],I:[1167,782],J:[1345,612],K:[1557,531],L:[1757,695],M:[1909,936],S:[2028,936],N:[1068,1048],O:[1418,950],P:[1311,1201],Q:[1564,1255],R:[1675,1080]},start:"S",station:"T",edges:[["T","A"],["A","E"],["E","F"],["F","G"],["F","H"],["E","G"],["A","B"],["A","D"],["B","D"],["B","C"],["D","G"],["D","C"],["G","C"],["G","I"],["H","I"],["H","J"],["H","K"],["J","K"],["J","I"],["I","N"],["C","N"],["N","O"],["N","P"],["O","P"],["O","Q"],["O","R"],["P","Q"],["Q","R"],["Q","M"],["L","R"],["K","L"],["L","M"],["M","S"]],coins:[["E","F"],["D","G"],["D","C"],["N","O"],["H","I"],["J","K"]]},PE={name:"Crystal Cavern",difficulty:"hard",theme:"crystal",nodes:{S:[245,895],a:[343,895],b:[541,794],c:[739,675],d:[937,549],e:[1136,661],f:[1334,563],g:[1533,682],h:[541,1018],i:[739,899],j:[937,773],k:[1136,886],l:[1334,788],m:[739,1124],n:[937,998],o:[1136,1110],p:[1334,1012],q:[1533,906],r:[1731,783],s:[1930,884],T:[2028,884],u:[937,1223],v:[1334,1237],w:[1533,1130],x:[1731,1007]},start:"S",station:"T",edges:[["S","a"],["a","b"],["b","c"],["c","d"],["d","e"],["e","f"],["f","g"],["g","l"],["c","j"],["j","e"],["a","h"],["h","i"],["i","j"],["h","m"],["m","n"],["i","n"],["n","k"],["j","k"],["k","l"],["k","p"],["n","o"],["m","u"],["u","o"],["o","p"],["o","v"],["v","w"],["p","q"],["l","q"],["q","r"],["r","s"],["q","x"],["p","w"],["w","x"],["x","s"],["s","T"]],coins:[["c","j"],["h","m"],["m","u"],["k","p"],["o","v"],["w","x"]]},IE={name:"Aurora Spiral",difficulty:"hard",theme:"aurora",nodes:{T:[245,927],A:[403,927],B:[653,927],C:[903,927],R1:[1619,927],R0:[1868,927],S:[2028,927],o1:[575,668],o2:[968,522],o3:[1421,536],o4:[1761,693],o5:[1720,1144],o6:[1390,1265],o7:[1015,1250],o8:[737,1120],m1:[778,752],m2:[1046,658],m3:[1345,672],m4:[1559,777],m5:[1518,1060],m6:[1313,1129],m7:[1092,1115],m8:[940,1036],i1:[980,836],i2:[1124,794],i3:[1267,808],i4:[1357,861]},start:"S",station:"T",edges:[["T","A"],["A","B"],["B","C"],["R1","R0"],["R0","S"],["A","o1",{via:[468,783]}],["o1","o2",{via:[760,578]}],["o2","o3",{via:[1195,512]}],["o3","o4",{via:[1600,600]}],["o4","R0",{via:[1838,800]}],["R0","o5",{via:[1822,1048]}],["o5","o6",{via:[1560,1218]}],["o6","o7",{via:[1200,1272]}],["o7","o8",{via:[865,1198]}],["o8","B",{via:[677,1030]}],["B","m1",{via:[700,828]}],["m1","m2",{via:[902,694]}],["m2","m3",{via:[1195,651]}],["m3","m4",{via:[1458,715]}],["m4","R1",{via:[1604,845]}],["R1","m5",{via:[1584,1e3]}],["m5","m6",{via:[1420,1103]}],["m6","m7",{via:[1203,1131]}],["m7","m8",{via:[1010,1085]}],["m8","C",{via:[912,985]}],["C","i1",{via:[933,874]}],["i1","i2",{via:[1050,807]}],["i2","i3",{via:[1195,794]}],["i3","i4",{via:[1318,829]}],["o1","m1"],["m1","i1"],["o3","m3"],["m3","i3"],["o4","m4"],["m4","i4"],["o7","m7"],["o6","m6"]],coins:[["o2","o3"],["m1","i1"],["i2","i3"],["m4","i4"],["o4","m4"],["o4","R0"]]},pu=[_E,xE,yE,vE,ME,SE,bE,TE,EE,wE,AE,RE,CE,PE,IE],LE=[{value:10,coins:[["a","c",.5,2],["f","h",.5,2],["e","x2",.5,2],["b","x1",.5,1],["x2","f",.5,5],["g","h",.5,5]]},{value:15,coins:[["H","E",.5,7],["H","B",.5,2],["H","A",.5,5],["B","A",.5,5],["E","D",.5,7],["H","D",.5,1]]},{value:21,coins:[["1598,1216","1906,1216",.5,7],["777,571","1188,571",.5,2],["777,1001","777,1216",.5,7],["1188,786","1598,786",.5,7],["777,1001","1188,1001",.5,5],["1598,1001","1598,1216",.5,7]]},{value:22,coins:[["c","d",.5,5],["e","f",.5,7],["L","a",.5,5],["L","c",.5,2],["f","R",.5,5],["C","e",.5,5]]},{value:24,coins:[["OR","OBR",.5,2],["IBL","IL",.5,5],["OT","IT",.5,5],["IB","OB",.5,7],["IB","IBL",.5,7],["IR","IBR",.5,5]]},{value:25,coins:[["924,1013","1312,1013",.5,7],["1488,773","1676,1013",.5,5],["924,1013","777,1253",.5,7],["392,1253","777,1253",.5,5],["768,773","1128,533",.5,5],["1676,1013","1881,1253",.5,1],["392,1253","565,1013",.5,2],["1504,1253","1881,1253",.5,5]]},{value:27,coins:[["F","I",.5,5],["J","K",.5,7],["A","B",.5,7],["C","F",.5,2],["E","F",.5,1],["I","L",.5,7],["D","G",.5,7],["J","M",.5,5]]},{value:29,coins:[["e","f",.5,7],["h","i",.5,7],["j","k",.5,5],["l","I1",.5,7],["g","h",.5,7],["f","L1",.5,2],["R1","j",.5,7],["L1","a",.5,1]]},{value:31,coins:[["1172,785","1570,785",.5,2],["352,1002","586,1002",.5,7],["586,785","586,1002",.5,5],["1172,567","1570,567",.5,7],["1570,785","1570,567",.5,7],["352,785","586,785",.5,1],["1570,785","1921,785",.5,7],["844,785","1172,785",.5,5]]},{value:33,coins:[["G","I",.5,2],["J","M",.5,7],["C","E",.5,1],["D","E",.5,7],["F","G",.5,7],["B","C",.5,5],["L","N",.5,5],["A","B",.5,7]]},{value:34,coins:[["1040,728","1235,728",.5,5],["1332,1278","1527,1278",.5,5],["1040,1168","1235,1168",.5,1],["746,838","941,838",.5,7],["453,948","648,948",.5,7],["1040,508","1235,508",.5,5],["1625,1168","1820,1168",.5,7],["746,1278","941,1278",.5,5],["453,728","648,728",.5,2],["453,1168","648,1168",.5,7]]},{value:36,coins:[["m240","i240",.5,7],["o30","o0",.5,1],["m330","om30",.5,5],["om90","om60",.5,2],["m0","o0",.5,7],["m300","m330",.5,7],["o120","o90",.5,7],["a","b",.5,7],["b","c",.5,7],["om150","om120",.5,7]]},{value:38,coins:[["N","O",.5,7],["D","G",.5,7],["J","I",.5,2],["A","D",.5,1],["C","N",.5,7],["K","L",.5,7],["O","Q",.5,5],["D","C",.5,2],["Q","M",.5,7],["F","G",.5,7]]},{value:40,coins:[["u","o",.5,7],["k","l",.5,7],["f","g",.5,7],["m","u",.5,7],["d","e",.5,5],["h","m",.5,7],["o","p",.5,2],["a","h",.5,1],["i","n",.5,7],["v","w",.5,5]]},{value:42,coins:[["B","m1",.5,7],["o6","o7",.5,1],["m5","m6",.5,5],["m7","m8",.5,7],["A","o1",.5,7],["R1","R0",.5,2],["m3","m4",.5,7],["o1","o2",.5,7],["o4","m4",.5,7],["o3","o4",.5,5]]}];pu.forEach((i,t)=>{i.target=LE[t]});var Vo={};_x(Vo,{COIN_STYLE:()=>Ur,DECOR:()=>qi,SHARED:()=>$s,TrackBuilder:()=>Or,V2:()=>Al,buildBird:()=>up,buildBufferStop:()=>dp,buildCar:()=>pp,buildCloud:()=>fp,buildCoin:()=>Dl,buildCyclist:()=>Mu,buildLamp:()=>mp,buildLocomotive:()=>Il,buildRunner:()=>vu,buildStation:()=>Nl,buildTufts:()=>Pl,buildWagon:()=>Ll,flat:()=>Ae,glowTexture:()=>ap,grassTexture:()=>Cl,gravelTexture:()=>__,labelSprite:()=>xu,mat:()=>Ut,offsetLine:()=>p_,resample:()=>Dr,ribbon:()=>Fr,rng:()=>ci,roundedRect:()=>Nr,shadowAll:()=>en,smokeTexture:()=>hp,starShape:()=>g_,tangents:()=>_u,tube:()=>m_,windTime:()=>yu,woodTexture:()=>x_});var Ut=(i,t={})=>new gi({color:i,roughness:.62,metalness:0,...t}),Ae=(i,t={})=>new gi({color:i,roughness:.8,flatShading:!0,...t}),Al=(i,t)=>new lt(i,t);function en(i,t=!0,e=!1){return i.traverse(n=>{n.isMesh&&(n.castShadow=t,n.receiveShadow=e)}),i}function Dr(i,t){let e=[i[0].clone()],n=0;for(let s=1;s<i.length;s++){let r=i[s-1],o=i[s],a=r.distanceTo(o),l=t-n;for(;l<=a;)e.push(r.clone().lerp(o,l/a)),l+=t;n=a-(l-t)}return e[e.length-1].distanceTo(i[i.length-1])>t*.3?e.push(i[i.length-1].clone()):e[e.length-1]=i[i.length-1].clone(),e}function _u(i,t=!1){let e=i.length;return i.map((n,s)=>{let r=t?i[(s-1+e)%e]:i[Math.max(0,s-1)];return(t?i[(s+1)%e]:i[Math.min(e-1,s+1)]).clone().sub(r).normalize()})}function p_(i,t,e=!1){let n=_u(i,e);return i.map((s,r)=>Al(s.x-n[r].y*t,s.y+n[r].x*t))}function Fr(i,t,e,n=!1){let s=_u(i,n),r=[],o=[],a=[],l=[],c=0;i.forEach((d,f)=>{f&&(c+=d.distanceTo(i[f-1]));let m=-s[f].y*t/2,_=s[f].x*t/2;r.push(d.x+m,e,d.y+_,d.x-m,e,d.y-_),a.push(0,1,0,0,1,0),l.push(c/t,0,c/t,1)});let h=n?i.length:i.length-1;for(let d=0;d<h;d++){let f=2*d,m=f+1,_=(2*d+2)%(2*i.length),p=_+1;o.push(f,_,m,m,_,p)}let u=new He;return u.setAttribute("position",new re(r,3)),u.setAttribute("normal",new re(a,3)),u.setAttribute("uv",new re(l,2)),u.setIndex(o),u.userData.segments=h,u}function m_(i,t,e,n=!1){let s=new xo(i.map(r=>new D(r.x,t,r.y)),n,"centripetal");return new Ua(s,Math.max(2,i.length*2),e,6,n)}function g_(i,t){let e=new Ai;for(let n=0;n<10;n++){let s=n%2?t:i,r=Math.PI/2+n*Math.PI/5,o=Math.cos(r)*s,a=Math.sin(r)*s;n?e.lineTo(o,a):e.moveTo(o,a)}return e.closePath(),e}function Nr(i,t,e){let n=new Ai,s=-i/2,r=-t/2;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.quadraticCurveTo(s+i,r,s+i,r+e),n.lineTo(s+i,r+t-e),n.quadraticCurveTo(s+i,r+t,s+i-e,r+t),n.lineTo(s+e,r+t),n.quadraticCurveTo(s,r+t,s,r+t-e),n.lineTo(s,r+e),n.quadraticCurveTo(s,r,s+e,r),n}function xu(i,t){let e=document.createElement("canvas"),n=e.getContext("2d"),s='700 44px Fredoka, "Nunito", system-ui, sans-serif';n.font=s;let r=Math.ceil(n.measureText(i).width+64);e.width=r,e.height=80,n.font=s,n.shadowColor="rgba(0,0,0,.18)",n.shadowBlur=8,n.shadowOffsetY=3,n.fillStyle="rgba(255,253,248,0.97)",n.beginPath(),n.roundRect(6,4,r-12,66,33),n.fill(),n.shadowColor="transparent",n.fillStyle=t,n.textAlign="center",n.textBaseline="middle",n.fillText(i,r/2,39);let o=new rs(e);o.colorSpace=nn,o.anisotropy=4;let a=new ss(new Fi({map:o,depthWrite:!1,toneMapped:!1})),l=.38;return a.scale.set(l*r/80,l,1),a.renderOrder=5,a}function ci(i){let t=i>>>0||1;return()=>((t=Math.imul(t^t>>>15,2246822519)^Math.imul(t^t>>>13,3266489917))>>>0)/4294967296}var sp=new Map;function Rl(i,t,e,n=!0){if(sp.has(i))return sp.get(i);let s=document.createElement("canvas");s.width=s.height=t,e(s.getContext("2d"),t);let r=new rs(s);return r.colorSpace=nn,r.anisotropy=8,n&&(r.wrapS=r.wrapT=lo),r.userData.shared=!0,sp.set(i,r),r}var wl=(i,t)=>"#"+new Bt(i).multiplyScalar(t).getHexString();function Cl(i){return Rl("grass"+i,512,(t,e)=>{let n=ci(11);t.fillStyle=i,t.fillRect(0,0,e,e);for(let s=0;s<40;s++){let r=t.createRadialGradient(n()*e,n()*e,0,n()*e,n()*e,40+n()*90);r.addColorStop(0,wl(i,n()<.5?.93:1.05)+"66"),r.addColorStop(1,i+"00"),t.fillStyle=r,t.fillRect(0,0,e,e)}for(let s=0;s<5200;s++){let r=n()*e,o=n()*e,a=3+n()*6,l=-Math.PI/2+(n()-.5)*.9;t.strokeStyle=wl(i,.82+n()*.3)+"aa",t.lineWidth=1+n(),t.beginPath(),t.moveTo(r,o),t.lineTo(r+Math.cos(l)*a,o+Math.sin(l)*a),t.stroke()}})}function __(i){return Rl("gravel"+i,256,(t,e)=>{let n=ci(5);t.fillStyle=wl(i,.92),t.fillRect(0,0,e,e);for(let s=0;s<2600;s++)t.fillStyle=n()<.5?wl("#b9b2a6",.75+n()*.45):wl(i,.7+n()*.45),t.beginPath(),t.ellipse(n()*e,n()*e,1.5+n()*3,1.2+n()*2.4,n()*3,0,Math.PI*2),t.fill()})}function x_(){return Rl("wood",128,(i,t)=>{let e=ci(3);i.fillStyle="#ffffff",i.fillRect(0,0,t,t);for(let n=0;n<26;n++){i.strokeStyle=`rgba(120,60,20,${.08+e()*.16})`,i.lineWidth=1+e()*2;let s=e()*t;i.beginPath(),i.moveTo(0,s);for(let r=0;r<=t;r+=16)i.lineTo(r,s+Math.sin(r*.05+n)*2.5);i.stroke()}})}function ap(){return Rl("glow",128,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)},!1)}function hp(){return Rl("smoke",128,(i,t)=>{let e=ci(8);for(let n=0;n<9;n++){let s=t/2+(e()-.5)*t*.35,r=t/2+(e()-.5)*t*.35,o=t*(.18+e()*.16),a=i.createRadialGradient(s,r,0,s,r,o);a.addColorStop(0,"rgba(255,255,255,.75)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,t,t)}},!1)}var yu={value:0};function Pl(i,t){let e=new Vn(.03,.2,3).translate(0,.1,0),n=Ae("#ffffff",{roughness:1});n.onBeforeCompile=h=>{h.uniforms.uTime=yu,h.vertexShader=`uniform float uTime;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 ip = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
      float h = max(position.y, 0.0);
      transformed.x += sin(uTime * 2.2 + ip.x * 1.7 + ip.z * 1.3) * h * 0.45;
      transformed.z += cos(uTime * 1.7 + ip.x * 1.1) * h * 0.25;`)};let s=new Bi(e,n,i.length*3),r=new Ee,o=new jn,a=new pi,l=["#5fb877","#4da36a","#73c98a","#8bd49b"].map(h=>new Bt(h)),c=0;for(let h of i)for(let u=0;u<3;u++){a.set((t()-.5)*.5,t()*6,(t()-.5)*.5),o.setFromEuler(a);let d=.6+t()*.8;r.compose(new D(h.x+(t()-.5)*.12,0,h.y+(t()-.5)*.12),o,new D(d,d*(.8+t()*.6),d)),s.setMatrixAt(c,r),s.setColorAt(c,l[Math.floor(t()*l.length)]),c++}return s.castShadow=!1,s.receiveShadow=!0,s}function up(){let i=new Jt,t=Ae("#f7f9fb"),e=Ae("#9aa7b2"),n=new W(new wi(.035,.12,3,6).rotateZ(Math.PI/2),t);i.add(n);let s=new Ai;s.moveTo(.04,0),s.lineTo(-.04,0),s.lineTo(-.09,.26),s.lineTo(-.03,.24),s.closePath();let r=new Oa(s).rotateX(Math.PI/2),o=new W(r,t),a=new W(r,t);o.material.side=Fn;let l=new Vn(.012,.05,4).rotateX(Math.PI/2).translate(-.075,0,.25);return o.add(new W(l,e)),a.add(new W(l,e)),a.rotation.y=Math.PI,i.add(o,a),en(i),{group:i,flap(c){let h=Math.sin(c)*.7;o.rotation.x=h,a.rotation.x=-h}}}var Or=class{constructor(t,e){this.group=t,this.ties=[],this.bedMat=Ut("#ffffff",{roughness:1,map:__("#"+new Bt(e).getHexString())}),this.railMat=Ut("#eef1f4",{roughness:.22,metalness:.85})}add(t,e=!1){let n=Dr(e?[...t,t[0]]:t,.08);e&&n.pop();let s=new W(Fr(n,.74,.004,e),this.bedMat);s.receiveShadow=!0,this.group.add(s);let r=Dr(e?[...t,t[0]]:t,.27);e&&r.pop();let o=_u(r,e);r.forEach((a,l)=>this.ties.push({p:a,t:o[l],c:l%2?"#f0883c":"#e2742a"}));for(let a of[-.15,.15]){let l=new W(m_(p_(n,a,e),.1,.034,e),this.railMat);l.castShadow=!0,this.group.add(l)}}finish(){let t=new oe(.15,.06,.58),e=new Bi(t,Ut("#ffffff",{roughness:.8,map:x_()}),this.ties.length),n=new Ee,s=new jn,r=new D(0,1,0),o=new D(1,1,1);return this.ties.forEach((a,l)=>{s.setFromAxisAngle(r,Math.atan2(-a.t.y,a.t.x)),n.compose(new D(a.p.x,.04,a.p.y),s,o),e.setMatrixAt(l,n),e.setColorAt(l,new Bt(a.c))}),e.castShadow=!0,e.receiveShadow=!0,this.group.add(e),e}};function Il(){let i=new Jt,t=Ut("#ec3f3a",{roughness:.32,metalness:.05}),e=Ut("#b8262a",{roughness:.4}),n=Ut("#2a2d33",{roughness:.45,metalness:.2}),s=Ut("#ffc83d",{roughness:.25,metalness:.75}),r=Ut("#2f7fe0",{roughness:.35}),o=Ut("#fff3d6",{roughness:.5,emissive:"#fff0c0",emissiveIntensity:.15}),a=new W(new oe(1.02,.12,.44),n);a.position.set(0,.22,0),i.add(a);let l=new Jt;i.add(l);let c=new W(new ue(.2,.2,.6,32),t);c.rotation.z=Math.PI/2,c.position.set(.17,.46,0),l.add(c);for(let L of[.02,.3]){let P=new W(new ue(.207,.207,.04,32),s);P.rotation.z=Math.PI/2,P.position.set(L,.46,0),l.add(P)}let h=new W(new ue(.21,.21,.1,32),n);h.rotation.z=Math.PI/2,h.position.set(.5,.46,0),l.add(h);let u=new W(new mi(.06,16,12),Ut("#fff6b0",{emissive:"#ffd84a",emissiveIntensity:5}));u.position.set(.56,.6,0),l.add(u);let d=new W(new ue(.075,.06,.2,18),n);d.position.set(.4,.74,0),l.add(d);let f=new W(new ue(.11,.08,.08,18),n);f.position.set(.4,.86,0),l.add(f);let m=new W(new mi(.085,18,12,0,Math.PI*2,0,Math.PI/2),s);m.position.set(.12,.64,0),l.add(m);let _=new W(new Vn(.05,.08,14),s);_.position.set(.25,.7,0),l.add(_);let p=new W(new oe(.4,.44,.46),t);p.position.set(-.29,.5,0),l.add(p);let g=new W(new oe(.5,.06,.54),r);g.position.set(-.29,.75,0),l.add(g);for(let L of[-.232,.232]){let P=new W(new oe(.2,.15,.01),o);P.position.set(-.27,.58,L),l.add(P)}let y=new W(new oe(.01,.12,.3),o);y.position.set(-.088,.62,0),l.add(y);let M=new W(new oe(.98,.06,.48),e);M.position.set(0,.3,0),l.add(M);let v=new Ai;v.moveTo(0,0),v.lineTo(.16,0),v.lineTo(0,.17),v.closePath();let b=new W(new ei(v,{depth:.38,bevelEnabled:!1}),n);b.position.set(.5,.08,-.19),i.add(b);let T=[],x=new ue(.12,.12,.06,24),S=new ue(.05,.05,.07,12);for(let L of[-.3,.02,.3])for(let P of[-.23,.23]){let N=new Jt,C=new W(x,n);C.rotation.x=Math.PI/2,N.add(C);let U=new W(S,s);U.rotation.x=Math.PI/2,N.add(U);let k=new W(new oe(.2,.03,.065),s);N.add(k),N.position.set(L,.14,P),i.add(N),T.push(N)}let R=[];for(let L of[-.275,.275]){let P=new W(new oe(.66,.026,.02),s);P.position.set(0,.14,L),i.add(P),R.push(P)}en(i);let A=0;return{group:i,body:l,wheels:T,chimneyTop:new D(.4,.92,0),roll(L,P,N){A-=L/.12,T.forEach(C=>{C.rotation.z=A}),R.forEach((C,U)=>{C.position.x=Math.cos(A+U*Math.PI/2)*.05,C.position.y=.14+Math.sin(A+U*Math.PI/2)*.05}),l.rotation.x=N?Math.sin(P*18)*.012:0,l.position.y=N?Math.abs(Math.sin(P*14))*.01:0}}}function Ll(){let i=new Jt,t=Ut("#ffcb3a",{roughness:.4}),e=Ut("#2f7fe0",{roughness:.4}),n=Ut("#2a2d33",{roughness:.45,metalness:.2}),s=new W(new oe(.74,.1,.42),n);s.position.y=.22,i.add(s);let r=new W(new oe(.7,.04,.44),e);r.position.y=.29,i.add(r);let o=new oe(.04,.24,.44),a=new oe(.7,.24,.04);for(let _ of[-.33,.33]){let p=new W(o,t);p.position.set(_,.41,0),i.add(p)}for(let _ of[-.2,.2]){let p=new W(a,t);p.position.set(0,.41,_),i.add(p)}for(let _ of[-.222,.222]){let p=new W(new oe(.62,.04,.005),e);p.position.set(0,.41,_),i.add(p)}let l=[],c=new ue(.11,.11,.06,20);for(let _ of[-.2,.2])for(let p of[-.22,.22]){let g=new Jt,y=new W(c,n);y.rotation.x=Math.PI/2,g.add(y);let M=new W(new oe(.18,.03,.065),t);g.add(M),g.position.set(_,.13,p),i.add(g),l.push(g)}let h=new W(new oe(.3,.04,.05),n);h.position.set(.48,.2,0),i.add(h);let u=[],d=new ue(.1,.1,.035,20),f=Ut("#ffd447",{roughness:.25,metalness:.6,emissive:"#a86b00",emissiveIntensity:.25});for(let _=0;_<8;_++){let p=new W(d,f),g=_%4,y=Math.floor(_/4);p.position.set(-.17+g%2*.32,.33+y*.04,g<2?-.08:.08),p.rotation.set(_%3*.12,0,_%2*.1),p.visible=!1,i.add(p),u.push(p)}en(i);let m=0;return{group:i,wheels:l,cargo:u,roll(_){m-=_/.11,l.forEach(p=>{p.rotation.z=m})}}}var y_=new ue(.4,.4,.11,44).rotateX(Math.PI/2),v_=new ni(.4,.045,12,48),lp=new ei(g_(.23,.1),{depth:.025,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:1}),M_=Ut("#ffd447",{roughness:.18,metalness:.5,emissive:"#ffb000",emissiveIntensity:.55}),mu=Ut("#e8960c",{roughness:.25,metalness:.45,emissive:"#b86a00",emissiveIntensity:.4}),$s=new Set([y_,v_,lp,M_,mu]),Ur={1:{body:"#f0a05f",deep:"#b8622c",glow:"#ff9a4a",ink:"#7a3a12",name:"bronze"},2:{body:"#eef3f8",deep:"#9fb0c2",glow:"#cfe6ff",ink:"#3d5068",name:"silver"},5:{body:"#ffd447",deep:"#e8960c",glow:"#ffc928",ink:"#8a4f00",name:"gold"},7:{body:"#ff7aa8",deep:"#d23a6e",glow:"#ff5c9a",ink:"#6e0f35",name:"ruby"}},rp={};function DE(i){if(!i)return{body:M_,deep:mu,glow:"#ffc928"};if(rp[i])return rp[i];let t=Ur[i]||Ur[5],e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.fillStyle=t.body,n.beginPath(),n.arc(64,64,62,0,Math.PI*2),n.fill(),n.lineWidth=6,n.strokeStyle=t.deep,n.beginPath(),n.arc(64,64,54,0,Math.PI*2),n.stroke(),n.font="800 84px Fredoka, Nunito, system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(255,255,255,.55)",n.fillText(String(i),64,71),n.fillStyle=t.ink,n.fillText(String(i),64,68);let s=new rs(e);s.colorSpace=nn,s.anisotropy=4,s.userData.shared=!0;let r={body:Ut(t.body,{roughness:.2,metalness:.45,emissive:t.deep,emissiveIntensity:.45}),deep:Ut(t.deep,{roughness:.25,metalness:.45,emissive:t.deep,emissiveIntensity:.35}),face:new gi({map:s,roughness:.3,metalness:.2,emissive:"#ffffff",emissiveMap:s,emissiveIntensity:.35,transparent:!0}),glow:t.glow};return $s.add(r.body),$s.add(r.deep),$s.add(r.face),rp[i]=r}var cp=new Ea(.36,40);$s.add(cp);function Dl(i=0){let t=new Jt,e=new Jt;t.add(e),e.rotation.order="YXZ";let n=DE(i);if(e.add(new W(y_,n.body)),e.add(new W(v_,n.deep)),i){let a=new W(cp,n.face);a.position.z=.058,e.add(a);let l=new W(cp,n.face);l.position.z=-.058,l.rotation.y=Math.PI,e.add(l)}else{let a=new W(lp,mu);a.position.z=.045,e.add(a);let l=new W(lp,mu);l.position.z=-.07,e.add(l)}en(e);let s=new ss(new Fi({map:ap(),color:n.glow,transparent:!0,opacity:.85,depthWrite:!1,blending:Us}));s.scale.setScalar(1.7),s.renderOrder=-1,t.add(s);let r=[];for(let a=0;a<3;a++){let l=new ss(new Fi({map:ap(),color:"#fffbe0",transparent:!0,depthWrite:!1,blending:Us}));l.scale.setScalar(.22),t.add(l),r.push(l)}let o=new W(new ls(.28,.5,40).rotateX(-Math.PI/2),new Gn({color:i?n.glow:"#ffcf33",transparent:!0,opacity:.5,depthWrite:!1}));return o.name="glow",{group:t,inner:e,glow:o,halo:s,value:i,animate(a,l){s.material.opacity=.65+Math.sin(a*3+l)*.2,r.forEach((c,h)=>{let u=a*1.6+l+h*2.1;c.position.set(Math.cos(u)*.52,Math.sin(u*1.3)*.3,Math.sin(u)*.52),c.material.opacity=.4+.6*Math.max(0,Math.sin(a*5+h*2+l))})}}}function Nl(i){let t=new Jt,e=Ut("#fff4dc"),n=Ut(i,{roughness:.45}),s=Ut("#33424a"),r=new W(new oe(1,.5,.62),e);r.position.y=.25,t.add(r);let o=new Ai;o.moveTo(-.6,0),o.lineTo(.6,0),o.lineTo(0,.36),o.closePath();let a=new W(new ei(o,{depth:.74,bevelEnabled:!1}),n);a.position.set(0,.5,-.37),t.add(a);let l=new W(new oe(.2,.3,.02),s);l.position.set(0,.15,.315),t.add(l);for(let _ of[-.32,.32]){let p=new W(new oe(.16,.14,.02),Ut("#9fdcff",{emissive:"#7cc8ff",emissiveIntensity:.5}));p.position.set(_,.3,.315),t.add(p)}let c=new W(new ue(.1,.1,.03,24).rotateX(Math.PI/2),Ut("#ffffff"));c.position.set(0,.64,.38),t.add(c);let h=new W(new oe(.015,.07,.01),s);h.position.set(0,.665,.398),t.add(h);let u=new W(new oe(.05,.015,.01),s);u.position.set(.02,.64,.398),t.add(u);let d=new W(new oe(1.3,.06,.95),Ut("#d9d2c3"));d.position.set(0,.03,.12),t.add(d);let f=new W(new ue(.012,.012,.35,6),s);f.position.set(.42,.75,-.1),t.add(f);let m=new W(new fr(.2,.12),Ut("#ff5a5f",{side:Fn}));return m.position.set(.52,.86,-.1),m.name="flag",t.add(m),en(t,!0,!0)}function dp(){let i=new Jt,t=Ut("#e8413c"),e=Ut("#2a2d33"),n=new W(new oe(.1,.12,.5),t);n.position.y=.26,i.add(n);for(let s of[-.14,.14]){let r=new W(new oe(.08,.26,.06),e);r.position.set(-.04,.13,s),i.add(r);let o=new W(new ue(.04,.04,.06,12).rotateZ(Math.PI/2),e);o.position.set(.07,.26,s),i.add(o)}return en(i)}var NE=Ae("#ffffff",{roughness:1,emissive:"#ffffff",emissiveIntensity:.18});function fp(i){let t=new Jt,e=3+Math.floor(i()*3);for(let n=0;n<e;n++){let s=.5+i()*.6,r=new W(new as(s,1),NE);r.position.set((n-e/2)*.7+i()*.3,(i()-.3)*.35,(i()-.5)*.6),r.scale.y=.7,t.add(r)}return t}var qi={bush(i){let t=new Jt,e=["#5fbf7f","#4daa6f","#6fcf8c"],n=1+Math.floor(i()*2);for(let s=0;s<n;s++){let r=new W(new as(.28+i()*.16,0),Ae(e[s%3]));r.position.set((i()-.5)*.4,.22,(i()-.5)*.4),r.scale.y=.85,t.add(r)}return t},appleTree(i){let t=new Jt,e=new W(new ue(.05,.07,.35,8),Ae("#8a5a3a"));e.position.y=.17,t.add(e);let n=new W(new as(.34,0),Ae("#4daa6f"));n.position.y=.55,t.add(n);for(let s=0;s<5;s++){let r=i()*Math.PI*2,o=.45+i()*.25,a=new W(new mi(.045,8,6),Ut("#e8413c"));a.position.set(Math.cos(r)*.3,o,Math.sin(r)*.3),t.add(a)}return t},pine(i,t=!1){let e=new Jt,n=new W(new ue(.05,.06,.2,6),Ae("#7a5236"));n.position.y=.1,e.add(n);let s=.8+i()*.4;for(let r=0;r<3;r++){let o=new W(new Vn(.32-r*.08,s*.45,7),Ae(r===2&&t?"#f4f8fb":["#3f8f5f","#4a9d69","#56ab74"][r]));o.position.y=.25+r*s*.22+s*.2,e.add(o)}return e},snowPine(i){return qi.pine(i,!0)},rock(i){let t=new Jt,e=new W(new hr(.16+i()*.14,0),Ae(["#a7b0b5","#bfc6c9","#9aa3a8"][Math.floor(i()*3)]));return e.position.y=.1,e.scale.y=.7,e.rotation.y=i()*3,t.add(e),t},flower(i){let t=new Jt,e=["#ff8fab","#ffd166","#ffffff","#c792ea","#ff9f5a"];for(let n=0;n<4;n++){let s=new W(new ue(.012,.012,.18,4),Ae("#4daa6f")),r=(i()-.5)*.45,o=(i()-.5)*.45;s.position.set(r,.09,o),t.add(s);let a=new W(new as(.055,0),Ae(e[Math.floor(i()*e.length)]));a.position.set(r,.19,o),t.add(a)}return t},lily(){let i=new Jt,t=new W(new ue(.42,.42,.02,24),Ut("#7cc6c0",{roughness:.1,metalness:.2}));t.position.y=.01,i.add(t);let e=new W(new ue(.15,.15,.02,16,1,!1,.4,Math.PI*1.8),Ae("#3f9a63"));e.position.set(.08,.03,.05),i.add(e);let n=new W(new Vn(.07,.1,6),Ae("#ff9fc0"));return n.position.set(.08,.08,.05),i.add(n),i},cactus(){let i=new Jt,t=Ae("#5aa36a"),e=new W(new wi(.08,.4,4,8),t);e.position.y=.28,i.add(e);let n=new W(new wi(.05,.16,4,8),t);return n.position.set(.12,.33,0),i.add(n),i},mesa(i){let t=new Jt,e=new W(new ue(.3,.4,.35+i()*.2,7),Ae("#d98a5a"));return e.position.y=.2,t.add(e),t},palm(i){let t=new Jt,e=new W(new ue(.04,.06,.7,6),Ae("#a97a4f"));e.position.set(0,.35,0),e.rotation.z=.15,t.add(e);for(let n=0;n<5;n++){let s=new W(new Vn(.06,.5,4),Ae("#3fa45f")),r=n/5*Math.PI*2+i();s.position.set(Math.cos(r)*.18-.05,.68,Math.sin(r)*.18),s.rotation.set(Math.sin(r)*1.2,0,-Math.cos(r)*1.2),t.add(s)}return t},coral(i){let t=new Jt;for(let e=0;e<3;e++){let n=new W(new wi(.045,.18+i()*.15,3,6),Ae(["#ff7f6e","#ff9e7a","#f06292"][e]));n.position.set((i()-.5)*.25,.15,(i()-.5)*.25),n.rotation.z=(i()-.5)*.8,t.add(n)}return t},house(i){let t=new Jt,e=new W(new oe(.4,.32,.36),Ae("#fff1d6"));e.position.y=.16,t.add(e);let n=new W(new Vn(.34,.24,4),Ae(["#d4694a","#c9584a","#e0844f"][Math.floor(i()*3)]));n.position.y=.44,n.rotation.y=Math.PI/4,t.add(n);let s=new W(new oe(.1,.1,.01),Ut("#ffe9a8",{emissive:"#ffcf5a",emissiveIntensity:.6}));return s.position.set(0,.17,.185),t.add(s),t},lighthouse(){let i=new Jt,t=new W(new ue(.1,.15,.75,12),Ae("#fff8ee"));t.position.y=.37,i.add(t);let e=new W(new ue(.125,.135,.15,12),Ae("#e2533d"));e.position.y=.32,i.add(e);let n=new W(new Vn(.14,.16,12),Ae("#e2533d"));n.position.y=.86,i.add(n);let s=new W(new ue(.08,.08,.1,12),Ut("#fff2a8",{emissive:"#ffd84a",emissiveIntensity:2}));return s.position.y=.76,i.add(s),i},hive(i){let t=new Jt;for(let e=0;e<3;e++){let n=.12+i()*.25,s=new W(new ue(.17,.17,n,6),Ae(["#f2b84b","#e9a23b","#f6c96b"][e]));s.position.set((e-1)*.3,n/2,e%2*.17),t.add(s)}return t},mangrove(i){let t=new Jt;for(let n=0;n<4;n++){let s=new W(new ue(.015,.02,.3,4),Ae("#6b4b35")),r=n*Math.PI/2+i();s.position.set(Math.cos(r)*.08,.13,Math.sin(r)*.08),s.rotation.set(Math.sin(r)*.5,0,-Math.cos(r)*.5),t.add(s)}let e=new W(new as(.33,0),Ae("#2f7a52"));return e.position.y=.48,e.scale.y=.75,t.add(e),t},crystal(i){let t=new Jt,e=["#6fd3c8","#a58be0","#8fe3f0"];for(let n=0;n<3;n++){let s=.25+i()*.35,r=new W(new dr(.1,0),Ut(e[n],{flatShading:!0,roughness:.1,metalness:.2,emissive:e[n],emissiveIntensity:.5}));r.scale.y=s/.1,r.position.set((i()-.5)*.3,s*.8,(i()-.5)*.3),r.rotation.z=(i()-.5)*.5,t.add(r)}return t}},d_=["#f2c7a5","#d9a07a","#a86f4c","#7a4a2e","#f5d6bd"],f_=["#3a2a20","#1f1b1a","#7a4a22","#d9a441","#5a3a2a"];function gu(i,t,e){let n=new Jt,s=new W(new wi(t,i,4,8),e);return s.position.y=-i/2,n.add(s),n}function op(i,t,e,n){let s=t.clone().sub(i),r=new W(new ue(e,e,s.length(),8),n);return r.position.copy(i).addScaledVector(s,.5),r.quaternion.setFromUnitVectors(new D(0,1,0),s.normalize()),r}function S_(i,t,e){let n=Ut(d_[Math.floor(i()*d_.length)],{roughness:.7}),s=Ut(f_[Math.floor(i()*f_.length)],{roughness:.8});return{skin:n,hair:s,shirt:Ut(t,{roughness:.6}),shorts:Ut(e,{roughness:.7}),shoe:Ut("#ffffff",{roughness:.5})}}function b_(i,t){let e=new Jt;e.add(new W(new mi(.075,16,12),i.skin));let n=new W(new mi(.081,16,8,0,Math.PI*2,0,Math.PI*.5),t||i.hair);return n.rotation.z=.25,e.add(n),e}function vu(i,t="#ff5a5f",e="#2f4b7c"){let n=new Jt,s=S_(i,t,e),r=new Jt;n.add(r);let o=new W(new wi(.075,.13,4,10),s.shirt);o.position.y=.47,o.rotation.z=-.15,r.add(o);let a=new W(new mi(.075,12,8),s.shorts);a.position.y=.36,a.scale.set(1,.7,1.05),r.add(a);let l=b_(s);l.position.set(.035,.66,0),r.add(l);let c=[],h=[];for(let d of[-.045,.045]){let f=gu(.24,.032,s.skin);f.position.set(0,.36,d),r.add(f),c.push(f);let m=new W(new oe(.09,.04,.05),s.shoe);m.position.set(.02,-.3,0),f.add(m);let _=new W(new ue(.042,.04,.09,10),s.shorts);_.position.y=-.04,f.add(_);let p=gu(.17,.024,s.skin);p.position.set(0,.55,d*2.1),r.add(p),h.push(p);let g=new W(new mi(.034,10,8),s.shirt);p.add(g)}en(n);let u=i()*6;return{group:n,body:r,kind:"runner",step(d){u+=d*9;let f=Math.sin(u);c[0].rotation.z=f*.75,c[1].rotation.z=-f*.75,h[0].rotation.z=-f*.8,h[1].rotation.z=f*.8,r.position.y=Math.abs(Math.cos(u))*.035}}}function Mu(i,t="#2f8cf0",e="#ffd23f"){let n=new Jt,s=S_(i,e,"#33424a"),r=Ut(t,{roughness:.35,metalness:.3}),o=Ut("#2a2d33",{roughness:.6}),a=Ut("#d9dee3",{roughness:.25,metalness:.7}),l=[];for(let T of[-.2,.2]){let x=new Jt;x.add(new W(new ni(.12,.018,8,28),o));for(let S=0;S<3;S++){let R=new W(new oe(.005,.22,.005),a);R.rotation.z=S*Math.PI/3,x.add(R)}x.position.set(T,.13,0),n.add(x),l.push(x)}let c=(T,x)=>new D(T,x,0),h=c(-.06,.34),u=c(0,.15),d=c(.15,.33);for(let[T,x]of[[c(-.2,.13),u],[c(-.2,.13),h],[h,u],[u,d],[h.clone().setX(-.04).setY(.3),d],[d,c(.2,.13)]])n.add(op(T,x,.013,r));n.add(op(d,c(.13,.41),.012,a));let f=new W(new ue(.01,.01,.18,8).rotateX(Math.PI/2),a);f.position.set(.13,.41,0),n.add(f);let m=new W(new oe(.08,.02,.045),o);m.position.set(-.07,.355,0),n.add(m);let _=new W(new oe(.07,.05,.08),Ut("#c98a4b"));_.position.set(.2,.38,0),n.add(_);let p=new Jt;n.add(p);let g=new W(new wi(.07,.13,4,10),s.shirt);g.position.set(0,.47,0),g.rotation.z=-.55,p.add(g);let y=Ut(["#ff5a5f","#3ecf8e","#ffffff","#c792ea"][Math.floor(i()*4)],{roughness:.35}),M=b_(s,y);M.position.set(.08,.6,0),p.add(M);for(let T of[-.06,.06]){let x=op(c(.03,.53).setZ(T),c(.13,.42).setZ(T*1.3),.022,s.skin);p.add(x)}let v=[];for(let T of[-.045,.045]){let x=gu(.12,.03,s.shorts);x.position.set(-.06,.37,T),p.add(x);let S=gu(.11,.025,s.skin);S.position.y=-.13,x.add(S),v.push({thigh:x,shin:S})}en(n);let b=i()*6;return{group:n,kind:"cyclist",step(T){b+=T/.12,l.forEach(x=>{x.rotation.z=-b}),v.forEach(({thigh:x,shin:S},R)=>{let A=Math.sin(b*.55+R*Math.PI);x.rotation.z=.9+A*.45,S.rotation.z=-.9-A*.35})}}}function pp(i,t="#ff5a5f",e=!1){let n=new Jt,s=Ut(t,{roughness:.3,metalness:.15}),r=Ut("#bfe6ff",{roughness:.1,metalness:.1,emissive:"#7cc8ff",emissiveIntensity:.25}),o=Ut("#2a2d33",{roughness:.7}),a=Ut("#e6eaee",{roughness:.25,metalness:.6}),l=new W(new ei(Nr(.62,.3,.09),{depth:.14,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3}).rotateX(Math.PI/2),s);l.position.y=.25,n.add(l);let c=new W(new ei(Nr(.32,.26,.07),{depth:.11,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3}).rotateX(Math.PI/2),r);c.position.set(-.04,.36,0),n.add(c);let h=new W(new oe(.28,.025,.25),s);if(h.position.set(-.04,.385,0),n.add(h),e){let _=new W(new oe(.08,.04,.12),Ut("#fff6c2",{emissive:"#ffd23f",emissiveIntensity:.6}));_.position.set(-.04,.42,0),n.add(_)}let u=[];for(let _ of[-.19,.19])for(let p of[-.15,.15]){let g=new Jt;g.add(new W(new ue(.075,.075,.06,18).rotateX(Math.PI/2),o));let y=new W(new ue(.035,.035,.065,12).rotateX(Math.PI/2),a);g.add(y),g.position.set(_,.075,p),n.add(g),u.push(g)}let d=[];for(let _ of[-.1,.1]){let p=new W(new oe(.02,.04,.06),Ut("#fffbe0",{emissive:"#fff3b0",emissiveIntensity:1.2}));p.position.set(.325,.2,_),n.add(p),d.push(p);let g=new W(new oe(.02,.04,.05),Ut("#ff3b30",{emissive:"#ff3b30",emissiveIntensity:.8}));g.position.set(-.325,.2,_),n.add(g)}let f=new W(new oe(.03,.04,.3),a);f.position.set(.33,.13,0),n.add(f),en(n);let m=0;return{group:n,kind:"car",lights:d,step(_){m+=_/.075,u.forEach(p=>{p.rotation.z=-m})}}}function mp(){let i=new Jt,t=Ut("#3a4750",{roughness:.5,metalness:.3}),e=new W(new ue(.025,.035,.9,8),t);e.position.y=.45,i.add(e);let n=new W(new ue(.015,.015,.2,6).rotateZ(Math.PI/2),t);n.position.set(.09,.88,0),i.add(n);let s=new W(new mi(.06,14,10),Ut("#fff3c4",{emissive:"#ffd27a",emissiveIntensity:2.2}));return s.position.set(.18,.84,0),i.add(s),en(i)}var kn=i=>440*Math.pow(2,(i-69)/12),gp=[0,2,4,7,9],Su=class{constructor(){this.ctx=null,this.sfxOn=!0,this.musicOn=!0,this.mode="intro",this._sched=null,this._chuffAlt=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=.9;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,this.master.connect(n).connect(e.destination),this.sfx=e.createGain(),this.sfx.gain.value=this.sfxOn?1:0,this.sfx.connect(this.master),this.music=e.createGain(),this.music.gain.value=0,this.music.connect(this.master),this.verb=e.createConvolver();let s=e.sampleRate*2.2,r=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){let l=r.getChannelData(a);for(let c=0;c<s;c++)l[c]=(Math.random()*2-1)*Math.pow(1-c/s,3.2)}this.verb.buffer=r,this.verbIn=e.createGain(),this.verbIn.gain.value=.35,this.verbIn.connect(this.verb).connect(this.master),this.noiseBuf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=Math.random()*2-1;this.layers={};for(let a of["lead","bass","pad","perc"]){let l=e.createGain();l.connect(this.music),this.layers[a]=l}this.setMode(this.mode),this.musicOn&&this.startMusic()}get now(){return this.ctx?this.ctx.currentTime:0}get ready(){return!!this.ctx&&this.ctx.state==="running"}setSfx(t){this.sfxOn=t,this.sfx&&this.sfx.gain.setTargetAtTime(t?1:0,this.now,.03)}setMusic(t){this.musicOn=t,this.ctx&&(t?this.startMusic():this.stopMusic())}setMode(t){if(this.mode=t,!this.ctx)return;let e={intro:[.55,.5,.35,.45],game:[.28,.42,.3,.18],win:[.6,.5,.4,.5]}[t];["lead","bass","pad","perc"].forEach((n,s)=>this.layers[n].gain.setTargetAtTime(e[s],this.now,.6))}_osc({type:t="sine",f:e,t:n=this.now,dur:s=.2,gain:r=.1,attack:o=.005,glide:a,dest:l,detune:c=0,verb:h=0}){let u=this.ctx,d=u.createOscillator(),f=u.createGain();if(d.type=t,d.frequency.setValueAtTime(e,n),d.detune.value=c,a&&d.frequency.exponentialRampToValueAtTime(a,n+s),f.gain.setValueAtTime(1e-4,n),f.gain.exponentialRampToValueAtTime(r,n+o),f.gain.exponentialRampToValueAtTime(1e-4,n+s),d.connect(f).connect(l||this.sfx),h){let m=u.createGain();m.gain.value=h,f.connect(m).connect(this.verbIn)}return d.start(n),d.stop(n+s+.05),d}_noise({t=this.now,dur:e=.2,gain:n=.1,type:s="bandpass",f:r=1e3,f2:o,q:a=1,attack:l=.004,dest:c,verb:h=0}){let u=this.ctx,d=u.createBufferSource(),f=u.createBiquadFilter(),m=u.createGain();if(d.buffer=this.noiseBuf,f.type=s,f.frequency.setValueAtTime(r,t),f.Q.value=a,o&&f.frequency.exponentialRampToValueAtTime(o,t+e),m.gain.setValueAtTime(1e-4,t),m.gain.exponentialRampToValueAtTime(n,t+l),m.gain.exponentialRampToValueAtTime(1e-4,t+e),d.connect(f).connect(m).connect(c||this.sfx),h){let _=u.createGain();_.gain.value=h,m.connect(_).connect(this.verbIn)}d.start(t,Math.random()*1.5),d.stop(t+e+.05)}_bell(t,e,n=.08,s=.9,r){this._osc({f:t,t:e,dur:s,gain:n,verb:.5,dest:r}),this._osc({f:t*2.01,t:e,dur:s*.6,gain:n*.35,verb:.5,dest:r}),this._osc({f:t*3.98,t:e,dur:s*.3,gain:n*.15,dest:r})}_can(){return!!this.ctx&&this.sfxOn}pop(t=1){if(!this._can())return;let e=this.now;this._osc({f:880*t,glide:440*t,dur:.09,gain:.12,type:"sine"}),this._noise({t:e,dur:.05,gain:.04,f:3e3,q:.7})}unpop(){this._can()&&this._osc({f:420,glide:700,dur:.1,gain:.08,type:"triangle"})}hover(){this._can()&&this._osc({f:1600,dur:.035,gain:.025,type:"sine"})}click(){this._can()&&(this._osc({f:620,glide:380,dur:.07,gain:.07,type:"triangle"}),this._noise({dur:.03,gain:.03,f:2500}))}chuff(t=1){if(!this._can())return;let e=this.now,n=this._chuffAlt=1-this._chuffAlt;this._noise({t:e,dur:.16,gain:.05*t*(n?1:.7),f:n?900:650,f2:300,q:.9,attack:.006}),this._osc({t:e,f:95,glide:60,dur:.09,gain:.04*t})}clack(){if(!this._can())return;let t=this.now;for(let e of[0,.075])this._noise({t:t+e,dur:.035,gain:.07,type:"highpass",f:2200,q:.5,attack:.001}),this._osc({t:t+e,f:1900,glide:1200,dur:.03,gain:.025,type:"square"})}coin(t=0){if(!this._can())return;let e=this.now,n=72+gp[t%5]+12*Math.floor(t/5);this._bell(kn(n),e,.09,.8),this._bell(kn(n+7),e+.07,.07,.9),this._noise({t:e,dur:.25,gain:.025,type:"highpass",f:7e3,verb:.4})}uncoin(){this._can()&&this._osc({f:900,glide:500,dur:.18,gain:.05,type:"triangle",verb:.2})}bump(){this._can()&&(this._osc({f:160,glide:70,dur:.18,gain:.14,type:"sine"}),this._noise({dur:.08,gain:.05,type:"lowpass",f:600}))}clang(){if(!this._can())return;let t=this.now;[220,563,897,1251].forEach((e,n)=>this._osc({t,f:e,dur:.7-n*.12,gain:.05/(n+1),type:"sine",verb:.5})),this._noise({t,dur:.12,gain:.08,type:"lowpass",f:900})}whoosh(t=!0){this._can()&&this._noise({dur:.55,gain:.09,f:t?300:3e3,f2:t?3500:250,q:1.4,attack:.25,verb:.3})}hint(){if(!this._can())return;let t=this.now;[79,83,86,91].forEach((e,n)=>this._bell(kn(e),t+n*.07,.05,.6))}miss(){if(!this._can())return;let t=this.now;this._osc({t,f:392,glide:370,dur:.25,gain:.08,type:"triangle",verb:.3}),this._osc({t:t+.24,f:311,glide:262,dur:.45,gain:.08,type:"triangle",verb:.3})}whistle(t=!1){if(!this._can())return;let e=this.ctx,n=this.now,s=t?[[0,.42],[.55,.9]]:[[0,.35]];for(let[r,o]of s){let a=n+r,l=e.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.09,a+.06),l.gain.setValueAtTime(.09,a+o-.08),l.gain.exponentialRampToValueAtTime(1e-4,a+o),l.connect(this.sfx);let c=e.createGain();c.gain.value=.5,l.connect(c).connect(this.verbIn);let h=e.createOscillator(),u=e.createGain();h.frequency.value=6,u.gain.value=6,h.connect(u);for(let[d,f]of[[587,1],[740,.8],[880,.6]]){let m=e.createOscillator(),_=e.createGain();m.type="triangle",m.frequency.setValueAtTime(d*.94,a),m.frequency.exponentialRampToValueAtTime(d,a+.08),u.connect(m.detune),_.gain.value=f*.33,m.connect(_).connect(l),m.start(a),m.stop(a+o+.05)}h.start(a),h.stop(a+o+.05),this._noise({t:a,dur:o,gain:.03,f:1800,q:2,attack:.05})}}fanfare(){if(!this._can())return;let t=this.now+.5;[60,64,67,72,76,79,84].forEach((e,n)=>this._bell(kn(e+12),t+n*.075,.06,.9)),[60,64,67,72].forEach(e=>this._osc({t:t+.6,f:kn(e),dur:1.6,gain:.04,type:"triangle",attack:.05,verb:.6}))}rustle(){if(!this._can())return;let t=this.now;this._noise({t,dur:.28,gain:.07,type:"bandpass",f:2600,f2:1400,q:.6,attack:.02}),this._noise({t:t+.12,dur:.22,gain:.05,type:"bandpass",f:3200,f2:1800,q:.6,attack:.02})}bell(){if(!this._can())return;let t=this.now;this._bell(kn(88),t,.08,1.2),this._bell(kn(84),t+.18,.07,1.4)}chirp(){if(!this._can())return;let t=this.now,e=2600+Math.random()*1400,n=2+Math.floor(Math.random()*3);for(let s=0;s<n;s++)this._osc({t:t+s*.09,f:e,glide:e*(1.25+Math.random()*.3),dur:.06,gain:.018,verb:.4})}rattle(){if(!this._can())return;let t=this.now;for(let e=0;e<5;e++)this._osc({t:t+e*.045,f:1800+Math.random()*900,dur:.05,gain:.03,type:"triangle"})}honk(){if(!this._can())return;let t=this.now;for(let e of[0,.2])this._osc({t:t+e,f:415,dur:.15,gain:.035,type:"square",attack:.01}),this._osc({t:t+e,f:523,dur:.15,gain:.03,type:"square",attack:.01})}ring(){if(!this._can())return;let t=this.now;this._bell(2350,t,.05,.5),this._bell(2350,t+.16,.05,.7)}hup(){this._can()&&(this._osc({f:520,glide:900,dur:.14,gain:.07,type:"triangle"}),this._noise({t:this.now+.18,dur:.06,gain:.04,type:"lowpass",f:500}))}exact(){if(!this._can())return;let t=this.now;[72,76,79,84,88].forEach((e,n)=>this._bell(kn(e),t+n*.06,.06,.9))}over(){if(!this._can())return;let t=this.now;this._osc({t,f:330,glide:220,dur:.3,gain:.08,type:"sawtooth",verb:.2}),this._osc({t,f:332,glide:222,dur:.3,gain:.05,type:"square"})}star(t){this._can()&&this._bell(kn(76+gp[t%5]+12*Math.floor(t/5)),this.now,.07,.7)}startMusic(){!this.ctx||this._sched||(this.music.gain.cancelScheduledValues(this.now),this.music.gain.setTargetAtTime(.34,this.now,.8),this.bpm=98,this.step=0,this.nextT=this.now+.1,this._melody=this._compose(),this._sched=setInterval(()=>this._tick(),25))}stopMusic(){this._sched&&(clearInterval(this._sched),this._sched=null,this.music.gain.setTargetAtTime(0,this.now,.25))}_compose(){let t=7,e=()=>(t=t*16807%2147483647)/2147483647,n=[];for(let o=0;o<2;o++)gp.forEach(a=>n.push(72+a+12*o));let s=[],r=4;for(let o=0;o<64;o++){let a=o%8===7||e()<.22;r=Math.max(0,Math.min(n.length-1,r+Math.round((e()-.5)*3))),s.push(a?null:n[r])}for(let o=32;o<64;o++)o%8<4&&(s[o]=s[o-32]);return s}_tick(){let t=this.ctx,e=60/this.bpm/2;for(this.nextT<t.currentTime-.2&&(this.nextT=t.currentTime+.05);this.nextT<t.currentTime+.15;)this._play(this.step,this.nextT,e),this.nextT+=e,this.step=(this.step+1)%64}_play(t,e,n){let s=this.layers,r=[[48,52,55],[43,47,50],[45,48,52],[41,45,48]],o=Math.floor(t/8)%4,a=t%8,l=r[o],c=this._melody[t];c&&(this._osc({f:kn(c),t:e,dur:.45,gain:.07,dest:s.lead,verb:.35}),this._osc({f:kn(c)*4,t:e,dur:.08,gain:.012,dest:s.lead}),this._osc({f:kn(c)*2,t:e,dur:.2,gain:.015,type:"triangle",dest:s.lead})),(a===0||a===4)&&this._osc({f:kn(l[0]-12+(a===4?7:0)),t:e,dur:n*3.2,gain:.12,type:"sine",dest:s.bass}),a===6&&this._osc({f:kn(l[0]-12+12),t:e,dur:n*1.5,gain:.07,type:"sine",dest:s.bass}),a===0&&l.forEach((h,u)=>{for(let d of[-7,7])this._osc({f:kn(h+12),t:e,dur:n*8.4,gain:.018,type:"triangle",attack:.4,detune:d,dest:s.pad,verb:u===0?.4:0})}),a%2===1&&this._noise({t:e,dur:.05,gain:.03,type:"highpass",f:7e3,dest:s.perc}),(a===0||a===4)&&this._osc({f:120,glide:45,t:e,dur:.16,gain:.12,dest:s.perc})}};function T_({spawnPuff:i,audio:t}){let e=new Jt,n=ci(2024),s=new W(new ue(6.4,6.2,.4,56),Ut("#c4ebc9",{roughness:.9}));s.position.y=-.2,s.receiveShadow=!0,s.castShadow=!0,e.add(s);let r=new ue(6.2,2.6,2.6,28,3),o=r.attributes.position;for(let P=0;P<o.count;P++)o.getY(P)<1.2&&(o.setX(P,o.getX(P)*(.9+n()*.2)),o.setZ(P,o.getZ(P)*(.9+n()*.2)),o.setY(P,o.getY(P)-n()*.3));r.computeVertexNormals();let a=new W(r,Ae("#b98a62"));a.position.y=-1.7,e.add(a);let l=new W(new ni(6.3,.12,8,64).rotateX(Math.PI/2),Ae("#9fd8a8"));l.position.y=-.38,e.add(l);for(let P=0;P<7;P++){let N=n()*Math.PI*2,C=1+n()*2.5,U=new W(new hr(.3+n()*.5,0),Ae(["#a07552","#8c6446","#b58a64"][P%3]));U.position.set(Math.cos(N)*C,-3.1-n()*.8,Math.sin(N)*C),e.add(U)}let c=[],h=180;for(let P=0;P<h;P++){let N=P/h*Math.PI*2,C=Math.cos(N)*4.3,U=Math.sin(N)*2.5+Math.sin(2*N)*.35;c.push(Al(C,U))}let u=new Or(e,"#a9d6b0");u.add(c,!0),u.finish();let d=[0];for(let P=1;P<=h;P++)d.push(d[P-1]+c[P%h].distanceTo(c[P-1]));let f=d[h],m=P=>{P=(P%f+f)%f;let N=1;for(;d[N]<P;)N++;let C=c[N-1],U=c[N%h],k=(P-d[N-1])/(d[N]-d[N-1]);return{p:C.clone().lerp(U,k),d:U.clone().sub(C).normalize()}},_=new ue(.19,.19,.1,28),p=new ni(.19,.035,8,32).rotateX(Math.PI/2);for(let P=0;P<8;P++){let N=m(P/8*f).p,C=new W(_,Ut(P%3===0?"#2f8cf0":"#ffffff",{roughness:.4}));C.position.set(N.x,.12,N.y),C.castShadow=!0,e.add(C);let U=new W(p,Ut("#2d3e45"));U.position.set(N.x,.17,N.y),e.add(U)}let g=[];for(let P=0;P<5;P++){let N=(P+.5)/5*f,C=m(N).p,U=Dl();U.group.position.set(C.x,.8,C.y),U.inner.rotation.x=-.4,U.glow.position.set(C.x,.06,C.y),e.add(U.group,U.glow),g.push({c:U,s:N,hop:0,phase:P})}let y=Nl("#2f6b4f");y.position.set(0,0,-.05),y.scale.setScalar(1.1),e.add(y);let M=["appleTree","pine","bush","flower","rock","bush","pine","house"];for(let P=0;P<26;P++){let N=P/26*Math.PI*2+n()*.2,C=5.1+n()*.8,U=qi[M[P%M.length]](n);U.position.set(Math.cos(N)*C,0,Math.sin(N)*C*.95),U.rotation.y=n()*6,U.scale.setScalar(.9+n()*.4),en(U),e.add(U)}for(let[P,N]of[[-2.2,.6],[2.3,-.5],[-1.2,-1.1],[1.6,1]]){let C=qi.flower(n);C.position.set(P,0,N),e.add(C)}let v=[];for(let P=0;P<2500&&v.length<220;P++){let N=n()*Math.PI*2,C=Math.sqrt(n())*5.9,U=Al(Math.cos(N)*C,Math.sin(N)*C);U.length()<1.3||c.some(k=>k.distanceTo(U)<.6)||v.push(U)}e.add(Pl(v,n));let b=Il(),T=Ll();e.add(b.group,T.group),T.cargo.slice(0,3).forEach(P=>{P.visible=!0});let x=2,S=2,R=0,A=0,L=2.3;return{group:e,update(P,N,C){if(!e.visible)return;x+=L*P;let U=m(x),k=m(x-.98);b.group.position.set(U.p.x,.02,U.p.y),b.group.rotation.y=Math.atan2(-U.d.y,U.d.x),T.group.position.set(k.p.x,.02,k.p.y),T.group.rotation.y=Math.atan2(-k.d.y,k.d.x),b.roll(x-S,N,!0),T.roll(x-S),R-=P,R<=0&&(R=.16,b.group.updateMatrixWorld(),i(b.chimneyTop.clone().applyMatrix4(b.group.matrixWorld))),A+=x-S,C&&A>.75&&(A=0,t.chuff(.45));for(let z of g)((S-z.s)%f+f)%f>((x-z.s)%f+f)%f&&(pt.fromTo(z,{hop:0},{hop:1,duration:.9,ease:"power1.out"}),pt.to(z.c.inner.rotation,{y:`+=${Math.PI*4}`,duration:.9,ease:"power3.out"})),z.c.group.position.y=.8+Math.sin(N*2+z.phase)*.06+Math.sin(z.hop*Math.PI)*.7,z.c.animate(N,z.phase);y.getObjectByName("flag").rotation.y=Math.sin(N*3)*.35,S=x}}}var{V2:E_}=Vo;function OE(i,t,e,n,s,r=.12){s=Math.min(s,e-.01,n-.01);let o=[],a=[[e-s,n-s,0],[-(e-s),n-s,Math.PI/2],[-(e-s),-(n-s),Math.PI],[e-s,-(n-s),Math.PI*1.5]],l=Math.max(6,Math.ceil(s*Math.PI/2/r));return a.forEach(([c,h,u],d)=>{for(let M=0;M<=l;M++){let v=u+M/l*Math.PI/2;o.push(E_(i+c+Math.cos(v)*s,t+h+Math.sin(v)*s))}let[f,m,_]=a[(d+1)%4],p=E_(i+f+Math.cos(_)*s,t+m+Math.sin(_)*s),g=o[o.length-1],y=Math.floor(g.distanceTo(p)/r);for(let M=1;M<y;M++)o.push(g.clone().lerp(p,M/y))}),o}function Wo(i){let t=[0];for(let n=1;n<=i.length;n++)t.push(t[n-1]+i[n%i.length].distanceTo(i[n-1]));let e=t[i.length];return{L:e,at(n,s=0){n=(n%e+e)%e;let r=0,o=i.length;for(;o-r>1;){let u=r+o>>1;t[u]<=n?r=u:o=u}let a=i[r],l=i[o%i.length],c=l.clone().sub(a).normalize(),h=a.clone().lerp(l,(n-t[r])/(t[o]-t[r]||1));return h.x+=c.y*s,h.y-=c.x*s,{p:h,d:c}}}}function w_(i,{len:t,gap:e,width:n,y:s,off:r=0,color:o,h:a=.012}){let l=Wo(i),c=Math.floor(l.L/(t+e)),h=new Bi(new oe(t,a,n),Ut(o,{roughness:.6}),c),u=new Ke;for(let d=0;d<c;d++){let{p:f,d:m}=l.at(d*(t+e)+t/2,r);u.position.set(f.x,s,f.y),u.rotation.set(0,Math.atan2(-m.y,m.x),0),u.updateMatrix(),h.setMatrixAt(d,u.matrix)}return h.receiveShadow=!0,h}function A_(i,t,e){let n=ci(e),s=new Jt,{cx:r,cz:o}=i,a=i.w/2,l=i.d/2,c=.9,h=-.3,u=.72,d=1.86,f=3.16,m=.92,_=.78,p=1.36,g=f+p/2+.42,y=(a+g)*2,M=(l+g)*2,b="#"+new Bt(t.board).lerp(new Bt("#9fd39a"),.45).getHexString(),T=Cl(b);T.repeat.set(.28,.28);let x=(st,_t,J,mt,ce,Ct)=>{let Kt=new ei(Nr(st,_t,c+g),{depth:J,bevelEnabled:!0,bevelSize:.1,bevelThickness:.06,bevelSegments:3,curveSegments:18});Kt.rotateX(Math.PI/2);let $t=new W(Kt,Ut(Ct?"#ffffff":mt,{roughness:.95,map:Ct}));return $t.position.set(r,ce,o),$t.receiveShadow=!0,s.add($t),$t};x(y,M,.2,b,h-.06,T);let S=new Bt(t.board).lerp(new Bt("#8a6448"),.66);x(y-.1,M-.1,.5,S,h-.32,null),x(y-1.2,M-1.2,.4,S.clone().multiplyScalar(.78),h-.82,null).castShadow=!1;let R=st=>OE(r,o,a+st,l+st,c+st),A=(st,_t,J,mt,ce=.85)=>{let Ct=new W(Fr(st,_t,J,!0),Ut(mt,{roughness:ce}));return Ct.receiveShadow=!0,s.add(Ct),Ct},L=(st,_t,J,mt,ce=.035)=>{let Ct=Wo(st),Kt=[];for(let $t=0;$t<Ct.L;$t+=.12)Kt.push(Ct.at($t,_t).p);return A(Kt,ce,J,mt,.6)},P=R(u);A(P,m+.08,h+.012,"#f3efe6"),A(P,m,h+.018,"#d8664a",.9);for(let st of[-m/2+.04,0,m/2-.04])L(P,st,h+.022,"#fff8ee");let N=Wo(P);{let{p:st,d:_t}=N.at(N.L*.06);for(let J=0;J<6;J++)for(let mt=0;mt<2;mt++){let ce=new W(new oe(.07,.006,m/6),Ut((J+mt)%2?"#22262b":"#ffffff")),Ct=Math.atan2(-_t.y,_t.x),Kt=(J-2.5)*(m/6),$t=(mt-.5)*.07;ce.position.set(st.x+_t.x*$t+_t.y*Kt,h+.026,st.y+_t.y*$t-_t.x*Kt),ce.rotation.y=Ct,s.add(ce)}}let C=R(d);A(C,_+.08,h+.012,"#e9eef2"),A(C,_,h+.018,"#4f9fd9",.85),s.add(w_(C,{len:.22,gap:.2,width:.035,y:h+.024,color:"#ffffff"}));let U=Wo(C);for(let st=0;st<8;st++){let{p:_t,d:J}=U.at((st+.5)/8*U.L,.2),mt=new Jt;for(let ce of[-.07,.07]){let Ct=new W(new ls(.035,.05,18).rotateX(-Math.PI/2),Ut("#ffffff"));Ct.position.x=ce,mt.add(Ct)}mt.position.set(_t.x,h+.025,_t.y),mt.rotation.y=Math.atan2(-J.y,J.x),s.add(mt)}let k=R(f);A(k,p+.14,h+.012,"#d9d6cf"),A(k,p,h+.02,"#4b5260",.95);for(let st of[-p/2+.05,p/2-.05])L(k,st,h+.024,"#f4f4f0",.03);s.add(w_(k,{len:.3,gap:.24,width:.04,y:h+.026,color:"#ffd23f"}));let z=Wo(k);for(let st=0;st<14;st++){let{p:_t,d:J}=z.at((st+.25)/14*z.L,p/2+.2),mt=mp();mt.position.set(_t.x,h,_t.y),mt.rotation.y=Math.atan2(-J.y,J.x)+Math.PI/2,s.add(mt)}let ot=t.decor||["bush"],X=Wo(R((d+f)/2-.05));for(let st=0;st<22;st++){let{p:_t}=X.at((st+n())/22*X.L,(n()-.5)*.06),J=qi[["bush","flower"][st%2]](n);J.position.set(_t.x,h,_t.y),J.scale.setScalar(.45+n()*.2),J.rotation.y=n()*6,en(J),s.add(J)}for(let[st,_t]of[[1,1],[-1,1],[-1,-1],[1,-1]]){let J=qi[ot[Math.floor(n()*ot.length)]](n),mt=(c+g)*.42;J.position.set(r+st*(a+g-mt),h,o+_t*(l+g-mt)),J.scale.setScalar(.85),en(J),s.add(J)}let Q=[],et=(st,_t,J,mt,ce)=>{st.group.scale.setScalar(st.kind==="car"?1.55:1.75);let Ct=new W(new oe(.7,.8,.45),new Gn({visible:!1}));Ct.position.y=.4,st.group.add(Ct),s.add(st.group),Q.push({obj:st,P:_t,s:J,speed:mt,off:ce,boost:0,hop:0,honk:0})};et(vu(n,"#ff5a5f","#2f4b7c"),N,N.L*.1,1.05,-.21),et(vu(n,"#3ecf8e","#33424a"),N,N.L*.55,1.2,.21),et(Mu(n,"#2f8cf0","#ffd23f"),U,U.L*.3,1.9,0),et(Mu(n,"#ff7a3d","#c792ea"),U,U.L*.8,1.6,0),[["#ff5a5f",!1],["#ffd23f",!0],["#5ac8fa",!1],["#9b7ae0",!1]].forEach(([st,_t],J)=>{let mt=J<2;et(pp(n,st,_t),z,z.L*(J*.27+.05),mt?2.8:-2.5,mt?.33:-.33)});let Wt=Q.map(st=>[st.obj.group,st.obj.kind]);function Z(st,_t){for(let J of Q){let mt=J.speed*(1+J.boost),ce=mt*st;J.s+=ce;let{p:Ct,d:Kt}=J.P.at(J.s,J.off),$t=mt>=0?Kt:Kt.clone().negate(),it=J.obj.group;it.position.set(Ct.x,h+.005+J.hop,Ct.y);let ht=Math.atan2(-$t.y,$t.x)-it.rotation.y;ht=Math.atan2(Math.sin(ht),Math.cos(ht)),it.rotation.y+=ht*Math.min(1,st*12),J.obj.step(Math.abs(ce)),J.boost*=Math.exp(-st*.8),J.obj.kind==="car"&&J.obj.lights.forEach(Nt=>{Nt.material.emissiveIntensity=1+Math.max(0,J.honk)*3}),J.honk-=st}}function ft(st,_t){let J=Q.find(mt=>mt.obj.group===st);J&&(J.boost=J.obj.kind==="car"?1.4:1.8,J.obj.kind==="car"?(J.honk=.6,_t.fromTo(st.scale,{y:st.scale.x*.8},{y:st.scale.x,duration:.6,ease:"elastic.out(1, 0.3)"})):_t.fromTo(J,{hop:0},{keyframes:[{hop:.35,duration:.22,ease:"power2.out"},{hop:0,duration:.3,ease:"bounce.out"}]}))}return{group:s,props:Wt,update:Z,poke:ft,extent:g}}var{V2:Mi}=Vo,Bl={classic:pu.map((i,t)=>ip(i,t,"classic")),target:pu.map((i,t)=>ip(i,t,"target"))},Ln=Bl.classic,bu=100,tr=1.7,L_=.98,Ol=new Bt("#2f8cf0"),Pp={orchard:{board:"#c4ebc9",bg:"#5bb8a6",accent:"#2f6b4f",decor:["appleTree","bush","bush","flower"]},lighthouse:{board:"#d2efe9",bg:"#3fa6b3",accent:"#1f5d73",decor:["rock","bush","lighthouse","rock"]},canyon:{board:"#f6dcbd",bg:"#d98c5f",accent:"#8a3b22",decor:["mesa","cactus","rock","cactus"]},meadow:{board:"#ecdcf0",bg:"#a77fb5",accent:"#6a3f78",decor:["flower","bush","flower","flower"]},lotus:{board:"#cdeedd",bg:"#4fa98f",accent:"#2b6b57",decor:["lily","lily","bush","flower"]},pine:{board:"#d2e8d4",bg:"#4f8f6b",accent:"#2f5a43",decor:["pine","pine","rock"]},river:{board:"#d6eef1",bg:"#5aa6b8",accent:"#255b70",decor:["pine","rock","bush"]},coral:{board:"#f8edcf",bg:"#3fb5b0",accent:"#16656a",decor:["palm","coral","rock"]},canal:{board:"#e2e8eb",bg:"#6f8fa3",accent:"#36505f",decor:["house","house","bush"]},peaks:{board:"#e8e5f3",bg:"#6c6a9c",accent:"#46437a",decor:["snowPine","rock","snowPine"]},honey:{board:"#fbedc6",bg:"#e0a94a",accent:"#7a4c12",decor:["hive","flower","bush"]},clock:{board:"#e7e4f1",bg:"#5d5a8a",accent:"#45416f",decor:["house","house","pine"]},mangrove:{board:"#d5ead8",bg:"#3f7d63",accent:"#28553f",decor:["mangrove","bush","mangrove"]},crystal:{board:"#ece4f3",bg:"#4a4372",accent:"#5b4a8a",decor:["crystal","crystal","rock"]},aurora:{board:"#dfeaf1",bg:"#24405c",accent:"#2a4a68",decor:["snowPine","snowPine","rock"]}},Ip="#5bb8a6",Lu={easy:"EASY",medium:"MEDIUM",hard:"HARD"},D_={easy:1,medium:2,hard:3},UE=["zero","one","two","three","four","five","six","seven","eight"],Lp='<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>',It=i=>document.getElementById(i);pt.ticker.lagSmoothing(0);var Ft=new Su,fn=It("scene"),$i=new Bh({canvas:fn,antialias:!0,powerPreference:"high-performance"}),N_=Math.min(window.devicePixelRatio,2);$i.setPixelRatio(N_);$i.shadowMap.enabled=!0;$i.shadowMap.type=gr;$i.toneMapping=xr;$i.toneMappingExposure=1;var Jn=new cr,Je=new En(30,1,.1,400),FE=new Ro($i);Jn.environment=FE.fromScene(new au,.04).texture;Jn.environmentIntensity=.45;var O_=new za(16777215,11063232,1.35);Jn.add(O_);var vn=new Va(16774888,2.3);vn.position.set(-7,16,9);vn.castShadow=!0;vn.shadow.mapSize.set(2048,2048);Object.assign(vn.shadow.camera,{left:-16,right:16,top:12,bottom:-12,near:1,far:60});vn.shadow.bias=-4e-4;vn.shadow.normalBias=.02;vn.shadow.radius=4;vn.shadow.blurSamples=12;Jn.add(vn,vn.target);var Hr=new hu($i);Hr.setPixelRatio(N_);Hr.addPass(new uu(Jn,Je));var U_=new Go(new lt(256,256),.55,.4,1.9);Hr.addPass(U_);Hr.addPass(new du);var Bu=document.createElement("canvas");Bu.width=2;Bu.height=256;var Dp=new rs(Bu);Dp.colorSpace=nn;Jn.background=Dp;var Mp={color:new Bt(Ip)};function F_(){let i=Bu.getContext("2d"),t=Mp.color,e=t.clone().lerp(new Bt("#ffffff"),.32),n=t.clone(),s=t.clone().multiplyScalar(.72),r=i.createLinearGradient(0,0,0,256);r.addColorStop(0,"#"+e.getHexString()),r.addColorStop(.55,"#"+n.getHexString()),r.addColorStop(1,"#"+s.getHexString()),i.fillStyle=r,i.fillRect(0,0,2,256),Dp.needsUpdate=!0,document.body.style.backgroundColor="#"+n.getHexString(),O_.groundColor.copy(t).lerp(new Bt("#ffffff"),.45)}function B_(i,t=1.2){let e=Mp.color.clone(),n=new Bt(i),s={t:0};pt.to(s,{t:1,duration:t,ease:"power2.inOut",onUpdate:()=>{Mp.color.copy(e).lerp(n,s.t),F_()}})}F_();var Np=new Jt;Jn.add(Np);{let i=ci(99);for(let t=0;t<16;t++){let e=fp(i),n=t/16*Math.PI*2+i()*.3,s=15+i()*10,r=Math.sin(n)<.15;e.position.set(Math.cos(n)*s,r?-1+i()*4:-4.5-i()*2.5,Math.sin(n)*s*.8-2),e.scale.setScalar(1.2+i()*1.6),e.userData={bob:i()*6,speed:.15+i()*.2},Np.add(e)}}var z_=[];{let i=ci(42);for(let t=0;t<5;t++){let e=up();e.radius=6+i()*6,e.height=6+i()*2.5,e.speed=(.18+i()*.16)*(t%3?1:-1),e.angle=i()*Math.PI*2,e.phase=i()*6,e.cx=(i()-.5)*6,e.cz=(i()-.5)*4,e.group.scale.setScalar(.9+i()*.3),Jn.add(e.group),z_.push(e)}}function BE(i,t){for(let e of z_){e.angle+=e.speed*i;let n=e.cx+Math.cos(e.angle)*e.radius,s=e.cz+Math.sin(e.angle)*e.radius*.7,r=-Math.sin(e.angle)*Math.sign(e.speed),o=Math.cos(e.angle)*.7*Math.sign(e.speed);e.group.position.set(n,e.height+Math.sin(t*.8+e.phase)*.3,s),e.group.rotation.y=Math.atan2(-o,r);let a=Math.sin(t*.4+e.phase)>.55;e.flap(a?.35:t*13+e.phase)}}function k_(){let i=window.innerWidth,t=window.innerHeight;$i.setSize(i,t,!1),Hr.setSize(i,t),Je.aspect=i/t}var zr=new Jt;Jn.add(zr);var zE=hp(),Eu=[];function zu(i,t=!1){let e=new ss(new Fi({map:zE,color:"#f3f5f7",transparent:!0,opacity:.9,depthWrite:!1}));e.material.rotation=Math.random()*Math.PI*2,e.position.copy(i),zr.add(e),Eu.push({m:e,age:0,life:t?2.2:1.4,vx:(Math.random()-.5)*.25,vz:(Math.random()-.5)*.25-.1,s:t?1.6:1})}var kE=new dr(.055,0),wu=[];function Du(i,t,e=14,n=2.2,s=.8,r=2.5){for(let o=0;o<e;o++){let a=t[o%t.length],l=new W(kE,new gi({color:a,emissive:a,emissiveIntensity:3.5,transparent:!0}));l.position.copy(i),zr.add(l);let c=Math.random()*Math.PI*2,h=n*(.4+Math.random()*.6);wu.push({m:l,age:0,life:s*(.7+Math.random()*.6),v:new D(Math.cos(c)*h,r*(.5+Math.random()),Math.sin(c)*h)})}}var HE=new ls(.22,.3,40).rotateX(-Math.PI/2);function Op(i,t="#2f8cf0"){let e=new W(HE,new Gn({color:t,transparent:!0,opacity:.9,depthWrite:!1,side:Fn}));e.position.copy(i),zr.add(e),pt.to(e.scale,{x:3.2,y:3.2,z:3.2,duration:.6,ease:"power2.out"}),pt.to(e.material,{opacity:0,duration:.6,ease:"power1.out",onComplete:()=>{zr.remove(e),e.material.dispose()}})}function GE(i){for(let t=Eu.length-1;t>=0;t--){let e=Eu[t];e.age+=i;let n=e.age/e.life;e.m.position.x+=e.vx*i,e.m.position.z+=e.vz*i,e.m.position.y+=i*.75,e.m.scale.setScalar(e.s*(.32+n*1.25)),e.m.material.rotation+=i*.6,e.m.material.opacity=.85*(1-n)*Math.min(1,n*6+.3),n>=1&&(zr.remove(e.m),e.m.material.dispose(),Eu.splice(t,1))}for(let t=wu.length-1;t>=0;t--){let e=wu[t];e.age+=i,e.v.y-=6*i,e.m.position.addScaledVector(e.v,i),e.m.rotation.x+=i*6,e.m.rotation.y+=i*5,e.m.material.opacity=Math.max(0,1-e.age/e.life),e.age>=e.life&&(zr.remove(e.m),e.m.material.dispose(),wu.splice(t,1))}}var q=null,se=new Jt;Jn.add(se);function H_(){pt.killTweensOf(se.position),pt.killTweensOf(se.rotation),Jn.remove(se),se.traverse(i=>{i.geometry&&!$s.has(i.geometry)&&i.geometry.dispose(),i.material&&(Array.isArray(i.material)?i.material:[i.material]).forEach(e=>{$s.has(e)||(e.map&&!e.map.userData.shared&&e.map.dispose(),e.dispose())})}),se=new Jt,Jn.add(se),q=null}function VE(i){H_();let t=Pp[i.theme],e=i.nodes[i.start],n=i.nodes[i.adj[i.start][0].to],s=Mi(n.x-e.x,n.y-e.y).normalize(),r=Mi(e.x-s.x*tr*bu,e.y-s.y*tr*bu),o=1/0,a=-1/0,l=1/0,c=-1/0,h=(Et,Rt)=>{o=Math.min(o,Et),a=Math.max(a,Et),l=Math.min(l,Rt),c=Math.max(c,Rt)};i.edges.forEach(Et=>Et.points.forEach(([Rt,Vt])=>h(Rt,Vt))),h(r.x,r.y);let u=(o+a)/2,d=(l+c)/2,f=(Et,Rt)=>Mi((Et-u)/bu,(Rt-d)/bu),m=i.edges.map(Et=>Et.points.map(([Rt,Vt])=>f(Rt,Vt))),_=m.map(Et=>{let Rt=0;for(let Vt=1;Vt<Et.length;Vt++)Rt+=Et[Vt].distanceTo(Et[Vt-1]);return Rt}),p=i.nodes.map(Et=>f(Et.x,Et.y)),g=f(r.x,r.y),y=[];m.forEach(Et=>Dr(Et,.25).forEach(Rt=>y.push(Rt))),Dr([g,p[i.start]],.25).forEach(Et=>y.push(Et));let M=Et=>y.reduce((Rt,Vt)=>Math.min(Rt,Vt.distanceTo(Et)),1/0),v=p[i.station],b=p[i.adj[i.station][0].to],T=v.clone().sub(b).normalize(),x=[Mi(0,-.95),Mi(0,.95),Mi(T.x,T.y),Mi(-T.y*.95,T.x*.95),Mi(T.y*.95,-T.x*.95)],S=null,R=-1;for(let Et of x){let Rt=v.clone().add(Et),Vt=M(Rt)-(Et.y>0?.15:0);Vt>R&&(R=Vt,S=Rt)}let A=1/0,L=-1/0,P=1/0,N=-1/0;for(let Et of[...y,S.clone().add(Mi(.7,.6)),S.clone().add(Mi(-.7,-.6))])A=Math.min(A,Et.x),L=Math.max(L,Et.x),P=Math.min(P,Et.y),N=Math.max(N,Et.y);let C=.6,U=L-A+C*2,k=N-P+C*2,z=(A+L)/2,ot=(P+N)/2,X=(Et,Rt,Vt,ct,Re,Xt=.9,Qt=null)=>{let I=new ei(Nr(Et,Rt,.9),{depth:Vt,bevelEnabled:!0,bevelSize:.12,bevelThickness:.08,bevelSegments:4,curveSegments:14});I.rotateX(Math.PI/2);let E=new W(I,Ut(Qt?"#ffffff":ct,{roughness:Xt,map:Qt}));return E.position.set(z,Re,ot),E.receiveShadow=!0,E.castShadow=!0,se.add(E),E},Q=Cl(t.board);Q.repeat.set(.28,.28),X(U,k,.24,t.board,-.08,.95,Q);let et=new Bt(t.board).lerp(new Bt("#8a6448"),.62);X(U-.12,k-.12,.55,et,-.42,1);let Pt=X(U-.9,k-.9,.3,et.clone().multiplyScalar(.8),-1.05,1);Pt.castShadow=!1;let Wt=new Jt;se.add(Wt);let Z=new Or(Wt,new Bt(t.board).multiplyScalar(.86));m.forEach(Et=>Z.add(Et)),Z.add([g,p[i.start]]),Z.finish();let ft=dp();ft.position.set(g.x,0,g.y),ft.rotation.y=Math.atan2(-s.y,s.x),se.add(ft);let st=new ue(.22,.22,.1,32),_t=new ni(.22,.04,8,32).rotateX(Math.PI/2),J=new ni(.34,.045,8,40).rotateX(Math.PI/2),mt=Ut("#2d3e45"),ce=p.map((Et,Rt)=>{let Vt=new Jt,ct=Rt===i.start||Rt===i.station?1.25:1,Re=Ut("#ffffff",{roughness:.35});Vt.add(new W(st,Re));let Xt=new W(_t,mt);Xt.position.y=.05,Vt.add(Xt),Vt.position.set(Et.x,.12,Et.y),Vt.scale.setScalar(ct),en(Vt),se.add(Vt);let Qt=new W(J,Ut("#ffd23f",{emissive:"#ffc21a",emissiveIntensity:3.2,transparent:!0,opacity:.95}));return Qt.position.set(Et.x,.19,Et.y),Qt.visible=!1,se.add(Qt),{group:Vt,mat:Re,cue:Qt,base:ct}}),Ct=Nl(t.accent);Ct.position.set(S.x,0,S.y),se.add(Ct);let Kt=xu("STATION",t.accent);Kt.position.set(S.x,1.35,S.y),se.add(Kt);let $t=xu("START",t.accent),it=p[i.start];$t.position.set(it.x,.05,it.y+.62),$t.center.set(.5,0),se.add($t);let xt=i.coins.map((Et,Rt)=>{let Vt=Dl(i.mode==="target"?Et.value:0),ct=f(Et.x,Et.y);return Vt.glow.position.set(ct.x,.09,ct.y),se.add(Vt.group,Vt.glow),{...Vt,value:Et.value,home:new D(ct.x,.82,ct.y),edge:Et.edge,t:Et.t,collected:!1,landed:!1,flyId:0,anim:1,phase:Rt*.9,appear:1,drop:0,sAt:null,spin:0}}),ht=ci(i.index*7919+17),Nt=y.concat([S]);i.coins.forEach(Et=>Nt.push(f(Et.x,Et.y)));let yt=[],ae=[];for(let Et=0;Et<900&&yt.length<34;Et++){let Rt=Mi(A-C+.45+ht()*(U-.9),P-C+.45+ht()*(k-.9));if(Nt.reduce((Re,Xt)=>Math.min(Re,Xt.distanceTo(Rt)),1/0)<.85||ae.some(Re=>Re.distanceTo(Rt)<.85))continue;let Vt=t.decor[Math.floor(ht()*t.decor.length)],ct=qi[Vt](ht);ct.userData.s=.8+ht()*.45,ct.scale.setScalar(ct.userData.s),ct.position.set(Rt.x,0,Rt.y),ct.rotation.y=ht()*Math.PI*2,en(ct),se.add(ct),yt.push(ct),ae.push(Rt)}let Gt=[];for(let Et=0;Et<3e3&&Gt.length<240;Et++){let Rt=Mi(A-C+.35+ht()*(U-.7),P-C+.35+ht()*(k-.7));Nt.reduce((Vt,ct)=>Math.min(Vt,ct.distanceTo(Rt)),1/0)<.55||Rt.distanceTo(S)<1||ae.some(Vt=>Vt.distanceTo(Rt)<.35)||Gt.push(Rt)}se.add(Pl(Gt,ht));let fe=Il(),me=Ll();se.add(fe.group,me.group);let ve=new Map([[fe.group,"train"],[me.group,"wagon"],[Ct,"station"]]);yt.forEach(Et=>ve.set(Et,"decor")),xt.forEach((Et,Rt)=>ve.set(Et.group,"coin:"+Rt));let B=A_({w:U,d:k,cx:z,cz:ot},t,i.index*31+5);return se.add(B.group),B.props.forEach(([Et,Rt])=>ve.set(Et,Rt)),{L:i,theme:t,edgePts:m,edgeLen:_,nodeW:p,preEnd:g,dots:ce,coins:xt,loco:fe,wagon:me,house:Ct,labels:[Kt,$t],decor:yt,tracks:Wt,props:ve,park:B,routeMeshes:new Map,steps:[],bounds:{w:U+.1,d:k+.1,cx:z,cz:ot},routeMat:Ut(Ol,{emissive:Ol,emissiveIntensity:.45,roughness:.4}),planMat:new Gn({color:Ol,transparent:!0,opacity:.32,depthWrite:!1}),previewMat:new Gn({color:"#ffd23f",transparent:!0,opacity:.55,depthWrite:!1})}}function Sp(i,t){let e=i+(t?">":"<"),n=q.routeMeshes.get(e);if(!n){let s=Dr(t?q.edgePts[i]:q.edgePts[i].slice().reverse(),.08),r=new W(Fr(s,.46,.077),q.planMat),o=new W(Fr(s,.42,.081),q.routeMat);r.renderOrder=1,o.renderOrder=2,r.visible=o.visible=!1,se.add(r,o),n={plan:r,paint:o,segs:o.geometry.userData.segments},q.routeMeshes.set(e,n)}return n}function bp(i){let t=[q.preEnd.clone(),q.nodeW[q.L.start].clone()];for(let n=1;n<i.length;n++){let s=q.L.edgeBetween(i[n-1],i[n]),o=q.L.edges[s].a===i[n-1]?q.edgePts[s]:q.edgePts[s].slice().reverse();for(let a=1;a<o.length;a++)t.push(o[a])}let e=[0];for(let n=1;n<t.length;n++)e.push(e[n-1]+t[n].distanceTo(t[n-1]));return{pts:t,cum:e,length:e[e.length-1]}}function _p(i,t){let{pts:e,cum:n}=i,s=e.length;if(t<=0)return e[0].clone().addScaledVector(e[1].clone().sub(e[0]).normalize(),t);if(t>=n[s-1])return e[s-1].clone().addScaledVector(e[s-1].clone().sub(e[s-2]).normalize(),t-n[s-1]);let r=0,o=s-1;for(;o-r>1;){let a=r+o>>1;n[a]<=t?r=a:o=a}return e[r].clone().lerp(e[o],(t-n[r])/(n[o]-n[r]||1))}function R_(i,t){let e=_p(i,t-.12),n=_p(i,t+.12);return{p:_p(i,t),d:n.sub(e).normalize()}}var kr={load(){try{return JSON.parse(localStorage.getItem("onelinerailway")||"{}")}catch{return{}}},save(i){try{localStorage.setItem("onelinerailway",JSON.stringify(i))}catch{}}},Pe=Object.assign({done:{},best:{},level:0,music:!0,sfx:!0},kr.load());Pe.best=Pe.best||{};var Pi=Pe.gameMode==="target"?"target":"classic";Ln=Bl[Pi];var Au=i=>(Pi==="target"?"t":"")+i,WE=i=>!!Pe.done[Au(i)],ku=()=>Ln.filter(i=>WE(i.index)).length,G_=()=>(Pi==="target"?Pe.tlevel:Pe.level)||0;function Up(i){Pi=i==="target"?"target":"classic",Ln=Bl[Pi],Pe.gameMode=Pi,kr.save(Pe),tx()}Ft.sfxOn=Pe.sfx!==!1;Ft.musicOn=Pe.music!==!1;var rt={mode:"intro",busy:!1,level:0,route:[],won:!1,solution:null,hints:0,hintNode:-1,arrivedNotice:!1,hoverNode:-1,startedAt:0,elapsed:0,value:0,exactShown:!1,overShown:!1},te={route:[],poly:null,s:tr,target:tr,pending:null,prevS:tr,scripted:!1},Ru=[];function Tp(i){i=(i+Ln.length)%Ln.length,pt.killTweensOf(te),pt.killTweensOf(Y),pt.killTweensOf(Y.focus),Y.dolly=1,Y.focus.set(0,0,0),Y.zoom=Y.zoomGoal=1,Y.pan.set(0,0,0),Y.panGoal.set(0,0,0),Y.follow=!1,It("btnFollow").setAttribute("aria-pressed","false"),rt.level=i,Pi==="target"?Pe.tlevel=i:Pe.level=i,kr.save(Pe);let t=Ln[i];return document.body.classList.toggle("mode-target",t.mode==="target"),q=VE(t),rt.solution=(t.mode==="target"?u_(t):h_(t)).paths[0],Object.assign(rt,{won:!1,hints:0,hintNode:-1,hoverNode:-1,arrivedNotice:!1,startedAt:performance.now(),elapsed:0,value:0,exactShown:!1,overShown:!1}),rt.route=[t.start],te.route=[t.start],te.poly=bp(te.route),te.s=te.target=te.prevS=tr,te.pending=null,te.scripted=!1,document.documentElement.style.setProperty("--accent",q.theme.accent),ix("level"),Xo.group.visible=!1,Q_(It("winModal")),QE(!0),zl(),cx(),Vu(!0),q}function Hu(){if(!q)return[];let i=q.L,t=rt.route[rt.route.length-1];if(rt.won||t===i.station)return[];let e=new Set(rt.route);return i.adj[t].filter(n=>!e.has(n.to)).map(n=>n.to)}function Ul(i){let t=rt.route;rt.route=i,rt.arrivedNotice=!1,rt.hintNode=-1;let e=te.route,n=0;for(;n<i.length&&n<e.length&&i[n]===e[n];)n++;let s=bp(i);if(n===i.length)te.target=s.length,te.pending={route:i,poly:s};else{let a=bp(i.slice(0,n)).length;te.s>a&&(te.s=a),te.route=i,te.poly=s,te.target=s.length,te.pending=null}let r=q.L,o=i[i.length-1];if(i.length>t.length){let a=q.dots[o];pt.fromTo(a.group.scale,{x:a.base*1.7,y:a.base*2.2,z:a.base*1.7},{x:a.base,y:a.base,z:a.base,duration:.7,ease:"elastic.out(1.1, 0.35)"}),Op(se.localToWorld(new D(q.nodeW[o].x,.14,q.nodeW[o].y))),Ft.pop(1+Math.min(i.length,20)*.025)}else if(i.length<t.length){let a=t[t.length-1],l=q.dots[a];pt.fromTo(l.group.scale,{x:l.base*.6,y:l.base*.6,z:l.base*.6},{x:l.base,y:l.base,z:l.base,duration:.5,ease:"back.out(3)"}),Ft.unpop()}zl(),i.length>t.length&&o!==r.station&&Hu().length===0&&(hi("Dead end! Undo a step or reset to try another way.",!0),Ft.clang(),wp(.25),J_(o))}function zl(){if(!q)return;let i=q.L,t=tr;q.steps=[];for(let a=1;a<rt.route.length;a++){let l=i.edgeBetween(rt.route[a-1],rt.route[a]),c=i.edges[l].a===rt.route[a-1];q.steps.push({ei:l,fwd:c,start:t,len:q.edgeLen[l],node:rt.route[a]}),t+=q.edgeLen[l]}let e=new Set(q.steps.map(a=>a.ei+(a.fwd?">":"<")));q.routeMeshes.forEach((a,l)=>{a.plan.visible=a.paint.visible=e.has(l),a.plan.material=q.planMat}),q.steps.forEach(a=>{let l=Sp(a.ei,a.fwd);l.plan.visible=l.paint.visible=!0,l.plan.material=q.planMat});let n=rt.route[rt.route.length-1],s=Hu();if(rt.hoverNode>=0&&s.includes(rt.hoverNode)){let a=i.edgeBetween(n,rt.hoverNode),l=Sp(a,i.edges[a].a===n);l.plan.visible=!0,l.plan.material=q.previewMat}let r=new Set(rt.route);q.dots.forEach((a,l)=>{a.mat.color.set(r.has(l)&&l!==n?Ol:"#ffffff"),a.mat.emissive.set(l===n?Ol:"#000000"),a.mat.emissiveIntensity=l===n?.35:0,a.cue.visible=s.includes(l)});let o=new Map(q.steps.map(a=>[a.ei,a]));Ru=q.coins.map(a=>{let l=o.get(a.edge);return l?l.start+(l.fwd?a.t:1-a.t)*l.len:null}),It("btnUndo").disabled=rt.route.length<=1||rt.won,It("btnReset").disabled=rt.route.length<=1&&!rt.won}var Y={target:new D,focus:new D,dist:30,elev:.94,yaw:0,dolly:1,baseElev:.94,elevGoal:.94,yawGoal:0,yawVel:0,elevVel:0,orbiting:!1,introSpin:0,zoom:1,zoomGoal:1,pan:new D,panGoal:new D,follow:!1,par:new lt,parGoal:new lt,shake:new D};function Ep(){let i=Y.target.clone().add(Y.focus).add(Y.pan),t=Y.dist*Y.dolly*Y.zoom;Je.position.set(i.x+Math.sin(Y.yaw)*Math.cos(Y.elev)*t+Y.par.x+Y.shake.x,i.y+Math.sin(Y.elev)*t+Y.par.y+Y.shake.y,i.z+Math.cos(Y.yaw)*Math.cos(Y.elev)*t+Y.shake.z),Je.lookAt(i)}var XE=.38,qE=1.6,V_=.26,Gu=1.52;function Nu(i,t){if(!q)return i.set(0,0,0),i;let e=Math.max(.3,1-Math.min(t,1))*Math.max(q.bounds.w,q.bounds.d)*.55;return i.x=Mr.clamp(i.x,-e,e),i.z=Mr.clamp(i.z,-e,e),i.y=0,i}function er(i,t){if(i=Mr.clamp(i,XE,qE),t&&!Y.follow&&i<Y.zoomGoal){let e=Y.target.clone().add(Y.panGoal),n=1-i/Y.zoomGoal;Y.panGoal.x+=(t.x-e.x)*n,Y.panGoal.z+=(t.z-e.z)*n}Y.zoomGoal=i,Nu(Y.panGoal,i)}function Qs(i,t=0){Y.yawGoal+=i,Y.elevGoal=Mr.clamp(Y.elevGoal+t,V_,Gu)}function Cu(){Y.follow&&(Y.follow=!1,It("btnFollow").setAttribute("aria-pressed","false"))}function W_(i){Y.follow=i,It("btnFollow").setAttribute("aria-pressed",String(i)),i&&Y.zoomGoal>.7&&er(.58,null),i&&hi("Camera follows the train. Drag the board or press F to stop.")}function X_(){Cu(),Y.zoomGoal=1,Y.panGoal.set(0,0,0),Y.yawGoal=Math.round(Y.yaw/(Math.PI*2))*Math.PI*2,Y.elevGoal=Y.baseElev,Y.yawVel=Y.elevVel=0}function YE(i){let t=Math.exp(-i*3.2);if(Y.orbiting||(rt.mode==="intro"?Y.introSpin+=Y.yawVel*i:(Y.yawGoal+=Y.yawVel*i,Y.elevGoal=Mr.clamp(Y.elevGoal+Y.elevVel*i,V_,Gu)),Y.yawVel*=t,Y.elevVel*=t),Y.follow&&q){let s=q.loco.group.getWorldPosition(new D).sub(Y.target);Y.panGoal.set(s.x,0,s.z),Nu(Y.panGoal,Y.zoomGoal)}let e=Math.min(1,i*7),n=Math.min(1,i*10);Y.zoom+=(Y.zoomGoal-Y.zoom)*e,Y.pan.lerp(Y.panGoal,e),rt.mode==="level"&&(Y.yaw+=(Y.yawGoal-Y.yaw)*n,Y.elev+=(Y.elevGoal-Y.elev)*n)}function wp(i){pt.fromTo(Y.shake,{x:i,y:i*.4},{x:0,y:0,duration:.6,ease:"elastic.out(1.2, 0.2)"})}function Vu(i=!1){k_();let t=window.innerWidth,e=window.innerHeight,n=t/e<.85;if(Je.clearViewOffset(),rt.mode==="intro"){Y.target.set(0,-.4,0),Y.focus.set(0,0,0),Y.elev=Y.elevGoal=n?.62:.5,Y.dist=n?36:24,n?Je.setViewOffset(t,e,0,-e*.1,t,e):Je.setViewOffset(t,e,-t*.2,e*.02,t,e),Je.updateProjectionMatrix();return}if(!q)return;let s=(n?66:60)*Math.PI/180;Y.baseElev=s,i&&(Y.elev=Y.elevGoal=s,Y.yaw=Y.yawGoal=0,Y.yawVel=Y.elevVel=0),se.rotation.y=n?-Math.PI/2:0;let r=se.position.y,o=se.rotation.x,a=se.rotation.z;se.position.y=0,se.rotation.x=0,se.rotation.z=0,se.updateMatrixWorld(!0);let l=document.querySelector(".hud-top").getBoundingClientRect().bottom+8,c=Math.min(document.querySelector(".toolbar").getBoundingClientRect().top,document.querySelector(".view-ctrl").getBoundingClientRect().top),h=e-c+8,u=1-2*l/e,d=-1+2*h/e,{w:f,d:m,cx:_,cz:p}=q.bounds,g=[];for(let A of[_-f/2,_+f/2])for(let L of[p-m/2,p+m/2])for(let P of[-.9,1.2])g.push(se.localToWorld(new D(A,P,L)));let y=se.localToWorld(new D(_,0,p));se.position.y=r,se.rotation.x=o,se.rotation.z=a,se.updateMatrixWorld(!0);let M=A=>{Je.position.set(y.x,Math.sin(s)*A,y.z+Math.cos(s)*A),Je.lookAt(y),Je.updateProjectionMatrix(),Je.updateMatrixWorld();let L=1/0,P=-1/0,N=1/0,C=-1/0;for(let U of g){let k=U.clone().project(Je);L=Math.min(L,k.x),P=Math.max(P,k.x),N=Math.min(N,k.y),C=Math.max(C,k.y)}return{x0:L,x1:P,y0:N,y1:C}},v=5,b=200;for(let A=0;A<40;A++){let L=(v+b)/2,P=M(L);P.x1-P.x0<=1.97&&P.y1-P.y0<=(u-d)*.995?b=L:v=L}let T=M(b),x=-(T.x0+T.x1)/2,S=(u+d)/2-(T.y0+T.y1)/2;Je.setViewOffset(t,e,-x*t/2,S*e/2,t,e),Je.updateProjectionMatrix(),Y.target.copy(y),Y.dist=b;let R=Math.max(f,m)*.62+2+(q.park?q.park.extent:0);Object.assign(vn.shadow.camera,{left:-R,right:R,top:R,bottom:-R}),vn.position.set(y.x-7,16,y.z+9),vn.target.position.copy(y),vn.shadow.camera.updateProjectionMatrix()}window.addEventListener("resize",()=>{Vu()});var Fl=new Wa,$E=new Hn(new D(0,1,0),-.12),Ou=new lt,Br=!1;function q_(i,t){let e=fn.getBoundingClientRect();Ou.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),Fl.setFromCamera(Ou,Je);let n=new D;if(!Fl.ray.intersectPlane($E,n))return-1;se.worldToLocal(n);let s=-1,r=t;return q.nodeW.forEach((o,a)=>{let l=Math.hypot(o.x-n.x,o.y-n.z);l<r&&(r=l,s=a)}),s}function Fp(i,t){if(!q||i<0||rt.won||rt.busy||rt.mode!=="level")return;let e=rt.route,n=e[e.length-1];if(i===n)return;if(Hu().includes(i)){Ul([...e,i]);return}let s=e.indexOf(i);if(s>=0){if(t&&s!==e.length-2)return;Ul(e.slice(0,s+1));return}t||(n===q.L.station?hi("The train is already at the station. Undo or reset to change the route."):hi("Pick a glowing dot. It must be joined by track to the train's dot."),Ft.bump(),J_(i))}var Ss=new Map,de=null,ZE=new Hn(new D(0,1,0),0);function Y_(i){let t=fn.getBoundingClientRect();Ou.set((i.clientX-t.left)/t.width*2-1,-((i.clientY-t.top)/t.height)*2+1),Fl.setFromCamera(Ou,Je)}function js(i){Y_(i);let t=new D;return Fl.ray.intersectPlane(ZE,t)?t:null}function Ap(i){if(!q)return null;Y_(i);for(let t of Fl.intersectObjects([...q.props.keys()],!0)){let e=t.object;for(;e&&!q.props.has(e);)e=e.parent;if(e)return{obj:e,kind:q.props.get(e)}}return null}var C_=!1;function JE({obj:i,kind:t}){if(rt.lastProp=t,t==="train"){Ft.whistle(!1),q.loco.group.updateMatrixWorld();for(let e=0;e<4;e++)pt.delayedCall(e*.1,()=>q&&zu(q.loco.chimneyTop.clone().applyMatrix4(q.loco.group.matrixWorld),!0));pt.fromTo(q.loco.body.scale,{x:1.06,y:.84,z:1.06},{x:1,y:1,z:1,duration:.8,ease:"elastic.out(1, 0.3)"})}else if(t==="wagon")Ft.rattle(),pt.fromTo(i.rotation,{x:.14},{x:0,duration:.7,ease:"elastic.out(1.2, 0.2)"});else if(t==="station")Ft.bell(),pt.fromTo(i.scale,{x:1.08,y:.86,z:1.08},{x:1,y:1,z:1,duration:.8,ease:"elastic.out(1, 0.3)"}),Du(i.getWorldPosition(new D).setY(1.1),["#ffffff","#ffd23f",q.theme.accent],10,1.2,.8,2);else if(t==="decor"){Ft.rustle(),Math.random()<.5&&pt.delayedCall(.25,()=>Ft.chirp());let e=i.userData.s;pt.fromTo(i.rotation,{z:.3},{z:0,duration:1.1,ease:"elastic.out(1.2, 0.22)"}),pt.fromTo(i.scale,{x:e*1.15,y:e*.8,z:e*1.15},{x:e,y:e,z:e,duration:.9,ease:"elastic.out(1, 0.3)"}),Du(i.getWorldPosition(new D).setY(.7),["#5fbf7f","#8fd9a0","#3f8f5f"],8,1.1,.7,1.6)}else if(t==="car"||t==="cyclist"||t==="runner")q.park.poke(i,pt),t==="car"?Ft.honk():t==="cyclist"?Ft.ring():Ft.hup();else if(t.startsWith("coin")){let e=q.coins[+t.split(":")[1]];if(e.collected)return;Ft.star(2),pt.to(e,{spin:e.spin+Math.PI*4,duration:1,ease:"power3.out"}),C_||(C_=!0,hi(q.L.mode==="target"?`This coin is worth ${e.value}. The train collects it by riding over its track.`:"Coins are collected when the train rides over their track. Plan a route through this one!"))}}function $_(){let[i,t]=[...Ss.values()];return{d:Math.hypot(i.x-t.x,i.y-t.y),ang:Math.atan2(t.y-i.y,t.x-i.x),mx:(i.x+t.x)/2,my:(i.y+t.y)/2}}var KE=i=>i.button===2||i.button===1||i.shiftKey?"pan":"orbit";fn.addEventListener("pointerdown",i=>{if(Ft.init(),rt.mode==="intro"){fn.setPointerCapture(i.pointerId),Ss.set(i.pointerId,{x:i.clientX,y:i.clientY}),de={type:"orbit",x0:i.clientX,y0:i.clientY,lx:i.clientX,ly:i.clientY,lt:performance.now(),moved:!1},Y.orbiting=!0,Y.yawVel=0;return}if(!q||rt.mode!=="level")return;if(fn.setPointerCapture(i.pointerId),Ss.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ss.size===2){let n=$_();de={type:"multi",d0:n.d,z0:Y.zoomGoal,ang:n.ang,last:js({clientX:n.mx,clientY:n.my})},Br=!1,Y.orbiting=!0;return}let t=i.button===0&&!i.shiftKey?q_(i,.6):-1;if(t>=0){let n=rt.route[rt.route.length-1];de={type:"route",x0:i.clientX,y0:i.clientY,moved:!1,prop:t===n?Ap(i):null},Br=!0,Fp(t,!1);return}let e=KE(i);de={type:e,x0:i.clientX,y0:i.clientY,lx:i.clientX,ly:i.clientY,lt:performance.now(),moved:!1,prop:i.button===0?Ap(i):null,last:js(i)},e==="orbit"&&(Y.orbiting=!0,Y.yawVel=Y.elevVel=0)});fn.addEventListener("pointermove",i=>{if(i.pointerType==="mouse"&&Y.parGoal.set((i.clientX/innerWidth-.5)*.5,-(i.clientY/innerHeight-.5)*.3),Ss.has(i.pointerId)&&Ss.set(i.pointerId,{x:i.clientX,y:i.clientY}),de?.type==="orbit"){if(!de.moved&&Math.hypot(i.clientX-de.x0,i.clientY-de.y0)>5&&(de.moved=!0,fn.classList.add("grabbing")),de.moved){let s=i.clientX-de.lx,r=i.clientY-de.ly,o=performance.now(),a=Math.max(8,o-de.lt)/1e3,l=-s*.0065,c=r*.005;rt.mode==="intro"?(Y.introSpin+=l,Y.yawVel=l/a):(Cu(),Qs(l,c),Y.yaw+=l,Y.yawVel=l/a,Y.elevVel=c/a),de.lx=i.clientX,de.ly=i.clientY,de.lt=o}return}if(!q||rt.mode!=="level")return;if(de?.type==="multi"){if(Ss.size>=2){let s=$_();er(de.z0*de.d0/Math.max(20,s.d),null);let r=s.ang-de.ang;r>Math.PI&&(r-=Math.PI*2),r<-Math.PI&&(r+=Math.PI*2),Qs(-r),de.ang=s.ang;let o=js({clientX:s.mx,clientY:s.my});o&&de.last&&(Cu(),Y.pan.x+=de.last.x-o.x,Y.pan.z+=de.last.z-o.z,Nu(Y.pan,Y.zoom),Y.panGoal.copy(Y.pan),Ep(),Je.updateMatrixWorld(),de.last=js({clientX:s.mx,clientY:s.my}))}return}if(de?.type==="pan"){if(!de.moved&&Math.hypot(i.clientX-de.x0,i.clientY-de.y0)>5&&(de.moved=!0,fn.classList.add("grabbing"),Cu()),de.moved&&de.last){let s=js(i);s&&(Y.pan.x+=de.last.x-s.x,Y.pan.z+=de.last.z-s.z,Nu(Y.pan,Y.zoom),Y.panGoal.copy(Y.pan),Ep(),Je.updateMatrixWorld(),de.last=js(i))}return}de?.type==="route"&&!de.moved&&Math.hypot(i.clientX-de.x0,i.clientY-de.y0)>6&&(de.moved=!0);let t=q_(i,Br?.4:.6),e=Hu(),n=t>=0&&e.includes(t)?t:-1;if(!Br){let s=t>=0&&(e.includes(t)||rt.route.includes(t));fn.style.cursor=s||Ap(i)?"pointer":"grab"}if(n!==rt.hoverNode){let s=rt.hoverNode;if(rt.hoverNode=n,s>=0){let r=q.dots[s];pt.to(r.group.scale,{x:r.base,y:r.base,z:r.base,duration:.25})}if(n>=0&&!Br){let r=q.dots[n];pt.to(r.group.scale,{x:r.base*1.3,y:r.base*1.3,z:r.base*1.3,duration:.35,ease:"back.out(3)"}),Ft.hover()}zl()}Br&&t>=0&&Fp(t,!0)});function Z_(i){Ss.delete(i.pointerId);let t=de;t&&(t.type==="orbit"||t.type==="pan"||t.type==="route")&&!t.moved&&t.prop&&q&&!rt.busy&&JE(t.prop),t?.type==="orbit"&&performance.now()-t.lt>80&&(Y.yawVel=Y.elevVel=0),Ss.size===0?(de=null,Br=!1,Y.orbiting=!1):t?.type==="multi"&&(de=null,Y.orbiting=!1),fn.classList.remove("grabbing")}fn.addEventListener("pointerup",Z_);fn.addEventListener("pointercancel",Z_);fn.addEventListener("contextmenu",i=>i.preventDefault());fn.addEventListener("wheel",i=>{if(!(!q||rt.mode!=="level")){if(i.preventDefault(),i.ctrlKey){er(Y.zoomGoal*Math.exp(i.deltaY*.01),js(i));return}er(Y.zoomGoal*Math.exp(i.deltaY*.0015),js(i))}},{passive:!1});var Pu=[];function J_(i){Pu.push({n:i,t:0})}var Uu={v:0},Rp=0;function Bp(i,t){return i.innerHTML="",i.setAttribute("aria-label",t),[...t].map(e=>{let n=document.createElement("span");return n.className="ch",n.textContent=e,n.setAttribute("aria-hidden","true"),i.appendChild(n),n})}function QE(i){let t=q.L;if(i){if(It("puzzleNo").textContent="PUZZLE "+String(t.index+1).padStart(2,"0"),Bp(It("levelName"),t.name),It("modeTag").textContent=t.mode==="target"?"COIN TARGET":"ONE-LINE RAILWAY",t.mode==="target"){let n=[...new Set(t.coins.map(s=>s.value))].sort((s,r)=>s-r);It("goal").innerHTML=`Reach the STATION with coins worth <b>exactly ${t.target}</b>.`,It("rules").textContent=`Coins on this board: ${n.join(" \xB7 ")}. Pick the right ones: any more or less and the station won't accept the load.`}else It("goal").textContent=`Go from START to STATION and collect all ${UE[t.coins.length]} coins.`,It("rules").textContent="Stay on the rails. Keep one continuous line. Never cross it or visit a dot twice.";It("tTarget").textContent=t.target??"",Js.key=null,It("diffText").textContent=Lu[t.difficulty];let e=Ln.filter(n=>n.difficulty===t.difficulty);It("diffOf").textContent=`${e.indexOf(t)+1} of ${e.length}`,It("diffBars").dataset.level=D_[t.difficulty],It("coinSlots").innerHTML=q.coins.map(()=>`<span class="slot">${Lp}</span>`).join(""),It("coinTotal").textContent=q.coins.length,pt.killTweensOf(Uu),Uu.v=0,Rp=0,It("coinGot").textContent="0",It("timer").textContent="0:00",document.title=`${t.name} \xB7 One-Line Railway`}}var Js={key:null,shown:0};function jE(i){let t=q.L,e=i.reduce((a,l)=>a+l,0),n=i.join(",");if(n===Js.key)return;let s=Js.key!==null&&i.length>(Js.key?Js.key.split(",").length:0);Js.key=n;let r=It("targetPanel");r.classList.toggle("exact",e===t.target),r.classList.toggle("over",e>t.target);let o=t.target-e;if(It("tLeftLabel").textContent=o<0?"Over by":"Left",It("tLeft").textContent=Math.abs(o),pt.to(Js,{shown:e,duration:.45,ease:"power2.out",onUpdate:()=>{It("tGot").textContent=Math.round(Js.shown)}}),pt.to("#tFill",{width:`${Math.min(100,e/t.target*100)}%`,duration:.5,ease:"power2.out"}),It("tChips").innerHTML=i.map(a=>`<span class="chip v${a}">${a}</span>`).join(""),s){let a=It("tChips").lastElementChild;a&&pt.fromTo(a,{scale:1.9,rotate:-40},{scale:1,rotate:0,duration:.6,ease:"elastic.out(1, 0.4)"}),pt.fromTo(".tp-stats b",{scale:1.35},{scale:1,duration:.5,ease:"back.out(3)"})}}function tw(i){i!==Rp&&([...It("coinSlots").children].forEach((t,e)=>{let n=e<i,s=t.classList.contains("on");t.classList.toggle("on",n),n&&!s&&pt.fromTo(t,{scale:1.8,rotate:-40},{scale:1,rotate:0,duration:.7,ease:"elastic.out(1, 0.4)"}),!n&&s&&pt.fromTo(t,{x:-5},{x:0,duration:.4,ease:"elastic.out(1.5, 0.2)"})}),Rp=i,pt.to(Uu,{v:i,duration:.4,ease:"power2.out",onUpdate:()=>{It("coinGot").textContent=Math.round(Uu.v)}}),pt.fromTo(".coin-label b",{scale:1.35},{scale:1,duration:.5,ease:"back.out(3)"}))}function ew(i,t,e,n=0){let s=i.clone().project(Je),r=fn.getBoundingClientRect(),o=r.left+(s.x+1)/2*r.width,a=r.top+(1-s.y)/2*r.height,l=n?It("tGot"):It("coinSlots").children[Math.min(t,It("coinSlots").children.length-1)];if(!l){e();return}let c=l.getBoundingClientRect(),h=document.createElement("div");h.className="fly-coin"+(n?` valued v${n}`:""),h.innerHTML=n?`<span>${n}</span>`:Lp,It("flyLayer").appendChild(h),pt.set(h,{x:o,y:a,scale:.4}),pt.timeline({onComplete:()=>{h.remove(),e()}}).to(h,{scale:1.25,duration:.18,ease:"back.out(3)"}).to(h,{x:c.left+c.width/2,duration:.65,ease:"power1.inOut"},.12).to(h,{y:c.top+c.height/2,duration:.65,ease:"back.in(1.6)"},.12).to(h,{scale:.85,rotate:360,duration:.65,ease:"power1.in"},.12)}var Tu=It("toast"),P_=null;function hi(i,t=!1){Tu.textContent=i,Tu.classList.toggle("warn",t),P_?.kill(),P_=pt.timeline().fromTo(Tu,{autoAlpha:0,y:24,scale:.92},{autoAlpha:1,y:0,scale:1,duration:.45,ease:"back.out(2)"}).to(Tu,{autoAlpha:0,y:10,duration:.3,ease:"power1.in"},"+=3")}function K_(i){i.hidden=!1,pt.fromTo(i,{autoAlpha:0},{autoAlpha:1,duration:.3}),pt.fromTo(i.querySelector(".card"),{scale:.7,y:40,rotate:-3},{scale:1,y:0,rotate:0,duration:.6,ease:"back.out(1.7)"}),(i.querySelector(".btn-primary")||i.querySelector("button"))?.focus({preventScroll:!0})}function Yo(i){return i.hidden?Promise.resolve():pt.timeline({onComplete:()=>{i.hidden=!0}}).to(i.querySelector(".card"),{scale:.85,y:20,duration:.22,ease:"power2.in"}).to(i,{autoAlpha:0,duration:.22},0).then()}function Q_(i){i.hidden=!0,pt.set(i,{autoAlpha:0})}function nw(i){let t=1/0,e=-1/0,n=1/0,s=-1/0;i.nodes.forEach(u=>{t=Math.min(t,u.x),e=Math.max(e,u.x),n=Math.min(n,u.y),s=Math.max(s,u.y)}),i.edges.forEach(u=>u.points.forEach(([,d])=>{n=Math.min(n,d),s=Math.max(s,d)}));let r=70,o=`${t-r} ${n-r} ${e-t+r*2} ${s-n+r*2}`,a=Pp[i.theme],l=i.edges.map(u=>`<polyline points="${u.points.filter((d,f)=>f%4===0||f===u.points.length-1).map(d=>d.join(",")).join(" ")}"/>`).join(""),c=i.nodes.map(u=>`<circle cx="${u.x}" cy="${u.y}" r="${u.i===i.start||u.i===i.station?22:15}"/>`).join(""),h=i.coins.map(u=>i.mode==="target"?`<g><circle cx="${u.x}" cy="${u.y}" r="34" fill="${Ur[u.value].body}" stroke="${Ur[u.value].deep}"/><text x="${u.x}" y="${u.y+15}" text-anchor="middle" font-size="44" font-weight="800" fill="${Ur[u.value].ink}" stroke="none">${u.value}</text></g>`:`<circle cx="${u.x}" cy="${u.y}" r="26"/>`).join("");return`<svg class="thumb" viewBox="${o}" preserveAspectRatio="xMidYMid meet" style="background:${a.board}">
    <g fill="none" stroke="${a.accent}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".55">${l}</g>
    <g fill="#fff" stroke="${a.accent}" stroke-width="7">${c}</g>
    <g fill="#ffc83d" stroke="#b97f10" stroke-width="7">${h}</g></svg>`}var zp=i=>{let t=Math.floor(i/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Ks="classic";function kp(){rt.busy||(Ft.init(),Ft.click(),Ks=Pi,j_(),K_(It("levelModal")))}function j_(i=!0){let t=["easy","medium","hard"],e=Bl[Ks],n=o=>(Ks==="target"?"t":"")+o,s=e.filter(o=>Pe.done[n(o.index)]).length;document.querySelectorAll("#levelsMode button").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.mode===Ks))),It("overallText").textContent=`${s} of ${e.length} ${Ks==="target"?"coin targets":"lines"} complete`,It("levelGrid").innerHTML=t.map(o=>{let a=e.filter(c=>c.difficulty===o).map(c=>`
      <button class="lvl ${rt.mode==="level"&&q&&q.L===c?"current":""}" data-i="${c.index}" aria-label="Puzzle ${c.index+1}: ${c.name}">
        ${nw(c)}
        ${Pe.done[n(c.index)]?'<span class="done"><svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg></span>':""}
        <div class="meta"><span class="num">PUZZLE ${String(c.index+1).padStart(2,"0")}</span><span class="num">${c.mode==="target"?"Target "+c.target:c.coins.length+" coins"}</span></div>
        <div class="name">${c.name}</div>
        <div class="best">${Pe.best[n(c.index)]?"Best "+zp(Pe.best[n(c.index)]):"&nbsp;"}</div>
      </button>`).join(""),l=e.filter(c=>c.difficulty===o&&Pe.done[n(c.index)]).length;return`<section class="tier"><h3><span class="bars" data-level="${D_[o]}"><i></i><i></i><i></i></span>${Lu[o]} \xB7 ${l}/5 solved</h3><div class="tier-grid">${a}</div></section>`}).join("");let r=It("levelGrid").querySelectorAll(".lvl");r.forEach(o=>{o.onclick=async()=>{Ft.click(),await Yo(It("levelModal")),Up(Ks),Yi(+o.dataset.i)},o.onmouseenter=()=>Ft.hover(),o.onmousemove=a=>{let l=o.getBoundingClientRect();pt.to(o,{rotateY:((a.clientX-l.left)/l.width-.5)*14,rotateX:-((a.clientY-l.top)/l.height-.5)*14,y:-4,duration:.3})},o.onmouseleave=()=>pt.to(o,{rotateX:0,rotateY:0,y:0,duration:.5,ease:"elastic.out(1, 0.5)"})}),pt.fromTo(It("overallFill"),{width:0},{width:`${s/e.length*100}%`,duration:.9,ease:"power2.out",delay:i?.2:0}),pt.from(r,{y:30,autoAlpha:0,scale:.9,duration:.5,stagger:i?.035:.015,ease:"back.out(1.6)",delay:i?.1:0})}document.querySelectorAll("#levelsMode button").forEach(i=>i.addEventListener("click",()=>{Ks!==i.dataset.mode&&(Ft.click(),Ks=i.dataset.mode,j_(!1))}));function tx(){document.querySelectorAll("#introMode button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.mode===Pi)));let i=Pi==="target";if(It("introStep2").innerHTML=i?"<b>Hit the target</b><small>exact coin total</small>":"<b>Collect</b><small>every coin</small>",It("introSub").textContent=i?"Lay one line of track from START to the STATION. Coins are worth 1, 2, 5 or 7: pick up coins that add up to exactly the target, never visiting a dot twice.":"Lay one continuous line of track from START to the STATION. Pick up every coin on the way and never visit a dot twice.",rt.mode==="intro"){let t=ku(),e=G_();It("introProgress").textContent=`${t} of ${Ln.length} ${i?"coin targets":"lines"} complete`,It("playLabel").textContent=t||e?`Continue \xB7 Puzzle ${String(e+1).padStart(2,"0")}`:"Play",pt.to("#introFill",{width:`${t/Ln.length*100}%`,duration:.6,ease:"power2.out"})}}document.querySelectorAll("#introMode button").forEach(i=>i.addEventListener("click",()=>{Ft.init(),Ft.click(),pt.fromTo(i,{scale:.9},{scale:1,duration:.45,ease:"elastic.out(1.2, 0.4)"}),Up(i.dataset.mode)}));var Fu=It("iris");function ex(i){return Fu.style.background=i,pt.fromTo(Fu,{clipPath:"circle(0% at 50% 55%)"},{clipPath:"circle(75% at 50% 55%)",duration:.55,ease:"power3.in"})}function nx(){return pt.fromTo(Fu,{clipPath:"circle(75% at 50% 55%)"},{clipPath:"circle(0% at 50% 55%)",duration:.7,ease:"power3.out"})}function ix(i){rt.mode=i,document.body.classList.toggle("is-intro",i==="intro"),Ft.setMode(i==="intro"?"intro":"game")}function iw(){let i=q.L,t=pt.timeline();B_(q.theme.bg,1),pt.set(se.position,{y:-9}),pt.set(se.rotation,{x:.35,z:-.12}),t.to(se.position,{y:0,duration:1.1,ease:"back.out(1.15)"},0).to(se.rotation,{x:0,z:0,duration:1.3,ease:"elastic.out(1, 0.6)"},0).fromTo(Y,{dolly:1.35},{dolly:1,duration:1.6,ease:"power3.out"},0);let e=q.nodeW[i.start];return q.dots.map((n,s)=>({d:n,k:q.nodeW[s].distanceTo(e)})).forEach(({d:n,k:s})=>{pt.set(n.group.scale,{x:.001,y:.001,z:.001}),t.to(n.group.scale,{x:n.base,y:n.base,z:n.base,duration:.5,ease:"back.out(3)"},.45+s*.05)}),q.decor.forEach((n,s)=>{let r=n.userData.s;pt.set(n.scale,{x:.001,y:.001,z:.001}),t.to(n.scale,{x:r,y:r,z:r,duration:.8,ease:"elastic.out(1, 0.45)"},.6+s%12*.04)}),pt.set(q.house.position,{y:4}),t.to(q.house.position,{y:0,duration:.9,ease:"bounce.out"},.7),q.labels.forEach(n=>{let s=n.scale.clone();pt.set(n.scale,{x:.001,y:.001}),t.to(n.scale,{x:s.x,y:s.y,duration:.5,ease:"back.out(2.5)"},1.3)}),q.coins.forEach((n,s)=>{n.appear=0,n.drop=4,t.to(n,{appear:1,drop:0,duration:.8,ease:"bounce.out",onStart:()=>Ft.star(s)},1.1+s*.12)}),te.scripted=!0,te.s=te.prevS=L_+.05,t.to(te,{s:tr,duration:1.5,ease:"power2.out",onComplete:()=>{te.scripted=!1}},.9),t.call(()=>Ft.whistle(!1),null,1),t.add(sw(),.15),t.fromTo(".hud-top .glass",{y:-40,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,stagger:.1,ease:"back.out(1.6)"},1.2),t.from("#levelName .ch",{y:26,rotateX:-90,autoAlpha:0,duration:.5,stagger:.02,ease:"back.out(2)"},1.35),t.fromTo(".toolbar",{y:90,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,ease:"back.out(1.6)"},1.4),t.fromTo(".view-ctrl",{x:60,autoAlpha:0},{x:0,autoAlpha:1,duration:.6,ease:"back.out(1.6)"},1.5),t.call(()=>{rt.startedAt=performance.now()}),t}function sw(){let i=q.L;It("lcNum").textContent="PUZZLE "+String(i.index+1).padStart(2,"0");let t=Bp(It("lcName"),i.name);It("lcMeta").textContent=i.mode==="target"?`${Lu[i.difficulty]} \xB7 COIN TARGET ${i.target}`:`${Lu[i.difficulty]} \xB7 ${i.coins.length} COINS`;let e=It("levelCard");return pt.timeline().set(e,{autoAlpha:1,y:0}).fromTo("#lcNum",{y:-20,autoAlpha:0},{y:0,autoAlpha:1,duration:.4}).fromTo(t,{y:60,autoAlpha:0,rotate:()=>pt.utils.random(-25,25)},{y:0,autoAlpha:1,rotate:0,duration:.6,stagger:.025,ease:"back.out(2.2)"},.1).fromTo("#lcMeta",{scale:.6,autoAlpha:0},{scale:1,autoAlpha:1,duration:.45,ease:"back.out(2.5)"},.45).to(e,{y:-40,autoAlpha:0,duration:.45,ease:"power2.in"},"+=0.75")}function rw(){Ft.whoosh(!1);let i=pt.timeline();return i.to(".hud-top .glass",{y:-30,autoAlpha:0,duration:.3,stagger:.05,ease:"power2.in"},0).to(se.position,{y:-10,duration:.6,ease:"back.in(1.4)"},0).to(se.rotation,{x:-.3,z:.1,duration:.6,ease:"power2.in"},0),i.then()}async function Yi(i){if(!rt.busy){if(rt.busy=!0,Ft.init(),i=(i+Ln.length)%Ln.length,await Yo(It("winModal")),rt.mode==="intro"?(await aw(Pp[Ln[i].theme].bg),Tp(i),nx()):(await rw(),Tp(i)),Ft.whoosh(!0),await iw().then(),rt.busy=!1,q.L.mode==="target"&&!Pe.seenTarget)Pe.seenTarget=!0,kr.save(Pe),hi(`Coin Target: collect coins worth exactly ${q.L.target}, then reach the station. Watch the Left counter.`);else if(!ku()&&rt.level===0)hi("Tap the glowing dot next to the train to lay your first piece of track.");else if(!Pe.seenControls){Pe.seenControls=!0,kr.save(Pe);let t=matchMedia("(pointer: coarse)").matches;hi(t?"Drag to rotate the board \xB7 pinch to zoom \xB7 two fingers to move or twist":"Drag empty space to rotate \xB7 scroll to zoom \xB7 right-drag to move \xB7 Q/E and arrows work too")}}}var Xo=T_({spawnPuff:zu,audio:Ft});Jn.add(Xo.group);var qo=[];document.querySelectorAll(".intro-title .w").forEach(i=>{qo.push(...Bp(i,i.textContent))});var ow=".intro-badge, .intro-sub, .intro-steps li, #introMode, .intro-actions > *, .intro-progress, .intro-hint, .intro-corner";function sx(){ix("intro"),Xo.group.visible=!0,B_(Ip,.8),Vu();let i=ku();tx(),pt.set("#intro",{autoAlpha:1}),pt.killTweensOf(qo);let t=pt.timeline();return t.fromTo(Xo.group.position,{y:-12},{y:0,duration:1.4,ease:"back.out(1.1)"},0).fromTo(Xo.group.rotation,{y:-1.2},{y:0,duration:2,ease:"power3.out"},0).fromTo(".intro-badge",{y:-20,autoAlpha:0},{y:0,autoAlpha:1,duration:.5,ease:"back.out(2)"},.3).fromTo(qo,{y:-140,autoAlpha:0,rotate:()=>pt.utils.random(-40,40)},{y:0,autoAlpha:1,rotate:0,duration:.9,stagger:.045,ease:"bounce.out"},.4).fromTo(".intro-sub",{y:20,autoAlpha:0},{y:0,autoAlpha:1,duration:.6},1.1).fromTo(".intro-steps li",{y:30,autoAlpha:0,scale:.85},{y:0,autoAlpha:1,scale:1,duration:.55,stagger:.1,ease:"back.out(2)"},1.25).fromTo("#introMode",{y:30,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,ease:"back.out(2)"},1.42).fromTo(".intro-actions > *",{y:30,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,stagger:.1,ease:"back.out(2)"},1.5).fromTo(".intro-progress, .intro-hint, .intro-corner",{y:0,autoAlpha:0},{autoAlpha:1,duration:.6},1.8).fromTo("#introFill",{width:0},{width:`${i/Ln.length*100}%`,duration:1,ease:"power2.out"},1.9).call(()=>{pt.to(qo,{y:-7,duration:.5,ease:"sine.inOut",yoyo:!0,repeat:-1,repeatDelay:1.6,stagger:{each:.05}})},null,2.6),pt.fromTo(".btn-play .shine",{left:"-60%"},{left:"140%",duration:1.1,ease:"power2.inOut",repeat:-1,repeatDelay:1.8,delay:2}),t}async function aw(i){Ft.whoosh(!0),pt.killTweensOf(qo);let t=pt.timeline();t.to(qo,{y:-120,autoAlpha:0,rotate:()=>pt.utils.random(-30,30),duration:.45,stagger:.02,ease:"back.in(2)"},0).to(ow,{y:30,autoAlpha:0,duration:.35,stagger:.03,ease:"power2.in"},0).to(Y,{dolly:.35,elev:1.15,duration:1,ease:"power3.in"},.1).add(ex(i),.55),await t.then(),pt.set("#intro",{autoAlpha:0}),Y.dolly=1}async function lw(){rt.busy||(rt.busy=!0,Ft.click(),await Yo(It("winModal")),await ex(Ip).then(),H_(),pt.set(".hud-top .glass, .toolbar, .view-ctrl",{autoAlpha:0}),pt.killTweensOf(Y),pt.killTweensOf(Y.focus),Y.dolly=1,Y.focus.set(0,0,0),sx(),nx(),rt.busy=!1)}function rx(){rt.won||rt.busy||rt.route.length<=1||Ul(rt.route.slice(0,-1))}function ox(){if(!(rt.busy||!q)){if(rt.won){Yi(rt.level);return}rt.route.length<=1||(Ft.whoosh(!1),Ul([q.L.start]))}}function ax(){if(rt.won||rt.busy||!q)return;let i=rt.solution,t=rt.route,e=0;for(;e<t.length&&t[e]===i[e];)e++;rt.hints++,e<t.length&&(Ul(t.slice(0,e)),hi(q.L.mode==="target"?`That route can't add up to exactly ${q.L.target}. Rewound to the last dot on the right line.`:"That route can't collect every coin. Rewound to the last dot on the right line.")),rt.hintNode=i[e],Ft.hint(),hx(0),pt.fromTo(Ms.scale,{x:.01,y:.01,z:.01},{x:1,y:1,z:1,duration:.6,ease:"elastic.out(1, 0.4)"})}function lx(){document.querySelectorAll('[data-toggle="music"]').forEach(i=>i.classList.toggle("off",!Ft.musicOn)),document.querySelectorAll('[data-toggle="sfx"]').forEach(i=>i.classList.toggle("off",!Ft.sfxOn))}function Cp(i){Ft.init(),i==="music"?(Ft.setMusic(!Ft.musicOn),Pe.music=Ft.musicOn):(Ft.setSfx(!Ft.sfxOn),Pe.sfx=Ft.sfxOn,Ft.click()),kr.save(Pe),lx()}document.querySelectorAll("[data-toggle]").forEach(i=>i.addEventListener("click",()=>{pt.fromTo(i,{scale:.8},{scale:1,duration:.45,ease:"elastic.out(1.2, 0.4)"}),Cp(i.dataset.toggle)}));lx();var pn=(i,t)=>{let e=It(i);e.addEventListener("click",()=>{Ft.init(),pt.fromTo(e,{scale:.86},{scale:1,duration:.45,ease:"elastic.out(1.2, 0.4)"}),t()}),e.addEventListener("mouseenter",()=>Ft.hover())};pn("btnUndo",rx);pn("btnReset",ox);pn("btnHint",ax);pn("btnPrev",()=>{Ft.click(),Yi(rt.level-1)});pn("btnNext",()=>{Ft.click(),Yi(rt.level+1)});pn("btnLevels",kp);pn("btnHome",lw);pn("btnReplay",()=>{Ft.click(),Yi(rt.level)});pn("btnWinNext",()=>{Ft.click(),Yi(rt.level+1)});pn("btnPlay",()=>{Ft.click(),Yi(G_())});pn("btnIntroLevels",kp);pn("btnZoomIn",()=>er(Y.zoomGoal*.75,null));pn("btnZoomOut",()=>er(Y.zoomGoal/.75,null));pn("btnFollow",()=>W_(!Y.follow));pn("btnResetView",X_);pn("btnRotL",()=>Qs(Math.PI/4));pn("btnRotR",()=>Qs(-Math.PI/4));pn("btnTopDown",()=>{Y.elevGoal=Y.elevGoal>1.35?Y.baseElev:Gu});It("btnCloseLevels").onclick=()=>{Ft.click(),Yo(It("levelModal"))};It("levelModal").addEventListener("click",i=>{i.target===It("levelModal")&&Yo(It("levelModal"))});window.addEventListener("pointerdown",()=>Ft.init(),{once:!0});window.addEventListener("keydown",i=>{let t=i.key.toLowerCase();if(t==="escape"){Yo(It("levelModal"));return}if(It("levelModal").hidden){if(t==="m"){Cp("music");return}if(t==="s"){Cp("sfx");return}if(rt.mode==="intro"){(t==="enter"||t===" ")&&document.activeElement?.tagName!=="BUTTON"&&(i.preventDefault(),It("btnPlay").click());return}t==="z"||t==="backspace"?(i.preventDefault(),rx()):t==="r"?ox():t==="h"?ax():t==="l"?kp():t==="n"?Yi(rt.level+1):t==="p"?Yi(rt.level-1):t==="+"||t==="="?er(Y.zoomGoal*.75,null):t==="-"||t==="_"?er(Y.zoomGoal/.75,null):t==="f"?W_(!Y.follow):t==="0"?X_():t==="arrowleft"||t==="q"?(i.preventDefault(),Qs(Math.PI/8)):t==="arrowright"||t==="e"?(i.preventDefault(),Qs(-Math.PI/8)):t==="arrowup"?(i.preventDefault(),Qs(0,.12)):t==="arrowdown"?(i.preventDefault(),Qs(0,-.12)):t==="t"&&(Y.elevGoal=Y.elevGoal>1.35?Y.baseElev:Gu)}});function I_(){rt.won=!0,rt.elapsed=performance.now()-rt.startedAt;let i=Pe.best[Au(rt.level)],t=!i||rt.elapsed<i;Pe.done[Au(rt.level)]=!0,t&&(Pe.best[Au(rt.level)]=Math.round(rt.elapsed)),kr.save(Pe),zl(),Ft.whistle(!0),Ft.fanfare(),Ft.setMode("win");let e=se.localToWorld(new D(q.nodeW[q.L.station].x,.6,q.nodeW[q.L.station].y)),n=["#ff5a5f","#ffd23f","#2f8cf0","#3ecf8e","#c792ea","#ffffff"],s=pt.timeline();for(let l=0;l<5;l++)s.call(()=>{q&&(Du(e,n,28,3.4,1.7,4.8),Op(e.clone().setY(.15),n[l]))},null,l*.22);q.loco.group.updateMatrixWorld();for(let l=0;l<6;l++)s.call(()=>q&&zu(q.loco.chimneyTop.clone().applyMatrix4(q.loco.group.matrixWorld),!0),null,l*.13);s.to(q.house.scale,{keyframes:[{x:1.15,y:.8,z:1.15,duration:.15},{x:.92,y:1.2,z:.92,duration:.2},{x:1,y:1,z:1,duration:.6,ease:"elastic.out(1, 0.4)"}]},.1);let r=e.clone().sub(Y.target).multiplyScalar(.35).setY(0);s.to(Y.focus,{x:r.x,y:r.y,z:r.z,duration:1.4,ease:"power2.inOut"},0).to(Y,{dolly:.8,duration:1.4,ease:"power2.inOut"},0);let o=rt.level===Ln.length-1,a=ku()>=Ln.length;if(q.L.mode==="target"){let l=q.coins.filter(c=>c.collected).sort((c,h)=>c.sAt-h.sAt).map(c=>c.value);It("winTitle").textContent=o&&a?"All 15 targets hit!":"Exact amount!",It("winText").textContent=`${l.join(" + ")} = ${q.L.target} on ${q.L.name}.`,It("winCoins").innerHTML=l.map(c=>`<span class="chip v${c}">${c}</span>`).join("")}else It("winTitle").textContent=o&&a?"All 15 lines complete!":"Station reached!",It("winText").textContent=`All ${q.coins.length} coins collected on ${q.L.name}.`,It("winCoins").innerHTML=q.coins.map(()=>`<span class="slot on">${Lp}</span>`).join("");It("statTime").textContent=zp(rt.elapsed),It("statDots").textContent=rt.route.length,It("statHints").textContent=rt.hints,It("bestChip").hidden=!(t&&i),It("btnWinNext").textContent=o?"Back to puzzle 1":"Next level",s.call(()=>{if(!rt.won)return;K_(It("winModal"));let l=[...It("winCoins").children];pt.fromTo(l,{scale:0,rotate:-180},{scale:1,rotate:0,duration:.6,stagger:.12,ease:"back.out(3)",delay:.3}),l.forEach((c,h)=>pt.delayedCall(.3+h*.12,()=>Ft.star(h))),pt.fromTo(".win-stats div",{y:20,autoAlpha:0},{y:0,autoAlpha:1,duration:.4,stagger:.08,delay:.5+l.length*.12}),pt.fromTo(".win-badge",{scale:0,rotate:-90},{scale:1,rotate:0,duration:.8,ease:"elastic.out(1, 0.45)",delay:.15})},null,1.5)}var xp=0,yp=0;function cx(i=0){let t=R_(te.poly,te.s);q.loco.group.position.set(t.p.x,.02,t.p.y),q.loco.group.rotation.y=Math.atan2(-t.d.y,t.d.x);let e=R_(te.poly,te.s-L_);q.wagon.group.position.set(e.p.x,.02,e.p.y),q.wagon.group.rotation.y=Math.atan2(-e.d.y,e.d.x);let n=te.s-te.prevS;return q.loco.roll(n,i,Math.abs(n)>1e-4),q.wagon.roll(n),n}var Ms=null;function hx(i){if(!Ms){let e=new Jt,n=Ut("#ff4f81",{emissive:"#ff2d6f",emissiveIntensity:3}),s=new W(new Vn(.24,.42,24),n);s.rotation.x=Math.PI,e.add(s);let r=new W(new ni(.34,.045,8,36).rotateX(Math.PI/2),n);r.name="ring",e.add(r),Ms=en(e),Jn.add(Ms)}let t=rt.hintNode;if(Ms.visible=!!q&&t>=0&&!rt.won&&rt.mode==="level",Ms.visible){let e=q.nodeW[t],n=Math.abs(Math.sin(i*4))*.3;Ms.position.copy(se.localToWorld(new D(e.x,.85+n,e.y))),Ms.getObjectByName("ring").position.y=-.62-n,Ms.rotation.y=i*2}}function cw(i,t){if(!te.scripted){let h=te.target-te.s;if(Math.abs(h)>1e-4){let u=Math.max(3.6,Math.abs(h)*2.2);te.s+=Math.sign(h)*Math.min(Math.abs(h),u*i)}else te.pending&&(te.route=te.pending.route,te.poly=te.pending.poly,te.pending=null)}let e=te.prevS,n=cx(t);te.prevS=te.s;let s=Math.abs(n)>1e-4;xp-=i,xp<=0&&(xp=s?.1:.6,q.loco.group.updateMatrixWorld(),zu(q.loco.chimneyTop.clone().applyMatrix4(q.loco.group.matrixWorld))),yp+=Math.abs(n),yp>.42&&(yp=0,Ft.chuff(Math.min(1.2,.6+Math.abs(n/Math.max(i,.001))*.08)));for(let h of q.steps){let u=h.start+h.len;(e<u&&te.s>=u||e>u&&te.s<=u)&&Ft.clack()}for(let h of q.steps){let u=Sp(h.ei,h.fwd),d=Math.max(0,Math.min(1,(te.s-h.start)/h.len));u.paint.geometry.setDrawRange(0,Math.ceil(d*u.segs)*6)}let r=0;q.coins.forEach((h,u)=>{let d;if(Ru[u]!=null?(d=te.s>=Ru[u]-.02,h.sAt=Ru[u]):d=h.collected&&!!te.pending&&h.sAt!=null&&te.s>=h.sAt-.02,d!==h.collected){h.collected=d,h.anim=0;let m=++h.flyId;if(h.landed=!1,d){let _=q.coins.filter(g=>g.collected).length-1;Ft.coin(_);let p=se.localToWorld(h.home.clone());Du(p,["#ffd23f","#fff3b0","#ffb000"],16,1.8,.8,2.4),Op(p.clone().setY(.12),"#ffd23f"),ew(p,_,()=>{h.flyId===m&&(h.landed=!0)},q.L.mode==="target"?h.value:0)}else Ft.uncoin(),pt.fromTo(h,{appear:0},{appear:1,duration:.6,ease:"back.out(3)"})}h.collected&&h.landed&&r++,h.anim=Math.min(1,h.anim+i*2.2);let f=h.group;if(!h.collected)f.visible=!0,f.position.copy(h.home),f.position.y+=Math.sin(t*2.2+h.phase)*.06+h.drop,h.inner.rotation.y=Math.sin(t*1.4+h.phase)*.5+h.spin+Y.yaw-se.rotation.y,h.inner.rotation.x=-Math.max(0,Y.elev-.35)*.75,h.animate(t,h.phase),f.scale.setScalar(Math.max(.001,h.appear)),h.glow.visible=!0,h.glow.material.opacity=(.45+Math.sin(t*3+h.phase)*.2)*h.appear,h.glow.scale.setScalar(1+Math.sin(t*3+h.phase)*.1);else if(h.anim<1){h.glow.visible=!1,q.wagon.group.updateMatrixWorld();let m=se.worldToLocal(new D(0,.5,0).applyMatrix4(q.wagon.group.matrixWorld)),_=h.anim,p=_*_*(3-2*_);f.position.lerpVectors(h.home,m,p),f.position.y+=Math.sin(_*Math.PI)*1.3,h.inner.rotation.y+=i*16,f.scale.setScalar(1-.6*p)}else f.visible=!1,h.glow.visible=!1}),q.L.mode==="target"?hw():tw(r),q.park.update(i,t);let o=q.coins.filter(h=>h.collected&&h.anim>=1).length;q.wagon.cargo.forEach((h,u)=>{h.visible=u<o});let a=1+Math.sin(t*5)*.12;q.dots.forEach(h=>{h.cue.visible&&(h.cue.scale.setScalar(a),h.cue.material.opacity=.7+Math.sin(t*5)*.25)});for(let h=Pu.length-1;h>=0;h--){let u=Pu[h];u.t+=i;let d=q.dots[u.n];d.mat.emissive.set("#ff3b30"),d.mat.emissiveIntensity=Math.max(0,1.2*(1-u.t/.5)),d.group.position.x=q.nodeW[u.n].x+Math.sin(u.t*60)*.04*(1-u.t/.5),u.t>=.5&&(d.mat.emissiveIntensity=0,d.group.position.x=q.nodeW[u.n].x,Pu.splice(h,1),zl())}q.house.getObjectByName("flag").rotation.y=Math.sin(t*3)*.35,!rt.won&&!rt.busy&&(It("timer").textContent=zp(performance.now()-rt.startedAt));let l=rt.route[rt.route.length-1];if(!s&&!te.pending&&!te.scripted&&l===q.L.station&&Math.abs(te.target-te.s)<.001&&!rt.won&&!rt.arrivedNotice){rt.arrivedNotice=!0;let h=q.coins.filter(u=>u.collected).length;if(q.L.mode==="target"){let u=q.L.target,d=q.coins.filter(f=>f.collected).reduce((f,m)=>f+m.value,0);d===u?I_():(hi(d<u?`The station needs exactly ${u}, but the train only carries ${d} (${u-d} short). Undo or reset and pick other coins.`:`The train carries ${d}, which is ${d-u} over the target of ${u}. Undo or reset and drop a coin.`,!0),Ft.miss(),wp(.15),pt.fromTo("#targetPanel",{x:-8},{x:0,duration:.6,ease:"elastic.out(1.5, 0.2)"}))}else if(h===q.coins.length)I_();else{let u=q.coins.length-h;hi(`The train reached the station but missed ${u} coin${u>1?"s":""}. Undo or reset to try again.`,!0),Ft.miss(),wp(.15)}}}function hw(){let i=q.coins.filter(s=>s.collected&&s.landed).sort((s,r)=>s.sAt-r.sAt).map(s=>s.value);jE(i);let t=i.reduce((s,r)=>s+r,0),e=q.L.target,n=rt.route[rt.route.length-1];t===e&&!rt.exactShown&&!rt.won?(rt.exactShown=!0,Ft.exact(),pt.fromTo("#targetPanel",{scale:1.08},{scale:1,duration:.7,ease:"elastic.out(1, 0.35)"}),n!==q.L.station&&hi(`Exactly ${e}! Now run the train to the STATION without picking up another coin.`)):t!==e&&(rt.exactShown=!1),t>e&&!rt.overShown?(rt.overShown=!0,Ft.over(),hi(`Over the target by ${t-e}! Undo to drop the last coin, or reset.`,!0)):t<=e&&(rt.overShown=!1)}var vp=6,Zs={ema:16,slowFor:0,lowered:!1};function uw(i){Zs.lowered||(Zs.ema+=(i*1e3-Zs.ema)*.05,Zs.slowFor=Zs.ema>40?Zs.slowFor+i:0,Zs.slowFor>2&&(Zs.lowered=!0,$i.setPixelRatio(1),Hr.setPixelRatio(1),U_.enabled=!1,vn.shadow.mapSize.set(1024,1024),vn.shadow.map?.dispose(),vn.shadow.map=null,k_()))}var Iu=new mr;Iu.connect(document);$i.setAnimationLoop(i=>{Iu.update(i);let t=Iu.getDelta();uw(t);let e=Math.min(t,.05),n=Iu.getElapsed();rt.mode==="intro"?(Y.yaw=Math.sin(n*.12)*.55+Y.introSpin,Xo.update(e,n,Ft.ready)):q&&cw(e,n),Np.children.forEach(s=>{s.position.y+=Math.sin(n*.5+s.userData.bob)*.002,s.position.x+=s.userData.speed*e*.3,s.position.x>30&&(s.position.x=-30)}),Y.par.lerp(Y.parGoal,.04),YE(e),Ep(),yu.value=n,BE(e,n),vp-=e,vp<=0&&(vp=5+Math.random()*8,Ft.ready&&!document.hidden&&Ft.chirp()),hx(n),GE(e),Hr.render()});pt.set(".hud-top .glass, .toolbar, .view-ctrl",{autoAlpha:0});pt.set(".toast, #levelCard",{autoAlpha:0});Q_(It("winModal"));Vu();sx();window.__railway={state:rt,motion:te,rig:Y,goToLevel:Yi,tapNode:Fp,solution:()=>rt.solution,get world(){return q},get LEVELS(){return Ln},get gameMode(){return Pi},setGameMode:Up,LEVEL_SETS:Bl,screenOf(i){let t=i.getWorldPosition(new D).project(Je),e=fn.getBoundingClientRect();return{x:e.left+(t.x+1)/2*e.width,y:e.top+(1-t.y)/2*e.height}},loadLevel(i){return pt.set("#intro",{autoAlpha:0}),pt.set(".hud-top .glass, .toolbar, .view-ctrl",{autoAlpha:1}),pt.set(Fu,{clipPath:"circle(0% at 50% 55%)"}),rt.busy=!1,Tp(i)},project(i){let t=q.nodeW[i],e=se.localToWorld(new D(t.x,.12,t.y)).project(Je),n=fn.getBoundingClientRect();return{x:n.left+(e.x+1)/2*n.width,y:n.top+(1-e.y)/2*n.height}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
