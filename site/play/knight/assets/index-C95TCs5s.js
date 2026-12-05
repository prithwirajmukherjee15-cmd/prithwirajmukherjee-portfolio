(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kh="170",Nm=0,Bu=1,Um=2,Zh=1,Fm=2,Qi=3,Ei=0,kn=1,rn=2,ss=0,Or=1,Rs=2,zu=3,Hu=4,km=5,Vs=100,Om=101,Bm=102,zm=103,Hm=104,Vm=200,Gm=201,Wm=202,Xm=203,Yl=204,Kl=205,qm=206,jm=207,Ym=208,Km=209,Zm=210,Jm=211,$m=212,Qm=213,e0=214,Zl=0,Jl=1,$l=2,Wr=3,Ql=4,eh=5,th=6,nh=7,Tc=0,t0=1,n0=2,Es=0,Hd=1,Vd=2,Gd=3,Jh=4,i0=5,Wd=6,Xd=7,Vu="attached",s0="detached",qd=300,Xr=301,qr=302,vc=303,ih=304,Ac=306,Fn=1e3,Gn=1001,_c=1002,On=1003,jd=1004,To=1005,Sn=1006,sc=1007,Kn=1008,as=1009,Yd=1010,Kd=1011,zo=1012,$h=1013,Zs=1014,Ai=1015,Fi=1016,Qh=1017,eu=1018,jr=1020,Zd=35902,Jd=1021,$d=1022,Wn=1023,Qd=1024,ep=1025,Br=1026,Yr=1027,tu=1028,nu=1029,tp=1030,iu=1031,su=1033,rc=33776,oc=33777,ac=33778,cc=33779,sh=35840,rh=35841,oh=35842,ah=35843,ch=36196,lh=37492,hh=37496,uh=37808,fh=37809,dh=37810,ph=37811,mh=37812,gh=37813,vh=37814,_h=37815,xh=37816,yh=37817,Mh=37818,wh=37819,bh=37820,Sh=37821,lc=36492,Th=36494,Ah=36495,np=36283,Eh=36284,Rh=36285,Ch=36286,Ec=2200,Ho=2201,r0=2202,Vo=2300,Go=2301,qc=2302,Cr=2400,Pr=2401,xc=2402,ru=2500,o0=2501,a0=0,ip=1,Ph=2,c0=3200,l0=3201,Rc=0,h0=1,Ss="",mt="srgb",Bn="srgb-linear",Cc="linear",Vt="srgb",ar=7680,Gu=519,u0=512,f0=513,d0=514,sp=515,p0=516,m0=517,g0=518,v0=519,Ih=35044,Wu="300 es",is=2e3,yc=2001;class ir{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xu=1234567;const Co=Math.PI/180,Kr=180/Math.PI;function li(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[s&255]+An[s>>8&255]+An[s>>16&255]+An[s>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function wn(s,e,t){return Math.max(e,Math.min(t,s))}function ou(s,e){return(s%e+e)%e}function _0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function x0(s,e,t){return s!==e?(t-s)/(e-s):0}function Po(s,e,t){return(1-t)*s+t*e}function y0(s,e,t,n){return Po(s,e,1-Math.exp(-t*n))}function M0(s,e=1){return e-Math.abs(ou(s,e*2)-e)}function w0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function b0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function S0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function T0(s,e){return s+Math.random()*(e-s)}function A0(s){return s*(.5-Math.random())}function E0(s){s!==void 0&&(Xu=s);let e=Xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R0(s){return s*Co}function C0(s){return s*Kr}function P0(s){return(s&s-1)===0&&s!==0}function I0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function L0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function D0(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function bi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const jt={DEG2RAD:Co,RAD2DEG:Kr,generateUUID:li,clamp:wn,euclideanModulo:ou,mapLinear:_0,inverseLerp:x0,lerp:Po,damp:y0,pingpong:M0,smoothstep:w0,smootherstep:b0,randInt:S0,randFloat:T0,randFloatSpread:A0,seededRandom:E0,degToRad:R0,radToDeg:C0,isPowerOfTwo:P0,ceilPowerOfTwo:I0,floorPowerOfTwo:L0,setQuaternionFromProperEuler:D0,normalize:Gt,denormalize:bi};class ve{constructor(e=0,t=0){ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(wn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vt{constructor(e,t,n,i,r,o,a,c,l){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],x=i[1],_=i[4],y=i[7],P=i[2],A=i[5],D=i[8];return r[0]=o*v+a*x+c*P,r[3]=o*g+a*_+c*A,r[6]=o*p+a*y+c*D,r[1]=l*v+h*x+u*P,r[4]=l*g+h*_+u*A,r[7]=l*p+h*y+u*D,r[2]=f*v+d*x+m*P,r[5]=f*g+d*_+m*A,r[8]=f*p+d*y+m*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(h*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(jc.makeScale(e,t)),this}rotate(e){return this.premultiply(jc.makeRotation(-e)),this}translate(e,t){return this.premultiply(jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const jc=new vt;function rp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Wo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function N0(){const s=Wo("canvas");return s.style.display="block",s}const qu={};function Ao(s){s in qu||(qu[s]=!0,console.warn(s))}function U0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function F0(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function k0(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const at={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Vt&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Vt&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?Cc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function rs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const ju=[.64,.33,.3,.6,.15,.06],Yu=[.2126,.7152,.0722],Ku=[.3127,.329],Zu=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ju=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[Bn]:{primaries:ju,whitePoint:Ku,transfer:Cc,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:Yu,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:ju,whitePoint:Ku,transfer:Vt,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:Yu,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}});let cr;class O0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cr===void 0&&(cr=Wo("canvas")),cr.width=e.width,cr.height=e.height;const n=cr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(rs(t[n]/255)*255):t[n]=rs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let B0=0;class op{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Yc(i[o].image)):r.push(Yc(i[o]))}else r=Yc(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Yc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?O0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let z0=0;class mn extends ir{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,n=Gn,i=Gn,r=Sn,o=Kn,a=Wn,c=as,l=mn.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=li(),this.name="",this.source=new op(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fn:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case _c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fn:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case _c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=qd;mn.DEFAULT_ANISOTROPY=1;class St{constructor(e=0,t=0,n=0,i=1){St.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,y=(d+1)/2,P=(p+1)/2,A=(h+f)/4,D=(u+v)/4,F=(m+g)/4;return _>y&&_>P?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=A/n,r=D/n):y>P?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=A/i,r=F/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=D/r,i=F/r),this.set(n,i,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class H0 extends ir{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new mn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new op(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends H0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ap extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=On,this.minFilter=On,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class V0 extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=On,this.minFilter=On,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==m){let g=1-a;const p=c*f+l*d+h*m+u*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const P=Math.sqrt(_),A=Math.atan2(P,p*x);g=Math.sin(g*A)/P,a=Math.sin(a*A)/P}const y=a*x;if(c=c*g+f*y,l=l*g+d*y,h=h*g+m*y,u=u*g+v*y,g===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($u.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kc.copy(this).projectOnVector(e),this.sub(Kc)}reflect(e){return this.sub(Kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(wn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Kc=new U,$u=new Yt;class ti{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),Ta.subVectors(this.max,mo),lr.subVectors(e.a,mo),hr.subVectors(e.b,mo),ur.subVectors(e.c,mo),ds.subVectors(hr,lr),ps.subVectors(ur,hr),Ds.subVectors(lr,ur);let t=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Ds.z,Ds.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Ds.z,0,-Ds.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Ds.y,Ds.x,0];return!Zc(t,lr,hr,ur,Ta)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,lr,hr,ur,Ta))?!1:(Aa.crossVectors(ds,ps),t=[Aa.x,Aa.y,Aa.z],Zc(t,lr,hr,ur,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const qi=[new U,new U,new U,new U,new U,new U,new U,new U],gi=new U,Sa=new ti,lr=new U,hr=new U,ur=new U,ds=new U,ps=new U,Ds=new U,mo=new U,Ta=new U,Aa=new U,Ns=new U;function Zc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ns.fromArray(s,r);const a=i.x*Math.abs(Ns.x)+i.y*Math.abs(Ns.y)+i.z*Math.abs(Ns.z),c=e.dot(Ns),l=t.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const G0=new ti,go=new U,Jc=new U;class zi{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):G0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);const t=go.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(go,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(Jc)),this.expandByPoint(go.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ji=new U,$c=new U,Ea=new U,ms=new U,Qc=new U,Ra=new U,el=new U;class Pc{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$c.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),ms.copy(this.origin).sub($c);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ea),a=ms.dot(this.direction),c=-ms.dot(Ea),l=ms.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy($c).addScaledVector(Ea,f),d}intersectSphere(e,t){ji.subVectors(e.center,this.origin);const n=ji.dot(this.direction),i=ji.dot(ji)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,i,r){Qc.subVectors(t,e),Ra.subVectors(n,e),el.crossVectors(Qc,Ra);let o=this.direction.dot(el),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ms.subVectors(this.origin,e);const c=a*this.direction.dot(Ra.crossVectors(ms,Ra));if(c<0)return null;const l=a*this.direction.dot(Qc.cross(ms));if(l<0||c+l>o)return null;const h=-a*ms.dot(el);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Re{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,m,v,g){Re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,v,g)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Re().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),o=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){const f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W0,e,X0)}lookAt(e,t,n){const i=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),gs.crossVectors(n,jn),gs.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),gs.crossVectors(n,jn)),gs.normalize(),Ca.crossVectors(jn,gs),i[0]=gs.x,i[4]=Ca.x,i[8]=jn.x,i[1]=gs.y,i[5]=Ca.y,i[9]=jn.y,i[2]=gs.z,i[6]=Ca.z,i[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],x=n[3],_=n[7],y=n[11],P=n[15],A=i[0],D=i[4],F=i[8],T=i[12],M=i[1],R=i[5],H=i[9],G=i[13],Y=i[2],Q=i[6],z=i[10],W=i[14],V=i[3],K=i[7],se=i[11],ce=i[15];return r[0]=o*A+a*M+c*Y+l*V,r[4]=o*D+a*R+c*Q+l*K,r[8]=o*F+a*H+c*z+l*se,r[12]=o*T+a*G+c*W+l*ce,r[1]=h*A+u*M+f*Y+d*V,r[5]=h*D+u*R+f*Q+d*K,r[9]=h*F+u*H+f*z+d*se,r[13]=h*T+u*G+f*W+d*ce,r[2]=m*A+v*M+g*Y+p*V,r[6]=m*D+v*R+g*Q+p*K,r[10]=m*F+v*H+g*z+p*se,r[14]=m*T+v*G+g*W+p*ce,r[3]=x*A+_*M+y*Y+P*V,r[7]=x*D+_*R+y*Q+P*K,r[11]=x*F+_*H+y*z+P*se,r[15]=x*T+_*G+y*W+P*ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=u*g*l-v*f*l+v*c*d-a*g*d-u*c*p+a*f*p,_=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,y=h*v*l-m*u*l+m*a*d-o*v*d-h*a*p+o*u*p,P=m*u*c-h*v*c-m*a*f+o*v*f+h*a*g-o*u*g,A=t*x+n*_+i*y+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/A;return e[0]=x*D,e[1]=(v*f*r-u*g*r-v*i*d+n*g*d+u*i*p-n*f*p)*D,e[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*p+n*c*p)*D,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*D,e[4]=_*D,e[5]=(h*g*r-m*f*r+m*i*d-t*g*d-h*i*p+t*f*p)*D,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*D,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*D,e[8]=y*D,e[9]=(m*u*r-h*v*r-m*n*d+t*v*d+h*n*p-t*u*p)*D,e[10]=(o*v*r-m*a*r+m*n*l-t*v*l-o*n*p+t*a*p)*D,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*D,e[12]=P*D,e[13]=(h*v*i-m*u*i+m*n*f-t*v*f-h*n*g+t*u*g)*D,e[14]=(m*a*i-o*v*i-m*n*c+t*v*c+o*n*g-t*a*g)*D,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*D,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,v=o*h,g=o*u,p=a*u,x=c*l,_=c*h,y=c*u,P=n.x,A=n.y,D=n.z;return i[0]=(1-(v+p))*P,i[1]=(d+y)*P,i[2]=(m-_)*P,i[3]=0,i[4]=(d-y)*A,i[5]=(1-(f+p))*A,i[6]=(g+x)*A,i[7]=0,i[8]=(m+_)*D,i[9]=(g-x)*D,i[10]=(1-(f+v))*D,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=fr.set(i[0],i[1],i[2]).length();const o=fr.set(i[4],i[5],i[6]).length(),a=fr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],vi.copy(this);const l=1/r,h=1/o,u=1/a;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,t.setFromRotationMatrix(vi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=is){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let d,m;if(a===is)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===yc)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=is){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*l,d=(n+i)*h;let m,v;if(a===is)m=(o+r)*u,v=-2*u;else if(a===yc)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const fr=new U,vi=new Re,W0=new U(0,0,0),X0=new U(1,1,1),gs=new U,Ca=new U,jn=new U,Qu=new Re,ef=new Yt;class dn{constructor(e=0,t=0,n=0,i=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(wn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(wn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ef.setFromEuler(this),this.setFromQuaternion(ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class cp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let q0=0;const tf=new U,dr=new Yt,Yi=new Re,Pa=new U,vo=new U,j0=new U,Y0=new Yt,nf=new U(1,0,0),sf=new U(0,1,0),rf=new U(0,0,1),of={type:"added"},K0={type:"removed"},pr={type:"childadded",child:null},tl={type:"childremoved",child:null};class Bt extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new U,t=new dn,n=new Yt,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Re},normalMatrix:{value:new vt}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.multiply(dr),this}rotateOnWorldAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.premultiply(dr),this}rotateX(e){return this.rotateOnAxis(nf,e)}rotateY(e){return this.rotateOnAxis(sf,e)}rotateZ(e){return this.rotateOnAxis(rf,e)}translateOnAxis(e,t){return tf.copy(e).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nf,e)}translateY(e){return this.translateOnAxis(sf,e)}translateZ(e){return this.translateOnAxis(rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(vo,Pa,this.up):Yi.lookAt(Pa,vo,this.up),this.quaternion.setFromRotationMatrix(Yi),i&&(Yi.extractRotation(i.matrixWorld),dr.setFromRotationMatrix(Yi),this.quaternion.premultiply(dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(of),pr.child=e,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(K0),tl.child=e,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(of),pr.child=e,this.dispatchEvent(pr),pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,j0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,Y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Bt.DEFAULT_UP=new U(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _i=new U,Ki=new U,nl=new U,Zi=new U,mr=new U,gr=new U,af=new U,il=new U,sl=new U,rl=new U,ol=new St,al=new St,cl=new St;class Si{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_i.subVectors(e,t),i.cross(_i);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){_i.subVectors(i,t),Ki.subVectors(n,t),nl.subVectors(e,t);const o=_i.dot(_i),a=_i.dot(Ki),c=_i.dot(nl),l=Ki.dot(Ki),h=Ki.dot(nl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zi.x),c.addScaledVector(o,Zi.y),c.addScaledVector(a,Zi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return ol.setScalar(0),al.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(e,t),al.fromBufferAttribute(e,n),cl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ol,r.x),o.addScaledVector(al,r.y),o.addScaledVector(cl,r.z),o}static isFrontFacing(e,t,n,i){return _i.subVectors(n,t),Ki.subVectors(e,t),_i.cross(Ki).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),_i.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Si.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;mr.subVectors(i,n),gr.subVectors(r,n),il.subVectors(e,n);const c=mr.dot(il),l=gr.dot(il);if(c<=0&&l<=0)return t.copy(n);sl.subVectors(e,i);const h=mr.dot(sl),u=gr.dot(sl);if(h>=0&&u<=h)return t.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(mr,o);rl.subVectors(e,r);const d=mr.dot(rl),m=gr.dot(rl);if(m>=0&&d<=m)return t.copy(r);const v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(gr,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return af.subVectors(r,i),a=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(af,a);const p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(mr,o).addScaledVector(gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function ll(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Se{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=ou(e,1),t=wn(t,0,1),n=wn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ll(o,r,e+1/3),this.g=ll(o,r,e),this.b=ll(o,r,e-1/3)}return at.toWorkingColorSpace(this,i),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){const n=lp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return at.fromWorkingColorSpace(En.copy(this),e),Math.round(wn(En.r*255,0,255))*65536+Math.round(wn(En.g*255,0,255))*256+Math.round(wn(En.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(En.copy(this),t);const n=En.r,i=En.g,r=En.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=mt){at.fromWorkingColorSpace(En.copy(this),e);const t=En.r,n=En.g,i=En.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(vs),this.setHSL(vs.h+e,vs.s+t,vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vs),e.getHSL(Ia);const n=Po(vs.h,Ia.h,t),i=Po(vs.s,Ia.s,t),r=Po(vs.l,Ia.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new Se;Se.NAMES=lp;let Z0=0;class hi extends ir{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=li(),this.name="",this.blending=Or,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Kl,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Or&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yl&&(n.blendSrc=this.blendSrc),this.blendDst!==Kl&&(n.blendDst=this.blendDst),this.blendEquation!==Vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xn extends hi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fn=new U,La=new ve;class an{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ih,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ih&&(e.usage=this.usage),e}}class Ic extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class hp extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class tt extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}}let J0=0;const ii=new Re,hl=new Bt,vr=new U,Yn=new ti,_o=new ti,yn=new U;class Wt extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rp(e)?hp:Ic)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Yn.min,_o.min),Yn.expandByPoint(yn),yn.addVectors(Yn.max,_o.max),Yn.expandByPoint(yn)):(Yn.expandByPoint(_o.min),Yn.expandByPoint(_o.max))}Yn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)yn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(yn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)yn.fromBufferAttribute(a,l),c&&(vr.fromBufferAttribute(e,l),yn.add(vr)),i=Math.max(i,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new U,c[F]=new U;const l=new U,h=new U,u=new U,f=new ve,d=new ve,m=new ve,v=new U,g=new U;function p(F,T,M){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,F),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),m.sub(f);const R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[F].add(v),a[T].add(v),a[M].add(v),c[F].add(g),c[T].add(g),c[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let F=0,T=x.length;F<T;++F){const M=x[F],R=M.start,H=M.count;for(let G=R,Y=R+H;G<Y;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const _=new U,y=new U,P=new U,A=new U;function D(F){P.fromBufferAttribute(i,F),A.copy(P);const T=a[F];_.copy(T),_.sub(P.multiplyScalar(P.dot(T))).normalize(),y.crossVectors(A,T);const R=y.dot(c[F])<0?-1:1;o.setXYZW(F,_.x,_.y,_.z,R)}for(let F=0,T=x.length;F<T;++F){const M=x[F],R=M.start,H=M.count;for(let G=R,Y=R+H;G<Y;G+=3)D(e.getX(G+0)),D(e.getX(G+1)),D(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new an(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cf=new Re,Us=new Pc,Da=new zi,lf=new U,Na=new U,Ua=new U,Fa=new U,ul=new U,ka=new U,hf=new U,Oa=new U;class ct extends Bt{constructor(e=new Wt,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(ul.fromBufferAttribute(u,e),o?ka.addScaledVector(ul,h):ka.addScaledVector(ul.sub(t),h))}t.add(ka)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(Da.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Da,lf)===null||Us.origin.distanceToSquared(lf)>(e.far-e.near)**2))&&(cf.copy(r).invert(),Us.copy(e.ray).applyMatrix4(cf),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,P=_;y<P;y+=3){const A=a.getX(y),D=a.getX(y+1),F=a.getX(y+2);i=Ba(this,p,e,n,l,h,u,A,D,F),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const x=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);i=Ba(this,o,e,n,l,h,u,x,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,P=_;y<P;y+=3){const A=y,D=y+1,F=y+2;i=Ba(this,p,e,n,l,h,u,A,D,F),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const x=g,_=g+1,y=g+2;i=Ba(this,o,e,n,l,h,u,x,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function $0(s,e,t,n,i,r,o,a){let c;if(e.side===kn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Ei,a),c===null)return null;Oa.copy(a),Oa.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Oa);return l<t.near||l>t.far?null:{distance:l,point:Oa.clone(),object:s}}function Ba(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Na),s.getVertexPosition(c,Ua),s.getVertexPosition(l,Fa);const h=$0(s,e,t,n,Na,Ua,Fa,hf);if(h){const u=new U;Si.getBarycoord(hf,Na,Ua,Fa,u),i&&(h.uv=Si.getInterpolatedAttribute(i,a,c,l,u,new ve)),r&&(h.uv1=Si.getInterpolatedAttribute(r,a,c,l,u,new ve)),o&&(h.normal=Si.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new U,materialIndex:0};Si.getNormal(Na,Ua,Fa,f.normal),h.face=f,h.barycoord=u}return h}class io extends Wt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function m(v,g,p,x,_,y,P,A,D,F,T){const M=y/D,R=P/F,H=y/2,G=P/2,Y=A/2,Q=D+1,z=F+1;let W=0,V=0;const K=new U;for(let se=0;se<z;se++){const ce=se*R-G;for(let de=0;de<Q;de++){const fe=de*M-H;K[v]=fe*x,K[g]=ce*_,K[p]=Y,l.push(K.x,K.y,K.z),K[v]=0,K[g]=0,K[p]=A>0?1:-1,h.push(K.x,K.y,K.z),u.push(de/D),u.push(1-se/F),W+=1}}for(let se=0;se<F;se++)for(let ce=0;ce<D;ce++){const de=f+ce+Q*se,fe=f+ce+Q*(se+1),k=f+(ce+1)+Q*(se+1),j=f+(ce+1)+Q*se;c.push(de,fe,j),c.push(fe,k,j),V+=6}a.addGroup(d,V,T),d+=V,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Nn(s){const e={};for(let t=0;t<s.length;t++){const n=Zr(s[t]);for(const i in n)e[i]=n[i]}return e}function Q0(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function up(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Js={clone:Zr,merge:Nn};var eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends hi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=Q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class fp extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=is}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _s=new U,uf=new ve,ff=new ve;class gn extends fp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,uf,ff),t.subVectors(ff,uf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Co*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const _r=-90,xr=1;class ng extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new gn(_r,xr,e,t);i.layers=this.layers,this.add(i);const r=new gn(_r,xr,e,t);r.layers=this.layers,this.add(r);const o=new gn(_r,xr,e,t);o.layers=this.layers,this.add(o);const a=new gn(_r,xr,e,t);a.layers=this.layers,this.add(a);const c=new gn(_r,xr,e,t);c.layers=this.layers,this.add(c);const l=new gn(_r,xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===is)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class dp extends mn{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Xr,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ig extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new dp(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new io(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:ss});r.uniforms.tEquirect.value=t;const o=new ct(i,r),a=t.minFilter;return t.minFilter===Kn&&(t.minFilter=Sn),new ng(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const fl=new U,sg=new U,rg=new vt;class bs{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=fl.subVectors(n,t).cross(sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(fl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||rg.getNormalMatrix(e),i=this.coplanarPoint(fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fs=new zi,za=new U;class au{constructor(e=new bs,t=new bs,n=new bs,i=new bs,r=new bs,o=new bs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=is){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],v=i[10],g=i[11],p=i[12],x=i[13],_=i[14],y=i[15];if(n[0].setComponents(c-r,f-l,g-d,y-p).normalize(),n[1].setComponents(c+r,f+l,g+d,y+p).normalize(),n[2].setComponents(c+o,f+h,g+m,y+x).normalize(),n[3].setComponents(c-o,f-h,g-m,y-x).normalize(),n[4].setComponents(c-a,f-u,g-v,y-_).normalize(),t===is)n[5].setComponents(c+a,f+u,g+v,y+_).normalize();else if(t===yc)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(za.x=i.normal.x>0?e.max.x:e.min.x,za.y=i.normal.y>0?e.max.y:e.min.y,za.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function pp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function og(s){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const v=u[d];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}class Ri extends Wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const x=p*f-o;for(let _=0;_<l;_++){const y=_*u-r;m.push(y,-x,0),v.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const _=x+l*p,y=x+l*(p+1),P=x+1+l*(p+1),A=x+1+l*p;d.push(_,y,A),d.push(y,P,A)}this.setIndex(d),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.width,e.height,e.widthSegments,e.heightSegments)}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Mg=`#ifdef USE_BUMPMAP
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lg=`vec3 transformedNormal = objectNormal;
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
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,Kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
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
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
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
#endif`,rv=`struct PhysicalMaterial {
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
}`,ov=`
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gv=`#if defined( USE_POINTS_UV )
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
#endif`,vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wv=`#ifdef USE_MORPHTARGETS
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
#endif`,bv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cv=`#ifdef USE_NORMALMAP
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
#endif`,Pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xv=`float getShadowMask() {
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
}`,qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,Zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const o_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`#include <common>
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
}`,d_=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,p_=`#define DISTANCE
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
}`,m_=`#define DISTANCE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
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
}`,x_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,M_=`uniform vec3 diffuse;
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
}`,w_=`#define LAMBERT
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
}`,b_=`#define LAMBERT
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
}`,S_=`#define MATCAP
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
}`,T_=`#define MATCAP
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
}`,A_=`#define NORMAL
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
}`,E_=`#define NORMAL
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
}`,R_=`#define PHONG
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
}`,C_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,I_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,D_=`#define TOON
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
}`,N_=`uniform float size;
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
}`,U_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,k_=`uniform vec3 color;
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
}`,O_=`uniform float rotation;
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
}`,B_=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:ag,alphahash_pars_fragment:cg,alphamap_fragment:lg,alphamap_pars_fragment:hg,alphatest_fragment:ug,alphatest_pars_fragment:fg,aomap_fragment:dg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:vg,beginnormal_vertex:_g,bsdfs:xg,iridescence_fragment:yg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:wg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:Tg,color_fragment:Ag,color_pars_fragment:Eg,color_pars_vertex:Rg,color_vertex:Cg,common:Pg,cube_uv_reflection_fragment:Ig,defaultnormal_vertex:Lg,displacementmap_pars_vertex:Dg,displacementmap_vertex:Ng,emissivemap_fragment:Ug,emissivemap_pars_fragment:Fg,colorspace_fragment:kg,colorspace_pars_fragment:Og,envmap_fragment:Bg,envmap_common_pars_fragment:zg,envmap_pars_fragment:Hg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:Qg,envmap_vertex:Gg,fog_vertex:Wg,fog_pars_vertex:Xg,fog_fragment:qg,fog_pars_fragment:jg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:Kg,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:Jg,lights_pars_begin:$g,lights_toon_fragment:ev,lights_toon_pars_fragment:tv,lights_phong_fragment:nv,lights_phong_pars_fragment:iv,lights_physical_fragment:sv,lights_physical_pars_fragment:rv,lights_fragment_begin:ov,lights_fragment_maps:av,lights_fragment_end:cv,logdepthbuf_fragment:lv,logdepthbuf_pars_fragment:hv,logdepthbuf_pars_vertex:uv,logdepthbuf_vertex:fv,map_fragment:dv,map_pars_fragment:pv,map_particle_fragment:mv,map_particle_pars_fragment:gv,metalnessmap_fragment:vv,metalnessmap_pars_fragment:_v,morphinstance_vertex:xv,morphcolor_vertex:yv,morphnormal_vertex:Mv,morphtarget_pars_vertex:wv,morphtarget_vertex:bv,normal_fragment_begin:Sv,normal_fragment_maps:Tv,normal_pars_fragment:Av,normal_pars_vertex:Ev,normal_vertex:Rv,normalmap_pars_fragment:Cv,clearcoat_normal_fragment_begin:Pv,clearcoat_normal_fragment_maps:Iv,clearcoat_pars_fragment:Lv,iridescence_pars_fragment:Dv,opaque_fragment:Nv,packing:Uv,premultiplied_alpha_fragment:Fv,project_vertex:kv,dithering_fragment:Ov,dithering_pars_fragment:Bv,roughnessmap_fragment:zv,roughnessmap_pars_fragment:Hv,shadowmap_pars_fragment:Vv,shadowmap_pars_vertex:Gv,shadowmap_vertex:Wv,shadowmask_pars_fragment:Xv,skinbase_vertex:qv,skinning_pars_vertex:jv,skinning_vertex:Yv,skinnormal_vertex:Kv,specularmap_fragment:Zv,specularmap_pars_fragment:Jv,tonemapping_fragment:$v,tonemapping_pars_fragment:Qv,transmission_fragment:e_,transmission_pars_fragment:t_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:r_,background_vert:o_,background_frag:a_,backgroundCube_vert:c_,backgroundCube_frag:l_,cube_vert:h_,cube_frag:u_,depth_vert:f_,depth_frag:d_,distanceRGBA_vert:p_,distanceRGBA_frag:m_,equirect_vert:g_,equirect_frag:v_,linedashed_vert:__,linedashed_frag:x_,meshbasic_vert:y_,meshbasic_frag:M_,meshlambert_vert:w_,meshlambert_frag:b_,meshmatcap_vert:S_,meshmatcap_frag:T_,meshnormal_vert:A_,meshnormal_frag:E_,meshphong_vert:R_,meshphong_frag:C_,meshphysical_vert:P_,meshphysical_frag:I_,meshtoon_vert:L_,meshtoon_frag:D_,points_vert:N_,points_frag:U_,shadow_vert:F_,shadow_frag:k_,sprite_vert:O_,sprite_frag:B_},Pe={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Ui={basic:{uniforms:Nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Se(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Nn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Nn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Se(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Nn([Pe.points,Pe.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Nn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Nn([Pe.common,Pe.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Nn([Pe.sprite,Pe.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:Nn([Pe.common,Pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:Nn([Pe.lights,Pe.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Ui.physical={uniforms:Nn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};const Ha={r:0,b:0,g:0},ks=new dn,z_=new Re;function H_(s,e,t,n,i,r,o){const a=new Se(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1;const y=m(x);y===null?p(a,c):y&&y.isColor&&(p(y,1),_=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,_){const y=m(_);y&&(y.isCubeTexture||y.mapping===Ac)?(h===void 0&&(h=new ct(new io(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Zr(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ks.copy(_.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(ks)),h.material.toneMapped=at.getTransfer(y.colorSpace)!==Vt,(u!==y||f!==y.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ct(new Ri(2,2),new pn({name:"BackgroundMaterial",uniforms:Zr(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=at.getTransfer(y.colorSpace)!==Vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(Ha,up(s)),n.buffers.color.setClear(Ha.r,Ha.g,Ha.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:v,addToRenderList:g}}function V_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(M,R,H,G,Y){let Q=!1;const z=u(G,H,R);r!==z&&(r=z,l(r.object)),Q=d(M,G,H,Y),Q&&m(M,G,H,Y),Y!==null&&e.update(Y,s.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,y(M,R,H,G),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,R,H){const G=H.wireframe===!0;let Y=n[M.id];Y===void 0&&(Y={},n[M.id]=Y);let Q=Y[R.id];Q===void 0&&(Q={},Y[R.id]=Q);let z=Q[G];return z===void 0&&(z=f(c()),Q[G]=z),z}function f(M){const R=[],H=[],G=[];for(let Y=0;Y<t;Y++)R[Y]=0,H[Y]=0,G[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:H,attributeDivisors:G,object:M,attributes:{},index:null}}function d(M,R,H,G){const Y=r.attributes,Q=R.attributes;let z=0;const W=H.getAttributes();for(const V in W)if(W[V].location>=0){const se=Y[V];let ce=Q[V];if(ce===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),se===void 0||se.attribute!==ce||ce&&se.data!==ce.data)return!0;z++}return r.attributesNum!==z||r.index!==G}function m(M,R,H,G){const Y={},Q=R.attributes;let z=0;const W=H.getAttributes();for(const V in W)if(W[V].location>=0){let se=Q[V];se===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(se=M.instanceColor));const ce={};ce.attribute=se,se&&se.data&&(ce.data=se.data),Y[V]=ce,z++}r.attributes=Y,r.attributesNum=z,r.index=G}function v(){const M=r.newAttributes;for(let R=0,H=M.length;R<H;R++)M[R]=0}function g(M){p(M,0)}function p(M,R){const H=r.newAttributes,G=r.enabledAttributes,Y=r.attributeDivisors;H[M]=1,G[M]===0&&(s.enableVertexAttribArray(M),G[M]=1),Y[M]!==R&&(s.vertexAttribDivisor(M,R),Y[M]=R)}function x(){const M=r.newAttributes,R=r.enabledAttributes;for(let H=0,G=R.length;H<G;H++)R[H]!==M[H]&&(s.disableVertexAttribArray(H),R[H]=0)}function _(M,R,H,G,Y,Q,z){z===!0?s.vertexAttribIPointer(M,R,H,Y,Q):s.vertexAttribPointer(M,R,H,G,Y,Q)}function y(M,R,H,G){v();const Y=G.attributes,Q=H.getAttributes(),z=R.defaultAttributeValues;for(const W in Q){const V=Q[W];if(V.location>=0){let K=Y[W];if(K===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){const se=K.normalized,ce=K.itemSize,de=e.get(K);if(de===void 0)continue;const fe=de.buffer,k=de.type,j=de.bytesPerElement,$=k===s.INT||k===s.UNSIGNED_INT||K.gpuType===$h;if(K.isInterleavedBufferAttribute){const J=K.data,ae=J.stride,we=K.offset;if(J.isInstancedInterleavedBuffer){for(let Ce=0;Ce<V.locationSize;Ce++)p(V.location+Ce,J.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)g(V.location+Ce);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let Ce=0;Ce<V.locationSize;Ce++)_(V.location+Ce,ce/V.locationSize,k,se,ae*j,(we+ce/V.locationSize*Ce)*j,$)}else{if(K.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)p(V.location+J,K.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let J=0;J<V.locationSize;J++)g(V.location+J);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let J=0;J<V.locationSize;J++)_(V.location+J,ce/V.locationSize,k,se,ce*j,ce/V.locationSize*J*j,$)}}else if(z!==void 0){const se=z[W];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(V.location,se);break;case 3:s.vertexAttrib3fv(V.location,se);break;case 4:s.vertexAttrib4fv(V.location,se);break;default:s.vertexAttrib1fv(V.location,se)}}}}x()}function P(){F();for(const M in n){const R=n[M];for(const H in R){const G=R[H];for(const Y in G)h(G[Y].object),delete G[Y];delete R[H]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const H in R){const G=R[H];for(const Y in G)h(G[Y].object),delete G[Y];delete R[H]}delete n[M.id]}function D(M){for(const R in n){const H=n[R];if(H[M.id]===void 0)continue;const G=H[M.id];for(const Y in G)h(G[Y].object),delete G[Y];delete H[M.id]}}function F(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:F,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:D,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function G_(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function W_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(D){return!(D!==Wn&&n.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const F=D===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==as&&n.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Ai&&!F)}function c(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:P,maxSamples:A}}function X_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new bs,a=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{const x=r?0:n,_=x*4;let y=p.clippingState||null;c.value=y,y=h(m,f,_,d);for(let P=0;P!==_;++P)y[P]=t[P];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=d;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function q_(s){let e=new WeakMap;function t(o,a){return a===vc?o.mapping=Xr:a===ih&&(o.mapping=qr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===vc||a===ih)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ig(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class ia extends fp{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ir=4,df=[.125,.215,.35,.446,.526,.582],Gs=20,dl=new ia,pf=new Se;let pl=null,ml=0,gl=0,vl=!1;const zs=(1+Math.sqrt(5))/2,yr=1/zs,mf=[new U(-zs,yr,0),new U(zs,yr,0),new U(-yr,0,zs),new U(yr,0,zs),new U(0,zs,-yr),new U(0,zs,yr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Lh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pl,ml,gl),this._renderer.xr.enabled=vl,e.scissorTest=!1,Va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xr||e.mapping===qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Fi,format:Wn,colorSpace:Bn,depthBuffer:!1},i=gf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gf(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j_(r)),this._blurMaterial=Y_(r,e,t)}return i}_compileMaterial(e){const t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,dl)}_sceneToCubeUV(e,t,n,i){const a=new gn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(pf),h.toneMapping=Es,h.autoClear=!1;const d=new Xn({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),m=new ct(new io,d);let v=!1;const g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(pf),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const _=this._cubeSize;Va(i,x*_,p>2?_:0,_,_),h.setRenderTarget(i),v&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Xr||e.mapping===qr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vf());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Va(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,dl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mf[(i-r-1)%mf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ct(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gs-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Gs;g>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gs}`);const p=[];let x=0;for(let D=0;D<Gs;++D){const F=D/v,T=Math.exp(-F*F/2);p.push(T),D===0?x+=T:D<g&&(x+=2*T)}for(let D=0;D<p.length;D++)p[D]=p[D]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;const y=this._sizeLods[i],P=3*y*(i>_-Ir?i-_+Ir:0),A=4*(this._cubeSize-y);Va(t,P,A,3*y,2*y),c.setRenderTarget(t),c.render(u,dl)}}function j_(s){const e=[],t=[],n=[];let i=s;const r=s-Ir+1+df.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Ir?c=df[o-s+Ir-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*d),_=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let A=0;A<d;A++){const D=A%3*2/3-1,F=A>2?0:-1,T=[D,F,0,D+2/3,F,0,D+2/3,F+1,0,D,F,0,D+2/3,F+1,0,D,F+1,0];x.set(T,v*m*A),_.set(f,g*m*A);const M=[A,A,A,A,A,A];y.set(M,p*m*A)}const P=new Wt;P.setAttribute("position",new an(x,v)),P.setAttribute("uv",new an(_,g)),P.setAttribute("faceIndex",new an(y,p)),e.push(P),i>Ir&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gf(s,e,t){const n=new Zn(s,e,t);return n.texture.mapping=Ac,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Va(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Y_(s,e,t){const n=new Float32Array(Gs),i=new U(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cu(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function vf(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function _f(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function cu(){return`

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
	`}function K_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===vc||c===ih,h=c===Xr||c===qr;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Lh(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Lh(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Z_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ao("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function J_(s,e,t,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);for(const m in f.morphAttributes){const v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const m in f)e.update(f[m],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],s.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,m=u.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let _=0,y=x.length;_<y;_+=3){const P=x[_+0],A=x[_+1],D=x[_+2];f.push(P,A,A,D,D,P)}}else if(m!==void 0){const x=m.array;v=m.version;for(let _=0,y=x.length/3-1;_<y;_+=3){const P=_+0,A=_+1,D=_+2;f.push(P,A,A,D,D,P)}}else return;const g=new(rp(f)?hp:Ic)(f,1);g.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function $_(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*v[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Q_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ex(s,e,t){const n=new WeakMap,i=new St;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let T=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;d===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const A=new Float32Array(y*P*4*u),D=new ap(A,y,P,u);D.type=Ai,D.needsUpdate=!0;const F=_*4;for(let M=0;M<u;M++){const R=g[M],H=p[M],G=x[M],Y=y*P*4*M;for(let Q=0;Q<R.count;Q++){const z=Q*F;d===!0&&(i.fromBufferAttribute(R,Q),A[Y+z+0]=i.x,A[Y+z+1]=i.y,A[Y+z+2]=i.z,A[Y+z+3]=0),m===!0&&(i.fromBufferAttribute(H,Q),A[Y+z+4]=i.x,A[Y+z+5]=i.y,A[Y+z+6]=i.z,A[Y+z+7]=0),v===!0&&(i.fromBufferAttribute(G,Q),A[Y+z+8]=i.x,A[Y+z+9]=i.y,A[Y+z+10]=i.z,A[Y+z+11]=G.itemSize===4?i.w:1)}}f={count:u,texture:D,size:new ve(y,P)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function tx(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class mp extends mn{constructor(e,t,n,i,r,o,a,c,l,h=Br){if(h!==Br&&h!==Yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Br&&(n=Zs),n===void 0&&h===Yr&&(n=jr),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:On,this.minFilter=c!==void 0?c:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const gp=new mn,xf=new mp(1,1),vp=new ap,_p=new V0,xp=new dp,yf=[],Mf=[],wf=new Float32Array(16),bf=new Float32Array(9),Sf=new Float32Array(4);function so(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=yf[i];if(r===void 0&&(r=new Float32Array(i),yf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function vn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function _n(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Lc(s,e){let t=Mf[e];t===void 0&&(t=new Int32Array(e),Mf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function nx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ix(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2fv(this.addr,e),_n(t,e)}}function sx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;s.uniform3fv(this.addr,e),_n(t,e)}}function rx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4fv(this.addr,e),_n(t,e)}}function ox(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;Sf.set(n),s.uniformMatrix2fv(this.addr,!1,Sf),_n(t,n)}}function ax(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;bf.set(n),s.uniformMatrix3fv(this.addr,!1,bf),_n(t,n)}}function cx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;wf.set(n),s.uniformMatrix4fv(this.addr,!1,wf),_n(t,n)}}function lx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function hx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2iv(this.addr,e),_n(t,e)}}function ux(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;s.uniform3iv(this.addr,e),_n(t,e)}}function fx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4iv(this.addr,e),_n(t,e)}}function dx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function px(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2uiv(this.addr,e),_n(t,e)}}function mx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;s.uniform3uiv(this.addr,e),_n(t,e)}}function gx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4uiv(this.addr,e),_n(t,e)}}function vx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(xf.compareFunction=sp,r=xf):r=gp,t.setTexture2D(e||r,i)}function _x(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||_p,i)}function xx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||xp,i)}function yx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||vp,i)}function Mx(s){switch(s){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return cx;case 5124:case 35670:return lx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return yx}}function wx(s,e){s.uniform1fv(this.addr,e)}function bx(s,e){const t=so(e,this.size,2);s.uniform2fv(this.addr,t)}function Sx(s,e){const t=so(e,this.size,3);s.uniform3fv(this.addr,t)}function Tx(s,e){const t=so(e,this.size,4);s.uniform4fv(this.addr,t)}function Ax(s,e){const t=so(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ex(s,e){const t=so(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Rx(s,e){const t=so(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Cx(s,e){s.uniform1iv(this.addr,e)}function Px(s,e){s.uniform2iv(this.addr,e)}function Ix(s,e){s.uniform3iv(this.addr,e)}function Lx(s,e){s.uniform4iv(this.addr,e)}function Dx(s,e){s.uniform1uiv(this.addr,e)}function Nx(s,e){s.uniform2uiv(this.addr,e)}function Ux(s,e){s.uniform3uiv(this.addr,e)}function Fx(s,e){s.uniform4uiv(this.addr,e)}function kx(s,e,t){const n=this.cache,i=e.length,r=Lc(t,i);vn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||gp,r[o])}function Ox(s,e,t){const n=this.cache,i=e.length,r=Lc(t,i);vn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||_p,r[o])}function Bx(s,e,t){const n=this.cache,i=e.length,r=Lc(t,i);vn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||xp,r[o])}function zx(s,e,t){const n=this.cache,i=e.length,r=Lc(t,i);vn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||vp,r[o])}function Hx(s){switch(s){case 5126:return wx;case 35664:return bx;case 35665:return Sx;case 35666:return Tx;case 35674:return Ax;case 35675:return Ex;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Nx;case 36295:return Ux;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}class Vx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mx(t.type)}}class Gx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hx(t.type)}}class Wx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const _l=/(\w+)(\])?(\[|\.)?/g;function Tf(s,e){s.seq.push(e),s.map[e.id]=e}function Xx(s,e,t){const n=s.name,i=n.length;for(_l.lastIndex=0;;){const r=_l.exec(n),o=_l.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Tf(t,l===void 0?new Vx(a,s,e):new Gx(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Wx(a),Tf(t,u)),t=u}}}class hc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Xx(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Af(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const qx=37297;let jx=0;function Yx(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Ef=new vt;function Kx(s){at._getMatrix(Ef,at.workingColorSpace,s);const e=`mat3( ${Ef.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(s)){case Cc:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Rf(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Yx(s.getShaderSource(e),o)}else return i}function Zx(s,e){const t=Kx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jx(s,e){let t;switch(e){case Hd:t="Linear";break;case Vd:t="Reinhard";break;case Gd:t="Cineon";break;case Jh:t="ACESFilmic";break;case Wd:t="AgX";break;case Xd:t="Neutral";break;case i0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ga=new U;function $x(){at.getLuminanceCoefficients(Ga);const s=Ga.x.toFixed(4),e=Ga.y.toFixed(4),t=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function ey(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ty(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Eo(s){return s!==""}function Cf(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(s){return s.replace(ny,sy)}const iy=new Map;function sy(s,e){let t=yt[e];if(t===void 0){const n=iy.get(e);if(n!==void 0)t=yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dh(t)}const ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(s){return s.replace(ry,oy)}function oy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Lf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ay(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Zh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Fm?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function cy(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xr:case qr:e="ENVMAP_TYPE_CUBE";break;case Ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ly(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case qr:e="ENVMAP_MODE_REFRACTION";break}return e}function hy(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Tc:e="ENVMAP_BLENDING_MULTIPLY";break;case t0:e="ENVMAP_BLENDING_MIX";break;case n0:e="ENVMAP_BLENDING_ADD";break}return e}function uy(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function fy(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=ay(t),l=cy(t),h=ly(t),u=hy(t),f=uy(t),d=Qx(t),m=ey(r),v=i.createProgram();let g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Eo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Eo).join(`
`),p.length>0&&(p+=`
`)):(g=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),p=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Es?"#define TONE_MAPPING":"",t.toneMapping!==Es?yt.tonemapping_pars_fragment:"",t.toneMapping!==Es?Jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,Zx("linearToOutputTexel",t.outputColorSpace),$x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),o=Dh(o),o=Cf(o,t),o=Pf(o,t),a=Dh(a),a=Cf(a,t),a=Pf(a,t),o=If(o),a=If(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=x+g+o,y=x+p+a,P=Af(i,i.VERTEX_SHADER,_),A=Af(i,i.FRAGMENT_SHADER,y);i.attachShader(v,P),i.attachShader(v,A),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function D(R){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(v).trim(),G=i.getShaderInfoLog(P).trim(),Y=i.getShaderInfoLog(A).trim();let Q=!0,z=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,P,A);else{const W=Rf(i,P,"vertex"),V=Rf(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+W+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||Y==="")&&(z=!1);z&&(R.diagnostics={runnable:Q,programLog:H,vertexShader:{log:G,prefix:g},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(P),i.deleteShader(A),F=new hc(i,v),T=ty(i,v)}let F;this.getUniforms=function(){return F===void 0&&D(this),F};let T;this.getAttributes=function(){return T===void 0&&D(this),T};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,qx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}let dy=0;class py{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new my(e),t.set(e,n)),n}}class my{constructor(e){this.id=dy++,this.code=e,this.usedTimes=0}}function gy(s,e,t,n,i,r,o){const a=new cp,c=new py,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,M,R,H,G){const Y=H.fog,Q=G.geometry,z=T.isMeshStandardMaterial?H.environment:null,W=(T.isMeshStandardMaterial?t:e).get(T.envMap||z),V=W&&W.mapping===Ac?W.image.height:null,K=m[T.type];T.precision!==null&&(d=i.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const se=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ce=se!==void 0?se.length:0;let de=0;Q.morphAttributes.position!==void 0&&(de=1),Q.morphAttributes.normal!==void 0&&(de=2),Q.morphAttributes.color!==void 0&&(de=3);let fe,k,j,$;if(K){const _t=Ui[K];fe=_t.vertexShader,k=_t.fragmentShader}else fe=T.vertexShader,k=T.fragmentShader,c.update(T),j=c.getVertexShaderID(T),$=c.getFragmentShaderID(T);const J=s.getRenderTarget(),ae=s.state.buffers.depth.getReversed(),we=G.isInstancedMesh===!0,Ce=G.isBatchedMesh===!0,We=!!T.map,oe=!!T.matcap,ge=!!W,B=!!T.aoMap,He=!!T.lightMap,_e=!!T.bumpMap,Ne=!!T.normalMap,be=!!T.displacementMap,Qe=!!T.emissiveMap,De=!!T.metalnessMap,O=!!T.roughnessMap,E=T.anisotropy>0,ee=T.clearcoat>0,le=T.dispersion>0,me=T.iridescence>0,he=T.sheen>0,Ve=T.transmission>0,Te=E&&!!T.anisotropyMap,Ie=ee&&!!T.clearcoatMap,ft=ee&&!!T.clearcoatNormalMap,ye=ee&&!!T.clearcoatRoughnessMap,Oe=me&&!!T.iridescenceMap,et=me&&!!T.iridescenceThicknessMap,st=he&&!!T.sheenColorMap,Be=he&&!!T.sheenRoughnessMap,Tt=!!T.specularMap,ot=!!T.specularColorMap,Rt=!!T.specularIntensityMap,X=Ve&&!!T.transmissionMap,Ae=Ve&&!!T.thicknessMap,re=!!T.gradientMap,pe=!!T.alphaMap,ke=T.alphaTest>0,Ue=!!T.alphaHash,dt=!!T.extensions;let Zt=Es;T.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Zt=s.toneMapping);const xn={shaderID:K,shaderType:T.type,shaderName:T.name,vertexShader:fe,fragmentShader:k,defines:T.defines,customVertexShaderID:j,customFragmentShaderID:$,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&G._colorsTexture!==null,instancing:we,instancingColor:we&&G.instanceColor!==null,instancingMorph:we&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Bn,alphaToCoverage:!!T.alphaToCoverage,map:We,matcap:oe,envMap:ge,envMapMode:ge&&W.mapping,envMapCubeUVHeight:V,aoMap:B,lightMap:He,bumpMap:_e,normalMap:Ne,displacementMap:f&&be,emissiveMap:Qe,normalMapObjectSpace:Ne&&T.normalMapType===h0,normalMapTangentSpace:Ne&&T.normalMapType===Rc,metalnessMap:De,roughnessMap:O,anisotropy:E,anisotropyMap:Te,clearcoat:ee,clearcoatMap:Ie,clearcoatNormalMap:ft,clearcoatRoughnessMap:ye,dispersion:le,iridescence:me,iridescenceMap:Oe,iridescenceThicknessMap:et,sheen:he,sheenColorMap:st,sheenRoughnessMap:Be,specularMap:Tt,specularColorMap:ot,specularIntensityMap:Rt,transmission:Ve,transmissionMap:X,thicknessMap:Ae,gradientMap:re,opaque:T.transparent===!1&&T.blending===Or&&T.alphaToCoverage===!1,alphaMap:pe,alphaTest:ke,alphaHash:Ue,combine:T.combine,mapUv:We&&v(T.map.channel),aoMapUv:B&&v(T.aoMap.channel),lightMapUv:He&&v(T.lightMap.channel),bumpMapUv:_e&&v(T.bumpMap.channel),normalMapUv:Ne&&v(T.normalMap.channel),displacementMapUv:be&&v(T.displacementMap.channel),emissiveMapUv:Qe&&v(T.emissiveMap.channel),metalnessMapUv:De&&v(T.metalnessMap.channel),roughnessMapUv:O&&v(T.roughnessMap.channel),anisotropyMapUv:Te&&v(T.anisotropyMap.channel),clearcoatMapUv:Ie&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:ft&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:et&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:st&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Be&&v(T.sheenRoughnessMap.channel),specularMapUv:Tt&&v(T.specularMap.channel),specularColorMapUv:ot&&v(T.specularColorMap.channel),specularIntensityMapUv:Rt&&v(T.specularIntensityMap.channel),transmissionMapUv:X&&v(T.transmissionMap.channel),thicknessMapUv:Ae&&v(T.thicknessMap.channel),alphaMapUv:pe&&v(T.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Ne||E),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Q.attributes.uv&&(We||pe),fog:!!Y,useFog:T.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ae,skinning:G.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:de,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Zt,decodeVideoTexture:We&&T.map.isVideoTexture===!0&&at.getTransfer(T.map.colorSpace)===Vt,decodeVideoTextureEmissive:Qe&&T.emissiveMap.isVideoTexture===!0&&at.getTransfer(T.emissiveMap.colorSpace)===Vt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===rn,flipSided:T.side===kn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:dt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&T.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return xn.vertexUv1s=l.has(1),xn.vertexUv2s=l.has(2),xn.vertexUv3s=l.has(3),l.clear(),xn}function p(T){const M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(const R in T.defines)M.push(R),M.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(x(M,T),_(M,T),M.push(s.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function x(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function _(T,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){const M=m[T.type];let R;if(M){const H=Ui[M];R=Js.clone(H.uniforms)}else R=T.uniforms;return R}function P(T,M){let R;for(let H=0,G=h.length;H<G;H++){const Y=h[H];if(Y.cacheKey===M){R=Y,++R.usedTimes;break}}return R===void 0&&(R=new fy(s,M,T,r),h.push(R)),R}function A(T){if(--T.usedTimes===0){const M=h.indexOf(T);h[M]=h[h.length-1],h.pop(),T.destroy()}}function D(T){c.remove(T)}function F(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:A,releaseShaderCache:D,programs:h,dispose:F}}function vy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function _y(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Df(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Nf(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,m,v,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,f,d,m,v,g){const p=o(u,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,m,v,g){const p=o(u,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||_y),n.length>1&&n.sort(f||Df),i.length>1&&i.sort(f||Df)}function h(){for(let u=e,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function xy(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Nf,s.set(n,[o])):i>=r.length?(o=new Nf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function yy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Se};break;case"SpotLight":t={position:new U,direction:new U,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function My(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let wy=0;function by(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Sy(s){const e=new yy,t=My(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const i=new U,r=new Re,o=new Re;function a(l){let h=0,u=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,x=0,_=0,y=0,P=0,A=0,D=0;l.sort(by);for(let T=0,M=l.length;T<M;T++){const R=l[T],H=R.color,G=R.intensity,Y=R.distance,Q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=H.r*G,u+=H.g*G,f+=H.b*G;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],G);D++}else if(R.isDirectionalLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const W=R.shadow,V=t.get(R);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=Q,n.directionalShadowMatrix[d]=R.shadow.matrix,x++}n.directional[d]=z,d++}else if(R.isSpotLight){const z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(H).multiplyScalar(G),z.distance=Y,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[v]=z;const W=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,W.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[v]=W.matrix,R.castShadow){const V=t.get(R);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=Q,y++}v++}else if(R.isRectAreaLight){const z=e.get(R);z.color.copy(H).multiplyScalar(G),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=z,g++}else if(R.isPointLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const W=R.shadow,V=t.get(R);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=Q,n.pointShadowMatrix[m]=R.shadow.matrix,_++}n.point[m]=z,m++}else if(R.isHemisphereLight){const z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(G),z.groundColor.copy(R.groundColor).multiplyScalar(G),n.hemi[p]=z,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const F=n.hash;(F.directionalLength!==d||F.pointLength!==m||F.spotLength!==v||F.rectAreaLength!==g||F.hemiLength!==p||F.numDirectionalShadows!==x||F.numPointShadows!==_||F.numSpotShadows!==y||F.numSpotMaps!==P||F.numLightProbes!==D)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=D,F.directionalLength=d,F.pointLength=m,F.spotLength=v,F.rectAreaLength=g,F.hemiLength=p,F.numDirectionalShadows=x,F.numPointShadows=_,F.numSpotShadows=y,F.numSpotMaps=P,F.numLightProbes=D,n.version=wy++)}function c(l,h){let u=0,f=0,d=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const _=l[p];if(_.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(_.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Uf(s){const e=new Sy(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ty(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Uf(s),e.set(i,[a])):r>=o.length?(a=new Uf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Ay extends hi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=c0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ey extends hi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cy=`uniform sampler2D shadow_pass;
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
}`;function Py(s,e,t){let n=new au;const i=new ve,r=new ve,o=new St,a=new Ay({depthPacking:l0}),c=new Ey,l={},h=t.maxTextureSize,u={[Ei]:kn,[kn]:Ei,[rn]:rn},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Ry,fragmentShader:Cy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Wt;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ct(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zh;let p=this.type;this.render=function(A,D,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const T=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),H=s.state;H.setBlending(ss),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const G=p!==Qi&&this.type===Qi,Y=p===Qi&&this.type!==Qi;for(let Q=0,z=A.length;Q<z;Q++){const W=A[Q],V=W.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const K=V.getFrameExtents();if(i.multiply(K),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,V.mapSize.y=r.y)),V.map===null||G===!0||Y===!0){const ce=this.type!==Qi?{minFilter:On,magFilter:On}:{};V.map!==null&&V.map.dispose(),V.map=new Zn(i.x,i.y,ce),V.map.texture.name=W.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const se=V.getViewportCount();for(let ce=0;ce<se;ce++){const de=V.getViewport(ce);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),H.viewport(o),V.updateMatrices(W,ce),n=V.getFrustum(),y(D,F,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===Qi&&x(V,F),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(T,M,R)};function x(A,D){const F=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Zn(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(D,null,F,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(D,null,F,d,v,null)}function _(A,D,F,T){let M=null;const R=F.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)M=R;else if(M=F.isPointLight===!0?c:a,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const H=M.uuid,G=D.uuid;let Y=l[H];Y===void 0&&(Y={},l[H]=Y);let Q=Y[G];Q===void 0&&(Q=M.clone(),Y[G]=Q,D.addEventListener("dispose",P)),M=Q}if(M.visible=D.visible,M.wireframe=D.wireframe,T===Qi?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:u[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=s.properties.get(M);H.light=F}return M}function y(A,D,F,T,M){if(A.visible===!1)return;if(A.layers.test(D.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Qi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,A.matrixWorld);const G=e.update(A),Y=A.material;if(Array.isArray(Y)){const Q=G.groups;for(let z=0,W=Q.length;z<W;z++){const V=Q[z],K=Y[V.materialIndex];if(K&&K.visible){const se=_(A,K,T,M);A.onBeforeShadow(s,A,D,F,G,se,V),s.renderBufferDirect(F,null,G,se,A,V),A.onAfterShadow(s,A,D,F,G,se,V)}}}else if(Y.visible){const Q=_(A,Y,T,M);A.onBeforeShadow(s,A,D,F,G,Q,null),s.renderBufferDirect(F,null,G,Q,A,null),A.onAfterShadow(s,A,D,F,G,Q,null)}}const H=A.children;for(let G=0,Y=H.length;G<Y;G++)y(H[G],D,F,T,M)}function P(A){A.target.removeEventListener("dispose",P);for(const F in l){const T=l[F],M=A.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}const Iy={[Zl]:Jl,[$l]:th,[Ql]:nh,[Wr]:eh,[Jl]:Zl,[th]:$l,[nh]:Ql,[eh]:Wr};function Ly(s,e){function t(){let X=!1;const Ae=new St;let re=null;const pe=new St(0,0,0,0);return{setMask:function(ke){re!==ke&&!X&&(s.colorMask(ke,ke,ke,ke),re=ke)},setLocked:function(ke){X=ke},setClear:function(ke,Ue,dt,Zt,xn){xn===!0&&(ke*=Zt,Ue*=Zt,dt*=Zt),Ae.set(ke,Ue,dt,Zt),pe.equals(Ae)===!1&&(s.clearColor(ke,Ue,dt,Zt),pe.copy(Ae))},reset:function(){X=!1,re=null,pe.set(-1,0,0,0)}}}function n(){let X=!1,Ae=!1,re=null,pe=null,ke=null;return{setReversed:function(Ue){if(Ae!==Ue){const dt=e.get("EXT_clip_control");Ae?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT);const Zt=ke;ke=null,this.setClear(Zt)}Ae=Ue},getReversed:function(){return Ae},setTest:function(Ue){Ue?J(s.DEPTH_TEST):ae(s.DEPTH_TEST)},setMask:function(Ue){re!==Ue&&!X&&(s.depthMask(Ue),re=Ue)},setFunc:function(Ue){if(Ae&&(Ue=Iy[Ue]),pe!==Ue){switch(Ue){case Zl:s.depthFunc(s.NEVER);break;case Jl:s.depthFunc(s.ALWAYS);break;case $l:s.depthFunc(s.LESS);break;case Wr:s.depthFunc(s.LEQUAL);break;case Ql:s.depthFunc(s.EQUAL);break;case eh:s.depthFunc(s.GEQUAL);break;case th:s.depthFunc(s.GREATER);break;case nh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=Ue}},setLocked:function(Ue){X=Ue},setClear:function(Ue){ke!==Ue&&(Ae&&(Ue=1-Ue),s.clearDepth(Ue),ke=Ue)},reset:function(){X=!1,re=null,pe=null,ke=null,Ae=!1}}}function i(){let X=!1,Ae=null,re=null,pe=null,ke=null,Ue=null,dt=null,Zt=null,xn=null;return{setTest:function(_t){X||(_t?J(s.STENCIL_TEST):ae(s.STENCIL_TEST))},setMask:function(_t){Ae!==_t&&!X&&(s.stencilMask(_t),Ae=_t)},setFunc:function(_t,zn,di){(re!==_t||pe!==zn||ke!==di)&&(s.stencilFunc(_t,zn,di),re=_t,pe=zn,ke=di)},setOp:function(_t,zn,di){(Ue!==_t||dt!==zn||Zt!==di)&&(s.stencilOp(_t,zn,di),Ue=_t,dt=zn,Zt=di)},setLocked:function(_t){X=_t},setClear:function(_t){xn!==_t&&(s.clearStencil(_t),xn=_t)},reset:function(){X=!1,Ae=null,re=null,pe=null,ke=null,Ue=null,dt=null,Zt=null,xn=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,_=null,y=null,P=null,A=null,D=new Se(0,0,0),F=0,T=!1,M=null,R=null,H=null,G=null,Y=null;const Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,W=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=W>=2);let K=null,se={};const ce=s.getParameter(s.SCISSOR_BOX),de=s.getParameter(s.VIEWPORT),fe=new St().fromArray(ce),k=new St().fromArray(de);function j(X,Ae,re,pe){const ke=new Uint8Array(4),Ue=s.createTexture();s.bindTexture(X,Ue),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let dt=0;dt<re;dt++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Ae,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,ke):s.texImage2D(Ae+dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ke);return Ue}const $={};$[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(s.DEPTH_TEST),o.setFunc(Wr),_e(!1),Ne(Bu),J(s.CULL_FACE),B(ss);function J(X){h[X]!==!0&&(s.enable(X),h[X]=!0)}function ae(X){h[X]!==!1&&(s.disable(X),h[X]=!1)}function we(X,Ae){return u[X]!==Ae?(s.bindFramebuffer(X,Ae),u[X]=Ae,X===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Ae),X===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Ce(X,Ae){let re=d,pe=!1;if(X){re=f.get(Ae),re===void 0&&(re=[],f.set(Ae,re));const ke=X.textures;if(re.length!==ke.length||re[0]!==s.COLOR_ATTACHMENT0){for(let Ue=0,dt=ke.length;Ue<dt;Ue++)re[Ue]=s.COLOR_ATTACHMENT0+Ue;re.length=ke.length,pe=!0}}else re[0]!==s.BACK&&(re[0]=s.BACK,pe=!0);pe&&s.drawBuffers(re)}function We(X){return m!==X?(s.useProgram(X),m=X,!0):!1}const oe={[Vs]:s.FUNC_ADD,[Om]:s.FUNC_SUBTRACT,[Bm]:s.FUNC_REVERSE_SUBTRACT};oe[zm]=s.MIN,oe[Hm]=s.MAX;const ge={[Vm]:s.ZERO,[Gm]:s.ONE,[Wm]:s.SRC_COLOR,[Yl]:s.SRC_ALPHA,[Zm]:s.SRC_ALPHA_SATURATE,[Ym]:s.DST_COLOR,[qm]:s.DST_ALPHA,[Xm]:s.ONE_MINUS_SRC_COLOR,[Kl]:s.ONE_MINUS_SRC_ALPHA,[Km]:s.ONE_MINUS_DST_COLOR,[jm]:s.ONE_MINUS_DST_ALPHA,[Jm]:s.CONSTANT_COLOR,[$m]:s.ONE_MINUS_CONSTANT_COLOR,[Qm]:s.CONSTANT_ALPHA,[e0]:s.ONE_MINUS_CONSTANT_ALPHA};function B(X,Ae,re,pe,ke,Ue,dt,Zt,xn,_t){if(X===ss){v===!0&&(ae(s.BLEND),v=!1);return}if(v===!1&&(J(s.BLEND),v=!0),X!==km){if(X!==g||_t!==T){if((p!==Vs||y!==Vs)&&(s.blendEquation(s.FUNC_ADD),p=Vs,y=Vs),_t)switch(X){case Or:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFunc(s.ONE,s.ONE);break;case zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Or:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}x=null,_=null,P=null,A=null,D.set(0,0,0),F=0,g=X,T=_t}return}ke=ke||Ae,Ue=Ue||re,dt=dt||pe,(Ae!==p||ke!==y)&&(s.blendEquationSeparate(oe[Ae],oe[ke]),p=Ae,y=ke),(re!==x||pe!==_||Ue!==P||dt!==A)&&(s.blendFuncSeparate(ge[re],ge[pe],ge[Ue],ge[dt]),x=re,_=pe,P=Ue,A=dt),(Zt.equals(D)===!1||xn!==F)&&(s.blendColor(Zt.r,Zt.g,Zt.b,xn),D.copy(Zt),F=xn),g=X,T=!1}function He(X,Ae){X.side===rn?ae(s.CULL_FACE):J(s.CULL_FACE);let re=X.side===kn;Ae&&(re=!re),_e(re),X.blending===Or&&X.transparent===!1?B(ss):B(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const pe=X.stencilWrite;a.setTest(pe),pe&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Qe(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function _e(X){M!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),M=X)}function Ne(X){X!==Nm?(J(s.CULL_FACE),X!==R&&(X===Bu?s.cullFace(s.BACK):X===Um?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ae(s.CULL_FACE),R=X}function be(X){X!==H&&(z&&s.lineWidth(X),H=X)}function Qe(X,Ae,re){X?(J(s.POLYGON_OFFSET_FILL),(G!==Ae||Y!==re)&&(s.polygonOffset(Ae,re),G=Ae,Y=re)):ae(s.POLYGON_OFFSET_FILL)}function De(X){X?J(s.SCISSOR_TEST):ae(s.SCISSOR_TEST)}function O(X){X===void 0&&(X=s.TEXTURE0+Q-1),K!==X&&(s.activeTexture(X),K=X)}function E(X,Ae,re){re===void 0&&(K===null?re=s.TEXTURE0+Q-1:re=K);let pe=se[re];pe===void 0&&(pe={type:void 0,texture:void 0},se[re]=pe),(pe.type!==X||pe.texture!==Ae)&&(K!==re&&(s.activeTexture(re),K=re),s.bindTexture(X,Ae||$[X]),pe.type=X,pe.texture=Ae)}function ee(){const X=se[K];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function le(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ve(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ie(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ft(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ye(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function st(X){fe.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),fe.copy(X))}function Be(X){k.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),k.copy(X))}function Tt(X,Ae){let re=l.get(Ae);re===void 0&&(re=new WeakMap,l.set(Ae,re));let pe=re.get(X);pe===void 0&&(pe=s.getUniformBlockIndex(Ae,X.name),re.set(X,pe))}function ot(X,Ae){const pe=l.get(Ae).get(X);c.get(Ae)!==pe&&(s.uniformBlockBinding(Ae,pe,X.__bindingPointIndex),c.set(Ae,pe))}function Rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},K=null,se={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,_=null,y=null,P=null,A=null,D=new Se(0,0,0),F=0,T=!1,M=null,R=null,H=null,G=null,Y=null,fe.set(0,0,s.canvas.width,s.canvas.height),k.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ae,bindFramebuffer:we,drawBuffers:Ce,useProgram:We,setBlending:B,setMaterial:He,setFlipSided:_e,setCullFace:Ne,setLineWidth:be,setPolygonOffset:Qe,setScissorTest:De,activeTexture:O,bindTexture:E,unbindTexture:ee,compressedTexImage2D:le,compressedTexImage3D:me,texImage2D:Oe,texImage3D:et,updateUBOMapping:Tt,uniformBlockBinding:ot,texStorage2D:ft,texStorage3D:ye,texSubImage2D:he,texSubImage3D:Ve,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ie,scissor:st,viewport:Be,reset:Rt}}function Ff(s,e,t,n){const i=Dy(n);switch(t){case Jd:return s*e;case Qd:return s*e;case ep:return s*e*2;case tu:return s*e/i.components*i.byteLength;case nu:return s*e/i.components*i.byteLength;case tp:return s*e*2/i.components*i.byteLength;case iu:return s*e*2/i.components*i.byteLength;case $d:return s*e*3/i.components*i.byteLength;case Wn:return s*e*4/i.components*i.byteLength;case su:return s*e*4/i.components*i.byteLength;case rc:case oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ac:case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rh:case ah:return Math.max(s,16)*Math.max(e,8)/4;case sh:case oh:return Math.max(s,8)*Math.max(e,8)/2;case ch:case lh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case hh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case dh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case vh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case yh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case wh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case bh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case lc:case Th:case Ah:return Math.ceil(s/4)*Math.ceil(e/4)*16;case np:case Eh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Rh:case Ch:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dy(s){switch(s){case as:case Yd:return{byteLength:1,components:1};case zo:case Kd:case Fi:return{byteLength:2,components:1};case Qh:case eu:return{byteLength:2,components:4};case Zs:case $h:case Ai:return{byteLength:4,components:1};case Zd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Ny(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(O,E){return d?new OffscreenCanvas(O,E):Wo("canvas")}function v(O,E,ee){let le=1;const me=De(O);if((me.width>ee||me.height>ee)&&(le=ee/Math.max(me.width,me.height)),le<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const he=Math.floor(le*me.width),Ve=Math.floor(le*me.height);u===void 0&&(u=m(he,Ve));const Te=E?m(he,Ve):u;return Te.width=he,Te.height=Ve,Te.getContext("2d").drawImage(O,0,0,he,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+he+"x"+Ve+")."),Te}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),O;return O}function g(O){return O.generateMipmaps}function p(O){s.generateMipmap(O)}function x(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(O,E,ee,le,me=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let he=E;if(E===s.RED&&(ee===s.FLOAT&&(he=s.R32F),ee===s.HALF_FLOAT&&(he=s.R16F),ee===s.UNSIGNED_BYTE&&(he=s.R8)),E===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(he=s.R8UI),ee===s.UNSIGNED_SHORT&&(he=s.R16UI),ee===s.UNSIGNED_INT&&(he=s.R32UI),ee===s.BYTE&&(he=s.R8I),ee===s.SHORT&&(he=s.R16I),ee===s.INT&&(he=s.R32I)),E===s.RG&&(ee===s.FLOAT&&(he=s.RG32F),ee===s.HALF_FLOAT&&(he=s.RG16F),ee===s.UNSIGNED_BYTE&&(he=s.RG8)),E===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(he=s.RG8UI),ee===s.UNSIGNED_SHORT&&(he=s.RG16UI),ee===s.UNSIGNED_INT&&(he=s.RG32UI),ee===s.BYTE&&(he=s.RG8I),ee===s.SHORT&&(he=s.RG16I),ee===s.INT&&(he=s.RG32I)),E===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(he=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(he=s.RGB16UI),ee===s.UNSIGNED_INT&&(he=s.RGB32UI),ee===s.BYTE&&(he=s.RGB8I),ee===s.SHORT&&(he=s.RGB16I),ee===s.INT&&(he=s.RGB32I)),E===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(he=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(he=s.RGBA16UI),ee===s.UNSIGNED_INT&&(he=s.RGBA32UI),ee===s.BYTE&&(he=s.RGBA8I),ee===s.SHORT&&(he=s.RGBA16I),ee===s.INT&&(he=s.RGBA32I)),E===s.RGB&&ee===s.UNSIGNED_INT_5_9_9_9_REV&&(he=s.RGB9_E5),E===s.RGBA){const Ve=me?Cc:at.getTransfer(le);ee===s.FLOAT&&(he=s.RGBA32F),ee===s.HALF_FLOAT&&(he=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(he=Ve===Vt?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT_4_4_4_4&&(he=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(he=s.RGB5_A1)}return(he===s.R16F||he===s.R32F||he===s.RG16F||he===s.RG32F||he===s.RGBA16F||he===s.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function y(O,E){let ee;return O?E===null||E===Zs||E===jr?ee=s.DEPTH24_STENCIL8:E===Ai?ee=s.DEPTH32F_STENCIL8:E===zo&&(ee=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zs||E===jr?ee=s.DEPTH_COMPONENT24:E===Ai?ee=s.DEPTH_COMPONENT32F:E===zo&&(ee=s.DEPTH_COMPONENT16),ee}function P(O,E){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==On&&O.minFilter!==Sn?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function A(O){const E=O.target;E.removeEventListener("dispose",A),F(E),E.isVideoTexture&&h.delete(E)}function D(O){const E=O.target;E.removeEventListener("dispose",D),M(E)}function F(O){const E=n.get(O);if(E.__webglInit===void 0)return;const ee=O.source,le=f.get(ee);if(le){const me=le[E.__cacheKey];me.usedTimes--,me.usedTimes===0&&T(O),Object.keys(le).length===0&&f.delete(ee)}n.remove(O)}function T(O){const E=n.get(O);s.deleteTexture(E.__webglTexture);const ee=O.source,le=f.get(ee);delete le[E.__cacheKey],o.memory.textures--}function M(O){const E=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(E.__webglFramebuffer[le]))for(let me=0;me<E.__webglFramebuffer[le].length;me++)s.deleteFramebuffer(E.__webglFramebuffer[le][me]);else s.deleteFramebuffer(E.__webglFramebuffer[le]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[le])}else{if(Array.isArray(E.__webglFramebuffer))for(let le=0;le<E.__webglFramebuffer.length;le++)s.deleteFramebuffer(E.__webglFramebuffer[le]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let le=0;le<E.__webglColorRenderbuffer.length;le++)E.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[le]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ee=O.textures;for(let le=0,me=ee.length;le<me;le++){const he=n.get(ee[le]);he.__webglTexture&&(s.deleteTexture(he.__webglTexture),o.memory.textures--),n.remove(ee[le])}n.remove(O)}let R=0;function H(){R=0}function G(){const O=R;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),R+=1,O}function Y(O){const E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function Q(O,E){const ee=n.get(O);if(O.isVideoTexture&&be(O),O.isRenderTargetTexture===!1&&O.version>0&&ee.__version!==O.version){const le=O.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(ee,O,E);return}}t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+E)}function z(O,E){const ee=n.get(O);if(O.version>0&&ee.__version!==O.version){k(ee,O,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+E)}function W(O,E){const ee=n.get(O);if(O.version>0&&ee.__version!==O.version){k(ee,O,E);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+E)}function V(O,E){const ee=n.get(O);if(O.version>0&&ee.__version!==O.version){j(ee,O,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+E)}const K={[Fn]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[_c]:s.MIRRORED_REPEAT},se={[On]:s.NEAREST,[jd]:s.NEAREST_MIPMAP_NEAREST,[To]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[sc]:s.LINEAR_MIPMAP_NEAREST,[Kn]:s.LINEAR_MIPMAP_LINEAR},ce={[u0]:s.NEVER,[v0]:s.ALWAYS,[f0]:s.LESS,[sp]:s.LEQUAL,[d0]:s.EQUAL,[g0]:s.GEQUAL,[p0]:s.GREATER,[m0]:s.NOTEQUAL};function de(O,E){if(E.type===Ai&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Sn||E.magFilter===sc||E.magFilter===To||E.magFilter===Kn||E.minFilter===Sn||E.minFilter===sc||E.minFilter===To||E.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,K[E.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,K[E.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,K[E.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,se[E.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,se[E.minFilter]),E.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,ce[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===On||E.minFilter!==To&&E.minFilter!==Kn||E.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(O,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function fe(O,E){let ee=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",A));const le=E.source;let me=f.get(le);me===void 0&&(me={},f.set(le,me));const he=Y(E);if(he!==O.__cacheKey){me[he]===void 0&&(me[he]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),me[he].usedTimes++;const Ve=me[O.__cacheKey];Ve!==void 0&&(me[O.__cacheKey].usedTimes--,Ve.usedTimes===0&&T(E)),O.__cacheKey=he,O.__webglTexture=me[he].texture}return ee}function k(O,E,ee){let le=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(le=s.TEXTURE_3D);const me=fe(O,E),he=E.source;t.bindTexture(le,O.__webglTexture,s.TEXTURE0+ee);const Ve=n.get(he);if(he.version!==Ve.__version||me===!0){t.activeTexture(s.TEXTURE0+ee);const Te=at.getPrimaries(at.workingColorSpace),Ie=E.colorSpace===Ss?null:at.getPrimaries(E.colorSpace),ft=E.colorSpace===Ss||Te===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let ye=v(E.image,!1,i.maxTextureSize);ye=Qe(E,ye);const Oe=r.convert(E.format,E.colorSpace),et=r.convert(E.type);let st=_(E.internalFormat,Oe,et,E.colorSpace,E.isVideoTexture);de(le,E);let Be;const Tt=E.mipmaps,ot=E.isVideoTexture!==!0,Rt=Ve.__version===void 0||me===!0,X=he.dataReady,Ae=P(E,ye);if(E.isDepthTexture)st=y(E.format===Yr,E.type),Rt&&(ot?t.texStorage2D(s.TEXTURE_2D,1,st,ye.width,ye.height):t.texImage2D(s.TEXTURE_2D,0,st,ye.width,ye.height,0,Oe,et,null));else if(E.isDataTexture)if(Tt.length>0){ot&&Rt&&t.texStorage2D(s.TEXTURE_2D,Ae,st,Tt[0].width,Tt[0].height);for(let re=0,pe=Tt.length;re<pe;re++)Be=Tt[re],ot?X&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,Be.width,Be.height,Oe,et,Be.data):t.texImage2D(s.TEXTURE_2D,re,st,Be.width,Be.height,0,Oe,et,Be.data);E.generateMipmaps=!1}else ot?(Rt&&t.texStorage2D(s.TEXTURE_2D,Ae,st,ye.width,ye.height),X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye.width,ye.height,Oe,et,ye.data)):t.texImage2D(s.TEXTURE_2D,0,st,ye.width,ye.height,0,Oe,et,ye.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&Rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,st,Tt[0].width,Tt[0].height,ye.depth);for(let re=0,pe=Tt.length;re<pe;re++)if(Be=Tt[re],E.format!==Wn)if(Oe!==null)if(ot){if(X)if(E.layerUpdates.size>0){const ke=Ff(Be.width,Be.height,E.format,E.type);for(const Ue of E.layerUpdates){const dt=Be.data.subarray(Ue*ke/Be.data.BYTES_PER_ELEMENT,(Ue+1)*ke/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,Ue,Be.width,Be.height,1,Oe,dt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,Be.width,Be.height,ye.depth,Oe,Be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,st,Be.width,Be.height,ye.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?X&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,Be.width,Be.height,ye.depth,Oe,et,Be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,st,Be.width,Be.height,ye.depth,0,Oe,et,Be.data)}else{ot&&Rt&&t.texStorage2D(s.TEXTURE_2D,Ae,st,Tt[0].width,Tt[0].height);for(let re=0,pe=Tt.length;re<pe;re++)Be=Tt[re],E.format!==Wn?Oe!==null?ot?X&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,Be.width,Be.height,Oe,Be.data):t.compressedTexImage2D(s.TEXTURE_2D,re,st,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?X&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,Be.width,Be.height,Oe,et,Be.data):t.texImage2D(s.TEXTURE_2D,re,st,Be.width,Be.height,0,Oe,et,Be.data)}else if(E.isDataArrayTexture)if(ot){if(Rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,st,ye.width,ye.height,ye.depth),X)if(E.layerUpdates.size>0){const re=Ff(ye.width,ye.height,E.format,E.type);for(const pe of E.layerUpdates){const ke=ye.data.subarray(pe*re/ye.data.BYTES_PER_ELEMENT,(pe+1)*re/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,ye.width,ye.height,1,Oe,et,ke)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Oe,et,ye.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,st,ye.width,ye.height,ye.depth,0,Oe,et,ye.data);else if(E.isData3DTexture)ot?(Rt&&t.texStorage3D(s.TEXTURE_3D,Ae,st,ye.width,ye.height,ye.depth),X&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Oe,et,ye.data)):t.texImage3D(s.TEXTURE_3D,0,st,ye.width,ye.height,ye.depth,0,Oe,et,ye.data);else if(E.isFramebufferTexture){if(Rt)if(ot)t.texStorage2D(s.TEXTURE_2D,Ae,st,ye.width,ye.height);else{let re=ye.width,pe=ye.height;for(let ke=0;ke<Ae;ke++)t.texImage2D(s.TEXTURE_2D,ke,st,re,pe,0,Oe,et,null),re>>=1,pe>>=1}}else if(Tt.length>0){if(ot&&Rt){const re=De(Tt[0]);t.texStorage2D(s.TEXTURE_2D,Ae,st,re.width,re.height)}for(let re=0,pe=Tt.length;re<pe;re++)Be=Tt[re],ot?X&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,Oe,et,Be):t.texImage2D(s.TEXTURE_2D,re,st,Oe,et,Be);E.generateMipmaps=!1}else if(ot){if(Rt){const re=De(ye);t.texStorage2D(s.TEXTURE_2D,Ae,st,re.width,re.height)}X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Oe,et,ye)}else t.texImage2D(s.TEXTURE_2D,0,st,Oe,et,ye);g(E)&&p(le),Ve.__version=he.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function j(O,E,ee){if(E.image.length!==6)return;const le=fe(O,E),me=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+ee);const he=n.get(me);if(me.version!==he.__version||le===!0){t.activeTexture(s.TEXTURE0+ee);const Ve=at.getPrimaries(at.workingColorSpace),Te=E.colorSpace===Ss?null:at.getPrimaries(E.colorSpace),Ie=E.colorSpace===Ss||Ve===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const ft=E.isCompressedTexture||E.image[0].isCompressedTexture,ye=E.image[0]&&E.image[0].isDataTexture,Oe=[];for(let pe=0;pe<6;pe++)!ft&&!ye?Oe[pe]=v(E.image[pe],!0,i.maxCubemapSize):Oe[pe]=ye?E.image[pe].image:E.image[pe],Oe[pe]=Qe(E,Oe[pe]);const et=Oe[0],st=r.convert(E.format,E.colorSpace),Be=r.convert(E.type),Tt=_(E.internalFormat,st,Be,E.colorSpace),ot=E.isVideoTexture!==!0,Rt=he.__version===void 0||le===!0,X=me.dataReady;let Ae=P(E,et);de(s.TEXTURE_CUBE_MAP,E);let re;if(ft){ot&&Rt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Tt,et.width,et.height);for(let pe=0;pe<6;pe++){re=Oe[pe].mipmaps;for(let ke=0;ke<re.length;ke++){const Ue=re[ke];E.format!==Wn?st!==null?ot?X&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,0,0,Ue.width,Ue.height,st,Ue.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,Tt,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,0,0,Ue.width,Ue.height,st,Be,Ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,Tt,Ue.width,Ue.height,0,st,Be,Ue.data)}}}else{if(re=E.mipmaps,ot&&Rt){re.length>0&&Ae++;const pe=De(Oe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Tt,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ye){ot?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Oe[pe].width,Oe[pe].height,st,Be,Oe[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Tt,Oe[pe].width,Oe[pe].height,0,st,Be,Oe[pe].data);for(let ke=0;ke<re.length;ke++){const dt=re[ke].image[pe].image;ot?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,0,0,dt.width,dt.height,st,Be,dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,Tt,dt.width,dt.height,0,st,Be,dt.data)}}else{ot?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,st,Be,Oe[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Tt,st,Be,Oe[pe]);for(let ke=0;ke<re.length;ke++){const Ue=re[ke];ot?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,0,0,st,Be,Ue.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,Tt,st,Be,Ue.image[pe])}}}g(E)&&p(s.TEXTURE_CUBE_MAP),he.__version=me.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function $(O,E,ee,le,me,he){const Ve=r.convert(ee.format,ee.colorSpace),Te=r.convert(ee.type),Ie=_(ee.internalFormat,Ve,Te,ee.colorSpace),ft=n.get(E),ye=n.get(ee);if(ye.__renderTarget=E,!ft.__hasExternalTextures){const Oe=Math.max(1,E.width>>he),et=Math.max(1,E.height>>he);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,he,Ie,Oe,et,E.depth,0,Ve,Te,null):t.texImage2D(me,he,Ie,Oe,et,0,Ve,Te,null)}t.bindFramebuffer(s.FRAMEBUFFER,O),Ne(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,me,ye.__webglTexture,0,_e(E)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,me,ye.__webglTexture,he),t.bindFramebuffer(s.FRAMEBUFFER,null)}function J(O,E,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,O),E.depthBuffer){const le=E.depthTexture,me=le&&le.isDepthTexture?le.type:null,he=y(E.stencilBuffer,me),Ve=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=_e(E);Ne(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,he,E.width,E.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,he,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,he,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ve,s.RENDERBUFFER,O)}else{const le=E.textures;for(let me=0;me<le.length;me++){const he=le[me],Ve=r.convert(he.format,he.colorSpace),Te=r.convert(he.type),Ie=_(he.internalFormat,Ve,Te,he.colorSpace),ft=_e(E);ee&&Ne(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,Ie,E.width,E.height):Ne(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,Ie,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ae(O,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=n.get(E.depthTexture);le.__renderTarget=E,(!le.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Q(E.depthTexture,0);const me=le.__webglTexture,he=_e(E);if(E.depthTexture.format===Br)Ne(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0);else if(E.depthTexture.format===Yr)Ne(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function we(O){const E=n.get(O),ee=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){const le=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),le){const me=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,le.removeEventListener("dispose",me)};le.addEventListener("dispose",me),E.__depthDisposeCallback=me}E.__boundDepthTexture=le}if(O.depthTexture&&!E.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");ae(E.__webglFramebuffer,O)}else if(ee){E.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[le]),E.__webglDepthbuffer[le]===void 0)E.__webglDepthbuffer[le]=s.createRenderbuffer(),J(E.__webglDepthbuffer[le],O,!1);else{const me=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,he)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),J(E.__webglDepthbuffer,O,!1);else{const le=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(O,E,ee){const le=n.get(O);E!==void 0&&$(le.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&we(O)}function We(O){const E=O.texture,ee=n.get(O),le=n.get(E);O.addEventListener("dispose",D);const me=O.textures,he=O.isWebGLCubeRenderTarget===!0,Ve=me.length>1;if(Ve||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=E.version,o.memory.textures++),he){ee.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer[Te]=[];for(let Ie=0;Ie<E.mipmaps.length;Ie++)ee.__webglFramebuffer[Te][Ie]=s.createFramebuffer()}else ee.__webglFramebuffer[Te]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Te=0;Te<E.mipmaps.length;Te++)ee.__webglFramebuffer[Te]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Ve)for(let Te=0,Ie=me.length;Te<Ie;Te++){const ft=n.get(me[Te]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),o.memory.textures++)}if(O.samples>0&&Ne(O)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Te=0;Te<me.length;Te++){const Ie=me[Te];ee.__webglColorRenderbuffer[Te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[Te]);const ft=r.convert(Ie.format,Ie.colorSpace),ye=r.convert(Ie.type),Oe=_(Ie.internalFormat,ft,ye,Ie.colorSpace,O.isXRRenderTarget===!0),et=_e(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,Oe,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,ee.__webglColorRenderbuffer[Te])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),J(ee.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),de(s.TEXTURE_CUBE_MAP,E);for(let Te=0;Te<6;Te++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)$(ee.__webglFramebuffer[Te][Ie],O,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ie);else $(ee.__webglFramebuffer[Te],O,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);g(E)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let Te=0,Ie=me.length;Te<Ie;Te++){const ft=me[Te],ye=n.get(ft);t.bindTexture(s.TEXTURE_2D,ye.__webglTexture),de(s.TEXTURE_2D,ft),$(ee.__webglFramebuffer,O,ft,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,0),g(ft)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let Te=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Te=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,le.__webglTexture),de(Te,E),E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)$(ee.__webglFramebuffer[Ie],O,E,s.COLOR_ATTACHMENT0,Te,Ie);else $(ee.__webglFramebuffer,O,E,s.COLOR_ATTACHMENT0,Te,0);g(E)&&p(Te),t.unbindTexture()}O.depthBuffer&&we(O)}function oe(O){const E=O.textures;for(let ee=0,le=E.length;ee<le;ee++){const me=E[ee];if(g(me)){const he=x(O),Ve=n.get(me).__webglTexture;t.bindTexture(he,Ve),p(he),t.unbindTexture()}}}const ge=[],B=[];function He(O){if(O.samples>0){if(Ne(O)===!1){const E=O.textures,ee=O.width,le=O.height;let me=s.COLOR_BUFFER_BIT;const he=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ve=n.get(O),Te=E.length>1;if(Te)for(let Ie=0;Ie<E.length;Ie++)t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Ie=0;Ie<E.length;Ie++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),Te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ie]);const ft=n.get(E[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ft,0)}s.blitFramebuffer(0,0,ee,le,0,0,ee,le,me,s.NEAREST),c===!0&&(ge.length=0,B.length=0,ge.push(s.COLOR_ATTACHMENT0+Ie),O.depthBuffer&&O.resolveDepthBuffer===!1&&(ge.push(he),B.push(he),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Te)for(let Ie=0;Ie<E.length;Ie++){t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ie]);const ft=n.get(E[Ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,ft,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){const E=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function _e(O){return Math.min(i.maxSamples,O.samples)}function Ne(O){const E=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function be(O){const E=o.render.frame;h.get(O)!==E&&(h.set(O,E),O.update())}function Qe(O,E){const ee=O.colorSpace,le=O.format,me=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ee!==Bn&&ee!==Ss&&(at.getTransfer(ee)===Vt?(le!==Wn||me!==as)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),E}function De(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=H,this.setTexture2D=Q,this.setTexture2DArray=z,this.setTexture3D=W,this.setTextureCube=V,this.rebindTextures=Ce,this.setupRenderTarget=We,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Ne}function Uy(s,e){function t(n,i=Ss){let r;const o=at.getTransfer(i);if(n===as)return s.UNSIGNED_BYTE;if(n===Qh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===eu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Yd)return s.BYTE;if(n===Kd)return s.SHORT;if(n===zo)return s.UNSIGNED_SHORT;if(n===$h)return s.INT;if(n===Zs)return s.UNSIGNED_INT;if(n===Ai)return s.FLOAT;if(n===Fi)return s.HALF_FLOAT;if(n===Jd)return s.ALPHA;if(n===$d)return s.RGB;if(n===Wn)return s.RGBA;if(n===Qd)return s.LUMINANCE;if(n===ep)return s.LUMINANCE_ALPHA;if(n===Br)return s.DEPTH_COMPONENT;if(n===Yr)return s.DEPTH_STENCIL;if(n===tu)return s.RED;if(n===nu)return s.RED_INTEGER;if(n===tp)return s.RG;if(n===iu)return s.RG_INTEGER;if(n===su)return s.RGBA_INTEGER;if(n===rc||n===oc||n===ac||n===cc)if(o===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ac)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sh||n===rh||n===oh||n===ah)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ch||n===lh||n===hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ch||n===lh)return o===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===vh||n===_h||n===xh||n===yh||n===Mh||n===wh||n===bh||n===Sh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ph)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_h)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===Th||n===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return o===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===np||n===Eh||n===Rh||n===Ch)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Fy extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class xt extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ky={type:"move"};class xl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ky)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Oy=`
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

}`;class zy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new mn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new pn({vertexShader:Oy,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hy extends ir{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null;const v=new zy,g=t.getContextAttributes();let p=null,x=null;const _=[],y=[],P=new ve;let A=null;const D=new gn;D.viewport=new St;const F=new gn;F.viewport=new St;const T=[D,F],M=new Fy;let R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=_[k];return j===void 0&&(j=new xl,_[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=_[k];return j===void 0&&(j=new xl,_[k]=j),j.getGripSpace()},this.getHand=function(k){let j=_[k];return j===void 0&&(j=new xl,_[k]=j),j.getHandSpace()};function G(k){const j=y.indexOf(k.inputSource);if(j===-1)return;const $=_[j];$!==void 0&&($.update(k.inputSource,k.frame,l||o),$.dispatchEvent({type:k.type,data:k.inputSource}))}function Y(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",Q);for(let k=0;k<_.length;k++){const j=y[k];j!==null&&(y[k]=null,_[k].disconnect(j))}R=null,H=null,v.reset(),e.setRenderTarget(p),d=null,f=null,u=null,i=null,x=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),i.renderState.layers===void 0){const j={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,j),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Zn(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:as,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let j=null,$=null,J=null;g.depth&&(J=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=g.stencil?Yr:Br,$=g.stencil?jr:Zs);const ae={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(ae),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Zn(f.textureWidth,f.textureHeight,{format:Wn,type:as,depthTexture:new mp(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(k){for(let j=0;j<k.removed.length;j++){const $=k.removed[j],J=y.indexOf($);J>=0&&(y[J]=null,_[J].disconnect($))}for(let j=0;j<k.added.length;j++){const $=k.added[j];let J=y.indexOf($);if(J===-1){for(let we=0;we<_.length;we++)if(we>=y.length){y.push($),J=we;break}else if(y[we]===null){y[we]=$,J=we;break}if(J===-1)break}const ae=_[J];ae&&ae.connect($)}}const z=new U,W=new U;function V(k,j,$){z.setFromMatrixPosition(j.matrixWorld),W.setFromMatrixPosition($.matrixWorld);const J=z.distanceTo(W),ae=j.projectionMatrix.elements,we=$.projectionMatrix.elements,Ce=ae[14]/(ae[10]-1),We=ae[14]/(ae[10]+1),oe=(ae[9]+1)/ae[5],ge=(ae[9]-1)/ae[5],B=(ae[8]-1)/ae[0],He=(we[8]+1)/we[0],_e=Ce*B,Ne=Ce*He,be=J/(-B+He),Qe=be*-B;if(j.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Qe),k.translateZ(be),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),ae[10]===-1)k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const De=Ce+be,O=We+be,E=_e-Qe,ee=Ne+(J-Qe),le=oe*We/O*De,me=ge*We/O*De;k.projectionMatrix.makePerspective(E,ee,le,me,De,O),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function K(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let j=k.near,$=k.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&($=v.depthFar)),M.near=F.near=D.near=j,M.far=F.far=D.far=$,(R!==M.near||H!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,H=M.far),D.layers.mask=k.layers.mask|2,F.layers.mask=k.layers.mask|4,M.layers.mask=D.layers.mask|F.layers.mask;const J=k.parent,ae=M.cameras;K(M,J);for(let we=0;we<ae.length;we++)K(ae[we],J);ae.length===2?V(M,D,F):M.projectionMatrix.copy(D.projectionMatrix),se(k,M,J)};function se(k,j,$){$===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy($.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Kr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ce=null;function de(k,j){if(h=j.getViewerPose(l||o),m=j,h!==null){const $=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let J=!1;$.length!==M.cameras.length&&(M.cameras.length=0,J=!0);for(let we=0;we<$.length;we++){const Ce=$[we];let We=null;if(d!==null)We=d.getViewport(Ce);else{const ge=u.getViewSubImage(f,Ce);We=ge.viewport,we===0&&(e.setRenderTargetTextures(x,ge.colorTexture,f.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(x))}let oe=T[we];oe===void 0&&(oe=new gn,oe.layers.enable(we),oe.viewport=new St,T[we]=oe),oe.matrix.fromArray(Ce.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Ce.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(We.x,We.y,We.width,We.height),we===0&&(M.matrix.copy(oe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),J===!0&&M.cameras.push(oe)}const ae=i.enabledFeatures;if(ae&&ae.includes("depth-sensing")){const we=u.getDepthInformation($[0]);we&&we.isValid&&we.texture&&v.init(e,we,i.renderState)}}for(let $=0;$<_.length;$++){const J=y[$],ae=_[$];J!==null&&ae!==void 0&&ae.update(J,j,l||o)}ce&&ce(k,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}const fe=new pp;fe.setAnimationLoop(de),this.setAnimationLoop=function(k){ce=k},this.dispose=function(){}}}const Os=new dn,Vy=new Re;function Gy(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,up(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===kn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===kn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),_=x.envMap,y=x.envMapRotation;_&&(g.envMap.value=_,Os.copy(y),Os.x*=-1,Os.y*=-1,Os.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),g.envMapRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(Os)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wy(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){const y=_.program;n.uniformBlockBinding(x,y)}function l(x,_){let y=i[x.id];y===void 0&&(m(x),y=h(x),i[x.id]=y,x.addEventListener("dispose",g));const P=_.program;n.updateUBOMapping(x,P);const A=e.render.frame;r[x.id]!==A&&(f(x),r[x.id]=A)}function h(x){const _=u();x.__bindingPointIndex=_;const y=s.createBuffer(),P=x.__size,A=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,P,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const _=i[x.id],y=x.uniforms,P=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let A=0,D=y.length;A<D;A++){const F=Array.isArray(y[A])?y[A]:[y[A]];for(let T=0,M=F.length;T<M;T++){const R=F[T];if(d(R,A,T,P)===!0){const H=R.__offset,G=Array.isArray(R.value)?R.value:[R.value];let Y=0;for(let Q=0;Q<G.length;Q++){const z=G[Q],W=v(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,H+Y,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,Y),Y+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,_,y,P){const A=x.value,D=_+"_"+y;if(P[D]===void 0)return typeof A=="number"||typeof A=="boolean"?P[D]=A:P[D]=A.clone(),!0;{const F=P[D];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return P[D]=A,!0}else if(F.equals(A)===!1)return F.copy(A),!0}return!1}function m(x){const _=x.uniforms;let y=0;const P=16;for(let D=0,F=_.length;D<F;D++){const T=Array.isArray(_[D])?_[D]:[_[D]];for(let M=0,R=T.length;M<R;M++){const H=T[M],G=Array.isArray(H.value)?H.value:[H.value];for(let Y=0,Q=G.length;Y<Q;Y++){const z=G[Y],W=v(z),V=y%P,K=V%W.boundary,se=V+K;y+=K,se!==0&&P-se<W.storage&&(y+=P-se),H.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=W.storage}}}const A=y%P;return A>0&&(y+=P-A),x.__size=y,x.__cache={},this}function v(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){const _=x.target;_.removeEventListener("dispose",g);const y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Xy{constructor(e={}){const{canvas:t=N0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this.toneMapping=Es,this.toneMappingExposure=1;const y=this;let P=!1,A=0,D=0,F=null,T=-1,M=null;const R=new St,H=new St;let G=null;const Y=new Se(0);let Q=0,z=t.width,W=t.height,V=1,K=null,se=null;const ce=new St(0,0,z,W),de=new St(0,0,z,W);let fe=!1;const k=new au;let j=!1,$=!1;const J=new Re,ae=new Re,we=new U,Ce=new St,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function ge(){return F===null?V:1}let B=n;function He(L,Z){return t.getContext(L,Z)}try{const L={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kh}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),B===null){const Z="webgl2";if(B=He(Z,L),B===null)throw He(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let _e,Ne,be,Qe,De,O,E,ee,le,me,he,Ve,Te,Ie,ft,ye,Oe,et,st,Be,Tt,ot,Rt,X;function Ae(){_e=new Z_(B),_e.init(),ot=new Uy(B,_e),Ne=new W_(B,_e,e,ot),be=new Ly(B,_e),Ne.reverseDepthBuffer&&f&&be.buffers.depth.setReversed(!0),Qe=new Q_(B),De=new vy,O=new Ny(B,_e,be,De,Ne,ot,Qe),E=new q_(y),ee=new K_(y),le=new og(B),Rt=new V_(B,le),me=new J_(B,le,Qe,Rt),he=new tx(B,me,le,Qe),st=new ex(B,Ne,O),ye=new X_(De),Ve=new gy(y,E,ee,_e,Ne,Rt,ye),Te=new Gy(y,De),Ie=new xy,ft=new Ty(_e),et=new H_(y,E,ee,be,he,d,c),Oe=new Py(y,he,Ne),X=new Wy(B,Qe,Ne,be),Be=new G_(B,_e,Qe),Tt=new $_(B,_e,Qe),Qe.programs=Ve.programs,y.capabilities=Ne,y.extensions=_e,y.properties=De,y.renderLists=Ie,y.shadowMap=Oe,y.state=be,y.info=Qe}Ae();const re=new Hy(y,B);this.xr=re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const L=_e.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=_e.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(L){L!==void 0&&(V=L,this.setSize(z,W,!1))},this.getSize=function(L){return L.set(z,W)},this.setSize=function(L,Z,te=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=L,W=Z,t.width=Math.floor(L*V),t.height=Math.floor(Z*V),te===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(z*V,W*V).floor()},this.setDrawingBufferSize=function(L,Z,te){z=L,W=Z,V=te,t.width=Math.floor(L*te),t.height=Math.floor(Z*te),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(ce)},this.setViewport=function(L,Z,te,ne){L.isVector4?ce.set(L.x,L.y,L.z,L.w):ce.set(L,Z,te,ne),be.viewport(R.copy(ce).multiplyScalar(V).round())},this.getScissor=function(L){return L.copy(de)},this.setScissor=function(L,Z,te,ne){L.isVector4?de.set(L.x,L.y,L.z,L.w):de.set(L,Z,te,ne),be.scissor(H.copy(de).multiplyScalar(V).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(L){be.setScissorTest(fe=L)},this.setOpaqueSort=function(L){K=L},this.setTransparentSort=function(L){se=L},this.getClearColor=function(L){return L.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor.apply(et,arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha.apply(et,arguments)},this.clear=function(L=!0,Z=!0,te=!0){let ne=0;if(L){let q=!1;if(F!==null){const Me=F.texture.format;q=Me===su||Me===iu||Me===nu}if(q){const Me=F.texture.type,Le=Me===as||Me===Zs||Me===zo||Me===jr||Me===Qh||Me===eu,Xe=et.getClearColor(),qe=et.getClearAlpha(),lt=Xe.r,pt=Xe.g,je=Xe.b;Le?(m[0]=lt,m[1]=pt,m[2]=je,m[3]=qe,B.clearBufferuiv(B.COLOR,0,m)):(v[0]=lt,v[1]=pt,v[2]=je,v[3]=qe,B.clearBufferiv(B.COLOR,0,v))}else ne|=B.COLOR_BUFFER_BIT}Z&&(ne|=B.DEPTH_BUFFER_BIT),te&&(ne|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Ie.dispose(),ft.dispose(),De.dispose(),E.dispose(),ee.dispose(),he.dispose(),Rt.dispose(),X.dispose(),Ve.dispose(),re.dispose(),re.removeEventListener("sessionstart",va),re.removeEventListener("sessionend",_a),Wi.stop()};function pe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const L=Qe.autoReset,Z=Oe.enabled,te=Oe.autoUpdate,ne=Oe.needsUpdate,q=Oe.type;Ae(),Qe.autoReset=L,Oe.enabled=Z,Oe.autoUpdate=te,Oe.needsUpdate=ne,Oe.type=q}function Ue(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function dt(L){const Z=L.target;Z.removeEventListener("dispose",dt),Zt(Z)}function Zt(L){xn(L),De.remove(L)}function xn(L){const Z=De.get(L).programs;Z!==void 0&&(Z.forEach(function(te){Ve.releaseProgram(te)}),L.isShaderMaterial&&Ve.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,te,ne,q,Me){Z===null&&(Z=We);const Le=q.isMesh&&q.matrixWorld.determinant()<0,Xe=Gc(L,Z,te,ne,q);be.setMaterial(ne,Le);let qe=te.index,lt=1;if(ne.wireframe===!0){if(qe=me.getWireframeAttribute(te),qe===void 0)return;lt=2}const pt=te.drawRange,je=te.attributes.position;let It=pt.start*lt,zt=(pt.start+pt.count)*lt;Me!==null&&(It=Math.max(It,Me.start*lt),zt=Math.min(zt,(Me.start+Me.count)*lt)),qe!==null?(It=Math.max(It,0),zt=Math.min(zt,qe.count)):je!=null&&(It=Math.max(It,0),zt=Math.min(zt,je.count));const Xt=zt-It;if(Xt<0||Xt===1/0)return;Rt.setup(q,ne,Xe,te,qe);let cn,Nt=Be;if(qe!==null&&(cn=le.get(qe),Nt=Tt,Nt.setIndex(cn)),q.isMesh)ne.wireframe===!0?(be.setLineWidth(ne.wireframeLinewidth*ge()),Nt.setMode(B.LINES)):Nt.setMode(B.TRIANGLES);else if(q.isLine){let Ke=ne.linewidth;Ke===void 0&&(Ke=1),be.setLineWidth(Ke*ge()),q.isLineSegments?Nt.setMode(B.LINES):q.isLineLoop?Nt.setMode(B.LINE_LOOP):Nt.setMode(B.LINE_STRIP)}else q.isPoints?Nt.setMode(B.POINTS):q.isSprite&&Nt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Nt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))Nt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ke=q._multiDrawStarts,pi=q._multiDrawCounts,Dt=q._multiDrawCount,qn=qe?le.get(qe).bytesPerElement:1,us=De.get(ne).currentProgram.getUniforms();for(let Cn=0;Cn<Dt;Cn++)us.setValue(B,"_gl_DrawID",Cn),Nt.render(Ke[Cn]/qn,pi[Cn])}else if(q.isInstancedMesh)Nt.renderInstances(It,Xt,q.count);else if(te.isInstancedBufferGeometry){const Ke=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,pi=Math.min(te.instanceCount,Ke);Nt.renderInstances(It,Xt,pi)}else Nt.render(It,Xt)};function _t(L,Z,te){L.transparent===!0&&L.side===rn&&L.forceSinglePass===!1?(L.side=kn,L.needsUpdate=!0,rr(L,Z,te),L.side=Ei,L.needsUpdate=!0,rr(L,Z,te),L.side=rn):rr(L,Z,te)}this.compile=function(L,Z,te=null){te===null&&(te=L),p=ft.get(te),p.init(Z),_.push(p),te.traverseVisible(function(q){q.isLight&&q.layers.test(Z.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),L!==te&&L.traverseVisible(function(q){q.isLight&&q.layers.test(Z.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const ne=new Set;return L.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Me=q.material;if(Me)if(Array.isArray(Me))for(let Le=0;Le<Me.length;Le++){const Xe=Me[Le];_t(Xe,te,q),ne.add(Xe)}else _t(Me,te,q),ne.add(Me)}),_.pop(),p=null,ne},this.compileAsync=function(L,Z,te=null){const ne=this.compile(L,Z,te);return new Promise(q=>{function Me(){if(ne.forEach(function(Le){De.get(Le).currentProgram.isReady()&&ne.delete(Le)}),ne.size===0){q(L);return}setTimeout(Me,10)}_e.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let zn=null;function di(L){zn&&zn(L)}function va(){Wi.stop()}function _a(){Wi.start()}const Wi=new pp;Wi.setAnimationLoop(di),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(L){zn=L,re.setAnimationLoop(L),L===null?Wi.stop():Wi.start()},re.addEventListener("sessionstart",va),re.addEventListener("sessionend",_a),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(Z),Z=re.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,Z,F),p=ft.get(L,_.length),p.init(Z),_.push(p),ae.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k.setFromProjectionMatrix(ae),$=this.localClippingEnabled,j=ye.init(this.clippingPlanes,$),g=Ie.get(L,x.length),g.init(),x.push(g),re.enabled===!0&&re.isPresenting===!0){const Me=y.xr.getDepthSensingMesh();Me!==null&&uo(Me,Z,-1/0,y.sortObjects)}uo(L,Z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(K,se),oe=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,oe&&et.addToRenderList(g,L),this.info.render.frame++,j===!0&&ye.beginShadows();const te=p.state.shadowsArray;Oe.render(te,L,Z),j===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=g.opaque,q=g.transmissive;if(p.setupLights(),Z.isArrayCamera){const Me=Z.cameras;if(q.length>0)for(let Le=0,Xe=Me.length;Le<Xe;Le++){const qe=Me[Le];fo(ne,q,L,qe)}oe&&et.render(L);for(let Le=0,Xe=Me.length;Le<Xe;Le++){const qe=Me[Le];xa(g,L,qe,qe.viewport)}}else q.length>0&&fo(ne,q,L,Z),oe&&et.render(L),xa(g,L,Z);F!==null&&(O.updateMultisampleRenderTarget(F),O.updateRenderTargetMipmap(F)),L.isScene===!0&&L.onAfterRender(y,L,Z),Rt.resetDefaultState(),T=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],j===!0&&ye.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function uo(L,Z,te,ne){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)te=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||k.intersectsSprite(L)){ne&&Ce.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ae);const Le=he.update(L),Xe=L.material;Xe.visible&&g.push(L,Le,Xe,te,Ce.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||k.intersectsObject(L))){const Le=he.update(L),Xe=L.material;if(ne&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ce.copy(L.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Ce.copy(Le.boundingSphere.center)),Ce.applyMatrix4(L.matrixWorld).applyMatrix4(ae)),Array.isArray(Xe)){const qe=Le.groups;for(let lt=0,pt=qe.length;lt<pt;lt++){const je=qe[lt],It=Xe[je.materialIndex];It&&It.visible&&g.push(L,Le,It,te,Ce.z,je)}}else Xe.visible&&g.push(L,Le,Xe,te,Ce.z,null)}}const Me=L.children;for(let Le=0,Xe=Me.length;Le<Xe;Le++)uo(Me[Le],Z,te,ne)}function xa(L,Z,te,ne){const q=L.opaque,Me=L.transmissive,Le=L.transparent;p.setupLightsView(te),j===!0&&ye.setGlobalState(y.clippingPlanes,te),ne&&be.viewport(R.copy(ne)),q.length>0&&sr(q,Z,te),Me.length>0&&sr(Me,Z,te),Le.length>0&&sr(Le,Z,te),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function fo(L,Z,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new Zn(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?Fi:as,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const Me=p.state.transmissionRenderTarget[ne.id],Le=ne.viewport||R;Me.setSize(Le.z,Le.w);const Xe=y.getRenderTarget();y.setRenderTarget(Me),y.getClearColor(Y),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),oe&&et.render(te);const qe=y.toneMapping;y.toneMapping=Es;const lt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),j===!0&&ye.setGlobalState(y.clippingPlanes,ne),sr(L,te,ne),O.updateMultisampleRenderTarget(Me),O.updateRenderTargetMipmap(Me),_e.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let je=0,It=Z.length;je<It;je++){const zt=Z[je],Xt=zt.object,cn=zt.geometry,Nt=zt.material,Ke=zt.group;if(Nt.side===rn&&Xt.layers.test(ne.layers)){const pi=Nt.side;Nt.side=kn,Nt.needsUpdate=!0,po(Xt,te,ne,cn,Nt,Ke),Nt.side=pi,Nt.needsUpdate=!0,pt=!0}}pt===!0&&(O.updateMultisampleRenderTarget(Me),O.updateRenderTargetMipmap(Me))}y.setRenderTarget(Xe),y.setClearColor(Y,Q),lt!==void 0&&(ne.viewport=lt),y.toneMapping=qe}function sr(L,Z,te){const ne=Z.isScene===!0?Z.overrideMaterial:null;for(let q=0,Me=L.length;q<Me;q++){const Le=L[q],Xe=Le.object,qe=Le.geometry,lt=ne===null?Le.material:ne,pt=Le.group;Xe.layers.test(te.layers)&&po(Xe,Z,te,qe,lt,pt)}}function po(L,Z,te,ne,q,Me){L.onBeforeRender(y,Z,te,ne,q,Me),L.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),q.onBeforeRender(y,Z,te,ne,L,Me),q.transparent===!0&&q.side===rn&&q.forceSinglePass===!1?(q.side=kn,q.needsUpdate=!0,y.renderBufferDirect(te,Z,ne,q,L,Me),q.side=Ei,q.needsUpdate=!0,y.renderBufferDirect(te,Z,ne,q,L,Me),q.side=rn):y.renderBufferDirect(te,Z,ne,q,L,Me),L.onAfterRender(y,Z,te,ne,q,Me)}function rr(L,Z,te){Z.isScene!==!0&&(Z=We);const ne=De.get(L),q=p.state.lights,Me=p.state.shadowsArray,Le=q.state.version,Xe=Ve.getParameters(L,q.state,Me,Z,te),qe=Ve.getProgramCacheKey(Xe);let lt=ne.programs;ne.environment=L.isMeshStandardMaterial?Z.environment:null,ne.fog=Z.fog,ne.envMap=(L.isMeshStandardMaterial?ee:E).get(L.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,lt===void 0&&(L.addEventListener("dispose",dt),lt=new Map,ne.programs=lt);let pt=lt.get(qe);if(pt!==void 0){if(ne.currentProgram===pt&&ne.lightsStateVersion===Le)return Ma(L,Xe),pt}else Xe.uniforms=Ve.getUniforms(L),L.onBeforeCompile(Xe,y),pt=Ve.acquireProgram(Xe,qe),lt.set(qe,pt),ne.uniforms=Xe.uniforms;const je=ne.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(je.clippingPlanes=ye.uniform),Ma(L,Xe),ne.needsLights=Xc(L),ne.lightsStateVersion=Le,ne.needsLights&&(je.ambientLightColor.value=q.state.ambient,je.lightProbe.value=q.state.probe,je.directionalLights.value=q.state.directional,je.directionalLightShadows.value=q.state.directionalShadow,je.spotLights.value=q.state.spot,je.spotLightShadows.value=q.state.spotShadow,je.rectAreaLights.value=q.state.rectArea,je.ltc_1.value=q.state.rectAreaLTC1,je.ltc_2.value=q.state.rectAreaLTC2,je.pointLights.value=q.state.point,je.pointLightShadows.value=q.state.pointShadow,je.hemisphereLights.value=q.state.hemi,je.directionalShadowMap.value=q.state.directionalShadowMap,je.directionalShadowMatrix.value=q.state.directionalShadowMatrix,je.spotShadowMap.value=q.state.spotShadowMap,je.spotLightMatrix.value=q.state.spotLightMatrix,je.spotLightMap.value=q.state.spotLightMap,je.pointShadowMap.value=q.state.pointShadowMap,je.pointShadowMatrix.value=q.state.pointShadowMatrix),ne.currentProgram=pt,ne.uniformsList=null,pt}function ya(L){if(L.uniformsList===null){const Z=L.currentProgram.getUniforms();L.uniformsList=hc.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function Ma(L,Z){const te=De.get(L);te.outputColorSpace=Z.outputColorSpace,te.batching=Z.batching,te.batchingColor=Z.batchingColor,te.instancing=Z.instancing,te.instancingColor=Z.instancingColor,te.instancingMorph=Z.instancingMorph,te.skinning=Z.skinning,te.morphTargets=Z.morphTargets,te.morphNormals=Z.morphNormals,te.morphColors=Z.morphColors,te.morphTargetsCount=Z.morphTargetsCount,te.numClippingPlanes=Z.numClippingPlanes,te.numIntersection=Z.numClipIntersection,te.vertexAlphas=Z.vertexAlphas,te.vertexTangents=Z.vertexTangents,te.toneMapping=Z.toneMapping}function Gc(L,Z,te,ne,q){Z.isScene!==!0&&(Z=We),O.resetTextureUnits();const Me=Z.fog,Le=ne.isMeshStandardMaterial?Z.environment:null,Xe=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Bn,qe=(ne.isMeshStandardMaterial?ee:E).get(ne.envMap||Le),lt=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pt=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),je=!!te.morphAttributes.position,It=!!te.morphAttributes.normal,zt=!!te.morphAttributes.color;let Xt=Es;ne.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Xt=y.toneMapping);const cn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Nt=cn!==void 0?cn.length:0,Ke=De.get(ne),pi=p.state.lights;if(j===!0&&($===!0||L!==M)){const Pn=L===M&&ne.id===T;ye.setState(ne,L,Pn)}let Dt=!1;ne.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==pi.state.version||Ke.outputColorSpace!==Xe||q.isBatchedMesh&&Ke.batching===!1||!q.isBatchedMesh&&Ke.batching===!0||q.isBatchedMesh&&Ke.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ke.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ke.instancing===!1||!q.isInstancedMesh&&Ke.instancing===!0||q.isSkinnedMesh&&Ke.skinning===!1||!q.isSkinnedMesh&&Ke.skinning===!0||q.isInstancedMesh&&Ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ke.instancingMorph===!1&&q.morphTexture!==null||Ke.envMap!==qe||ne.fog===!0&&Ke.fog!==Me||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ye.numPlanes||Ke.numIntersection!==ye.numIntersection)||Ke.vertexAlphas!==lt||Ke.vertexTangents!==pt||Ke.morphTargets!==je||Ke.morphNormals!==It||Ke.morphColors!==zt||Ke.toneMapping!==Xt||Ke.morphTargetsCount!==Nt)&&(Dt=!0):(Dt=!0,Ke.__version=ne.version);let qn=Ke.currentProgram;Dt===!0&&(qn=rr(ne,Z,q));let us=!1,Cn=!1,fs=!1;const ut=qn.getUniforms(),Hn=Ke.uniforms;if(be.useProgram(qn.program)&&(us=!0,Cn=!0,fs=!0),ne.id!==T&&(T=ne.id,Cn=!0),us||M!==L){be.buffers.depth.getReversed()?(J.copy(L.projectionMatrix),F0(J),k0(J),ut.setValue(B,"projectionMatrix",J)):ut.setValue(B,"projectionMatrix",L.projectionMatrix),ut.setValue(B,"viewMatrix",L.matrixWorldInverse);const mi=ut.map.cameraPosition;mi!==void 0&&mi.setValue(B,we.setFromMatrixPosition(L.matrixWorld)),Ne.logarithmicDepthBuffer&&ut.setValue(B,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&ut.setValue(B,"isOrthographic",L.isOrthographicCamera===!0),M!==L&&(M=L,Cn=!0,fs=!0)}if(q.isSkinnedMesh){ut.setOptional(B,q,"bindMatrix"),ut.setOptional(B,q,"bindMatrixInverse");const Pn=q.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),ut.setValue(B,"boneTexture",Pn.boneTexture,O))}q.isBatchedMesh&&(ut.setOptional(B,q,"batchingTexture"),ut.setValue(B,"batchingTexture",q._matricesTexture,O),ut.setOptional(B,q,"batchingIdTexture"),ut.setValue(B,"batchingIdTexture",q._indirectTexture,O),ut.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&ut.setValue(B,"batchingColorTexture",q._colorsTexture,O));const Is=te.morphAttributes;if((Is.position!==void 0||Is.normal!==void 0||Is.color!==void 0)&&st.update(q,te,qn),(Cn||Ke.receiveShadow!==q.receiveShadow)&&(Ke.receiveShadow=q.receiveShadow,ut.setValue(B,"receiveShadow",q.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Hn.envMap.value=qe,Hn.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Z.environment!==null&&(Hn.envMapIntensity.value=Z.environmentIntensity),Cn&&(ut.setValue(B,"toneMappingExposure",y.toneMappingExposure),Ke.needsLights&&Wc(Hn,fs),Me&&ne.fog===!0&&Te.refreshFogUniforms(Hn,Me),Te.refreshMaterialUniforms(Hn,ne,V,W,p.state.transmissionRenderTarget[L.id]),hc.upload(B,ya(Ke),Hn,O)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(hc.upload(B,ya(Ke),Hn,O),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&ut.setValue(B,"center",q.center),ut.setValue(B,"modelViewMatrix",q.modelViewMatrix),ut.setValue(B,"normalMatrix",q.normalMatrix),ut.setValue(B,"modelMatrix",q.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const Pn=ne.uniformsGroups;for(let mi=0,ni=Pn.length;mi<ni;mi++){const Ls=Pn[mi];X.update(Ls,qn),X.bind(Ls,qn)}}return qn}function Wc(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function Xc(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(L,Z,te){De.get(L.texture).__webglTexture=Z,De.get(L.depthTexture).__webglTexture=te;const ne=De.get(L);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||_e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Z){const te=De.get(L);te.__webglFramebuffer=Z,te.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(L,Z=0,te=0){F=L,A=Z,D=te;let ne=!0,q=null,Me=!1,Le=!1;if(L){const qe=De.get(L);if(qe.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(B.FRAMEBUFFER,null),ne=!1;else if(qe.__webglFramebuffer===void 0)O.setupRenderTarget(L);else if(qe.__hasExternalTextures)O.rebindTextures(L,De.get(L.texture).__webglTexture,De.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const je=L.depthTexture;if(qe.__boundDepthTexture!==je){if(je!==null&&De.has(je)&&(L.width!==je.image.width||L.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(L)}}const lt=L.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(Le=!0);const pt=De.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(pt[Z])?q=pt[Z][te]:q=pt[Z],Me=!0):L.samples>0&&O.useMultisampledRTT(L)===!1?q=De.get(L).__webglMultisampledFramebuffer:Array.isArray(pt)?q=pt[te]:q=pt,R.copy(L.viewport),H.copy(L.scissor),G=L.scissorTest}else R.copy(ce).multiplyScalar(V).floor(),H.copy(de).multiplyScalar(V).floor(),G=fe;if(be.bindFramebuffer(B.FRAMEBUFFER,q)&&ne&&be.drawBuffers(L,q),be.viewport(R),be.scissor(H),be.setScissorTest(G),Me){const qe=De.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Z,qe.__webglTexture,te)}else if(Le){const qe=De.get(L.texture),lt=Z||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.__webglTexture,te||0,lt)}T=-1},this.readRenderTargetPixels=function(L,Z,te,ne,q,Me,Le){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=De.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Le!==void 0&&(Xe=Xe[Le]),Xe){be.bindFramebuffer(B.FRAMEBUFFER,Xe);try{const qe=L.texture,lt=qe.format,pt=qe.type;if(!Ne.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-ne&&te>=0&&te<=L.height-q&&B.readPixels(Z,te,ne,q,ot.convert(lt),ot.convert(pt),Me)}finally{const qe=F!==null?De.get(F).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(L,Z,te,ne,q,Me,Le){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=De.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Le!==void 0&&(Xe=Xe[Le]),Xe){const qe=L.texture,lt=qe.format,pt=qe.type;if(!Ne.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=L.width-ne&&te>=0&&te<=L.height-q){be.bindFramebuffer(B.FRAMEBUFFER,Xe);const je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,je),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),B.readPixels(Z,te,ne,q,ot.convert(lt),ot.convert(pt),0);const It=F!==null?De.get(F).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,It);const zt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await U0(B,zt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.deleteBuffer(je),B.deleteSync(zt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Z=null,te=0){L.isTexture!==!0&&(Ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,L=arguments[1]);const ne=Math.pow(2,-te),q=Math.floor(L.image.width*ne),Me=Math.floor(L.image.height*ne),Le=Z!==null?Z.x:0,Xe=Z!==null?Z.y:0;O.setTexture2D(L,0),B.copyTexSubImage2D(B.TEXTURE_2D,te,0,0,Le,Xe,q,Me),be.unbindTexture()},this.copyTextureToTexture=function(L,Z,te=null,ne=null,q=0){L.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,L=arguments[1],Z=arguments[2],q=arguments[3]||0,te=null);let Me,Le,Xe,qe,lt,pt,je,It,zt;const Xt=L.isCompressedTexture?L.mipmaps[q]:L.image;te!==null?(Me=te.max.x-te.min.x,Le=te.max.y-te.min.y,Xe=te.isBox3?te.max.z-te.min.z:1,qe=te.min.x,lt=te.min.y,pt=te.isBox3?te.min.z:0):(Me=Xt.width,Le=Xt.height,Xe=Xt.depth||1,qe=0,lt=0,pt=0),ne!==null?(je=ne.x,It=ne.y,zt=ne.z):(je=0,It=0,zt=0);const cn=ot.convert(Z.format),Nt=ot.convert(Z.type);let Ke;Z.isData3DTexture?(O.setTexture3D(Z,0),Ke=B.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(O.setTexture2DArray(Z,0),Ke=B.TEXTURE_2D_ARRAY):(O.setTexture2D(Z,0),Ke=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Z.unpackAlignment);const pi=B.getParameter(B.UNPACK_ROW_LENGTH),Dt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),qn=B.getParameter(B.UNPACK_SKIP_PIXELS),us=B.getParameter(B.UNPACK_SKIP_ROWS),Cn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Xt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Xt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,qe),B.pixelStorei(B.UNPACK_SKIP_ROWS,lt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,pt);const fs=L.isDataArrayTexture||L.isData3DTexture,ut=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const Hn=De.get(L),Is=De.get(Z),Pn=De.get(Hn.__renderTarget),mi=De.get(Is.__renderTarget);be.bindFramebuffer(B.READ_FRAMEBUFFER,Pn.__webglFramebuffer),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let ni=0;ni<Xe;ni++)fs&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(L).__webglTexture,q,pt+ni),L.isDepthTexture?(ut&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(Z).__webglTexture,q,zt+ni),B.blitFramebuffer(qe,lt,Me,Le,je,It,Me,Le,B.DEPTH_BUFFER_BIT,B.NEAREST)):ut?B.copyTexSubImage3D(Ke,q,je,It,zt+ni,qe,lt,Me,Le):B.copyTexSubImage2D(Ke,q,je,It,zt+ni,qe,lt,Me,Le);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ut?L.isDataTexture||L.isData3DTexture?B.texSubImage3D(Ke,q,je,It,zt,Me,Le,Xe,cn,Nt,Xt.data):Z.isCompressedArrayTexture?B.compressedTexSubImage3D(Ke,q,je,It,zt,Me,Le,Xe,cn,Xt.data):B.texSubImage3D(Ke,q,je,It,zt,Me,Le,Xe,cn,Nt,Xt):L.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,q,je,It,Me,Le,cn,Nt,Xt.data):L.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,q,je,It,Xt.width,Xt.height,cn,Xt.data):B.texSubImage2D(B.TEXTURE_2D,q,je,It,Me,Le,cn,Nt,Xt);B.pixelStorei(B.UNPACK_ROW_LENGTH,pi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Dt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,qn),B.pixelStorei(B.UNPACK_SKIP_ROWS,us),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Cn),q===0&&Z.generateMipmaps&&B.generateMipmap(Ke),be.unbindTexture()},this.copyTextureToTexture3D=function(L,Z,te=null,ne=null,q=0){return L.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,L=arguments[2],Z=arguments[3],q=arguments[4]||0),Ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Z,te,ne,q)},this.initRenderTarget=function(L){De.get(L).__webglFramebuffer===void 0&&O.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?O.setTextureCube(L,0):L.isData3DTexture?O.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?O.setTexture2DArray(L,0):O.setTexture2D(L,0),be.unbindTexture()},this.resetState=function(){A=0,D=0,F=null,be.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}class lu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new lu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hu extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class qy{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ih,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const In=new U;class uu{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array),r=Gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new uu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const kf=new U,Of=new St,Bf=new St,jy=new U,zf=new Re,Wa=new U,yl=new zi,Hf=new Re,Ml=new Pc;class Dc extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vu,this.bindMatrix=new Re,this.bindMatrixInverse=new Re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingSphere.expandByPoint(Wa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yl.copy(this.boundingSphere),yl.applyMatrix4(i),e.ray.intersectsSphere(yl)!==!1&&(Hf.copy(i).invert(),Ml.copy(e.ray).applyMatrix4(Hf),!(this.boundingBox!==null&&Ml.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ml)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===s0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Of.fromBufferAttribute(i.attributes.skinIndex,e),Bf.fromBufferAttribute(i.attributes.skinWeight,e),kf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Bf.getComponent(r);if(o!==0){const a=Of.getComponent(r);zf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(jy.copy(kf).applyMatrix4(zf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Xo extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class sa extends mn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=On,h=On,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vf=new Re,Yy=new Re;class ro{constructor(e=[],t=[]){this.uuid=li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Re)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Re;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Yy;Vf.multiplyMatrices(a,t[r]),Vf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ro(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new sa(t,e,e,Wn,Ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Xo),this.bones.push(o),this.boneInverses.push(new Re().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Nh extends an{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Mr=new Re,Gf=new Re,Xa=[],Wf=new ti,Ky=new Re,xo=new ct,yo=new zi;class ts extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ky)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),Wf.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Wf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),yo.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Mr),Gf.multiplyMatrices(n,Mr),xo.matrixWorld=Gf,xo.raycast(e,Xa);for(let o=0,a=Xa.length;o<a;o++){const c=Xa[o];c.instanceId=r,c.object=this,t.push(c)}Xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Nh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new sa(new Float32Array(i*this.count),i,this.count,tu,Ai));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class qo extends hi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Mc=new U,wc=new U,Xf=new Re,Mo=new Pc,qa=new zi,wl=new U,qf=new U;class ra extends Bt{constructor(e=new Wt,t=new qo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Mc.fromBufferAttribute(t,i-1),wc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Mc.distanceTo(wc);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(i),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;Xf.copy(i).invert(),Mo.copy(e.ray).applyMatrix4(Xf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){const p=h.getX(v),x=h.getX(v+1),_=ja(this,e,Mo,c,p,x);_&&t.push(_)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(d),p=ja(this,e,Mo,c,v,g);p&&t.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){const p=ja(this,e,Mo,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=ja(this,e,Mo,c,m-1,d);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ja(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Mc.fromBufferAttribute(o,i),wc.fromBufferAttribute(o,r),t.distanceSqToSegment(Mc,wc,wl,qf)>n)return;wl.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(wl);if(!(c<e.near||c>e.far))return{distance:c,point:qf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const jf=new U,Yf=new U;class yp extends ra{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)jf.fromBufferAttribute(t,i),Yf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+jf.distanceTo(Yf);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zy extends ra{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Mp extends hi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Kf=new Re,Uh=new Pc,Ya=new zi,Ka=new U;class wp extends Bt{constructor(e=new Wt,t=new Mp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(i),Ya.radius+=r,e.ray.intersectsSphere(Ya)===!1)return;Kf.copy(i).invert(),Uh.copy(e.ray).applyMatrix4(Kf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){const g=l.getX(m);Ka.fromBufferAttribute(u,g),Zf(Ka,g,c,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)Ka.fromBufferAttribute(u,m),Zf(Ka,m,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zf(s,e,t,n,i,r,o){const a=Uh.distanceSqToPoint(s);if(a<t){const c=new U;Uh.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Jy extends mn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ve:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new U,i=[],r=[],o=[],a=new U,c=new Re;for(let d=0;d<=e;d++){const m=d/e;i[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(wn(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(wn(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class fu extends Pi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ve){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class $y extends fu{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function du(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Za=new U,bl=new du,Sl=new du,Tl=new du;class Qy extends Pi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Za.subVectors(i[0],i[1]).add(i[0]),l=Za);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Za.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Za),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),bl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,v,g),Sl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,v,g),Tl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Sl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Tl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(bl.calc(c),Sl.calc(c),Tl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Jf(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function eM(s,e){const t=1-s;return t*t*e}function tM(s,e){return 2*(1-s)*s*e}function nM(s,e){return s*s*e}function Io(s,e,t,n){return eM(s,e)+tM(s,t)+nM(s,n)}function iM(s,e){const t=1-s;return t*t*t*e}function sM(s,e){const t=1-s;return 3*t*t*s*e}function rM(s,e){return 3*(1-s)*s*s*e}function oM(s,e){return s*s*s*e}function Lo(s,e,t,n,i){return iM(s,e)+sM(s,t)+rM(s,n)+oM(s,i)}class bp extends Pi{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lo(e,i.x,r.x,o.x,a.x),Lo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class aM extends Pi{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lo(e,i.x,r.x,o.x,a.x),Lo(e,i.y,r.y,o.y,a.y),Lo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sp extends Pi{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cM extends Pi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tp extends Pi{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Io(e,i.x,r.x,o.x),Io(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lM extends Pi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Io(e,i.x,r.x,o.x),Io(e,i.y,r.y,o.y),Io(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ap extends Pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Jf(a,c.x,l.x,h.x,u.x),Jf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ve().fromArray(i))}return this}}var Fh=Object.freeze({__proto__:null,ArcCurve:$y,CatmullRomCurve3:Qy,CubicBezierCurve:bp,CubicBezierCurve3:aM,EllipseCurve:fu,LineCurve:Sp,LineCurve3:cM,QuadraticBezierCurve:Tp,QuadraticBezierCurve3:lM,SplineCurve:Ap});class hM extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Fh[i.type]().fromJSON(i))}return this}}class $f extends hM{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Sp(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Tp(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new bp(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Ap(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new fu(e,t,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class jo extends Wt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new U,h=new ve;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Hi extends Wt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const v=[],g=n/2;let p=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function x(){const y=new U,P=new U;let A=0;const D=(t-e)/n;for(let F=0;F<=r;F++){const T=[],M=F/r,R=M*(t-e)+e;for(let H=0;H<=i;H++){const G=H/i,Y=G*c+a,Q=Math.sin(Y),z=Math.cos(Y);P.x=R*Q,P.y=-M*n+g,P.z=R*z,u.push(P.x,P.y,P.z),y.set(Q,D,z).normalize(),f.push(y.x,y.y,y.z),d.push(G,1-M),T.push(m++)}v.push(T)}for(let F=0;F<i;F++)for(let T=0;T<r;T++){const M=v[T][F],R=v[T+1][F],H=v[T+1][F+1],G=v[T][F+1];(e>0||T!==0)&&(h.push(M,R,G),A+=3),(t>0||T!==r-1)&&(h.push(R,H,G),A+=3)}l.addGroup(p,A,0),p+=A}function _(y){const P=m,A=new ve,D=new U;let F=0;const T=y===!0?e:t,M=y===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;const R=m;for(let H=0;H<=i;H++){const Y=H/i*c+a,Q=Math.cos(Y),z=Math.sin(Y);D.x=T*z,D.y=g*M,D.z=T*Q,u.push(D.x,D.y,D.z),f.push(0,M,0),A.x=Q*.5+.5,A.y=z*.5*M+.5,d.push(A.x,A.y),m++}for(let H=0;H<i;H++){const G=P+H,Y=R+H;y===!0?h.push(Y,Y+1,G):h.push(Y+1,Y,G),F+=3}l.addGroup(p,F,y===!0?1:2),p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oa extends Hi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new oa(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pu extends Wt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const _=new U,y=new U,P=new U;for(let A=0;A<t.length;A+=3)d(t[A+0],_),d(t[A+1],y),d(t[A+2],P),c(_,y,P,x)}function c(x,_,y,P){const A=P+1,D=[];for(let F=0;F<=A;F++){D[F]=[];const T=x.clone().lerp(y,F/A),M=_.clone().lerp(y,F/A),R=A-F;for(let H=0;H<=R;H++)H===0&&F===A?D[F][H]=T:D[F][H]=T.clone().lerp(M,H/R)}for(let F=0;F<A;F++)for(let T=0;T<2*(A-F)-1;T++){const M=Math.floor(T/2);T%2===0?(f(D[F][M+1]),f(D[F+1][M]),f(D[F][M])):(f(D[F][M+1]),f(D[F+1][M+1]),f(D[F+1][M]))}}function l(x){const _=new U;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){const x=new U;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];const y=g(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;o.push(y,1-P)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){const _=o[x+0],y=o[x+2],P=o[x+4],A=Math.max(_,y,P),D=Math.min(_,y,P);A>.9&&D<.1&&(_<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),P<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){const y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){const x=new U,_=new U,y=new U,P=new U,A=new ve,D=new ve,F=new ve;for(let T=0,M=0;T<r.length;T+=9,M+=6){x.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),A.set(o[M+0],o[M+1]),D.set(o[M+2],o[M+3]),F.set(o[M+4],o[M+5]),P.copy(x).add(_).add(y).divideScalar(3);const R=g(P);v(A,M+0,x,R),v(D,M+2,_,R),v(F,M+4,y,R)}}function v(x,_,y,P){P<0&&x.x===1&&(o[_]=x.x-1),y.x===0&&y.z===0&&(o[_]=P/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pu(e.vertices,e.indices,e.radius,e.details)}}class mu extends $f{constructor(e){super(e),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new $f().fromJSON(i))}return this}}const uM={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Ep(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=gM(s,e,r,t)),s.length>80*t){a=l=s[0],c=h=s[1];for(let m=t;m<i;m+=t)u=s[m],f=s[m+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Yo(r,o,t,a,c,d,0),o}};function Ep(s,e,t,n,i){let r,o;if(i===EM(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Qf(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Qf(r,s[r],s[r+1],o);return o&&Nc(o,o.next)&&(Zo(o),o=o.next),o}function $s(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Nc(t,t.next)||nn(t.prev,t,t.next)===0)){if(Zo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&MM(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?dM(s,n,i,r):fM(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Zo(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=pM($s(s),e,t),Yo(s,e,t,n,i,r,2)):o===2&&mM(s,e,t,n,i,r):Yo($s(s),e,t,n,i,r,1);break}}}function fM(s){const e=s.prev,t=s,n=s.next;if(nn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Lr(i,a,r,c,o,l,m.x,m.y)&&nn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dM(s,e,t,n){const i=s.prev,r=s,o=s.next;if(nn(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,m=h<u?h<f?h:f:u<f?u:f,v=a>c?a>l?a:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,p=kh(d,m,e,t,n),x=kh(v,g,e,t,n);let _=s.prevZ,y=s.nextZ;for(;_&&_.z>=p&&y&&y.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Lr(a,h,c,u,l,f,_.x,_.y)&&nn(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Lr(a,h,c,u,l,f,y.x,y.y)&&nn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Lr(a,h,c,u,l,f,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Lr(a,h,c,u,l,f,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function pM(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Nc(i,r)&&Rp(i,n,n.next,r)&&Ko(i,r)&&Ko(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Zo(n),Zo(n.next),n=s=r),n=n.next}while(n!==s);return $s(n)}function mM(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&SM(o,a)){let c=Cp(o,a);o=$s(o,o.next),c=$s(c,c.next),Yo(o,e,t,n,i,r,0),Yo(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function gM(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Ep(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(bM(l));for(i.sort(vM),r=0;r<i.length;r++)t=_M(i[r],t);return t}function vM(s,e){return s.x-e.x}function _M(s,e){const t=xM(s,e);if(!t)return e;const n=Cp(t,s);return $s(n,n.next),$s(t,t.next)}function xM(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Lr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ko(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&yM(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function yM(s,e){return nn(s.prev,s,e.prev)<0&&nn(e.next,s,s.next)<0}function MM(s,e,t,n){let i=s;do i.z===0&&(i.z=kh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,wM(i)}function wM(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function kh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function bM(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Lr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function SM(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!TM(s,e)&&(Ko(s,e)&&Ko(e,s)&&AM(s,e)&&(nn(s.prev,s,e.prev)||nn(s,e.prev,e))||Nc(s,e)&&nn(s.prev,s,s.next)>0&&nn(e.prev,e,e.next)>0)}function nn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Nc(s,e){return s.x===e.x&&s.y===e.y}function Rp(s,e,t,n){const i=$a(nn(s,e,t)),r=$a(nn(s,e,n)),o=$a(nn(t,n,s)),a=$a(nn(t,n,e));return!!(i!==r&&o!==a||i===0&&Ja(s,t,e)||r===0&&Ja(s,n,e)||o===0&&Ja(t,s,n)||a===0&&Ja(t,e,n))}function Ja(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function $a(s){return s>0?1:s<0?-1:0}function TM(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Rp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ko(s,e){return nn(s.prev,s,s.next)<0?nn(s,e,s.next)>=0&&nn(s,s.prev,e)>=0:nn(s,e,s.prev)<0||nn(s,s.next,e)<0}function AM(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Cp(s,e){const t=new Oh(s.i,s.x,s.y),n=new Oh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qf(s,e,t,n){const i=new Oh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Zo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Oh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function EM(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class os{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return os.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];ed(e),td(n,e);let o=e.length;t.forEach(ed);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,td(n,t[c]);const a=uM.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function ed(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function td(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class gu extends Wt{constructor(e=new mu([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new tt(i,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:RM;let _,y=!1,P,A,D,F;p&&(_=p.getSpacedPoints(h),y=!0,f=!1,P=p.computeFrenetFrames(h,!1),A=new U,D=new U,F=new U),f||(g=0,d=0,m=0,v=0);const T=a.extractPoints(l);let M=T.shape;const R=T.holes;if(!os.isClockWise(M)){M=M.reverse();for(let oe=0,ge=R.length;oe<ge;oe++){const B=R[oe];os.isClockWise(B)&&(R[oe]=B.reverse())}}const G=os.triangulateShape(M,R),Y=M;for(let oe=0,ge=R.length;oe<ge;oe++){const B=R[oe];M=M.concat(B)}function Q(oe,ge,B){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ge,B)}const z=M.length,W=G.length;function V(oe,ge,B){let He,_e,Ne;const be=oe.x-ge.x,Qe=oe.y-ge.y,De=B.x-oe.x,O=B.y-oe.y,E=be*be+Qe*Qe,ee=be*O-Qe*De;if(Math.abs(ee)>Number.EPSILON){const le=Math.sqrt(E),me=Math.sqrt(De*De+O*O),he=ge.x-Qe/le,Ve=ge.y+be/le,Te=B.x-O/me,Ie=B.y+De/me,ft=((Te-he)*O-(Ie-Ve)*De)/(be*O-Qe*De);He=he+be*ft-oe.x,_e=Ve+Qe*ft-oe.y;const ye=He*He+_e*_e;if(ye<=2)return new ve(He,_e);Ne=Math.sqrt(ye/2)}else{let le=!1;be>Number.EPSILON?De>Number.EPSILON&&(le=!0):be<-Number.EPSILON?De<-Number.EPSILON&&(le=!0):Math.sign(Qe)===Math.sign(O)&&(le=!0),le?(He=-Qe,_e=be,Ne=Math.sqrt(E)):(He=be,_e=Qe,Ne=Math.sqrt(E/2))}return new ve(He/Ne,_e/Ne)}const K=[];for(let oe=0,ge=Y.length,B=ge-1,He=oe+1;oe<ge;oe++,B++,He++)B===ge&&(B=0),He===ge&&(He=0),K[oe]=V(Y[oe],Y[B],Y[He]);const se=[];let ce,de=K.concat();for(let oe=0,ge=R.length;oe<ge;oe++){const B=R[oe];ce=[];for(let He=0,_e=B.length,Ne=_e-1,be=He+1;He<_e;He++,Ne++,be++)Ne===_e&&(Ne=0),be===_e&&(be=0),ce[He]=V(B[He],B[Ne],B[be]);se.push(ce),de=de.concat(ce)}for(let oe=0;oe<g;oe++){const ge=oe/g,B=d*Math.cos(ge*Math.PI/2),He=m*Math.sin(ge*Math.PI/2)+v;for(let _e=0,Ne=Y.length;_e<Ne;_e++){const be=Q(Y[_e],K[_e],He);J(be.x,be.y,-B)}for(let _e=0,Ne=R.length;_e<Ne;_e++){const be=R[_e];ce=se[_e];for(let Qe=0,De=be.length;Qe<De;Qe++){const O=Q(be[Qe],ce[Qe],He);J(O.x,O.y,-B)}}}const fe=m+v;for(let oe=0;oe<z;oe++){const ge=f?Q(M[oe],de[oe],fe):M[oe];y?(D.copy(P.normals[0]).multiplyScalar(ge.x),A.copy(P.binormals[0]).multiplyScalar(ge.y),F.copy(_[0]).add(D).add(A),J(F.x,F.y,F.z)):J(ge.x,ge.y,0)}for(let oe=1;oe<=h;oe++)for(let ge=0;ge<z;ge++){const B=f?Q(M[ge],de[ge],fe):M[ge];y?(D.copy(P.normals[oe]).multiplyScalar(B.x),A.copy(P.binormals[oe]).multiplyScalar(B.y),F.copy(_[oe]).add(D).add(A),J(F.x,F.y,F.z)):J(B.x,B.y,u/h*oe)}for(let oe=g-1;oe>=0;oe--){const ge=oe/g,B=d*Math.cos(ge*Math.PI/2),He=m*Math.sin(ge*Math.PI/2)+v;for(let _e=0,Ne=Y.length;_e<Ne;_e++){const be=Q(Y[_e],K[_e],He);J(be.x,be.y,u+B)}for(let _e=0,Ne=R.length;_e<Ne;_e++){const be=R[_e];ce=se[_e];for(let Qe=0,De=be.length;Qe<De;Qe++){const O=Q(be[Qe],ce[Qe],He);y?J(O.x,O.y+_[h-1].y,_[h-1].x+B):J(O.x,O.y,u+B)}}}k(),j();function k(){const oe=i.length/3;if(f){let ge=0,B=z*ge;for(let He=0;He<W;He++){const _e=G[He];ae(_e[2]+B,_e[1]+B,_e[0]+B)}ge=h+g*2,B=z*ge;for(let He=0;He<W;He++){const _e=G[He];ae(_e[0]+B,_e[1]+B,_e[2]+B)}}else{for(let ge=0;ge<W;ge++){const B=G[ge];ae(B[2],B[1],B[0])}for(let ge=0;ge<W;ge++){const B=G[ge];ae(B[0]+z*h,B[1]+z*h,B[2]+z*h)}}n.addGroup(oe,i.length/3-oe,0)}function j(){const oe=i.length/3;let ge=0;$(Y,ge),ge+=Y.length;for(let B=0,He=R.length;B<He;B++){const _e=R[B];$(_e,ge),ge+=_e.length}n.addGroup(oe,i.length/3-oe,1)}function $(oe,ge){let B=oe.length;for(;--B>=0;){const He=B;let _e=B-1;_e<0&&(_e=oe.length-1);for(let Ne=0,be=h+g*2;Ne<be;Ne++){const Qe=z*Ne,De=z*(Ne+1),O=ge+He+Qe,E=ge+_e+Qe,ee=ge+_e+De,le=ge+He+De;we(O,E,ee,le)}}}function J(oe,ge,B){c.push(oe),c.push(ge),c.push(B)}function ae(oe,ge,B){Ce(oe),Ce(ge),Ce(B);const He=i.length/3,_e=x.generateTopUV(n,i,He-3,He-2,He-1);We(_e[0]),We(_e[1]),We(_e[2])}function we(oe,ge,B,He){Ce(oe),Ce(ge),Ce(He),Ce(ge),Ce(B),Ce(He);const _e=i.length/3,Ne=x.generateSideWallUV(n,i,_e-6,_e-3,_e-2,_e-1);We(Ne[0]),We(Ne[1]),We(Ne[3]),We(Ne[1]),We(Ne[2]),We(Ne[3])}function Ce(oe){i.push(c[oe*3+0]),i.push(c[oe*3+1]),i.push(c[oe*3+2])}function We(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return CM(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Fh[i.type]().fromJSON(i)),new gu(n,e.options)}}const RM={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ve(r,o),new ve(a,c),new ve(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ve(o,1-c),new ve(l,1-u),new ve(f,1-m),new ve(v,1-p)]:[new ve(a,1-c),new ve(h,1-u),new ve(d,1-m),new ve(g,1-p)]}};function CM(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class vu extends pu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vu(e.radius,e.detail)}}class _u extends Wt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/i,d=new U,m=new ve;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<i;v++){const g=v*(n+1);for(let p=0;p<n;p++){const x=p+g,_=x,y=x+n+1,P=x+n+2,A=x+1;a.push(_,y,A),a.push(y,P,A)}}this.setIndex(a),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _u(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class xu extends Wt{constructor(e=new mu([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new tt(i,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(o,2));function l(h){const u=i.length/3,f=h.extractPoints(t);let d=f.shape;const m=f.holes;os.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const x=m[g];os.isClockWise(x)===!0&&(m[g]=x.reverse())}const v=os.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const x=m[g];d=d.concat(x)}for(let g=0,p=d.length;g<p;g++){const x=d[g];i.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,p=v.length;g<p;g++){const x=v[g],_=x[0]+u,y=x[1]+u,P=x[2]+u;n.push(_,y,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return PM(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new xu(n,e.curveSegments)}}function PM(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Oi extends Wt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new U,f=new U,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const x=[],_=p/n;let y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let P=0;P<=t;P++){const A=P/t;u.x=-e*Math.cos(i+A*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+A*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(A+y,1-_),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const _=h[p][x+1],y=h[p][x],P=h[p+1][x],A=h[p+1][x+1];(p!==0||o>0)&&d.push(_,y,A),(p!==n-1||c<Math.PI)&&d.push(y,P,A)}this.setIndex(d),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class oo extends Wt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const v=m/i*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const v=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,x=(i+1)*d+m;o.push(v,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class IM extends pn{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class bt extends hi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vi extends bt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Do extends hi{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Se(16777215),this.specular=new Se(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class No extends hi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function Qa(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function LM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function DM(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function nd(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Pp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class aa{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class NM extends aa{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cr,endingEnd:Cr}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pr:r=e,a=2*t-n;break;case xc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pr:o=e,c=2*n-t;break;case xc:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,x=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*v+.5*m,y=d*g-d*v;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+x*o[l+P]+_*o[c+P]+y*o[u+P];return r}}class Ip extends aa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}}class UM extends aa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Gi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qa(t,this.TimeBufferType),this.values=Qa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qa(e.times,Array),values:Qa(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new UM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ip(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new NM(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vo:t=this.InterpolantFactoryMethodDiscrete;break;case Go:t=this.InterpolantFactoryMethodLinear;break;case qc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&LM(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qc,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=Go;class ao extends Gi{constructor(e,t,n){super(e,t,n)}}ao.prototype.ValueTypeName="bool";ao.prototype.ValueBufferType=Array;ao.prototype.DefaultInterpolation=Vo;ao.prototype.InterpolantFactoryMethodLinear=void 0;ao.prototype.InterpolantFactoryMethodSmooth=void 0;class Lp extends Gi{}Lp.prototype.ValueTypeName="color";class Qs extends Gi{}Qs.prototype.ValueTypeName="number";class FM extends aa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)Yt.slerpFlat(r,0,o,l-a,o,l,c);return r}}class cs extends Gi{InterpolantFactoryMethodLinear(e){return new FM(this.times,this.values,this.getValueSize(),e)}}cs.prototype.ValueTypeName="quaternion";cs.prototype.InterpolantFactoryMethodSmooth=void 0;class co extends Gi{constructor(e,t,n){super(e,t,n)}}co.prototype.ValueTypeName="string";co.prototype.ValueBufferType=Array;co.prototype.DefaultInterpolation=Vo;co.prototype.InterpolantFactoryMethodLinear=void 0;co.prototype.InterpolantFactoryMethodSmooth=void 0;class ls extends Gi{}ls.prototype.ValueTypeName="vector";class hs{constructor(e="",t=-1,n=[],i=ru){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=li(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(OM(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Gi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=DM(c);c=nd(c,1,h),l=nd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Qs(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,v){if(d.length!==0){const g=[],p=[];Pp(d,g,p,m),g.length!==0&&v.push(new u(f,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(const v in d){const g=[],p=[];for(let x=0;x!==f[m].morphTargets.length;++x){const _=f[m];g.push(_.time),p.push(_.morphTarget===v?1:0)}i.push(new Qs(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(ls,d+".position",f,"pos",i),n(cs,d+".quaternion",f,"rot",i),n(ls,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function kM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qs;case"vector":case"vector2":case"vector3":case"vector4":return ls;case"color":return Lp;case"quaternion":return cs;case"bool":case"boolean":return ao;case"string":return co}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function OM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=kM(s.type);if(s.times===void 0){const t=[],n=[];Pp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Ts={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class BM{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const zM=new BM;class fi{constructor(e){this.manager=e!==void 0?e:zM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}fi.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ji={};class HM extends Error{constructor(e,t){super(e),this.response=t}}class ca extends fi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ts.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ji[e]!==void 0){Ji[e].push({onLoad:t,onProgress:n,onError:i});return}Ji[e]=[],Ji[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Ji[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let v=0;const g=new ReadableStream({start(p){x();function x(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{v+=y.byteLength;const P=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let A=0,D=h.length;A<D;A++){const F=h[A];F.onProgress&&F.onProgress(P)}p.enqueue(y),x()}},_=>{p.error(_)})}}});return new Response(g)}else throw new HM(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Ts.add(e,l);const h=Ji[e];delete Ji[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=Ji[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ji[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class VM extends fi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ts.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Wo("img");function c(){h(),Ts.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class GM extends fi{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new sa,a=new ca(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Gn,o.wrapT=l.wrapT!==void 0?l.wrapT:Gn,o.magFilter=l.magFilter!==void 0?l.magFilter:Sn,o.minFilter=l.minFilter!==void 0?l.minFilter:Sn,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Kn),l.mipmapCount===1&&(o.minFilter=Sn),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}}class Uc extends fi{constructor(e){super(e)}load(e,t,n,i){const r=new mn,o=new VM(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class la extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class WM extends la{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Al=new Re,id=new U,sd=new U;class yu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new au,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;id.setFromMatrixPosition(e.matrixWorld),t.position.copy(id),sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sd),t.updateMatrixWorld(),Al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Al),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class XM extends yu{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Kr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Mu extends la{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new XM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const rd=new Re,wo=new U,El=new U;class qM extends yu{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wo.setFromMatrixPosition(e.matrixWorld),n.position.copy(wo),El.copy(n.position),El.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(El),n.updateMatrixWorld(),i.makeTranslation(-wo.x,-wo.y,-wo.z),rd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rd)}}class Jo extends la{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class jM extends yu{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fc extends la{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new jM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Dp extends la{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class js{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class YM extends fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ts.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ts.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ts.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ts.add(e,c),r.manager.itemStart(e)}}class Np{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=od(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=od();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function od(){return performance.now()}class KM{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Yt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;Yt.multiplyQuaternionsFlat(e,o,e,t,e,n),Yt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const wu="\\[\\]\\.:\\/",ZM=new RegExp("["+wu+"]","g"),bu="[^"+wu+"]",JM="[^"+wu.replace("\\.","")+"]",$M=/((?:WC+[\/:])*)/.source.replace("WC",bu),QM=/(WCOD+)?/.source.replace("WCOD",JM),e1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),t1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),n1=new RegExp("^"+$M+QM+e1+t1+"$"),i1=["material","materials","bones","map"];class s1{constructor(e,t,n){const i=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Lt{constructor(e,t,n){this.path=t,this.parsedPath=n||Lt.parseTrackName(t),this.node=Lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Lt.Composite(e,t,n):new Lt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ZM,"")}static parseTrackName(e){const t=n1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);i1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Lt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Lt.Composite=s1;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class r1{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Cr,endingEnd:Cr};for(let l=0;l!==o;++l){const h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ho,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case o0:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case ru:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===r0;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Ec){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Pr,i.endingEnd=Pr):(e?i.endingStart=this.zeroSlopeAtStart?Pr:Cr:i.endingStart=xc,t?i.endingEnd=this.zeroSlopeAtEnd?Pr:Cr:i.endingEnd=xc)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const o1=new Float32Array(1);class kc extends ir{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){const f=i[u],d=f.name;let m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}const v=t&&t._propertyBindings[u].binding.parsedPath;m=new KM(Lt.create(n,d,v),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Ip(new Float32Array(2),new Float32Array(2),1,o1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?hs.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ru),c!==void 0){const u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const h=new r1(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?hs.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kh);const Up={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class lo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const a1=new ia(-1,1,1,-1,0,1);class c1 extends Wt{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}}const l1=new c1;class Su{constructor(e){this._mesh=new ct(l1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,a1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Fp extends lo{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof pn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Js.clone(e.uniforms),this.material=new pn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Su(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ad extends lo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class h1 extends lo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class u1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ve);this._width=n.width,this._height=n.height,t=new Zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fp(Up),this.copyPass.material.blending=ss,this.clock=new Np}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ad!==void 0&&(o instanceof ad?n=!0:o instanceof h1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class f1 extends lo{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Se}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const d1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Jr extends lo{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new Se(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Zn(r,o,{type:Fi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Zn(r,o,{type:Fi});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Zn(r,o,{type:Fi});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=d1;this.highPassUniforms=Js.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Up;this.copyUniforms=Js.clone(h.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Rs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Se,this.oldClearAlpha=1,this.basic=new Xn,this.fsQuad=new Su(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Jr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Jr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new pn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new pn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Jr.BlurDirectionX=new ve(1,0);Jr.BlurDirectionY=new ve(0,1);const p1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class m1 extends lo{constructor(){super();const e=p1;this.uniforms=Js.clone(e.uniforms),this.material=new IM({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Su(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===Vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Jh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class g1{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}dot4(e,t,n,i,r){return e[0]*t+e[1]*n+e[2]*i+e[3]*r}noise(e,t){let n,i,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,c=Math.floor(e+a),l=Math.floor(t+a),h=(3-Math.sqrt(3))/6,u=(c+l)*h,f=c-u,d=l-u,m=e-f,v=t-d;let g,p;m>v?(g=1,p=0):(g=0,p=1);const x=m-g+h,_=v-p+h,y=m-1+2*h,P=v-1+2*h,A=c&255,D=l&255,F=this.perm[A+this.perm[D]]%12,T=this.perm[A+g+this.perm[D+p]]%12,M=this.perm[A+1+this.perm[D+1]]%12;let R=.5-m*m-v*v;R<0?n=0:(R*=R,n=R*R*this.dot(this.grad3[F],m,v));let H=.5-x*x-_*_;H<0?i=0:(H*=H,i=H*H*this.dot(this.grad3[T],x,_));let G=.5-y*y-P*P;return G<0?r=0:(G*=G,r=G*G*this.dot(this.grad3[M],y,P)),70*(n+i+r)}noise3d(e,t,n){let i,r,o,a;const l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),u=Math.floor(t+l),f=Math.floor(n+l),d=1/6,m=(h+u+f)*d,v=h-m,g=u-m,p=f-m,x=e-v,_=t-g,y=n-p;let P,A,D,F,T,M;x>=_?_>=y?(P=1,A=0,D=0,F=1,T=1,M=0):x>=y?(P=1,A=0,D=0,F=1,T=0,M=1):(P=0,A=0,D=1,F=1,T=0,M=1):_<y?(P=0,A=0,D=1,F=0,T=1,M=1):x<y?(P=0,A=1,D=0,F=0,T=1,M=1):(P=0,A=1,D=0,F=1,T=1,M=0);const R=x-P+d,H=_-A+d,G=y-D+d,Y=x-F+2*d,Q=_-T+2*d,z=y-M+2*d,W=x-1+3*d,V=_-1+3*d,K=y-1+3*d,se=h&255,ce=u&255,de=f&255,fe=this.perm[se+this.perm[ce+this.perm[de]]]%12,k=this.perm[se+P+this.perm[ce+A+this.perm[de+D]]]%12,j=this.perm[se+F+this.perm[ce+T+this.perm[de+M]]]%12,$=this.perm[se+1+this.perm[ce+1+this.perm[de+1]]]%12;let J=.6-x*x-_*_-y*y;J<0?i=0:(J*=J,i=J*J*this.dot3(this.grad3[fe],x,_,y));let ae=.6-R*R-H*H-G*G;ae<0?r=0:(ae*=ae,r=ae*ae*this.dot3(this.grad3[k],R,H,G));let we=.6-Y*Y-Q*Q-z*z;we<0?o=0:(we*=we,o=we*we*this.dot3(this.grad3[j],Y,Q,z));let Ce=.6-W*W-V*V-K*K;return Ce<0?a=0:(Ce*=Ce,a=Ce*Ce*this.dot3(this.grad3[$],W,V,K)),32*(i+r+o+a)}noise4d(e,t,n,i){const r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let h,u,f,d,m;const v=(e+t+n+i)*c,g=Math.floor(e+v),p=Math.floor(t+v),x=Math.floor(n+v),_=Math.floor(i+v),y=(g+p+x+_)*l,P=g-y,A=p-y,D=x-y,F=_-y,T=e-P,M=t-A,R=n-D,H=i-F,G=T>M?32:0,Y=T>R?16:0,Q=M>R?8:0,z=T>H?4:0,W=M>H?2:0,V=R>H?1:0,K=G+Y+Q+z+W+V,se=o[K][0]>=3?1:0,ce=o[K][1]>=3?1:0,de=o[K][2]>=3?1:0,fe=o[K][3]>=3?1:0,k=o[K][0]>=2?1:0,j=o[K][1]>=2?1:0,$=o[K][2]>=2?1:0,J=o[K][3]>=2?1:0,ae=o[K][0]>=1?1:0,we=o[K][1]>=1?1:0,Ce=o[K][2]>=1?1:0,We=o[K][3]>=1?1:0,oe=T-se+l,ge=M-ce+l,B=R-de+l,He=H-fe+l,_e=T-k+2*l,Ne=M-j+2*l,be=R-$+2*l,Qe=H-J+2*l,De=T-ae+3*l,O=M-we+3*l,E=R-Ce+3*l,ee=H-We+3*l,le=T-1+4*l,me=M-1+4*l,he=R-1+4*l,Ve=H-1+4*l,Te=g&255,Ie=p&255,ft=x&255,ye=_&255,Oe=a[Te+a[Ie+a[ft+a[ye]]]]%32,et=a[Te+se+a[Ie+ce+a[ft+de+a[ye+fe]]]]%32,st=a[Te+k+a[Ie+j+a[ft+$+a[ye+J]]]]%32,Be=a[Te+ae+a[Ie+we+a[ft+Ce+a[ye+We]]]]%32,Tt=a[Te+1+a[Ie+1+a[ft+1+a[ye+1]]]]%32;let ot=.6-T*T-M*M-R*R-H*H;ot<0?h=0:(ot*=ot,h=ot*ot*this.dot4(r[Oe],T,M,R,H));let Rt=.6-oe*oe-ge*ge-B*B-He*He;Rt<0?u=0:(Rt*=Rt,u=Rt*Rt*this.dot4(r[et],oe,ge,B,He));let X=.6-_e*_e-Ne*Ne-be*be-Qe*Qe;X<0?f=0:(X*=X,f=X*X*this.dot4(r[st],_e,Ne,be,Qe));let Ae=.6-De*De-O*O-E*E-ee*ee;Ae<0?d=0:(Ae*=Ae,d=Ae*Ae*this.dot4(r[Be],De,O,E,ee));let re=.6-le*le-me*me-he*he-Ve*Ve;return re<0?m=0:(re*=re,m=re*re*this.dot4(r[Tt],le,me,he,Ve)),27*(h+u+f+d+m)}}const Jn={value:0},kp={value:new U},Tu=new U(-.66,.36,.5).normalize();function Ci(s){return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const v1=new g1({random:Ci(1337)}),oi=(s,e)=>v1.noise(s,e);function cd(s,e,t=4){let n=1,i=1,r=0,o=0;for(let a=0;a<t;a++)r+=n*oi(s*i,e*i),o+=n,n*=.5,i*=2;return r/o}function _1(s,e,t=5){let n=1,i=1,r=0,o=0;for(let a=0;a<t;a++){let c=1-Math.abs(oi(s*i,e*i));c*=c,r+=n*c,o+=n,n*=.5,i*=2.1}return r/o}const Hs=(s,e,t)=>{const n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},Uo=(s,e,t)=>s+(e-s)*t;function Op(s){s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;
varying vec3 vWNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNormal = normalize(mat3(modelMatrix) * normal);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;
varying vec3 vWNormal;`)}function x1(s=256){const e=Ci(99),t=[4,8,16,32,64,128],n=t.map(o=>{const a=new Float32Array(o*o);for(let c=0;c<a.length;c++)a[c]=e();return a}),i=new Uint8Array(s*s*4);for(let o=0;o<s;o++)for(let a=0;a<s;a++){let c=0,l=1,h=0;for(let f=0;f<t.length;f++){const d=t[f],m=a/s*d,v=o/s*d,g=Math.floor(m),p=Math.floor(v);let x=m-g,_=v-p;x=x*x*(3-2*x),_=_*_*(3-2*_);const y=(g+1)%d,P=(p+1)%d,A=n[f];c+=l*Uo(Uo(A[p*d+g],A[p*d+y],x),Uo(A[P*d+g],A[P*d+y],x),_),h+=l,l*=.55}c=Math.min(1,Math.max(0,(c/h-.5)*2.2+.5));const u=(o*s+a)*4;i[u]=i[u+1]=i[u+2]=Math.round(c*255),i[u+3]=255}const r=new sa(i,s,s,Wn);return r.wrapS=r.wrapT=Fn,r.magFilter=Sn,r.minFilter=Kn,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Bp(){const s=document.createElement("canvas");s.width=256,s.height=384;const e=s.getContext("2d");e.fillStyle="#1b2240",e.fillRect(0,0,256,384),e.fillStyle="#7d1626",e.fillRect(20,20,216,344),e.strokeStyle="#e2bd6a",e.lineWidth=5,e.strokeRect(20,20,216,344),e.fillStyle="#e2bd6a",e.font="170px serif",e.textAlign="center",e.textBaseline="middle",e.fillText("⚜",128,196);const t=new Jy(s);return t.colorSpace=mt,t.anisotropy=4,t}function $r(s,e,t,n,i=null){const r=s.attributes.position,o=new Float32Array(r.count*3);for(let a=0;a<r.count;a++){const c=i?i(r.getX(a),r.getY(a),r.getZ(a)):1;o[a*3]=e*c,o[a*3+1]=t*c,o[a*3+2]=n*c}return s.setAttribute("color",new an(o,3)),s}const Pt={x:0,z:-380,y:40,wallR:42},Ti={x:150,z:-170,level:0},$o={x:-250,z:-250},ld=4400,y1=950;function M1(s){return 16*Math.sin(s*.011)*Hs(-338,-290,s)}function uc(s,e){return e<-345||e>45?999:Math.abs(s-M1(e))}const zp=[[-125,-140,95],[95,30,80],[-150,70,85]],fc=46,dc=30,hd=(s,e)=>s-e*Math.floor(s/e);function ec(s,e){const t=.94*s+.34*e,n=-.34*s+.94*e,i=Math.floor(t/fc),r=Math.floor(n/dc),o=t/fc-i,a=n/dc-r;if(o<.06||o>.94||a<.08||a>.92)return 0;const c=(i+.5)*fc,l=(r+.5)*dc,h=.94*c-.34*l,u=.34*c+.94*l;let f=!1;for(const[m,v,g]of zp)Math.hypot(h-m,u-v)<g&&(f=!0);if(!f)return 0;const d=hd(i*7+r*13+hd(i*r,5)*3,10);return d<3?1:d<6?2:d<8?3:0}function Mt(s,e){const t=Math.hypot(s,e);let n=3.6+2.6*cd(s*.0035+11.3,e*.0035-4.7,3)+.35*oi(s*.02,e*.02);const i=Hs(330,900,t);i>0&&(n+=i*75*(.5+.5*cd(s*.0019-3.1,e*.0019+8.2,2)));const r=Hs(760,1750,t);if(r>0){const c=_1(s*85e-5+2,e*85e-5-5,3),l=Hs(-.25,.55,oi(s*42e-5+7.7,e*42e-5-3.3));n+=r*r*(70+540*c*c*(.25+.75*l))+r*50*c}const o=Math.hypot(s-Pt.x,e-Pt.z);if(o<190){const c=1-Hs(50,188,o),l=c*(1-c)*4*Hs(4,20,uc(s,e));n=Uo(n,Pt.y,c)+l*(2.2*oi(s*.035,e*.035)+1*oi(s*.09,e*.09))}const a=Math.hypot(s-Ti.x,e-Ti.z)+12*oi(s*.008+5,e*.008+9);if(a<112){const c=1-Hs(52,110,a);n=Uo(n,-6.5,c)}return n}function ud(s,e){const n=Mt(s+1.5,e)-Mt(s-1.5,e),i=Mt(s,e+1.5)-Mt(s,e-1.5);return Math.hypot(n,i)/(2*1.5)}function w1(s={}){const t=new Ri(ld,ld,384,384);t.rotateX(-Math.PI/2);const n=t.attributes.position;for(let a=0;a<n.count;a++)n.setY(a,Mt(n.getX(a),n.getZ(a)));t.computeVertexNormals();const i=x1(),r=new bt({color:16777215,roughness:.96,metalness:0});r.onBeforeCompile=a=>{Op(a),a.uniforms.uNoise={value:i},a.uniforms.uGrassTex={value:s.grass||i},a.uniforms.uRockTex={value:s.rock||i},a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uNoise;
uniform sampler2D uGrassTex;
uniform sampler2D uRockTex;
float gPaddy = 0.0;
float lum(vec3 c) { return dot(c, vec3(0.3, 0.59, 0.11)); }`).replace("#include <color_fragment>",`
        #include <color_fragment>
        {
          vec3 N = normalize(vWNormal);
          float slope = 1.0 - N.y;
          float nA = texture2D(uNoise, vWPos.xz / 620.0).r;
          float nB = texture2D(uNoise, vWPos.xz / 95.0).r;
          float nC = texture2D(uNoise, vWPos.xz / 7.0).r;

          // lush storybook greens with sunlit yellow-green sweeps
          vec3 grassA = vec3(0.035, 0.150, 0.028);
          vec3 grassB = vec3(0.115, 0.300, 0.050);
          vec3 grassC = vec3(0.300, 0.360, 0.080);
          vec3 g = mix(grassA, grassB, smoothstep(0.25, 0.70, nA * 0.6 + nB * 0.4));
          g = mix(g, grassC, smoothstep(0.58, 0.90, nB) * 0.45);
          g *= 0.86 + 0.28 * nC;

          // patchwork fields
          {
            vec2 fp = vec2(0.94 * vWPos.x + 0.34 * vWPos.z, -0.34 * vWPos.x + 0.94 * vWPos.z);
            vec2 fs = vec2(${fc.toFixed(1)}, ${dc.toFixed(1)});
            vec2 cell = floor(fp / fs);
            vec2 fc = fp / fs - cell;
            vec2 cc = (cell + 0.5) * fs;
            vec2 cw = vec2(0.94 * cc.x - 0.34 * cc.y, 0.34 * cc.x + 0.94 * cc.y);
            float zone = 0.0;
            ${zp.map(([c,l,h])=>`zone = max(zone, step(distance(cw, vec2(${c.toFixed(1)}, ${l.toFixed(1)})), ${h.toFixed(1)}));`).join(`
            `)}
            float inside = step(0.06, fc.x) * step(fc.x, 0.94) * step(0.08, fc.y) * step(fc.y, 0.92) * zone;
            float hsh = mod(cell.x * 7.0 + cell.y * 13.0 + mod(cell.x * cell.y, 5.0) * 3.0, 10.0);
            float rows = 0.9 + 0.1 * sin(fp.y * 4.0);
            if (inside > 0.5) {
              if (hsh < 2.5) { g = mix(vec3(0.10, 0.20, 0.36), vec3(0.26, 0.36, 0.50), nB); gPaddy = 1.0; }
              else if (hsh < 5.5) g = vec3(0.55, 0.40, 0.11) * rows * (0.9 + 0.2 * nC);
              else if (hsh < 7.5) g = vec3(0.20, 0.38, 0.07) * rows * (0.9 + 0.2 * nC);
            } else if (zone > 0.5) {
              g = mix(g, vec3(0.10, 0.34, 0.05), 0.6); // hedgerow strips between plots
            }
          }

          // forested band on the mountain flanks
          vec3 forest = vec3(0.035, 0.150, 0.045) * (0.75 + 0.5 * nC);
          float band = smoothstep(50.0, 95.0, vWPos.y) * (1.0 - smoothstep(210.0, 300.0, vWPos.y));
          g = mix(g, forest, band * smoothstep(0.30, 0.55, nB * 0.5 + nA * 0.5));

          // bare rock on steep ground
          float nR = texture2D(uNoise, vec2(vWPos.x + vWPos.z, vWPos.y * 1.4) / 85.0).r; // no vertical stretching on cliffs
          vec3 rock = mix(vec3(0.20, 0.21, 0.25), vec3(0.47, 0.45, 0.42), nR);
          float rockT = smoothstep(0.26, 0.46, slope + (nC - 0.5) * 0.08) * smoothstep(60.0, 150.0, vWPos.y + 110.0 * step(distance(vWPos.xz, vec2(0.0, -380.0)), 190.0));
          // photographic surface detail (Poly Haven), applied as luminance so the painted palette survives
          {
            float dist = distance(cameraPosition, vWPos);
            float near = 1.0 - smoothstep(60.0, 320.0, dist);
            vec2 gu = vWPos.xz / 11.0;
            float gd = lum(texture2D(uGrassTex, gu).rgb) / max(0.02, lum(texture2D(uGrassTex, gu, 7.0).rgb));
            g *= mix(1.0, clamp(gd, 0.55, 1.6), 0.55 * near * (1.0 - gPaddy));
            vec2 ru = vec2(vWPos.x + vWPos.z, vWPos.y * 1.5) / 16.0;
            float rd = lum(texture2D(uRockTex, ru).rgb) / max(0.02, lum(texture2D(uRockTex, ru, 7.0).rgb));
            vec2 ru2 = ru / 9.0;
            float rd2 = lum(texture2D(uRockTex, ru2).rgb) / max(0.02, lum(texture2D(uRockTex, ru2, 7.0).rgb));
            rock *= mix(1.0, clamp(rd, 0.5, 1.7), 0.75 * near) * mix(1.0, clamp(rd2, 0.6, 1.5), 0.6);
          }
          vec3 col = mix(g, rock, rockT);

          // pebbled shoreline
          float shore = 1.0 - smoothstep(0.2, 1.1, vWPos.y + (nC - 0.5) * 0.5);
          col = mix(col, vec3(0.50, 0.42, 0.28) * (0.8 + 0.4 * nC), shore);

          // road to the castle
          float pcx = 16.0 * sin(vWPos.z * 0.011) * smoothstep(-338.0, -290.0, vWPos.z);
          float pd = abs(vWPos.x - pcx) + (nC - 0.5) * 1.3;
          float pm = (1.0 - smoothstep(1.5, 3.1, pd)) * step(-345.0, vWPos.z) * (1.0 - smoothstep(20.0, 45.0, vWPos.z));
          col = mix(col, vec3(0.55, 0.43, 0.27) * (0.8 + 0.4 * nC), pm * 0.92);
          gPaddy *= 1.0 - pm;

          // snow caps
          float snowLine = 300.0 + (nA - 0.5) * 80.0 + (nB - 0.5) * 40.0;
          float snow = smoothstep(snowLine, snowLine + 30.0, vWPos.y) * (1.0 - smoothstep(0.55, 0.85, slope));
          col = mix(col, vec3(0.95, 0.97, 1.0), snow);

          diffuseColor.rgb = col;
        }
        `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.12, gPaddy);`)};const o=new ct(t,r);return o.receiveShadow=!0,o.name="terrain",o}const b1=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,S1=`
  uniform vec3 uSunDir;
  uniform float uTime;
  uniform float uDisk;
  varying vec3 vDir;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) {
      s += a * vnoise(p);
      p = p * 2.03 + vec2(17.3, 9.1);
      a *= 0.5;
    }
    return s;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = max(d.y, 0.0);

    vec3 zenith  = vec3(0.06, 0.16, 0.46);
    vec3 mid     = vec3(0.26, 0.40, 0.66);
    vec3 horizon = vec3(0.98, 0.66, 0.40);
    vec3 col = mix(horizon, mid, smoothstep(0.0, 0.30, h));
    col = mix(col, zenith, smoothstep(0.25, 0.95, h));

    float sd = max(dot(d, uSunDir), 0.0);
    col += vec3(1.0, 0.55, 0.22) * pow(sd, 4.0) * 0.22;
    col += vec3(1.0, 0.80, 0.50) * pow(sd, 30.0) * 0.35;
    col += vec3(1.0, 0.97, 0.88) * smoothstep(0.9992, 0.9997, sd) * 8.0 * uDisk;

    if (d.y > 0.005) {
      vec2 uv = d.xz / (d.y + 0.20) * 0.85 + vec2(uTime * 0.004, uTime * 0.0015);
      float n = fbm(uv * 1.05);
      float c = smoothstep(0.49, 0.56, n);          // crisp painted edge
      float inner = smoothstep(0.57, 0.80, n);      // shaded body
      float lit = fbm(uv * 1.05 + uSunDir.xz * 0.14);
      float sunSide = clamp((n - lit) * 5.0 + 0.45, 0.0, 1.0);
      vec3 white = mix(vec3(0.80, 0.68, 0.58), vec3(0.98, 0.70, 0.44), pow(sd, 1.5));
      vec3 lavender = vec3(0.20, 0.21, 0.34);
      vec3 cc = mix(white, lavender, inner * (0.95 - 0.45 * sunSide));
      float fade = smoothstep(0.0, 0.16, d.y);
      col = mix(col, cc, c * fade);

      // low bank of bright cloud hugging the horizon
      float bank = smoothstep(0.50, 0.60, fbm(vec2(atan(d.z, d.x) * 3.0, 1.7) + uTime * 0.002));
      float bandY = smoothstep(0.02, 0.06, d.y) * (1.0 - smoothstep(0.07, 0.13, d.y));
      col = mix(col, white, bank * bandY * 0.85);
    }

    col = mix(col, vec3(0.80, 0.60, 0.44), 1.0 - smoothstep(-0.2, 0.0, d.y));
    gl_FragColor = vec4(col, 1.0);
  }
`;function T1(){const s=new Oi(8e3,48,24),e=i=>new pn({vertexShader:b1,fragmentShader:S1,uniforms:{uSunDir:{value:Tu},uTime:Jn,uDisk:{value:i}},side:kn,depthWrite:!1,fog:!1}),t=new ct(s,e(1));t.renderOrder=-10,t.frustumCulled=!1;function n(i){const r=new hu;r.add(new ct(s,e(0)));const o=new Lh(i),a=o.fromScene(r,0,1,1e4);return o.dispose(),a.texture}return{mesh:t,makeEnvironment:n}}class A1 extends ct{constructor(e,t={}){super(e),this.isWater=!0;const n=this,i=t.textureWidth!==void 0?t.textureWidth:512,r=t.textureHeight!==void 0?t.textureHeight:512,o=t.clipBias!==void 0?t.clipBias:0,a=t.alpha!==void 0?t.alpha:1,c=t.time!==void 0?t.time:0,l=t.waterNormals!==void 0?t.waterNormals:null,h=t.sunDirection!==void 0?t.sunDirection:new U(.70707,.70707,0),u=new Se(t.sunColor!==void 0?t.sunColor:16777215),f=new Se(t.waterColor!==void 0?t.waterColor:8355711),d=t.eye!==void 0?t.eye:new U(0,0,0),m=t.distortionScale!==void 0?t.distortionScale:20,v=t.side!==void 0?t.side:Ei,g=t.fog!==void 0?t.fog:!1,p=new bs,x=new U,_=new U,y=new U,P=new Re,A=new U(0,0,-1),D=new St,F=new U,T=new U,M=new St,R=new Re,H=new gn,G=new Zn(i,r),Y={name:"MirrorShader",uniforms:Js.merge([Pe.fog,Pe.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Re},sunColor:{value:new Se(8355711)},sunDirection:{value:new U(.70707,.70707,0)},eye:{value:new U},waterColor:{value:new Se(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.3;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},Q=new pn({name:Y.name,uniforms:Js.clone(Y.uniforms),vertexShader:Y.vertexShader,fragmentShader:Y.fragmentShader,lights:!0,side:v,fog:g});Q.uniforms.mirrorSampler.value=G.texture,Q.uniforms.textureMatrix.value=R,Q.uniforms.alpha.value=a,Q.uniforms.time.value=c,Q.uniforms.normalSampler.value=l,Q.uniforms.sunColor.value=u,Q.uniforms.waterColor.value=f,Q.uniforms.sunDirection.value=h,Q.uniforms.distortionScale.value=m,Q.uniforms.eye.value=d,n.material=Q,n.onBeforeRender=function(z,W,V){if(_.setFromMatrixPosition(n.matrixWorld),y.setFromMatrixPosition(V.matrixWorld),P.extractRotation(n.matrixWorld),x.set(0,0,1),x.applyMatrix4(P),F.subVectors(_,y),F.dot(x)>0)return;F.reflect(x).negate(),F.add(_),P.extractRotation(V.matrixWorld),A.set(0,0,-1),A.applyMatrix4(P),A.add(y),T.subVectors(_,A),T.reflect(x).negate(),T.add(_),H.position.copy(F),H.up.set(0,1,0),H.up.applyMatrix4(P),H.up.reflect(x),H.lookAt(T),H.far=V.far,H.updateMatrixWorld(),H.projectionMatrix.copy(V.projectionMatrix),R.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),R.multiply(H.projectionMatrix),R.multiply(H.matrixWorldInverse),p.setFromNormalAndCoplanarPoint(x,_),p.applyMatrix4(H.matrixWorldInverse),D.set(p.normal.x,p.normal.y,p.normal.z,p.constant);const K=H.projectionMatrix;M.x=(Math.sign(D.x)+K.elements[8])/K.elements[0],M.y=(Math.sign(D.y)+K.elements[9])/K.elements[5],M.z=-1,M.w=(1+K.elements[10])/K.elements[14],D.multiplyScalar(2/D.dot(M)),K.elements[2]=D.x,K.elements[6]=D.y,K.elements[10]=D.z+1-o,K.elements[14]=D.w,d.setFromMatrixPosition(V.matrixWorld);const se=z.getRenderTarget(),ce=z.xr.enabled,de=z.shadowMap.autoUpdate;n.visible=!1,z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(G),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(W,H),n.visible=!0,z.xr.enabled=ce,z.shadowMap.autoUpdate=de,z.setRenderTarget(se);const fe=V.viewport;fe!==void 0&&z.state.viewport(fe)}}}function E1(s=256){const e=[[1,2,0,1],[3,-1,1.3,.7],[-2,4,2.1,.5],[5,3,.7,.35],[-6,5,4,.25],[8,-7,5.2,.18],[11,9,3.3,.12],[-13,15,1.9,.08]],t=new Uint8Array(s*s*4),n=Math.PI*2;for(let r=0;r<s;r++)for(let o=0;o<s;o++){const a=o/s,c=r/s;let l=0,h=0;for(const[p,x,_,y]of e){const P=Math.cos(n*(p*a+x*c)+_)*y;l+=P*p,h+=P*x}const u=.09;let f=-l*u,d=-h*u,m=1;const v=Math.hypot(f,d,m);f/=v,d/=v,m/=v;const g=(r*s+o)*4;t[g]=(f*.5+.5)*255,t[g+1]=(d*.5+.5)*255,t[g+2]=(m*.5+.5)*255,t[g+3]=255}const i=new sa(t,s,s,Wn);return i.wrapS=i.wrapT=Fn,i.magFilter=Sn,i.minFilter=Kn,i.generateMipmaps=!0,i.needsUpdate=!0,i}function R1(){const s=new A1(new jo(128,64),{textureWidth:512,textureHeight:512,waterNormals:E1(),sunDirection:Tu.clone(),sunColor:16763024,waterColor:1061450,distortionScale:.9,fog:!0});s.rotation.x=-Math.PI/2,s.position.set(Ti.x,Ti.level,Ti.z),s.material.uniforms.size.value=2.2;const e=new ct(new jo(128,48),new bt({color:1854054,roughness:.12,metalness:.55}));e.rotation.x=-Math.PI/2,e.position.copy(s.position);const t=new xt;return t.add(s,e),{mesh:t,update(n,i,r=!0){const o=r&&Math.hypot(i.x-Ti.x,i.z-Ti.z)<175;s.visible=o,e.visible=!o,s.material.uniforms.time.value+=n*.35}}}function Oc(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Wt;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=fd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const m=fd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function fd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new an(o,t,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){const v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function dd(s,e){if(e===a0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ph||e===ip){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Ph)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}const Ct=(s,e,t)=>new io(s,e,t),Ni=(s,e,t,n=20)=>new Hi(s,e,t,n),Xs=(s,e,t=20)=>new oa(s,e,t);function Dr(s,e,t){const n=s/2,i=t/2,r=[-n,0,i],o=[n,0,i],a=[0,e,i],c=[-n,0,-i],l=[n,0,-i],h=[0,e,-i],u=[r,o,a,l,c,h,o,l,h,o,h,a,c,r,a,c,a,h,r,c,l,r,l,o],f=new Wt;return f.setAttribute("position",new tt(u.flat(),3)),f.setAttribute("uv",new tt(new Float32Array(u.length*2),2)),f.computeVertexNormals(),f}class Hp{constructor(){this.lists={},this._m=new Re,this._q=new Yt,this._e=new dn,this._p=new U,this._s=new U}put(e,t,n,i,r,o=0,a=0,c=0,l=1,h=1,u=1){return t.index&&(t=t.toNonIndexed()),this._e.set(a,o,c,"YXZ"),this._q.setFromEuler(this._e),this._m.compose(this._p.set(n,i,r),this._q,this._s.set(l,h,u)),t.applyMatrix4(this._m),(this.lists[e]||=[]).push(t),this}mesh(e,t,{cast:n=!0,receive:i=!0}={}){const r=this.lists[e];if(!r||!r.length)return null;const o=new ct(Oc(r,!1),t);return o.castShadow=n,o.receiveShadow=i,o}}const Rr=12,pc=Pt.wallR,Rl=pc*Math.cos(Math.PI/Rr),C1=[[-15,15,-10,6],[-8,8,-21,-7],[-31,-21,-1,17]],P1=[[-19,-6,4.6],[19,-12,4.2],[13,9,3.6],[-13,10,3.3],[0,-28,5.8],[24,16,4.5],[28,4,4.5],[14,25,4.5],[-12,25,4.5]];function I1(s,e=.5){let t=s.x-Pt.x,n=s.z-Pt.z;const i=Math.hypot(t,n);if(i>60)return;if(!(Math.abs(t)<2.3&&n>0)&&i>38.6&&i<44.4){const o=i<41.5?38.6:44.4;t*=o/i,n*=o/i}for(const[o,a,c,l]of C1)if(t>o-e&&t<a+e&&n>c-e&&n<l+e){const h=t-(o-e),u=a+e-t,f=n-(c-e),d=l+e-n,m=Math.min(h,u,f,d);m===h?t=o-e:m===u?t=a+e:m===f?n=c-e:n=l+e}for(const[o,a,c]of P1){const l=t-o,h=n-a,u=Math.hypot(l,h),f=c+e;u<f&&u>1e-4&&(t=o+l/u*f,n=a+h/u*f)}s.x=t+Pt.x,s.z=n+Pt.z}function L1(){const s=new xt;s.position.set(Pt.x,Pt.y,Pt.z);const e=new Hp;function t(_,y,P,A,D,F=[],T=[0]){if(e.put("stone",Ni(P,P*1.1,A+3),_,(A-3)/2,y),e.put("stone",Ni(P*1.2,P*1.2,1.4),_,A+.7,y),D>0)e.put("roof",Xs(P*1.34,D),_,A+1.4+D/2,y),e.put("gold",new Oi(.34,8,6),_,A+1.4+D+.15,y),e.put("gold",Ni(.05,.05,2.4,5),_,A+1.4+D+1.2,y);else for(let M=0;M<10;M++){const R=M/10*Math.PI*2;e.put("stone",Ct(P*.42,1.2,.7),_+Math.sin(R)*P*1.1,A+2,y+Math.cos(R)*P*1.1,R)}for(const M of F)for(const R of T)e.put("glow",Ct(.6,1.6,.3),_+Math.sin(R)*P*1.06,M,y+Math.cos(R)*P*1.06,R);return A+1.4+D}const n=2*pc*Math.sin(Math.PI/Rr),i=[];for(let _=0;_<Rr;_++){const y=(_+.5)/Rr*Math.PI*2,P=Math.sin(y)*pc,A=Math.cos(y)*pc,D=t(P,A,3.6,15,8,[10.5],[y]);_%3===0&&i.push([P,D+2.2,A]);const F=(_+1)/Rr*Math.PI*2;if(_===Rr-1)continue;const T=Math.sin(F)*Rl,M=Math.cos(F)*Rl;e.put("stone",Ct(n+.5,10,2.4),T,3.5,M,F);for(let R=0;R<8;R++){const H=((R+.5)/8-.5)*(n-6);e.put("stone",Ct(1.4,1.2,.8),T+Math.cos(F)*H+Math.sin(F)*.8,9.1,M-Math.sin(F)*H+Math.cos(F)*.8,F)}}const r=Rl;e.put("stone",Ct(3.6,15,5.5),-4.3,6,r),e.put("stone",Ct(3.6,15,5.5),4.3,6,r),e.put("stone",Ct(5.2,6.5,5.5),0,10.25,r),e.put("stone",Ct(5.6,10,2.4),-8.9,3.5,r),e.put("stone",Ct(5.6,10,2.4),8.9,3.5,r),e.put("roof",Dr(7.2,4.5,13.4),0,13.5,r,Math.PI/2),e.put("gold",Ct(5.4,.3,.3),0,7.15,r+2.8),e.put("glow",Ct(.7,1.6,.3),-4.3,10.5,r+2.8),e.put("glow",Ct(.7,1.6,.3),4.3,10.5,r+2.8),e.put("stone",Ct(30,15,16),0,6.5,-2),e.put("roof",Dr(17.4,8.5,31.5),0,14,-2,Math.PI/2),e.put("dark",Ct(3.2,5.2,.4),0,2.6,6.05),e.put("gold",Ct(3.8,.3,.5),0,5.4,6.05);for(const _ of[-11,-7,7,11])e.put("glow",Ct(1.1,3,.3),_,8.2,6.05);e.put("glow",Ni(1.5,1.5,.3,20),0,10.2,6.05,0,Math.PI/2),e.put("stone",Ct(16,30,14),0,13,-14),e.put("roof",Xs(11.8,9.5,4),0,28+4.75,-14,Math.PI/4,0,0,1,1,.9);for(const _ of[-4,0,4])for(const y of[21.5,25])e.put("glow",Ct(.9,1.9,.3),_,y,-6.9);for(const _ of[-1,1])for(const y of[-1,1])e.put("stone",Ni(1.7,1.7,11),_*8,26,-14+y*7),e.put("roof",Xs(2.4,6.5),_*8,31.5+3.25,-14+y*7),e.put("gold",new Oi(.25,8,6),_*8,38.1,-14+y*7);const o=[0,Math.PI/2,Math.PI,-Math.PI/2],a=t(0,-14,4.2,54,21,[40,47.5],o);i.push([0,a+2.4,-14]),t(-19,-6,4,30,11,[18,25],[.4,-1.2]),t(19,-12,3.6,37,12.5,[22,31],[.3,1.4]),t(13,9,3,20,9,[14],[.3]),t(-13,10,2.7,17,8,[12],[-.3]),t(0,-28,5.2,22,0,[15],[Math.PI]),e.put("stone",Ct(10,12,18),-26,5,8),e.put("roof",Dr(11.4,6,19),-26,11,8),e.put("roof",Xs(1.3,7,8),-26,20,14),e.put("stone",Ni(1,1,2.5,8),-26,16.2,14);for(const _ of[3,8,13])e.put("glow",Ct(.3,2.6,.9),-20.95,6.5,_);e.put("glow",Ni(1.1,1.1,.3,16),-26,8.5,17.05,0,Math.PI/2);for(const[_,y,P]of[[24,16,.3],[28,4,-.2],[14,25,-.4],[-12,25,.5]])e.put("plaster",Ct(7,5.5,6),_,2.25,y,P),e.put("tile",Dr(7.8,3.6,6.8),_,5,y,P),e.put("dark",Ct(1.2,2.2,.3),_+Math.sin(P)*3.02,1.1,y+Math.cos(P)*3.02,P);const c=new bt({color:10985102,roughness:.92});c.onBeforeCompile=_=>{Op(_),_.fragmentShader=_.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      {
        float cy = vWPos.y / 0.75;
        float course = floor(cy);
        float u = (vWPos.x * 0.8 + vWPos.z * 0.6) / 1.6 + mod(course, 2.0) * 0.5;
        float rnd = fract(sin(dot(vec2(floor(u), course), vec2(12.9898, 78.233))) * 43758.5453);
        float mortar = min(smoothstep(0.0, 0.07, fract(cy)), smoothstep(0.0, 0.05, fract(u)));
        float k = 1.0 - smoothstep(0.12, 0.55, fwidth(cy));
        diffuseColor.rgb *= mix(1.0, (0.88 + 0.18 * rnd) * mix(0.68, 1.0, mortar), k);
        diffuseColor.rgb *= 0.86 + 0.14 * smoothstep(${Pt.y.toFixed(1)}, ${(Pt.y+30).toFixed(1)}, vWPos.y);
      }
      `)};const l=new bt({color:4154006,roughness:.6,metalness:.1}),h=new bt({color:14726229,roughness:.3,metalness:1}),u=new bt({color:2763322,emissive:16762222,emissiveIntensity:1.6}),f=new bt({color:3810840,roughness:.8}),d=new bt({color:16183524,roughness:.9}),m=new bt({color:14710319,roughness:.75});for(const[_,y]of Object.entries({stone:c,roof:l,gold:h,glow:u,dark:f,plaster:d,tile:m})){const P=e.mesh(_,y,{cast:_!=="glow"});P&&s.add(P)}const v=new bt({color:11542068,roughness:.8,side:rn});v.onBeforeCompile=_=>{_.uniforms.uTime=Jn,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z += sin(position.x * 1.8 - uTime * 4.5) * 0.14 * position.x;
transformed.y += sin(position.x * 1.3 - uTime * 3.2) * 0.05 * position.x;`)};const g=new Ri(4.2,2.2,12,2);g.translate(2.1,0,0);for(const[_,y,P]of i){const A=new ct(g,v);A.position.set(_,y-.4,P),A.rotation.y=-.5,s.add(A)}const p=Bp(),x=new bt({map:p,roughness:.85,side:rn});for(const _ of[-4.3,4.3]){const y=new ct(new Ri(2.2,3.3),x);y.position.set(_,7.2,r+2.82),s.add(y)}return s}function D1(){const s=new xt,e=new Hp,t=Ci(2024),n=[];function i(p,x,_,y=8,P=4.6,A=6.5,D="tile"){const F=Mt(p,x);e.put("plaster",Ct(y,P+2.5,A),p,F+P/2-1.25,x,_),e.put(D,Dr(A+1,A*.55,y+.9),p,F+P,x,_+Math.PI/2);const T=Math.sin(_),M=Math.cos(_),R=Math.cos(_),H=-Math.sin(_);e.put("wood",Ct(1.1,2.1,.25),p+T*(A/2+.03),F+1.05,x+M*(A/2+.03),_);for(const G of[-y*.3,y*.3])e.put("window",Ct(.9,1,.2),p+T*(A/2+.03)+R*G,F+2.6,x+M*(A/2+.03)+H*G,_),e.put("window",Ct(.9,1,.2),p-T*(A/2+.03)+R*G,F+2.6,x-M*(A/2+.03)+H*G,_);e.put("plaster",Ct(.8,2.2,.8),p+R*y*.28,F+P+A*.4,x+H*y*.28,_),n.push([p,x,Math.max(y,A)*.55])}const r=$o,o=[];let a=0;for(;o.length<17&&a++<400;){const p=t()*Math.PI*2,x=16+t()*52,_=r.x+Math.cos(p)*x,y=r.z+Math.sin(p)*x;if(o.some(([A,D])=>Math.hypot(A-_,D-y)<14))continue;o.push([_,y]);const P=Math.round(t()*4)*(Math.PI/2)+(t()-.5)*.5;i(_,y,P,7+t()*4,4.2+t()*1.6,6+t()*1.5,t()<.8?"tile":"tileDark")}{const p=r.x,x=r.z,_=Mt(p,x);e.put("plaster",Ct(9,10,16),p,_+3.5,x),e.put("tile",Dr(10,5,17),p,_+8.5,x),e.put("plaster",Ct(5,22,5),p,_+9.5,x+10),e.put("tileDark",Xs(4.4,8,4),p,_+24.5,x+10,Math.PI/4),e.put("window",Ct(1,2,.2),p,_+16.5,x+12.55),e.put("wood",Ct(1.8,3,.3),p,_+1.5,x+12.55),e.put("plaster",Ni(4,4,7,16),p+12,_+2.5,x+2),e.put("plaster",new Oi(4,16,8,0,Math.PI*2,0,Math.PI/2),p+12,_+6,x+2),n.push([p,x,8.5],[p,x+10,4],[p+12,x+2,4.6])}{const p=r.x+34,x=r.z-18,_=Mt(p,x);e.put("plaster",Ct(3.6,16,3.6),p,_+6.5,x),e.put("tile",Xs(3.2,6,4),p,_+17.5,x,Math.PI/4),n.push([p,x,2.8])}for(const[p,x,_]of[[70,62,.4],[86,70,2],[118,-18,-.5],[-190,30,.9],[-118,100,2.6],[-104,108,.4],[60,-40,1.2]])i(p,x,_,8+t()*3,4.6,6.5);const c={x:218,z:-48},l=Mt(c.x,c.z);e.put("plaster",Ni(2.3,3.4,13,16),c.x,l+5.5,c.z),e.put("tileDark",Xs(2.9,3.4,16),c.x,l+13.7,c.z),e.put("wood",Ct(1.2,2.2,.3),c.x-2.2,l+1.1,c.z+2.4,-.75),n.push([c.x,c.z,3.8]);const h={plaster:new bt({color:16446954,roughness:.92}),tile:new bt({color:15498028,roughness:.75}),tileDark:new bt({color:12077098,roughness:.75}),wood:new bt({color:7029286,roughness:.85}),window:new bt({color:2901096,roughness:.25,metalness:.3})};for(const[p,x]of Object.entries(h)){const _=e.mesh(p,x);_&&s.add(_)}const u=new xt,f=new U(-.68,0,.73).normalize();u.position.set(c.x+f.x*2.9,l+11.6,c.z+f.z*2.9),u.rotation.y=Math.atan2(f.x,f.z);const d=new xt;u.add(d);const m=new bt({color:16775920,roughness:.9,side:rn}),v=new bt({color:12077098,roughness:.8});for(let p=0;p<4;p++){const x=new xt;x.rotation.z=p*Math.PI/2;const _=new ct(Ct(.22,9.5,.22),v);_.position.y=4.75;const y=new ct(Ct(1.9,7.2,.06),m);y.position.set(.95,5.6,.05),y.rotation.y=.12,_.castShadow=y.castShadow=!0,x.add(_,y),d.add(x)}const g=new ct(Ni(.45,.45,1.2,10),v);return g.rotation.x=Math.PI/2,g.position.z=-.4,u.add(g),s.add(u),{group:s,obstacles:n,update(p){d.rotation.z-=p*.55}}}function Cl(s,e,t){s.onBeforeCompile=n=>{n.uniforms.uTime=Jn,n.uniforms.uPlayerPos=kp,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform vec3 uPlayerPos;`).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 ip = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          float fd = distance(ip.xz, uPlayerPos.xz);
          transformed *= 1.0 - smoothstep(${(e*.72).toFixed(1)}, ${(e*.97).toFixed(1)}, fd);
          float sway = sin(uTime * 1.7 + ip.x * 0.31 + ip.z * 0.27) + 0.5 * sin(uTime * 2.9 + ip.x * 0.83 - ip.z * 0.61);
          float bend = position.y * position.y * ${t.toFixed(3)};
          transformed.x += sway * bend;
          transformed.z += cos(uTime * 1.3 + ip.z * 0.4) * bend * 0.6;
        #endif
        `)}}function pd(s,e,t){const n=new Re,i=new U,r=new Se,o=new Map;for(let a=0;a<e.count;a++){e.getMatrixAt(a,n),i.setFromMatrixPosition(n);const c=Math.floor(i.x/t)+","+Math.floor(i.z/t);o.has(c)||o.set(c,[]),o.get(c).push(a)}for(const a of o.values()){const c=new ts(e.geometry,e.material,a.length);a.forEach((l,h)=>{e.getMatrixAt(l,n),c.setMatrixAt(h,n),e.instanceColor&&(e.getColorAt(l,r),c.setColorAt(h,r))}),c.castShadow=e.castShadow,c.receiveShadow=e.receiveShadow,c.computeBoundingSphere(),c.frustumCulled=!0,s.add(c)}}class md{constructor(e,t,n){this.count=e,this.S=t*2;const i=Ci(n);this.base=new Float32Array(e*2),this.rnd=new Float32Array(e*3);for(let r=0;r<e;r++)this.base[r*2]=i()*this.S,this.base[r*2+1]=i()*this.S,this.rnd[r*3]=i(),this.rnd[r*3+1]=i(),this.rnd[r*3+2]=i();this.cx=new Int32Array(e).fill(1e9),this.cz=new Int32Array(e).fill(1e9)}update(e,t,n){const i=this.S;let r=!1;for(let o=0;o<this.count;o++){const a=this.base[o*2],c=this.base[o*2+1],l=Math.round((e-a)/i),h=Math.round((t-c)/i);(l!==this.cx[o]||h!==this.cz[o])&&(this.cx[o]=l,this.cz[o]=h,n(o,a+l*i,c+h*i,this.rnd[o*3],this.rnd[o*3+1],this.rnd[o*3+2]),r=!0)}return r}}function N1(){const s=Ci(5),e=[],t=[],n=[],i=7;for(let o=0;o<i;o++){const a=s()*Math.PI*2,c=(s()-.5)*.6,l=(s()-.5)*.6,h=.022+s()*.018,u=.26+s()*.3,f=.06+s()*.16,d=Math.cos(a),m=Math.sin(a),v=-m,g=d,p=(T,M)=>{const R=h*(1-M*.75)*T,H=f*M*M;return[c+d*R+v*H,u*M,l+m*R+g*H]},x=p(-1,0),_=p(1,0),y=p(-1,.55),P=p(1,.55),A=[c+v*f,u,l+g*f],D=[x,_,P,x,P,y,y,P,A],F=[.45,.45,.85,.45,.85,.85,.85,.85,1.2];D.forEach((T,M)=>{e.push(...T),n.push(0,1,0);const R=F[M];t.push(R,R,R*.9)})}const r=new Wt;return r.setAttribute("position",new tt(e,3)),r.setAttribute("normal",new tt(n,3)),r.setAttribute("color",new tt(t,3)),r}function U1(){const s=[];for(let i=0;i<6;i++){const r=new jo(.075,5);r.scale(.72,1.25,1),r.translate(0,.09,0),r.rotateX(-Math.PI/2+.45),r.rotateY(i/6*Math.PI*2),$r(r,1,1,1),s.push(r.toNonIndexed())}const t=new Oi(.04,6,4);t.translate(0,.015,0),$r(t,1,.72,.1),s.push(t.toNonIndexed());const n=Oc(s,!1);return n.translate(0,.44,0),n.deleteAttribute("uv"),n}function F1(){const s=[],e=new Hi(.16,.3,2.4,6);e.translate(0,1.2,0),s.push($r(e,.2,.12,.07));const t=[[2.1,3.4,3.4],[1.6,3,5.3],[1.05,2.6,7]];for(const[n,i,r]of t){const o=new oa(n,i,8);o.translate(0,r,0),s.push($r(o,.035,.2,.085,(a,c)=>.6+.9*((c-(r-i/2))/i)))}return Oc(s.map(n=>n.toNonIndexed()),!1)}function k1(){const s=Ci(77),e=[],t=new Hi(.22,.42,3,7);t.translate(0,1.5,0),e.push($r(t,.24,.14,.08));const n=[[0,5,0,2.5],[1.6,4.3,.4,1.8],[-1.5,4.4,-.5,1.9],[.3,4.2,1.6,1.7],[-.2,4.3,-1.7,1.7],[.2,6.4,-.1,1.6]];for(const[i,r,o,a]of n){const c=new Oi(a,7,5);c.scale(1+(s()-.5)*.2,.85,1+(s()-.5)*.2),c.rotateY(s()*3);{const l=c.attributes.position,h=c.attributes.normal;for(let u=0;u<l.count;u++){const f=Math.hypot(l.getX(u),l.getY(u),l.getZ(u))||1;h.setXYZ(u,l.getX(u)/f,l.getY(u)/f,l.getZ(u)/f)}}c.translate(i,r,o),e.push($r(c,.07,.25,.05,(l,h)=>.45+1*Math.min(1,Math.max(0,(h-2.6)/5))))}return Oc(e.map(i=>i.index?i.toNonIndexed():i),!1)}function O1(){const s=Ci(31),e=new vu(1,1),t=e.attributes.position,n=new Map;for(let i=0;i<t.count;i++){const r=`${t.getX(i).toFixed(3)},${t.getY(i).toFixed(3)},${t.getZ(i).toFixed(3)}`;n.has(r)||n.set(r,.75+s()*.5);const o=n.get(r);t.setXYZ(i,t.getX(i)*o,t.getY(i)*o*.7,t.getZ(i)*o)}return e.computeVertexNormals(),e}function B1(s,e=[]){const t=new Bt,n=new Se,i=(M,R,H)=>e.some(([G,Y,Q])=>Math.hypot(M-G,R-Y)<Q+H),r=(M,R)=>Math.hypot(M-Ti.x,R-Ti.z),o=(M,R)=>Math.hypot(M-Pt.x,R-Pt.z);{const M=Ci(4242),R=new bt({vertexColors:!0,roughness:.95}),H=new bt({vertexColors:!0,roughness:.95}),G=2800,Y=850,Q=new ts(F1(),R,G),z=new ts(k1(),H,Y);let W=0,V=0,K=0;for(;(W<G||V<Y)&&K++<2e5;){const se=M()*Math.PI*2,ce=45+Math.pow(M(),.7)*1250,de=Math.cos(se)*ce,fe=Math.sin(se)*ce,k=Mt(de,fe);if(k<1.2||k>205||o(de,fe)<150||r(de,fe)<118||uc(de,fe)<7||ec(de,fe)!==0||i(de,fe,6)||Math.hypot(de-38,fe+92)<48||Math.hypot(de-2,fe-34)<30||Math.hypot(de-$o.x,fe-$o.z)<70&&M()<.8||ud(de,fe)>.75)continue;const j=oi(de*.0032+20,fe*.0032-14);if(ce>430||k>22){if(j<-.15&&M()>.12||W>=G)continue;const J=1+M()*1.3;t.position.set(de,k-.3,fe),t.rotation.set(0,M()*6.28,0),t.scale.set(J,J*(.9+M()*.5),J),t.updateMatrix(),Q.setMatrixAt(W,t.matrix),Q.setColorAt(W,n.setRGB(.8+M()*.5,.85+M()*.4,.8+M()*.4)),W++}else{if(j<.25&&M()>.1||V>=Y)continue;const J=.8+M()*.9;t.position.set(de,k-.2,fe),t.rotation.set(0,M()*6.28,0),t.scale.set(J,J*(.85+M()*.35),J),t.updateMatrix(),z.setMatrixAt(V,t.matrix),z.setColorAt(V,n.setRGB(.8+M()*.45,.9+M()*.3,.75+M()*.5)),V++}}Q.count=W,z.count=V;for(const se of[Q,z])se.castShadow=!1,se.receiveShadow=!0,pd(s,se,140)}{const M=Ci(909),R=new bt({color:10129539,roughness:1,flatShading:!0}),H=new ts(O1(),R,220);let G=0,Y=0;for(;G<220&&Y++<5e3;){let Q,z;if(G<120){const K=M()*Math.PI*2,se=62+M()*125;Q=Pt.x+Math.cos(K)*se,z=Pt.z+Math.sin(K)*se}else{const K=M()*Math.PI*2,se=30+M()*700;Q=Math.cos(K)*se,z=Math.sin(K)*se}if(uc(Q,z)<5||ec(Q,z)!==0||i(Q,z,3))continue;const W=Mt(Q,z);if(W<.3)continue;const V=.5+Math.pow(M(),2)*3.2;t.position.set(Q,W-V*.25,z),t.rotation.set(M()*.5,M()*6.28,M()*.5),t.scale.set(V*(.8+M()*.6),V,V*(.8+M()*.6)),t.updateMatrix(),H.setMatrixAt(G++,t.matrix)}H.count=G,H.receiveShadow=!0,pd(s,H,140)}const a=54,c=15e3,l=new No({vertexColors:!0,side:rn});Cl(l,a,.45);const h=new ts(N1(),l,c);h.frustumCulled=!1,h.receiveShadow=!0,h.layers.set(1),s.add(h);const u=new md(c,a,11),f=(M,R,H)=>H>.75&&H<150&&o(M,R)>57&&uc(M,R)>2.7&&!i(M,R,.3)&&ud(M,R)<.42,d=(M,R,H,G,Y,Q)=>{const z=Mt(R,H),W=ec(R,H);let V=f(R,H,z)&&W!==1?1:0,K=.8+Y*.9;if(W===2)n.setRGB(.62+Q*.15,.44+Q*.1,.12),K*=1.5;else if(W===3)n.setRGB(.18+Q*.06,.42,.07);else{const ce=.5+.5*oi(R*.02+3,H*.02-9)*.6+(Q-.5)*.5;n.setRGB(.06+.13*ce,.21+.17*ce,.035+.04*ce)}const se=(1.65+G*1.35)*V;t.position.set(R,z-.03,H),t.rotation.set(0,G*6.28,0),t.scale.set(se,K*V,se),t.updateMatrix(),h.setMatrixAt(M,t.matrix),h.setColorAt(M,n)},m=58,v=3400,g=new No({vertexColors:!0,side:rn}),p=new No({color:3967530});Cl(g,m,.16),Cl(p,m,.16);const x=new Hi(.008,.012,.44,4);x.translate(0,.22,0);const _=new ts(U1(),g,v),y=new ts(x,p,v);y.instanceMatrix=_.instanceMatrix;for(const M of[_,y])M.frustumCulled=!1,M.receiveShadow=!0,M.layers.set(1),s.add(M);const P=new md(v,m,23),A=[14180479,12066614,15919832,9067460,14716974,12066614,15919832,15120578].map(M=>new Se(M)),D=(M,R,H,G,Y,Q)=>{const z=Mt(R,H),W=oi(R*.018+3,H*.018-7)*.7+oi(R*.004,H*.004)*.5,K=f(R,H,z)&&ec(R,H)===0&&(W>-.3||Math.hypot(R-38,H+92)<40)?.45+G*.4:0;t.position.set(R,z-.02,H),t.rotation.set((Y-.5)*.3,G*6.28,(Q-.5)*.3),t.scale.set(K,K*(.8+Y*.7),K),t.updateMatrix(),_.setMatrixAt(M,t.matrix);const se=Math.floor(((oi(R*.03+50,H*.03)+1)*.5+Q*.45)*A.length)%A.length;_.setColorAt(M,A[se])};let F=1e9,T=1e9;return{update(M,R){Math.hypot(M-F,R-T)<1.5||(F=M,T=R,u.update(M,R,d)&&(h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0),P.update(M,R,D)&&(_.instanceMatrix.needsUpdate=!0,_.instanceColor.needsUpdate=!0))}}}function z1(s,e,t,n=34){const i=new xt;i.rotation.order="YXZ";const r=new xt;i.add(r),r.add(s);const o=new bt({map:e,normalMap:t,roughness:.5,metalness:.25,color:12170436}),a=[];let c=null;s.traverse(P=>{P.isMesh&&(P.isSkinnedMesh?(c=P,P.material=o,P.castShadow=!0,P.frustumCulled=!1):P.visible=!1),P.isBone&&a.push(P)}),s.updateMatrixWorld(!0);const l=new ti;c&&l.expandByObject(c);const h=l.getSize(new U),u=l.getCenter(new U),f=n/Math.max(h.x,h.z);s.scale.multiplyScalar(f),s.position.set(-u.x*f,-u.y*f,-u.z*f);const d=a.find(P=>/head/i.test(P.name))||a.find(P=>/jaw|neck/i.test(P.name))||a[a.length-1],m=new U;d&&(r.updateMatrixWorld(!0),d.getWorldPosition(m),r.rotation.y=-Math.atan2(m.x,m.z));const v=Math.min(h.x,h.z)*f/2,g=new kc(s);s.animations[0]&&g.clipAction(s.animations[0]).play();let p=0;const x={x:20,z:-250,rx:290,rz:215};let _=1.2;const y=new U;return{root:i,bodyRadius:v,boneNames:a.map(P=>P.name),mouth(){return i.updateMatrixWorld(!0),d?d.getWorldPosition(y):y.copy(i.position)},animate(P,A=2.3){const D=Math.min(.1,Math.max(0,P-p));return p=P,g.update(D*(A/2.3)),Math.sin(P*A)},update(P,A){_+=P*.085;const D=x.x+Math.cos(_)*x.rx,F=x.z+Math.sin(_)*x.rz,T=128+Math.sin(_*2+.6)*20+Math.sin(A*.7)*2.5;i.position.set(D,T,F);const M=-Math.sin(_)*x.rx,R=Math.cos(_)*x.rz;i.rotation.y=Math.atan2(M,R),i.rotation.x=-Math.cos(_*2+.6)*.1,i.rotation.z=-.3+Math.sin(A*.5)*.05,this.animate(A)}}}class H1 extends fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new q1(t)}),this.register(function(t){return new j1(t)}),this.register(function(t){return new nw(t)}),this.register(function(t){return new iw(t)}),this.register(function(t){return new sw(t)}),this.register(function(t){return new K1(t)}),this.register(function(t){return new Z1(t)}),this.register(function(t){return new J1(t)}),this.register(function(t){return new $1(t)}),this.register(function(t){return new X1(t)}),this.register(function(t){return new Q1(t)}),this.register(function(t){return new Y1(t)}),this.register(function(t){return new tw(t)}),this.register(function(t){return new ew(t)}),this.register(function(t){return new G1(t)}),this.register(function(t){return new rw(t)}),this.register(function(t){return new ow(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=js.extractUrlBase(e);o=js.resolveURL(l,this.path)}else o=js.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ca(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Vp){try{o[At.KHR_BINARY_GLTF]=new aw(e)}catch(u){i&&i(u);return}r=JSON.parse(o[At.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new yw(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case At.KHR_MATERIALS_UNLIT:o[u]=new W1;break;case At.KHR_DRACO_MESH_COMPRESSION:o[u]=new cw(r,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:o[u]=new lw;break;case At.KHR_MESH_QUANTIZATION:o[u]=new hw;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function V1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class G1{constructor(e){this.parser=e,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new Se(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Bn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Fc(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Jo(h),l.distance=u;break;case"spot":l=new Mu(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,es(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class W1{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return Xn}extendParams(e,t,n){const i=[];e.color=new Se(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Bn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,mt))}return Promise.all(i)}}class X1{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class q1{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(a,a)}return Promise.all(r)}}class j1{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Y1{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class K1{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Bn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Z1{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class J1{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(a[0],a[1],a[2],Bn),Promise.all(r)}}class $1{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Q1{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(a[0],a[1],a[2],Bn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,mt)),Promise.all(r)}}class ew{constructor(e){this.parser=e,this.name=At.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class tw{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class nw{constructor(e){this.parser=e,this.name=At.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class iw{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class sw{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class rw{constructor(e){this.name=At.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class ow{constructor(e){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==si.TRIANGLES&&l.mode!==si.TRIANGLE_STRIP&&l.mode!==si.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const m of u){const v=new Re,g=new U,p=new Yt,x=new U(1,1,1),_=new ts(m.geometry,m.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&x.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,v.compose(g,p,x));for(const y in c)if(y==="_COLOR_0"){const P=c[y];_.instanceColor=new Nh(P.array,P.itemSize,P.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);Bt.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Vp="glTF",bo=12,gd={JSON:1313821514,BIN:5130562};class aw{constructor(e){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,bo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-bo,r=new DataView(e,bo);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===gd.JSON){const l=new Uint8Array(e,bo+o,a);this.content=n.decode(l)}else if(c===gd.BIN){const l=bo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class cw{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=Bh[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=Bh[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Hr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const m in d.attributes){const v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}u(d)},a,l,Bn,f)})})}}class lw{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class hw{constructor(){this.name=At.KHR_MESH_QUANTIZATION}}class Gp extends aa{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,v=m-l,g=-2*d+3*f,p=d-f,x=1-g,_=p-f+u;for(let y=0;y!==a;y++){const P=o[v+y+a],A=o[v+y+c]*h,D=o[m+y+a],F=o[m+y]*h;r[y]=x*P+_*A+g*D+p*F}return r}}const uw=new Yt;class fw extends Gp{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return uw.fromArray(r).normalize().toArray(r),r}}const si={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vd={9728:On,9729:Sn,9984:jd,9985:sc,9986:To,9987:Kn},_d={33071:Gn,33648:_c,10497:Fn},Pl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dw={CUBICSPLINE:void 0,LINEAR:Go,STEP:Vo},Il={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pw(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),s.DefaultMaterial}function Bs(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function es(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function mw(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function gw(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vw(s){let e;const t=s.extensions&&s.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ll(t.attributes):e=s.indices+":"+Ll(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ll(s.targets[n]);return e}function Ll(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function zh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _w(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const xw=new Re;class yw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new V1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Uc(this.options.manager):this.textureLoader=new YM(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ca(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Bs(r,a,i),es(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(js.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Pl[i.type],a=Hr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new an(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Pl[i.type],l=Hr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let v,g;if(d&&d!==u){const p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let _=t.cache.get(x);_||(v=new l(a,p*d,i.count*d/h),_=new qy(v,d/h),t.cache.add(x,_)),g=new uu(_,c,f%d/h,m)}else a===null?v=new l(i.count*c):v=new l(a,f,i.count*c),g=new an(v,c,m);if(i.sparse!==void 0){const p=Pl.SCALAR,x=Hr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,P=new x(o[1],_,i.sparse.count*p),A=new l(o[2],y,i.sparse.count*c);a!==null&&(g=new an(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let D=0,F=P.length;D<F;D++){const T=P[D];if(g.setX(T,A[D*c]),c>=2&&g.setY(T,A[D*c+1]),c>=3&&g.setZ(T,A[D*c+2]),c>=4&&g.setW(T,A[D*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=vd[f.magFilter]||Sn,h.minFilter=vd[f.minFilter]||Kn,h.wrapS=_d[f.wrapS]||Fn,h.wrapT=_d[f.wrapT]||Fn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==On&&h.minFilter!==Sn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(v){const g=new mn(v);g.needsUpdate=!0,f(g)}),t.load(js.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),es(u,o),u.userData.mimeType=o.mimeType||_w(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[At.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Mp,hi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new qo,hi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return bt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[At.KHR_MATERIALS_UNLIT]){const u=i[At.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Se(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Bn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=rn);const h=r.alphaMode||Il.OPAQUE;if(h===Il.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Il.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Xn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Xn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Xn){const u=r.emissiveFactor;a.emissive=new Se().setRGB(u[0],u[1],u[2],Bn)}return r.emissiveTexture!==void 0&&o!==Xn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,mt)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),es(u,r),t.associations.set(u,{materials:e}),r.extensions&&Bs(i,u,r),u})}createUniqueName(e){const t=Lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return xd(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=vw(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[At.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=xd(new Wt,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?pw(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const v=h[d],g=o[d];let p;const x=l[d];if(g.mode===si.TRIANGLES||g.mode===si.TRIANGLE_STRIP||g.mode===si.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Dc(v,x):new ct(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===si.TRIANGLE_STRIP?p.geometry=dd(p.geometry,ip):g.mode===si.TRIANGLE_FAN&&(p.geometry=dd(p.geometry,Ph));else if(g.mode===si.LINES)p=new yp(v,x);else if(g.mode===si.LINE_STRIP)p=new ra(v,x);else if(g.mode===si.LINE_LOOP)p=new Zy(v,x);else if(g.mode===si.POINTS)p=new wp(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&gw(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),es(p,r),g.extensions&&Bs(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Bs(i,u[0],r),u[0];const f=new xt;r.extensions&&Bs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new gn(jt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ia(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),es(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new Re;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ro(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],m=i.samplers[d.sampler],v=d.target,g=v.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let x=0,_=f.length;x<_;x++){const y=f[x],P=d[x],A=m[x],D=v[x],F=g[x];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const T=n._createAnimationTracks(y,P,A,D,F);if(T)for(let M=0;M<T.length;M++)p.push(T[M])}return new hs(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,xw)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Xo:l.length>1?h=new xt:l.length===1?h=l[0]:h=new Bt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),es(h,r),r.extensions&&Bs(n,h,r),r.matrix!==void 0){const u=new Re;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new xt;n.name&&(r.name=i.createUniqueName(n.name)),es(r,n),n.extensions&&Bs(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof hi||f instanceof mn)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];xs[r.path]===xs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(xs[r.path]){case xs.weights:l=Qs;break;case xs.rotation:l=cs;break;case xs.position:case xs.scale:l=ls;break;default:switch(n.itemSize){case 1:l=Qs;break;case 2:case 3:default:l=ls;break}break}const h=i.interpolation!==void 0?dw[i.interpolation]:Go,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const m=new l(c[f]+"."+xs[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=zh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof cs?fw:Gp;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Mw(s,e,t){const n=e.attributes,i=new ti;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){const h=zh(Hr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new U,c=new U;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const v=zh(Hr[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new zi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function xd(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Bh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return at.workingColorSpace!==Bn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),es(s,e),Mw(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?mw(s,e.targets,t):s})}function ha(s){const e=new Map,t=new Map,n=s.clone();return Wp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Wp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Wp(s.children[n],e.children[n],t)}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var ai=Uint8Array,Nr=Uint16Array,ww=Int32Array,Xp=new ai([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),qp=new ai([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),bw=new ai([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),jp=function(s,e){for(var t=new Nr(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new ww(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},Yp=jp(Xp,2),Kp=Yp.b,Sw=Yp.r;Kp[28]=258,Sw[258]=28;var Tw=jp(qp,0),Aw=Tw.b,Hh=new Nr(32768);for(var Jt=0;Jt<32768;++Jt){var ys=(Jt&43690)>>1|(Jt&21845)<<1;ys=(ys&52428)>>2|(ys&13107)<<2,ys=(ys&61680)>>4|(ys&3855)<<4,Hh[Jt]=((ys&65280)>>8|(ys&255)<<8)>>1}var Fo=function(s,e,t){for(var n=s.length,i=0,r=new Nr(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new Nr(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new Nr(1<<e);var c=15-e;for(i=0;i<n;++i)if(s[i])for(var l=i<<4|s[i],h=e-s[i],u=o[s[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Hh[u]>>c]=l}else for(a=new Nr(n),i=0;i<n;++i)s[i]&&(a[i]=Hh[o[s[i]-1]++]>>15-s[i]);return a},ua=new ai(288);for(var Jt=0;Jt<144;++Jt)ua[Jt]=8;for(var Jt=144;Jt<256;++Jt)ua[Jt]=9;for(var Jt=256;Jt<280;++Jt)ua[Jt]=7;for(var Jt=280;Jt<288;++Jt)ua[Jt]=8;var Zp=new ai(32);for(var Jt=0;Jt<32;++Jt)Zp[Jt]=5;var Ew=Fo(ua,9,1),Rw=Fo(Zp,5,1),Dl=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},xi=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},Nl=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},Cw=function(s){return(s+7)/8|0},Pw=function(s,e,t){return(t==null||t>s.length)&&(t=s.length),new ai(s.subarray(e,t))},Iw=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Mi=function(s,e,t){var n=new Error(e||Iw[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,Mi),!t)throw n;return n},Lw=function(s,e,t,n){var i=s.length,r=0;if(!i||e.f&&!e.l)return t||new ai(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new ai(i*3));var l=function(We){var oe=t.length;if(We>oe){var ge=new ai(Math.max(oe*2,We));ge.set(t),t=ge}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,m=e.d,v=e.m,g=e.n,p=i*8;do{if(!d){h=xi(s,u,1);var x=xi(s,u+1,3);if(u+=3,x)if(x==1)d=Ew,m=Rw,v=9,g=5;else if(x==2){var A=xi(s,u,31)+257,D=xi(s,u+10,15)+4,F=A+xi(s,u+5,31)+1;u+=14;for(var T=new ai(F),M=new ai(19),R=0;R<D;++R)M[bw[R]]=xi(s,u+R*3,7);u+=D*3;for(var H=Dl(M),G=(1<<H)-1,Y=Fo(M,H,1),R=0;R<F;){var Q=Y[xi(s,u,G)];u+=Q&15;var _=Q>>4;if(_<16)T[R++]=_;else{var z=0,W=0;for(_==16?(W=3+xi(s,u,3),u+=2,z=T[R-1]):_==17?(W=3+xi(s,u,7),u+=3):_==18&&(W=11+xi(s,u,127),u+=7);W--;)T[R++]=z}}var V=T.subarray(0,A),K=T.subarray(A);v=Dl(V),g=Dl(K),d=Fo(V,v,1),m=Fo(K,g,1)}else Mi(1);else{var _=Cw(u)+4,y=s[_-4]|s[_-3]<<8,P=_+y;if(P>i){c&&Mi(0);break}a&&l(f+y),t.set(s.subarray(_,P),f),e.b=f+=y,e.p=u=P*8,e.f=h;continue}if(u>p){c&&Mi(0);break}}a&&l(f+131072);for(var se=(1<<v)-1,ce=(1<<g)-1,de=u;;de=u){var z=d[Nl(s,u)&se],fe=z>>4;if(u+=z&15,u>p){c&&Mi(0);break}if(z||Mi(2),fe<256)t[f++]=fe;else if(fe==256){de=u,d=null;break}else{var k=fe-254;if(fe>264){var R=fe-257,j=Xp[R];k=xi(s,u,(1<<j)-1)+Kp[R],u+=j}var $=m[Nl(s,u)&ce],J=$>>4;$||Mi(3),u+=$&15;var K=Aw[J];if(J>3){var j=qp[J];K+=Nl(s,u)&(1<<j)-1,u+=j}if(u>p){c&&Mi(0);break}a&&l(f+131072);var ae=f+k;if(f<K){var we=r-K,Ce=Math.min(K,ae);for(we+f<0&&Mi(3);f<Ce;++f)t[f]=n[we+f]}for(;f<ae;++f)t[f]=t[f-K]}}e.l=d,e.p=de,e.b=f,e.f=h,d&&(h=1,e.m=v,e.d=m,e.n=g)}while(!h);return f!=t.length&&o?Pw(t,0,f):t.subarray(0,f)},Dw=new ai(0),Nw=function(s,e){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&Mi(6,"invalid zlib data"),(s[1]>>5&1)==1&&Mi(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};function Uw(s,e){return Lw(s.subarray(Nw(s),-4),{i:2},e,e)}var Fw=typeof TextDecoder<"u"&&new TextDecoder,kw=0;try{Fw.decode(Dw,{stream:!0}),kw=1}catch{}function Jp(s,e,t){const n=t.length-s-1;if(e>=t[n])return n-1;if(e<=t[s])return s;let i=s,r=n,o=Math.floor((i+r)/2);for(;e<t[o]||e>=t[o+1];)e<t[o]?r=o:i=o,o=Math.floor((i+r)/2);return o}function Ow(s,e,t,n){const i=[],r=[],o=[];i[0]=1;for(let a=1;a<=t;++a){r[a]=e-n[s+1-a],o[a]=n[s+a]-e;let c=0;for(let l=0;l<a;++l){const h=o[l+1],u=r[a-l],f=i[l]/(h+u);i[l]=c+h*f,c=u*f}i[a]=c}return i}function Bw(s,e,t,n){const i=Jp(s,n,e),r=Ow(i,n,s,e),o=new St(0,0,0,0);for(let a=0;a<=s;++a){const c=t[i-s+a],l=r[a],h=c.w*l;o.x+=c.x*h,o.y+=c.y*h,o.z+=c.z*h,o.w+=c.w*l}return o}function zw(s,e,t,n,i){const r=[];for(let u=0;u<=t;++u)r[u]=0;const o=[];for(let u=0;u<=n;++u)o[u]=r.slice(0);const a=[];for(let u=0;u<=t;++u)a[u]=r.slice(0);a[0][0]=1;const c=r.slice(0),l=r.slice(0);for(let u=1;u<=t;++u){c[u]=e-i[s+1-u],l[u]=i[s+u]-e;let f=0;for(let d=0;d<u;++d){const m=l[d+1],v=c[u-d];a[u][d]=m+v;const g=a[d][u-1]/a[u][d];a[d][u]=f+m*g,f=v*g}a[u][u]=f}for(let u=0;u<=t;++u)o[0][u]=a[u][t];for(let u=0;u<=t;++u){let f=0,d=1;const m=[];for(let v=0;v<=t;++v)m[v]=r.slice(0);m[0][0]=1;for(let v=1;v<=n;++v){let g=0;const p=u-v,x=t-v;u>=v&&(m[d][0]=m[f][0]/a[x+1][p],g=m[d][0]*a[p][x]);const _=p>=-1?1:-p,y=u-1<=x?v-1:t-u;for(let A=_;A<=y;++A)m[d][A]=(m[f][A]-m[f][A-1])/a[x+1][p+A],g+=m[d][A]*a[p+A][x];u<=x&&(m[d][v]=-m[f][v-1]/a[x+1][u],g+=m[d][v]*a[u][x]),o[v][u]=g;const P=f;f=d,d=P}}let h=t;for(let u=1;u<=n;++u){for(let f=0;f<=t;++f)o[u][f]*=h;h*=t-u}return o}function Hw(s,e,t,n,i){const r=i<s?i:s,o=[],a=Jp(s,n,e),c=zw(a,n,s,r,e),l=[];for(let h=0;h<t.length;++h){const u=t[h].clone(),f=u.w;u.x*=f,u.y*=f,u.z*=f,l[h]=u}for(let h=0;h<=r;++h){const u=l[a-s].clone().multiplyScalar(c[h][0]);for(let f=1;f<=s;++f)u.add(l[a-s+f].clone().multiplyScalar(c[h][f]));o[h]=u}for(let h=r+1;h<=i+1;++h)o[h]=new St(0,0,0);return o}function Vw(s,e){let t=1;for(let i=2;i<=s;++i)t*=i;let n=1;for(let i=2;i<=e;++i)n*=i;for(let i=2;i<=s-e;++i)n*=i;return t/n}function Gw(s){const e=s.length,t=[],n=[];for(let r=0;r<e;++r){const o=s[r];t[r]=new U(o.x,o.y,o.z),n[r]=o.w}const i=[];for(let r=0;r<e;++r){const o=t[r].clone();for(let a=1;a<=r;++a)o.sub(i[r-a].clone().multiplyScalar(Vw(r,a)*n[a]));i[r]=o.divideScalar(n[0])}return i}function Ww(s,e,t,n,i){const r=Hw(s,e,t,n,i);return Gw(r)}class Xw extends Pi{constructor(e,t,n,i,r){super();const o=t?t.length-1:0,a=n?n.length:0;this.degree=e,this.knots=t,this.controlPoints=[],this.startKnot=i||0,this.endKnot=r||o;for(let c=0;c<a;++c){const l=n[c];this.controlPoints[c]=new St(l.x,l.y,l.z,l.w)}}getPoint(e,t=new U){const n=t,i=this.knots[this.startKnot]+e*(this.knots[this.endKnot]-this.knots[this.startKnot]),r=Bw(this.degree,this.knots,this.controlPoints,i);return r.w!==1&&r.divideScalar(r.w),n.set(r.x,r.y,r.z)}getTangent(e,t=new U){const n=t,i=this.knots[0]+e*(this.knots[this.knots.length-1]-this.knots[0]),r=Ww(this.degree,this.knots,this.controlPoints,i,1);return n.copy(r[1]).normalize(),n}toJSON(){const e=super.toJSON();return e.degree=this.degree,e.knots=[...this.knots],e.controlPoints=this.controlPoints.map(t=>t.toArray()),e.startKnot=this.startKnot,e.endKnot=this.endKnot,e}fromJSON(e){return super.fromJSON(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>new St(t[0],t[1],t[2],t[3])),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}}let wt,hn,Un;class yd extends fi{constructor(e){super(e)}load(e,t,n,i){const r=this,o=r.path===""?js.extractUrlBase(e):r.path,a=new ca(this.manager);a.setPath(r.path),a.setResponseType("arraybuffer"),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(c){try{t(r.parse(c,o))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e,t){if(Jw(e))wt=new Zw().parse(e);else{const i=em(e);if(!$w(i))throw new Error("THREE.FBXLoader: Unknown format.");if(wd(i)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+wd(i));wt=new Kw().parse(i)}const n=new Uc(this.manager).setPath(this.resourcePath||t).setCrossOrigin(this.crossOrigin);return new qw(n,this.manager).parse(wt)}}class qw{constructor(e,t){this.textureLoader=e,this.manager=t}parse(){hn=this.parseConnections();const e=this.parseImages(),t=this.parseTextures(e),n=this.parseMaterials(t),i=this.parseDeformers(),r=new jw().parse(i);return this.parseScene(i,r,n),Un}parseConnections(){const e=new Map;return"Connections"in wt&&wt.Connections.connections.forEach(function(n){const i=n[0],r=n[1],o=n[2];e.has(i)||e.set(i,{parents:[],children:[]});const a={ID:r,relationship:o};e.get(i).parents.push(a),e.has(r)||e.set(r,{parents:[],children:[]});const c={ID:i,relationship:o};e.get(r).children.push(c)}),e}parseImages(){const e={},t={};if("Video"in wt.Objects){const n=wt.Objects.Video;for(const i in n){const r=n[i],o=parseInt(i);if(e[o]=r.RelativeFilename||r.Filename,"Content"in r){const a=r.Content instanceof ArrayBuffer&&r.Content.byteLength>0,c=typeof r.Content=="string"&&r.Content!=="";if(a||c){const l=this.parseImage(n[i]);t[r.RelativeFilename||r.Filename]=l}}}}for(const n in e){const i=e[n];t[i]!==void 0?e[n]=t[i]:e[n]=e[n].split("\\").pop()}return e}parseImage(e){const t=e.Content,n=e.RelativeFilename||e.Filename,i=n.slice(n.lastIndexOf(".")+1).toLowerCase();let r;switch(i){case"bmp":r="image/bmp";break;case"jpg":case"jpeg":r="image/jpeg";break;case"png":r="image/png";break;case"tif":r="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",n),r="image/tga";break;default:console.warn('FBXLoader: Image type "'+i+'" is not supported.');return}if(typeof t=="string")return"data:"+r+";base64,"+t;{const o=new Uint8Array(t);return window.URL.createObjectURL(new Blob([o],{type:r}))}}parseTextures(e){const t=new Map;if("Texture"in wt.Objects){const n=wt.Objects.Texture;for(const i in n){const r=this.parseTexture(n[i],e);t.set(parseInt(i),r)}}return t}parseTexture(e,t){const n=this.loadTexture(e,t);n.ID=e.id,n.name=e.attrName;const i=e.WrapModeU,r=e.WrapModeV,o=i!==void 0?i.value:0,a=r!==void 0?r.value:0;if(n.wrapS=o===0?Fn:Gn,n.wrapT=a===0?Fn:Gn,"Scaling"in e){const c=e.Scaling.value;n.repeat.x=c[0],n.repeat.y=c[1]}if("Translation"in e){const c=e.Translation.value;n.offset.x=c[0],n.offset.y=c[1]}return n}loadTexture(e,t){const n=new Set(["tga","tif","tiff","exr","dds","hdr","ktx2"]),i=e.FileName.split(".").pop().toLowerCase(),r=n.has(i)?this.manager.getHandler(`.${i}`):this.textureLoader;if(!r)return console.warn(`FBXLoader: ${i.toUpperCase()} loader not found, creating placeholder texture for`,e.RelativeFilename),new mn;const o=r.path;o||r.setPath(this.textureLoader.path);const a=hn.get(e.id).children;let c;a!==void 0&&a.length>0&&t[a[0].ID]!==void 0&&(c=t[a[0].ID],(c.indexOf("blob:")===0||c.indexOf("data:")===0)&&r.setPath(void 0));const l=r.load(c);return r.setPath(o),l}parseMaterials(e){const t=new Map;if("Material"in wt.Objects){const n=wt.Objects.Material;for(const i in n){const r=this.parseMaterial(n[i],e);r!==null&&t.set(parseInt(i),r)}}return t}parseMaterial(e,t){const n=e.id,i=e.attrName;let r=e.ShadingModel;if(typeof r=="object"&&(r=r.value),!hn.has(n))return null;const o=this.parseParameters(e,t,n);let a;switch(r.toLowerCase()){case"phong":a=new Do;break;case"lambert":a=new No;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',r),a=new Do;break}return a.setValues(o),a.name=i,a}parseParameters(e,t,n){const i={};e.BumpFactor&&(i.bumpScale=e.BumpFactor.value),e.Diffuse?i.color=at.toWorkingColorSpace(new Se().fromArray(e.Diffuse.value),mt):e.DiffuseColor&&(e.DiffuseColor.type==="Color"||e.DiffuseColor.type==="ColorRGB")&&(i.color=at.toWorkingColorSpace(new Se().fromArray(e.DiffuseColor.value),mt)),e.DisplacementFactor&&(i.displacementScale=e.DisplacementFactor.value),e.Emissive?i.emissive=at.toWorkingColorSpace(new Se().fromArray(e.Emissive.value),mt):e.EmissiveColor&&(e.EmissiveColor.type==="Color"||e.EmissiveColor.type==="ColorRGB")&&(i.emissive=at.toWorkingColorSpace(new Se().fromArray(e.EmissiveColor.value),mt)),e.EmissiveFactor&&(i.emissiveIntensity=parseFloat(e.EmissiveFactor.value)),i.opacity=1-(e.TransparencyFactor?parseFloat(e.TransparencyFactor.value):0),(i.opacity===1||i.opacity===0)&&(i.opacity=e.Opacity?parseFloat(e.Opacity.value):null,i.opacity===null&&(i.opacity=1-(e.TransparentColor?parseFloat(e.TransparentColor.value[0]):0))),i.opacity<1&&(i.transparent=!0),e.ReflectionFactor&&(i.reflectivity=e.ReflectionFactor.value),e.Shininess&&(i.shininess=e.Shininess.value),e.Specular?i.specular=at.toWorkingColorSpace(new Se().fromArray(e.Specular.value),mt):e.SpecularColor&&e.SpecularColor.type==="Color"&&(i.specular=at.toWorkingColorSpace(new Se().fromArray(e.SpecularColor.value),mt));const r=this;return hn.get(n).children.forEach(function(o){const a=o.relationship;switch(a){case"Bump":i.bumpMap=r.getTexture(t,o.ID);break;case"Maya|TEX_ao_map":i.aoMap=r.getTexture(t,o.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":i.map=r.getTexture(t,o.ID),i.map!==void 0&&(i.map.colorSpace=mt);break;case"DisplacementColor":i.displacementMap=r.getTexture(t,o.ID);break;case"EmissiveColor":i.emissiveMap=r.getTexture(t,o.ID),i.emissiveMap!==void 0&&(i.emissiveMap.colorSpace=mt);break;case"NormalMap":case"Maya|TEX_normal_map":i.normalMap=r.getTexture(t,o.ID);break;case"ReflectionColor":i.envMap=r.getTexture(t,o.ID),i.envMap!==void 0&&(i.envMap.mapping=vc,i.envMap.colorSpace=mt);break;case"SpecularColor":i.specularMap=r.getTexture(t,o.ID),i.specularMap!==void 0&&(i.specularMap.colorSpace=mt);break;case"TransparentColor":case"TransparencyFactor":i.alphaMap=r.getTexture(t,o.ID),i.transparent=!0;break;case"AmbientColor":case"ShininessExponent":case"SpecularFactor":case"VectorDisplacementColor":default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",a);break}}),i}getTexture(e,t){return"LayeredTexture"in wt.Objects&&t in wt.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),t=hn.get(t).children[0].ID),e.get(t)}parseDeformers(){const e={},t={};if("Deformer"in wt.Objects){const n=wt.Objects.Deformer;for(const i in n){const r=n[i],o=hn.get(parseInt(i));if(r.attrType==="Skin"){const a=this.parseSkeleton(o,n);a.ID=i,o.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),a.geometryID=o.parents[0].ID,e[i]=a}else if(r.attrType==="BlendShape"){const a={id:i};a.rawTargets=this.parseMorphTargets(o,n),a.id=i,o.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),t[i]=a}}}return{skeletons:e,morphTargets:t}}parseSkeleton(e,t){const n=[];return e.children.forEach(function(i){const r=t[i.ID];if(r.attrType!=="Cluster")return;const o={ID:i.ID,indices:[],weights:[],transformLink:new Re().fromArray(r.TransformLink.a)};"Indexes"in r&&(o.indices=r.Indexes.a,o.weights=r.Weights.a),n.push(o)}),{rawBones:n,bones:[]}}parseMorphTargets(e,t){const n=[];for(let i=0;i<e.children.length;i++){const r=e.children[i],o=t[r.ID],a={name:o.attrName,initialWeight:o.DeformPercent,id:o.id,fullWeights:o.FullWeights.a};if(o.attrType!=="BlendShapeChannel")return;a.geoID=hn.get(parseInt(r.ID)).children.filter(function(c){return c.relationship===void 0})[0].ID,n.push(a)}return n}parseScene(e,t,n){Un=new xt;const i=this.parseModels(e.skeletons,t,n),r=wt.Objects.Model,o=this;i.forEach(function(c){const l=r[c.ID];o.setLookAtProperties(c,l),hn.get(c.ID).parents.forEach(function(u){const f=i.get(u.ID);f!==void 0&&f.add(c)}),c.parent===null&&Un.add(c)}),this.bindSkeleton(e.skeletons,t,i),this.addGlobalSceneSettings(),Un.traverse(function(c){if(c.userData.transformData){c.parent&&(c.userData.transformData.parentMatrix=c.parent.matrix,c.userData.transformData.parentMatrixWorld=c.parent.matrixWorld);const l=Qp(c.userData.transformData);c.applyMatrix4(l),c.updateWorldMatrix()}});const a=new Yw().parse();Un.children.length===1&&Un.children[0].isGroup&&(Un.children[0].animations=a,Un=Un.children[0]),Un.animations=a}parseModels(e,t,n){const i=new Map,r=wt.Objects.Model;for(const o in r){const a=parseInt(o),c=r[o],l=hn.get(a);let h=this.buildSkeleton(l,e,a,c.attrName);if(!h){switch(c.attrType){case"Camera":h=this.createCamera(l);break;case"Light":h=this.createLight(l);break;case"Mesh":h=this.createMesh(l,t,n);break;case"NurbsCurve":h=this.createCurve(l,t);break;case"LimbNode":case"Root":h=new Xo;break;case"Null":default:h=new xt;break}h.name=c.attrName?Lt.sanitizeNodeName(c.attrName):"",h.userData.originalName=c.attrName,h.ID=a}this.getTransformData(h,c),i.set(a,h)}return i}buildSkeleton(e,t,n,i){let r=null;return e.parents.forEach(function(o){for(const a in t){const c=t[a];c.rawBones.forEach(function(l,h){if(l.ID===o.ID){const u=r;r=new Xo,r.matrixWorld.copy(l.transformLink),r.name=i?Lt.sanitizeNodeName(i):"",r.userData.originalName=i,r.ID=n,c.bones[h]=r,u!==null&&r.add(u)}})}}),r}createCamera(e){let t,n;if(e.children.forEach(function(i){const r=wt.Objects.NodeAttribute[i.ID];r!==void 0&&(n=r)}),n===void 0)t=new Bt;else{let i=0;n.CameraProjectionType!==void 0&&n.CameraProjectionType.value===1&&(i=1);let r=1;n.NearPlane!==void 0&&(r=n.NearPlane.value/1e3);let o=1e3;n.FarPlane!==void 0&&(o=n.FarPlane.value/1e3);let a=window.innerWidth,c=window.innerHeight;n.AspectWidth!==void 0&&n.AspectHeight!==void 0&&(a=n.AspectWidth.value,c=n.AspectHeight.value);const l=a/c;let h=45;n.FieldOfView!==void 0&&(h=n.FieldOfView.value);const u=n.FocalLength?n.FocalLength.value:null;switch(i){case 0:t=new gn(h,l,r,o),u!==null&&t.setFocalLength(u);break;case 1:console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),t=new Bt;break;default:console.warn("THREE.FBXLoader: Unknown camera type "+i+"."),t=new Bt;break}}return t}createLight(e){let t,n;if(e.children.forEach(function(i){const r=wt.Objects.NodeAttribute[i.ID];r!==void 0&&(n=r)}),n===void 0)t=new Bt;else{let i;n.LightType===void 0?i=0:i=n.LightType.value;let r=16777215;n.Color!==void 0&&(r=at.toWorkingColorSpace(new Se().fromArray(n.Color.value),mt));let o=n.Intensity===void 0?1:n.Intensity.value/100;n.CastLightOnObject!==void 0&&n.CastLightOnObject.value===0&&(o=0);let a=0;n.FarAttenuationEnd!==void 0&&(n.EnableFarAttenuation!==void 0&&n.EnableFarAttenuation.value===0?a=0:a=n.FarAttenuationEnd.value);const c=1;switch(i){case 0:t=new Jo(r,o,a,c);break;case 1:t=new Fc(r,o);break;case 2:let l=Math.PI/3;n.InnerAngle!==void 0&&(l=jt.degToRad(n.InnerAngle.value));let h=0;n.OuterAngle!==void 0&&(h=jt.degToRad(n.OuterAngle.value),h=Math.max(h,1)),t=new Mu(r,o,a,l,h,c);break;default:console.warn("THREE.FBXLoader: Unknown light type "+n.LightType.value+", defaulting to a PointLight."),t=new Jo(r,o);break}n.CastShadows!==void 0&&n.CastShadows.value===1&&(t.castShadow=!0)}return t}createMesh(e,t,n){let i,r=null,o=null;const a=[];return e.children.forEach(function(c){t.has(c.ID)&&(r=t.get(c.ID)),n.has(c.ID)&&a.push(n.get(c.ID))}),a.length>1?o=a:a.length>0?o=a[0]:(o=new Do({name:fi.DEFAULT_MATERIAL_NAME,color:13421772}),a.push(o)),"color"in r.attributes&&a.forEach(function(c){c.vertexColors=!0}),r.FBX_Deformer?(i=new Dc(r,o),i.normalizeSkinWeights()):i=new ct(r,o),i}createCurve(e,t){const n=e.children.reduce(function(r,o){return t.has(o.ID)&&(r=t.get(o.ID)),r},null),i=new qo({name:fi.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new ra(n,i)}getTransformData(e,t){const n={};"InheritType"in t&&(n.inheritType=parseInt(t.InheritType.value)),"RotationOrder"in t?n.eulerOrder=Qo(t.RotationOrder.value):n.eulerOrder=Qo(0),"Lcl_Translation"in t&&(n.translation=t.Lcl_Translation.value),"PreRotation"in t&&(n.preRotation=t.PreRotation.value),"Lcl_Rotation"in t&&(n.rotation=t.Lcl_Rotation.value),"PostRotation"in t&&(n.postRotation=t.PostRotation.value),"Lcl_Scaling"in t&&(n.scale=t.Lcl_Scaling.value),"ScalingOffset"in t&&(n.scalingOffset=t.ScalingOffset.value),"ScalingPivot"in t&&(n.scalingPivot=t.ScalingPivot.value),"RotationOffset"in t&&(n.rotationOffset=t.RotationOffset.value),"RotationPivot"in t&&(n.rotationPivot=t.RotationPivot.value),e.userData.transformData=n}setLookAtProperties(e,t){"LookAtProperty"in t&&hn.get(e.ID).children.forEach(function(i){if(i.relationship==="LookAtProperty"){const r=wt.Objects.Model[i.ID];if("Lcl_Translation"in r){const o=r.Lcl_Translation.value;e.target!==void 0?(e.target.position.fromArray(o),Un.add(e.target)):e.lookAt(new U().fromArray(o))}}})}bindSkeleton(e,t,n){const i=this.parsePoseNodes();for(const r in e){const o=e[r];hn.get(parseInt(o.ID)).parents.forEach(function(c){if(t.has(c.ID)){const l=c.ID;hn.get(l).parents.forEach(function(u){n.has(u.ID)&&n.get(u.ID).bind(new ro(o.bones),i[u.ID])})}})}}parsePoseNodes(){const e={};if("Pose"in wt.Objects){const t=wt.Objects.Pose;for(const n in t)if(t[n].attrType==="BindPose"&&t[n].NbPoseNodes>0){const i=t[n].PoseNode;Array.isArray(i)?i.forEach(function(r){e[r.Node]=new Re().fromArray(r.Matrix.a)}):e[i.Node]=new Re().fromArray(i.Matrix.a)}}return e}addGlobalSceneSettings(){if("GlobalSettings"in wt){if("AmbientColor"in wt.GlobalSettings){const e=wt.GlobalSettings.AmbientColor.value,t=e[0],n=e[1],i=e[2];if(t!==0||n!==0||i!==0){const r=new Se().setRGB(t,n,i,mt);Un.add(new Dp(r,1))}}"UnitScaleFactor"in wt.GlobalSettings&&(Un.userData.unitScaleFactor=wt.GlobalSettings.UnitScaleFactor.value)}}}class jw{constructor(){this.negativeMaterialIndices=!1}parse(e){const t=new Map;if("Geometry"in wt.Objects){const n=wt.Objects.Geometry;for(const i in n){const r=hn.get(parseInt(i)),o=this.parseGeometry(r,n[i],e);t.set(parseInt(i),o)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),t}parseGeometry(e,t,n){switch(t.attrType){case"Mesh":return this.parseMeshGeometry(e,t,n);case"NurbsCurve":return this.parseNurbsGeometry(t)}}parseMeshGeometry(e,t,n){const i=n.skeletons,r=[],o=e.parents.map(function(u){return wt.Objects.Model[u.ID]});if(o.length===0)return;const a=e.children.reduce(function(u,f){return i[f.ID]!==void 0&&(u=i[f.ID]),u},null);e.children.forEach(function(u){n.morphTargets[u.ID]!==void 0&&r.push(n.morphTargets[u.ID])});const c=o[0],l={};"RotationOrder"in c&&(l.eulerOrder=Qo(c.RotationOrder.value)),"InheritType"in c&&(l.inheritType=parseInt(c.InheritType.value)),"GeometricTranslation"in c&&(l.translation=c.GeometricTranslation.value),"GeometricRotation"in c&&(l.rotation=c.GeometricRotation.value),"GeometricScaling"in c&&(l.scale=c.GeometricScaling.value);const h=Qp(l);return this.genGeometry(t,a,r,h)}genGeometry(e,t,n,i){const r=new Wt;e.attrName&&(r.name=e.attrName);const o=this.parseGeoNode(e,t),a=this.genBuffers(o),c=new tt(a.vertex,3);if(c.applyMatrix4(i),r.setAttribute("position",c),a.colors.length>0&&r.setAttribute("color",new tt(a.colors,3)),t&&(r.setAttribute("skinIndex",new Ic(a.weightsIndices,4)),r.setAttribute("skinWeight",new tt(a.vertexWeights,4)),r.FBX_Deformer=t),a.normal.length>0){const l=new vt().getNormalMatrix(i),h=new tt(a.normal,3);h.applyNormalMatrix(l),r.setAttribute("normal",h)}if(a.uvs.forEach(function(l,h){const u=h===0?"uv":`uv${h}`;r.setAttribute(u,new tt(a.uvs[h],2))}),o.material&&o.material.mappingType!=="AllSame"){let l=a.materialIndex[0],h=0;if(a.materialIndex.forEach(function(u,f){u!==l&&(r.addGroup(h,f-h,l),l=u,h=f)}),r.groups.length>0){const u=r.groups[r.groups.length-1],f=u.start+u.count;f!==a.materialIndex.length&&r.addGroup(f,a.materialIndex.length-f,l)}r.groups.length===0&&r.addGroup(0,a.materialIndex.length,a.materialIndex[0])}return this.addMorphTargets(r,e,n,i),r}parseGeoNode(e,t){const n={};if(n.vertexPositions=e.Vertices!==void 0?e.Vertices.a:[],n.vertexIndices=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],e.LayerElementColor&&(n.color=this.parseVertexColors(e.LayerElementColor[0])),e.LayerElementMaterial&&(n.material=this.parseMaterialIndices(e.LayerElementMaterial[0])),e.LayerElementNormal&&(n.normal=this.parseNormals(e.LayerElementNormal[0])),e.LayerElementUV){n.uv=[];let i=0;for(;e.LayerElementUV[i];)e.LayerElementUV[i].UV&&n.uv.push(this.parseUVs(e.LayerElementUV[i])),i++}return n.weightTable={},t!==null&&(n.skeleton=t,t.rawBones.forEach(function(i,r){i.indices.forEach(function(o,a){n.weightTable[o]===void 0&&(n.weightTable[o]=[]),n.weightTable[o].push({id:r,weight:i.weights[a]})})})),n}genBuffers(e){const t={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]};let n=0,i=0,r=!1,o=[],a=[],c=[],l=[],h=[],u=[];const f=this;return e.vertexIndices.forEach(function(d,m){let v,g=!1;d<0&&(d=d^-1,g=!0);let p=[],x=[];if(o.push(d*3,d*3+1,d*3+2),e.color){const _=tc(m,n,d,e.color);c.push(_[0],_[1],_[2])}if(e.skeleton){if(e.weightTable[d]!==void 0&&e.weightTable[d].forEach(function(_){x.push(_.weight),p.push(_.id)}),x.length>4){r||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),r=!0);const _=[0,0,0,0],y=[0,0,0,0];x.forEach(function(P,A){let D=P,F=p[A];y.forEach(function(T,M,R){if(D>T){R[M]=D,D=T;const H=_[M];_[M]=F,F=H}})}),p=_,x=y}for(;x.length<4;)x.push(0),p.push(0);for(let _=0;_<4;++_)h.push(x[_]),u.push(p[_])}if(e.normal){const _=tc(m,n,d,e.normal);a.push(_[0],_[1],_[2])}e.material&&e.material.mappingType!=="AllSame"&&(v=tc(m,n,d,e.material)[0],v<0&&(f.negativeMaterialIndices=!0,v=0)),e.uv&&e.uv.forEach(function(_,y){const P=tc(m,n,d,_);l[y]===void 0&&(l[y]=[]),l[y].push(P[0]),l[y].push(P[1])}),i++,g&&(f.genFace(t,e,o,v,a,c,l,h,u,i),n++,i=0,o=[],a=[],c=[],l=[],h=[],u=[])}),t}getNormalNewell(e){const t=new U(0,0,0);for(let n=0;n<e.length;n++){const i=e[n],r=e[(n+1)%e.length];t.x+=(i.y-r.y)*(i.z+r.z),t.y+=(i.z-r.z)*(i.x+r.x),t.z+=(i.x-r.x)*(i.y+r.y)}return t.normalize(),t}getNormalTangentAndBitangent(e){const t=this.getNormalNewell(e),i=(Math.abs(t.z)>.5?new U(0,1,0):new U(0,0,1)).cross(t).normalize(),r=t.clone().cross(i).normalize();return{normal:t,tangent:i,bitangent:r}}flattenVertex(e,t,n){return new ve(e.dot(t),e.dot(n))}genFace(e,t,n,i,r,o,a,c,l,h){let u;if(h>3){const f=[],d=t.baseVertexPositions||t.vertexPositions;for(let p=0;p<n.length;p+=3)f.push(new U(d[n[p]],d[n[p+1]],d[n[p+2]]));const{tangent:m,bitangent:v}=this.getNormalTangentAndBitangent(f),g=[];for(const p of f)g.push(this.flattenVertex(p,m,v));u=os.triangulateShape(g,[])}else u=[[0,1,2]];for(const[f,d,m]of u)e.vertex.push(t.vertexPositions[n[f*3]]),e.vertex.push(t.vertexPositions[n[f*3+1]]),e.vertex.push(t.vertexPositions[n[f*3+2]]),e.vertex.push(t.vertexPositions[n[d*3]]),e.vertex.push(t.vertexPositions[n[d*3+1]]),e.vertex.push(t.vertexPositions[n[d*3+2]]),e.vertex.push(t.vertexPositions[n[m*3]]),e.vertex.push(t.vertexPositions[n[m*3+1]]),e.vertex.push(t.vertexPositions[n[m*3+2]]),t.skeleton&&(e.vertexWeights.push(c[f*4]),e.vertexWeights.push(c[f*4+1]),e.vertexWeights.push(c[f*4+2]),e.vertexWeights.push(c[f*4+3]),e.vertexWeights.push(c[d*4]),e.vertexWeights.push(c[d*4+1]),e.vertexWeights.push(c[d*4+2]),e.vertexWeights.push(c[d*4+3]),e.vertexWeights.push(c[m*4]),e.vertexWeights.push(c[m*4+1]),e.vertexWeights.push(c[m*4+2]),e.vertexWeights.push(c[m*4+3]),e.weightsIndices.push(l[f*4]),e.weightsIndices.push(l[f*4+1]),e.weightsIndices.push(l[f*4+2]),e.weightsIndices.push(l[f*4+3]),e.weightsIndices.push(l[d*4]),e.weightsIndices.push(l[d*4+1]),e.weightsIndices.push(l[d*4+2]),e.weightsIndices.push(l[d*4+3]),e.weightsIndices.push(l[m*4]),e.weightsIndices.push(l[m*4+1]),e.weightsIndices.push(l[m*4+2]),e.weightsIndices.push(l[m*4+3])),t.color&&(e.colors.push(o[f*3]),e.colors.push(o[f*3+1]),e.colors.push(o[f*3+2]),e.colors.push(o[d*3]),e.colors.push(o[d*3+1]),e.colors.push(o[d*3+2]),e.colors.push(o[m*3]),e.colors.push(o[m*3+1]),e.colors.push(o[m*3+2])),t.material&&t.material.mappingType!=="AllSame"&&(e.materialIndex.push(i),e.materialIndex.push(i),e.materialIndex.push(i)),t.normal&&(e.normal.push(r[f*3]),e.normal.push(r[f*3+1]),e.normal.push(r[f*3+2]),e.normal.push(r[d*3]),e.normal.push(r[d*3+1]),e.normal.push(r[d*3+2]),e.normal.push(r[m*3]),e.normal.push(r[m*3+1]),e.normal.push(r[m*3+2])),t.uv&&t.uv.forEach(function(v,g){e.uvs[g]===void 0&&(e.uvs[g]=[]),e.uvs[g].push(a[g][f*2]),e.uvs[g].push(a[g][f*2+1]),e.uvs[g].push(a[g][d*2]),e.uvs[g].push(a[g][d*2+1]),e.uvs[g].push(a[g][m*2]),e.uvs[g].push(a[g][m*2+1])})}addMorphTargets(e,t,n,i){if(n.length===0)return;e.morphTargetsRelative=!0,e.morphAttributes.position=[];const r=this;n.forEach(function(o){o.rawTargets.forEach(function(a){const c=wt.Objects.Geometry[a.geoID];c!==void 0&&r.genMorphGeometry(e,t,c,i,a.name)})})}genMorphGeometry(e,t,n,i,r){const o=t.Vertices!==void 0?t.Vertices.a:[],a=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],c=n.Vertices!==void 0?n.Vertices.a:[],l=n.Indexes!==void 0?n.Indexes.a:[],h=e.attributes.position.count*3,u=new Float32Array(h);for(let v=0;v<l.length;v++){const g=l[v]*3;u[g]=c[v*3],u[g+1]=c[v*3+1],u[g+2]=c[v*3+2]}const f={vertexIndices:a,vertexPositions:u,baseVertexPositions:o},d=this.genBuffers(f),m=new tt(d.vertex,3);m.name=r||n.attrName,m.applyMatrix4(i),e.morphAttributes.position.push(m)}parseNormals(e){const t=e.MappingInformationType,n=e.ReferenceInformationType,i=e.Normals.a;let r=[];return n==="IndexToDirect"&&("NormalIndex"in e?r=e.NormalIndex.a:"NormalsIndex"in e&&(r=e.NormalsIndex.a)),{dataSize:3,buffer:i,indices:r,mappingType:t,referenceType:n}}parseUVs(e){const t=e.MappingInformationType,n=e.ReferenceInformationType,i=e.UV.a;let r=[];return n==="IndexToDirect"&&(r=e.UVIndex.a),{dataSize:2,buffer:i,indices:r,mappingType:t,referenceType:n}}parseVertexColors(e){const t=e.MappingInformationType,n=e.ReferenceInformationType,i=e.Colors.a;let r=[];n==="IndexToDirect"&&(r=e.ColorIndex.a);for(let o=0,a=new Se;o<i.length;o+=4)a.fromArray(i,o),at.toWorkingColorSpace(a,mt),a.toArray(i,o);return{dataSize:4,buffer:i,indices:r,mappingType:t,referenceType:n}}parseMaterialIndices(e){const t=e.MappingInformationType,n=e.ReferenceInformationType;if(t==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:n};const i=e.Materials.a,r=[];for(let o=0;o<i.length;++o)r.push(o);return{dataSize:1,buffer:i,indices:r,mappingType:t,referenceType:n}}parseNurbsGeometry(e){const t=parseInt(e.Order);if(isNaN(t))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",e.Order,e.id),new Wt;const n=t-1,i=e.KnotVector.a,r=[],o=e.Points.a;for(let u=0,f=o.length;u<f;u+=4)r.push(new St().fromArray(o,u));let a,c;if(e.Form==="Closed")r.push(r[0]);else if(e.Form==="Periodic"){a=n,c=i.length-1-a;for(let u=0;u<n;++u)r.push(r[u])}const h=new Xw(n,i,r,a,c).getPoints(r.length*12);return new Wt().setFromPoints(h)}}class Yw{parse(){const e=[],t=this.parseClips();if(t!==void 0)for(const n in t){const i=t[n],r=this.addClip(i);e.push(r)}return e}parseClips(){if(wt.Objects.AnimationCurve===void 0)return;const e=this.parseAnimationCurveNodes();this.parseAnimationCurves(e);const t=this.parseAnimationLayers(e);return this.parseAnimStacks(t)}parseAnimationCurveNodes(){const e=wt.Objects.AnimationCurveNode,t=new Map;for(const n in e){const i=e[n];if(i.attrName.match(/S|R|T|DeformPercent/)!==null){const r={id:i.id,attr:i.attrName,curves:{}};t.set(r.id,r)}}return t}parseAnimationCurves(e){const t=wt.Objects.AnimationCurve;for(const n in t){const i={id:t[n].id,times:t[n].KeyTime.a.map(Qw),values:t[n].KeyValueFloat.a},r=hn.get(i.id);if(r!==void 0){const o=r.parents[0].ID,a=r.parents[0].relationship;a.match(/X/)?e.get(o).curves.x=i:a.match(/Y/)?e.get(o).curves.y=i:a.match(/Z/)?e.get(o).curves.z=i:a.match(/DeformPercent/)&&e.has(o)&&(e.get(o).curves.morph=i)}}}parseAnimationLayers(e){const t=wt.Objects.AnimationLayer,n=new Map;for(const i in t){const r=[],o=hn.get(parseInt(i));o!==void 0&&(o.children.forEach(function(c,l){if(e.has(c.ID)){const h=e.get(c.ID);if(h.curves.x!==void 0||h.curves.y!==void 0||h.curves.z!==void 0){if(r[l]===void 0){const u=hn.get(c.ID).parents.filter(function(f){return f.relationship!==void 0})[0].ID;if(u!==void 0){const f=wt.Objects.Model[u.toString()];if(f===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",c);return}const d={modelName:f.attrName?Lt.sanitizeNodeName(f.attrName):"",ID:f.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};Un.traverse(function(m){m.ID===f.id&&(d.transform=m.matrix,m.userData.transformData&&(d.eulerOrder=m.userData.transformData.eulerOrder))}),d.transform||(d.transform=new Re),"PreRotation"in f&&(d.preRotation=f.PreRotation.value),"PostRotation"in f&&(d.postRotation=f.PostRotation.value),r[l]=d}}r[l]&&(r[l][h.attr]=h)}else if(h.curves.morph!==void 0){if(r[l]===void 0){const u=hn.get(c.ID).parents.filter(function(p){return p.relationship!==void 0})[0].ID,f=hn.get(u).parents[0].ID,d=hn.get(f).parents[0].ID,m=hn.get(d).parents[0].ID,v=wt.Objects.Model[m],g={modelName:v.attrName?Lt.sanitizeNodeName(v.attrName):"",morphName:wt.Objects.Deformer[u].attrName};r[l]=g}r[l][h.attr]=h}}}),n.set(parseInt(i),r))}return n}parseAnimStacks(e){const t=wt.Objects.AnimationStack,n={};for(const i in t){const r=hn.get(parseInt(i)).children;r.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");const o=e.get(r[0].ID);n[i]={name:t[i].attrName,layer:o}}return n}addClip(e){let t=[];const n=this;return e.layer.forEach(function(i){t=t.concat(n.generateTracks(i))}),new hs(e.name,-1,t)}generateTracks(e){const t=[];let n=new U,i=new U;if(e.transform&&e.transform.decompose(n,new Yt,i),n=n.toArray(),i=i.toArray(),e.T!==void 0&&Object.keys(e.T.curves).length>0){const r=this.generateVectorTrack(e.modelName,e.T.curves,n,"position");r!==void 0&&t.push(r)}if(e.R!==void 0&&Object.keys(e.R.curves).length>0){const r=this.generateRotationTrack(e.modelName,e.R.curves,e.preRotation,e.postRotation,e.eulerOrder);r!==void 0&&t.push(r)}if(e.S!==void 0&&Object.keys(e.S.curves).length>0){const r=this.generateVectorTrack(e.modelName,e.S.curves,i,"scale");r!==void 0&&t.push(r)}if(e.DeformPercent!==void 0){const r=this.generateMorphTrack(e);r!==void 0&&t.push(r)}return t}generateVectorTrack(e,t,n,i){const r=this.getTimesForAllAxes(t),o=this.getKeyframeTrackValues(r,t,n);return new ls(e+"."+i,r,o)}generateRotationTrack(e,t,n,i,r){let o,a;if(t.x!==void 0&&t.y!==void 0&&t.z!==void 0){const f=this.interpolateRotations(t.x,t.y,t.z,r);o=f[0],a=f[1]}const c=Qo(0);n!==void 0&&(n=n.map(jt.degToRad),n.push(c),n=new dn().fromArray(n),n=new Yt().setFromEuler(n)),i!==void 0&&(i=i.map(jt.degToRad),i.push(c),i=new dn().fromArray(i),i=new Yt().setFromEuler(i).invert());const l=new Yt,h=new dn,u=[];if(!a||!o)return new cs(e+".quaternion",[0],[0]);for(let f=0;f<a.length;f+=3)h.set(a[f],a[f+1],a[f+2],r),l.setFromEuler(h),n!==void 0&&l.premultiply(n),i!==void 0&&l.multiply(i),f>2&&new Yt().fromArray(u,(f-3)/3*4).dot(l)<0&&l.set(-l.x,-l.y,-l.z,-l.w),l.toArray(u,f/3*4);return new cs(e+".quaternion",o,u)}generateMorphTrack(e){const t=e.DeformPercent.curves.morph,n=t.values.map(function(r){return r/100}),i=Un.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];return new Qs(e.modelName+".morphTargetInfluences["+i+"]",t.times,n)}getTimesForAllAxes(e){let t=[];if(e.x!==void 0&&(t=t.concat(e.x.times)),e.y!==void 0&&(t=t.concat(e.y.times)),e.z!==void 0&&(t=t.concat(e.z.times)),t=t.sort(function(n,i){return n-i}),t.length>1){let n=1,i=t[0];for(let r=1;r<t.length;r++){const o=t[r];o!==i&&(t[n]=o,i=o,n++)}t=t.slice(0,n)}return t}getKeyframeTrackValues(e,t,n){const i=n,r=[];let o=-1,a=-1,c=-1;return e.forEach(function(l){if(t.x&&(o=t.x.times.indexOf(l)),t.y&&(a=t.y.times.indexOf(l)),t.z&&(c=t.z.times.indexOf(l)),o!==-1){const h=t.x.values[o];r.push(h),i[0]=h}else r.push(i[0]);if(a!==-1){const h=t.y.values[a];r.push(h),i[1]=h}else r.push(i[1]);if(c!==-1){const h=t.z.values[c];r.push(h),i[2]=h}else r.push(i[2])}),r}interpolateRotations(e,t,n,i){const r=[],o=[];r.push(e.times[0]),o.push(jt.degToRad(e.values[0])),o.push(jt.degToRad(t.values[0])),o.push(jt.degToRad(n.values[0]));for(let a=1;a<e.values.length;a++){const c=[e.values[a-1],t.values[a-1],n.values[a-1]];if(isNaN(c[0])||isNaN(c[1])||isNaN(c[2]))continue;const l=c.map(jt.degToRad),h=[e.values[a],t.values[a],n.values[a]];if(isNaN(h[0])||isNaN(h[1])||isNaN(h[2]))continue;const u=h.map(jt.degToRad),f=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],d=[Math.abs(f[0]),Math.abs(f[1]),Math.abs(f[2])];if(d[0]>=180||d[1]>=180||d[2]>=180){const v=Math.max(...d)/180,g=new dn(...l,i),p=new dn(...u,i),x=new Yt().setFromEuler(g),_=new Yt().setFromEuler(p);x.dot(_)&&_.set(-_.x,-_.y,-_.z,-_.w);const y=e.times[a-1],P=e.times[a]-y,A=new Yt,D=new dn;for(let F=0;F<1;F+=1/v)A.copy(x.clone().slerp(_.clone(),F)),r.push(y+F*P),D.setFromQuaternion(A,i),o.push(D.x),o.push(D.y),o.push(D.z)}else r.push(e.times[a]),o.push(jt.degToRad(e.values[a])),o.push(jt.degToRad(t.values[a])),o.push(jt.degToRad(n.values[a]))}return[r,o]}}class Kw{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(e){this.nodeStack.push(e),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(e,t){this.currentProp=e,this.currentPropName=t}parse(e){this.currentIndent=0,this.allNodes=new $p,this.nodeStack=[],this.currentProp=[],this.currentPropName="";const t=this,n=e.split(/[\r\n]+/);return n.forEach(function(i,r){const o=i.match(/^[\s\t]*;/),a=i.match(/^[\s\t]*$/);if(o||a)return;const c=i.match("^\\t{"+t.currentIndent+"}(\\w+):(.*){",""),l=i.match("^\\t{"+t.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),h=i.match("^\\t{"+(t.currentIndent-1)+"}}");c?t.parseNodeBegin(i,c):l?t.parseNodeProperty(i,l,n[++r]):h?t.popStack():i.match(/^[^\s\t}]/)&&t.parseNodePropertyContinued(i)}),this.allNodes}parseNodeBegin(e,t){const n=t[1].trim().replace(/^"/,"").replace(/"$/,""),i=t[2].split(",").map(function(c){return c.trim().replace(/^"/,"").replace(/"$/,"")}),r={name:n},o=this.parseNodeAttr(i),a=this.getCurrentNode();this.currentIndent===0?this.allNodes.add(n,r):n in a?(n==="PoseNode"?a.PoseNode.push(r):a[n].id!==void 0&&(a[n]={},a[n][a[n].id]=a[n]),o.id!==""&&(a[n][o.id]=r)):typeof o.id=="number"?(a[n]={},a[n][o.id]=r):n!=="Properties70"&&(n==="PoseNode"?a[n]=[r]:a[n]=r),typeof o.id=="number"&&(r.id=o.id),o.name!==""&&(r.attrName=o.name),o.type!==""&&(r.attrType=o.type),this.pushStack(r)}parseNodeAttr(e){let t=e[0];e[0]!==""&&(t=parseInt(e[0]),isNaN(t)&&(t=e[0]));let n="",i="";return e.length>1&&(n=e[1].replace(/^(\w+)::/,""),i=e[2]),{id:t,name:n,type:i}}parseNodeProperty(e,t,n){let i=t[1].replace(/^"/,"").replace(/"$/,"").trim(),r=t[2].replace(/^"/,"").replace(/"$/,"").trim();i==="Content"&&r===","&&(r=n.replace(/"/g,"").replace(/,$/,"").trim());const o=this.getCurrentNode();if(o.name==="Properties70"){this.parseNodeSpecialProperty(e,i,r);return}if(i==="C"){const c=r.split(",").slice(1),l=parseInt(c[0]),h=parseInt(c[1]);let u=r.split(",").slice(3);u=u.map(function(f){return f.trim().replace(/^"/,"")}),i="connections",r=[l,h],tb(r,u),o[i]===void 0&&(o[i]=[])}i==="Node"&&(o.id=r),i in o&&Array.isArray(o[i])?o[i].push(r):i!=="a"?o[i]=r:o.a=r,this.setCurrentProp(o,i),i==="a"&&r.slice(-1)!==","&&(o.a=Fl(r))}parseNodePropertyContinued(e){const t=this.getCurrentNode();t.a+=e,e.slice(-1)!==","&&(t.a=Fl(t.a))}parseNodeSpecialProperty(e,t,n){const i=n.split('",').map(function(h){return h.trim().replace(/^\"/,"").replace(/\s/,"_")}),r=i[0],o=i[1],a=i[2],c=i[3];let l=i[4];switch(o){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":l=parseFloat(l);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":l=Fl(l);break}this.getPrevNode()[r]={type:o,type2:a,flag:c,value:l},this.setCurrentProp(this.getPrevNode(),r)}}class Zw{parse(e){const t=new Md(e);t.skip(23);const n=t.getUint32();if(n<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+n);const i=new $p;for(;!this.endOfContent(t);){const r=this.parseNode(t,n);r!==null&&i.add(r.name,r)}return i}endOfContent(e){return e.size()%16===0?(e.getOffset()+160+16&-16)>=e.size():e.getOffset()+160+16>=e.size()}parseNode(e,t){const n={},i=t>=7500?e.getUint64():e.getUint32(),r=t>=7500?e.getUint64():e.getUint32();t>=7500?e.getUint64():e.getUint32();const o=e.getUint8(),a=e.getString(o);if(i===0)return null;const c=[];for(let f=0;f<r;f++)c.push(this.parseProperty(e));const l=c.length>0?c[0]:"",h=c.length>1?c[1]:"",u=c.length>2?c[2]:"";for(n.singleProperty=r===1&&e.getOffset()===i;i>e.getOffset();){const f=this.parseNode(e,t);f!==null&&this.parseSubNode(a,n,f)}return n.propertyList=c,typeof l=="number"&&(n.id=l),h!==""&&(n.attrName=h),u!==""&&(n.attrType=u),a!==""&&(n.name=a),n}parseSubNode(e,t,n){if(n.singleProperty===!0){const i=n.propertyList[0];Array.isArray(i)?(t[n.name]=n,n.a=i):t[n.name]=i}else if(e==="Connections"&&n.name==="C"){const i=[];n.propertyList.forEach(function(r,o){o!==0&&i.push(r)}),t.connections===void 0&&(t.connections=[]),t.connections.push(i)}else if(n.name==="Properties70")Object.keys(n).forEach(function(r){t[r]=n[r]});else if(e==="Properties70"&&n.name==="P"){let i=n.propertyList[0],r=n.propertyList[1];const o=n.propertyList[2],a=n.propertyList[3];let c;i.indexOf("Lcl ")===0&&(i=i.replace("Lcl ","Lcl_")),r.indexOf("Lcl ")===0&&(r=r.replace("Lcl ","Lcl_")),r==="Color"||r==="ColorRGB"||r==="Vector"||r==="Vector3D"||r.indexOf("Lcl_")===0?c=[n.propertyList[4],n.propertyList[5],n.propertyList[6]]:c=n.propertyList[4],t[i]={type:r,type2:o,flag:a,value:c}}else t[n.name]===void 0?typeof n.id=="number"?(t[n.name]={},t[n.name][n.id]=n):t[n.name]=n:n.name==="PoseNode"?(Array.isArray(t[n.name])||(t[n.name]=[t[n.name]]),t[n.name].push(n)):t[n.name][n.id]===void 0&&(t[n.name][n.id]=n)}parseProperty(e){const t=e.getString(1);let n;switch(t){case"C":return e.getBoolean();case"D":return e.getFloat64();case"F":return e.getFloat32();case"I":return e.getInt32();case"L":return e.getInt64();case"R":return n=e.getUint32(),e.getArrayBuffer(n);case"S":return n=e.getUint32(),e.getString(n);case"Y":return e.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":const i=e.getUint32(),r=e.getUint32(),o=e.getUint32();if(r===0)switch(t){case"b":case"c":return e.getBooleanArray(i);case"d":return e.getFloat64Array(i);case"f":return e.getFloat32Array(i);case"i":return e.getInt32Array(i);case"l":return e.getInt64Array(i)}const a=Uw(new Uint8Array(e.getArrayBuffer(o))),c=new Md(a.buffer);switch(t){case"b":case"c":return c.getBooleanArray(i);case"d":return c.getFloat64Array(i);case"f":return c.getFloat32Array(i);case"i":return c.getInt32Array(i);case"l":return c.getInt64Array(i)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+t)}}}class Md{constructor(e,t){this.dv=new DataView(e),this.offset=0,this.littleEndian=t!==void 0?t:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(e){this.offset+=e}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(e){const t=[];for(let n=0;n<e;n++)t.push(this.getBoolean());return t}getUint8(){const e=this.dv.getUint8(this.offset);return this.offset+=1,e}getInt16(){const e=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,e}getInt32(){const e=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,e}getInt32Array(e){const t=[];for(let n=0;n<e;n++)t.push(this.getInt32());return t}getUint32(){const e=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,e}getInt64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t&2147483648?(t=~t&4294967295,e=~e&4294967295,e===4294967295&&(t=t+1&4294967295),e=e+1&4294967295,-(t*4294967296+e)):t*4294967296+e}getInt64Array(e){const t=[];for(let n=0;n<e;n++)t.push(this.getInt64());return t}getUint64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t*4294967296+e}getFloat32(){const e=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,e}getFloat32Array(e){const t=[];for(let n=0;n<e;n++)t.push(this.getFloat32());return t}getFloat64(){const e=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,e}getFloat64Array(e){const t=[];for(let n=0;n<e;n++)t.push(this.getFloat64());return t}getArrayBuffer(e){const t=this.dv.buffer.slice(this.offset,this.offset+e);return this.offset+=e,t}getString(e){const t=this.offset;let n=new Uint8Array(this.dv.buffer,t,e);this.skip(e);const i=n.indexOf(0);return i>=0&&(n=new Uint8Array(this.dv.buffer,t,i)),this._textDecoder.decode(n)}}class $p{add(e,t){this[e]=t}}function Jw(s){const e="Kaydara FBX Binary  \0";return s.byteLength>=e.length&&e===em(s,0,e.length)}function $w(s){const e=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"];let t=0;function n(i){const r=s[i-1];return s=s.slice(t+i),t++,r}for(let i=0;i<e.length;++i)if(n(1)===e[i])return!1;return!0}function wd(s){const e=/FBXVersion: (\d+)/,t=s.match(e);if(t)return parseInt(t[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function Qw(s){return s/46186158e3}const eb=[];function tc(s,e,t,n){let i;switch(n.mappingType){case"ByPolygonVertex":i=s;break;case"ByPolygon":i=e;break;case"ByVertice":i=t;break;case"AllSame":i=n.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+n.mappingType)}n.referenceType==="IndexToDirect"&&(i=n.indices[i]);const r=i*n.dataSize,o=r+n.dataSize;return nb(eb,n.buffer,r,o)}const Ul=new dn,wr=new U;function Qp(s){const e=new Re,t=new Re,n=new Re,i=new Re,r=new Re,o=new Re,a=new Re,c=new Re,l=new Re,h=new Re,u=new Re,f=new Re,d=s.inheritType?s.inheritType:0;s.translation&&e.setPosition(wr.fromArray(s.translation));const m=Qo(0);if(s.preRotation){const R=s.preRotation.map(jt.degToRad);R.push(m),t.makeRotationFromEuler(Ul.fromArray(R))}if(s.rotation){const R=s.rotation.map(jt.degToRad);R.push(s.eulerOrder||m),n.makeRotationFromEuler(Ul.fromArray(R))}if(s.postRotation){const R=s.postRotation.map(jt.degToRad);R.push(m),i.makeRotationFromEuler(Ul.fromArray(R)),i.invert()}s.scale&&r.scale(wr.fromArray(s.scale)),s.scalingOffset&&a.setPosition(wr.fromArray(s.scalingOffset)),s.scalingPivot&&o.setPosition(wr.fromArray(s.scalingPivot)),s.rotationOffset&&c.setPosition(wr.fromArray(s.rotationOffset)),s.rotationPivot&&l.setPosition(wr.fromArray(s.rotationPivot)),s.parentMatrixWorld&&(u.copy(s.parentMatrix),h.copy(s.parentMatrixWorld));const v=t.clone().multiply(n).multiply(i),g=new Re;g.extractRotation(h);const p=new Re;p.copyPosition(h);const x=p.clone().invert().multiply(h),_=g.clone().invert().multiply(x),y=r,P=new Re;if(d===0)P.copy(g).multiply(v).multiply(_).multiply(y);else if(d===1)P.copy(g).multiply(_).multiply(v).multiply(y);else{const H=new Re().scale(new U().setFromMatrixScale(u)).clone().invert(),G=_.clone().multiply(H);P.copy(g).multiply(v).multiply(G).multiply(y)}const A=l.clone().invert(),D=o.clone().invert();let F=e.clone().multiply(c).multiply(l).multiply(t).multiply(n).multiply(i).multiply(A).multiply(a).multiply(o).multiply(r).multiply(D);const T=new Re().copyPosition(F),M=h.clone().multiply(T);return f.copyPosition(M),F=f.clone().multiply(P),F.premultiply(h.invert()),F}function Qo(s){s=s||0;const e=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return s===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),e[0]):e[s]}function Fl(s){return s.split(",").map(function(t){return parseFloat(t)})}function em(s,e,t){return e===void 0&&(e=0),t===void 0&&(t=s.byteLength),new TextDecoder().decode(new Uint8Array(s,e,t))}function tb(s,e){for(let t=0,n=s.length,i=e.length;t<i;t++,n++)s[n]=e[t]}function nb(s,e,t,n){for(let i=t,r=0;i<n;i++,r++)s[r]=e[i];return s}class bd extends GM{constructor(e){super(e)}parse(e){function t(z){switch(z.image_type){case f:case v:if(z.colormap_length>256||z.colormap_size!==24||z.colormap_type!==1)throw new Error("THREE.TGALoader: Invalid type colormap data for indexed type.");break;case d:case m:case g:case p:if(z.colormap_type)throw new Error("THREE.TGALoader: Invalid type colormap data for colormap type.");break;case u:throw new Error("THREE.TGALoader: No data.");default:throw new Error("THREE.TGALoader: Invalid type "+z.image_type)}if(z.width<=0||z.height<=0)throw new Error("THREE.TGALoader: Invalid image size.");if(z.pixel_size!==8&&z.pixel_size!==16&&z.pixel_size!==24&&z.pixel_size!==32)throw new Error("THREE.TGALoader: Invalid pixel size "+z.pixel_size)}function n(z,W,V,K,se){let ce,de;const fe=V.pixel_size>>3,k=V.width*V.height*fe;if(W&&(de=se.subarray(K,K+=V.colormap_length*(V.colormap_size>>3))),z){ce=new Uint8Array(k);let j,$,J,ae=0;const we=new Uint8Array(fe);for(;ae<k;)if(j=se[K++],$=(j&127)+1,j&128){for(J=0;J<fe;++J)we[J]=se[K++];for(J=0;J<$;++J)ce.set(we,ae+J*fe);ae+=fe*$}else{for($*=fe,J=0;J<$;++J)ce[ae+J]=se[K++];ae+=$}}else ce=se.subarray(K,K+=W?V.width*V.height:k);return{pixel_data:ce,palettes:de}}function i(z,W,V,K,se,ce,de,fe,k){const j=k;let $,J=0,ae,we;const Ce=M.width;for(we=W;we!==K;we+=V)for(ae=se;ae!==de;ae+=ce,J++)$=fe[J],z[(ae+Ce*we)*4+3]=255,z[(ae+Ce*we)*4+2]=j[$*3+0],z[(ae+Ce*we)*4+1]=j[$*3+1],z[(ae+Ce*we)*4+0]=j[$*3+2];return z}function r(z,W,V,K,se,ce,de,fe){let k,j=0,$,J;const ae=M.width;for(J=W;J!==K;J+=V)for($=se;$!==de;$+=ce,j+=2)k=fe[j+0]+(fe[j+1]<<8),z[($+ae*J)*4+0]=(k&31744)>>7,z[($+ae*J)*4+1]=(k&992)>>2,z[($+ae*J)*4+2]=(k&31)<<3,z[($+ae*J)*4+3]=k&32768?0:255;return z}function o(z,W,V,K,se,ce,de,fe){let k=0,j,$;const J=M.width;for($=W;$!==K;$+=V)for(j=se;j!==de;j+=ce,k+=3)z[(j+J*$)*4+3]=255,z[(j+J*$)*4+2]=fe[k+0],z[(j+J*$)*4+1]=fe[k+1],z[(j+J*$)*4+0]=fe[k+2];return z}function a(z,W,V,K,se,ce,de,fe){let k=0,j,$;const J=M.width;for($=W;$!==K;$+=V)for(j=se;j!==de;j+=ce,k+=4)z[(j+J*$)*4+2]=fe[k+0],z[(j+J*$)*4+1]=fe[k+1],z[(j+J*$)*4+0]=fe[k+2],z[(j+J*$)*4+3]=fe[k+3];return z}function c(z,W,V,K,se,ce,de,fe){let k,j=0,$,J;const ae=M.width;for(J=W;J!==K;J+=V)for($=se;$!==de;$+=ce,j++)k=fe[j],z[($+ae*J)*4+0]=k,z[($+ae*J)*4+1]=k,z[($+ae*J)*4+2]=k,z[($+ae*J)*4+3]=255;return z}function l(z,W,V,K,se,ce,de,fe){let k=0,j,$;const J=M.width;for($=W;$!==K;$+=V)for(j=se;j!==de;j+=ce,k+=2)z[(j+J*$)*4+0]=fe[k+0],z[(j+J*$)*4+1]=fe[k+0],z[(j+J*$)*4+2]=fe[k+0],z[(j+J*$)*4+3]=fe[k+1];return z}function h(z,W,V,K,se){let ce,de,fe,k,j,$;switch((M.flags&x)>>_){default:case A:ce=0,fe=1,j=W,de=0,k=1,$=V;break;case y:ce=0,fe=1,j=W,de=V-1,k=-1,$=-1;break;case D:ce=W-1,fe=-1,j=-1,de=0,k=1,$=V;break;case P:ce=W-1,fe=-1,j=-1,de=V-1,k=-1,$=-1;break}if(G)switch(M.pixel_size){case 8:c(z,de,k,$,ce,fe,j,K);break;case 16:l(z,de,k,$,ce,fe,j,K);break;default:throw new Error("THREE.TGALoader: Format not supported.")}else switch(M.pixel_size){case 8:i(z,de,k,$,ce,fe,j,K,se);break;case 16:r(z,de,k,$,ce,fe,j,K);break;case 24:o(z,de,k,$,ce,fe,j,K);break;case 32:a(z,de,k,$,ce,fe,j,K);break;default:throw new Error("THREE.TGALoader: Format not supported.")}return z}const u=0,f=1,d=2,m=3,v=9,g=10,p=11,x=48,_=4,y=0,P=1,A=2,D=3;if(e.length<19)throw new Error("THREE.TGALoader: Not enough data to contain header.");let F=0;const T=new Uint8Array(e),M={id_length:T[F++],colormap_type:T[F++],image_type:T[F++],colormap_index:T[F++]|T[F++]<<8,colormap_length:T[F++]|T[F++]<<8,colormap_size:T[F++],origin:[T[F++]|T[F++]<<8,T[F++]|T[F++]<<8],width:T[F++]|T[F++]<<8,height:T[F++]|T[F++]<<8,pixel_size:T[F++],flags:T[F++]};if(t(M),M.id_length+F>e.length)throw new Error("THREE.TGALoader: No data.");F+=M.id_length;let R=!1,H=!1,G=!1;switch(M.image_type){case v:R=!0,H=!0;break;case f:H=!0;break;case g:R=!0;break;case d:break;case p:R=!0,G=!0;break;case m:G=!0;break}const Y=new Uint8Array(M.width*M.height*4),Q=n(R,H,M,F,T);return h(Y,M.width,M.height,Q.pixel_data,Q.palettes),{data:Y,width:M.width,height:M.height,flipY:!0,generateMipmaps:!0,minFilter:Kn}}}class ib extends fi{load(e,t,n,i){const r=this,o=r.path===""?js.extractUrlBase(e):r.path,a=new ca(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(c){try{t(r.parse(c,o))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e,t){function n(b,w){const I=[],C=b.childNodes;for(let N=0,ie=C.length;N<ie;N++){const ue=C[N];ue.nodeName===w&&I.push(ue)}return I}function i(b){if(b.length===0)return[];const w=b.trim().split(/\s+/),I=new Array(w.length);for(let C=0,N=w.length;C<N;C++)I[C]=w[C];return I}function r(b){if(b.length===0)return[];const w=b.trim().split(/\s+/),I=new Array(w.length);for(let C=0,N=w.length;C<N;C++)I[C]=parseFloat(w[C]);return I}function o(b){if(b.length===0)return[];const w=b.trim().split(/\s+/),I=new Array(w.length);for(let C=0,N=w.length;C<N;C++)I[C]=parseInt(w[C]);return I}function a(b){return b.substring(1)}function c(){return"three_default_"+Lm++}function l(b){return Object.keys(b).length===0}function h(b){return{unit:u(n(b,"unit")[0]),upAxis:f(n(b,"up_axis")[0])}}function u(b){return b!==void 0&&b.hasAttribute("meter")===!0?parseFloat(b.getAttribute("meter")):1}function f(b){return b!==void 0?b.textContent:"Y_UP"}function d(b,w,I,C){const N=n(b,w)[0];if(N!==void 0){const ie=n(N,I);for(let ue=0;ue<ie.length;ue++)C(ie[ue])}}function m(b,w){for(const I in b){const C=b[I];C.build=w(b[I])}}function v(b,w){return b.build!==void 0||(b.build=w(b)),b.build}function g(b){const w={sources:{},samplers:{},channels:{}};let I=!1;for(let C=0,N=b.childNodes.length;C<N;C++){const ie=b.childNodes[C];if(ie.nodeType!==1)continue;let ue;switch(ie.nodeName){case"source":ue=ie.getAttribute("id"),w.sources[ue]=re(ie);break;case"sampler":ue=ie.getAttribute("id"),w.samplers[ue]=p(ie);break;case"channel":ue=ie.getAttribute("target"),w.channels[ue]=x(ie);break;case"animation":g(ie),I=!0;break;default:console.log(ie)}}I===!1&&(rt.animations[b.getAttribute("id")||jt.generateUUID()]=w)}function p(b){const w={inputs:{}};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"input":const ie=a(N.getAttribute("source")),ue=N.getAttribute("semantic");w.inputs[ue]=ie;break}}return w}function x(b){const w={};let C=b.getAttribute("target").split("/");const N=C.shift();let ie=C.shift();const ue=ie.indexOf("(")!==-1,ze=ie.indexOf(".")!==-1;if(ze)C=ie.split("."),ie=C.shift(),w.member=C.shift();else if(ue){const Ee=ie.split("(");ie=Ee.shift();for(let Fe=0;Fe<Ee.length;Fe++)Ee[Fe]=parseInt(Ee[Fe].replace(/\)/,""));w.indices=Ee}return w.id=N,w.sid=ie,w.arraySyntax=ue,w.memberSyntax=ze,w.sampler=a(b.getAttribute("source")),w}function _(b){const w=[],I=b.channels,C=b.samplers,N=b.sources;for(const ie in I)if(I.hasOwnProperty(ie)){const ue=I[ie],ze=C[ue.sampler],Ee=ze.inputs.INPUT,Fe=ze.inputs.OUTPUT,Je=N[Ee],xe=N[Fe],Ze=P(ue,Je,xe);M(Ze,w)}return w}function y(b){return v(rt.animations[b],_)}function P(b,w,I){const C=rt.nodes[b.id],N=cn(C.id),ie=C.transforms[b.sid],ue=C.matrix.clone().transpose();let ze,Ee,Fe,Je,xe,Ze;const Ge={};switch(ie){case"matrix":for(Fe=0,Je=w.array.length;Fe<Je;Fe++)if(ze=w.array[Fe],Ee=Fe*I.stride,Ge[ze]===void 0&&(Ge[ze]={}),b.arraySyntax===!0){const en=I.array[Ee],Ht=b.indices[0]+4*b.indices[1];Ge[ze][Ht]=en}else for(xe=0,Ze=I.stride;xe<Ze;xe++)Ge[ze][xe]=I.array[Ee+xe];break;case"translate":console.warn('THREE.ColladaLoader: Animation transform type "%s" not yet implemented.',ie);break;case"rotate":console.warn('THREE.ColladaLoader: Animation transform type "%s" not yet implemented.',ie);break;case"scale":console.warn('THREE.ColladaLoader: Animation transform type "%s" not yet implemented.',ie);break}const nt=A(Ge,ue);return{name:N.uuid,keyframes:nt}}function A(b,w){const I=[];for(const N in b)I.push({time:parseFloat(N),value:b[N]});I.sort(C);for(let N=0;N<16;N++)R(I,N,w.elements[N]);return I;function C(N,ie){return N.time-ie.time}}const D=new U,F=new U,T=new Yt;function M(b,w){const I=b.keyframes,C=b.name,N=[],ie=[],ue=[],ze=[];for(let Ee=0,Fe=I.length;Ee<Fe;Ee++){const Je=I[Ee],xe=Je.time,Ze=Je.value;q.fromArray(Ze).transpose(),q.decompose(D,T,F),N.push(xe),ie.push(D.x,D.y,D.z),ue.push(T.x,T.y,T.z,T.w),ze.push(F.x,F.y,F.z)}return ie.length>0&&w.push(new ls(C+".position",N,ie)),ue.length>0&&w.push(new cs(C+".quaternion",N,ue)),ze.length>0&&w.push(new ls(C+".scale",N,ze)),w}function R(b,w,I){let C,N=!0,ie,ue;for(ie=0,ue=b.length;ie<ue;ie++)C=b[ie],C.value[w]===void 0?C.value[w]=null:N=!1;if(N===!0)for(ie=0,ue=b.length;ie<ue;ie++)C=b[ie],C.value[w]=I;else H(b,w)}function H(b,w){let I,C;for(let N=0,ie=b.length;N<ie;N++){const ue=b[N];if(ue.value[w]===null){if(I=G(b,N,w),C=Y(b,N,w),I===null){ue.value[w]=C.value[w];continue}if(C===null){ue.value[w]=I.value[w];continue}Q(ue,I,C,w)}}}function G(b,w,I){for(;w>=0;){const C=b[w];if(C.value[I]!==null)return C;w--}return null}function Y(b,w,I){for(;w<b.length;){const C=b[w];if(C.value[I]!==null)return C;w++}return null}function Q(b,w,I,C){if(I.time-w.time===0){b.value[C]=w.value[C];return}b.value[C]=(b.time-w.time)*(I.value[C]-w.value[C])/(I.time-w.time)+w.value[C]}function z(b){const w={name:b.getAttribute("id")||"default",start:parseFloat(b.getAttribute("start")||0),end:parseFloat(b.getAttribute("end")||0),animations:[]};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"instance_animation":w.animations.push(a(N.getAttribute("url")));break}}rt.clips[b.getAttribute("id")]=w}function W(b){const w=[],I=b.name,C=b.end-b.start||-1,N=b.animations;for(let ie=0,ue=N.length;ie<ue;ie++){const ze=y(N[ie]);for(let Ee=0,Fe=ze.length;Ee<Fe;Ee++)w.push(ze[Ee])}return new hs(I,C,w)}function V(b){return v(rt.clips[b],W)}function K(b){const w={};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"skin":w.id=a(N.getAttribute("source")),w.skin=se(N);break;case"morph":w.id=a(N.getAttribute("source")),console.warn("THREE.ColladaLoader: Morph target animation not supported yet.");break}}rt.controllers[b.getAttribute("id")]=w}function se(b){const w={sources:{}};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"bind_shape_matrix":w.bindShapeMatrix=r(N.textContent);break;case"source":const ie=N.getAttribute("id");w.sources[ie]=re(N);break;case"joints":w.joints=ce(N);break;case"vertex_weights":w.vertexWeights=de(N);break}}return w}function ce(b){const w={inputs:{}};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"input":const ie=N.getAttribute("semantic"),ue=a(N.getAttribute("source"));w.inputs[ie]=ue;break}}return w}function de(b){const w={inputs:{}};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"input":const ie=N.getAttribute("semantic"),ue=a(N.getAttribute("source")),ze=parseInt(N.getAttribute("offset"));w.inputs[ie]={id:ue,offset:ze};break;case"vcount":w.vcount=o(N.textContent);break;case"v":w.v=o(N.textContent);break}}return w}function fe(b){const w={id:b.id},I=rt.geometries[w.id];return b.skin!==void 0&&(w.skin=k(b.skin),I.sources.skinIndices=w.skin.indices,I.sources.skinWeights=w.skin.weights),w}function k(b){const I={joints:[],indices:{array:[],stride:4},weights:{array:[],stride:4}},C=b.sources,N=b.vertexWeights,ie=N.vcount,ue=N.v,ze=N.inputs.JOINT.offset,Ee=N.inputs.WEIGHT.offset,Fe=b.sources[b.joints.inputs.JOINT],Je=b.sources[b.joints.inputs.INV_BIND_MATRIX],xe=C[N.inputs.WEIGHT.id].array;let Ze=0,Ge,nt,$e;for(Ge=0,$e=ie.length;Ge<$e;Ge++){const Ht=ie[Ge],Ut=[];for(nt=0;nt<Ht;nt++){const Ft=ue[Ze+ze],Xi=ue[Ze+Ee],Vn=xe[Xi];Ut.push({index:Ft,weight:Vn}),Ze+=2}for(Ut.sort(en),nt=0;nt<4;nt++){const Ft=Ut[nt];Ft!==void 0?(I.indices.array.push(Ft.index),I.weights.array.push(Ft.weight)):(I.indices.array.push(0),I.weights.array.push(0))}}for(b.bindShapeMatrix?I.bindMatrix=new Re().fromArray(b.bindShapeMatrix).transpose():I.bindMatrix=new Re().identity(),Ge=0,$e=Fe.array.length;Ge<$e;Ge++){const Ht=Fe.array[Ge],Ut=new Re().fromArray(Je.array,Ge*Je.stride).transpose();I.joints.push({name:Ht,boneInverse:Ut})}return I;function en(Ht,Ut){return Ut.weight-Ht.weight}}function j(b){return v(rt.controllers[b],fe)}function $(b){const w={init_from:n(b,"init_from")[0].textContent};rt.images[b.getAttribute("id")]=w}function J(b){return b.build!==void 0?b.build:b.init_from}function ae(b){const w=rt.images[b];return w!==void 0?v(w,J):(console.warn("THREE.ColladaLoader: Couldn't find image with ID:",b),null)}function we(b){const w={};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"profile_COMMON":w.profile=Ce(N);break}}rt.effects[b.getAttribute("id")]=w}function Ce(b){const w={surfaces:{},samplers:{}};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"newparam":We(N,w);break;case"technique":w.technique=B(N);break;case"extra":w.extra=De(N);break}}return w}function We(b,w){const I=b.getAttribute("sid");for(let C=0,N=b.childNodes.length;C<N;C++){const ie=b.childNodes[C];if(ie.nodeType===1)switch(ie.nodeName){case"surface":w.surfaces[I]=oe(ie);break;case"sampler2D":w.samplers[I]=ge(ie);break}}}function oe(b){const w={};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"init_from":w.init_from=N.textContent;break}}return w}function ge(b){const w={};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"source":w.source=N.textContent;break}}return w}function B(b){const w={};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"constant":case"lambert":case"blinn":case"phong":w.type=N.nodeName,w.parameters=He(N);break;case"extra":w.extra=De(N);break}}return w}function He(b){const w={};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"emission":case"diffuse":case"specular":case"bump":case"ambient":case"shininess":case"transparency":w[N.nodeName]=_e(N);break;case"transparent":w[N.nodeName]={opaque:N.hasAttribute("opaque")?N.getAttribute("opaque"):"A_ONE",data:_e(N)};break}}return w}function _e(b){const w={};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"color":w[N.nodeName]=r(N.textContent);break;case"float":w[N.nodeName]=parseFloat(N.textContent);break;case"texture":w[N.nodeName]={id:N.getAttribute("texture"),extra:Ne(N)};break}}return w}function Ne(b){const w={technique:{}};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"extra":be(N,w);break}}return w}function be(b,w){for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"technique":Qe(N,w);break}}}function Qe(b,w){for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"repeatU":case"repeatV":case"offsetU":case"offsetV":w.technique[N.nodeName]=parseFloat(N.textContent);break;case"wrapU":case"wrapV":N.textContent.toUpperCase()==="TRUE"?w.technique[N.nodeName]=1:N.textContent.toUpperCase()==="FALSE"?w.technique[N.nodeName]=0:w.technique[N.nodeName]=parseInt(N.textContent);break;case"bump":w[N.nodeName]=E(N);break}}}function De(b){const w={};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"technique":w.technique=O(N);break}}return w}function O(b){const w={};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"double_sided":w[N.nodeName]=parseInt(N.textContent);break;case"bump":w[N.nodeName]=E(N);break}}return w}function E(b){const w={};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"texture":w[N.nodeName]={id:N.getAttribute("texture"),texcoord:N.getAttribute("texcoord"),extra:Ne(N)};break}}return w}function ee(b){return b}function le(b){return v(rt.effects[b],ee)}function me(b){const w={name:b.getAttribute("name")};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"instance_effect":w.url=a(N.getAttribute("url"));break}}rt.materials[b.getAttribute("id")]=w}function he(b){let w,I=b.slice((b.lastIndexOf(".")-1>>>0)+2);switch(I=I.toLowerCase(),I){case"tga":w=ni;break;default:w=mi}return w}function Ve(b){const w=le(b.url),I=w.profile.technique;let C;switch(I.type){case"phong":case"blinn":C=new Do;break;case"lambert":C=new No;break;default:C=new Xn;break}C.name=b.name||"";function N(Ee,Fe=null){const Je=w.profile.samplers[Ee.id];let xe=null;if(Je!==void 0){const Ze=w.profile.surfaces[Je.source];xe=ae(Ze.init_from)}else console.warn("THREE.ColladaLoader: Undefined sampler. Access image directly (see #12530)."),xe=ae(Ee.id);if(xe!==null){const Ze=he(xe);if(Ze!==void 0){const Ge=Ze.load(xe),nt=Ee.extra;if(nt!==void 0&&nt.technique!==void 0&&l(nt.technique)===!1){const $e=nt.technique;Ge.wrapS=$e.wrapU?Fn:Gn,Ge.wrapT=$e.wrapV?Fn:Gn,Ge.offset.set($e.offsetU||0,$e.offsetV||0),Ge.repeat.set($e.repeatU||1,$e.repeatV||1)}else Ge.wrapS=Fn,Ge.wrapT=Fn;return Fe!==null&&(Ge.colorSpace=Fe),Ge}else return console.warn("THREE.ColladaLoader: Loader for texture %s not found.",xe),null}else return console.warn("THREE.ColladaLoader: Couldn't create texture with ID:",Ee.id),null}const ie=I.parameters;for(const Ee in ie){const Fe=ie[Ee];switch(Ee){case"diffuse":Fe.color&&C.color.fromArray(Fe.color),Fe.texture&&(C.map=N(Fe.texture,mt));break;case"specular":Fe.color&&C.specular&&C.specular.fromArray(Fe.color),Fe.texture&&(C.specularMap=N(Fe.texture));break;case"bump":Fe.texture&&(C.normalMap=N(Fe.texture));break;case"ambient":Fe.texture&&(C.lightMap=N(Fe.texture,mt));break;case"shininess":Fe.float&&C.shininess&&(C.shininess=Fe.float);break;case"emission":Fe.color&&C.emissive&&C.emissive.fromArray(Fe.color),Fe.texture&&(C.emissiveMap=N(Fe.texture,mt));break}}at.toWorkingColorSpace(C.color,mt),C.specular&&at.toWorkingColorSpace(C.specular,mt),C.emissive&&at.toWorkingColorSpace(C.emissive,mt);let ue=ie.transparent,ze=ie.transparency;if(ze===void 0&&ue&&(ze={float:1}),ue===void 0&&ze&&(ue={opaque:"A_ONE",data:{color:[1,1,1,1]}}),ue&&ze)if(ue.data.texture)C.transparent=!0;else{const Ee=ue.data.color;switch(ue.opaque){case"A_ONE":C.opacity=Ee[3]*ze.float;break;case"RGB_ZERO":C.opacity=1-Ee[0]*ze.float;break;case"A_ZERO":C.opacity=1-Ee[3]*ze.float;break;case"RGB_ONE":C.opacity=Ee[0]*ze.float;break;default:console.warn('THREE.ColladaLoader: Invalid opaque type "%s" of transparent tag.',ue.opaque)}C.opacity<1&&(C.transparent=!0)}if(I.extra!==void 0&&I.extra.technique!==void 0){const Ee=I.extra.technique;for(const Fe in Ee){const Je=Ee[Fe];switch(Fe){case"double_sided":C.side=Je===1?rn:Ei;break;case"bump":C.normalMap=N(Je.texture),C.normalScale=new ve(1,1);break}}}return C}function Te(b){return v(rt.materials[b],Ve)}function Ie(b){const w={name:b.getAttribute("name")};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"optics":w.optics=ft(N);break}}rt.cameras[b.getAttribute("id")]=w}function ft(b){for(let w=0;w<b.childNodes.length;w++){const I=b.childNodes[w];switch(I.nodeName){case"technique_common":return ye(I)}}return{}}function ye(b){const w={};for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];switch(C.nodeName){case"perspective":case"orthographic":w.technique=C.nodeName,w.parameters=Oe(C);break}}return w}function Oe(b){const w={};for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];switch(C.nodeName){case"xfov":case"yfov":case"xmag":case"ymag":case"znear":case"zfar":case"aspect_ratio":w[C.nodeName]=parseFloat(C.textContent);break}}return w}function et(b){let w;switch(b.optics.technique){case"perspective":w=new gn(b.optics.parameters.yfov,b.optics.parameters.aspect_ratio,b.optics.parameters.znear,b.optics.parameters.zfar);break;case"orthographic":let I=b.optics.parameters.ymag,C=b.optics.parameters.xmag;const N=b.optics.parameters.aspect_ratio;C=C===void 0?I*N:C,I=I===void 0?C/N:I,C*=.5,I*=.5,w=new ia(-C,C,I,-I,b.optics.parameters.znear,b.optics.parameters.zfar);break;default:w=new gn;break}return w.name=b.name||"",w}function st(b){const w=rt.cameras[b];return w!==void 0?v(w,et):(console.warn("THREE.ColladaLoader: Couldn't find camera with ID:",b),null)}function Be(b){let w={};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"technique_common":w=Tt(N);break}}rt.lights[b.getAttribute("id")]=w}function Tt(b){const w={};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"directional":case"point":case"spot":case"ambient":w.technique=N.nodeName,w.parameters=ot(N)}}return w}function ot(b){const w={};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"color":const ie=r(N.textContent);w.color=new Se().fromArray(ie),at.toWorkingColorSpace(w.color,mt);break;case"falloff_angle":w.falloffAngle=parseFloat(N.textContent);break;case"quadratic_attenuation":const ue=parseFloat(N.textContent);w.distance=ue?Math.sqrt(1/ue):0;break}}return w}function Rt(b){let w;switch(b.technique){case"directional":w=new Fc;break;case"point":w=new Jo;break;case"spot":w=new Mu;break;case"ambient":w=new Dp;break}return b.parameters.color&&w.color.copy(b.parameters.color),b.parameters.distance&&(w.distance=b.parameters.distance),w}function X(b){const w=rt.lights[b];return w!==void 0?v(w,Rt):(console.warn("THREE.ColladaLoader: Couldn't find light with ID:",b),null)}function Ae(b){const w={name:b.getAttribute("name"),sources:{},vertices:{},primitives:[]},I=n(b,"mesh")[0];if(I!==void 0){for(let C=0;C<I.childNodes.length;C++){const N=I.childNodes[C];if(N.nodeType!==1)continue;const ie=N.getAttribute("id");switch(N.nodeName){case"source":w.sources[ie]=re(N);break;case"vertices":w.vertices=pe(N);break;case"polygons":console.warn("THREE.ColladaLoader: Unsupported primitive type: ",N.nodeName);break;case"lines":case"linestrips":case"polylist":case"triangles":w.primitives.push(ke(N));break;default:console.log(N)}}rt.geometries[b.getAttribute("id")]=w}}function re(b){const w={array:[],stride:3};for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];if(C.nodeType===1)switch(C.nodeName){case"float_array":w.array=r(C.textContent);break;case"Name_array":w.array=i(C.textContent);break;case"technique_common":const N=n(C,"accessor")[0];N!==void 0&&(w.stride=parseInt(N.getAttribute("stride")));break}}return w}function pe(b){const w={};for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];C.nodeType===1&&(w[C.getAttribute("semantic")]=a(C.getAttribute("source")))}return w}function ke(b){const w={type:b.nodeName,material:b.getAttribute("material"),count:parseInt(b.getAttribute("count")),inputs:{},stride:0,hasUV:!1};for(let I=0,C=b.childNodes.length;I<C;I++){const N=b.childNodes[I];if(N.nodeType===1)switch(N.nodeName){case"input":const ie=a(N.getAttribute("source")),ue=N.getAttribute("semantic"),ze=parseInt(N.getAttribute("offset")),Ee=parseInt(N.getAttribute("set")),Fe=Ee>0?ue+Ee:ue;w.inputs[Fe]={id:ie,offset:ze},w.stride=Math.max(w.stride,ze+1),ue==="TEXCOORD"&&(w.hasUV=!0);break;case"vcount":w.vcount=o(N.textContent);break;case"p":w.p=o(N.textContent);break}}return w}function Ue(b){const w={};for(let I=0;I<b.length;I++){const C=b[I];w[C.type]===void 0&&(w[C.type]=[]),w[C.type].push(C)}return w}function dt(b){let w=0;for(let I=0,C=b.length;I<C;I++)b[I].hasUV===!0&&w++;w>0&&w<b.length&&(b.uvsNeedsFix=!0)}function Zt(b){const w={},I=b.sources,C=b.vertices,N=b.primitives;if(N.length===0)return{};const ie=Ue(N);for(const ue in ie){const ze=ie[ue];dt(ze),w[ue]=xn(ze,I,C)}return w}function xn(b,w,I){const C={},N={array:[],stride:0},ie={array:[],stride:0},ue={array:[],stride:0},ze={array:[],stride:0},Ee={array:[],stride:0},Fe={array:[],stride:4},Je={array:[],stride:4},xe=new Wt,Ze=[];let Ge=0;for(let nt=0;nt<b.length;nt++){const $e=b[nt],en=$e.inputs;let Ht=0;switch($e.type){case"lines":case"linestrips":Ht=$e.count*2;break;case"triangles":Ht=$e.count*3;break;case"polylist":for(let Ut=0;Ut<$e.count;Ut++){const Ft=$e.vcount[Ut];switch(Ft){case 3:Ht+=3;break;case 4:Ht+=6;break;default:Ht+=(Ft-2)*3;break}}break;default:console.warn("THREE.ColladaLoader: Unknow primitive type:",$e.type)}xe.addGroup(Ge,Ht,nt),Ge+=Ht,$e.material&&Ze.push($e.material);for(const Ut in en){const Ft=en[Ut];switch(Ut){case"VERTEX":for(const Xi in I){const Vn=I[Xi];switch(Xi){case"POSITION":const or=N.array.length;if(_t($e,w[Vn],Ft.offset,N.array),N.stride=w[Vn].stride,w.skinWeights&&w.skinIndices&&(_t($e,w.skinIndices,Ft.offset,Fe.array),_t($e,w.skinWeights,Ft.offset,Je.array)),$e.hasUV===!1&&b.uvsNeedsFix===!0){const Dm=(N.array.length-or)/N.stride;for(let Ou=0;Ou<Dm;Ou++)ue.array.push(0,0)}break;case"NORMAL":_t($e,w[Vn],Ft.offset,ie.array),ie.stride=w[Vn].stride;break;case"COLOR":_t($e,w[Vn],Ft.offset,Ee.array),Ee.stride=w[Vn].stride;break;case"TEXCOORD":_t($e,w[Vn],Ft.offset,ue.array),ue.stride=w[Vn].stride;break;case"TEXCOORD1":_t($e,w[Vn],Ft.offset,ze.array),ue.stride=w[Vn].stride;break;default:console.warn('THREE.ColladaLoader: Semantic "%s" not handled in geometry build process.',Xi)}}break;case"NORMAL":_t($e,w[Ft.id],Ft.offset,ie.array),ie.stride=w[Ft.id].stride;break;case"COLOR":_t($e,w[Ft.id],Ft.offset,Ee.array,!0),Ee.stride=w[Ft.id].stride;break;case"TEXCOORD":_t($e,w[Ft.id],Ft.offset,ue.array),ue.stride=w[Ft.id].stride;break;case"TEXCOORD1":_t($e,w[Ft.id],Ft.offset,ze.array),ze.stride=w[Ft.id].stride;break}}}return N.array.length>0&&xe.setAttribute("position",new tt(N.array,N.stride)),ie.array.length>0&&xe.setAttribute("normal",new tt(ie.array,ie.stride)),Ee.array.length>0&&xe.setAttribute("color",new tt(Ee.array,Ee.stride)),ue.array.length>0&&xe.setAttribute("uv",new tt(ue.array,ue.stride)),ze.array.length>0&&xe.setAttribute("uv1",new tt(ze.array,ze.stride)),Fe.array.length>0&&xe.setAttribute("skinIndex",new tt(Fe.array,Fe.stride)),Je.array.length>0&&xe.setAttribute("skinWeight",new tt(Je.array,Je.stride)),C.data=xe,C.type=b[0].type,C.materialKeys=Ze,C}function _t(b,w,I,C,N=!1){const ie=b.p,ue=b.stride,ze=b.vcount;function Ee(xe){let Ze=ie[xe+I]*Je;const Ge=Ze+Je;for(;Ze<Ge;Ze++)C.push(Fe[Ze]);if(N){const nt=C.length-Je-1;Ls.setRGB(C[nt+0],C[nt+1],C[nt+2],mt),C[nt+0]=Ls.r,C[nt+1]=Ls.g,C[nt+2]=Ls.b}}const Fe=w.array,Je=w.stride;if(b.vcount!==void 0){let xe=0;for(let Ze=0,Ge=ze.length;Ze<Ge;Ze++){const nt=ze[Ze];if(nt===4){const $e=xe+ue*0,en=xe+ue*1,Ht=xe+ue*2,Ut=xe+ue*3;Ee($e),Ee(en),Ee(Ut),Ee(en),Ee(Ht),Ee(Ut)}else if(nt===3){const $e=xe+ue*0,en=xe+ue*1,Ht=xe+ue*2;Ee($e),Ee(en),Ee(Ht)}else if(nt>4)for(let $e=1,en=nt-2;$e<=en;$e++){const Ht=xe+ue*0,Ut=xe+ue*$e,Ft=xe+ue*($e+1);Ee(Ht),Ee(Ut),Ee(Ft)}xe+=ue*nt}}else for(let xe=0,Ze=ie.length;xe<Ze;xe+=ue)Ee(xe)}function zn(b){return v(rt.geometries[b],Zt)}function di(b){const w={name:b.getAttribute("name")||"",joints:{},links:[]};for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];if(C.nodeType===1)switch(C.nodeName){case"technique_common":Wi(C,w);break}}rt.kinematicsModels[b.getAttribute("id")]=w}function va(b){return b.build!==void 0?b.build:b}function _a(b){return v(rt.kinematicsModels[b],va)}function Wi(b,w){for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];if(C.nodeType===1)switch(C.nodeName){case"joint":w.joints[C.getAttribute("sid")]=uo(C);break;case"link":w.links.push(fo(C));break}}}function uo(b){let w;for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];if(C.nodeType===1)switch(C.nodeName){case"prismatic":case"revolute":w=xa(C);break}}return w}function xa(b){const w={sid:b.getAttribute("sid"),name:b.getAttribute("name")||"",axis:new U,limits:{min:0,max:0},type:b.nodeName,static:!1,zeroPosition:0,middlePosition:0};for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];if(C.nodeType===1)switch(C.nodeName){case"axis":const N=r(C.textContent);w.axis.fromArray(N);break;case"limits":const ie=C.getElementsByTagName("max")[0],ue=C.getElementsByTagName("min")[0];w.limits.max=parseFloat(ie.textContent),w.limits.min=parseFloat(ue.textContent);break}}return w.limits.min>=w.limits.max&&(w.static=!0),w.middlePosition=(w.limits.min+w.limits.max)/2,w}function fo(b){const w={sid:b.getAttribute("sid"),name:b.getAttribute("name")||"",attachments:[],transforms:[]};for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];if(C.nodeType===1)switch(C.nodeName){case"attachment_full":w.attachments.push(sr(C));break;case"matrix":case"translate":case"rotate":w.transforms.push(po(C));break}}return w}function sr(b){const w={joint:b.getAttribute("joint").split("/").pop(),transforms:[],links:[]};for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];if(C.nodeType===1)switch(C.nodeName){case"link":w.links.push(fo(C));break;case"matrix":case"translate":case"rotate":w.transforms.push(po(C));break}}return w}function po(b){const w={type:b.nodeName},I=r(b.textContent);switch(w.type){case"matrix":w.obj=new Re,w.obj.fromArray(I).transpose();break;case"translate":w.obj=new U,w.obj.fromArray(I);break;case"rotate":w.obj=new U,w.obj.fromArray(I),w.angle=jt.degToRad(I[3]);break}return w}function rr(b){const w={name:b.getAttribute("name")||"",rigidBodies:{}};for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];if(C.nodeType===1)switch(C.nodeName){case"rigid_body":w.rigidBodies[C.getAttribute("name")]={},ya(C,w.rigidBodies[C.getAttribute("name")]);break}}rt.physicsModels[b.getAttribute("id")]=w}function ya(b,w){for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];if(C.nodeType===1)switch(C.nodeName){case"technique_common":Ma(C,w);break}}}function Ma(b,w){for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];if(C.nodeType===1)switch(C.nodeName){case"inertia":w.inertia=r(C.textContent);break;case"mass":w.mass=r(C.textContent)[0];break}}}function Gc(b){const w={bindJointAxis:[]};for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];if(C.nodeType===1)switch(C.nodeName){case"bind_joint_axis":w.bindJointAxis.push(Wc(C));break}}rt.kinematicsScenes[a(b.getAttribute("url"))]=w}function Wc(b){const w={target:b.getAttribute("target").split("/").pop()};for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];if(C.nodeType===1)switch(C.nodeName){case"axis":const N=C.getElementsByTagName("param")[0];w.axis=N.textContent;const ie=w.axis.split("inst_").pop().split("axis")[0];w.jointIndex=ie.substring(0,ie.length-1);break}}return w}function Xc(b){return b.build!==void 0?b.build:b}function L(b){return v(rt.kinematicsScenes[b],Xc)}function Z(){const b=Object.keys(rt.kinematicsModels)[0],w=Object.keys(rt.kinematicsScenes)[0],I=Object.keys(rt.visualScenes)[0];if(b===void 0||w===void 0)return;const C=_a(b),N=L(w),ie=Dt(I),ue=N.bindJointAxis,ze={};for(let Je=0,xe=ue.length;Je<xe;Je++){const Ze=ue[Je],Ge=ut.querySelector('[sid="'+Ze.target+'"]');if(Ge){const nt=Ge.parentElement;Ee(Ze.jointIndex,nt)}}function Ee(Je,xe){const Ze=xe.getAttribute("name"),Ge=C.joints[Je];ie.traverse(function(nt){nt.name===Ze&&(ze[Je]={object:nt,transforms:te(xe),joint:Ge,position:Ge.zeroPosition})})}const Fe=new Re;ku={joints:C&&C.joints,getJointValue:function(Je){const xe=ze[Je];if(xe)return xe.position;console.warn("THREE.ColladaLoader: Joint "+Je+" doesn't exist.")},setJointValue:function(Je,xe){const Ze=ze[Je];if(Ze){const Ge=Ze.joint;if(xe>Ge.limits.max||xe<Ge.limits.min)console.warn("THREE.ColladaLoader: Joint "+Je+" value "+xe+" outside of limits (min: "+Ge.limits.min+", max: "+Ge.limits.max+").");else if(Ge.static)console.warn("THREE.ColladaLoader: Joint "+Je+" is static.");else{const nt=Ze.object,$e=Ge.axis,en=Ze.transforms;q.identity();for(let Ht=0;Ht<en.length;Ht++){const Ut=en[Ht];if(Ut.sid&&Ut.sid.indexOf(Je)!==-1)switch(Ge.type){case"revolute":q.multiply(Fe.makeRotationAxis($e,jt.degToRad(xe)));break;case"prismatic":q.multiply(Fe.makeTranslation($e.x*xe,$e.y*xe,$e.z*xe));break;default:console.warn("THREE.ColladaLoader: Unknown joint type: "+Ge.type);break}else switch(Ut.type){case"matrix":q.multiply(Ut.obj);break;case"translate":q.multiply(Fe.makeTranslation(Ut.obj.x,Ut.obj.y,Ut.obj.z));break;case"scale":q.scale(Ut.obj);break;case"rotate":q.multiply(Fe.makeRotationAxis(Ut.obj,Ut.angle));break}}nt.matrix.copy(q),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),ze[Je].position=xe}}else console.log("THREE.ColladaLoader: "+Je+" does not exist.")}}}function te(b){const w=[],I=ut.querySelector('[id="'+b.id+'"]');for(let C=0;C<I.childNodes.length;C++){const N=I.childNodes[C];if(N.nodeType!==1)continue;let ie,ue;switch(N.nodeName){case"matrix":ie=r(N.textContent);const ze=new Re().fromArray(ie).transpose();w.push({sid:N.getAttribute("sid"),type:N.nodeName,obj:ze});break;case"translate":case"scale":ie=r(N.textContent),ue=new U().fromArray(ie),w.push({sid:N.getAttribute("sid"),type:N.nodeName,obj:ue});break;case"rotate":ie=r(N.textContent),ue=new U().fromArray(ie);const Ee=jt.degToRad(ie[3]);w.push({sid:N.getAttribute("sid"),type:N.nodeName,obj:ue,angle:Ee});break}}return w}function ne(b){const w=b.getElementsByTagName("node");for(let I=0;I<w.length;I++){const C=w[I];C.hasAttribute("id")===!1&&C.setAttribute("id",c())}}const q=new Re,Me=new U;function Le(b){const w={name:b.getAttribute("name")||"",type:b.getAttribute("type"),id:b.getAttribute("id"),sid:b.getAttribute("sid"),matrix:new Re,nodes:[],instanceCameras:[],instanceControllers:[],instanceLights:[],instanceGeometries:[],instanceNodes:[],transforms:{}};for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];if(C.nodeType!==1)continue;let N;switch(C.nodeName){case"node":w.nodes.push(C.getAttribute("id")),Le(C);break;case"instance_camera":w.instanceCameras.push(a(C.getAttribute("url")));break;case"instance_controller":w.instanceControllers.push(Xe(C));break;case"instance_light":w.instanceLights.push(a(C.getAttribute("url")));break;case"instance_geometry":w.instanceGeometries.push(Xe(C));break;case"instance_node":w.instanceNodes.push(a(C.getAttribute("url")));break;case"matrix":N=r(C.textContent),w.matrix.multiply(q.fromArray(N).transpose()),w.transforms[C.getAttribute("sid")]=C.nodeName;break;case"translate":N=r(C.textContent),Me.fromArray(N),w.matrix.multiply(q.makeTranslation(Me.x,Me.y,Me.z)),w.transforms[C.getAttribute("sid")]=C.nodeName;break;case"rotate":N=r(C.textContent);const ie=jt.degToRad(N[3]);w.matrix.multiply(q.makeRotationAxis(Me.fromArray(N),ie)),w.transforms[C.getAttribute("sid")]=C.nodeName;break;case"scale":N=r(C.textContent),w.matrix.scale(Me.fromArray(N)),w.transforms[C.getAttribute("sid")]=C.nodeName;break;case"extra":break;default:console.log(C)}}return Xt(w.id)?console.warn("THREE.ColladaLoader: There is already a node with ID %s. Exclude current node from further processing.",w.id):rt.nodes[w.id]=w,w}function Xe(b){const w={id:a(b.getAttribute("url")),materials:{},skeletons:[]};for(let I=0;I<b.childNodes.length;I++){const C=b.childNodes[I];switch(C.nodeName){case"bind_material":const N=C.getElementsByTagName("instance_material");for(let ie=0;ie<N.length;ie++){const ue=N[ie],ze=ue.getAttribute("symbol"),Ee=ue.getAttribute("target");w.materials[ze]=a(Ee)}break;case"skeleton":w.skeletons.push(a(C.textContent));break}}return w}function qe(b,w){const I=[],C=[];let N,ie,ue;for(N=0;N<b.length;N++){const Fe=b[N];let Je;if(Xt(Fe))Je=cn(Fe),lt(Je,w,I);else if(pi(Fe)){const Ze=rt.visualScenes[Fe].children;for(let Ge=0;Ge<Ze.length;Ge++){const nt=Ze[Ge];if(nt.type==="JOINT"){const $e=cn(nt.id);lt($e,w,I)}}}else console.error("THREE.ColladaLoader: Unable to find root bone of skeleton with ID:",Fe)}for(N=0;N<w.length;N++)for(ie=0;ie<I.length;ie++)if(ue=I[ie],ue.bone.name===w[N].name){C[N]=ue,ue.processed=!0;break}for(N=0;N<I.length;N++)ue=I[N],ue.processed===!1&&(C.push(ue),ue.processed=!0);const ze=[],Ee=[];for(N=0;N<C.length;N++)ue=C[N],ze.push(ue.bone),Ee.push(ue.boneInverse);return new ro(ze,Ee)}function lt(b,w,I){b.traverse(function(C){if(C.isBone===!0){let N;for(let ie=0;ie<w.length;ie++){const ue=w[ie];if(ue.name===C.name){N=ue.boneInverse;break}}N===void 0&&(N=new Re),I.push({bone:C,boneInverse:N,processed:!1})}})}function pt(b){const w=[],I=b.matrix,C=b.nodes,N=b.type,ie=b.instanceCameras,ue=b.instanceControllers,ze=b.instanceLights,Ee=b.instanceGeometries,Fe=b.instanceNodes;for(let xe=0,Ze=C.length;xe<Ze;xe++)w.push(cn(C[xe]));for(let xe=0,Ze=ie.length;xe<Ze;xe++){const Ge=st(ie[xe]);Ge!==null&&w.push(Ge.clone())}for(let xe=0,Ze=ue.length;xe<Ze;xe++){const Ge=ue[xe],nt=j(Ge.id),$e=zn(nt.id),en=zt($e,Ge.materials),Ht=Ge.skeletons,Ut=nt.skin.joints,Ft=qe(Ht,Ut);for(let Xi=0,Vn=en.length;Xi<Vn;Xi++){const or=en[Xi];or.isSkinnedMesh&&(or.bind(Ft,nt.skin.bindMatrix),or.normalizeSkinWeights()),w.push(or)}}for(let xe=0,Ze=ze.length;xe<Ze;xe++){const Ge=X(ze[xe]);Ge!==null&&w.push(Ge.clone())}for(let xe=0,Ze=Ee.length;xe<Ze;xe++){const Ge=Ee[xe],nt=zn(Ge.id),$e=zt(nt,Ge.materials);for(let en=0,Ht=$e.length;en<Ht;en++)w.push($e[en])}for(let xe=0,Ze=Fe.length;xe<Ze;xe++)w.push(cn(Fe[xe]).clone());let Je;if(C.length===0&&w.length===1)Je=w[0];else{Je=N==="JOINT"?new Xo:new xt;for(let xe=0;xe<w.length;xe++)Je.add(w[xe])}return Je.name=N==="JOINT"?b.sid:b.name,Je.matrix.copy(I),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je}const je=new Xn({name:fi.DEFAULT_MATERIAL_NAME,color:16711935});function It(b,w){const I=[];for(let C=0,N=b.length;C<N;C++){const ie=w[b[C]];ie===void 0?(console.warn("THREE.ColladaLoader: Material with key %s not found. Apply fallback material.",b[C]),I.push(je)):I.push(Te(ie))}return I}function zt(b,w){const I=[];for(const C in b){const N=b[C],ie=It(N.materialKeys,w);if(ie.length===0&&(C==="lines"||C==="linestrips"?ie.push(new qo):ie.push(new Do)),C==="lines"||C==="linestrips")for(let Fe=0,Je=ie.length;Fe<Je;Fe++){const xe=ie[Fe];if(xe.isMeshPhongMaterial===!0||xe.isMeshLambertMaterial===!0){const Ze=new qo;Ze.color.copy(xe.color),Ze.opacity=xe.opacity,Ze.transparent=xe.transparent,ie[Fe]=Ze}}const ue=N.data.attributes.skinIndex!==void 0,ze=ie.length===1?ie[0]:ie;let Ee;switch(C){case"lines":Ee=new yp(N.data,ze);break;case"linestrips":Ee=new ra(N.data,ze);break;case"triangles":case"polylist":ue?Ee=new Dc(N.data,ze):Ee=new ct(N.data,ze);break}I.push(Ee)}return I}function Xt(b){return rt.nodes[b]!==void 0}function cn(b){return v(rt.nodes[b],pt)}function Nt(b){const w={name:b.getAttribute("name"),children:[]};ne(b);const I=n(b,"node");for(let C=0;C<I.length;C++)w.children.push(Le(I[C]));rt.visualScenes[b.getAttribute("id")]=w}function Ke(b){const w=new xt;w.name=b.name;const I=b.children;for(let C=0;C<I.length;C++){const N=I[C];w.add(cn(N.id))}return w}function pi(b){return rt.visualScenes[b]!==void 0}function Dt(b){return v(rt.visualScenes[b],Ke)}function qn(b){const w=n(b,"instance_visual_scene")[0];return Dt(a(w.getAttribute("url")))}function us(){const b=rt.clips;if(l(b)===!0){if(l(rt.animations)===!1){const w=[];for(const I in rt.animations){const C=y(I);for(let N=0,ie=C.length;N<ie;N++)w.push(C[N])}wa.push(new hs("default",-1,w))}}else for(const w in b)wa.push(V(w))}function Cn(b){let w="";const I=[b];for(;I.length;){const C=I.shift();C.nodeType===Node.TEXT_NODE?w+=C.textContent:(w+=`
`,I.push.apply(I,C.childNodes))}return w.trim()}if(e.length===0)return{scene:new hu};const fs=new DOMParser().parseFromString(e,"application/xml"),ut=n(fs,"COLLADA")[0],Hn=fs.getElementsByTagName("parsererror")[0];if(Hn!==void 0){const b=n(Hn,"div")[0];let w;return b?w=b.textContent:w=Cn(Hn),console.error(`THREE.ColladaLoader: Failed to parse collada file.
`,w),null}const Is=ut.getAttribute("version");console.debug("THREE.ColladaLoader: File version",Is);const Pn=h(n(ut,"asset")[0]),mi=new Uc(this.manager);mi.setPath(this.resourcePath||t).setCrossOrigin(this.crossOrigin);let ni;bd&&(ni=new bd(this.manager),ni.setPath(this.resourcePath||t));const Ls=new Se,wa=[];let ku={},Lm=0;const rt={animations:{},clips:{},controllers:{},images:{},effects:{},materials:{},cameras:{},lights:{},geometries:{},nodes:{},visualScenes:{},kinematicsModels:{},physicsModels:{},kinematicsScenes:{}};d(ut,"library_animations","animation",g),d(ut,"library_animation_clips","animation_clip",z),d(ut,"library_controllers","controller",K),d(ut,"library_images","image",$),d(ut,"library_effects","effect",we),d(ut,"library_materials","material",me),d(ut,"library_cameras","camera",Ie),d(ut,"library_lights","light",Be),d(ut,"library_geometries","geometry",Ae),d(ut,"library_nodes","node",Le),d(ut,"library_visual_scenes","visual_scene",Nt),d(ut,"library_kinematics_models","kinematics_model",di),d(ut,"library_physics_models","physics_model",rr),d(ut,"scene","instance_kinematics_scene",Gc),m(rt.animations,_),m(rt.clips,W),m(rt.controllers,fe),m(rt.images,J),m(rt.effects,ee),m(rt.materials,Ve),m(rt.cameras,et),m(rt.lights,Rt),m(rt.geometries,Zt),m(rt.visualScenes,Ke),us(),Z();const ba=qn(n(ut,"scene")[0]);return ba.animations=wa,Pn.upAxis==="Z_UP"&&(console.warn("THREE.ColladaLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted, see #24289."),ba.rotation.set(-Math.PI/2,0,0)),ba.scale.multiplyScalar(Pn.unit),{get animations(){return console.warn("THREE.ColladaLoader: Please access animations over scene.animations now."),wa},kinematics:ku,library:rt,scene:ba}}}async function sb(s=()=>{}){const e=new H1,t=new Uc,n="/play/knight/assets/models/user/",i={mage:e.loadAsync("/play/knight/assets/models/Mage.glb"),velkaroth:e.loadAsync(n+"velkaroth.glb"),haldreon:e.loadAsync(n+"haldreon_lo.glb"),ivory:e.loadAsync(n+"ivory_lo.glb"),crusader:e.loadAsync(n+"crusader_lo.glb"),aetherion:e.loadAsync(n+"aetherion.glb"),dragon:new yd().loadAsync(n+"dragon/dragon.fbx"),dragonColor:t.loadAsync(n+"dragon/Dragon_Bump_Col2.jpg"),dragonNormal:t.loadAsync(n+"dragon/Dragon_Nor_mirror2.jpg"),knight:new yd().loadAsync(n+"knight/knight_combat.fbx"),knightColor:t.loadAsync(n+"knight/BaseColor.png"),knightNormal:t.loadAsync(n+"knight/Normal.png"),knightRough:t.loadAsync(n+"knight/Roughness.png"),knightMetal:t.loadAsync(n+"knight/Metallic.png"),knightAO:t.loadAsync(n+"knight/AO.png"),horse:new ib().loadAsync(n+"horse/horse.dae"),horseColor:t.loadAsync(n+"horse/textures/02 - Default_albedo.jpg"),horseNormal:t.loadAsync(n+"horse/textures/02 - Default_normal.jpg"),grass:t.loadAsync("/play/knight/assets/textures/grass.jpg"),rock:t.loadAsync("/play/knight/assets/textures/rock.jpg")},r=Object.keys(i);let o=0;const a={};await Promise.all(r.map(c=>i[c].then(l=>{a[c]=l,s(++o/r.length)})));for(const c of[a.grass,a.rock])c.wrapS=c.wrapT=Fn,c.colorSpace=mt,c.anisotropy=8;return a.dragonColor.colorSpace=mt,a.knightColor.colorSpace=mt,a.horseColor.colorSpace=mt,a}const kl=new WeakMap;function rb(s){if(!kl.has(s)){const e=new ti;s.scene.updateMatrixWorld(!0);let t=0,n=0,i=0;const r=new U;s.scene.traverse(a=>{a.isMesh&&/Head|Body|Leg/.test(a.name)&&e.expandByObject(a),/^upperleg.?l$/i.test(a.name)&&(t=a.getWorldPosition(r).y),/^toes.?l$/i.test(a.name)&&(n=a.getWorldPosition(r).y),a.name==="head"&&(i=a.getWorldPosition(r).y)});const o=e.max.y-e.min.y||2.4;kl.set(s,{height:o,leg:Math.max(.1,t-n),head:Math.max(.1,e.max.y-i)})}return kl.get(s)}const ob={head:.64,leg:1.55,arm:1.22};class ab{constructor(e,{height:t=1.8,hide:n=[],tint:i=null,tints:r=null,armor:o=null,proportions:a=null}={}){this.root=new xt,this.model=ha(e.scene);const c=rb(e),l=a||{head:1,leg:1,arm:1},h=c.leg*(l.leg-1),u=c.height+h-c.head*(1-l.head),f=t/u;this.model.scale.setScalar(f),this.model.position.y=h*f,this.root.add(this.model),this.parts={},this.materials=[],this.boneScales=[],this.model.traverse(d=>{if(d.isMesh){d.castShadow=!0,d.frustumCulled=!1,this.parts[d.name]=d,n.includes(d.name)&&(d.visible=!1);const m=d.material.clone(),v=r?r[d.name]??r.default??null:i;v!=null&&m.color.multiply(new Se(v)),o&&o.test(d.name)&&(m.metalness=.82,m.roughness=.36),m.emissive=new Se(0),d.material=m,this.materials.push(m)}/^handslot.?r$/i.test(d.name)&&(this.handR=d),/^handslot.?l$/i.test(d.name)&&(this.handL=d),d.isBone&&(d.name==="head"?(this.head=d,l.head!==1&&this.boneScales.push([d,l.head,l.head,l.head])):/^upperleg/i.test(d.name)&&l.leg!==1?this.boneScales.push([d,1,l.leg,1]):/^upperarm/i.test(d.name)&&l.arm!==1&&this.boneScales.push([d,1,l.arm,1]))}),this.mixer=new kc(this.model),this.clips={};for(const d of e.animations)this.clips[d.name]=d;this.current=null,this.currentName="",this.busy=0,this._applyProportions()}_applyProportions(){for(const[e,t,n,i]of this.boneScales)e.scale.set(t,n,i)}show(e,t){this.parts[e]&&(this.parts[e].visible=t)}loop(e,t=1,n=.18){if(!(this.busy>0)){if(this.currentName===e){this.current.timeScale=t;return}this._start(e,n,!1,t)}}once(e,t=1,{fade:n=.1,hold:i=!1}={}){const o=this._start(e,n,!0,t).getClip().duration/t;return this.busy=i?1/0:o*.92,o}release(){this.busy=0}_start(e,t,n,i){const r=this.clips[e],o=this.mixer.clipAction(r);return o.reset(),o.setLoop(n?Ec:Ho,1/0),o.clampWhenFinished=n,o.timeScale=i,this.current&&this.current!==o&&o.crossFadeFrom(this.current,t,!1),o.play(),this.current=o,this.currentName=e,o}update(e){this.busy>0&&this.busy!==1/0&&(this.busy-=e),this.mixer.update(e),this._applyProportions()}}const cb={haldreon:{hip:.5,knee:.27,legX:.06,weapon:{pivotY:.66,pivotZ:.13,zT:.1,halfW:.05,hold:[.6,.76,.05],carryY:.78},style:"blade"},ivory:{hip:.5,knee:.27,legX:.05,weapon:{pivotY:.6,pivotZ:.1,zT:.075,halfW:.05,hold:[.54,.68,.04],carryY:.76},style:"blade"},lionheart:{hip:.5,knee:.28,legX:.06,arms:{sy:.79,sx:.14,thresh:.125,minY:0,maxY:.84,sz:0},style:"arm"},velkaroth:{hip:.47,knee:.25,legX:.13,weapon:{pivotY:.7,pivotZ:.03,zT:.09,halfW:.5,hold:null,carryY:.74},style:"heavy"},aetherion:{legs:!1,arms:{sy:.72,sx:.07,thresh:.13,minY:.42,maxY:1.2,sz:-.03},style:"wings"},crusader:{legs:!1,quad:!0,rigid:!0,style:"none"},horse:{quad:!0,hip:.52,knee:.27,legX:.07,legZ:.3,style:"none"}},Ol=new WeakMap;function lb(s){if(!Ol.has(s)){s.updateMatrixWorld(!0);const e=new ti;let t=null;s.traverse(n=>{n.isMesh&&n.visible&&(e.expandByObject(n),t||(n.geometry.computeBoundingBox(),t=n.geometry.boundingBox.clone()))}),Ol.set(s,{box:e,geoBox:t})}return Ol.get(s)}const hb=`
  uniform vec4 uBox;    // minY, height, centreX, centreZ (geometry units)
  uniform vec4 uLeg;    // hipY, kneeY, legX, legZ
  uniform vec4 uArm;    // shoulderY, shoulderX, thresholdX, minY
  uniform vec2 uArm2;   // maxY, shoulderZ
  uniform vec4 uWpn;    // pivotY, pivotZ, zThreshold, halfWidth
  uniform vec4 uHold;   // yMin, yMax, zThreshold, carryPivotY
  uniform vec4 uFlags;  // quadruped, weapon, arms, legs
  uniform vec4 uA;      // hipL, kneeL, hipR, kneeR  (front pair on a quadruped)
  uniform vec4 uB;      // hind pair on a quadruped
  uniform vec4 uC;      // arm swingL, raiseL, swingR, raiseR
  uniform vec4 uD;      // torso twist, torso lean, weapon pitch, weapon sweep
  uniform vec4 uE;      // carry (forearms + weapon about the shoulders)
  vec2 rot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
  vec3 legPose(vec3 p, float side, vec2 a, float pz, float wLeg, float wShin) {
    vec3 knee = vec3(side * uLeg.z, uLeg.y, pz), hip = vec3(side * uLeg.z, uLeg.x, pz);
    vec3 d = p - knee;
    d.yz = rot2(d.yz, a.y * wShin);       // knee flexes: the shin folds back
    p = knee + d;
    d = p - hip;
    d.yz = rot2(d.yz, -a.x * wLeg);       // hip swings the whole leg forward
    return hip + d;
  }
`,ub=`
  #include <begin_vertex>
  {
    vec3 p = vec3((transformed.x - uBox.z) / uBox.y, (transformed.y - uBox.x) / uBox.y, (transformed.z - uBox.w) / uBox.y);
    float wW = 0.0, wArm = 0.0;

    if (uFlags.y > 0.5) {
      // the weapon turns about the hilt; forearms and weapon together turn about the shoulders
      float inX = 1.0 - smoothstep(uWpn.w, uWpn.w * 1.3 + 0.01, abs(p.x));
      wW = smoothstep(uWpn.z - 0.015, uWpn.z + 0.015, p.z) * inX * (1.0 - smoothstep(uWpn.x, uWpn.x + 0.03, p.y));
      float wH = smoothstep(uHold.z - 0.02, uHold.z + 0.02, p.z) * smoothstep(uHold.x - 0.02, uHold.x + 0.02, p.y)
               * (1.0 - smoothstep(uHold.y - 0.02, uHold.y + 0.02, p.y));
      vec3 piv = vec3(0.0, uWpn.x, uWpn.y);
      vec3 d = p - piv;
      d.yz = rot2(d.yz, -uD.z * wW);
      d.xz = rot2(d.xz, -uD.w * wW);
      p = piv + d;
      float wC = max(wW, wH);
      piv = vec3(0.0, uHold.w, 0.0);
      d = p - piv;
      d.yz = rot2(d.yz, -uE.x * wC);
      p = piv + d;
      wW = wC;
    }

    if (uFlags.z > 0.5) {
      float s = p.x >= 0.0 ? 1.0 : -1.0;
      wArm = smoothstep(uArm.z - 0.012, uArm.z + 0.012, abs(p.x)) * step(uArm.w, p.y)
           * (1.0 - smoothstep(uArm2.x, uArm2.x + 0.04, p.y)) * (1.0 - wW);
      vec3 piv = vec3(s * uArm.y, uArm.x, uArm2.y);
      vec3 d = p - piv;
      float sw = (s > 0.0 ? uC.x : uC.z) * wArm, ra = (s > 0.0 ? uC.y : uC.w) * wArm;
      d.yz = rot2(d.yz, -sw);
      float cb = cos(ra), sb = sin(ra);
      d.xy = vec2(d.x * cb - d.y * s * sb, d.y * cb + d.x * s * sb);
      p = piv + d;
    }

    if (uFlags.w > 0.5) {
      float wLeg = (1.0 - smoothstep(uLeg.x - 0.07, uLeg.x + 0.02, p.y)) * (1.0 - wW) * (1.0 - wArm);
      if (wLeg > 0.001) {
        float wShin = 1.0 - smoothstep(uLeg.y - 0.035, uLeg.y + 0.035, p.y);
        float sL = smoothstep(-0.02, 0.02, p.x);
        float pz = 0.0;
        vec4 ang = uA;
        if (uFlags.x > 0.5) {
          float f = step(0.0, p.z);
          pz = mix(-uLeg.w, uLeg.w, f);
          ang = mix(uB, uA, f);
        }
        p = mix(legPose(p, -1.0, ang.zw, pz, wLeg, wShin), legPose(p, 1.0, ang.xy, pz, wLeg, wShin), sL);
      }
    }

    if (uFlags.x < 0.5) {
      // spine: twist and lean build up from the waist
      float wT = smoothstep(uLeg.x - 0.02, uLeg.x + 0.14, p.y);
      p.xz = rot2(p.xz, -uD.x * wT);
      vec2 q = rot2(vec2(p.y - uLeg.x, p.z), uD.y * wT);
      p.y = uLeg.x + q.x;
      p.z = q.y;
    }

    transformed = vec3(p.x * uBox.y + uBox.z, p.y * uBox.y + uBox.x, p.z * uBox.y + uBox.w);
  }
`;function Ln(s,...e){for(let t=1;t<e.length;t++)if(s<=e[t][0]){const[n,i]=e[t-1],[r,o]=e[t],a=(s-n)/(r-n);return i+(o-i)*(a*a*(3-2*a))}return e[e.length-1][1]}const Sd=s=>s*s*(3-2*s);function Td(s){return/Death/.test(s)?"death":/Dodge/.test(s)?"dodge":/Hit/.test(s)?"hit":/Chop/.test(s)?"chop":/Slice_Horizontal/.test(s)?"sliceR":/Attack|Slice|Stab/.test(s)?"slice":/Spellcast_Long/.test(s)?"castLong":/Spellcast|Ranged_Shoot|Throw/.test(s)?"cast":/Cheer/.test(s)?"cheer":/Jump_Start/.test(s)?"jump":/Running/.test(s)?"run":/Walking/.test(s)?"walk":/Blocking/.test(s)?"block":/Jump/.test(s)?"air":/Sit/.test(s)?"sit":"idle"}const fb={slice:1.05,sliceR:1.05,chop:1.25,hit:.65,cast:.95,castLong:1.7,dodge:.68,death:1.3,cheer:2,jump:.3},Bl=["hipL","kneeL","hipR","kneeR","hipL2","kneeL2","hipR2","kneeR2","swL","raL","swR","raR","twist","lean","wpn","sweep","carry","yaw","pitch","sway","lift"];class tm{constructor(e,{height:t=2,rig:n="lionheart",yaw:i=0,tint:r=null}={}){const o=cb[n];this.R=o,this.quad=!!o.quad;const{box:a,geoBox:c}=lb(e),l=a.getSize(new U),h=a.getCenter(new U),u=t/l.y;this.height=t,this.root=new xt,this.pivot=new xt,this.pivot.position.y=t/2,this.root.add(this.pivot);const f=new xt;f.rotation.y=i,this.pivot.add(f);const d=e.clone(!0);d.scale.multiplyScalar(u),d.position.set(-h.x*u,-a.min.y*u-t/2,-h.z*u),f.add(d);const m=o.weapon,v=o.arms,g=(x=0,_=0,y=0,P=0)=>({value:new St(x,_,y,P)});this.u={uBox:g(c.min.y,c.max.y-c.min.y,(c.min.x+c.max.x)/2,(c.min.z+c.max.z)/2),uLeg:g(o.hip||.5,o.knee||.27,o.legX||.06,o.legZ||0),uArm:v?g(v.sy,v.sx,v.thresh,v.minY):g(),uArm2:{value:new ve(v?v.maxY:0,v?v.sz:0)},uWpn:m?g(m.pivotY,m.pivotZ,m.zT,m.halfW):g(),uHold:m?g(m.hold?m.hold[0]:9,m.hold?m.hold[1]:9,m.hold?m.hold[2]:9,m.carryY):g(),uFlags:g(o.quad?1:0,m?1:0,v?1:0,o.legs===!1||o.rigid?0:1),uA:g(),uB:g(),uC:g(),uD:g(),uE:g()},this.materials=[];const p=x=>{Object.assign(x.uniforms,this.u),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
`+hb).replace("#include <begin_vertex>",ub)};d.traverse(x=>{if(!x.isMesh)return;x.castShadow=!0,x.frustumCulled=!1;const _=x.material.clone();r!==null&&_.color.multiply(new Se(r)),_.emissive=new Se(0),_.onBeforeCompile=p,x.material=_,this.materials.push(_)}),this.parts={},this.mixer={update(){}},this.mode="idle",this.rate=1,this.phase=Math.random()*6,this.amp=0,this.busy=0,this.shot=null,this.tilt=0,this.lift=0,this.fall=0,this.time=Math.random()*10,this.cur=Object.fromEntries(Bl.map(x=>[x,0])),this._tilt=0}show(){}loop(e,t=1){this.busy>0||(this.mode=Td(e),this.rate=t)}once(e,t=1,{hold:n=!1}={}){const i=Td(e),r=(fb[i]||.6)/t;return this.shot={kind:i,t:0,dur:r,hold:n},this.busy=n?1/0:r*.92,r}release(){this.busy=0,this.shot=null,this.fall=0,this.tilt=this._tilt=0}update(e){this.time+=e,this.busy>0&&this.busy!==1/0&&(this.busy-=e);const t=this.R,n=t.style,i=Object.fromEntries(Bl.map(g=>[g,0]));let r=0;const o=this.mode==="run"||this.mode==="walk",a=this.mode==="run";this.amp+=((o?1:0)-this.amp)*Math.min(1,e*7),o&&(this.phase+=e*(a?8.2:5.6)*this.rate);const c=this.phase,l=this.amp;if(t.rigid)i.pitch=Math.sin(c)*.07*l,i.lift=Math.abs(Math.sin(c))*.16*l;else if(this.quad){const g=(a?.62:.3)*l,p=(a?1:.5)*l;i.hipL=g*Math.sin(c),i.hipR=g*Math.sin(c+.7),i.kneeL=p*Math.max(0,Math.cos(c)),i.kneeR=p*Math.max(0,Math.cos(c+.7)),i.hipL2=g*Math.sin(c+2.6),i.hipR2=g*Math.sin(c+3.3),i.kneeL2=p*Math.max(0,Math.cos(c+2.6)),i.kneeR2=p*Math.max(0,Math.cos(c+3.3)),i.pitch=Math.sin(c+.5)*.045*l,i.lift=Math.abs(Math.sin(c))*.1*l}else{const g=(a?.62:.36)*l,p=(a?1.25:.75)*l;i.hipL=g*Math.sin(c),i.hipR=-g*Math.sin(c),i.kneeL=p*Math.max(0,Math.cos(c))+.08*l,i.kneeR=p*Math.max(0,-Math.cos(c))+.08*l,i.swL=-g*.75*Math.sin(c),i.swR=g*.75*Math.sin(c),i.twist=-.07*l*Math.sin(c),i.lean=(a?.13:.05)*l,i.lift=Math.abs(Math.cos(c))*(a?.05:.025)*l,i.carry=.12*l}n==="wings"&&(i.raL=i.raR=.16+Math.sin(this.time*4.2)*.22),this.mode==="block"?(n==="blade"||n==="heavy"?(i.carry=.55,i.wpn=1.35,i.sweep=1.15):i.swR=1.4,i.kneeL+=.3,i.kneeR+=.3,i.hipL+=.25,i.hipR-=.1,i.lift-=.04):this.mode==="air"?(i.hipL=.5,i.kneeL=.8,i.hipR=-.2,i.kneeR=.6):this.mode==="sit"&&(i.hipL=i.hipR=1.25,i.kneeL=i.kneeR=1.2);const h=this.shot;if(h){h.t+=e;const g=Math.min(1,h.t/h.dur),p=Math.sin(Math.PI*g),x=()=>{i.hipL+=.5*p,i.kneeL+=.55*p,i.hipR-=.35*p,i.kneeR+=.2*p,i.lift-=.07*p};switch(h.kind){case"slice":case"sliceR":{const _=h.kind==="slice"?1:-1,y=Ln(g,[0,0],[.3,-1],[.52,1],[1,0])*_;n==="blade"?(i.carry=Ln(g,[0,0],[.3,1.15],[.52,.45],[1,0]),i.wpn=Ln(g,[0,0],[.3,2],[.52,1.45],[.75,1],[1,0]),i.sweep=y*1.25):n==="arm"?(i.swR=Ln(g,[0,0],[.3,1.9],[.52,1],[1,0]),i.raR=Ln(g,[0,0],[.3,.9],[.52,.2],[1,0])):n==="heavy"&&(i.wpn=Ln(g,[0,0],[.3,.9],[.52,-.25],[1,0])),i.twist+=y*.6,i.yaw+=y*.22,i.lean+=.14*p,x();break}case"chop":{const _=Ln(g,[0,0],[.38,-1],[.56,1],[1,0]);n==="blade"?(i.carry=Ln(g,[0,0],[.38,1.55],[.56,.25],[1,0]),i.wpn=Ln(g,[0,0],[.38,2.75],[.56,1.15],[.8,.7],[1,0])):n==="arm"?i.swR=Ln(g,[0,0],[.38,2.9],[.56,.7],[1,0]):n==="heavy"&&(i.wpn=Ln(g,[0,0],[.38,1.25],[.56,-.45],[1,0]),i.carry=Ln(g,[0,0],[.38,.5],[.56,-.2],[1,0])),i.lean+=_*.3,i.pitch+=_*.06,x();break}case"hit":i.lean-=.22*p,i.pitch-=.1*p,i.kneeL+=.35*p,i.kneeR+=.35*p,i.hipR-=.3*p,i.lift-=.05*p;break;case"cast":n==="blade"||n==="heavy"?(i.carry=Ln(g,[0,0],[.3,.9],[.5,.5],[1,0]),i.wpn=Ln(g,[0,0],[.3,1.2],[.5,1.7],[1,0])):(i.swR=Ln(g,[0,0],[.3,1],[.5,1.7],[1,0]),i.raL=i.raR=.5*p),i.lean-=.1*p,i.hipL+=.35*p,i.kneeL+=.3*p;break;case"castLong":i.carry=1.5*Math.min(1,p*1.6),i.wpn=2.9*Math.min(1,p*1.6),i.raL=i.raR=.6*p,i.lean-=.16*p,i.lift+=.45*p;break;case"dodge":r=Math.PI*2*Sd(g),i.hipL=i.hipR=1.2*p,i.kneeL=i.kneeR=1.5*p,i.lean+=.5*p;break;case"death":this.fall=Sd(Math.min(1,g*1.15)),i.kneeL=.5,i.kneeR=.25,i.swL=i.swR=-.3;break;case"cheer":i.carry=1.4*Math.min(1,p*2),i.wpn=2.8*Math.min(1,p*2),i.lift+=Math.abs(Math.sin(g*Math.PI*4))*.12;break;case"jump":i.kneeL+=.7*(1-g),i.kneeR+=.7*(1-g),i.lift-=.1*(1-g);break}g>=1&&!h.hold&&(this.shot=null)}const u=Math.min(1,e*16),f=this.cur;for(const g of Bl)f[g]+=(i[g]-f[g])*u;this._tilt+=(this.tilt-this._tilt)*(this.lift>.05?1:Math.min(1,e*12));const d=this.u;d.uA.value.set(f.hipL,f.kneeL,f.hipR,f.kneeR),d.uB.value.set(f.hipL2,f.kneeL2,f.hipR2,f.kneeR2),d.uC.value.set(f.swL,f.raL,f.swR,f.raR),d.uD.value.set(f.twist,f.lean,f.wpn,f.sweep),d.uE.value.set(f.carry,0,0,0);const m=this.lift>.05?0:Math.min(1,Math.abs(this._tilt)/(Math.PI/2)),v=Math.min(1,this.fall+m);this.pivot.rotation.set(r+f.pitch-Math.PI/2*this.fall+this._tilt,f.yaw,f.sway),this.pivot.position.y=this.height/2-v*(this.height/2-.32)+f.lift+this.lift}}const zl={haldreon:{style:"two",joints:{hips:[0,.53,0],spine:[0,.6,0],chest:[0,.69,0],neck:[0,.84,0],headTop:[0,.94,0],shoulder:[.125,.8,0],elbow:[.15,.665,.03],wrist:[.035,.675,.12],hip:[.06,.5,0],knee:[.062,.275,.01],ankle:[.065,.055,-.01],toe:[.07,0,.075]},weapon:s=>s.z>.105&&Math.abs(s.x)<.04&&s.y<.57&&s.y>0||s.z>.1&&Math.abs(s.x)<.1&&s.y>=.57&&s.y<.74,blade:[0,-1,0],bladeLen:.67},ivory:{style:"two",joints:{hips:[0,.52,0],spine:[0,.59,0],chest:[0,.67,0],neck:[0,.82,0],headTop:[0,.92,0],shoulder:[.1,.78,0],elbow:[.12,.66,.06],wrist:[.035,.69,.19],hip:[.05,.5,0],knee:[.05,.27,.01],ankle:[.055,.05,-.01],toe:[.06,0,.07]},weapon:s=>s.z>.17&&Math.abs(s.x)<.06&&s.y<.76,blade:[0,-1,0],bladeLen:.68,cape:s=>s.z<-.07},velkaroth:{style:"two",joints:{hips:[0,.5,0],spine:[0,.57,0],chest:[0,.66,0],neck:[0,.82,0],headTop:[0,.93,0],shoulder:[.14,.78,0],elbow:[.16,.6,.08],wrist:[.04,.5,.22],elbowR:[-.18,.67,.04],wristR:[-.1,.6,.13],hip:[.08,.49,0],knee:[.12,.26,.02],ankle:[.14,.055,0],toe:[.15,0,.08]},weapon:s=>s.z>.17&&s.y>.2,blade:[.65,-.48,.59],bladeLen:.5,cape:s=>s.z<-.075}},Ms=U,br=Yt,db=new Yt,nm=new Set(["hips","spine","upperlegl","lowerlegl","footl","toesl","upperlegr","lowerlegr","footr","toesr"]),im=new Set([...nm,"chest","head","upperarml","lowerarml","wristl","handl","handslotl","upperarmr","lowerarmr","wristr","handr","handslotr"]);function Ad(s,e,t,n){n.subVectors(t,e);const i=n.lengthSq();let r=i>0?((s.x-e.x)*n.x+(s.y-e.y)*n.y+(s.z-e.z)*n.z)/i:0;r=Math.min(1,Math.max(0,r));const o=e.x+n.x*r-s.x,a=e.y+n.y*r-s.y,c=e.z+n.z*r-s.z;return Math.sqrt(o*o+a*a+c*c)}function Hl(s,e,t,n){let i=null;e.updateMatrixWorld(!0),e.traverse(k=>{k.isMesh&&!i&&(i=k)});const r=i.geometry.clone();r.applyMatrix4(i.matrixWorld),r.computeBoundingBox();const o=r.boundingBox,a=n/(o.max.y-o.min.y);r.applyMatrix4(new Re().makeScale(a,a,a).multiply(new Re().makeTranslation(-(o.min.x+o.max.x)/2,-o.min.y,-(o.min.z+o.max.z)/2)));const c=t.joints,l=k=>new Ms(k[0]*n,k[1]*n,k[2]*n),h={hips:l(c.hips),spine:l(c.spine),chest:l(c.chest),neck:l(c.neck),headTop:l(c.headTop)};for(const k of["l","r"]){const j=$=>{const J=c[$+(k==="l"?"L":"R")];if(J)return l(J);const ae=l(c[$]);return k==="r"&&(ae.x=-ae.x),ae};for(const $ of["shoulder","elbow","wrist","hip","knee","ankle","toe"])h[$+k]=j($);h["hand"+k]=h["wrist"+k].clone().add(h["wrist"+k].clone().sub(h["elbow"+k]).normalize().multiplyScalar(.035*n))}const u=ha(s.scene),f=[];u.traverse(k=>k.isMesh&&f.push(k)),f.forEach(k=>k.removeFromParent()),u.updateMatrixWorld(!0);const d={};u.traverse(k=>{k.isBone&&(d[k.name]=k)});const m={},v={},g={};for(const k in d)m[k]=d[k].getWorldPosition(new Ms),v[k]=d[k].getWorldQuaternion(new br),g[k]=d[k].position.clone();const p=(k,j,$)=>{k.parent.updateWorldMatrix(!0,!1),j&&k.position.copy(k.parent.worldToLocal(j.clone())),k.quaternion.copy(k.parent.getWorldQuaternion(new br).invert().multiply($)),k.scale.set(1,1,1),k.updateWorldMatrix(!1,!1)},x=(k,j,$,J)=>{const ae=J?m[J].clone().sub(m[k]).normalize():new Ms(0,1,0).applyQuaternion(v[k]),we=$.clone().sub(j).normalize();p(d[k],j,new br().setFromUnitVectors(ae,we).multiply(v[k]))};x("hips",h.hips,h.spine,"spine"),x("spine",h.spine,h.chest,"chest"),x("chest",h.chest,h.neck,"head"),x("head",h.neck,h.headTop,null);for(const k of["l","r"]){x("upperarm"+k,h["shoulder"+k],h["elbow"+k],"lowerarm"+k),x("lowerarm"+k,h["elbow"+k],h["wrist"+k],"wrist"+k),x("wrist"+k,h["wrist"+k],h["hand"+k],"hand"+k);const j=h["wrist"+k].distanceTo(h["elbow"+k])/g["wrist"+k].y;d["hand"+k].position.set(0,h["hand"+k].distanceTo(h["wrist"+k]),0),d["hand"+k].scale.set(1,1,1),d["handslot"+k].position.multiplyScalar(j),d["handslot"+k].scale.set(1,1,1),x("upperleg"+k,h["hip"+k],h["knee"+k],"lowerleg"+k),x("lowerleg"+k,h["knee"+k],h["ankle"+k],"foot"+k),x("foot"+k,h["ankle"+k],h["toe"+k],"toes"+k),d["toes"+k].position.set(0,h["toe"+k].distanceTo(h["ankle"+k]),0),d["toes"+k].scale.set(1,1,1)}if(u.updateMatrixWorld(!0),t.blade){const k=new Ms(0,1,0).applyQuaternion(d.handslotr.getWorldQuaternion(new br)),j=new br().setFromUnitVectors(k,new Ms(...t.blade).normalize());p(d.handr,null,j.multiply(d.handr.getWorldQuaternion(new br)))}u.updateMatrixWorld(!0);const _=["hips","spine","chest","head","upperarml","lowerarml","wristl","handl","upperarmr","lowerarmr","wristr","handr","upperlegl","lowerlegl","footl","upperlegr","lowerlegr","footr"],y=Object.fromEntries(_.map((k,j)=>[k,j])),P=n,A=h.hips.clone();A.y-=.05*P;const D=[["hips",A,h.spine,.105,"torso",0],["spine",h.spine,h.chest,.11,"torso",0],["chest",h.chest,h.neck,.125,"torso",0],["head",h.neck,h.headTop,.09,"head",0]];for(const[k,j]of[["l",1],["r",-1]])D.push(["upperarm"+k,h["shoulder"+k],h["elbow"+k],.052,"uarm",j]),D.push(["lowerarm"+k,h["elbow"+k],h["wrist"+k],.045,"arm",j]),D.push(["wrist"+k,h["wrist"+k],h["hand"+k],.04,"arm",j]),D.push(["upperleg"+k,h["hip"+k],h["knee"+k],.08,"leg",j]),D.push(["lowerleg"+k,h["knee"+k],h["ankle"+k],.06,"leg",j]),D.push(["foot"+k,h["ankle"+k],h["toe"+k],.055,"leg",j]);const F=Math.min(h.wristl.y,h.wristr.y,h.elbowl.y,h.elbowr.y)-.09*P,T=Math.max(h.hipl.y,h.hipr.y)+.06*P,M=r.attributes.position,R=new Uint16Array(M.count*4),H=new Float32Array(M.count*4),G=new Ms,Y=new Ms,Q=new Ms,z=new Float32Array(D.length);for(let k=0;k<M.count;k++){G.fromBufferAttribute(M,k),Y.copy(G).divideScalar(P);const j=t.cape&&t.cape(Y);for(let ae=0;ae<D.length;ae++){const[,we,Ce,We,oe,ge]=D[ae];if(z[ae]=0,j&&oe!=="torso"||oe==="leg"&&(ge*Y.x<-.015||G.y>T)||(oe==="arm"||oe==="uarm")&&G.y<F||oe==="uarm"&&ge*Y.x<-.02||oe==="head"&&G.y<h.neck.y-.03*P)continue;let B;oe==="torso"?(Q.set(G.x*.6,G.y,G.z),B=Ad(Q,we,Ce,Y),Y.copy(G).divideScalar(P)):B=Ad(G,we,Ce,Q);const He=B/(We*P);z[ae]=1/Math.pow(He*He+.05,3)}if(G.y>h.neck.y+.02*P)for(let ae=0;ae<D.length;ae++)z[ae]=D[ae][4]==="head"?1:0;const $=k*4;if(t.weapon&&t.weapon(Y)){R[$]=y.handr,H[$]=1;continue}let J=0;for(let ae=0;ae<4;ae++){let we=-1,Ce=0;for(let We=0;We<D.length;We++)z[We]>Ce&&(Ce=z[We],we=We);if(we<0)break;R[$+ae]=y[D[we][0]],H[$+ae]=Ce,J+=Ce,z[we]=0}if(J<=0)R[$]=y.hips,H[$]=1;else for(let ae=0;ae<4;ae++)H[$+ae]/=J}r.setAttribute("skinIndex",new Ic(R,4)),r.setAttribute("skinWeight",new tt(H,4));const W=new Dc(r,i.material);W.castShadow=!0,W.frustumCulled=!1;const V=new xt;V.add(u,W),V.updateMatrixWorld(!0),W.bind(new ro(_.map(k=>d[k])));const K=h.hips.y/m.hips.y,se=d.hips.position.clone(),ce={};for(const k of s.animations){const j=[];for(const $ of k.tracks){const J=$.name.lastIndexOf("."),ae=$.name.slice(0,J),we=$.name.slice(J+1);if(we==="quaternion"&&im.has(ae))j.push($.clone());else if(we==="position"&&ae==="hips"){const Ce=$.clone(),We=Ce.values,oe=g.hips,ge=/Running|Walking|Idle/.test(k.name)?.35:1;for(let B=0;B<We.length;B+=3)We[B]=se.x+(We[B]-oe.x)*K,We[B+1]=se.y+(We[B+1]-oe.y)*K*ge,We[B+2]=se.z+(We[B+2]-oe.z)*K;j.push(Ce)}}ce[k.name]=new hs(k.name,k.duration,j)}const de={};return{scene:V,clips:ce,sub:(k,j)=>{const $=k+"#"+j;if(!de[$]){const J=ce[k],ae=J.tracks.filter(we=>nm.has(we.name.slice(0,we.name.lastIndexOf(".")))===(j==="L"));de[$]=new hs($,J.duration,ae)}return de[$]},style:t.style,height:n,bladeLen:(t.bladeLen||.5)*n}}function pb(s){const e=ha(s.scene),t=[];e.traverse(r=>r.isMesh&&t.push(r)),t.forEach(r=>r.removeFromParent()),e.updateMatrixWorld(!0);let n=.4;e.traverse(r=>{r.isBone&&r.name==="hips"&&(n=r.position.y)});const i={};for(const r of s.animations){const o=/Running|Walking|Idle/.test(r.name)?.4:1,a=[];for(const c of r.tracks){const l=c.name.lastIndexOf("."),h=c.name.slice(0,l),u=c.name.slice(l+1);if(u==="quaternion"&&im.has(h))a.push(c.clone());else if(u==="position"&&h==="hips"){const f=c.clone();for(let d=1;d<f.values.length;d+=3)f.values[d]=n+(f.values[d]-n)*o;a.push(f)}}i[r.name]=new hs(r.name,r.duration,a)}return{scene:e,clips:i,sub:()=>null,style:"one",height:0,bladeLen:1}}const mb={Idle:"2H_Melee_Idle","2H_Ranged_Aiming":"2H_Melee_Idle",Blocking:"Blocking","1H_Melee_Attack_Slice_Diagonal":"2H_Melee_Attack_Slice","1H_Melee_Attack_Slice_Horizontal":"2H_Melee_Attack_Stab","1H_Melee_Attack_Chop":"2H_Melee_Attack_Chop",Block_Attack:"2H_Melee_Attack_Slice",Spellcast_Shoot:"2H_Melee_Attack_Stab","2H_Ranged_Shoot":"Throw"},gb={"2H_Melee_Attack_Chop":"1H_Melee_Attack_Chop","2H_Melee_Idle":"Idle","2H_Ranged_Aiming":"Idle"};class vb{constructor(e,{tint:t=null}={}){this.tpl=e,this.height=e.height,this.root=new xt,this.pivot=new xt,this.pivot.position.y=e.height/2,this.root.add(this.pivot);const n=ha(e.scene);n.position.y=-e.height/2,this.pivot.add(n),this.model=n,this.materials=[],n.traverse(i=>{if(!i.isSkinnedMesh)return;const r=i.material.clone();t!==null&&r.color.multiply(new Se(t)),r.emissive=new Se(0),i.material=r,i.castShadow=!0,i.frustumCulled=!1,this.materials.push(r)}),n.traverse(i=>{i.name==="handr"&&(this.handR=i),i.name==="handslotr"&&(this.slotR=i)}),this.mixer=new kc(n),this.map=e.style==="two"?mb:gb,this.parts={},this.lower=null,this.lowerName="",this.upper=null,this.shot=null,this.shotOn=!1,this.shotW=0,this.busy=0,this.tilt=0,this._tilt=0,this.lift=0,e.style==="two"&&(this.upper=this.mixer.clipAction(e.sub("2H_Melee_Idle","U")),this.upper.play()),this.loop("Idle"),this.mixer.update(Math.random())}show(){}weapon(e,t){this.slotR.updateWorldMatrix(!0,!1),this.handR.getWorldPosition(e),t.set(0,1,0).applyQuaternion(this.slotR.getWorldQuaternion(db)).multiplyScalar(this.tpl.bladeLen).add(e)}_clip(e){const t=this.map[e]||e;return this.tpl.clips[t]?t:null}loop(e,t=1){if(this.busy>0)return;const n=this._clip(e)||this._clip("Idle");if(n===this.lowerName){this.lower.timeScale=t;return}const i=this.tpl.style==="two"?this.tpl.sub(n,"L"):this.tpl.clips[n],r=this.mixer.clipAction(i);r.reset(),r.setLoop(Ho,1/0),r.timeScale=t,r.weight=1-this.shotW,r.play(),this.lower&&r.crossFadeFrom(this.lower,.22,!1),this.lower=r,this.lowerName=n}once(e,t=1,{hold:n=!1}={}){const i=this._clip(e)||"Hit_A",r=this.mixer.clipAction(this.tpl.clips[i]);this.shot&&this.shot!==r&&this.shot.fadeOut(.12),r.reset(),r.setLoop(Ec,1),r.clampWhenFinished=!0,r.timeScale=t,r.weight=this.shotW,r.play(),this.shot=r,this.shotOn=!0;const o=this.tpl.clips[i].duration/t;return this.busy=n?1/0:o*.9,o}release(){this.busy=0,this.shotOn=!1,this.tilt=this._tilt=0}update(e){this.busy>0&&this.busy!==1/0&&(this.busy-=e,this.busy<=0&&(this.shotOn=!1)),this.shotW+=((this.shotOn?1:0)-this.shotW)*Math.min(1,e*13),this.shot&&(this.shot.weight=this.shotW,!this.shotOn&&this.shotW<.01&&(this.shot.stop(),this.shot=null,this.shotW=0));const t=1-this.shotW;this.lower&&(this.lower.weight=t),this.upper&&(this.upper.weight=t),this.mixer.update(e),this._tilt+=(this.tilt-this._tilt)*(this.lift>.05?1:Math.min(1,e*12));const n=this.lift>.05?0:Math.min(1,Math.abs(this._tilt)/(Math.PI/2));this.pivot.rotation.x=this._tilt,this.pivot.position.y=this.height/2-n*(this.height/2-.3)+this.lift}}class _b{constructor(e,t,n){this.root=e,this.mesh=t,this.height=n,this.columns=10,this.rows=12,this.rest=[];for(let r=0;r<=12;r++)for(let o=0;o<=10;o++){const a=o/10,c=r/12,l=a*2-1,h=jt.lerp(.27,.4,Math.pow(c,.8));this.rest.push(new U(l*h*.5*n,(.028*(1-l*l)*(1-c)**2-.46*c+.025*l*l*Math.pow(c,6))*n,(-.055-.035*(1-l*l)-.012*Math.cos(a*Math.PI*8)*(.65+.35*c))*n))}this.points=this.rest.map(()=>({p:new U,previous:new U,renderPrevious:new U})),this.links=[];const i=(r,o,a=1)=>this.links.push([r,o,this.rest[r].distanceTo(this.rest[o]),a]);for(let r=0;r<=12;r++)for(let o=0;o<=10;o++){const a=r*11+o;o<10&&i(a,a+1),r<12&&i(a,a+11),o<10&&r<12&&(i(a,a+12),i(a+1,a+11)),o<9&&i(a,a+2,.24),r<11&&i(a,a+22,.3)}this.anchorLast=new U(1/0,0,0),this.rotationLast=new Yt,this.stepAnchor=new U,this.stepRotation=new Yt,this.inverseQ=new Yt,this.delta=new U,this.local=new U,this.trimPoint=new U,this.accumulator=0,this._createTrim()}_createTrim(){this.border=[];const e=[],t=i=>{const r=this.border.length;this.border.push(...i);for(let o=0;o<i.length-1;o++){const a=(r+o)*2;e.push(a,a+1,a+2,a+1,a+3,a+2)}};t(Array.from({length:13},(i,r)=>[r*11,r*11+1])),t(Array.from({length:11},(i,r)=>[132+r,121+r])),t(Array.from({length:13},(i,r)=>[r*11+10,r*11+9])),t(Array.from({length:11},(i,r)=>[r,11+r]));const n=new Wt;n.setAttribute("position",new an(new Float32Array(this.border.length*6),3)),n.setIndex(e),this.trimMaterial=new bt({color:12165227,metalness:.35,roughness:.62,side:rn}),this.trim=new ct(n,this.trimMaterial),this.trim.frustumCulled=!1,this.mesh.add(this.trim)}_pin(e,t){for(let n=0;n<=10;n++)this.points[n].p.copy(this.rest[n]).applyQuaternion(t).add(e)}_step(e,t,n,i){const r=this.points,o=this.height;this.inverseQ.copy(n).invert();const a=Math.exp(-e*4);for(let c=0;c<r.length;c++){const l=r[c];l.renderPrevious.copy(l.p),!(c<11)&&(this.delta.subVectors(l.p,l.previous).multiplyScalar(a).clampLength(0,10*e),l.previous.copy(l.p),l.p.add(this.delta),l.p.y-=12*e*e)}for(let c=0;c<8;c++){this._pin(t,n);for(const[l,h,u,f]of this.links){if(h<11)continue;const d=r[l].p,m=r[h].p;this.delta.subVectors(m,d);const v=this.delta.length();v<1e-7||(this.delta.multiplyScalar((v-u)/v*f),l<11?m.sub(this.delta):(d.addScaledVector(this.delta,.5),m.addScaledVector(this.delta,-.5)))}for(let l=11;l<r.length;l++){const h=r[l].p;this.local.copy(h).sub(t).applyQuaternion(this.inverseQ);const u=this.local.x/(o*.115);if(Math.abs(u)<1&&this.local.y>-o*.38&&this.local.y<o*.035){const d=-o*(.07*Math.sqrt(1-u*u)+.006);this.local.z>d&&(this.local.z=d,h.copy(this.local.applyQuaternion(n).add(t)))}h.y=Math.max(h.y,i+.03);const f=r[l%11].p.y+.02*o;h.y>f&&(h.y=f,r[l].previous.y=Math.max(r[l].previous.y,f))}}this._pin(t,n)}update(e,t,n,i=0){const r=this.points;t.distanceTo(this.anchorLast)>this.height*2&&(r.forEach((m,v)=>{m.p.copy(this.rest[v]).applyQuaternion(n).add(t),m.previous.copy(m.p),m.renderPrevious.copy(m.p)}),this.anchorLast.copy(t),this.rotationLast.copy(n),this.accumulator=0);const o=1/120,a=Math.min(Math.max(e,0),.05),c=this.accumulator;this.accumulator+=a;let l=0;for(;this.accumulator+1e-9>=o;){const m=a>0?jt.clamp((++l*o-c)/a,0,1):1;this.stepAnchor.lerpVectors(this.anchorLast,t,m),this.stepRotation.slerpQuaternions(this.rotationLast,n,m),this._step(o,this.stepAnchor,this.stepRotation,i),this.accumulator=Math.max(0,this.accumulator-o)}this.anchorLast.copy(t),this.rotationLast.copy(n);const h=this.mesh.geometry.attributes.position,u=this.accumulator/o;for(let m=0;m<r.length;m++)m<11?this.local.copy(this.rest[m]).applyQuaternion(n).add(t):this.local.lerpVectors(r[m].renderPrevious,r[m].p,u),this.root.worldToLocal(this.local),h.setXYZ(m,this.local.x,this.local.y,this.local.z);h.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),this.mesh.geometry.computeBoundingSphere();const f=this.mesh.geometry.attributes.normal,d=this.trim.geometry.attributes.position;this.border.forEach(([m,v],g)=>{this.local.fromBufferAttribute(h,m),this.trimPoint.fromBufferAttribute(h,v);const p=Math.min(.45,this.height*.007/Math.max(.001,this.local.distanceTo(this.trimPoint)));this.trimPoint.lerpVectors(this.local,this.trimPoint,p),this.delta.fromBufferAttribute(f,m).multiplyScalar(-this.height*.0015),this.local.add(this.delta),this.trimPoint.add(this.delta),d.setXYZ(g*2,this.local.x,this.local.y,this.local.z),d.setXYZ(g*2+1,this.trimPoint.x,this.trimPoint.y,this.trimPoint.z)}),d.needsUpdate=!0,this.trim.geometry.computeVertexNormals()}}class xb{constructor(e){this.model=ha(e.scene),this.mixer=new kc(this.model),this.clips=e.clips,this.busy=0,this.mode="locomotion",this.pending={mode:"locomotion",speed:0},this.gait={speed:0,moving:0,run:0,phase:0},this.idleTime=0,this.blendTime=.085,this.actions=new Map,this.gaits=["Idle","Walking_A","Running_A"].map((t,n)=>{const i=this.mixer.clipAction(this.clips[t]);i.setLoop(Ho,1/0).play(),i.paused=!0;const r={action:i,weight:n===0?1:0,target:0,gait:!0};return this.actions.set(i,r),i.setEffectiveWeight(r.weight),r}),this.current=this.gaits[0].action,this.mixer.update(0)}locomotion(e){this.pending={mode:"locomotion",speed:Math.max(0,e)},this.busy<=0&&(this.mode="locomotion",this.oncePlaying=!1,this.blendTime=.085)}loop(e,t=1){if(e==="Idle")return this.locomotion(0);if(e==="Walking_A")return this.locomotion(t*2.2);if(e==="Running_A")return this.locomotion(t*4.4);this.pending={mode:"clip",name:e,speed:t},this.busy<=0&&this._play(e,t,!1,.065)}_play(e,t,n,i){const r=this.clips[e]||this.clips.Idle,o=this.mixer.clipAction(r);if(this.current===o&&this.mode==="clip"&&!n&&!this.oncePlaying){o.setEffectiveTimeScale(t);return}this.actions.has(o)||this.actions.set(o,{action:o,weight:0,target:0}),o.reset().setEffectiveTimeScale(t),o.setEffectiveWeight(this.actions.get(o).weight),o.setLoop(n?Ec:Ho,n?1:1/0),o.clampWhenFinished=n,o.play(),this.mode="clip",this.current=o,this.oncePlaying=n,this.blendTime=i}once(e,t=1,{hold:n=!1}={}){this._play(e,t,!0,.035);const i=this.current.getClip().duration/t;return this.busy=n?1/0:i,i}_resume(){this.pending.mode==="locomotion"?this.locomotion(this.pending.speed):this._play(this.pending.name,this.pending.speed,!1,.065)}release(){this.busy=0,this._resume()}update(e){Number.isFinite(this.busy)&&(this.busy=Math.max(0,this.busy-e)),this.busy===0&&this.oncePlaying&&this._resume();const t=this.gait,n=this.pending.mode==="locomotion"?this.pending.speed:0,i=t.run;t.speed+=(n-t.speed)*(1-Math.exp(-e*14)),t.moving=jt.smoothstep(t.speed,.025,.65),t.run=jt.smoothstep(t.speed,3.2,6);const r=jt.lerp(this.clips.Walking_A.duration*2.2,this.clips.Running_A.duration*4.4,(i+t.run)*.5);t.phase=(t.phase+n*e/r)%1,this.idleTime+=e,this.gaits[0].action.time=this.idleTime%this.clips.Idle.duration,this.gaits[1].action.time=(t.phase+.84375)%1*this.clips.Walking_A.duration,this.gaits[2].action.time=t.phase*this.clips.Running_A.duration;const o=[1-t.moving,t.moving*(1-t.run),t.moving*t.run];for(const l of this.actions.values())l.target=0;this.mode==="locomotion"?this.gaits.forEach((l,h)=>{l.target=o[h]}):this.actions.get(this.current).target=1;const a=1-Math.exp(-e/this.blendTime);let c=0;for(const l of this.actions.values())l.weight+=(l.target-l.weight)*a,c+=l.weight;for(const[l,h]of this.actions)l.setEffectiveWeight(c>0?h.weight/c:0),!h.gait&&h.target===0&&h.weight<1e-4&&(l.stop(),this.actions.delete(l));this.mixer.update(e)}}const sn=U,Dn=Yt,yb=Re,Ed={spine:"hips",stomach:"spine",chest:"chest",head:"head",upper_armL:"upperarml",forearmL:"lowerarml",handL:"wristl",upper_armR:"upperarmr",forearmR:"lowerarmr",handR:"wristr",thighL:"upperlegl",shinL:"lowerlegl",footL:"footl",thighR:"upperlegr",shinR:"lowerlegr",footR:"footr"},Mb=["spine","stomach","chest","head","upper_armL","forearmL","handL","upper_armR","forearmR","handR","thighL","shinL","footL","thighR","shinR","footR"];function wb(s,e,t,n){const i=(o,a)=>{const c=o.clone().normalize(),l=a.clone().addScaledVector(c,-a.dot(c)).normalize(),h=new sn().crossVectors(l,c);return new yb().makeBasis(l,c,h)},r=i(t,n).multiply(i(s,e).transpose());return new Dn().setFromRotationMatrix(r)}class bb{constructor(e,t,n=2){this.root=new xt,this.pivot=new xt,this.pivot.position.y=n/2,this.root.add(this.pivot),this.height=n;const i=e.fbx;i.updateMatrixWorld(!0);const r=new ti().setFromObject(i),o=n/(r.max.y-r.min.y);this.s=o,this.holder=new xt,this.holder.scale.setScalar(o),this.holder.position.y=-n/2-r.min.y*o,this.pivot.add(this.holder),this.holder.add(i);const a=new bt({map:e.maps.color,normalMap:e.maps.normal,roughnessMap:e.maps.rough,metalnessMap:e.maps.metal,aoMap:e.maps.ao,roughness:1,metalness:1,envMapIntensity:1.6,aoMapIntensity:.6,color:14212582});a.emissive=new Se(0),a.onBeforeCompile=W=>{W.fragmentShader=W.fragmentShader.replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.58, 0.66, 0.76) * (0.78 + 0.22 * diffuseColor.r), metalnessFactor * 0.9);
        roughnessFactor = mix(roughnessFactor, 0.34, metalnessFactor * 0.75);
      `)},a.customProgramCacheKey=()=>"royal-silver-v1",this.materials=[a];let c=null;const l={};i.traverse(W=>{W.isMesh&&(W.material=a,W.castShadow=!0,W.frustumCulled=!1,l[W.name]=W,W.isSkinnedMesh&&(!c||W.geometry.attributes.position.count>c.geometry.attributes.position.count)&&(c=W))}),this.parts=l;const h={};for(const W of c.skeleton.bones){const V=W.parent?.isBone&&W.parent.name===W.name?W.parent:W;h[V.name]||(h[V.name]=V)}this.bones=h;const u=W=>h[W].getWorldPosition(new sn),f=Object.fromEntries(Object.keys(h).map(W=>[W,u(W)]));this.driver=new xb(t);const d=this.driver.model;d.updateMatrixWorld(!0);const m={};d.traverse(W=>{W.isBone&&(m[W.name]=W)}),this.D=m;const v={};t.scene.updateMatrixWorld(!0),t.scene.traverse(W=>{W.isBone&&(v[W.name]=W)});const g=W=>v[W].getWorldPosition(new sn),p=(W,V)=>V.clone().sub(W).normalize(),x=new sn(1,0,0),_=new sn(0,1,0),y=new sn(0,-1,0),P=f.thighL.clone().sub(f.thighR),A=f.upper_armL.clone().sub(f.upper_armR),D=(W,V,K)=>new sn().crossVectors(p(f[W],f[V]),p(f[V],f[K])).normalize(),F=D("thighL","shinL","footL"),T=D("thighR","shinR","footR"),M=D("upper_armL","forearmL","handL"),R=D("upper_armR","forearmR","handR"),H=[["spine",p(f.spine,f.stomach),P,p(g("hips"),g("spine")),x],["stomach",p(f.stomach,f.chest),P.clone().add(A),p(g("spine"),g("chest")),x],["chest",p(f.chest,f.head),A,p(g("chest"),g("head")),x],["head",p(f.chest,f.head),A,p(g("chest"),g("head")),x],["upper_armL",p(f.upper_armL,f.forearmL),M,p(g("upperarml"),g("lowerarml")),y],["forearmL",p(f.forearmL,f.handL),M,p(g("lowerarml"),g("wristl")),y],["handL",p(f.forearmL,f.handL),M,p(g("lowerarml"),g("wristl")),y],["upper_armR",p(f.upper_armR,f.forearmR),R,p(g("upperarmr"),g("lowerarmr")),_],["forearmR",p(f.forearmR,f.handR),R,p(g("lowerarmr"),g("wristr")),_],["handR",p(f.forearmR,f.handR),R,p(g("lowerarmr"),g("wristr")),_],["thighL",p(f.thighL,f.shinL),F,p(g("upperlegl"),g("lowerlegl")),x],["shinL",p(f.shinL,f.footL),F,p(g("lowerlegl"),g("footl")),x],["footL",p(f.footL,f.toeL),F,p(g("footl"),g("toesl")),x],["thighR",p(f.thighR,f.shinR),T,p(g("upperlegr"),g("lowerlegr")),x],["shinR",p(f.shinR,f.footR),T,p(g("lowerlegr"),g("footr")),x],["footR",p(f.footR,f.toeR),T,p(g("footr"),g("toesr")),x]],G=this.holder.getWorldQuaternion(new Dn);this.rest={},this.dRestInv={};for(const[W,V,K,se,ce]of H){const de=wb(V,K,se,ce),fe=h[W].getWorldQuaternion(new Dn);this.rest[W]=G.clone().invert().multiply(de.multiply(fe)),this.dRestInv[W]=v[Ed[W]].getWorldQuaternion(new Dn).invert()}this.bindHip=this.holder.worldToLocal(f.spine.clone()),this.driverHip=g("hips");const Y=f.thighL.distanceTo(f.shinL)+f.shinL.distanceTo(f.footL),Q=g("upperlegl").distanceTo(g("lowerlegl"))+g("lowerlegl").distanceTo(g("footl"));this.hipRatio=Y/Q/this.s,this.gear=new xt,this.root.add(this.gear);const z=l.sword;if(z){const W=z.geometry.clone();W.computeBoundingBox();const V=W.boundingBox,K=V.getSize(new sn),se=K.x>K.y?K.x>K.z?"x":"z":K.y>K.z?"y":"z",ce=se==="x"?"y":"x",de=se==="z"?"y":"z",fe=W.attributes.position;let k=0,j=0;const $=K[se];for(let oe=0;oe<fe.count;oe++){const ge=(fe["get"+se.toUpperCase()](oe)-V.min[se])/$,B=Math.hypot(fe["get"+ce.toUpperCase()](oe)-(V.min[ce]+V.max[ce])/2,fe["get"+de.toUpperCase()](oe)-(V.min[de]+V.max[de])/2);ge<.3&&(k=Math.max(k,B)),ge>.7&&(j=Math.max(j,B))}const J=k>j,ae=new sn;ae[se]=J?1:-1;const we=V.getCenter(new sn);we[se]=J?V.min[se]+$*.1:V.max[se]-$*.1,W.translate(-we.x,-we.y,-we.z),W.applyQuaternion(new Dn().setFromUnitVectors(ae,new sn(0,1,0)));const Ce=z.getWorldScale(new sn).x,We=new ct(W,a);We.scale.setScalar(Ce),We.castShadow=!0,We.frustumCulled=!1,this.swordHolder=new xt,this.swordHolder.add(We),this.gear.add(this.swordHolder),this.bladeLen=$*Ce*.92,z.visible=!1}else this.bladeLen=1;l.shield&&(l.shield.visible=!1);for(const[W,V]of Object.entries(l))/sheath|scabbard/i.test(W)&&(V.visible=!1);this.handL=new xt,this.gear.add(this.handL),this._royalHead(e.royal),this._cape(),this._shield(),this._footProbes(),this.pose="Idle",this.armBlend=1,this.groundOffset=null,this.tilt=0,this._tilt=0,this.lift=0,this._q=new Dn,this._q2=new Dn,this._v=new sn,this.update(0)}get busy(){return this.driver.busy}show(e,t){e==="1H_Sword"&&this.swordHolder&&(this.swordHolder.visible=t),e==="Badge_Shield"&&this.royalShield&&(this.royalShield.visible=t)}loop(e,t){this.busy<=0&&(this.pose=e),this.driver.loop(e,t)}locomotion(e){this.busy<=0&&(this.pose="Locomotion"),this.driver.locomotion(e)}once(e,t,n){return this.pose=e,this.armBlend=0,this.driver.once(e,t,n)}release(){this.driver.release(),this.tilt=this._tilt=0}weapon(e,t){this.swordHolder.updateWorldMatrix(!0,!1),this.swordHolder.getWorldPosition(e),t.set(0,1,0).applyQuaternion(this.swordHolder.getWorldQuaternion(this._q)).multiplyScalar(this.bladeLen).add(e)}update(e){const t=this.driver;t.tilt=0,t.lift=0,t.update(e),t.model.updateMatrixWorld(!0),this._adultGait(e),this._tilt+=(this.tilt-this._tilt)*(this.lift>.05?1:Math.min(1,e*12));const n=this.lift>.05?0:Math.min(1,Math.abs(this._tilt)/(Math.PI/2));this.pivot.rotation.x=this._tilt;const i=this.height/2-n*(this.height/2-.3)+this.lift;this.pivot.position.y=i,this.root.updateMatrixWorld(!0);const r=this.bones,o=this.D,a=this._q,c=this._q2,l=this._v,h=this.holder.getWorldQuaternion(new Dn);o.hips.getWorldPosition(l),l.sub(this.driverHip).multiplyScalar(this.hipRatio).add(this.bindHip),this.fbxLocalToBone(r.spine,l);for(const u of Mb){const f=r[u];o[Ed[u]].getWorldQuaternion(a).multiply(this.dRestInv[u]).multiply(this.rest[u]),a.premultiply(h),f.parent.updateWorldMatrix(!0,!1),f.quaternion.copy(f.parent.getWorldQuaternion(c).invert().multiply(a)),f.updateWorldMatrix(!1,!1)}if(this.root.updateMatrixWorld(!0),/Dodge|Death|Jump|Sit|Spellcast_Long/.test(this.pose))this.groundOffset=null;else{let u=1/0;for(const{mesh:f,index:d}of this.footProbes)l.fromBufferAttribute(f.geometry.attributes.position,d),f.applyBoneTransform(d,l),f.localToWorld(l),this.root.worldToLocal(l),u=Math.min(u,l.y);if(Number.isFinite(u)){const f=-u;this.groundOffset=this.groundOffset===null?f:this.groundOffset+(f-this.groundOffset)*(1-Math.exp(-e*22)),this.pivot.position.y=i+this.groundOffset}this.root.updateMatrixWorld(!0)}if(this._updateRegalia(e),this.swordHolder){r.handR.updateWorldMatrix(!0,!1);const u=this.root.getWorldQuaternion(c);this.swordHolder.position.copy(this.root.worldToLocal(r.handR.getWorldPosition(l))),o.handslotr.getWorldQuaternion(a).premultiply(h),this.swordHolder.position.add(l.set(0,1,0).applyQuaternion(a).multiplyScalar(.02).applyQuaternion(u.clone().invert())),this.swordHolder.quaternion.copy(u.invert().multiply(a))}}_royalHead(e){if(!e)return;e.scene.updateMatrixWorld(!0);let t;e.scene.traverse(u=>{u.isMesh&&!t&&(t=u)});const n=t.geometry.clone();n.applyMatrix4(t.matrixWorld),n.computeBoundingBox();const i=n.boundingBox,r=this.height/(i.max.y-i.min.y);n.translate(-(i.min.x+i.max.x)/2,-i.min.y,-(i.min.z+i.max.z)/2),n.scale(r,r,r);const o=[],a=n.attributes.position,c=n.index;for(let u=0;u<c.count;u+=3)(a.getY(c.getX(u))+a.getY(c.getX(u+1))+a.getY(c.getX(u+2)))/3>this.height*.815&&o.push(c.getX(u),c.getX(u+1),c.getX(u+2));n.setIndex(o),n.translate(0,-this.height*.84,0);const l=t.material.clone();l.emissive=new Se(0),l.metalness=.38,l.roughness=.4,l.envMapIntensity=1.8;const h=new ct(n,l);h.castShadow=!0,this.royalHead=new xt,this.royalHead.add(h),this.gear.add(this.royalHead),this.materials.push(l),this.holder.traverse(u=>{if(!u.isSkinnedMesh)return;const f=u.skeleton.bones.findIndex(y=>y.name==="head");if(f<0)return;const d=u.geometry.clone(),m=d.index,v=d.attributes.skinIndex,g=d.attributes.skinWeight,p=[],x=y=>{let P=0;for(let A=0;A<4;A++)v.array[y*4+A]===f&&(P+=g.array[y*4+A]);return P>.45},_=m?m.count:d.attributes.position.count;for(let y=0;y<_;y+=3){const P=m?m.getX(y):y,A=m?m.getX(y+1):y+1,D=m?m.getX(y+2):y+2;+x(P)+ +x(A)+ +x(D)<2&&p.push(P,A,D)}d.setIndex(p),u.geometry=d})}_adultGait(e){const t=this.busy<=0&&/^(Idle|Locomotion|Walking_A|Running_A)$/.test(this.pose);if(this.armBlend+=((t?1:0)-this.armBlend)*(1-Math.exp(-e*16)),this.armBlend<.001)return;const n=this.D,i=n.chest.getWorldQuaternion(new Dn),r=this.driver.gait.run,o=this.driver.gait.moving,a=(c,l,h)=>{const u=n[c],f=n[l].getWorldPosition(new sn).sub(u.getWorldPosition(new sn)).normalize();h.normalize().applyQuaternion(i);const d=new Dn().setFromUnitVectors(f,h);d.slerp(new Dn,1-this.armBlend);const m=d.multiply(u.getWorldQuaternion(new Dn));u.quaternion.copy(u.parent.getWorldQuaternion(new Dn).invert().multiply(m)),u.updateWorldMatrix(!1,!0)};for(const[c,l]of[["l",1],["r",-1]]){const h=n["foot"+c].getWorldPosition(new sn).sub(n.hips.getWorldPosition(new sn)),u=o*jt.clamp(-h.z*(1+.6*r),-.45,.45);a("upperarm"+c,"lowerarm"+c,new sn(l*.15,-1,u)),a("lowerarm"+c,"wrist"+c,new sn(l*.04,-1+.28*r,.16+.49*r+u*.65))}this.driver.model.updateMatrixWorld(!0)}_footProbes(){this.footProbes=[],this.holder.traverse(e=>{if(!e.isSkinnedMesh)return;const t=new Set(e.skeleton.bones.flatMap((h,u)=>/^(foot|toe)[LR]$/.test(h.name)?[u]:[])),n=e.geometry,i=n.attributes.skinIndex,r=n.attributes.skinWeight,o=[],a=new sn;let c=1/0;for(let h=0;h<n.attributes.position.count;h++){let u=0;for(let f=0;f<4;f++)t.has(i.array[h*4+f])&&(u+=r.array[h*4+f]);u<.65||(a.fromBufferAttribute(n.attributes.position,h),e.applyBoneTransform(h,a),e.localToWorld(a),c=Math.min(c,a.y),o.push({mesh:e,index:h,y:a.y}))}const l=o.filter(h=>h.y<c+.025);this.footProbes.push(...l.filter((h,u)=>u%Math.max(1,Math.floor(l.length/24))===0))})}_shield(){const e=new mu;e.moveTo(-.25,.28),e.lineTo(.25,.28),e.lineTo(.23,-.08),e.quadraticCurveTo(.1,-.3,0,-.38),e.quadraticCurveTo(-.1,-.3,-.23,-.08),e.closePath();const t=new bt({color:12175062,metalness:.8,roughness:.3}),n=new ct(new gu(e,{depth:.035,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,steps:1}),t),i=new bt({map:Bp(),roughness:.7,metalness:.1}),r=new xu(e),o=r.attributes.uv;for(let c=0;c<o.count;c++)o.setXY(c,(o.getX(c)+.25)/.5,(o.getY(c)+.38)/.66);const a=new ct(r,i);a.scale.set(.88,.9,1),a.position.z=.055,this.royalShield=new xt,this.royalShield.add(n,a),this.royalShield.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),this.gear.add(this.royalShield),this.materials.push(t,i)}_cape(){const e=new Ri(1,1,10,12),t=new bt({color:1847380,roughness:.86,side:rn});this.cape=new ct(e,t),this.cape.castShadow=this.cape.receiveShadow=!0,this.gear.add(this.cape),this.materials.push(t),this.cloth=new _b(this.root,this.cape,this.height),this.materials.push(this.cloth.trimMaterial),this._shoulderL=new sn,this._shoulderR=new sn}_updateRegalia(e){const t=this._q,n=this._v,i=this.root.getWorldQuaternion(new Dn),r=(o,a,c)=>{o.position.copy(this.root.worldToLocal(a.getWorldPosition(n))),a.getWorldQuaternion(t).multiply(this.rest[c].clone().invert()),o.quaternion.copy(i.clone().invert().multiply(t))};this.royalHead&&r(this.royalHead,this.bones.head,"head"),this.cape.position.set(0,0,0),this.cape.quaternion.identity(),this.bones.chest.getWorldQuaternion(t).multiply(this.rest.chest.clone().invert()),this.bones.upper_armL.getWorldPosition(this._shoulderL),this.bones.upper_armR.getWorldPosition(this._shoulderR),this._shoulderL.lerp(this._shoulderR,.5),this.cloth.update(e,this._shoulderL,t,this.groundY??this.root.position.y),r(this.royalShield,this.bones.forearmL,"forearmL"),this.royalShield.position.lerp(this.root.worldToLocal(this.bones.handL.getWorldPosition(n)),.5),this.royalShield.position.add(n.set(0,0,.14).applyQuaternion(this.royalShield.quaternion)),this.handL.position.copy(this.root.worldToLocal(this.bones.handL.getWorldPosition(n))),this.D.handslotl.getWorldQuaternion(t).premultiply(this.holder.getWorldQuaternion(new Dn)),this.handL.quaternion.copy(i.clone().invert().multiply(t))}fbxLocalToBone(e,t){this.holder.updateWorldMatrix(!0,!1),this.holder.localToWorld(t),e.parent.updateWorldMatrix(!0,!1),e.position.copy(e.parent.worldToLocal(t))}}const Rd=(s,e)=>1-Math.exp(-s*e);function Au(s){s.vx=s.vz=s.vy=s.speed=0,s.jumpBuffer=0,s.coyote=.1,s.onGround=!0}function Sb(s,e,{mx:t,mz:n,yaw:i,run:r,enabled:o,attacking:a=!1,heightAt:c,walkable:l,resolve:h}){const u=t!==0||n!==0,f=Math.hypot(t,n)||1;t/=f,n/=f;const d=-Math.sin(i)*n+Math.cos(i)*t,m=-Math.cos(i)*n-Math.sin(i)*t,v=o&&u?a?1.2:s.blocking?1.6:r?6.8:3.2:0,g=o?s.onGround?u?9:14:5:32,p=Rd(g,e),x=s.vx||0,_=s.vz||0;s.vx=x+(d*v-x)*p,s.vz=_+(m*v-_)*p;let y=d*v*e+(x-d*v)*p/g,P=m*v*e+(_-m*v)*p/g;if(u&&o&&!a){const W=Math.atan2(Math.sin(Math.atan2(d,m)-s.facing),Math.cos(Math.atan2(d,m)-s.facing));s.facing+=Math.max(-8*e,Math.min(8*e,W*Rd(12,e)))}const A=e>0?Math.hypot(y,P)/e:0,D=s.dodgeT>0?2.5:12,F=Math.exp(-D*e);y+=s.kx*(1-F)/D,P+=s.kz*(1-F)/D,s.kx*=F,s.kz*=F;const T=s.pos.x,M=s.pos.z,R=Math.max(1,Math.ceil(Math.hypot(y,P)/.18));for(let W=0;W<R;W++){const V=s.pos.x+y/R,K=s.pos.z+P/R;l(V,K)?(s.pos.x=V,s.pos.z=K):l(V,s.pos.z)?s.pos.x=V:l(s.pos.x,K)&&(s.pos.z=K),h(s.pos,.5)}const H=s.pos.x-T,G=s.pos.z-M;Math.abs(H)<Math.abs(y)*.1&&(s.vx=0),Math.abs(G)<Math.abs(P)*.1&&(s.vz=0),s.speed=e>0?Math.min(A,Math.hypot(H,G)/e):0;const Y=c(s.pos.x,s.pos.z);s.jumpBuffer=Math.max(0,(s.jumpBuffer||0)-e),s.coyote=s.onGround?.1:Math.max(0,(s.coyote||0)-e),s.onGround&&s.pos.y-Y>.28&&(s.onGround=!1);let Q=!1,z=!1;return o&&s.jumpBuffer>0&&s.coyote>0&&(s.vy=6.2,s.onGround=!1,s.jumpBuffer=s.coyote=0,Q=!0),s.onGround?(s.pos.y=Y,s.vy=0):(s.pos.y+=s.vy*e-9*e*e,s.vy-=18*e,s.pos.y<=Y&&s.vy<=0&&(s.pos.y=Y,s.vy=0,s.onGround=!0,z=!0)),{jumped:Q,landed:z}}function Tb(s,e=[3.2,2.6,1.6],t=16){const n=new Float32Array(t*2*3),i=new Float32Array(t*2),r=[];for(let u=0;u<t-1;u++){const f=u*2;r.push(f,f+1,f+2,f+1,f+3,f+2)}const o=new Wt;o.setAttribute("position",new an(n,3)),o.setAttribute("aAlpha",new an(i,1)),o.setIndex(r);const a=new pn({uniforms:{uColor:{value:new Se(...e)}},vertexShader:"attribute float aAlpha; varying float vA; void main() { vA = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 uColor; varying float vA; void main() { gl_FragColor = vec4(uColor * vA, vA); }",transparent:!0,blending:Rs,depthWrite:!1,side:rn}),c=new ct(o,a);c.frustumCulled=!1,s.add(c);const l=new Float32Array(t).fill(9);let h=0;return{push(u,f){if(n.copyWithin(6,0,(t-1)*6),l.copyWithin(1,0,t-1),n[0]=u.x,n[1]=u.y,n[2]=u.z,n[3]=f.x,n[4]=f.y,n[5]=f.z,l[0]=0,h===0)for(let d=1;d<t;d++)n.copyWithin(d*6,0,6);h=Math.min(t,h+1)},update(u){let f=!1;for(let d=0;d<t;d++){l[d]+=u;const m=d<h?Math.max(0,1-l[d]/.22):0;i[d*2]=m*.15,i[d*2+1]=m*.85,m>0&&(f=!0)}f||(h=0),c.visible=f,o.attributes.position.needsUpdate=!0,o.attributes.aAlpha.needsUpdate=!0}}}const gt={hitstop:0,slowT:0,slowScale:1,trauma:0,raw:.016,hit(s=.06){this.hitstop=Math.max(this.hitstop,s)},slow(s,e){this.slowScale=s,this.slowT=Math.max(this.slowT,e)},shake(s){this.trauma=Math.min(1,this.trauma+s)},step(s){return this.raw=s,this.trauma=Math.max(0,this.trauma-s*2.6),this.hitstop>0?(this.hitstop-=s,s*.04):this.slowT>0?(this.slowT-=s,s*this.slowScale):s},applyShake(s,e){const t=this.trauma*this.trauma;t<5e-4||(s.position.x+=Math.sin(e*47)*t*.22,s.position.y+=Math.sin(e*39+1.3)*t*.18,s.rotation.z+=Math.sin(e*31+2.1)*t*.012)}};function Ab(){return new Fp({uniforms:{tDiffuse:{value:null},uFlash:{value:0},uPunch:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float uFlash;
      uniform float uPunch;
      varying vec2 vUv;
      void main() {
        // impacts split the colour channels toward the edges of frame, like a lens taking a knock
        vec2 off = (vUv - 0.5) * uPunch * 0.035;
        vec3 c = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(vec3(l), c, 0.86);
        c *= mix(vec3(0.86, 0.97, 1.10), vec3(1.10, 1.0, 0.86), smoothstep(0.0, 0.8, l));
        c = pow(max(c, 0.0), vec3(1.16)) * 1.18;
        vec2 q = (vUv - 0.5) * vec2(1.0, 1.12);
        c *= mix(1.0, 0.42, smoothstep(0.28, 0.86, length(q)));
        c += vec3(1.0, 0.82, 0.7) * uFlash;
        gl_FragColor = vec4(c, 1.0);
      }`})}let Rn=null,ko=null;function Eb(){if(Rn)return;const s=window.AudioContext||window.webkitAudioContext;s&&(Rn=new s,ko=Rn.createGain(),ko.gain.value=.5,ko.connect(Rn.destination))}function Ii({type:s="sine",f0:e,f1:t=e,dur:n,gain:i=.3,delay:r=0}){if(!Rn)return;const o=Rn.currentTime+r,a=Rn.createOscillator(),c=Rn.createGain();a.type=s,a.frequency.setValueAtTime(e,o),a.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+n),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+Math.min(.03,n*.3)),c.gain.exponentialRampToValueAtTime(1e-4,o+n),a.connect(c).connect(ko),a.start(o),a.stop(o+n+.05)}function ws({dur:s,gain:e=.3,freq:t=1200,q:n=1,delay:i=0,sweep:r=1}){if(!Rn)return;const o=Rn.currentTime+i,a=Math.floor(Rn.sampleRate*s),c=Rn.createBuffer(1,a,Rn.sampleRate),l=c.getChannelData(0);for(let d=0;d<a;d++)l[d]=Math.random()*2-1;const h=Rn.createBufferSource();h.buffer=c;const u=Rn.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(t,o),u.frequency.exponentialRampToValueAtTime(Math.max(40,t*r),o+s),u.Q.value=n;const f=Rn.createGain();f.gain.setValueAtTime(e,o),f.gain.exponentialRampToValueAtTime(1e-4,o+s),h.connect(u).connect(f).connect(ko),h.start(o)}const qt={whistle(){Ii({f0:1700,f1:2700,dur:.22,gain:.25}),Ii({f0:2700,f1:2100,dur:.38,gain:.25,delay:.24})},swing(){ws({dur:.18,gain:.25,freq:900,q:.8,sweep:3})},hit(){ws({dur:.12,gain:.5,freq:2600,q:2}),Ii({type:"triangle",f0:900,f1:300,dur:.12,gain:.2})},hurt(){Ii({type:"sawtooth",f0:220,f1:90,dur:.22,gain:.25})},block(){Ii({type:"square",f0:1400,f1:700,dur:.08,gain:.15}),ws({dur:.1,gain:.3,freq:3500,q:3})},bow(){Ii({type:"triangle",f0:320,f1:110,dur:.16,gain:.3}),ws({dur:.2,gain:.12,freq:3e3,sweep:.4})},fire(){ws({dur:.7,gain:.35,freq:500,q:.6,sweep:.3})},boom(){ws({dur:.9,gain:.7,freq:180,q:.5,sweep:.3}),Ii({f0:110,f1:35,dur:.7,gain:.5})},chain(){for(let s=0;s<5;s++)Ii({type:"square",f0:1900+s*160,f1:1200,dur:.07,gain:.08,delay:s*.07})},roar(){Ii({type:"sawtooth",f0:150,f1:55,dur:1.3,gain:.4}),ws({dur:1.3,gain:.35,freq:300,q:.7,sweep:.5})},gallop(){ws({dur:.07,gain:.18,freq:220,q:1})},fanfare(){[523,659,784,1047].forEach((s,e)=>Ii({type:"triangle",f0:s,dur:.35,gain:.25,delay:e*.16}))}},Di=new Audio;Di.loop=!0;Di.volume=.6;let Vl="";const Ys={get name(){return Vl},get playing(){return!Di.paused},has(){return!!Di.src},async findDefault(){for(const s of["golden-brown.mp3","track.mp3"])try{const e=await fetch(`/play/knight/music/${s}`,{method:"HEAD"});if(e.ok&&(e.headers.get("content-type")||"").startsWith("audio"))return Di.src=`/play/knight/music/${s}`,Vl=s.replace(/\.mp3$/,"").replace(/-/g," "),!0}catch{}return!1},loadFile(s){return Di.src=URL.createObjectURL(s),Vl=s.name.replace(/\.[^.]+$/,""),Di.play().catch(()=>{})},toggle(){Di.paused?Di.play().catch(()=>{}):Di.pause()}};function Bc(s=11563263,e=.85){const t=new xt,n=new bt({color:2758720,emissive:s,emissiveIntensity:2.4,roughness:.4}),i=new oo(.1,.028,6,12),r=[];for(let o=0;o<3;o++){const a=new xt,c=18;for(let l=0;l<c;l++){const h=l/c*Math.PI*2,u=new ct(i,n);u.position.set(Math.cos(h)*e,0,Math.sin(h)*e),u.rotation.set(l%2?Math.PI/2:0,-h,0),u.scale.set(1.35,1,1),a.add(u)}a.position.y=.45+o*.5,a.rotation.z=(o-1)*.28,t.add(a),r.push(a)}return t.visible=!1,{group:t,update(o,a=1){r.forEach((c,l)=>{c.rotation.y=o*(1.6+l*.5)*(l%2?-1:1),c.rotation.x=Math.sin(o*1.3+l)*.22}),t.scale.setScalar(.6+.4*a+Math.sin(o*6)*.03),n.emissiveIntensity=1.8+Math.sin(o*8)*.7}}}function Rb(s,e=24){const t=new Hi(.014,.014,.85,5);t.rotateX(Math.PI/2);const n=new oa(.035,.12,5);n.rotateX(Math.PI/2),n.translate(0,0,.48);const i=new bt({color:8016432,roughness:.8}),r=new bt({color:14673390,metalness:1,roughness:.25}),o=new bt({color:11542068,side:rn}),a=[];for(let h=0;h<e;h++){const u=new xt;u.add(new ct(t,i),new ct(n,r));const f=new ct(new Ri(.1,.16),o);f.rotation.y=Math.PI/2,f.position.z=-.36;const d=f.clone();d.rotation.set(0,Math.PI/2,Math.PI/2),u.add(f,d),u.visible=!1,s.add(u),a.push({g:u,vel:new U,life:0,flying:!1})}let c=0;const l=new U;return{fire(h,u,f=58){const d=a[c++%e];d.g.position.copy(h),d.vel.copy(u).multiplyScalar(f),d.life=7,d.flying=!0,d.g.visible=!0},update(h,u){for(const f of a){if(f.life<=0)continue;if(f.life-=h,f.life<=0){f.g.visible=!1;continue}if(!f.flying)continue;f.vel.y-=9*h;const d=3;for(let m=0;m<d&&f.flying;m++)f.g.position.addScaledVector(f.vel,h/d),u(f.g.position)?(f.flying=!1,f.life=0,f.g.visible=!1):f.g.position.y<Mt(f.g.position.x,f.g.position.z)&&(f.flying=!1,f.life=Math.min(f.life,4));f.g.lookAt(l.copy(f.g.position).add(f.vel))}}}}function Eu(s,e=[6,2.4,.5],t=[2.2,.6,.08],n=16742946){const i=new Xn({color:new Se(...e)}),r=new Xn({color:new Se(...t),transparent:!0,opacity:.55,blending:Rs,depthWrite:!1}),o=new Oi(1,14,10),a=[];for(let m=0;m<6;m++){const v=new xt,g=new ct(o,i);g.scale.setScalar(.55);const p=new ct(o,r);p.scale.setScalar(1.15),v.add(g,p),v.visible=!1,s.add(v),a.push({g:v,vel:new U,alive:!1,age:0})}const c=[];for(let m=0;m<90;m++){const v=new ct(o,r.clone());v.visible=!1,s.add(v),c.push({m:v,life:0,max:1,grow:1,vel:new U})}let l=0;function h(m,v,g,p,x,_=t[0],y=t[1],P=t[2]){const A=c[l++%c.length];A.m.position.copy(m),A.m.scale.setScalar(v),A.m.material.color.setRGB(_,y,P),A.life=A.max=g,A.grow=p,A.vel.copy(x||u),A.m.visible=!0}const u=new U,f=new Jo(n,0,60,1.6);s.add(f);const d=new U;return{launch(m,v,g=30,p=0){const x=a.find(y=>!y.alive);if(!x)return;x.g.position.copy(m);const _=Math.max(.25,m.distanceTo(v)/g);x.vel.subVectors(v,m).divideScalar(_),x.vel.y+=.5*p*_,x.grav=p,x.alive=!0,x.age=0,x.g.visible=!0},explode(m){for(let v=0;v<16;v++)d.set(Math.random()-.5,Math.random()*.8,Math.random()-.5).multiplyScalar(9),h(m,.7+Math.random()*.7,.5+Math.random()*.5,2,d,t[0]*1.2,t[1]*(.8+Math.random()),t[2]);h(m,1.4,.3,6,u,t[0]*1.6+.5,t[1]*2+1,t[2]*3+.5)},spark(m,v=3.2,g=2.2,p=.9,x=7){for(let _=0;_<x;_++)d.set(Math.random()-.5,Math.random()*.9,Math.random()-.5).multiplyScalar(11),h(m,.09+Math.random()*.08,.22+Math.random()*.2,-1.5,d,v,g,p)},update(m,v,g=null){let p=0;for(const x of a)x.alive&&(x.age+=m,x.vel.y-=(x.grav||0)*m,x.g.position.addScaledVector(x.vel,m),x.g.scale.setScalar(1+Math.sin(x.age*30)*.08),d.set((Math.random()-.5)*2,Math.random()*2,(Math.random()-.5)*2),h(x.g.position,.75,.45,.6,d),f.position.copy(x.g.position),p=60,(x.g.position.y<=Mt(x.g.position.x,x.g.position.z)+.4||x.age>6||g&&g(x.g.position))&&(x.alive=!1,x.g.visible=!1,this.explode(x.g.position),v(x.g.position),p=80));f.intensity+=(p-f.intensity)*Math.min(1,m*10);for(const x of c){if(x.life<=0)continue;if(x.life-=m,x.life<=0){x.m.visible=!1;continue}const _=x.life/x.max;x.m.position.addScaledVector(x.vel,m),x.vel.multiplyScalar(1-m*2.5),x.m.scale.multiplyScalar(1+x.grow*m),x.m.material.opacity=_*.6}}}}function Cb(){const s=new xt,e=new bt({color:7028514,roughness:.7}),t=new ct(new oo(.62,.028,6,20,Math.PI*.8),e);t.rotation.z=Math.PI*.6,t.castShadow=!0;const n=new ct(new Hi(.006,.006,1.18,4),new Xn({color:15919832}));return n.position.x=-.19,s.add(t,n),s}function Pb(s){const e=new Hi(1,1,90,12,1,!0);e.translate(0,45,0);const t=new _u(.86,1,64);t.rotateX(-Math.PI/2);const n=c=>new ct(c,new Xn({transparent:!0,blending:Rs,depthWrite:!1,side:rn})),i=[],r=[];for(let c=0;c<26;c++){const l=n(e),h=n(e);l.add(h),h.scale.set(.35,1,.35),h.material.color.setRGB(5,4.2,3.6),l.visible=!1,s.add(l),i.push({m:l,core:h,life:0,max:1,size:1})}for(let c=0;c<12;c++){const l=n(t);l.visible=!1,s.add(l),r.push({m:l,life:0,max:1,radius:1})}let o=0,a=0;return{bolt(c,l=1,h=4.2,u=.35,f=.3){const d=i[o++%i.length];d.m.position.set(c.x,Mt(c.x,c.z)-1,c.z),d.m.material.color.setRGB(h,u,f),d.life=d.max=.7,d.size=l,d.m.visible=!0,this.ring(c,7*l,h,u,f,.6)},ring(c,l,h=2.4,u=.6,f=3.4,d=.8){const m=r[a++%r.length];m.m.position.set(c.x,Mt(c.x,c.z)+.25,c.z),m.m.material.color.setRGB(h,u,f),m.life=m.max=d,m.radius=l,m.m.visible=!0},update(c){for(const l of i){if(l.life<=0)continue;l.life-=c;const h=Math.max(0,l.life/l.max),u=l.size*(.25+2.2*h*h);l.m.scale.set(u,1,u),l.m.material.opacity=h,l.core.material.opacity=h,l.m.visible=l.life>0}for(const l of r){if(l.life<=0)continue;l.life-=c;const h=Math.max(0,l.life/l.max),u=l.radius*(1-h*h);l.m.scale.set(u,1,u),l.m.material.opacity=h,l.m.visible=l.life>0}}}}const Ib=`
  float fhash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float fnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(fhash(i), fhash(i + vec2(1.0, 0.0)), f.x), mix(fhash(i + vec2(0.0, 1.0)), fhash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float ffbm(vec2 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { s += a * fnoise(p); p = p * 2.07 + vec2(3.1, 1.7); a *= 0.5; }
    return s;
  }
`;function Cd(s){return new pn({uniforms:{uTime:{value:0},uColor:{value:new Se(2.4,.7,.1)},uFade:{value:1},uSeed:{value:Math.random()*50}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uTime, uFade, uSeed; uniform vec3 uColor; varying vec2 vUv;
      ${Ib}
      void main() {
        float f;
        ${s?`vec2 q = vUv * 2.0 - 1.0;
             float r = length(q), a = atan(q.y, q.x);
             float n = ffbm(vec2(a * 1.6 + uSeed + uTime * 0.6, r * 3.5 - uTime * 1.4));
             float n2 = ffbm(q * 3.0 + vec2(uTime * 0.5, -uTime * 0.4) + uSeed);
             f = smoothstep(0.35, 0.95, (1.0 - r) * 1.5 * (0.45 + n) + n2 * 0.3) * (1.0 - smoothstep(0.75, 1.0, r));`:`float x = vUv.x * 2.0 - 1.0, y = vUv.y;
             float n = ffbm(vec2(x * 1.6 + uSeed, y * 2.2 - uTime * 2.2));
             float n2 = ffbm(vec2(x * 4.0 - uSeed, y * 5.0 - uTime * 3.6));
             x += (n2 - 0.5) * 0.5 * y;                         // tongues lick sideways as they rise
             float mask = (1.0 - y) * (1.0 - x * x * (1.0 + 2.5 * y));
             f = smoothstep(0.22, 0.85, mask * (0.5 + 1.1 * n) + n2 * 0.25 - y * 0.25);`}
        vec3 col = mix(uColor * 0.75, vec3(1.5, 1.25, 1.0), smoothstep(0.62, 1.0, f)) * f;
        gl_FragColor = vec4(col * uFade, f * uFade);
      }`,transparent:!0,blending:Rs,depthWrite:!1,side:rn})}function Lb(s){const e=new Ri(1,1);e.translate(0,.5,0);const t=new Ri(1,1);t.rotateX(-Math.PI/2);const n=[];for(let r=0;r<8;r++){const o=new xt,a=Cd(!1),c=Cd(!0);for(let h=0;h<4;h++){const u=new ct(e,a);u.rotation.y=h/4*Math.PI,o.add(u)}const l=new ct(t,c);l.position.y=.12,o.add(l),o.visible=!1,s.add(o),n.push({g:o,flame:a,floor:c,d:l,life:0,max:1,radius:1,owner:""})}let i=0;return{add(r,o,a,c=2.4,l=.7,h=.1,u=4){const f=n[i++%n.length];f.g.position.set(r.x,Mt(r.x,r.z),r.z),f.life=f.max=u,f.radius=o,f.owner=a,f.g.visible=!0,f.flame.uniforms.uColor.value.setRGB(c,l,h),f.floor.uniforms.uColor.value.setRGB(c,l,h),f.g.children.forEach(d=>d!==f.d&&d.scale.set(o*2.3,o*1.9,1)),f.d.scale.set(o*3,1,o*3)},update(r,o,a){for(const c of n){if(c.life<=0)continue;if(c.life-=r,c.life<=0){c.g.visible=!1;continue}const l=Math.min(1,c.life/(c.max*.35))*Math.min(1,(c.max-c.life)/.15);c.flame.uniforms.uTime.value=c.floor.uniforms.uTime.value=o,c.flame.uniforms.uFade.value=l,c.floor.uniforms.uFade.value=l*.8,a({pos:c.g.position,radius:c.radius,owner:c.owner})}}}}function Db(s){const t=new oo(.13,.034,5,10),n=[];for(let h=0;h<14;h++){const u=new bt({color:2363416,emissive:16724032,emissiveIntensity:2.2,roughness:.4}),f=new ts(t,u,40);f.frustumCulled=!1,f.visible=!1,s.add(f),n.push({m:f,life:0,age:0,from:null,to:null})}let i=0;const r=new U,o=new U,a=new U,c=new U,l=new Bt;return{link(h,u,f,d=16724032){const m=n[i++%n.length];m.from=h,m.to=u,m.life=f,m.age=0,m.m.material.emissive.set(d),m.m.visible=!0},update(h,u){for(const f of n){if(f.life<=0)continue;if(f.life-=h,f.age+=h,f.life<=0){f.m.visible=!1;continue}r.copy(f.from()),o.copy(f.to());const d=r.distanceTo(o),m=Math.min(1,f.age/.22),v=Math.min(1,f.life/.3),g=Math.min(40,Math.max(2,Math.ceil(d/.42)));c.subVectors(o,r).normalize();for(let p=0;p<40;p++){if(p>=g)l.scale.setScalar(0);else{const x=p/(g-1)*m;a.lerpVectors(r,o,x),a.y-=Math.sin(Math.PI*x)*Math.min(2.2,d*.08)*(1-.5*Math.sin(u*9+p)),l.position.copy(a),l.lookAt(a.x+c.x,a.y+c.y,a.z+c.z),l.rotateZ(p%2?Math.PI/2:0),l.rotateY(Math.PI/2),l.scale.set(1.5*v,v,v)}l.updateMatrix(),f.m.setMatrixAt(p,l.matrix)}f.m.instanceMatrix.needsUpdate=!0}}}}const Qt=s=>document.getElementById(s),fa=Qt("begin"),Qr=Qt("scene"),$n=new Xy({canvas:Qr,antialias:!1,powerPreference:"high-performance"}),Pd=1,Vh=Math.min(window.devicePixelRatio||1,1.75);let qs=Math.min(Vh,1.25);$n.setPixelRatio(qs);$n.setSize(window.innerWidth,window.innerHeight);$n.shadowMap.enabled=!0;$n.shadowMap.type=Zh;$n.toneMapping=Jh;$n.toneMappingExposure=.92;const kt=new hu;kt.fog=new lu(new Se().setRGB(.78,.6,.46),75e-5);const un=new gn(58,window.innerWidth/window.innerHeight,.4,9500);un.layers.enable(1);const ki=new Fc(16764828,4.4);ki.castShadow=!0;ki.shadow.mapSize.set(2048,2048);const eo=ki.shadow.camera;eo.left=eo.bottom=-60;eo.right=eo.top=60;eo.near=1;eo.far=520;ki.shadow.bias=-4e-4;ki.shadow.normalBias=.06;kt.add(ki,ki.target);kt.add(new WM(9414878,4999724,.5));const $t=await sb(s=>fa.textContent=`Loading… ${Math.round(s*100)}%`),Ru=T1();kt.add(Ru.mesh);kt.environment=Ru.makeEnvironment($n);kt.environmentIntensity=.5;kt.add(w1({grass:$t.grass,rock:$t.rock}));const sm=R1();kt.add(sm.mesh);kt.add(L1());const zc=D1();kt.add(zc.group);const Nb=B1(kt,zc.obstacles),rm=(()=>{const e=Ci(8),t=new Float32Array(500*3),n=new Float32Array(500*3);for(let a=0;a<500*3;a++)t[a]=e()*70,n[a]=e();const i=new Wt;i.setAttribute("position",new an(t,3)),i.setAttribute("aSeed",new an(n,3));const r=new pn({uniforms:{uTime:Jn,uCam:{value:new U},uScale:{value:900}},vertexShader:`
      attribute vec3 aSeed;
      uniform float uTime; uniform vec3 uCam; uniform float uScale;
      varying float vAlpha; varying float vTint;
      void main() {
        vec3 box = vec3(70.0, 26.0, 70.0);
        vec3 p = position * vec3(1.0, 26.0 / 70.0, 1.0);
        p += vec3(sin(uTime * 0.3 + aSeed.x * 6.28) * 1.5 + uTime * 0.7,
                  sin(uTime * 0.2 + aSeed.y * 6.28) * 1.2,
                  cos(uTime * 0.25 + aSeed.z * 6.28) * 1.5 + uTime * 0.25);
        p = mod(p - uCam + box * 0.5, box) - box * 0.5 + uCam;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (0.05 + 0.07 * aSeed.y) * uScale / -mv.z;
        vAlpha = (1.0 - smoothstep(20.0, 34.0, length(p - uCam))) * (0.55 + 0.45 * sin(uTime * 2.0 + aSeed.x * 40.0));
        vTint = aSeed.z;
      }`,fragmentShader:`
      varying float vAlpha; varying float vTint;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.1, d) * vAlpha;
        vec3 c = mix(vec3(1.0, 0.96, 0.75), vec3(1.0, 0.75, 0.85), step(0.7, vTint));
        gl_FragColor = vec4(c * a * 0.9, a);
      }`,transparent:!0,depthWrite:!1,blending:Rs}),o=new wp(i,r);return o.frustumCulled=!1,o.layers.set(1),kt.add(o),r})(),ei=new U,er=new U,to=(s,e,t)=>{let n=(e-s+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),s+n*t},Kt=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z);function Ks(s,e){I1(s,e);for(const[t,n,i]of zc.obstacles){const r=s.x-t,o=s.z-n,a=Math.hypot(r,o),c=i+e;a<c&&a>1e-4&&(s.x=t+r/a*c,s.z=n+o/a*c)}}const Ws=(s,e)=>Mt(s,e)>-.75&&Math.hypot(s,e)<y1,Ro=[],tr=(s,e)=>Ro.push({t:s,fn:e}),Ub=Qt("overlay"),Fb=Qt("hud"),Id=Qt("prompt"),Gh=Qt("caption"),kb=Qt("place"),nc=Qt("objective"),Ob=Qt("hpfill"),Bb=Qt("weapon"),da=Qt("boss"),Cu=Qt("bossfill"),zb=Qt("crosshair"),Ld=Qt("hurt"),om=Qt("fallen"),Hb=Qt("musicLabel"),Vb=Qt("mpfill"),ea=Qt("bars"),ic=Qt("card"),Gl={lance:Qt("pw-lance"),chains:Qt("pw-chains"),judge:Qt("pw-judge")};function am(s,e,t=4){ic.children[0].textContent=s,ic.children[1].textContent=e,ic.classList.remove("hidden"),setTimeout(()=>ic.classList.add("hidden"),t*1e3)}let Wh=0;function Tn(s,e=5.5){Gh.textContent=s,Gh.classList.remove("hidden"),Wh=e}const Gb={haldreon:Hl($t.mage,$t.haldreon.scene,zl.haldreon,2.05),ivory:Hl($t.mage,$t.ivory.scene,zl.ivory,2.5),velkaroth:Hl($t.mage,$t.velkaroth.scene,zl.velkaroth,2.9)},Et=new bb({fbx:$t.knight,royal:$t.haldreon,maps:{color:$t.knightColor,normal:$t.knightNormal,rough:$t.knightRough,metal:$t.knightMetal,ao:$t.knightAO}},pb($t.mage),2.05),cm=Tb(kt);kt.add(Et.root);const Hc=Cb();Hc.visible=!1;Hc.rotation.set(0,Math.PI/2,0);Et.handL?.add(Hc);const lm=new U(2,0,34),S={pos:lm.clone(),vy:0,vx:0,vz:0,jumpBuffer:0,coyote:.1,onGround:!0,facing:Math.PI,speed:0,hp:100,dead:!1,weapon:"sword",arrows:30,atkCD:0,swing:0,blocking:!1,rooted:0,mounted:!1,lastHurt:99,mana:100,riposte:0,kx:0,kz:0,dodgeT:0,dodgeCD:0,blockT:0,combo:0,comboT:0,locked:0,cdLance:0,cdChains:0,cdJudge:0};S.pos.y=Mt(S.pos.x,S.pos.z);const mc=Bc(11563263,.85);kt.add(mc.group);function Oo(s){S.weapon=s;const e=s==="sword";Et.show("1H_Sword",e),Et.show("Badge_Shield",e),Hc.visible=!e,zb.classList.toggle("hidden",e),Vc()}function Vc(){Bb.textContent=S.weapon==="sword"?"⚔ Sword  ·  2 for bow":`➶ Bow  ·  ${S.arrows} arrows  ·  1 for sword`}Oo("sword");function nr(s,e=er){return e.set(s.x,s.y+1.25,s.z)}function bc(s,e,t=4){if(S.dead||S.dodgeT>0||S.locked>0)return"miss";let n="hit";if(S.blocking&&e){const i=Math.atan2(e.x-S.pos.x,e.z-S.pos.z);if(Math.abs((i-S.facing+Math.PI*3)%(Math.PI*2)-Math.PI)<1.3){if(S.blockT<.32)return qt.block(),gt.hit(.13),gt.shake(.3),Bi.spark(nr(S.pos),4,3.4,2.2,12),Et.once("Block_Attack",1.5),S.mana=Math.min(100,S.mana+14),S.riposte=2.2,gt.slow(.3,.45),Tn("Parried — strike now.",1.4),"parry";s*=.15,t*=.3,n="block",Et.once("Block_Hit",1.4),qt.block(),Bi.spark(nr(S.pos),3,2.4,1.4,5)}}if(S.hp-=s,S.lastHurt=0,e){const i=Math.max(.01,Kt(S.pos,e));S.kx+=(S.pos.x-e.x)/i*t,S.kz+=(S.pos.z-e.z)/i*t}return s>2&&(qt.hurt(),gt.shake(Math.min(.7,s/28)),gt.hit(.05),Ld.style.opacity=1,tr(.25,()=>Ld.style.opacity=0),n==="hit"&&Et.busy<=0&&!S.mounted&&Et.once("Hit_A",1.5)),S.hp<=0&&(S.hp=0,S.dead=!0,S.mounted&&pa(),S.rooted=0,gt.slow(.25,1.6),Et.once("Death_A",1,{hold:!0}),om.classList.remove("hidden"),tr(3.6,Wb)),n}function Wb(){S.dead=!1,S.hp=100,S.mana=100,S.kx=S.kz=0,Au(S),S.arrows=30,Qn.stage===1?S.pos.set(0,0,Pt.z+62):S.pos.copy(lm),S.pos.y=Mt(S.pos.x,S.pos.z),Et.release(),Et.loop("Idle"),om.classList.add("hidden"),Vc()}const it=(()=>{const s=$t.horse.scene;s.traverse(t=>{t.isMesh&&(t.material=new bt({map:$t.horseColor,normalMap:$t.horseNormal,roughness:.6,metalness:.1}))});const e=new tm(s,{height:2.7,rig:"horse"});return e.root.visible=!1,kt.add(e.root),{root:e.root,statue:e,pos:new U,facing:0,state:"away",speed:0,step:0}})();function hm(){if(!(S.dead||S.mounted)){if(qt.whistle(),it.state==="away"||Kt(it.pos,S.pos)>45){it.pos.set(S.pos.x+6,0,S.pos.z);for(let s=0;s<12;s++){const e=bn+(Math.random()-.5)*1.6,t=S.pos.x+Math.sin(e)*42,n=S.pos.z+Math.cos(e)*42;if(Ws(t,n)){it.pos.set(t,0,n);break}}}it.root.visible=!0,it.state="coming",Tn("You whistle, and hooves answer across the meadow.",3)}}function um(){S.mounted=!0,Au(S),it.state="ridden",S.pos.copy(it.pos),S.facing=it.facing,Et.release()}function pa(){S.mounted=!1,Au(S),it.state="idle",it.pos.copy(S.pos),it.facing=S.facing,S.pos.x+=Math.cos(S.facing)*1.4,S.pos.z-=Math.sin(S.facing)*1.4,Et.release()}function Xb(s){if(it.state==="away")return;let e=0;if(it.state==="coming"){const t=Kt(it.pos,S.pos);if(t<3.2)it.state="idle";else{e=Math.min(17,5+t*.6);const n=(S.pos.x-it.pos.x)/t,i=(S.pos.z-it.pos.z)/t;it.pos.x+=n*e*s,it.pos.z+=i*e*s,it.facing=to(it.facing,Math.atan2(n,i),Math.min(1,s*6)),Ks(it.pos,1)}}else it.state==="ridden"&&(it.pos.copy(S.pos),it.facing=S.facing,e=S.speed);it.state!=="ridden"&&(it.pos.y=Mt(it.pos.x,it.pos.z)),it.speed+=(e-it.speed)*Math.min(1,s*6),it.root.position.copy(it.pos),it.root.rotation.y=it.facing,it.statue.loop(it.speed>.4?"Running":"Idle",Math.min(1.7,.5+it.speed/12)),it.statue.update(s),it.speed>.4&&(it.step-=s*(.6+it.speed/9),it.step<=0&&Kt(it.pos,S.pos)<30&&(qt.gallop(),it.step=.33))}const qb={soldier:{model:"haldreon",rigged:!0,height:2.05,hp:55,dmg:11,knock:5,reach:2,hitReach:2.9,speed:4.7,atk:"1H_Melee_Attack_Slice_Diagonal",ts:1.05,hitFrac:.42,cd:1.7,mass:1},captain:{model:"ivory",rigged:!0,height:2.5,hp:150,dmg:22,knock:10,reach:2.6,hitReach:3.5,speed:3.8,atk:"2H_Melee_Attack_Chop",ts:1.25,hitFrac:.5,cd:2.2,mass:2.2},rider:{model:"crusader",rig:"crusader",yaw:-Math.PI/2,height:3.3,quad:!0,hp:95,dmg:18,knock:13,speed:11.5,mass:3.2},seraph:{model:"aetherion",rig:"aetherion",height:3,hp:300,speed:4,mass:6,fly:!0,bossName:"Aetherion, the Violet Seraph",fallen:"The Violet Seraph falls. The gate of Castle Vale stands open."},warlord:{model:"velkaroth",rigged:!0,height:2.9,hp:460,dmg:30,knock:16,reach:3,hitReach:4.2,speed:3.4,atk:"2H_Melee_Attack_Chop",ts:1,hitFrac:.5,cd:2.6,mass:4.5,bossName:"Velkaroth, the Gilded Doomreaver",fallen:"Velkaroth is broken. But something vast stirs above the keep…"}},on=[],fm=da.querySelector(".bossname");function Li(s,e,t="soldier"){const n=qb[t],i=n.rigged?new vb(Gb[n.model]):new tm($t[n.model].scene,{height:n.height,rig:n.rig,yaw:n.yaw||0}),r={actor:i,type:t,T:n,pos:new U(s,Mt(s,e),e),home:new U(s,0,e),facing:Math.random()*6.28,hp:n.hp,state:"idle",cd:.5+Math.random(),atk:-1,atkDur:1,hitDone:!0,dead:!1,deadT:0,stagger:0,kx:0,kz:0,vx:0,vz:0,near:!1,rooted:0,pull:0,chains:null,token:!1,strafe:Math.random()<.5?1:-1,trample:0,glow:0,alt:0,vy:0,air:!1,spin:0,down:0,pass:0,casts:0};i.root.position.copy(r.pos),kt.add(i.root),on.push(r)}{const s=Ci(606),e=(t,n,i,r,o)=>{for(let a=0;a<i;a++)Li(t+(s()-.5)*r,n+(s()-.5)*r,o)};e(-16,-150,4,14,"soldier"),Li(-12,-144,"soldier"),Li(58,-66,"rider"),Li(-72,-96,"rider"),e(0,-272,4,12,"soldier"),Li(5,-266,"soldier"),Li(-5,-278,"captain"),Li(0,Pt.z+60,"seraph"),Li(-6,Pt.z+50,"soldier"),Li(6,Pt.z+50,"soldier");for(const[t,n,i]of[[-9,26,"soldier"],[9,26,"soldier"],[-14,17,"soldier"],[14,18,"captain"],[0,22,"warlord"]])Li(Pt.x+t,Pt.z+n,i)}function Pu(s){s.dead||(s.dead=!0,s.hp=0,s.chains&&(s.chains.group.visible=!1),s.actor.materials.forEach(e=>e.emissive.setRGB(0,0,0)),s.actor.once("Death_A",1,{hold:!0}),s.T.bossName&&(da.classList.add("hidden"),gt.slow(.2,2.2),qt.roar(),Tn(s.T.fallen)),ga(),on.some(e=>!e.dead&&e.state==="chase")||gt.slow(.2,1.2))}function no(s,e,t,n=6,i=!1){if(s.dead)return;s.hp-=e,s.state="chase",s.atk=-1,qt.hit();const r=Math.max(.01,Kt(s.pos,t));s.kx+=(s.pos.x-t.x)/r*n/s.T.mass,s.kz+=(s.pos.z-t.z)/r*n/s.T.mass,Bi.spark(nr(s.pos),3.4,2.4,1.1,i?14:7),S.mana=Math.min(100,S.mana+4),s.hp<=0?(Pu(s),i&&!s.T.fly&&(Iu(s,t,7,6),Yb(s))):s.T.fly||(s.stagger=i?.95:.45,s.actor.once(i?"Hit_A":"Hit_B",i?1:1.6))}function Iu(s,e,t,n){const i=s.T.mass,r=Math.max(.01,Kt(s.pos,e));s.kx+=(s.pos.x-e.x)/r*t/i,s.kz+=(s.pos.z-e.z)/r*t/i,!(s.T.fly||n/i<2.5)&&(s.vy=n/i,s.air=!0,s.spin=(Math.random()<.5?-1:1)*(2.4+Math.random()*2.2)/i,s.atk=-1,s.rooted=0)}function jb(s){on.filter(t=>!t.dead&&t.state==="chase"&&!t.T.quad&&!t.T.fly).sort((t,n)=>Kt(t.pos,S.pos)-Kt(n.pos,S.pos)).forEach((t,n)=>t.token=n<2||t.T.mass>2);for(let t=on.length-1;t>=0;t--){const n=on[t],i=n.T;n.actor.update(s),n.air?(n.alt+=n.vy*s,n.vy-=20*s,n.actor.tilt+=n.spin*s,n.alt<=0&&(n.alt=0,n.air=!1,n.kx*=.35,n.kz*=.35,Bi.spark(n.pos,1.3,1.2,1,9),gt.shake(Math.max(0,.2-Kt(n.pos,S.pos)/120)),n.dead?n.actor.tilt=0:(n.actor.tilt=-Math.PI/2,n.down=1.3,n.hp-=8,n.hp<=0&&(n.actor.tilt=0,Pu(n))))):n.down>0&&(n.down-=s,n.down<.4&&(n.actor.tilt=-Math.PI/2*Math.max(0,n.down/.4))),n.actor.lift=n.alt,n.pos.x+=n.kx*s,n.pos.z+=n.kz*s;const r=Math.exp(-s*(n.air?.8:11));if(n.kx*=r,n.kz*=r,n.dead){n.deadT+=s,Ks(n.pos,.5),n.actor.root.position.set(n.pos.x,Mt(n.pos.x,n.pos.z)-Math.max(0,n.deadT-8)*.35,n.pos.z),n.deadT>12&&(kt.remove(n.actor.root),on.splice(t,1));continue}const o=Kt(n.pos,S.pos),a=(S.pos.x-n.pos.x)/Math.max(o,.01),c=(S.pos.z-n.pos.z)/Math.max(o,.01);if(n.cd-=s,n.trample-=s,n.stagger>0&&(n.stagger-=s),n.pull>0&&(n.pull-=s,o>4.2)){const d=10*Math.min(1,n.pull*4);n.pos.x+=a*d*s,n.pos.z+=c*d*s}n.rooted>0?(n.rooted-=s,n.atk=-1,n.chains||(n.chains=Bc(16724032,.85),n.chains.group.scale.setScalar(i.height/2),kt.add(n.chains.group)),n.chains.group.visible=!0,n.chains.group.position.copy(n.pos),n.chains.update(Jn.value,Math.min(1,n.rooted))):n.chains&&(n.chains.group.visible=!1);const l=n.rooted<=0&&n.stagger<=0&&!n.air&&n.down<=0;n.state==="idle"&&o<(i.quad?55:32)&&!S.dead&&ui&&(n.state="chase");let h=0,u=0,f=0;if(n.state==="chase")if((S.dead||o>70&&Kt(n.pos,n.home)>55)&&(n.state="idle",n.atk=-1),i.quad)if(l){if(n.pass>0)n.pass-=s;else{const v=(Math.atan2(a,c)-n.facing+Math.PI*3)%(Math.PI*2)-Math.PI;n.facing+=Math.max(-2.1*s,Math.min(2.1*s,v))}const d=n.pos.x+Math.sin(n.facing)*i.speed*s,m=n.pos.z+Math.cos(n.facing)*i.speed*s;if(Ws(d,m)?(n.pos.x=d,n.pos.z=m):(n.facing+=Math.PI*.6,n.pass=0),n.actor.loop("Running",1.25),o<2.8&&n.cd<=0){const v=bc(i.dmg,n.pos,i.knock);n.cd=2.2,n.pass=1.5,v==="hit"&&!S.mounted?(S.vy=5.5,S.onGround=!1):v==="parry"&&(n.stagger=1.3)}}else n.actor.loop("Idle");else if(i.fly){if(l){n.facing=to(n.facing,Math.atan2(a,c),Math.min(1,s*5));const d=13,m=o>d+2?1:o<d-5?-1:0;u=a*m*i.speed-c*n.strafe*2.2,f=c*m*i.speed+a*n.strafe*2.2,Math.random()<s*.08&&(n.strafe*=-1),n.cd<.7&&(h=1-Math.max(0,n.cd)/.7),n.cd<=0&&(n.cd=2.4,n.casts++,n.actor.once("Spellcast_Shoot",1.2),n.casts%4===0&&S.rooted<=0?(qt.chain(),S.blocking?Tn("Your shield shatters the Seraph’s chains!",2.5):(S.mounted&&pa(),S.rooted=2.6,ta.link(()=>nr(n.pos).setY(n.pos.y+2.7),()=>nr(S.pos),2.6,11563263),Tn("The Seraph binds you! Hold block to shatter the next chain.",2.6))):(qt.fire(),ei.set(n.pos.x+a,n.pos.y+2.7,n.pos.z+c),er.set(S.pos.x+Math.sin(S.facing)*S.speed*.45,S.pos.y+.3,S.pos.z+Math.cos(S.facing)*S.speed*.45),mm.launch(ei,er,27)))}n.actor.loop("Idle")}else if(n.atk>=0){n.atk+=s,n.atk<n.hitAt&&(h=n.atk/n.hitAt);let d=!1;if(!n.hitDone&&n.atk>=n.hitAt-n.atkDur*.14&&(n.actor.weapon&&(n.actor.weapon(Bo,Fr),Fr.lerpVectors(Bo,Fr,1.2),d=Mm(Bo,Fr,S.pos,.65,2.1)),!d&&n.atk>=n.hitAt+n.atkDur*.1)){n.hitDone=!0;const m=Math.abs((Math.atan2(a,c)-n.facing+Math.PI*3)%(Math.PI*2)-Math.PI);d=o<i.reach+.4&&m<.5}if(d){n.hitDone=!0;{const m=bc(i.dmg,n.pos,i.knock);i.mass>2&&(gt.shake(.35),Cs.ring(n.pos,i.mass*1.6,2.4,1.6,.8,.4)),m==="parry"&&(n.stagger=1.5,n.atk=-1,n.actor.once("Hit_A",.85),n.kx-=a*6/i.mass,n.kz-=c*6/i.mass)}}n.atk>n.atkDur&&(n.atk=-1)}else if(l)if(n.facing=to(n.facing,Math.atan2(a,c),Math.min(1,s*5)),n.token)o>i.reach+(n.near?.9:0)?(n.near=!1,u=a*i.speed,f=c*i.speed):n.cd<=0?(n.near=!0,n.atkDur=n.actor.once(i.atk,i.ts),n.hitAt=n.atkDur*i.hitFrac,n.atk=0,n.hitDone=!1,n.cd=i.cd+Math.random()*.9):n.near=!0;else{const m=o>7.6?1:o<4?-1:0;u=a*m*3.2-c*n.strafe*1.2,f=c*m*3.2+a*n.strafe*1.2,Math.random()<s*.05&&(n.strafe*=-1)}else n.actor.loop("Idle");else l&&n.actor.loop("Idle");if(!i.quad){const d=Math.min(1,s*10);n.vx+=(u-n.vx)*d,n.vz+=(f-n.vz)*d,!n.air&&n.down<=0&&(n.pos.x+=n.vx*s,n.pos.z+=n.vz*s);const m=Math.hypot(n.vx,n.vz);i.fly||n.actor.loop(m>3.2?"Running_A":m>.7?"Walking_A":"Idle",m>3.2?m/4.7:Math.max(.6,m/2.2))}n.actor.root.visible=o<240,n.glow+=(h-n.glow)*Math.min(1,s*14);for(const d of n.actor.materials)i.fly?d.emissive.setRGB(n.glow*.7,0,n.glow*1.6):d.emissive.setRGB(n.glow*.14,n.glow*.01,0);for(let d=0;d<t;d++){const m=on[d];if(m.dead||m.air||n.air)continue;const v=i.quad||m.T.quad?2:1.2,g=n.pos.x-m.pos.x,p=n.pos.z-m.pos.z,x=Math.hypot(g,p);if(x<v&&x>.001){const _=(v-x)*Math.min(.5,s*5);n.pos.x+=g/x*_,n.pos.z+=p/x*_,m.pos.x-=g/x*_,m.pos.z-=p/x*_}}if(!n.air&&!i.fly&&!S.mounted&&!S.dead&&S.dodgeT<=0){const d=i.quad?1.7:.6+i.height*.18,m=Kt(n.pos,S.pos);if(m<d&&m>.001){const v=d-m;n.pos.x-=a*v*.7,n.pos.z-=c*v*.7,S.pos.x+=a*v*.3,S.pos.z+=c*v*.3}}n.air||Ks(n.pos,i.quad?1:.5),n.pos.y=Mt(n.pos.x,n.pos.z),n.actor.root.position.set(n.pos.x,n.pos.y+(i.fly?.9+Math.sin(Jn.value*1.7)*.25:0),n.pos.z),n.actor.root.rotation.y=n.facing,i.bossName&&n.state==="chase"&&Ye.state!=="fight"&&o<60&&(fm.textContent=i.bossName,da.classList.remove("hidden"),Cu.style.width=`${Math.max(0,n.hp/i.hp*100)}%`)}}const ri=new ab($t.mage,{height:1.85,proportions:ob,hide:["Spellbook","Spellbook_open","1H_Wand","2H_Staff","Mage_Hat"],tint:16765919});kt.add(ri.root);if(ri.head){const s=new xt,e=new ct(new oo(.4,.035,6,24),new bt({color:4165426}));e.rotation.x=Math.PI/2,s.add(e),[16744366,16777215,15741776,16773280,16744366,16777215,11563263,16732058,16777215,15741776].forEach((t,n,i)=>{const r=n/i.length*Math.PI*2,o=new ct(new Oi(.085,8,6),new bt({color:t,roughness:.6}));o.position.set(Math.cos(r)*.4,.03,Math.sin(r)*.4),s.add(o)}),s.position.y=.95,s.rotation.x=-.12,ri.head.add(s),ri.crown=s}const Ot={pos:new U(Pt.x,Pt.y,Pt.z+13),facing:0,following:!1,speed:0},Vr=Bc(16757575,.8);Vr.group.visible=!0;kt.add(Vr.group);const tn=z1($t.dragon,$t.dragonColor,$t.dragonNormal);kt.add(tn.root);const Ye={state:"ambient",hp:520,max:520,theta:0,mode:"hover",modeT:12,castT:3,seq:0,jaw:0,vy:0,stun:0},dm=Rb(kt),Bi=Eu(kt),pm=Eu(kt,[6,1.2,1],[2.6,.18,.16],16724016),Cs=Pb(kt),Xh=Lb(kt),ta=Db(kt),mm=Eu(kt,[3,1.4,6],[.9,.25,2.6],9453823),Ur=Bc(16724032,.85);Ur.group.scale.setScalar(7);kt.add(Ur.group);let qh=0;const Sr=new U,Wl=new U;function Yb(s){if(wi.t>0||qh>0)return;qh=7;const e=s.pos.x-S.pos.x,t=s.pos.z-S.pos.z,n=Math.hypot(e,t)||1,i=Math.random()<.5?1:-1,r=(s.pos.x+S.pos.x)/2,o=(s.pos.z+S.pos.z)/2;Sr.set(r+-t/n*i*3.6,0,o+e/n*i*3.6),Sr.y=Mt(Sr.x,Sr.z)+.9,Wl.set(r,S.pos.y+1.25,o),gt.slow(.16,1),Lu(1,(a,c)=>{a.position.copy(Sr).addScaledVector(ei.subVectors(Wl,Sr).setY(0).normalize(),c*.7),a.lookAt(Wl)})}const wi={t:0,dur:1,fn:null};function Lu(s,e){wi.t=wi.dur=s,wi.fn=e,ea.classList.add("on")}function ma(s){Ye.state==="fight"&&(Ye.hp=Math.max(0,Ye.hp-s),qt.hit(),gt.hit(.05),Bi.spark(tn.mouth(),4,1.2,.6,10),Cu.style.width=`${Ye.hp/Ye.max*100}%`,Ye.hp<=0&&(Ye.state="dying",Ye.vy=0,qt.roar(),gt.slow(.22,3.2),gt.shake(.6),Lu(4.6,e=>{const t=tn.root.position;e.position.set(t.x+20,Math.max(t.y+4,Mt(t.x+20,t.z+16)+2),t.z+16),e.lookAt(t)}),Tn("The Crownscale Wyrm shrieks, and its wings fold…")))}function Kb(s){const e=Jn.value,t=tn.root;if(Ye.state==="ambient")return tn.update(s,e);if(Ye.state==="dead")return;if(Ye.state==="dying"){Ye.vy-=16*s,t.position.y+=Ye.vy*s,t.rotation.z+=s*1.1,t.rotation.x=Math.min(.9,t.rotation.x+s*.5),tn.animate(e,9);const c=Mt(t.position.x,t.position.z)+3.5;t.position.y<=c&&(t.position.y=c,t.rotation.z=1.25,Ye.state="dead",qt.boom(),gt.shake(1),Ur.group.visible=!1,Bi.explode(t.position),da.classList.add("hidden"),Qn.stage=2,Vr.group.visible=!1,qt.fanfare(),Tn("The wyrm is slain. The chains around the princess fall away."),ga());return}Ye.theta+=s*.28,Ye.modeT-=s,Ur.group.visible=Ye.stun>0,Ye.stun>0&&(Ye.stun-=s,Ye.mode="swoop",Ye.modeT=Math.max(Ye.modeT,.6),Ye.castT=Math.max(Ye.castT,1.6),Ur.group.position.copy(t.position).y-=4,Ur.update(e,1)),Ye.modeT<=0&&(Ye.mode=Ye.mode==="hover"?"swoop":"hover",Ye.modeT=Ye.mode==="swoop"?5.5:13,Ye.mode==="swoop"&&qt.roar());const n=Mt(S.pos.x,S.pos.z),i=Ye.mode==="swoop"?10:30,r=Ye.mode==="swoop"?7:18+Math.sin(e*.6)*3;ei.set(S.pos.x+Math.cos(Ye.theta)*i,n+r,S.pos.z+Math.sin(Ye.theta)*i),t.position.lerp(ei,1-Math.exp(-s*1.3)),t.position.y=Math.max(t.position.y,Mt(t.position.x,t.position.z)+6);const o=Math.atan2(S.pos.x-t.position.x,S.pos.z-t.position.z);t.rotation.y=to(t.rotation.y,o,Math.min(1,s*2.5));const a=Math.atan2(t.position.y-(n+1),Math.max(6,Kt(t.position,S.pos)))*.6;if(t.rotation.x+=(a-t.rotation.x)*Math.min(1,s*2),t.rotation.z+=(0-t.rotation.z)*Math.min(1,s*2),Ye.jaw=Math.max(0,Ye.jaw-s*1.5),tn.animate(e,3.1,Ye.jaw),Ye.castT-=s,Ye.castT<=0&&!S.dead){const c=Ye.seq++%4;if(Ye.jaw=1,c===2&&S.rooted<=0)qt.chain(),S.blocking?Tn("Your shield shatters the wyrm’s chains!",2.5):(S.mounted&&pa(),S.rooted=3.2,ta.link(()=>tn.mouth(),()=>nr(S.pos),3.2,11563263),Tn("Chains of Binding! Hold block (right-click or F) to shatter the next one.",3.2)),Ye.castT=1.2;else{const l=c===3?2:1;for(let h=0;h<l;h++)tr(h*.45,()=>{if(Ye.state!=="fight")return;qt.fire();const u=S.rooted>0?0:.55,f=Mt(S.pos.x,S.pos.z);er.set(S.pos.x+Math.sin(S.facing)*S.speed*u,f+.2,S.pos.z+Math.cos(S.facing)*S.speed*u),Bi.launch(tn.mouth(),er,30,16)});Ye.castT=Ye.mode==="swoop"?2.4:3}}}const Qn={stage:0};function ga(){const s=on.filter(e=>!e.dead).length;Qn.stage===0?nc.textContent=`Fight to Castle Vale — the princess is held within  ·  Foes: ${s}`:Qn.stage===1?nc.textContent="Slay the Crownscale Wyrm":Qn.stage===2?nc.textContent="Speak with the princess":nc.textContent="The realm is free — ride where you will"}ga();function gm(){Qn.stage=1,Ye.state="fight",Ye.castT=6.5,Ye.modeT=14;const s=Mt(S.pos.x,S.pos.z);tn.root.position.set(S.pos.x-14,s+80,S.pos.z-70),Ye.theta=Math.atan2(-70,-14),da.classList.remove("hidden"),fm.textContent="The Crownscale Wyrm",Cu.style.width="100%",qt.roar(),gt.shake(.5),S.locked=4.4,S.speed=0,Lu(4.4,(e,t)=>{const n=tn.root.position,i=2.5-t*1.5;e.position.set(S.pos.x+i,S.pos.y+.9,S.pos.z+5.5-t*1.5),e.lookAt(n.x*.75+S.pos.x*.25,n.y*.75+(S.pos.y+2)*.25,n.z*.75+S.pos.z*.25)}),am("Ancient Royal Dragon","The Crownscale Wyrm",4.2),ga()}function vm(){if(!S.dead){if(Qn.stage>=2&&Kt(S.pos,Ot.pos)<5){Qn.stage===2?(Qn.stage=3,Ot.following=!0,ri.once("Cheer",1),Tn("“You came for me, Sir Alaric. Take me home across the flowers.”"),ga()):(Ot.following=!Ot.following,Tn(Ot.following?"“Lead on — I am right behind you.”":"“I will wait here a while.”",3));return}if(S.mounted)return pa();it.state!=="away"&&Kt(S.pos,it.pos)<4.5&&S.rooted<=0&&um()}}const Ps=new u1($n,new Zn(1,1,{type:Fi,samples:2}));Ps.addPass(new f1(kt,un));const As=new Jr(new ve(window.innerWidth,window.innerHeight),.28,.7,.9),Zb=As.setSize.bind(As);As.setSize=(s,e)=>Zb(Math.max(1,Math.round(s/2)),Math.max(1,Math.round(e/2)));Ps.addPass(As);const Sc=Ab();Ps.addPass(Sc);Ps.addPass(new m1);function Du(){const s=window.innerWidth,e=window.innerHeight;un.aspect=s/e,un.updateProjectionMatrix(),$n.setSize(s,e),Ps.setPixelRatio($n.getPixelRatio()),Ps.setSize(s,e),rm.uniforms.uScale.value=e*$n.getPixelRatio()}window.addEventListener("resize",Du);Du();const ln=new Set;let ui=!1,ns=0,bn=0,Gr=.2,na=6.5,Nu=!1;function _m(){try{const s=Qr.requestPointerLock?.();s&&s.catch&&s.catch(()=>{})}catch{}}fa.disabled=!1;fa.textContent="Enter the realm";fa.addEventListener("click",()=>{ui=!0,Eb(),Ub.classList.add("fade"),Fb.classList.remove("hidden"),_m()});const Dd=[{anim:"1H_Melee_Attack_Slice_Diagonal",ts:1.35,dmg:20,frac:.42,knock:3.5,cd:.62},{anim:"1H_Melee_Attack_Slice_Horizontal",ts:1.7,dmg:24,frac:.45,knock:4,cd:.62},{anim:"1H_Melee_Attack_Chop",ts:1.5,dmg:40,frac:.5,knock:9,cd:.8,heavy:!0}],Jb={anim:"1H_Melee_Attack_Stab",ts:1.5,dmg:34,frac:.42,knock:10,cd:.8,heavy:!0,dash:!0},xm=s=>Math.abs((Math.atan2(s.x-S.pos.x,s.z-S.pos.z)-S.facing+Math.PI*3)%(Math.PI*2)-Math.PI),ho=()=>ui&&!S.dead&&S.rooted<=0&&S.locked<=0&&ns>=.9&&S.dodgeT<=0;function ym(s){return un.getWorldDirection(ei),s.copy(un.position).addScaledVector(ei,95)}const ht={active:!1,t:0,from:0,to:0,c:null,hit:new Set,boss:!1,tip:new U,hasTip:!1},Tr=new U,yi=new U,Bo=new U,Fr=new U,ci=new U,kr=new U,Nd=new U;function Mm(s,e,t,n,i){for(let r=0;r<=6;r++)if(ci.lerpVectors(s,e,r/6),ci.y>t.y-.2&&ci.y<t.y+i&&Math.hypot(ci.x-t.x,ci.z-t.z)<n)return!0;return!1}function $b(s,e,t,n,i){for(let r=0;r<=5;r++){ci.lerpVectors(s,e,r/5);for(let o=0;o<=5;o++)if(kr.lerpVectors(t,n,o/5),ci.distanceTo(kr)<i)return!0}return!1}function Qb(s){if(!ht.active)return;if(ht.t+=s,ht.t>ht.to||S.dead){if(ht.active=!1,!S.dead&&ht.hit.size===0&&ht.c){let r=null,o=2.7;for(const a of on){const c=Kt(a.pos,S.pos);!a.dead&&c<o&&xm(a.pos)<.8&&(r=a,o=c)}r&&(no(r,ht.c.dmg*(ht.crit?2.4:1),S.pos,ht.c.knock,ht.c.heavy||ht.crit),gt.hit(.045),gt.shake(.1))}return}if(Et.weapon(Tr,yi),ht.t>ht.from-.14&&cm.push(ci.lerpVectors(Tr,yi,.25),yi),ht.t<ht.from)return;const e=ht.c;yi.lerpVectors(Tr,yi,1.25);let t=Math.sin(S.facing),n=Math.cos(S.facing);if(ht.hasTip){const r=yi.x-ht.tip.x,o=yi.z-ht.tip.z,a=Math.hypot(r,o);a>.03&&(t=t*.45+r/a*.55,n=n*.45+o/a*.55)}ht.tip.copy(yi),ht.hasTip=!0;let i=!1;for(const r of on)if(!(r.dead||ht.hit.has(r)||Kt(r.pos,S.pos)>7)){if(r.atk>=0&&!r.hitDone&&r.actor.weapon&&(r.actor.weapon(Bo,Fr),$b(Tr,yi,Bo,Fr,.42))){ht.hit.add(r),Bi.spark(ci,4,3.6,2.6,16),qt.block(),gt.hit(.07),gt.shake(.18),r.atk=-1,r.stagger=.7,r.actor.once("Hit_B",1.3),r.kx+=t*3/r.T.mass,r.kz+=n*3/r.T.mass,S.mana=Math.min(100,S.mana+6);continue}kr.set(r.pos.x,r.pos.y+r.alt,r.pos.z),Mm(Tr,yi,kr,r.T.quad?1.3:.45+r.T.height*.12,r.T.height)&&(ht.hit.add(r),Nd.set(r.pos.x-t,r.pos.y,r.pos.z-n),ht.crit&&(gt.slow(.25,.35),Bi.spark(kr.setY(kr.y+1.2),5,4.2,2.4,22)),no(r,e.dmg*(ht.crit?2.4:1),Nd,e.knock+(ht.crit?5:0),e.heavy||ht.crit),i=!0)}if(Ye.state==="fight"&&!ht.boss){for(let r=0;r<=4&&!ht.boss;r++)ci.lerpVectors(Tr,yi,r/4),(ci.distanceTo(tn.root.position)<Math.max(7,tn.bodyRadius*.8)||ci.distanceTo(tn.mouth())<4)&&(ht.boss=!0);ht.boss&&(ma(e.dmg*1.5),i=!0)}i&&(gt.hit(e.heavy?.09:.045),gt.shake(e.heavy?.3:.1))}function wm(){if(!(!ho()||S.atkCD>0))if(S.blocking=!1,S.weapon==="sword"){S.comboT<=0&&(S.combo=0);const e=!S.mounted&&S.speed>6?Jb:Dd[S.combo++%Dd.length];if(S.comboT=1,!S.mounted){let n=null,i=5.5;for(const o of on){const a=Kt(o.pos,S.pos);!o.dead&&a<i&&xm(o.pos)<1.9&&(n=o,i=a)}n&&(S.facing=Math.atan2(n.pos.x-S.pos.x,n.pos.z-S.pos.z));const r=e.dash?13:n&&i<1.8?.5:e.heavy?3.5:2.5;S.kx+=Math.sin(S.facing)*r,S.kz+=Math.cos(S.facing)*r}const t=Et.once(e.anim,e.ts);S.atkCD=t*e.cd,qt.swing(),ht.c=e,ht.t=0,ht.from=t*(e.frac-.2),ht.to=t*(e.frac+.16),ht.hit.clear(),ht.boss=!1,ht.hasTip=!1,ht.active=!0,ht.crit=S.riposte>0,S.riposte=0}else{if(S.arrows<=0)return Tn("Your quiver is empty — it refills in time.",2);S.atkCD=.55,S.arrows--,Vc(),S.facing=bn+Math.PI,Et.once("2H_Ranged_Shoot",2),tr(.16,()=>{if(S.dead)return;qt.bow();const s=ym(er),e=ei.set(S.pos.x,S.pos.y+(S.mounted?3:1.5),S.pos.z),t=s.sub(e).normalize();t.y+=.035,dm.fire(e,t.normalize())})}}const bm=()=>Tn("Not enough power — strike, parry, or wait for it to return.",2);function Sm(){if(!ho()||S.cdLance>0)return;if(S.mana<20)return bm();S.mana-=20,S.cdLance=.6,S.mounted||(S.facing=bn+Math.PI);const s=Et.once("Spellcast_Shoot",2.3);tr(s*.42,()=>{if(S.dead)return;const e=ym(er),t=ei.set(S.pos.x+Math.sin(S.facing)*.8,S.pos.y+(S.mounted?3:1.5),S.pos.z+Math.cos(S.facing)*.8);pm.launch(t,e,58),qt.fire(),gt.shake(.14)})}function eS(s,e,t,n,i){for(const r of on){if(r.dead)continue;const o=r.pos.distanceTo(s);if(o>e)continue;const a=1-o/e;no(r,t*(.4+.6*a),s,0,!0),Iu(r,s,n*(.35+.65*a),i*(.5+.5*a))}}function tS(s){qt.boom(),gt.shake(Math.max(.15,.5-s.distanceTo(S.pos)/80)),Cs.ring(s,7,3.2,.3,.3,.45),Xh.add(s,2.6,"player",2.6,.25,.2,3),eS(s,6.5,36,13,9),Ye.state==="fight"&&s.distanceTo(tn.root.position)<10&&ma(36)}const Ud=()=>ei.set(S.pos.x+Math.sin(S.facing)*.5,S.pos.y+1.7,S.pos.z+Math.cos(S.facing)*.5);function Tm(){if(!ho()||S.cdChains>0)return;if(S.mana<35)return bm();S.mana-=35,S.cdChains=7,Et.once("Spellcast_Raise",1.2),qt.chain(),gt.shake(.25),Cs.ring(S.pos,18,3.4,.3,.4,.9);let s=0;for(const e of on){if(e.dead||e.air||Kt(e.pos,S.pos)>18)continue;const t=e.T.mass>2?2.8:5.5;e.rooted=t,e.pull=e.T.mass>2?.25:.6,e.state="chase",ta.link(Ud,()=>nr(e.pos).setY(e.pos.y+e.T.height*.55),t),s++}Ye.state==="fight"&&S.pos.distanceTo(tn.root.position)<60?(Ye.stun=4.5,ta.link(Ud,()=>tn.root.position,4.5),s++,Tn("Your chains drag the wyrm out of the sky — strike now!",3)):s&&Tn("Chains of Binding!",1.8)}const Mn={active:!1,t:0,origin:new U,hit:new Set,boss:!1},jh=.9,Am=38;function Em(){if(!(!ho()||S.cdJudge>0)){if(S.mana<100)return Tn("Judgement needs your power at its full.",2);S.mana=0,S.cdJudge=12,S.locked=.6,S.speed=0,S.mounted&&pa(),Et.once("Spellcast_Long",1.4),gt.slow(.28,1.7),ea.classList.add("on"),am("","Judgement",1.8),qt.roar(),tr(.36,()=>{if(S.dead)return ea.classList.remove("on");Mn.active=!0,Mn.t=0,Mn.origin.copy(S.pos),Mn.hit.clear(),Mn.boss=!1,Cs.bolt(S.pos,1.8,4.5,.5,.4),Cs.ring(S.pos,Am,4,.4,.3,jh),Sc.uniforms.uFlash.value=1.4,gt.shake(.9),gt.hit(.14),qt.boom()})}}function nS(s){if(!Mn.active)return;Mn.t+=s;const e=Math.max(0,1-Mn.t/jh),t=Am*(1-e*e);for(const n of on)n.dead||Mn.hit.has(n)||Kt(n.pos,Mn.origin)>t||(Mn.hit.add(n),Cs.bolt(n.pos,1),no(n,95,Mn.origin,0,!0),Iu(n,Mn.origin,11,14),gt.shake(.3),qt.boom());!Mn.boss&&Ye.state==="fight"&&Kt(tn.root.position,Mn.origin)<t+12&&(Mn.boss=!0,Cs.bolt(tn.root.position,4),ma(130),Ye.stun=Math.max(Ye.stun,2.5),gt.shake(.6)),Mn.t>=jh&&(Mn.active=!1,tr(.4,()=>wi.t<=0&&ea.classList.remove("on")))}function Rm(){if(!ho()||S.dodgeCD>0||S.mounted||!S.onGround)return;ht.active=!1,S.blocking=!1;let s=(ln.has("KeyD")?1:0)-(ln.has("KeyA")?1:0),e=(ln.has("KeyW")?1:0)-(ln.has("KeyS")?1:0);if(s||e){const t=Math.hypot(s,e);s/=t,e/=t,S.facing=Math.atan2(-Math.sin(bn)*e+Math.cos(bn)*s,-Math.cos(bn)*e-Math.sin(bn)*s)}S.dodgeT=.45,on.some(t=>!t.dead&&t.atk>=0&&!t.hitDone&&Kt(t.pos,S.pos)<4.5)&&(gt.slow(.22,.9),S.riposte=2.2,S.mana=Math.min(100,S.mana+18),Tn("Perfect dodge — strike now.",1.4)),S.dodgeCD=.85,S.kx=Math.sin(S.facing)*17,S.kz=Math.cos(S.facing)*17,Et.once("Dodge_Forward",.9),qt.swing()}function Uu(){!ho()||!S.onGround||(ht.active&&(ht.active=!1,Et.release()),S.blocking||(S.blockT=0),S.blocking=!0)}Qr.addEventListener("click",()=>{ui&&document.pointerLockElement!==Qr&&_m()});Qr.addEventListener("mousedown",s=>{Nu=!0,s.button===0&&wm(),s.button===2&&Uu()});window.addEventListener("mouseup",s=>{Nu=!1,s.button===2&&(S.blocking=!1)});window.addEventListener("contextmenu",s=>s.preventDefault());window.addEventListener("mousemove",s=>{ui&&(document.pointerLockElement===Qr||Nu)&&(bn-=s.movementX*.0026,Gr=Math.min(1.25,Math.max(-.45,Gr+s.movementY*.002)))});window.addEventListener("wheel",s=>{na=Math.min(16,Math.max(2.8,na+Math.sign(s.deltaY)*.6))},{passive:!0});const gc=Qt("musicFile");function Fu(){Hb.textContent=Ys.has()?`${Ys.playing?"❚❚":"▶"} ${Ys.name}  ·  M`:"M — load your music"}function Cm(){Ys.has()?(Ys.toggle(),setTimeout(Fu,60)):(document.exitPointerLock?.(),gc.click())}gc.addEventListener("change",async()=>{gc.files[0]&&(await Ys.loadFile(gc.files[0]),Fu())});Qt("music").addEventListener("click",Cm);Ys.findDefault().then(Fu);window.addEventListener("keydown",s=>{ln.add(s.code),s.code==="Space"&&s.preventDefault(),!(!ui||s.repeat)&&(s.code==="Space"&&(S.jumpBuffer=.14),s.code==="KeyE"&&vm(),s.code==="KeyH"&&hm(),s.code==="KeyM"&&Cm(),s.code==="Digit1"&&Oo("sword"),s.code==="Digit2"&&Oo("bow"),s.code==="Tab"&&(s.preventDefault(),Oo(S.weapon==="sword"?"bow":"sword")),s.code==="KeyQ"&&Sm(),s.code==="KeyR"&&Tm(),s.code==="KeyX"&&Em(),s.code==="KeyC"&&Rm(),s.code==="KeyF"&&Uu())});window.addEventListener("keyup",s=>{ln.delete(s.code),s.code==="KeyF"&&(S.blocking=!1),s.code==="Space"&&!S.mounted&&S.vy>3&&(S.vy=3)});window.addEventListener("blur",()=>{ln.clear(),S.blocking=!1,S.jumpBuffer=0});function iS(s){return Math.hypot(s.x-Pt.x,s.z-Pt.z)<46?"Castle Vale":Math.hypot(s.x-Pt.x,s.z-Pt.z)<190?"The Castle Mount":Math.hypot(s.x-Ti.x,s.z-Ti.z)<125?"Mirror Lake":Math.hypot(s.x-$o.x,s.z-$o.z)<95?"Rosemere Village":Math.hypot(s.x,s.z)>520?"The High Pines":"The Flower Meadows"}const $i=new U,Ar=new U,So=new U,Fd=new U;let kd=0;function sS(s){S.atkCD-=s,S.riposte-=s,cm.update(s),S.comboT-=s,S.dodgeT-=s,S.dodgeCD-=s,S.cdLance-=s,S.cdChains-=s,S.cdJudge-=s,S.locked>0&&(S.locked-=s),S.blocking&&(S.blockT+=s),S.mana=Math.min(100,S.mana+s*5),S.lastHurt+=s,S.rooted>0&&(S.rooted-=s),!S.dead&&S.lastHurt>6&&(S.hp=Math.min(100,S.hp+s*4)),S.arrows<30&&(kd+=s)>2.5&&(kd=0,S.arrows++,S.weapon==="bow"&&Vc());let e=0,t=0;if(ui&&!S.dead&&S.rooted<=0&&S.locked<=0&&S.dodgeT<=0&&((ln.has("KeyW")||ln.has("ArrowUp"))&&(t+=1),(ln.has("KeyS")||ln.has("ArrowDown"))&&(t-=1),(ln.has("KeyD")||ln.has("ArrowRight"))&&(e+=1),(ln.has("KeyA")||ln.has("ArrowLeft"))&&(e-=1)),S.mounted){const n=e!==0||t!==0,i=ln.has("ShiftLeft")||ln.has("ShiftRight");let r=0;if(n&&(r=S.mounted?i?22:13:S.blocking?2.2:i?9.5:5),S.speed+=(r-S.speed)*Math.min(1,s*(S.mounted?3:8)),n){const a=Math.hypot(e,t);e/=a,t/=a;const c=-Math.sin(bn)*t+Math.cos(bn)*e,l=-Math.cos(bn)*t-Math.sin(bn)*e;S.facing=to(S.facing,Math.atan2(c,l),Math.min(1,s*(S.mounted?4:10)))}if(S.speed>.05&&!S.dead&&S.rooted<=0){const a=S.speed*s,c=S.pos.x+Math.sin(S.facing)*a,l=S.pos.z+Math.cos(S.facing)*a;Ws(c,l)?(S.pos.x=c,S.pos.z=l):Ws(c,S.pos.z)?S.pos.x=c:Ws(S.pos.x,l)?S.pos.z=l:S.speed=0,Ks(S.pos,S.mounted?1:.5)}if(Math.abs(S.kx)+Math.abs(S.kz)>.05){const a=S.pos.x+S.kx*s,c=S.pos.z+S.kz*s;Ws(a,c)&&(S.pos.x=a,S.pos.z=c),Ks(S.pos,.5);const l=Math.exp(-s*(S.dodgeT>0?2.5:12));S.kx*=l,S.kz*=l}if(S.mounted&&S.speed>13)for(const a of on)a.dead||a.trample>0||Kt(a.pos,S.pos)>2.1||(a.trample=1.2,no(a,20,S.pos,16,!0),gt.shake(.3),gt.hit(.05));const o=Mt(S.pos.x,S.pos.z);ui&&S.locked<=0&&ln.has("Space")&&S.onGround&&!S.dead&&S.rooted<=0&&(S.vy=S.mounted?7.5:6.2,S.onGround=!1,S.mounted||Et.once("Jump_Start",1.6)),S.onGround?S.pos.y=o:(S.vy-=18*s,S.pos.y+=S.vy*s,S.pos.y<=o&&(S.pos.y=o,S.onGround=!0,S.vy=0))}else{const n=ui&&!S.dead&&S.rooted<=0&&S.locked<=0&&S.dodgeT<=0,i=Sb(S,s,{mx:e,mz:t,yaw:bn,run:ln.has("ShiftLeft")||ln.has("ShiftRight"),enabled:n,attacking:ht.active&&S.weapon==="sword",heightAt:Mt,walkable:Ws,resolve:Ks});i.jumped?(S.blocking=!1,Et.once("Jump_Start",1.6)):i.landed&&!S.dead&&(Et.release(),Et.once("Jump_Land",1.8))}S.dead||(S.mounted?Et.loop("Sit_Chair_Idle"):S.blocking&&S.rooted<=0?Et.loop("Blocking"):S.onGround?S.weapon==="bow"&&S.speed<.12?Et.loop("2H_Ranged_Aiming"):Et.locomotion(S.speed):Et.loop("Jump_Idle")),Et.root.position.copy(S.pos),S.mounted&&(Et.root.position.y+=.9),Et.root.rotation.y=S.facing,Et.groundY=Mt(S.pos.x,S.pos.z),Et.update(s),Qb(s),mc.group.visible=S.rooted>0,S.rooted>0&&(mc.group.position.copy(S.pos),mc.update(Jn.value,Math.min(1,S.rooted))),Qn.stage===0&&Math.hypot(S.pos.x-Pt.x,S.pos.z-Pt.z)<37&&!on.some(n=>n.type==="warlord"&&!n.dead)&&gm()}function rS(s){const e=ei.subVectors(S.pos,Ot.pos);e.y=0;const t=e.length();let n=0;if(Ot.following&&t>3&&(n=Math.min(S.mounted?20:9.5,2.5+(t-3)*2.2)),Ot.speed+=(n-Ot.speed)*Math.min(1,s*6),Ot.speed>.05&&t>.01){const r=Ot.pos.x+e.x/t*Ot.speed*s,o=Ot.pos.z+e.z/t*Ot.speed*s;Mt(r,o)>-.3&&(Ot.pos.x=r,Ot.pos.z=o),Ks(Ot.pos,.6)}t<40&&t>.01&&(Ot.facing=to(Ot.facing,Math.atan2(e.x,e.z),Math.min(1,s*4))),Ot.pos.y=Mt(Ot.pos.x,Ot.pos.z),ri.root.position.copy(Ot.pos),ri.root.rotation.y=Ot.facing,Ot.speed>5?ri.loop("Running_A",Ot.speed/8.5):Ot.speed>.3?ri.loop("Walking_A",Ot.speed/3):ri.loop("Idle"),ri.update(s),Vr.group.visible&&(Vr.group.position.copy(Ot.pos),Vr.update(Jn.value*.5,1));let i="";ui&&!S.dead&&(Qn.stage>=2&&t<5?i=Qn.stage===2?"E — free the princess":Ot.following?"E — ask her to wait":"E — ask her to follow":S.mounted?i="":it.state==="idle"&&Kt(S.pos,it.pos)<4.5&&(i="E — mount")),Id.classList.toggle("hidden",!i),i&&(Id.textContent=i)}let Xl=0;const Od=new U,ql=new U;let Yh=null;function oS(s){const e=Jn.value;So.set(214+Math.sin(e*.06)*22,0,-108+Math.cos(e*.045)*14),So.y=Math.max(Mt(So.x,So.z),0)+7+Math.sin(e*.1)*1.5,Fd.set(Pt.x-40,Pt.y+22,Pt.z+40);let t=null,n=12;for(const a of on){if(a.dead||a.state!=="chase")continue;const c=Kt(a.pos,S.pos);c<n&&(n=c,t=a)}Xl+=((t?1:0)-Xl)*Math.min(1,gt.raw*2.2),t?ql.set((t.pos.x-S.pos.x)*.32,0,(t.pos.z-S.pos.z)*.32):ql.set(0,0,0),Od.lerp(ql,Math.min(1,gt.raw*2.5));const i=(S.mounted?Math.max(na,8.5):na)+1.5*Xl;$i.set(S.pos.x,S.pos.y+(S.mounted?3.2:1.75),S.pos.z),$i.add(Od),S.weapon==="bow"&&($i.x+=Math.cos(bn)*.9,$i.z-=Math.sin(bn)*.9,$i.y+=.25),Ar.set($i.x+Math.sin(bn)*Math.cos(Gr)*i,$i.y+Math.sin(Gr)*i,$i.z+Math.cos(bn)*Math.cos(Gr)*i),Ar.y=Math.max(Ar.y,Mt(Ar.x,Ar.z)+.5),ui&&ns<1&&(ns=Math.min(1,ns+s/3.2));const r=ns*ns*(3-2*ns);un.position.lerpVectors(So,Ar,r),ei.lerpVectors(Fd,$i,r),un.lookAt(ei),wi.t>0&&(wi.t-=gt.raw,wi.fn(un,1-Math.max(0,wi.t)/wi.dur),wi.t<=0&&ea.classList.remove("on")),gt.applyShake(un,performance.now()/1e3);const o=58+Math.min(7,S.speed*.3)+(S.dodgeT>0?3:0);Math.abs(o-un.fov)>.05&&(un.fov+=(o-un.fov)*Math.min(1,gt.raw*4),un.updateProjectionMatrix()),Yh&&Yh(un)}let Bd="";const aS=new Np;function Pm(s){const e=gt.step(s);Jn.value+=e;for(let o=Ro.length-1;o>=0;o--)if((Ro[o].t-=e)<=0){const a=Ro[o].fn;Ro.splice(o,1),a()}sS(e),Xb(e),jb(e),rS(e),Kb(e),zc.update(e),sm.update(e,un.position,qs>=.85),oS(e),dm.update(e,o=>{for(const a of on)if(!a.dead&&Math.hypot(o.x-a.pos.x,o.z-a.pos.z)<.75&&o.y>a.pos.y-.1&&o.y<a.pos.y+2.1)return no(a,26,S.pos,4),!0;return Ye.state==="fight"&&(o.distanceTo(tn.root.position)<5.5||o.distanceTo(tn.mouth())<3.2)?(ma(24),!0):!1});const t=(o,a,c,l,h,u)=>{qt.boom();const f=o.distanceTo(S.pos);gt.shake(Math.max(0,.5-f/60)),Xh.add(o,3,c,l,h,u),f<6&&bc(a*(1-f/8),o,12)==="hit"&&!S.mounted&&!S.dead&&(S.vy=6.5,S.onGround=!1)};Bi.update(e,o=>t(o,24,"foe",2.4,.7,.1)),mm.update(e,o=>t(o,17,"foe",.9,.25,2.6)),nS(e),ta.update(e,Jn.value),Xh.update(e,Jn.value,o=>{if(o.owner==="foe")S.onGround&&Kt(S.pos,o.pos)<o.radius&&bc(e*9,null);else for(const a of on)a.dead||a.air||Kt(a.pos,o.pos)>o.radius||(a.hp-=e*12,a.state="chase",a.hp<=0&&Pu(a))}),pm.update(e,tS,o=>{for(const a of on)if(!a.dead&&Math.hypot(o.x-a.pos.x,o.z-a.pos.z)<1&&o.y<a.pos.y+2.4)return!0;return Ye.state==="fight"&&o.distanceTo(tn.root.position)<6}),Cs.update(e),Sc.uniforms.uFlash.value*=Math.exp(-s*7),Sc.uniforms.uPunch.value=gt.trauma,qh-=s;const n=ns>.5?S.pos.x:un.position.x,i=ns>.5?S.pos.z:un.position.z;kp.value.set(n,0,i),Nb.update(n,i),rm.uniforms.uCam.value.copy(un.position),Ru.mesh.position.copy(un.position),ki.target.position.set(n,Mt(n,i),i),ki.position.copy(ki.target.position).addScaledVector(Tu,220),Ob.style.width=`${S.hp}%`,Vb.style.width=`${S.mana}%`,Gl.lance.classList.toggle("off",S.mana<20),Gl.chains.classList.toggle("off",S.mana<35||S.cdChains>0),Gl.judge.classList.toggle("off",S.mana<100||S.cdJudge>0),Wh>0&&(Wh-=e)<=0&&Gh.classList.add("hidden");const r=iS(S.pos);r!==Bd&&(Bd=r,kb.textContent=r),Ps.render()}let Er=60,jl=0;function zd(s){qs=s,$n.setPixelRatio(s),Du()}function Im(){const s=aS.getDelta();s>0&&s<.5&&(Er+=(1/s-Er)*.05,jl+=s,jl>1.5&&ui&&(jl=0,Er<52&&qs>Pd?zd(Math.max(Pd,qs-.15)):Er<48&&As.enabled?As.enabled=!1:Er>59&&!As.enabled?As.enabled=!0:Er>59&&qs<Vh&&zd(Math.min(Vh,qs+.05)))),Pm(Math.min(s,.05)),requestAnimationFrame(Im)}requestAnimationFrame(Im);window.__realm={player:S,lady:Ot,camera:un,scene:kt,renderer:$n,composer:Ps,dragon:tn,princess:ri,knight:Et,horse:it,enemies:on,boss:Ye,quest:Qn,keys:ln,tick:Pm,cam:s=>Yh=s,look:(s,e,t)=>{bn=s,Gr=e,t&&(na=t)},start:()=>fa.click(),attack:wm,whistle:hm,interact:vm,setWeapon:Oo,mount:um,startBoss:gm,hurtBoss:ma,castLance:Sm,castChains:Tm,castJudgement:Em,dodge:Rm,startBlock:Uu,feel:gt};
