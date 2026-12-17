(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const th="170",f0=0,Vh=1,d0=2,qf=1,$f=2,yi=3,Ii=0,sn=1,Ye=2,is=0,or=1,pr=2,Wh=3,Xh=4,p0=5,ys=100,m0=101,g0=102,x0=103,v0=104,_0=200,M0=201,y0=202,b0=203,il=204,sl=205,S0=206,w0=207,T0=208,E0=209,A0=210,R0=211,C0=212,P0=213,L0=214,rl=0,ol=1,al=2,mr=3,cl=4,ll=5,hl=6,ul=7,Yf=0,I0=1,D0=2,ss=0,k0=1,N0=2,U0=3,jf=4,F0=5,z0=6,O0=7,qh="attached",B0="detached",Kf=300,gr=301,xr=302,fl=303,dl=304,Ba=306,Di=1e3,ts=1001,Aa=1002,hn=1003,Jf=1004,to=1005,gn=1006,ga=1007,Qn=1008,ki=1009,Zf=1010,Qf=1011,lo=1012,eh=1013,os=1014,Gn=1015,Ci=1016,nh=1017,ih=1018,vr=1020,td=35902,ed=1021,nd=1022,Ln=1023,id=1024,sd=1025,ar=1026,_r=1027,sh=1028,rh=1029,rd=1030,oh=1031,ah=1033,xa=33776,va=33777,_a=33778,Ma=33779,pl=35840,ml=35841,gl=35842,xl=35843,vl=36196,_l=37492,Ml=37496,yl=37808,bl=37809,Sl=37810,wl=37811,Tl=37812,El=37813,Al=37814,Rl=37815,Cl=37816,Pl=37817,Ll=37818,Il=37819,Dl=37820,kl=37821,ya=36492,Nl=36494,Ul=36495,od=36283,Fl=36284,zl=36285,Ol=36286,ho=2300,uo=2301,ec=2302,$h=2400,Yh=2401,jh=2402,H0=2500,G0=0,ad=1,Bl=2,V0=3200,cd=3201,ld=0,W0=1,Zn="",se="srgb",fn="srgb-linear",Ha="linear",_e="srgb",Cs=7680,Kh=519,X0=512,q0=513,$0=514,hd=515,Y0=516,j0=517,K0=518,J0=519,Hl=35044,eo=35048,Jh="300 es",Ei=2e3,Ra=2001;class Rr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zh=1234567;const so=Math.PI/180,Mr=180/Math.PI;function In(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[r&255]+Je[r>>8&255]+Je[r>>16&255]+Je[r>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function ze(r,t,e){return Math.max(t,Math.min(e,r))}function ch(r,t){return(r%t+t)%t}function Z0(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Q0(r,t,e){return r!==t?(e-r)/(t-r):0}function ro(r,t,e){return(1-e)*r+e*t}function tp(r,t,e,n){return ro(r,t,1-Math.exp(-e*n))}function ep(r,t=1){return t-Math.abs(ch(r,t*2)-t)}function np(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function ip(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function sp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function rp(r,t){return r+Math.random()*(t-r)}function op(r){return r*(.5-Math.random())}function ap(r){r!==void 0&&(Zh=r);let t=Zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cp(r){return r*so}function lp(r){return r*Mr}function hp(r){return(r&r-1)===0&&r!==0}function up(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function fp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function dp(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),f=s((t-n)/2),u=o((t-n)/2),d=s((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":r.set(a*h,c*f,c*u,a*l);break;case"YZY":r.set(c*u,a*h,c*f,a*l);break;case"ZXZ":r.set(c*f,c*u,a*h,a*l);break;case"XZX":r.set(a*h,c*m,c*d,a*l);break;case"YXY":r.set(c*d,a*h,c*m,a*l);break;case"ZYZ":r.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Hn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function me(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const yr={DEG2RAD:so,RAD2DEG:Mr,generateUUID:In,clamp:ze,euclideanModulo:ch,mapLinear:Z0,inverseLerp:Q0,lerp:ro,damp:tp,pingpong:ep,smoothstep:np,smootherstep:ip,randInt:sp,randFloat:rp,randFloatSpread:op,seededRandom:ap,degToRad:cp,radToDeg:lp,isPowerOfTwo:hp,ceilPowerOfTwo:up,floorPowerOfTwo:fp,setQuaternionFromProperEuler:dp,normalize:me,denormalize:Hn};class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qt{constructor(t,e,n,i,s,o,a,c,l){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],_=i[1],y=i[4],v=i[7],E=i[2],T=i[5],w=i[8];return s[0]=o*x+a*_+c*E,s[3]=o*g+a*y+c*T,s[6]=o*p+a*v+c*w,s[1]=l*x+h*_+f*E,s[4]=l*g+h*y+f*T,s[7]=l*p+h*v+f*w,s[2]=u*x+d*_+m*E,s[5]=u*g+d*y+m*T,s[8]=u*p+d*v+m*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*s,d=l*s-o*c,m=e*f+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=f*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*c)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nc.makeScale(t,e)),this}rotate(t){return this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const nc=new Qt;function ud(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function fo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function pp(){const r=fo("canvas");return r.style.display="block",r}const Qh={};function no(r){r in Qh||(Qh[r]=!0,console.warn(r))}function mp(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function gp(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xp(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ce={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(r.r=Pi(r.r),r.g=Pi(r.g),r.b=Pi(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zn?Ha:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Pi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function cr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const tu=[.64,.33,.3,.6,.15,.06],eu=[.2126,.7152,.0722],nu=[.3127,.329],iu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[fn]:{primaries:tu,whitePoint:nu,transfer:Ha,toXYZ:iu,fromXYZ:su,luminanceCoefficients:eu,workingColorSpaceConfig:{unpackColorSpace:se},outputColorSpaceConfig:{drawingBufferColorSpace:se}},[se]:{primaries:tu,whitePoint:nu,transfer:_e,toXYZ:iu,fromXYZ:su,luminanceCoefficients:eu,outputColorSpaceConfig:{drawingBufferColorSpace:se}}});let Ps;class vp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ps===void 0&&(Ps=fo("canvas")),Ps.width=t.width,Ps.height=t.height;const n=Ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=fo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Pi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _p=0;class fd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ic(i[o].image)):s.push(ic(i[o]))}else s=ic(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function ic(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?vp.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mp=0;class Oe extends Rr{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=ts,i=ts,s=gn,o=Qn,a=Ln,c=ki,l=Oe.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=In(),this.name="",this.source=new fd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Di:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Di:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Kf;Oe.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,i=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(d+1)/2,E=(p+1)/2,T=(h+u)/4,w=(f+x)/4,S=(m+g)/4;return y>v&&y>E?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=w/n):v>E?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=T/i,s=S/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=w/s,i=S/s),this.set(n,i,s,e),this}let _=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yp extends Rr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Oe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new fd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends yp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class dd extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bp extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3];const u=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(f!==x||c!==u||l!==d||h!==m){let g=1-a;const p=c*u+l*d+h*m+f*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),T=Math.atan2(E,p*_);g=Math.sin(g*T)/E,a=Math.sin(a*T)/E}const v=a*_;if(c=c*g+u*v,l=l*g+d*v,h=h*g+m*v,f=f*g+x*v,g===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=E,l*=E,h*=E,f*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=s[o],u=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*f+c*d-l*u,t[e+1]=c*m+h*u+l*f-a*d,t[e+2]=l*m+h*d+a*u-c*f,t[e+3]=h*m-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),f=a(s/2),u=c(n/2),d=c(i/2),m=c(s/2);switch(o){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-i)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(s-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-s*f,this.z=i+c*f+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sc.copy(this).projectOnVector(t),this.sub(sc)}reflect(t){return this.sub(sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sc=new P,ru=new Tn;class ri{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(s,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),Co.subVectors(this.max,Nr),Ls.subVectors(t.a,Nr),Is.subVectors(t.b,Nr),Ds.subVectors(t.c,Nr),Hi.subVectors(Is,Ls),Gi.subVectors(Ds,Is),us.subVectors(Ls,Ds);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-us.z,us.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,us.z,0,-us.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-us.y,us.x,0];return!rc(e,Ls,Is,Ds,Co)||(e=[1,0,0,0,1,0,0,0,1],!rc(e,Ls,Is,Ds,Co))?!1:(Po.crossVectors(Hi,Gi),e=[Po.x,Po.y,Po.z],rc(e,Ls,Is,Ds,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fi=[new P,new P,new P,new P,new P,new P,new P,new P],zn=new P,Ro=new ri,Ls=new P,Is=new P,Ds=new P,Hi=new P,Gi=new P,us=new P,Nr=new P,Co=new P,Po=new P,fs=new P;function rc(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){fs.fromArray(r,s);const a=i.x*Math.abs(fs.x)+i.y*Math.abs(fs.y)+i.z*Math.abs(fs.z),c=t.dot(fs),l=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Sp=new ri,Ur=new P,oc=new P;class kn{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Sp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);const e=Ur.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ur,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(oc)),this.expandByPoint(Ur.copy(t.center).sub(oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new P,ac=new P,Lo=new P,Vi=new P,cc=new P,Io=new P,lc=new P;class Ga{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ac.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(ac);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Lo),a=Vi.dot(this.direction),c=-Vi.dot(Lo),l=Vi.lengthSq(),h=Math.abs(1-o*o);let f,u,d,m;if(h>0)if(f=o*c-a,u=o*a-c,m=s*h,f>=0)if(u>=-m)if(u<=m){const x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-s,-c),s),d=u*(u+2*c)+l):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+l);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ac).addScaledVector(Lo,u),d}intersectSphere(t,e){di.subVectors(t.center,this.origin);const n=di.dot(this.direction),i=di.dot(di)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,i,s){cc.subVectors(e,t),Io.subVectors(n,t),lc.crossVectors(cc,Io);let o=this.direction.dot(lc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,t);const c=a*this.direction.dot(Io.crossVectors(Vi,Io));if(c<0)return null;const l=a*this.direction.dot(cc.cross(Vi));if(l<0||c+l>o)return null;const h=-a*Vi.dot(lc);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(t,e,n,i,s,o,a,c,l,h,f,u,d,m,x,g){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,f,u,d,m,x,g)}set(t,e,n,i,s,o,a,c,l,h,f,u,d,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ks.setFromMatrixColumn(t,0).length(),s=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const u=o*h,d=o*f,m=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+m*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,d=c*f,m=l*h,x=l*f;e[0]=u+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,d=c*f,m=l*h,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,d=o*f,m=a*h,x=a*f;e[0]=c*h,e[4]=m*l-d,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+m,e[10]=u-x*f}else if(t.order==="XZY"){const u=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wp,t,Tp)}lookAt(t,e,n){const i=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Wi.crossVectors(n,vn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Wi.crossVectors(n,vn)),Wi.normalize(),Do.crossVectors(vn,Wi),i[0]=Wi.x,i[4]=Do.x,i[8]=vn.x,i[1]=Wi.y,i[5]=Do.y,i[9]=vn.y,i[2]=Wi.z,i[6]=Do.z,i[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],y=n[7],v=n[11],E=n[15],T=i[0],w=i[4],S=i[8],b=i[12],M=i[1],A=i[5],U=i[9],I=i[13],N=i[2],O=i[6],k=i[10],F=i[14],z=i[3],W=i[7],J=i[11],ct=i[15];return s[0]=o*T+a*M+c*N+l*z,s[4]=o*w+a*A+c*O+l*W,s[8]=o*S+a*U+c*k+l*J,s[12]=o*b+a*I+c*F+l*ct,s[1]=h*T+f*M+u*N+d*z,s[5]=h*w+f*A+u*O+d*W,s[9]=h*S+f*U+u*k+d*J,s[13]=h*b+f*I+u*F+d*ct,s[2]=m*T+x*M+g*N+p*z,s[6]=m*w+x*A+g*O+p*W,s[10]=m*S+x*U+g*k+p*J,s[14]=m*b+x*I+g*F+p*ct,s[3]=_*T+y*M+v*N+E*z,s[7]=_*w+y*A+v*O+E*W,s[11]=_*S+y*U+v*k+E*J,s[15]=_*b+y*I+v*F+E*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*c*f-i*l*f-s*a*u+n*l*u+i*a*d-n*c*d)+x*(+e*c*d-e*l*u+s*o*u-i*o*d+i*l*h-s*c*h)+g*(+e*l*f-e*a*d-s*o*f+n*o*d+s*a*h-n*l*h)+p*(-i*a*h-e*c*f+e*a*u+i*o*f-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=f*g*l-x*u*l+x*c*d-a*g*d-f*c*p+a*u*p,y=m*u*l-h*g*l-m*c*d+o*g*d+h*c*p-o*u*p,v=h*x*l-m*f*l+m*a*d-o*x*d-h*a*p+o*f*p,E=m*f*c-h*x*c-m*a*u+o*x*u+h*a*g-o*f*g,T=e*_+n*y+i*v+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return t[0]=_*w,t[1]=(x*u*s-f*g*s-x*i*d+n*g*d+f*i*p-n*u*p)*w,t[2]=(a*g*s-x*c*s+x*i*l-n*g*l-a*i*p+n*c*p)*w,t[3]=(f*c*s-a*u*s-f*i*l+n*u*l+a*i*d-n*c*d)*w,t[4]=y*w,t[5]=(h*g*s-m*u*s+m*i*d-e*g*d-h*i*p+e*u*p)*w,t[6]=(m*c*s-o*g*s-m*i*l+e*g*l+o*i*p-e*c*p)*w,t[7]=(o*u*s-h*c*s+h*i*l-e*u*l-o*i*d+e*c*d)*w,t[8]=v*w,t[9]=(m*f*s-h*x*s-m*n*d+e*x*d+h*n*p-e*f*p)*w,t[10]=(o*x*s-m*a*s+m*n*l-e*x*l-o*n*p+e*a*p)*w,t[11]=(h*a*s-o*f*s-h*n*l+e*f*l+o*n*d-e*a*d)*w,t[12]=E*w,t[13]=(h*x*i-m*f*i+m*n*u-e*x*u-h*n*g+e*f*g)*w,t[14]=(m*a*i-o*x*i-m*n*c+e*x*c+o*n*g-e*a*g)*w,t[15]=(o*f*i-h*a*i+h*n*c-e*f*c-o*n*u+e*a*u)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,f=a+a,u=s*l,d=s*h,m=s*f,x=o*h,g=o*f,p=a*f,_=c*l,y=c*h,v=c*f,E=n.x,T=n.y,w=n.z;return i[0]=(1-(x+p))*E,i[1]=(d+v)*E,i[2]=(m-y)*E,i[3]=0,i[4]=(d-v)*T,i[5]=(1-(u+p))*T,i[6]=(g+_)*T,i[7]=0,i[8]=(m+y)*w,i[9]=(g-_)*w,i[10]=(1-(u+x))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ks.set(i[0],i[1],i[2]).length();const o=ks.set(i[4],i[5],i[6]).length(),a=ks.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],On.copy(this);const l=1/s,h=1/o,f=1/a;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,e.setFromRotationMatrix(On),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Ei){const c=this.elements,l=2*s/(e-t),h=2*s/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i);let d,m;if(a===Ei)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Ra)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Ei){const c=this.elements,l=1/(e-t),h=1/(n-i),f=1/(o-s),u=(e+t)*l,d=(n+i)*h;let m,x;if(a===Ei)m=(o+s)*f,x=-2*f;else if(a===Ra)m=s*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ks=new P,On=new Ht,wp=new P(0,0,0),Tp=new P(1,1,1),Wi=new P,Do=new P,vn=new P,ou=new Ht,au=new Tn;class wn{constructor(t=0,e=0,n=0,i=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class pd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ep=0;const cu=new P,Ns=new Tn,pi=new Ht,ko=new P,Fr=new P,Ap=new P,Rp=new Tn,lu=new P(1,0,0),hu=new P(0,1,0),uu=new P(0,0,1),fu={type:"added"},Cp={type:"removed"},Us={type:"childadded",child:null},hc={type:"childremoved",child:null};class Re extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new P,e=new wn,n=new Tn,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Qt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Fr,ko,this.up):pi.lookAt(ko,Fr,this.up),this.quaternion.setFromRotationMatrix(pi),i&&(pi.extractRotation(i.matrixWorld),Ns.setFromRotationMatrix(pi),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),Us.child=t,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Re.DEFAULT_UP=new P(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new P,mi=new P,uc=new P,gi=new P,Fs=new P,zs=new P,du=new P,fc=new P,dc=new P,pc=new P,mc=new ue,gc=new ue,xc=new ue;class Pn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Bn.subVectors(t,e),i.cross(Bn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Bn.subVectors(i,e),mi.subVectors(n,e),uc.subVectors(t,e);const o=Bn.dot(Bn),a=Bn.dot(mi),c=Bn.dot(uc),l=mi.dot(mi),h=mi.dot(uc),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;const u=1/f,d=(l*c-a*h)*u,m=(o*h-a*c)*u;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return mc.setScalar(0),gc.setScalar(0),xc.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),xc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(mc,s.x),o.addScaledVector(gc,s.y),o.addScaledVector(xc,s.z),o}static isFrontFacing(t,e,n,i){return Bn.subVectors(n,e),mi.subVectors(t,e),Bn.cross(mi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Bn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Pn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Fs.subVectors(i,n),zs.subVectors(s,n),fc.subVectors(t,n);const c=Fs.dot(fc),l=zs.dot(fc);if(c<=0&&l<=0)return e.copy(n);dc.subVectors(t,i);const h=Fs.dot(dc),f=zs.dot(dc);if(h>=0&&f<=h)return e.copy(i);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Fs,o);pc.subVectors(t,s);const d=Fs.dot(pc),m=zs.dot(pc);if(m>=0&&d<=m)return e.copy(s);const x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(zs,a);const g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return du.subVectors(s,i),a=(f-h)/(f-h+(d-m)),e.copy(i).addScaledVector(du,a);const p=1/(g+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(Fs,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},No={h:0,s:0,l:0};function vc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class At{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=ch(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=vc(o,s,t+1/3),this.g=vc(o,s,t),this.b=vc(o,s,t-1/3)}return ce.toWorkingColorSpace(this,i),this}setStyle(t,e=se){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=se){const n=md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=se){return ce.fromWorkingColorSpace(Ze.copy(this),t),Math.round(ze(Ze.r*255,0,255))*65536+Math.round(ze(Ze.g*255,0,255))*256+Math.round(ze(Ze.b*255,0,255))}getHexString(t=se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(Ze.copy(this),e);const n=Ze.r,i=Ze.g,s=Ze.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-s)/f+(i<s?6:0);break;case i:c=(s-n)/f+2;break;case s:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=se){ce.fromWorkingColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,i=Ze.b;return t!==se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(No);const n=ro(Xi.h,No.h,e),i=ro(Xi.s,No.s,e),s=ro(Xi.l,No.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new At;At.NAMES=md;let Pp=0;class Xn extends Rr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=In(),this.name="",this.blending=or,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=sl,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==il&&(n.blendSrc=this.blendSrc),this.blendDst!==sl&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class nn extends Xn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new P,Uo=new nt;class ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hl&&(t.usage=this.usage),t}}class lh extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hh extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Lp=0;const An=new Ht,_c=new Re,Os=new P,_n=new ri,zr=new ri,Ge=new P;class xe extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ud(t)?hh:lh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return _c.lookAt(t),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(_n.min,zr.min),_n.expandByPoint(Ge),Ge.addVectors(_n.max,zr.max),_n.expandByPoint(Ge)):(_n.expandByPoint(zr.min),_n.expandByPoint(zr.max))}_n.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ge.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ge.fromBufferAttribute(a,l),c&&(Os.fromBufferAttribute(t,l),Ge.add(Os)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new P,c[S]=new P;const l=new P,h=new P,f=new P,u=new nt,d=new nt,m=new nt,x=new P,g=new P;function p(S,b,M){l.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),u.fromBufferAttribute(s,S),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,M),h.sub(l),f.sub(l),d.sub(u),m.sub(u);const A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(A),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),a[S].add(x),a[b].add(x),a[M].add(x),c[S].add(g),c[b].add(g),c[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let S=0,b=_.length;S<b;++S){const M=_[S],A=M.start,U=M.count;for(let I=A,N=A+U;I<N;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new P,v=new P,E=new P,T=new P;function w(S){E.fromBufferAttribute(i,S),T.copy(E);const b=a[S];y.copy(b),y.sub(E.multiplyScalar(E.dot(b))).normalize(),v.crossVectors(T,b);const A=v.dot(c[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,A)}for(let S=0,b=_.length;S<b;++S){const M=_[S],A=M.start,U=M.count;for(let I=A,N=A+U;I<N;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new P,s=new P,o=new P,a=new P,c=new P,l=new P,h=new P,f=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h);let d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)u[m++]=l[d++]}return new ae(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],f=s[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pu=new Ht,ds=new Ga,Fo=new kn,mu=new P,zo=new P,Oo=new P,Bo=new P,Mc=new P,Ho=new P,gu=new P,Go=new P;class Dt extends Re{constructor(t=new xe,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Ho.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],f=s[c];h!==0&&(Mc.fromBufferAttribute(f,t),o?Ho.addScaledVector(Mc,h):Ho.addScaledVector(Mc.sub(e),h))}e.add(Ho)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),ds.copy(t.ray).recast(t.near),!(Fo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Fo,mu)===null||ds.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(s).invert(),ds.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,E=y;v<E;v+=3){const T=a.getX(v),w=a.getX(v+1),S=a.getX(v+2);i=Vo(this,p,t,n,l,h,f,T,w,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);i=Vo(this,o,t,n,l,h,f,_,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,E=y;v<E;v+=3){const T=v,w=v+1,S=v+2;i=Vo(this,p,t,n,l,h,f,T,w,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const _=g,y=g+1,v=g+2;i=Vo(this,o,t,n,l,h,f,_,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Ip(r,t,e,n,i,s,o,a){let c;if(t.side===sn?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===Ii,a),c===null)return null;Go.copy(a),Go.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Go);return l<e.near||l>e.far?null:{distance:l,point:Go.clone(),object:r}}function Vo(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,zo),r.getVertexPosition(c,Oo),r.getVertexPosition(l,Bo);const h=Ip(r,t,e,n,zo,Oo,Bo,gu);if(h){const f=new P;Pn.getBarycoord(gu,zo,Oo,Bo,f),i&&(h.uv=Pn.getInterpolatedAttribute(i,a,c,l,f,new nt)),s&&(h.uv1=Pn.getInterpolatedAttribute(s,a,c,l,f,new nt)),o&&(h.normal=Pn.getInterpolatedAttribute(o,a,c,l,f,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new P,materialIndex:0};Pn.getNormal(zo,Oo,Bo,u.normal),h.face=u,h.barycoord=f}return h}class ln extends xe{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],f=[];let u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2));function m(x,g,p,_,y,v,E,T,w,S,b){const M=v/w,A=E/S,U=v/2,I=E/2,N=T/2,O=w+1,k=S+1;let F=0,z=0;const W=new P;for(let J=0;J<k;J++){const ct=J*A-I;for(let lt=0;lt<O;lt++){const Nt=lt*M-U;W[x]=Nt*_,W[g]=ct*y,W[p]=N,l.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[p]=T>0?1:-1,h.push(W.x,W.y,W.z),f.push(lt/w),f.push(1-J/S),F+=1}}for(let J=0;J<S;J++)for(let ct=0;ct<w;ct++){const lt=u+ct+O*J,Nt=u+ct+O*(J+1),q=u+(ct+1)+O*(J+1),Z=u+(ct+1)+O*J;c.push(lt,Nt,Z),c.push(Nt,q,Z),z+=6}a.addGroup(d,z,b),d+=z,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function br(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function on(r){const t={};for(let e=0;e<r.length;e++){const n=br(r[e]);for(const i in n)t[i]=n[i]}return t}function Dp(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function gd(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Ca={clone:br,merge:on};var kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xe extends Xn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class xd extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qi=new P,xu=new nt,vu=new nt;class an extends xd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,xu,vu),e.subVectors(vu,xu)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(so*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bs=-90,Hs=1;class Up extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new an(Bs,Hs,t,e);i.layers=this.layers,this.add(i);const s=new an(Bs,Hs,t,e);s.layers=this.layers,this.add(s);const o=new an(Bs,Hs,t,e);o.layers=this.layers,this.add(o);const a=new an(Bs,Hs,t,e);a.layers=this.layers,this.add(a);const c=new an(Bs,Hs,t,e);c.layers=this.layers,this.add(c);const l=new an(Bs,Hs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class vd extends Oe{constructor(t,e,n,i,s,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:gr,super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fp extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new vd(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ln(5,5,5),s=new Xe({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:is});s.uniforms.tEquirect.value=e;const o=new Dt(i,s),a=e.minFilter;return e.minFilter===Qn&&(e.minFilter=gn),new Up(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const yc=new P,zp=new P,Op=new Qt;class _s{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=yc.subVectors(n,e).cross(zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(yc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Op.getNormalMatrix(t),i=this.coplanarPoint(yc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ps=new kn,Wo=new P;class uh{constructor(t=new _s,e=new _s,n=new _s,i=new _s,s=new _s,o=new _s){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],f=i[6],u=i[7],d=i[8],m=i[9],x=i[10],g=i[11],p=i[12],_=i[13],y=i[14],v=i[15];if(n[0].setComponents(c-s,u-l,g-d,v-p).normalize(),n[1].setComponents(c+s,u+l,g+d,v+p).normalize(),n[2].setComponents(c+o,u+h,g+m,v+_).normalize(),n[3].setComponents(c-o,u-h,g-m,v-_).normalize(),n[4].setComponents(c-a,u-f,g-x,v-y).normalize(),e===Ei)n[5].setComponents(c+a,u+f,g+x,v+y).normalize();else if(e===Ra)n[5].setComponents(a,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Wo.x=i.normal.x>0?t.max.x:t.min.x,Wo.y=i.normal.y>0?t.max.y:t.min.y,Wo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function _d(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Bp(r){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(r.bindBuffer(l,a),f.length===0)r.bufferSubData(l,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){const m=f[u],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){const x=f[d];r.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}class oi extends xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,f=t/a,u=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const _=p*u-o;for(let y=0;y<l;y++){const v=y*f-s;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){const y=_+l*p,v=_+l*(p+1),E=_+1+l*(p+1),T=_+1+l*p;d.push(y,v,T),d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.widthSegments,t.heightSegments)}}var Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gp=`#ifdef USE_ALPHAHASH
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
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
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
	
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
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
#endif`,Dm=`#ifdef USE_ENVMAP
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
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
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
#endif`,Om=`struct PhysicalMaterial {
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
}`,Bm=`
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,Jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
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
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 diffuse;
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define MATCAP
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
}`,rx=`#define MATCAP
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
}`,ox=`#define NORMAL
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
}`,ax=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,hx=`#define STANDARD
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
}`,ux=`#define STANDARD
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
}`,fx=`#define TOON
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
}`,dx=`#define TOON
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
}`,px=`uniform float size;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 color;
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
}`,vx=`uniform float rotation;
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
}`,_x=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Hp,alphahash_pars_fragment:Gp,alphamap_fragment:Vp,alphamap_pars_fragment:Wp,alphatest_fragment:Xp,alphatest_pars_fragment:qp,aomap_fragment:$p,aomap_pars_fragment:Yp,batching_pars_vertex:jp,batching_vertex:Kp,begin_vertex:Jp,beginnormal_vertex:Zp,bsdfs:Qp,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:om,color_pars_fragment:am,color_pars_vertex:cm,color_vertex:lm,common:hm,cube_uv_reflection_fragment:um,defaultnormal_vertex:fm,displacementmap_pars_vertex:dm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:xm,colorspace_pars_fragment:vm,envmap_fragment:_m,envmap_common_pars_fragment:Mm,envmap_pars_fragment:ym,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Dm,envmap_vertex:Sm,fog_vertex:wm,fog_pars_vertex:Tm,fog_fragment:Em,fog_pars_fragment:Am,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Lm,lights_pars_begin:Im,lights_toon_fragment:km,lights_toon_pars_fragment:Nm,lights_phong_fragment:Um,lights_phong_pars_fragment:Fm,lights_physical_fragment:zm,lights_physical_pars_fragment:Om,lights_fragment_begin:Bm,lights_fragment_maps:Hm,lights_fragment_end:Gm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:$m,map_pars_fragment:Ym,map_particle_fragment:jm,map_particle_pars_fragment:Km,metalnessmap_fragment:Jm,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Qm,morphcolor_vertex:tg,morphnormal_vertex:eg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:cg,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:fg,iridescence_pars_fragment:dg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:xg,dithering_fragment:vg,dithering_pars_fragment:_g,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:Sg,shadowmap_vertex:wg,shadowmask_pars_fragment:Tg,skinbase_vertex:Eg,skinning_pars_vertex:Ag,skinning_vertex:Rg,skinnormal_vertex:Cg,specularmap_fragment:Pg,specularmap_pars_fragment:Lg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Dg,transmission_fragment:kg,transmission_pars_fragment:Ng,uv_pars_fragment:Ug,uv_pars_vertex:Fg,uv_vertex:zg,worldpos_vertex:Og,background_vert:Bg,background_frag:Hg,backgroundCube_vert:Gg,backgroundCube_frag:Vg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:$g,distanceRGBA_vert:Yg,distanceRGBA_frag:jg,equirect_vert:Kg,equirect_frag:Jg,linedashed_vert:Zg,linedashed_frag:Qg,meshbasic_vert:tx,meshbasic_frag:ex,meshlambert_vert:nx,meshlambert_frag:ix,meshmatcap_vert:sx,meshmatcap_frag:rx,meshnormal_vert:ox,meshnormal_frag:ax,meshphong_vert:cx,meshphong_frag:lx,meshphysical_vert:hx,meshphysical_frag:ux,meshtoon_vert:fx,meshtoon_frag:dx,points_vert:px,points_frag:mx,shadow_vert:gx,shadow_frag:xx,sprite_vert:vx,sprite_frag:_x},_t={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Jn={basic:{uniforms:on([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:on([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new At(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:on([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:on([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:on([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new At(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:on([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:on([_t.points,_t.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:on([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:on([_t.common,_t.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:on([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:on([_t.sprite,_t.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:on([_t.common,_t.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:on([_t.lights,_t.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Jn.physical={uniforms:on([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Xo={r:0,b:0,g:0},ms=new wn,Mx=new Ht;function yx(r,t,e,n,i,s,o){const a=new At(0);let c=s===!0?0:1,l,h,f=null,u=0,d=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1;const v=m(_);v===null?p(a,c):v&&v.isColor&&(p(v,1),y=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(_,y){const v=m(y);v&&(v.isCubeTexture||v.mapping===Ba)?(h===void 0&&(h=new Dt(new ln(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:br(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ms.copy(y.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(ms)),h.material.toneMapped=ce.getTransfer(v.colorSpace)!==_e,(f!==v||u!==v.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Dt(new oi(2,2),new Xe({name:"BackgroundMaterial",uniforms:br(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ce.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,d=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(Xo,gd(r)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:g}}function bx(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,o=!1;function a(M,A,U,I,N){let O=!1;const k=f(I,U,A);s!==k&&(s=k,l(s.object)),O=d(M,I,U,N),O&&m(M,I,U,N),N!==null&&t.update(N,r.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(M,A,U,I),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return r.createVertexArray()}function l(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function f(M,A,U){const I=U.wireframe===!0;let N=n[M.id];N===void 0&&(N={},n[M.id]=N);let O=N[A.id];O===void 0&&(O={},N[A.id]=O);let k=O[I];return k===void 0&&(k=u(c()),O[I]=k),k}function u(M){const A=[],U=[],I=[];for(let N=0;N<e;N++)A[N]=0,U[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:U,attributeDivisors:I,object:M,attributes:{},index:null}}function d(M,A,U,I){const N=s.attributes,O=A.attributes;let k=0;const F=U.getAttributes();for(const z in F)if(F[z].location>=0){const J=N[z];let ct=O[z];if(ct===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),J===void 0||J.attribute!==ct||ct&&J.data!==ct.data)return!0;k++}return s.attributesNum!==k||s.index!==I}function m(M,A,U,I){const N={},O=A.attributes;let k=0;const F=U.getAttributes();for(const z in F)if(F[z].location>=0){let J=O[z];J===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));const ct={};ct.attribute=J,J&&J.data&&(ct.data=J.data),N[z]=ct,k++}s.attributes=N,s.attributesNum=k,s.index=I}function x(){const M=s.newAttributes;for(let A=0,U=M.length;A<U;A++)M[A]=0}function g(M){p(M,0)}function p(M,A){const U=s.newAttributes,I=s.enabledAttributes,N=s.attributeDivisors;U[M]=1,I[M]===0&&(r.enableVertexAttribArray(M),I[M]=1),N[M]!==A&&(r.vertexAttribDivisor(M,A),N[M]=A)}function _(){const M=s.newAttributes,A=s.enabledAttributes;for(let U=0,I=A.length;U<I;U++)A[U]!==M[U]&&(r.disableVertexAttribArray(U),A[U]=0)}function y(M,A,U,I,N,O,k){k===!0?r.vertexAttribIPointer(M,A,U,N,O):r.vertexAttribPointer(M,A,U,I,N,O)}function v(M,A,U,I){x();const N=I.attributes,O=U.getAttributes(),k=A.defaultAttributeValues;for(const F in O){const z=O[F];if(z.location>=0){let W=N[F];if(W===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){const J=W.normalized,ct=W.itemSize,lt=t.get(W);if(lt===void 0)continue;const Nt=lt.buffer,q=lt.type,Z=lt.bytesPerElement,G=q===r.INT||q===r.UNSIGNED_INT||W.gpuType===eh;if(W.isInterleavedBufferAttribute){const j=W.data,ot=j.stride,pt=W.offset;if(j.isInstancedInterleavedBuffer){for(let ut=0;ut<z.locationSize;ut++)p(z.location+ut,j.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ut=0;ut<z.locationSize;ut++)g(z.location+ut);r.bindBuffer(r.ARRAY_BUFFER,Nt);for(let ut=0;ut<z.locationSize;ut++)y(z.location+ut,ct/z.locationSize,q,J,ot*Z,(pt+ct/z.locationSize*ut)*Z,G)}else{if(W.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)p(z.location+j,W.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let j=0;j<z.locationSize;j++)g(z.location+j);r.bindBuffer(r.ARRAY_BUFFER,Nt);for(let j=0;j<z.locationSize;j++)y(z.location+j,ct/z.locationSize,q,J,ct*Z,ct/z.locationSize*j*Z,G)}}else if(k!==void 0){const J=k[F];if(J!==void 0)switch(J.length){case 2:r.vertexAttrib2fv(z.location,J);break;case 3:r.vertexAttrib3fv(z.location,J);break;case 4:r.vertexAttrib4fv(z.location,J);break;default:r.vertexAttrib1fv(z.location,J)}}}}_()}function E(){S();for(const M in n){const A=n[M];for(const U in A){const I=A[U];for(const N in I)h(I[N].object),delete I[N];delete A[U]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const A=n[M.id];for(const U in A){const I=A[U];for(const N in I)h(I[N].object),delete I[N];delete A[U]}delete n[M.id]}function w(M){for(const A in n){const U=n[A];if(U[M.id]===void 0)continue;const I=U[M.id];for(const N in I)h(I[N].object),delete I[N];delete U[M.id]}}function S(){b(),o=!0,s!==i&&(s=i,l(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:S,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Sx(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(r.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function wx(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==Ln&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const S=w===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ki&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Gn&&!S)}function c(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:T}}function Tx(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new _s,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=r.get(f);if(!i||m===null||m.length===0||s&&!g)s?h(null):l();else{const _=s?0:n,y=_*4;let v=p.clippingState||null;c.value=v,v=h(m,u,y,d);for(let E=0;E!==y;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=c.value,m!==!0||g===null){const p=d+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Ex(r){let t=new WeakMap;function e(o,a){return a===fl?o.mapping=gr:a===dl&&(o.mapping=xr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===fl||a===dl)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Fp(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class bo extends xd{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const nr=4,_u=[.125,.215,.35,.446,.526,.582],bs=20,bc=new bo,Mu=new At;let Sc=null,wc=0,Tc=0,Ec=!1;const Ms=(1+Math.sqrt(5))/2,Gs=1/Ms,yu=[new P(-Ms,Gs,0),new P(Ms,Gs,0),new P(-Gs,0,Ms),new P(Gs,0,Ms),new P(0,Ms,-Gs),new P(0,Ms,Gs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Pa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Tc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sc,wc,Tc),this._renderer.xr.enabled=Ec,t.scissorTest=!1,qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gr||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Tc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Ci,format:Ln,colorSpace:fn,depthBuffer:!1},i=bu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ax(s)),this._blurMaterial=Rx(s,t,e)}return i}_compileMaterial(t){const e=new Dt(this._lodPlanes[0],t);this._renderer.compile(e,bc)}_sceneToCubeUV(t,e,n,i){const a=new an(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Mu),h.toneMapping=ss,h.autoClear=!1;const d=new nn({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new Dt(new ln,d);let x=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Mu),x=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const y=this._cubeSize;qo(i,_*y,p>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===gr||t.mapping===xr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;qo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,bc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=yu[(i-s-1)%yu.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Dt(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*bs-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):bs;g>bs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bs}`);const p=[];let _=0;for(let w=0;w<bs;++w){const S=w/x,b=Math.exp(-S*S/2);p.push(b),w===0?_+=b:w<g&&(_+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;const v=this._sizeLods[i],E=3*v*(i>y-nr?i-y+nr:0),T=4*(this._cubeSize-v);qo(e,E,T,3*v,2*v),c.setRenderTarget(e),c.render(f,bc)}}function Ax(r){const t=[],e=[],n=[];let i=r;const s=r-nr+1+_u.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>r-nr?c=_u[o-r+nr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),y=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let T=0;T<d;T++){const w=T%3*2/3-1,S=T>2?0:-1,b=[w,S,0,w+2/3,S,0,w+2/3,S+1,0,w,S,0,w+2/3,S+1,0,w,S+1,0];_.set(b,x*m*T),y.set(u,g*m*T);const M=[T,T,T,T,T,T];v.set(M,p*m*T)}const E=new xe;E.setAttribute("position",new ae(_,x)),E.setAttribute("uv",new ae(y,g)),E.setAttribute("faceIndex",new ae(v,p)),t.push(E),i>nr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bu(r,t,e){const n=new Wn(r,t,e);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qo(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Rx(r,t,e){const n=new Float32Array(bs),i=new P(0,1,0);return new Xe({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:fh(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function Su(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fh(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function wu(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function fh(){return`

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
	`}function Cx(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===fl||c===dl,h=c===gr||c===xr;if(l||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Pa(r)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Pa(r)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Px(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&no("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Lx(r,t,e,n){const i={},s=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const x=u.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}u.removeEventListener("dispose",o),delete i[u.id];const d=s.get(u);d&&(t.remove(d),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const m in u)t.update(u[m],r.ARRAY_BUFFER);const d=f.morphAttributes;for(const m in d){const x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],r.ARRAY_BUFFER)}}function l(f){const u=[],d=f.index,m=f.attributes.position;let x=0;if(d!==null){const _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){const E=_[y+0],T=_[y+1],w=_[y+2];u.push(E,T,T,w,w,E)}}else if(m!==void 0){const _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){const E=y+0,T=y+1,w=y+2;u.push(E,T,T,w,w,E)}}else return;const g=new(ud(u)?hh:lh)(u,1);g.version=x;const p=s.get(f);p&&t.remove(p),s.set(f,g)}function h(f){const u=s.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Ix(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,d){r.drawElements(n,d,s,u*o),e.update(d,n,1)}function l(u,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,u*o,m),e.update(d,n,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function f(u,d,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,u,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Dx(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function kx(r,t,e){const n=new WeakMap,i=new ue;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let E=a.attributes.position.count*v,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const w=new Float32Array(E*T*4*f),S=new dd(w,E,T,f);S.type=Gn,S.needsUpdate=!0;const b=v*4;for(let A=0;A<f;A++){const U=p[A],I=_[A],N=y[A],O=E*T*4*A;for(let k=0;k<U.count;k++){const F=k*b;m===!0&&(i.fromBufferAttribute(U,k),w[O+F+0]=i.x,w[O+F+1]=i.y,w[O+F+2]=i.z,w[O+F+3]=0),x===!0&&(i.fromBufferAttribute(I,k),w[O+F+4]=i.x,w[O+F+5]=i.y,w[O+F+6]=i.z,w[O+F+7]=0),g===!0&&(i.fromBufferAttribute(N,k),w[O+F+8]=i.x,w[O+F+9]=i.y,w[O+F+10]=i.z,w[O+F+11]=N.itemSize===4?i.w:1)}}u={count:f,texture:S,size:new nt(E,T)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(r,"morphTargetBaseInfluence",x),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Nx(r,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}class dh extends Oe{constructor(t,e,n,i,s,o,a,c,l,h=ar){if(h!==ar&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ar&&(n=os),n===void 0&&h===_r&&(n=vr),super(null,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Md=new Oe,Tu=new dh(1,1),yd=new dd,bd=new bp,Sd=new vd,Eu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Pu=new Float32Array(4);function Cr(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Eu[i];if(s===void 0&&(s=new Float32Array(i),Eu[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Be(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function He(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Va(r,t){let e=Au[t];e===void 0&&(e=new Int32Array(t),Au[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Ux(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Fx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;r.uniform2fv(this.addr,t),He(e,t)}}function zx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;r.uniform3fv(this.addr,t),He(e,t)}}function Ox(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;r.uniform4fv(this.addr,t),He(e,t)}}function Bx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Be(e,n))return;Pu.set(n),r.uniformMatrix2fv(this.addr,!1,Pu),He(e,n)}}function Hx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Be(e,n))return;Cu.set(n),r.uniformMatrix3fv(this.addr,!1,Cu),He(e,n)}}function Gx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Be(e,n))return;Ru.set(n),r.uniformMatrix4fv(this.addr,!1,Ru),He(e,n)}}function Vx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Wx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;r.uniform2iv(this.addr,t),He(e,t)}}function Xx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;r.uniform3iv(this.addr,t),He(e,t)}}function qx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;r.uniform4iv(this.addr,t),He(e,t)}}function $x(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Yx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;r.uniform2uiv(this.addr,t),He(e,t)}}function jx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;r.uniform3uiv(this.addr,t),He(e,t)}}function Kx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;r.uniform4uiv(this.addr,t),He(e,t)}}function Jx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Tu.compareFunction=hd,s=Tu):s=Md,e.setTexture2D(t||s,i)}function Zx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bd,i)}function Qx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Sd,i)}function tv(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yd,i)}function ev(r){switch(r){case 5126:return Ux;case 35664:return Fx;case 35665:return zx;case 35666:return Ox;case 35674:return Bx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return $x;case 36294:return Yx;case 36295:return jx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return tv}}function nv(r,t){r.uniform1fv(this.addr,t)}function iv(r,t){const e=Cr(t,this.size,2);r.uniform2fv(this.addr,e)}function sv(r,t){const e=Cr(t,this.size,3);r.uniform3fv(this.addr,e)}function rv(r,t){const e=Cr(t,this.size,4);r.uniform4fv(this.addr,e)}function ov(r,t){const e=Cr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function av(r,t){const e=Cr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function cv(r,t){const e=Cr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function lv(r,t){r.uniform1iv(this.addr,t)}function hv(r,t){r.uniform2iv(this.addr,t)}function uv(r,t){r.uniform3iv(this.addr,t)}function fv(r,t){r.uniform4iv(this.addr,t)}function dv(r,t){r.uniform1uiv(this.addr,t)}function pv(r,t){r.uniform2uiv(this.addr,t)}function mv(r,t){r.uniform3uiv(this.addr,t)}function gv(r,t){r.uniform4uiv(this.addr,t)}function xv(r,t,e){const n=this.cache,i=t.length,s=Va(e,i);Be(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Md,s[o])}function vv(r,t,e){const n=this.cache,i=t.length,s=Va(e,i);Be(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||bd,s[o])}function _v(r,t,e){const n=this.cache,i=t.length,s=Va(e,i);Be(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Sd,s[o])}function Mv(r,t,e){const n=this.cache,i=t.length,s=Va(e,i);Be(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||yd,s[o])}function yv(r){switch(r){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return ov;case 35675:return av;case 35676:return cv;case 5124:case 35670:return lv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return fv;case 5125:return dv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return Mv}}class bv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ev(e.type)}}class Sv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yv(e.type)}}class wv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Ac=/(\w+)(\])?(\[|\.)?/g;function Lu(r,t){r.seq.push(t),r.map[t.id]=t}function Tv(r,t,e){const n=r.name,i=n.length;for(Ac.lastIndex=0;;){const s=Ac.exec(n),o=Ac.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Lu(e,l===void 0?new bv(a,r,t):new Sv(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new wv(a),Lu(e,f)),e=f}}}class ba{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Tv(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Iu(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Ev=37297;let Av=0;function Rv(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Du=new Qt;function Cv(r){ce._getMatrix(Du,ce.workingColorSpace,r);const t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(r)){case Ha:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ku(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Rv(r.getShaderSource(t),o)}else return i}function Pv(r,t){const e=Cv(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lv(r,t){let e;switch(t){case k0:e="Linear";break;case N0:e="Reinhard";break;case U0:e="Cineon";break;case jf:e="ACESFilmic";break;case z0:e="AgX";break;case O0:e="Neutral";break;case F0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $o=new P;function Iv(){ce.getLuminanceCoefficients($o);const r=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function kv(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nv(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function io(r){return r!==""}function Nu(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(r){return r.replace(Uv,zv)}const Fv=new Map;function zv(r,t){let e=Yt[t];if(e===void 0){const n=Fv.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gl(e)}const Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(r){return r.replace(Ov,Bv)}function Bv(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function zu(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Hv(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===qf?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===$f?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function Gv(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case gr:case xr:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vv(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case xr:t="ENVMAP_MODE_REFRACTION";break}return t}function Wv(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Yf:t="ENVMAP_BLENDING_MULTIPLY";break;case I0:t="ENVMAP_BLENDING_MIX";break;case D0:t="ENVMAP_BLENDING_ADD";break}return t}function Xv(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function qv(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Hv(e),l=Gv(e),h=Vv(e),f=Wv(e),u=Xv(e),d=Dv(e),m=kv(s),x=i.createProgram();let g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(io).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(io).join(`
`),p.length>0&&(p+=`
`)):(g=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),p=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ss?"#define TONE_MAPPING":"",e.toneMapping!==ss?Yt.tonemapping_pars_fragment:"",e.toneMapping!==ss?Lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Pv("linearToOutputTexel",e.outputColorSpace),Iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),o=Gl(o),o=Nu(o,e),o=Uu(o,e),a=Gl(a),a=Nu(a,e),a=Uu(a,e),o=Fu(o),a=Fu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+g+o,v=_+p+a,E=Iu(i,i.VERTEX_SHADER,y),T=Iu(i,i.FRAGMENT_SHADER,v);i.attachShader(x,E),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(A){if(r.debug.checkShaderErrors){const U=i.getProgramInfoLog(x).trim(),I=i.getShaderInfoLog(E).trim(),N=i.getShaderInfoLog(T).trim();let O=!0,k=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,E,T);else{const F=ku(i,E,"vertex"),z=ku(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+F+`
`+z)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||N==="")&&(k=!1);k&&(A.diagnostics={runnable:O,programLog:U,vertexShader:{log:I,prefix:g},fragmentShader:{log:N,prefix:p}})}i.deleteShader(E),i.deleteShader(T),S=new ba(i,x),b=Nv(i,x)}let S;this.getUniforms=function(){return S===void 0&&w(this),S};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Ev)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Av++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}let $v=0;class Yv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jv(t),e.set(t,n)),n}}class jv{constructor(t){this.id=$v++,this.code=t,this.usedTimes=0}}function Kv(r,t,e,n,i,s,o){const a=new pd,c=new Yv,l=new Set,h=[],f=i.logarithmicDepthBuffer,u=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,M,A,U,I){const N=U.fog,O=I.geometry,k=b.isMeshStandardMaterial?U.environment:null,F=(b.isMeshStandardMaterial?e:t).get(b.envMap||k),z=F&&F.mapping===Ba?F.image.height:null,W=m[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const J=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ct=J!==void 0?J.length:0;let lt=0;O.morphAttributes.position!==void 0&&(lt=1),O.morphAttributes.normal!==void 0&&(lt=2),O.morphAttributes.color!==void 0&&(lt=3);let Nt,q,Z,G;if(W){const pe=Jn[W];Nt=pe.vertexShader,q=pe.fragmentShader}else Nt=b.vertexShader,q=b.fragmentShader,c.update(b),Z=c.getVertexShaderID(b),G=c.getFragmentShaderID(b);const j=r.getRenderTarget(),ot=r.state.buffers.depth.getReversed(),pt=I.isInstancedMesh===!0,ut=I.isBatchedMesh===!0,vt=!!b.map,Q=!!b.matcap,it=!!F,D=!!b.aoMap,Mt=!!b.lightMap,rt=!!b.bumpMap,gt=!!b.normalMap,dt=!!b.displacementMap,Ot=!!b.emissiveMap,yt=!!b.metalnessMap,L=!!b.roughnessMap,R=b.anisotropy>0,X=b.clearcoat>0,tt=b.dispersion>0,st=b.iridescence>0,et=b.sheen>0,kt=b.transmission>0,xt=R&&!!b.anisotropyMap,Rt=X&&!!b.clearcoatMap,ne=X&&!!b.clearcoatNormalMap,ft=X&&!!b.clearcoatRoughnessMap,Lt=st&&!!b.iridescenceMap,Wt=st&&!!b.iridescenceThicknessMap,Vt=et&&!!b.sheenColorMap,Ct=et&&!!b.sheenRoughnessMap,oe=!!b.specularMap,ee=!!b.specularColorMap,Se=!!b.specularIntensityMap,B=kt&&!!b.transmissionMap,bt=kt&&!!b.thicknessMap,K=!!b.gradientMap,at=!!b.alphaMap,Et=b.alphaTest>0,wt=!!b.alphaHash,jt=!!b.extensions;let Le=ss;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Le=r.toneMapping);const Ke={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:Nt,fragmentShader:q,defines:b.defines,customVertexShaderID:Z,customFragmentShaderID:G,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ut,batchingColor:ut&&I._colorsTexture!==null,instancing:pt,instancingColor:pt&&I.instanceColor!==null,instancingMorph:pt&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:j===null?r.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fn,alphaToCoverage:!!b.alphaToCoverage,map:vt,matcap:Q,envMap:it,envMapMode:it&&F.mapping,envMapCubeUVHeight:z,aoMap:D,lightMap:Mt,bumpMap:rt,normalMap:gt,displacementMap:u&&dt,emissiveMap:Ot,normalMapObjectSpace:gt&&b.normalMapType===W0,normalMapTangentSpace:gt&&b.normalMapType===ld,metalnessMap:yt,roughnessMap:L,anisotropy:R,anisotropyMap:xt,clearcoat:X,clearcoatMap:Rt,clearcoatNormalMap:ne,clearcoatRoughnessMap:ft,dispersion:tt,iridescence:st,iridescenceMap:Lt,iridescenceThicknessMap:Wt,sheen:et,sheenColorMap:Vt,sheenRoughnessMap:Ct,specularMap:oe,specularColorMap:ee,specularIntensityMap:Se,transmission:kt,transmissionMap:B,thicknessMap:bt,gradientMap:K,opaque:b.transparent===!1&&b.blending===or&&b.alphaToCoverage===!1,alphaMap:at,alphaTest:Et,alphaHash:wt,combine:b.combine,mapUv:vt&&x(b.map.channel),aoMapUv:D&&x(b.aoMap.channel),lightMapUv:Mt&&x(b.lightMap.channel),bumpMapUv:rt&&x(b.bumpMap.channel),normalMapUv:gt&&x(b.normalMap.channel),displacementMapUv:dt&&x(b.displacementMap.channel),emissiveMapUv:Ot&&x(b.emissiveMap.channel),metalnessMapUv:yt&&x(b.metalnessMap.channel),roughnessMapUv:L&&x(b.roughnessMap.channel),anisotropyMapUv:xt&&x(b.anisotropyMap.channel),clearcoatMapUv:Rt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&x(b.sheenRoughnessMap.channel),specularMapUv:oe&&x(b.specularMap.channel),specularColorMapUv:ee&&x(b.specularColorMap.channel),specularIntensityMapUv:Se&&x(b.specularIntensityMap.channel),transmissionMapUv:B&&x(b.transmissionMap.channel),thicknessMapUv:bt&&x(b.thicknessMap.channel),alphaMapUv:at&&x(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(gt||R),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(vt||at),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ot,skinning:I.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:lt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:Le,decodeVideoTexture:vt&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===_e,decodeVideoTextureEmissive:Ot&&b.emissiveMap.isVideoTexture===!0&&ce.getTransfer(b.emissiveMap.colorSpace)===_e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ye,flipSided:b.side===sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:jt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&b.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)M.push(A),M.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(_(M,b),y(M,b),M.push(r.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const M=m[b.type];let A;if(M){const U=Jn[M];A=Ca.clone(U.uniforms)}else A=b.uniforms;return A}function E(b,M){let A;for(let U=0,I=h.length;U<I;U++){const N=h[U];if(N.cacheKey===M){A=N,++A.usedTimes;break}}return A===void 0&&(A=new qv(r,M,b,s),h.push(A)),A}function T(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:S}}function Jv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Zv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Ou(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Bu(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(f,u,d,m,x,g){let p=r[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},r[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function a(f,u,d,m,x,g){const p=o(f,u,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(f,u,d,m,x,g){const p=o(f,u,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||Zv),n.length>1&&n.sort(u||Ou),i.length>1&&i.sort(u||Ou)}function h(){for(let f=t,u=r.length;f<u;f++){const d=r[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function Qv(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Bu,r.set(n,[o])):i>=s.length?(o=new Bu,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function t_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new At};break;case"SpotLight":e={position:new P,direction:new P,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new P,halfWidth:new P,halfHeight:new P};break}return r[t.id]=e,e}}}function e_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let n_=0;function i_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function s_(r){const t=new t_,e=e_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const i=new P,s=new Ht,o=new Ht;function a(l){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,E=0,T=0,w=0;l.sort(i_);for(let b=0,M=l.length;b<M;b++){const A=l[b],U=A.color,I=A.intensity,N=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=U.r*I,f+=U.g*I,u+=U.b*I;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],I);w++}else if(A.isDirectionalLight){const k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const F=A.shadow,z=e.get(A);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=A.shadow.matrix,_++}n.directional[d]=k,d++}else if(A.isSpotLight){const k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(U).multiplyScalar(I),k.distance=N,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[x]=k;const F=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,F.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[x]=F.matrix,A.castShadow){const z=e.get(A);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=O,v++}x++}else if(A.isRectAreaLight){const k=t.get(A);k.color.copy(U).multiplyScalar(I),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=k,g++}else if(A.isPointLight){const k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){const F=A.shadow,z=e.get(A);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=A.shadow.matrix,y++}n.point[m]=k,m++}else if(A.isHemisphereLight){const k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(I),k.groundColor.copy(A.groundColor).multiplyScalar(I),n.hemi[p]=k,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const S=n.hash;(S.directionalLength!==d||S.pointLength!==m||S.spotLength!==x||S.rectAreaLength!==g||S.hemiLength!==p||S.numDirectionalShadows!==_||S.numPointShadows!==y||S.numSpotShadows!==v||S.numSpotMaps!==E||S.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,S.directionalLength=d,S.pointLength=m,S.spotLength=x,S.rectAreaLength=g,S.hemiLength=p,S.numDirectionalShadows=_,S.numPointShadows=y,S.numSpotShadows=v,S.numSpotMaps=E,S.numLightProbes=w,n.version=n_++)}function c(l,h){let f=0,u=0,d=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const y=l[p];if(y.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(y.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Hu(r){const t=new s_(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function r_(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Hu(r),t.set(i,[a])):s>=o.length?(a=new Hu(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class wd extends Xn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class o_ extends Xn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`;function l_(r,t,e){let n=new uh;const i=new nt,s=new nt,o=new ue,a=new wd({depthPacking:cd}),c=new o_,l={},h=e.maxTextureSize,f={[Ii]:sn,[sn]:Ii,[Ye]:Ye},u=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:a_,fragmentShader:c_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new xe;m.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Dt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qf;let p=this.type;this.render=function(T,w,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const b=r.getRenderTarget(),M=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),U=r.state;U.setBlending(is),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=p!==yi&&this.type===yi,N=p===yi&&this.type!==yi;for(let O=0,k=T.length;O<k;O++){const F=T[O],z=F.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const W=z.getFrameExtents();if(i.multiply(W),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/W.x),i.x=s.x*W.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/W.y),i.y=s.y*W.y,z.mapSize.y=s.y)),z.map===null||I===!0||N===!0){const ct=this.type!==yi?{minFilter:hn,magFilter:hn}:{};z.map!==null&&z.map.dispose(),z.map=new Wn(i.x,i.y,ct),z.map.texture.name=F.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();const J=z.getViewportCount();for(let ct=0;ct<J;ct++){const lt=z.getViewport(ct);o.set(s.x*lt.x,s.y*lt.y,s.x*lt.z,s.y*lt.w),U.viewport(o),z.updateMatrices(F,ct),n=z.getFrustum(),v(w,S,z.camera,F,this.type)}z.isPointLightShadow!==!0&&this.type===yi&&_(z,S),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(b,M,A)};function _(T,w){const S=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Wn(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(w,null,S,u,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(w,null,S,d,x,null)}function y(T,w,S,b){let M=null;const A=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)M=A;else if(M=S.isPointLight===!0?c:a,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const U=M.uuid,I=w.uuid;let N=l[U];N===void 0&&(N={},l[U]=N);let O=N[I];O===void 0&&(O=M.clone(),N[I]=O,w.addEventListener("dispose",E)),M=O}if(M.visible=w.visible,M.wireframe=w.wireframe,b===yi?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:f[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=r.properties.get(M);U.light=S}return M}function v(T,w,S,b,M){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===yi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const I=t.update(T),N=T.material;if(Array.isArray(N)){const O=I.groups;for(let k=0,F=O.length;k<F;k++){const z=O[k],W=N[z.materialIndex];if(W&&W.visible){const J=y(T,W,b,M);T.onBeforeShadow(r,T,w,S,I,J,z),r.renderBufferDirect(S,null,I,J,T,z),T.onAfterShadow(r,T,w,S,I,J,z)}}}else if(N.visible){const O=y(T,N,b,M);T.onBeforeShadow(r,T,w,S,I,O,null),r.renderBufferDirect(S,null,I,O,T,null),T.onAfterShadow(r,T,w,S,I,O,null)}}const U=T.children;for(let I=0,N=U.length;I<N;I++)v(U[I],w,S,b,M)}function E(T){T.target.removeEventListener("dispose",E);for(const S in l){const b=l[S],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const h_={[rl]:ol,[al]:hl,[cl]:ul,[mr]:ll,[ol]:rl,[hl]:al,[ul]:cl,[ll]:mr};function u_(r,t){function e(){let B=!1;const bt=new ue;let K=null;const at=new ue(0,0,0,0);return{setMask:function(Et){K!==Et&&!B&&(r.colorMask(Et,Et,Et,Et),K=Et)},setLocked:function(Et){B=Et},setClear:function(Et,wt,jt,Le,Ke){Ke===!0&&(Et*=Le,wt*=Le,jt*=Le),bt.set(Et,wt,jt,Le),at.equals(bt)===!1&&(r.clearColor(Et,wt,jt,Le),at.copy(bt))},reset:function(){B=!1,K=null,at.set(-1,0,0,0)}}}function n(){let B=!1,bt=!1,K=null,at=null,Et=null;return{setReversed:function(wt){if(bt!==wt){const jt=t.get("EXT_clip_control");bt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);const Le=Et;Et=null,this.setClear(Le)}bt=wt},getReversed:function(){return bt},setTest:function(wt){wt?j(r.DEPTH_TEST):ot(r.DEPTH_TEST)},setMask:function(wt){K!==wt&&!B&&(r.depthMask(wt),K=wt)},setFunc:function(wt){if(bt&&(wt=h_[wt]),at!==wt){switch(wt){case rl:r.depthFunc(r.NEVER);break;case ol:r.depthFunc(r.ALWAYS);break;case al:r.depthFunc(r.LESS);break;case mr:r.depthFunc(r.LEQUAL);break;case cl:r.depthFunc(r.EQUAL);break;case ll:r.depthFunc(r.GEQUAL);break;case hl:r.depthFunc(r.GREATER);break;case ul:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}at=wt}},setLocked:function(wt){B=wt},setClear:function(wt){Et!==wt&&(bt&&(wt=1-wt),r.clearDepth(wt),Et=wt)},reset:function(){B=!1,K=null,at=null,Et=null,bt=!1}}}function i(){let B=!1,bt=null,K=null,at=null,Et=null,wt=null,jt=null,Le=null,Ke=null;return{setTest:function(pe){B||(pe?j(r.STENCIL_TEST):ot(r.STENCIL_TEST))},setMask:function(pe){bt!==pe&&!B&&(r.stencilMask(pe),bt=pe)},setFunc:function(pe,Un,hi){(K!==pe||at!==Un||Et!==hi)&&(r.stencilFunc(pe,Un,hi),K=pe,at=Un,Et=hi)},setOp:function(pe,Un,hi){(wt!==pe||jt!==Un||Le!==hi)&&(r.stencilOp(pe,Un,hi),wt=pe,jt=Un,Le=hi)},setLocked:function(pe){B=pe},setClear:function(pe){Ke!==pe&&(r.clearStencil(pe),Ke=pe)},reset:function(){B=!1,bt=null,K=null,at=null,Et=null,wt=null,jt=null,Le=null,Ke=null}}}const s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,E=null,T=null,w=new At(0,0,0),S=0,b=!1,M=null,A=null,U=null,I=null,N=null;const O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,F=0;const z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=F>=2);let W=null,J={};const ct=r.getParameter(r.SCISSOR_BOX),lt=r.getParameter(r.VIEWPORT),Nt=new ue().fromArray(ct),q=new ue().fromArray(lt);function Z(B,bt,K,at){const Et=new Uint8Array(4),wt=r.createTexture();r.bindTexture(B,wt),r.texParameteri(B,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(B,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let jt=0;jt<K;jt++)B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?r.texImage3D(bt,0,r.RGBA,1,1,at,0,r.RGBA,r.UNSIGNED_BYTE,Et):r.texImage2D(bt+jt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Et);return wt}const G={};G[r.TEXTURE_2D]=Z(r.TEXTURE_2D,r.TEXTURE_2D,1),G[r.TEXTURE_CUBE_MAP]=Z(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[r.TEXTURE_2D_ARRAY]=Z(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),G[r.TEXTURE_3D]=Z(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(r.DEPTH_TEST),o.setFunc(mr),rt(!1),gt(Vh),j(r.CULL_FACE),D(is);function j(B){h[B]!==!0&&(r.enable(B),h[B]=!0)}function ot(B){h[B]!==!1&&(r.disable(B),h[B]=!1)}function pt(B,bt){return f[B]!==bt?(r.bindFramebuffer(B,bt),f[B]=bt,B===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=bt),B===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=bt),!0):!1}function ut(B,bt){let K=d,at=!1;if(B){K=u.get(bt),K===void 0&&(K=[],u.set(bt,K));const Et=B.textures;if(K.length!==Et.length||K[0]!==r.COLOR_ATTACHMENT0){for(let wt=0,jt=Et.length;wt<jt;wt++)K[wt]=r.COLOR_ATTACHMENT0+wt;K.length=Et.length,at=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,at=!0);at&&r.drawBuffers(K)}function vt(B){return m!==B?(r.useProgram(B),m=B,!0):!1}const Q={[ys]:r.FUNC_ADD,[m0]:r.FUNC_SUBTRACT,[g0]:r.FUNC_REVERSE_SUBTRACT};Q[x0]=r.MIN,Q[v0]=r.MAX;const it={[_0]:r.ZERO,[M0]:r.ONE,[y0]:r.SRC_COLOR,[il]:r.SRC_ALPHA,[A0]:r.SRC_ALPHA_SATURATE,[T0]:r.DST_COLOR,[S0]:r.DST_ALPHA,[b0]:r.ONE_MINUS_SRC_COLOR,[sl]:r.ONE_MINUS_SRC_ALPHA,[E0]:r.ONE_MINUS_DST_COLOR,[w0]:r.ONE_MINUS_DST_ALPHA,[R0]:r.CONSTANT_COLOR,[C0]:r.ONE_MINUS_CONSTANT_COLOR,[P0]:r.CONSTANT_ALPHA,[L0]:r.ONE_MINUS_CONSTANT_ALPHA};function D(B,bt,K,at,Et,wt,jt,Le,Ke,pe){if(B===is){x===!0&&(ot(r.BLEND),x=!1);return}if(x===!1&&(j(r.BLEND),x=!0),B!==p0){if(B!==g||pe!==b){if((p!==ys||v!==ys)&&(r.blendEquation(r.FUNC_ADD),p=ys,v=ys),pe)switch(B){case or:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case pr:r.blendFunc(r.ONE,r.ONE);break;case Wh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Xh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case or:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case pr:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Wh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Xh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,y=null,E=null,T=null,w.set(0,0,0),S=0,g=B,b=pe}return}Et=Et||bt,wt=wt||K,jt=jt||at,(bt!==p||Et!==v)&&(r.blendEquationSeparate(Q[bt],Q[Et]),p=bt,v=Et),(K!==_||at!==y||wt!==E||jt!==T)&&(r.blendFuncSeparate(it[K],it[at],it[wt],it[jt]),_=K,y=at,E=wt,T=jt),(Le.equals(w)===!1||Ke!==S)&&(r.blendColor(Le.r,Le.g,Le.b,Ke),w.copy(Le),S=Ke),g=B,b=!1}function Mt(B,bt){B.side===Ye?ot(r.CULL_FACE):j(r.CULL_FACE);let K=B.side===sn;bt&&(K=!K),rt(K),B.blending===or&&B.transparent===!1?D(is):D(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);const at=B.stencilWrite;a.setTest(at),at&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ot(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?j(r.SAMPLE_ALPHA_TO_COVERAGE):ot(r.SAMPLE_ALPHA_TO_COVERAGE)}function rt(B){M!==B&&(B?r.frontFace(r.CW):r.frontFace(r.CCW),M=B)}function gt(B){B!==f0?(j(r.CULL_FACE),B!==A&&(B===Vh?r.cullFace(r.BACK):B===d0?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ot(r.CULL_FACE),A=B}function dt(B){B!==U&&(k&&r.lineWidth(B),U=B)}function Ot(B,bt,K){B?(j(r.POLYGON_OFFSET_FILL),(I!==bt||N!==K)&&(r.polygonOffset(bt,K),I=bt,N=K)):ot(r.POLYGON_OFFSET_FILL)}function yt(B){B?j(r.SCISSOR_TEST):ot(r.SCISSOR_TEST)}function L(B){B===void 0&&(B=r.TEXTURE0+O-1),W!==B&&(r.activeTexture(B),W=B)}function R(B,bt,K){K===void 0&&(W===null?K=r.TEXTURE0+O-1:K=W);let at=J[K];at===void 0&&(at={type:void 0,texture:void 0},J[K]=at),(at.type!==B||at.texture!==bt)&&(W!==K&&(r.activeTexture(K),W=K),r.bindTexture(B,bt||G[B]),at.type=B,at.texture=bt)}function X(){const B=J[W];B!==void 0&&B.type!==void 0&&(r.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function tt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{r.compressedTexImage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{r.texSubImage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function kt(){try{r.texSubImage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{r.texStorage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{r.texStorage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Lt(){try{r.texImage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Wt(){try{r.texImage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Vt(B){Nt.equals(B)===!1&&(r.scissor(B.x,B.y,B.z,B.w),Nt.copy(B))}function Ct(B){q.equals(B)===!1&&(r.viewport(B.x,B.y,B.z,B.w),q.copy(B))}function oe(B,bt){let K=l.get(bt);K===void 0&&(K=new WeakMap,l.set(bt,K));let at=K.get(B);at===void 0&&(at=r.getUniformBlockIndex(bt,B.name),K.set(B,at))}function ee(B,bt){const at=l.get(bt).get(B);c.get(bt)!==at&&(r.uniformBlockBinding(bt,at,B.__bindingPointIndex),c.set(bt,at))}function Se(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},W=null,J={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,E=null,T=null,w=new At(0,0,0),S=0,b=!1,M=null,A=null,U=null,I=null,N=null,Nt.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:ot,bindFramebuffer:pt,drawBuffers:ut,useProgram:vt,setBlending:D,setMaterial:Mt,setFlipSided:rt,setCullFace:gt,setLineWidth:dt,setPolygonOffset:Ot,setScissorTest:yt,activeTexture:L,bindTexture:R,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:st,texImage2D:Lt,texImage3D:Wt,updateUBOMapping:oe,uniformBlockBinding:ee,texStorage2D:ne,texStorage3D:ft,texSubImage2D:et,texSubImage3D:kt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Rt,scissor:Vt,viewport:Ct,reset:Se}}function Gu(r,t,e,n){const i=f_(n);switch(e){case ed:return r*t;case id:return r*t;case sd:return r*t*2;case sh:return r*t/i.components*i.byteLength;case rh:return r*t/i.components*i.byteLength;case rd:return r*t*2/i.components*i.byteLength;case oh:return r*t*2/i.components*i.byteLength;case nd:return r*t*3/i.components*i.byteLength;case Ln:return r*t*4/i.components*i.byteLength;case ah:return r*t*4/i.components*i.byteLength;case xa:case va:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case _a:case Ma:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ml:case xl:return Math.max(r,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(r,8)*Math.max(t,8)/2;case vl:case _l:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ml:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Il:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ya:case Nl:case Ul:return Math.ceil(r/4)*Math.ceil(t/4)*16;case od:case Fl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case zl:case Ol:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function f_(r){switch(r){case ki:case Zf:return{byteLength:1,components:1};case lo:case Qf:case Ci:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case os:case eh:case Gn:return{byteLength:4,components:1};case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function d_(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,R){return d?new OffscreenCanvas(L,R):fo("canvas")}function x(L,R,X){let tt=1;const st=yt(L);if((st.width>X||st.height>X)&&(tt=X/Math.max(st.width,st.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const et=Math.floor(tt*st.width),kt=Math.floor(tt*st.height);f===void 0&&(f=m(et,kt));const xt=R?m(et,kt):f;return xt.width=et,xt.height=kt,xt.getContext("2d").drawImage(L,0,0,et,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+et+"x"+kt+")."),xt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){r.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(L,R,X,tt,st=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let et=R;if(R===r.RED&&(X===r.FLOAT&&(et=r.R32F),X===r.HALF_FLOAT&&(et=r.R16F),X===r.UNSIGNED_BYTE&&(et=r.R8)),R===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(et=r.R8UI),X===r.UNSIGNED_SHORT&&(et=r.R16UI),X===r.UNSIGNED_INT&&(et=r.R32UI),X===r.BYTE&&(et=r.R8I),X===r.SHORT&&(et=r.R16I),X===r.INT&&(et=r.R32I)),R===r.RG&&(X===r.FLOAT&&(et=r.RG32F),X===r.HALF_FLOAT&&(et=r.RG16F),X===r.UNSIGNED_BYTE&&(et=r.RG8)),R===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(et=r.RG8UI),X===r.UNSIGNED_SHORT&&(et=r.RG16UI),X===r.UNSIGNED_INT&&(et=r.RG32UI),X===r.BYTE&&(et=r.RG8I),X===r.SHORT&&(et=r.RG16I),X===r.INT&&(et=r.RG32I)),R===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(et=r.RGB8UI),X===r.UNSIGNED_SHORT&&(et=r.RGB16UI),X===r.UNSIGNED_INT&&(et=r.RGB32UI),X===r.BYTE&&(et=r.RGB8I),X===r.SHORT&&(et=r.RGB16I),X===r.INT&&(et=r.RGB32I)),R===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(et=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(et=r.RGBA16UI),X===r.UNSIGNED_INT&&(et=r.RGBA32UI),X===r.BYTE&&(et=r.RGBA8I),X===r.SHORT&&(et=r.RGBA16I),X===r.INT&&(et=r.RGBA32I)),R===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(et=r.RGB9_E5),R===r.RGBA){const kt=st?Ha:ce.getTransfer(tt);X===r.FLOAT&&(et=r.RGBA32F),X===r.HALF_FLOAT&&(et=r.RGBA16F),X===r.UNSIGNED_BYTE&&(et=kt===_e?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(et=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(et=r.RGB5_A1)}return(et===r.R16F||et===r.R32F||et===r.RG16F||et===r.RG32F||et===r.RGBA16F||et===r.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(L,R){let X;return L?R===null||R===os||R===vr?X=r.DEPTH24_STENCIL8:R===Gn?X=r.DEPTH32F_STENCIL8:R===lo&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===os||R===vr?X=r.DEPTH_COMPONENT24:R===Gn?X=r.DEPTH_COMPONENT32F:R===lo&&(X=r.DEPTH_COMPONENT16),X}function E(L,R){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==hn&&L.minFilter!==gn?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function T(L){const R=L.target;R.removeEventListener("dispose",T),S(R),R.isVideoTexture&&h.delete(R)}function w(L){const R=L.target;R.removeEventListener("dispose",w),M(R)}function S(L){const R=n.get(L);if(R.__webglInit===void 0)return;const X=L.source,tt=u.get(X);if(tt){const st=tt[R.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(L),Object.keys(tt).length===0&&u.delete(X)}n.remove(L)}function b(L){const R=n.get(L);r.deleteTexture(R.__webglTexture);const X=L.source,tt=u.get(X);delete tt[R.__cacheKey],o.memory.textures--}function M(L){const R=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let st=0;st<R.__webglFramebuffer[tt].length;st++)r.deleteFramebuffer(R.__webglFramebuffer[tt][st]);else r.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)r.deleteFramebuffer(R.__webglFramebuffer[tt]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const X=L.textures;for(let tt=0,st=X.length;tt<st;tt++){const et=n.get(X[tt]);et.__webglTexture&&(r.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(X[tt])}n.remove(L)}let A=0;function U(){A=0}function I(){const L=A;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),A+=1,L}function N(L){const R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function O(L,R){const X=n.get(L);if(L.isVideoTexture&&dt(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const tt=L.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(X,L,R);return}}e.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+R)}function k(L,R){const X=n.get(L);if(L.version>0&&X.__version!==L.version){q(X,L,R);return}e.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+R)}function F(L,R){const X=n.get(L);if(L.version>0&&X.__version!==L.version){q(X,L,R);return}e.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+R)}function z(L,R){const X=n.get(L);if(L.version>0&&X.__version!==L.version){Z(X,L,R);return}e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+R)}const W={[Di]:r.REPEAT,[ts]:r.CLAMP_TO_EDGE,[Aa]:r.MIRRORED_REPEAT},J={[hn]:r.NEAREST,[Jf]:r.NEAREST_MIPMAP_NEAREST,[to]:r.NEAREST_MIPMAP_LINEAR,[gn]:r.LINEAR,[ga]:r.LINEAR_MIPMAP_NEAREST,[Qn]:r.LINEAR_MIPMAP_LINEAR},ct={[X0]:r.NEVER,[J0]:r.ALWAYS,[q0]:r.LESS,[hd]:r.LEQUAL,[$0]:r.EQUAL,[K0]:r.GEQUAL,[Y0]:r.GREATER,[j0]:r.NOTEQUAL};function lt(L,R){if(R.type===Gn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===gn||R.magFilter===ga||R.magFilter===to||R.magFilter===Qn||R.minFilter===gn||R.minFilter===ga||R.minFilter===to||R.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,W[R.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,W[R.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,W[R.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,J[R.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,J[R.minFilter]),R.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,ct[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===hn||R.minFilter!==to&&R.minFilter!==Qn||R.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Nt(L,R){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",T));const tt=R.source;let st=u.get(tt);st===void 0&&(st={},u.set(tt,st));const et=N(R);if(et!==L.__cacheKey){st[et]===void 0&&(st[et]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),st[et].usedTimes++;const kt=st[L.__cacheKey];kt!==void 0&&(st[L.__cacheKey].usedTimes--,kt.usedTimes===0&&b(R)),L.__cacheKey=et,L.__webglTexture=st[et].texture}return X}function q(L,R,X){let tt=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(tt=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(tt=r.TEXTURE_3D);const st=Nt(L,R),et=R.source;e.bindTexture(tt,L.__webglTexture,r.TEXTURE0+X);const kt=n.get(et);if(et.version!==kt.__version||st===!0){e.activeTexture(r.TEXTURE0+X);const xt=ce.getPrimaries(ce.workingColorSpace),Rt=R.colorSpace===Zn?null:ce.getPrimaries(R.colorSpace),ne=R.colorSpace===Zn||xt===Rt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ft=x(R.image,!1,i.maxTextureSize);ft=Ot(R,ft);const Lt=s.convert(R.format,R.colorSpace),Wt=s.convert(R.type);let Vt=y(R.internalFormat,Lt,Wt,R.colorSpace,R.isVideoTexture);lt(tt,R);let Ct;const oe=R.mipmaps,ee=R.isVideoTexture!==!0,Se=kt.__version===void 0||st===!0,B=et.dataReady,bt=E(R,ft);if(R.isDepthTexture)Vt=v(R.format===_r,R.type),Se&&(ee?e.texStorage2D(r.TEXTURE_2D,1,Vt,ft.width,ft.height):e.texImage2D(r.TEXTURE_2D,0,Vt,ft.width,ft.height,0,Lt,Wt,null));else if(R.isDataTexture)if(oe.length>0){ee&&Se&&e.texStorage2D(r.TEXTURE_2D,bt,Vt,oe[0].width,oe[0].height);for(let K=0,at=oe.length;K<at;K++)Ct=oe[K],ee?B&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Ct.width,Ct.height,Lt,Wt,Ct.data):e.texImage2D(r.TEXTURE_2D,K,Vt,Ct.width,Ct.height,0,Lt,Wt,Ct.data);R.generateMipmaps=!1}else ee?(Se&&e.texStorage2D(r.TEXTURE_2D,bt,Vt,ft.width,ft.height),B&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ft.width,ft.height,Lt,Wt,ft.data)):e.texImage2D(r.TEXTURE_2D,0,Vt,ft.width,ft.height,0,Lt,Wt,ft.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ee&&Se&&e.texStorage3D(r.TEXTURE_2D_ARRAY,bt,Vt,oe[0].width,oe[0].height,ft.depth);for(let K=0,at=oe.length;K<at;K++)if(Ct=oe[K],R.format!==Ln)if(Lt!==null)if(ee){if(B)if(R.layerUpdates.size>0){const Et=Gu(Ct.width,Ct.height,R.format,R.type);for(const wt of R.layerUpdates){const jt=Ct.data.subarray(wt*Et/Ct.data.BYTES_PER_ELEMENT,(wt+1)*Et/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,wt,Ct.width,Ct.height,1,Lt,jt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Ct.width,Ct.height,ft.depth,Lt,Ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,K,Vt,Ct.width,Ct.height,ft.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?B&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Ct.width,Ct.height,ft.depth,Lt,Wt,Ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,K,Vt,Ct.width,Ct.height,ft.depth,0,Lt,Wt,Ct.data)}else{ee&&Se&&e.texStorage2D(r.TEXTURE_2D,bt,Vt,oe[0].width,oe[0].height);for(let K=0,at=oe.length;K<at;K++)Ct=oe[K],R.format!==Ln?Lt!==null?ee?B&&e.compressedTexSubImage2D(r.TEXTURE_2D,K,0,0,Ct.width,Ct.height,Lt,Ct.data):e.compressedTexImage2D(r.TEXTURE_2D,K,Vt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?B&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Ct.width,Ct.height,Lt,Wt,Ct.data):e.texImage2D(r.TEXTURE_2D,K,Vt,Ct.width,Ct.height,0,Lt,Wt,Ct.data)}else if(R.isDataArrayTexture)if(ee){if(Se&&e.texStorage3D(r.TEXTURE_2D_ARRAY,bt,Vt,ft.width,ft.height,ft.depth),B)if(R.layerUpdates.size>0){const K=Gu(ft.width,ft.height,R.format,R.type);for(const at of R.layerUpdates){const Et=ft.data.subarray(at*K/ft.data.BYTES_PER_ELEMENT,(at+1)*K/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,at,ft.width,ft.height,1,Lt,Wt,Et)}R.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Lt,Wt,ft.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Vt,ft.width,ft.height,ft.depth,0,Lt,Wt,ft.data);else if(R.isData3DTexture)ee?(Se&&e.texStorage3D(r.TEXTURE_3D,bt,Vt,ft.width,ft.height,ft.depth),B&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Lt,Wt,ft.data)):e.texImage3D(r.TEXTURE_3D,0,Vt,ft.width,ft.height,ft.depth,0,Lt,Wt,ft.data);else if(R.isFramebufferTexture){if(Se)if(ee)e.texStorage2D(r.TEXTURE_2D,bt,Vt,ft.width,ft.height);else{let K=ft.width,at=ft.height;for(let Et=0;Et<bt;Et++)e.texImage2D(r.TEXTURE_2D,Et,Vt,K,at,0,Lt,Wt,null),K>>=1,at>>=1}}else if(oe.length>0){if(ee&&Se){const K=yt(oe[0]);e.texStorage2D(r.TEXTURE_2D,bt,Vt,K.width,K.height)}for(let K=0,at=oe.length;K<at;K++)Ct=oe[K],ee?B&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Lt,Wt,Ct):e.texImage2D(r.TEXTURE_2D,K,Vt,Lt,Wt,Ct);R.generateMipmaps=!1}else if(ee){if(Se){const K=yt(ft);e.texStorage2D(r.TEXTURE_2D,bt,Vt,K.width,K.height)}B&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Lt,Wt,ft)}else e.texImage2D(r.TEXTURE_2D,0,Vt,Lt,Wt,ft);g(R)&&p(tt),kt.__version=et.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Z(L,R,X){if(R.image.length!==6)return;const tt=Nt(L,R),st=R.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+X);const et=n.get(st);if(st.version!==et.__version||tt===!0){e.activeTexture(r.TEXTURE0+X);const kt=ce.getPrimaries(ce.workingColorSpace),xt=R.colorSpace===Zn?null:ce.getPrimaries(R.colorSpace),Rt=R.colorSpace===Zn||kt===xt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const ne=R.isCompressedTexture||R.image[0].isCompressedTexture,ft=R.image[0]&&R.image[0].isDataTexture,Lt=[];for(let at=0;at<6;at++)!ne&&!ft?Lt[at]=x(R.image[at],!0,i.maxCubemapSize):Lt[at]=ft?R.image[at].image:R.image[at],Lt[at]=Ot(R,Lt[at]);const Wt=Lt[0],Vt=s.convert(R.format,R.colorSpace),Ct=s.convert(R.type),oe=y(R.internalFormat,Vt,Ct,R.colorSpace),ee=R.isVideoTexture!==!0,Se=et.__version===void 0||tt===!0,B=st.dataReady;let bt=E(R,Wt);lt(r.TEXTURE_CUBE_MAP,R);let K;if(ne){ee&&Se&&e.texStorage2D(r.TEXTURE_CUBE_MAP,bt,oe,Wt.width,Wt.height);for(let at=0;at<6;at++){K=Lt[at].mipmaps;for(let Et=0;Et<K.length;Et++){const wt=K[Et];R.format!==Ln?Vt!==null?ee?B&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,0,0,wt.width,wt.height,Vt,wt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,oe,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?B&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,0,0,wt.width,wt.height,Vt,Ct,wt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,oe,wt.width,wt.height,0,Vt,Ct,wt.data)}}}else{if(K=R.mipmaps,ee&&Se){K.length>0&&bt++;const at=yt(Lt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,bt,oe,at.width,at.height)}for(let at=0;at<6;at++)if(ft){ee?B&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Lt[at].width,Lt[at].height,Vt,Ct,Lt[at].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,oe,Lt[at].width,Lt[at].height,0,Vt,Ct,Lt[at].data);for(let Et=0;Et<K.length;Et++){const jt=K[Et].image[at].image;ee?B&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,0,0,jt.width,jt.height,Vt,Ct,jt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,oe,jt.width,jt.height,0,Vt,Ct,jt.data)}}else{ee?B&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Vt,Ct,Lt[at]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,oe,Vt,Ct,Lt[at]);for(let Et=0;Et<K.length;Et++){const wt=K[Et];ee?B&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,0,0,Vt,Ct,wt.image[at]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,oe,Vt,Ct,wt.image[at])}}}g(R)&&p(r.TEXTURE_CUBE_MAP),et.__version=st.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function G(L,R,X,tt,st,et){const kt=s.convert(X.format,X.colorSpace),xt=s.convert(X.type),Rt=y(X.internalFormat,kt,xt,X.colorSpace),ne=n.get(R),ft=n.get(X);if(ft.__renderTarget=R,!ne.__hasExternalTextures){const Lt=Math.max(1,R.width>>et),Wt=Math.max(1,R.height>>et);st===r.TEXTURE_3D||st===r.TEXTURE_2D_ARRAY?e.texImage3D(st,et,Rt,Lt,Wt,R.depth,0,kt,xt,null):e.texImage2D(st,et,Rt,Lt,Wt,0,kt,xt,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),gt(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,tt,st,ft.__webglTexture,0,rt(R)):(st===r.TEXTURE_2D||st>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,tt,st,ft.__webglTexture,et),e.bindFramebuffer(r.FRAMEBUFFER,null)}function j(L,R,X){if(r.bindRenderbuffer(r.RENDERBUFFER,L),R.depthBuffer){const tt=R.depthTexture,st=tt&&tt.isDepthTexture?tt.type:null,et=v(R.stencilBuffer,st),kt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xt=rt(R);gt(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,xt,et,R.width,R.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,xt,et,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,et,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,kt,r.RENDERBUFFER,L)}else{const tt=R.textures;for(let st=0;st<tt.length;st++){const et=tt[st],kt=s.convert(et.format,et.colorSpace),xt=s.convert(et.type),Rt=y(et.internalFormat,kt,xt,et.colorSpace),ne=rt(R);X&&gt(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,Rt,R.width,R.height):gt(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ne,Rt,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,Rt,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ot(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(R.depthTexture);tt.__renderTarget=R,(!tt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),O(R.depthTexture,0);const st=tt.__webglTexture,et=rt(R);if(R.depthTexture.format===ar)gt(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0);else if(R.depthTexture.format===_r)gt(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function pt(L){const R=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){const tt=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),tt){const st=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,tt.removeEventListener("dispose",st)};tt.addEventListener("dispose",st),R.__depthDisposeCallback=st}R.__boundDepthTexture=tt}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ot(R.__webglFramebuffer,L)}else if(X){R.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[tt]),R.__webglDepthbuffer[tt]===void 0)R.__webglDepthbuffer[tt]=r.createRenderbuffer(),j(R.__webglDepthbuffer[tt],L,!1);else{const st=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=R.__webglDepthbuffer[tt];r.bindRenderbuffer(r.RENDERBUFFER,et),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,et)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),j(R.__webglDepthbuffer,L,!1);else{const tt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,st=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,st),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,st)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ut(L,R,X){const tt=n.get(L);R!==void 0&&G(tt.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&pt(L)}function vt(L){const R=L.texture,X=n.get(L),tt=n.get(R);L.addEventListener("dispose",w);const st=L.textures,et=L.isWebGLCubeRenderTarget===!0,kt=st.length>1;if(kt||(tt.__webglTexture===void 0&&(tt.__webglTexture=r.createTexture()),tt.__version=R.version,o.memory.textures++),et){X.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[xt]=[];for(let Rt=0;Rt<R.mipmaps.length;Rt++)X.__webglFramebuffer[xt][Rt]=r.createFramebuffer()}else X.__webglFramebuffer[xt]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let xt=0;xt<R.mipmaps.length;xt++)X.__webglFramebuffer[xt]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(kt)for(let xt=0,Rt=st.length;xt<Rt;xt++){const ne=n.get(st[xt]);ne.__webglTexture===void 0&&(ne.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&gt(L)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let xt=0;xt<st.length;xt++){const Rt=st[xt];X.__webglColorRenderbuffer[xt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[xt]);const ne=s.convert(Rt.format,Rt.colorSpace),ft=s.convert(Rt.type),Lt=y(Rt.internalFormat,ne,ft,Rt.colorSpace,L.isXRRenderTarget===!0),Wt=rt(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Wt,Lt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,X.__webglColorRenderbuffer[xt])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),j(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(et){e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture),lt(r.TEXTURE_CUBE_MAP,R);for(let xt=0;xt<6;xt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Rt=0;Rt<R.mipmaps.length;Rt++)G(X.__webglFramebuffer[xt][Rt],L,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Rt);else G(X.__webglFramebuffer[xt],L,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);g(R)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let xt=0,Rt=st.length;xt<Rt;xt++){const ne=st[xt],ft=n.get(ne);e.bindTexture(r.TEXTURE_2D,ft.__webglTexture),lt(r.TEXTURE_2D,ne),G(X.__webglFramebuffer,L,ne,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,0),g(ne)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let xt=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(xt,tt.__webglTexture),lt(xt,R),R.mipmaps&&R.mipmaps.length>0)for(let Rt=0;Rt<R.mipmaps.length;Rt++)G(X.__webglFramebuffer[Rt],L,R,r.COLOR_ATTACHMENT0,xt,Rt);else G(X.__webglFramebuffer,L,R,r.COLOR_ATTACHMENT0,xt,0);g(R)&&p(xt),e.unbindTexture()}L.depthBuffer&&pt(L)}function Q(L){const R=L.textures;for(let X=0,tt=R.length;X<tt;X++){const st=R[X];if(g(st)){const et=_(L),kt=n.get(st).__webglTexture;e.bindTexture(et,kt),p(et),e.unbindTexture()}}}const it=[],D=[];function Mt(L){if(L.samples>0){if(gt(L)===!1){const R=L.textures,X=L.width,tt=L.height;let st=r.COLOR_BUFFER_BIT;const et=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,kt=n.get(L),xt=R.length>1;if(xt)for(let Rt=0;Rt<R.length;Rt++)e.bindFramebuffer(r.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Rt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,kt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Rt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Rt=0;Rt<R.length;Rt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(st|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(st|=r.STENCIL_BUFFER_BIT)),xt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,kt.__webglColorRenderbuffer[Rt]);const ne=n.get(R[Rt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ne,0)}r.blitFramebuffer(0,0,X,tt,0,0,X,tt,st,r.NEAREST),c===!0&&(it.length=0,D.length=0,it.push(r.COLOR_ATTACHMENT0+Rt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(it.push(et),D.push(et),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),xt)for(let Rt=0;Rt<R.length;Rt++){e.bindFramebuffer(r.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Rt,r.RENDERBUFFER,kt.__webglColorRenderbuffer[Rt]);const ne=n.get(R[Rt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,kt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Rt,r.TEXTURE_2D,ne,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const R=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function rt(L){return Math.min(i.maxSamples,L.samples)}function gt(L){const R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function dt(L){const R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function Ot(L,R){const X=L.colorSpace,tt=L.format,st=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==fn&&X!==Zn&&(ce.getTransfer(X)===_e?(tt!==Ln||st!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=F,this.setTextureCube=z,this.rebindTextures=ut,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=G,this.useMultisampledRTT=gt}function p_(r,t){function e(n,i=Zn){let s;const o=ce.getTransfer(i);if(n===ki)return r.UNSIGNED_BYTE;if(n===nh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ih)return r.UNSIGNED_SHORT_5_5_5_1;if(n===td)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Zf)return r.BYTE;if(n===Qf)return r.SHORT;if(n===lo)return r.UNSIGNED_SHORT;if(n===eh)return r.INT;if(n===os)return r.UNSIGNED_INT;if(n===Gn)return r.FLOAT;if(n===Ci)return r.HALF_FLOAT;if(n===ed)return r.ALPHA;if(n===nd)return r.RGB;if(n===Ln)return r.RGBA;if(n===id)return r.LUMINANCE;if(n===sd)return r.LUMINANCE_ALPHA;if(n===ar)return r.DEPTH_COMPONENT;if(n===_r)return r.DEPTH_STENCIL;if(n===sh)return r.RED;if(n===rh)return r.RED_INTEGER;if(n===rd)return r.RG;if(n===oh)return r.RG_INTEGER;if(n===ah)return r.RGBA_INTEGER;if(n===xa||n===va||n===_a||n===Ma)if(o===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===xa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===xa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===_l||n===Ml)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===vl||n===_l)return o===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ml)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yl||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Ll||n===Il||n===Dl||n===kl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===yl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ya||n===Nl||n===Ul)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ya)return o===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===od||n===Fl||n===zl||n===Ol)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ya)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class m_ extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class te extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const g_={type:"move"};class Rc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(g_)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v_=`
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

}`;class __{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Oe,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xe({vertexShader:x_,fragmentShader:v_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M_ extends Rr{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null;const x=new __,g=e.getContextAttributes();let p=null,_=null;const y=[],v=[],E=new nt;let T=null;const w=new an;w.viewport=new ue;const S=new an;S.viewport=new ue;const b=[w,S],M=new m_;let A=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=y[q];return Z===void 0&&(Z=new Rc,y[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=y[q];return Z===void 0&&(Z=new Rc,y[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=y[q];return Z===void 0&&(Z=new Rc,y[q]=Z),Z.getHandSpace()};function I(q){const Z=v.indexOf(q.inputSource);if(Z===-1)return;const G=y[Z];G!==void 0&&(G.update(q.inputSource,q.frame,l||o),G.dispatchEvent({type:q.type,data:q.inputSource}))}function N(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",O);for(let q=0;q<y.length;q++){const Z=v[q];Z!==null&&(v[q]=null,y[q].disconnect(Z))}A=null,U=null,x.reset(),t.setRenderTarget(p),d=null,u=null,f=null,i=null,_=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",N),i.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){const Z={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,Z),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Wn(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Z=null,G=null,j=null;g.depth&&(j=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=g.stencil?_r:ar,G=g.stencil?vr:os);const ot={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:s};f=new XRWebGLBinding(i,e),u=f.createProjectionLayer(ot),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Wn(u.textureWidth,u.textureHeight,{format:Ln,type:ki,depthTexture:new dh(u.textureWidth,u.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Nt.setContext(i),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(q){for(let Z=0;Z<q.removed.length;Z++){const G=q.removed[Z],j=v.indexOf(G);j>=0&&(v[j]=null,y[j].disconnect(G))}for(let Z=0;Z<q.added.length;Z++){const G=q.added[Z];let j=v.indexOf(G);if(j===-1){for(let pt=0;pt<y.length;pt++)if(pt>=v.length){v.push(G),j=pt;break}else if(v[pt]===null){v[pt]=G,j=pt;break}if(j===-1)break}const ot=y[j];ot&&ot.connect(G)}}const k=new P,F=new P;function z(q,Z,G){k.setFromMatrixPosition(Z.matrixWorld),F.setFromMatrixPosition(G.matrixWorld);const j=k.distanceTo(F),ot=Z.projectionMatrix.elements,pt=G.projectionMatrix.elements,ut=ot[14]/(ot[10]-1),vt=ot[14]/(ot[10]+1),Q=(ot[9]+1)/ot[5],it=(ot[9]-1)/ot[5],D=(ot[8]-1)/ot[0],Mt=(pt[8]+1)/pt[0],rt=ut*D,gt=ut*Mt,dt=j/(-D+Mt),Ot=dt*-D;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ot),q.translateZ(dt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ot[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const yt=ut+dt,L=vt+dt,R=rt-Ot,X=gt+(j-Ot),tt=Q*vt/L*yt,st=it*vt/L*yt;q.projectionMatrix.makePerspective(R,X,tt,st,yt,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function W(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let Z=q.near,G=q.far;x.texture!==null&&(x.depthNear>0&&(Z=x.depthNear),x.depthFar>0&&(G=x.depthFar)),M.near=S.near=w.near=Z,M.far=S.far=w.far=G,(A!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,U=M.far),w.layers.mask=q.layers.mask|2,S.layers.mask=q.layers.mask|4,M.layers.mask=w.layers.mask|S.layers.mask;const j=q.parent,ot=M.cameras;W(M,j);for(let pt=0;pt<ot.length;pt++)W(ot[pt],j);ot.length===2?z(M,w,S):M.projectionMatrix.copy(w.projectionMatrix),J(q,M,j)};function J(q,Z,G){G===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(G.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Mr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ct=null;function lt(q,Z){if(h=Z.getViewerPose(l||o),m=Z,h!==null){const G=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let j=!1;G.length!==M.cameras.length&&(M.cameras.length=0,j=!0);for(let pt=0;pt<G.length;pt++){const ut=G[pt];let vt=null;if(d!==null)vt=d.getViewport(ut);else{const it=f.getViewSubImage(u,ut);vt=it.viewport,pt===0&&(t.setRenderTargetTextures(_,it.colorTexture,u.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(_))}let Q=b[pt];Q===void 0&&(Q=new an,Q.layers.enable(pt),Q.viewport=new ue,b[pt]=Q),Q.matrix.fromArray(ut.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ut.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(vt.x,vt.y,vt.width,vt.height),pt===0&&(M.matrix.copy(Q.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),j===!0&&M.cameras.push(Q)}const ot=i.enabledFeatures;if(ot&&ot.includes("depth-sensing")){const pt=f.getDepthInformation(G[0]);pt&&pt.isValid&&pt.texture&&x.init(t,pt,i.renderState)}}for(let G=0;G<y.length;G++){const j=v[G],ot=y[G];j!==null&&ot!==void 0&&ot.update(j,Z,l||o)}ct&&ct(q,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}const Nt=new _d;Nt.setAnimationLoop(lt),this.setAnimationLoop=function(q){ct=q},this.dispose=function(){}}}const gs=new wn,y_=new Ht;function b_(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,gd(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),f(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===sn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===sn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,gs.copy(v),gs.x*=-1,gs.y*=-1,gs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),g.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(gs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function S_(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=i[_.id];v===void 0&&(m(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));const E=y.program;n.updateUBOMapping(_,E);const T=t.render.frame;s[_.id]!==T&&(u(_),s[_.id]=T)}function h(_){const y=f();_.__bindingPointIndex=y;const v=r.createBuffer(),E=_.__size,T=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,E,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const y=i[_.id],v=_.uniforms,E=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,w=v.length;T<w;T++){const S=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,M=S.length;b<M;b++){const A=S[b];if(d(A,T,b,E)===!0){const U=A.__offset,I=Array.isArray(A.value)?A.value:[A.value];let N=0;for(let O=0;O<I.length;O++){const k=I[O],F=x(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,U+N,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,N),N+=F.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,y,v,E){const T=_.value,w=y+"_"+v;if(E[w]===void 0)return typeof T=="number"||typeof T=="boolean"?E[w]=T:E[w]=T.clone(),!0;{const S=E[w];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return E[w]=T,!0}else if(S.equals(T)===!1)return S.copy(T),!0}return!1}function m(_){const y=_.uniforms;let v=0;const E=16;for(let w=0,S=y.length;w<S;w++){const b=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,A=b.length;M<A;M++){const U=b[M],I=Array.isArray(U.value)?U.value:[U.value];for(let N=0,O=I.length;N<O;N++){const k=I[N],F=x(k),z=v%E,W=z%F.boundary,J=z+W;v+=W,J!==0&&E-J<F.storage&&(v+=E-J),U.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=F.storage}}}const T=v%E;return T>0&&(v+=E-T),_.__size=v,_.__cache={},this}function x(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){const y=_.target;y.removeEventListener("dispose",g);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}class w_{constructor(t={}){const{canvas:e=pp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=se,this.toneMapping=ss,this.toneMappingExposure=1;const v=this;let E=!1,T=0,w=0,S=null,b=-1,M=null;const A=new ue,U=new ue;let I=null;const N=new At(0);let O=0,k=e.width,F=e.height,z=1,W=null,J=null;const ct=new ue(0,0,k,F),lt=new ue(0,0,k,F);let Nt=!1;const q=new uh;let Z=!1,G=!1;const j=new Ht,ot=new Ht,pt=new P,ut=new ue,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function it(){return S===null?z:1}let D=n;function Mt(C,H){return e.getContext(C,H)}try{const C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${th}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",wt,!1),D===null){const H="webgl2";if(D=Mt(H,C),D===null)throw Mt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let rt,gt,dt,Ot,yt,L,R,X,tt,st,et,kt,xt,Rt,ne,ft,Lt,Wt,Vt,Ct,oe,ee,Se,B;function bt(){rt=new Px(D),rt.init(),ee=new p_(D,rt),gt=new wx(D,rt,t,ee),dt=new u_(D,rt),gt.reverseDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),Ot=new Dx(D),yt=new Jv,L=new d_(D,rt,dt,yt,gt,ee,Ot),R=new Ex(v),X=new Cx(v),tt=new Bp(D),Se=new bx(D,tt),st=new Lx(D,tt,Ot,Se),et=new Nx(D,st,tt,Ot),Vt=new kx(D,gt,L),ft=new Tx(yt),kt=new Kv(v,R,X,rt,gt,Se,ft),xt=new b_(v,yt),Rt=new Qv,ne=new r_(rt),Wt=new yx(v,R,X,dt,et,d,c),Lt=new l_(v,et,gt),B=new S_(D,Ot,gt,dt),Ct=new Sx(D,rt,Ot),oe=new Ix(D,rt,Ot),Ot.programs=kt.programs,v.capabilities=gt,v.extensions=rt,v.properties=yt,v.renderLists=Rt,v.shadowMap=Lt,v.state=dt,v.info=Ot}bt();const K=new M_(v,D);this.xr=K,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=rt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=rt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(k,F,!1))},this.getSize=function(C){return C.set(k,F)},this.setSize=function(C,H,$=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,F=H,e.width=Math.floor(C*z),e.height=Math.floor(H*z),$===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(k*z,F*z).floor()},this.setDrawingBufferSize=function(C,H,$){k=C,F=H,z=$,e.width=Math.floor(C*$),e.height=Math.floor(H*$),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(ct)},this.setViewport=function(C,H,$,Y){C.isVector4?ct.set(C.x,C.y,C.z,C.w):ct.set(C,H,$,Y),dt.viewport(A.copy(ct).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(lt)},this.setScissor=function(C,H,$,Y){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,H,$,Y),dt.scissor(U.copy(lt).multiplyScalar(z).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(C){dt.setScissorTest(Nt=C)},this.setOpaqueSort=function(C){W=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(C=!0,H=!0,$=!0){let Y=0;if(C){let V=!1;if(S!==null){const mt=S.texture.format;V=mt===ah||mt===oh||mt===rh}if(V){const mt=S.texture.type,Tt=mt===ki||mt===os||mt===lo||mt===vr||mt===nh||mt===ih,Ut=Wt.getClearColor(),Ft=Wt.getClearAlpha(),$t=Ut.r,Kt=Ut.g,zt=Ut.b;Tt?(m[0]=$t,m[1]=Kt,m[2]=zt,m[3]=Ft,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=$t,x[1]=Kt,x[2]=zt,x[3]=Ft,D.clearBufferiv(D.COLOR,0,x))}else Y|=D.COLOR_BUFFER_BIT}H&&(Y|=D.DEPTH_BUFFER_BIT),$&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Rt.dispose(),ne.dispose(),yt.dispose(),R.dispose(),X.dispose(),et.dispose(),Se.dispose(),B.dispose(),kt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Nh),K.removeEventListener("sessionend",Uh),hs.stop()};function at(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const C=Ot.autoReset,H=Lt.enabled,$=Lt.autoUpdate,Y=Lt.needsUpdate,V=Lt.type;bt(),Ot.autoReset=C,Lt.enabled=H,Lt.autoUpdate=$,Lt.needsUpdate=Y,Lt.type=V}function wt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function jt(C){const H=C.target;H.removeEventListener("dispose",jt),Le(H)}function Le(C){Ke(C),yt.remove(C)}function Ke(C){const H=yt.get(C).programs;H!==void 0&&(H.forEach(function($){kt.releaseProgram($)}),C.isShaderMaterial&&kt.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,$,Y,V,mt){H===null&&(H=vt);const Tt=V.isMesh&&V.matrixWorld.determinant()<0,Ut=l0(C,H,$,Y,V);dt.setMaterial(Y,Tt);let Ft=$.index,$t=1;if(Y.wireframe===!0){if(Ft=st.getWireframeAttribute($),Ft===void 0)return;$t=2}const Kt=$.drawRange,zt=$.attributes.position;let he=Kt.start*$t,we=(Kt.start+Kt.count)*$t;mt!==null&&(he=Math.max(he,mt.start*$t),we=Math.min(we,(mt.start+mt.count)*$t)),Ft!==null?(he=Math.max(he,0),we=Math.min(we,Ft.count)):zt!=null&&(he=Math.max(he,0),we=Math.min(we,zt.count));const Te=we-he;if(Te<0||Te===1/0)return;Se.setup(V,Y,Ut,$,Ft);let dn,fe=Ct;if(Ft!==null&&(dn=tt.get(Ft),fe=oe,fe.setIndex(dn)),V.isMesh)Y.wireframe===!0?(dt.setLineWidth(Y.wireframeLinewidth*it()),fe.setMode(D.LINES)):fe.setMode(D.TRIANGLES);else if(V.isLine){let Bt=Y.linewidth;Bt===void 0&&(Bt=1),dt.setLineWidth(Bt*it()),V.isLineSegments?fe.setMode(D.LINES):V.isLineLoop?fe.setMode(D.LINE_LOOP):fe.setMode(D.LINE_STRIP)}else V.isPoints?fe.setMode(D.POINTS):V.isSprite&&fe.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)fe.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Bt=V._multiDrawStarts,ui=V._multiDrawCounts,de=V._multiDrawCount,Fn=Ft?tt.get(Ft).bytesPerElement:1,Rs=yt.get(Y).currentProgram.getUniforms();for(let xn=0;xn<de;xn++)Rs.setValue(D,"_gl_DrawID",xn),fe.render(Bt[xn]/Fn,ui[xn])}else if(V.isInstancedMesh)fe.renderInstances(he,Te,V.count);else if($.isInstancedBufferGeometry){const Bt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ui=Math.min($.instanceCount,Bt);fe.renderInstances(he,Te,ui)}else fe.render(he,Te)};function pe(C,H,$){C.transparent===!0&&C.side===Ye&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,Ao(C,H,$),C.side=Ii,C.needsUpdate=!0,Ao(C,H,$),C.side=Ye):Ao(C,H,$)}this.compile=function(C,H,$=null){$===null&&($=C),p=ne.get($),p.init(H),y.push(p),$.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==$&&C.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const Y=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const mt=V.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){const Ut=mt[Tt];pe(Ut,$,V),Y.add(Ut)}else pe(mt,$,V),Y.add(mt)}),y.pop(),p=null,Y},this.compileAsync=function(C,H,$=null){const Y=this.compile(C,H,$);return new Promise(V=>{function mt(){if(Y.forEach(function(Tt){yt.get(Tt).currentProgram.isReady()&&Y.delete(Tt)}),Y.size===0){V(C);return}setTimeout(mt,10)}rt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Un=null;function hi(C){Un&&Un(C)}function Nh(){hs.stop()}function Uh(){hs.start()}const hs=new _d;hs.setAnimationLoop(hi),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(C){Un=C,K.setAnimationLoop(C),C===null?hs.stop():hs.start()},K.addEventListener("sessionstart",Nh),K.addEventListener("sessionend",Uh),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(H),H=K.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,H,S),p=ne.get(C,y.length),p.init(H),y.push(p),ot.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),q.setFromProjectionMatrix(ot),G=this.localClippingEnabled,Z=ft.init(this.clippingPlanes,G),g=Rt.get(C,_.length),g.init(),_.push(g),K.enabled===!0&&K.isPresenting===!0){const mt=v.xr.getDepthSensingMesh();mt!==null&&tc(mt,H,-1/0,v.sortObjects)}tc(C,H,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(W,J),Q=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Q&&Wt.addToRenderList(g,C),this.info.render.frame++,Z===!0&&ft.beginShadows();const $=p.state.shadowsArray;Lt.render($,C,H),Z===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,V=g.transmissive;if(p.setupLights(),H.isArrayCamera){const mt=H.cameras;if(V.length>0)for(let Tt=0,Ut=mt.length;Tt<Ut;Tt++){const Ft=mt[Tt];zh(Y,V,C,Ft)}Q&&Wt.render(C);for(let Tt=0,Ut=mt.length;Tt<Ut;Tt++){const Ft=mt[Tt];Fh(g,C,Ft,Ft.viewport)}}else V.length>0&&zh(Y,V,C,H),Q&&Wt.render(C),Fh(g,C,H);S!==null&&(L.updateMultisampleRenderTarget(S),L.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(v,C,H),Se.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],Z===!0&&ft.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function tc(C,H,$,Y){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||q.intersectsSprite(C)){Y&&ut.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ot);const Tt=et.update(C),Ut=C.material;Ut.visible&&g.push(C,Tt,Ut,$,ut.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||q.intersectsObject(C))){const Tt=et.update(C),Ut=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ut.copy(C.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),ut.copy(Tt.boundingSphere.center)),ut.applyMatrix4(C.matrixWorld).applyMatrix4(ot)),Array.isArray(Ut)){const Ft=Tt.groups;for(let $t=0,Kt=Ft.length;$t<Kt;$t++){const zt=Ft[$t],he=Ut[zt.materialIndex];he&&he.visible&&g.push(C,Tt,he,$,ut.z,zt)}}else Ut.visible&&g.push(C,Tt,Ut,$,ut.z,null)}}const mt=C.children;for(let Tt=0,Ut=mt.length;Tt<Ut;Tt++)tc(mt[Tt],H,$,Y)}function Fh(C,H,$,Y){const V=C.opaque,mt=C.transmissive,Tt=C.transparent;p.setupLightsView($),Z===!0&&ft.setGlobalState(v.clippingPlanes,$),Y&&dt.viewport(A.copy(Y)),V.length>0&&Eo(V,H,$),mt.length>0&&Eo(mt,H,$),Tt.length>0&&Eo(Tt,H,$),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function zh(C,H,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Wn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Ci:ki,minFilter:Qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const mt=p.state.transmissionRenderTarget[Y.id],Tt=Y.viewport||A;mt.setSize(Tt.z,Tt.w);const Ut=v.getRenderTarget();v.setRenderTarget(mt),v.getClearColor(N),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),Q&&Wt.render($);const Ft=v.toneMapping;v.toneMapping=ss;const $t=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Z===!0&&ft.setGlobalState(v.clippingPlanes,Y),Eo(C,$,Y),L.updateMultisampleRenderTarget(mt),L.updateRenderTargetMipmap(mt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let zt=0,he=H.length;zt<he;zt++){const we=H[zt],Te=we.object,dn=we.geometry,fe=we.material,Bt=we.group;if(fe.side===Ye&&Te.layers.test(Y.layers)){const ui=fe.side;fe.side=sn,fe.needsUpdate=!0,Oh(Te,$,Y,dn,fe,Bt),fe.side=ui,fe.needsUpdate=!0,Kt=!0}}Kt===!0&&(L.updateMultisampleRenderTarget(mt),L.updateRenderTargetMipmap(mt))}v.setRenderTarget(Ut),v.setClearColor(N,O),$t!==void 0&&(Y.viewport=$t),v.toneMapping=Ft}function Eo(C,H,$){const Y=H.isScene===!0?H.overrideMaterial:null;for(let V=0,mt=C.length;V<mt;V++){const Tt=C[V],Ut=Tt.object,Ft=Tt.geometry,$t=Y===null?Tt.material:Y,Kt=Tt.group;Ut.layers.test($.layers)&&Oh(Ut,H,$,Ft,$t,Kt)}}function Oh(C,H,$,Y,V,mt){C.onBeforeRender(v,H,$,Y,V,mt),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(v,H,$,Y,C,mt),V.transparent===!0&&V.side===Ye&&V.forceSinglePass===!1?(V.side=sn,V.needsUpdate=!0,v.renderBufferDirect($,H,Y,V,C,mt),V.side=Ii,V.needsUpdate=!0,v.renderBufferDirect($,H,Y,V,C,mt),V.side=Ye):v.renderBufferDirect($,H,Y,V,C,mt),C.onAfterRender(v,H,$,Y,V,mt)}function Ao(C,H,$){H.isScene!==!0&&(H=vt);const Y=yt.get(C),V=p.state.lights,mt=p.state.shadowsArray,Tt=V.state.version,Ut=kt.getParameters(C,V.state,mt,H,$),Ft=kt.getProgramCacheKey(Ut);let $t=Y.programs;Y.environment=C.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(C.isMeshStandardMaterial?X:R).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,$t===void 0&&(C.addEventListener("dispose",jt),$t=new Map,Y.programs=$t);let Kt=$t.get(Ft);if(Kt!==void 0){if(Y.currentProgram===Kt&&Y.lightsStateVersion===Tt)return Hh(C,Ut),Kt}else Ut.uniforms=kt.getUniforms(C),C.onBeforeCompile(Ut,v),Kt=kt.acquireProgram(Ut,Ft),$t.set(Ft,Kt),Y.uniforms=Ut.uniforms;const zt=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=ft.uniform),Hh(C,Ut),Y.needsLights=u0(C),Y.lightsStateVersion=Tt,Y.needsLights&&(zt.ambientLightColor.value=V.state.ambient,zt.lightProbe.value=V.state.probe,zt.directionalLights.value=V.state.directional,zt.directionalLightShadows.value=V.state.directionalShadow,zt.spotLights.value=V.state.spot,zt.spotLightShadows.value=V.state.spotShadow,zt.rectAreaLights.value=V.state.rectArea,zt.ltc_1.value=V.state.rectAreaLTC1,zt.ltc_2.value=V.state.rectAreaLTC2,zt.pointLights.value=V.state.point,zt.pointLightShadows.value=V.state.pointShadow,zt.hemisphereLights.value=V.state.hemi,zt.directionalShadowMap.value=V.state.directionalShadowMap,zt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,zt.spotShadowMap.value=V.state.spotShadowMap,zt.spotLightMatrix.value=V.state.spotLightMatrix,zt.spotLightMap.value=V.state.spotLightMap,zt.pointShadowMap.value=V.state.pointShadowMap,zt.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Kt,Y.uniformsList=null,Kt}function Bh(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=ba.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Hh(C,H){const $=yt.get(C);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function l0(C,H,$,Y,V){H.isScene!==!0&&(H=vt),L.resetTextureUnits();const mt=H.fog,Tt=Y.isMeshStandardMaterial?H.environment:null,Ut=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:fn,Ft=(Y.isMeshStandardMaterial?X:R).get(Y.envMap||Tt),$t=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Kt=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),zt=!!$.morphAttributes.position,he=!!$.morphAttributes.normal,we=!!$.morphAttributes.color;let Te=ss;Y.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Te=v.toneMapping);const dn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,fe=dn!==void 0?dn.length:0,Bt=yt.get(Y),ui=p.state.lights;if(Z===!0&&(G===!0||C!==M)){const En=C===M&&Y.id===b;ft.setState(Y,C,En)}let de=!1;Y.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==ui.state.version||Bt.outputColorSpace!==Ut||V.isBatchedMesh&&Bt.batching===!1||!V.isBatchedMesh&&Bt.batching===!0||V.isBatchedMesh&&Bt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Bt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Bt.instancing===!1||!V.isInstancedMesh&&Bt.instancing===!0||V.isSkinnedMesh&&Bt.skinning===!1||!V.isSkinnedMesh&&Bt.skinning===!0||V.isInstancedMesh&&Bt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Bt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Bt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Bt.instancingMorph===!1&&V.morphTexture!==null||Bt.envMap!==Ft||Y.fog===!0&&Bt.fog!==mt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ft.numPlanes||Bt.numIntersection!==ft.numIntersection)||Bt.vertexAlphas!==$t||Bt.vertexTangents!==Kt||Bt.morphTargets!==zt||Bt.morphNormals!==he||Bt.morphColors!==we||Bt.toneMapping!==Te||Bt.morphTargetsCount!==fe)&&(de=!0):(de=!0,Bt.__version=Y.version);let Fn=Bt.currentProgram;de===!0&&(Fn=Ao(Y,H,V));let Rs=!1,xn=!1,Dr=!1;const Ee=Fn.getUniforms(),qn=Bt.uniforms;if(dt.useProgram(Fn.program)&&(Rs=!0,xn=!0,Dr=!0),Y.id!==b&&(b=Y.id,xn=!0),Rs||M!==C){dt.buffers.depth.getReversed()?(j.copy(C.projectionMatrix),gp(j),xp(j),Ee.setValue(D,"projectionMatrix",j)):Ee.setValue(D,"projectionMatrix",C.projectionMatrix),Ee.setValue(D,"viewMatrix",C.matrixWorldInverse);const Oi=Ee.map.cameraPosition;Oi!==void 0&&Oi.setValue(D,pt.setFromMatrixPosition(C.matrixWorld)),gt.logarithmicDepthBuffer&&Ee.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ee.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,xn=!0,Dr=!0)}if(V.isSkinnedMesh){Ee.setOptional(D,V,"bindMatrix"),Ee.setOptional(D,V,"bindMatrixInverse");const En=V.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Ee.setValue(D,"boneTexture",En.boneTexture,L))}V.isBatchedMesh&&(Ee.setOptional(D,V,"batchingTexture"),Ee.setValue(D,"batchingTexture",V._matricesTexture,L),Ee.setOptional(D,V,"batchingIdTexture"),Ee.setValue(D,"batchingIdTexture",V._indirectTexture,L),Ee.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&Ee.setValue(D,"batchingColorTexture",V._colorsTexture,L));const kr=$.morphAttributes;if((kr.position!==void 0||kr.normal!==void 0||kr.color!==void 0)&&Vt.update(V,$,Fn),(xn||Bt.receiveShadow!==V.receiveShadow)&&(Bt.receiveShadow=V.receiveShadow,Ee.setValue(D,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(qn.envMap.value=Ft,qn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(qn.envMapIntensity.value=H.environmentIntensity),xn&&(Ee.setValue(D,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&h0(qn,Dr),mt&&Y.fog===!0&&xt.refreshFogUniforms(qn,mt),xt.refreshMaterialUniforms(qn,Y,z,F,p.state.transmissionRenderTarget[C.id]),ba.upload(D,Bh(Bt),qn,L)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ba.upload(D,Bh(Bt),qn,L),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ee.setValue(D,"center",V.center),Ee.setValue(D,"modelViewMatrix",V.modelViewMatrix),Ee.setValue(D,"normalMatrix",V.normalMatrix),Ee.setValue(D,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const En=Y.uniformsGroups;for(let Oi=0,Bi=En.length;Oi<Bi;Oi++){const Gh=En[Oi];B.update(Gh,Fn),B.bind(Gh,Fn)}}return Fn}function h0(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function u0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,H,$){yt.get(C.texture).__webglTexture=H,yt.get(C.depthTexture).__webglTexture=$;const Y=yt.get(C);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=$===void 0,Y.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,H){const $=yt.get(C);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,$=0){S=C,T=H,w=$;let Y=!0,V=null,mt=!1,Tt=!1;if(C){const Ft=yt.get(C);if(Ft.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Ft.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Ft.__hasExternalTextures)L.rebindTextures(C,yt.get(C.texture).__webglTexture,yt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const zt=C.depthTexture;if(Ft.__boundDepthTexture!==zt){if(zt!==null&&yt.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const $t=C.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Tt=!0);const Kt=yt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[H])?V=Kt[H][$]:V=Kt[H],mt=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?V=yt.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?V=Kt[$]:V=Kt,A.copy(C.viewport),U.copy(C.scissor),I=C.scissorTest}else A.copy(ct).multiplyScalar(z).floor(),U.copy(lt).multiplyScalar(z).floor(),I=Nt;if(dt.bindFramebuffer(D.FRAMEBUFFER,V)&&Y&&dt.drawBuffers(C,V),dt.viewport(A),dt.scissor(U),dt.setScissorTest(I),mt){const Ft=yt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ft.__webglTexture,$)}else if(Tt){const Ft=yt.get(C.texture),$t=H||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ft.__webglTexture,$||0,$t)}b=-1},this.readRenderTargetPixels=function(C,H,$,Y,V,mt,Tt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ut=Ut[Tt]),Ut){dt.bindFramebuffer(D.FRAMEBUFFER,Ut);try{const Ft=C.texture,$t=Ft.format,Kt=Ft.type;if(!gt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Y&&$>=0&&$<=C.height-V&&D.readPixels(H,$,Y,V,ee.convert($t),ee.convert(Kt),mt)}finally{const Ft=S!==null?yt.get(S).__webglFramebuffer:null;dt.bindFramebuffer(D.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(C,H,$,Y,V,mt,Tt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ut=Ut[Tt]),Ut){const Ft=C.texture,$t=Ft.format,Kt=Ft.type;if(!gt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=C.width-Y&&$>=0&&$<=C.height-V){dt.bindFramebuffer(D.FRAMEBUFFER,Ut);const zt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.bufferData(D.PIXEL_PACK_BUFFER,mt.byteLength,D.STREAM_READ),D.readPixels(H,$,Y,V,ee.convert($t),ee.convert(Kt),0);const he=S!==null?yt.get(S).__webglFramebuffer:null;dt.bindFramebuffer(D.FRAMEBUFFER,he);const we=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await mp(D,we,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,mt),D.deleteBuffer(zt),D.deleteSync(we),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,H=null,$=0){C.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,C=arguments[1]);const Y=Math.pow(2,-$),V=Math.floor(C.image.width*Y),mt=Math.floor(C.image.height*Y),Tt=H!==null?H.x:0,Ut=H!==null?H.y:0;L.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,Tt,Ut,V,mt),dt.unbindTexture()},this.copyTextureToTexture=function(C,H,$=null,Y=null,V=0){C.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1],H=arguments[2],V=arguments[3]||0,$=null);let mt,Tt,Ut,Ft,$t,Kt,zt,he,we;const Te=C.isCompressedTexture?C.mipmaps[V]:C.image;$!==null?(mt=$.max.x-$.min.x,Tt=$.max.y-$.min.y,Ut=$.isBox3?$.max.z-$.min.z:1,Ft=$.min.x,$t=$.min.y,Kt=$.isBox3?$.min.z:0):(mt=Te.width,Tt=Te.height,Ut=Te.depth||1,Ft=0,$t=0,Kt=0),Y!==null?(zt=Y.x,he=Y.y,we=Y.z):(zt=0,he=0,we=0);const dn=ee.convert(H.format),fe=ee.convert(H.type);let Bt;H.isData3DTexture?(L.setTexture3D(H,0),Bt=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),Bt=D.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),Bt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);const ui=D.getParameter(D.UNPACK_ROW_LENGTH),de=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Fn=D.getParameter(D.UNPACK_SKIP_PIXELS),Rs=D.getParameter(D.UNPACK_SKIP_ROWS),xn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Te.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Te.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ft),D.pixelStorei(D.UNPACK_SKIP_ROWS,$t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Kt);const Dr=C.isDataArrayTexture||C.isData3DTexture,Ee=H.isDataArrayTexture||H.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const qn=yt.get(C),kr=yt.get(H),En=yt.get(qn.__renderTarget),Oi=yt.get(kr.__renderTarget);dt.bindFramebuffer(D.READ_FRAMEBUFFER,En.__webglFramebuffer),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let Bi=0;Bi<Ut;Bi++)Dr&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(C).__webglTexture,V,Kt+Bi),C.isDepthTexture?(Ee&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(H).__webglTexture,V,we+Bi),D.blitFramebuffer(Ft,$t,mt,Tt,zt,he,mt,Tt,D.DEPTH_BUFFER_BIT,D.NEAREST)):Ee?D.copyTexSubImage3D(Bt,V,zt,he,we+Bi,Ft,$t,mt,Tt):D.copyTexSubImage2D(Bt,V,zt,he,we+Bi,Ft,$t,mt,Tt);dt.bindFramebuffer(D.READ_FRAMEBUFFER,null),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ee?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Bt,V,zt,he,we,mt,Tt,Ut,dn,fe,Te.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(Bt,V,zt,he,we,mt,Tt,Ut,dn,Te.data):D.texSubImage3D(Bt,V,zt,he,we,mt,Tt,Ut,dn,fe,Te):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,V,zt,he,mt,Tt,dn,fe,Te.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,V,zt,he,Te.width,Te.height,dn,Te.data):D.texSubImage2D(D.TEXTURE_2D,V,zt,he,mt,Tt,dn,fe,Te);D.pixelStorei(D.UNPACK_ROW_LENGTH,ui),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Fn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Rs),D.pixelStorei(D.UNPACK_SKIP_IMAGES,xn),V===0&&H.generateMipmaps&&D.generateMipmap(Bt),dt.unbindTexture()},this.copyTextureToTexture3D=function(C,H,$=null,Y=null,V=0){return C.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Y=arguments[1]||null,C=arguments[2],H=arguments[3],V=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,H,$,Y,V)},this.initRenderTarget=function(C){yt.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),dt.unbindTexture()},this.resetState=function(){T=0,w=0,S=null,dt.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}class ph{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new ph(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class La extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Td{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hl,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new P;class po{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new po(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mh extends Xn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vs;const Or=new P,Ws=new P,Xs=new P,qs=new nt,Br=new nt,Ed=new Ht,Yo=new P,Hr=new P,jo=new P,Vu=new nt,Cc=new nt,Wu=new nt;class Ad extends Re{constructor(t=new mh){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Td(e,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new po(n,3,0,!1)),Vs.setAttribute("uv",new po(n,2,3,!1))}this.geometry=Vs,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Ed.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;Ko(Yo.set(-.5,-.5,0),Xs,o,Ws,i,s),Ko(Hr.set(.5,-.5,0),Xs,o,Ws,i,s),Ko(jo.set(.5,.5,0),Xs,o,Ws,i,s),Vu.set(0,0),Cc.set(1,0),Wu.set(1,1);let a=t.ray.intersectTriangle(Yo,Hr,jo,!1,Or);if(a===null&&(Ko(Hr.set(-.5,.5,0),Xs,o,Ws,i,s),Cc.set(0,1),a=t.ray.intersectTriangle(Yo,jo,Hr,!1,Or),a===null))return;const c=t.ray.origin.distanceTo(Or);c<t.near||c>t.far||e.push({distance:c,point:Or.clone(),uv:Pn.getInterpolation(Or,Yo,Hr,jo,Vu,Cc,Wu,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ko(r,t,e,n,i,s){qs.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Br.x=s*qs.x-i*qs.y,Br.y=i*qs.x+s*qs.y):Br.copy(qs),r.copy(t),r.x+=Br.x,r.y+=Br.y,r.applyMatrix4(Ed)}const Xu=new P,qu=new ue,$u=new ue,T_=new P,Yu=new Ht,Jo=new P,Pc=new kn,ju=new Ht,Lc=new Ga;class E_ extends Dt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Jo),this.boundingBox.expandByPoint(Jo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Jo),this.boundingSphere.expandByPoint(Jo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pc.copy(this.boundingSphere),Pc.applyMatrix4(i),t.ray.intersectsSphere(Pc)!==!1&&(ju.copy(i).invert(),Lc.copy(t.ray).applyMatrix4(ju),!(this.boundingBox!==null&&Lc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Lc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ue,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===B0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;qu.fromBufferAttribute(i.attributes.skinIndex,t),$u.fromBufferAttribute(i.attributes.skinWeight,t),Xu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=$u.getComponent(s);if(o!==0){const a=qu.getComponent(s);Yu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(T_.copy(Xu).applyMatrix4(Yu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Rd extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ia extends Oe{constructor(t=null,e=1,n=1,i,s,o,a,c,l=hn,h=hn,f,u){super(null,o,a,c,l,h,i,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ku=new Ht,A_=new Ht;class gh{constructor(t=[],e=[]){this.uuid=In(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ht;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:A_;Ku.multiplyMatrices(a,e[s]),Ku.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new gh(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ia(e,t,t,Ln,Gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Rd),this.bones.push(o),this.boneInverses.push(new Ht().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class mo extends ae{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $s=new Ht,Ju=new Ht,Zo=[],Zu=new ri,R_=new Ht,Gr=new Dt,Vr=new kn;class Ni extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,R_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Zu.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(Zu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Vr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,$s),Ju.multiplyMatrices(n,$s),Gr.matrixWorld=Ju,Gr.raycast(t,Zo);for(let o=0,a=Zo.length;o<a;o++){const c=Zo[o];c.instanceId=s,c.object=this,e.push(c)}Zo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ia(new Float32Array(i*this.count),i,this.count,sh,Gn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Cd extends Xn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Da=new P,ka=new P,Qu=new Ht,Wr=new Ga,Qo=new kn,Ic=new P,tf=new P;class xh extends Re{constructor(t=new xe,e=new Cd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Da.fromBufferAttribute(e,i-1),ka.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Da.distanceTo(ka);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(i),Qo.radius+=s,t.ray.intersectsSphere(Qo)===!1)return;Qu.copy(i).invert(),Wr.copy(t.ray).applyMatrix4(Qu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){const p=h.getX(x),_=h.getX(x+1),y=ta(this,t,Wr,c,p,_);y&&e.push(y)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(d),p=ta(this,t,Wr,c,x,g);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){const p=ta(this,t,Wr,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=ta(this,t,Wr,c,m-1,d);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ta(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(Da.fromBufferAttribute(o,i),ka.fromBufferAttribute(o,s),e.distanceSqToSegment(Da,ka,Ic,tf)>n)return;Ic.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Ic);if(!(c<t.near||c>t.far))return{distance:c,point:tf.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const ef=new P,nf=new P;class C_ extends xh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)ef.fromBufferAttribute(e,i),nf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ef.distanceTo(nf);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class P_ extends xh{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Pd extends Xn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sf=new Ht,Vl=new Ga,ea=new kn,na=new P;class Ld extends Re{constructor(t=new xe,e=new Pd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(i),ea.radius+=s,t.ray.intersectsSphere(ea)===!1)return;sf.copy(i).invert(),Vl.copy(t.ray).applyMatrix4(sf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=u,x=d;m<x;m++){const g=l.getX(m);na.fromBufferAttribute(f,g),rf(na,g,c,i,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,x=d;m<x;m++)na.fromBufferAttribute(f,m),rf(na,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function rf(r,t,e,n,i,s,o){const a=Vl.distanceSqToPoint(r);if(a<e){const c=new P;Vl.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class zi extends Oe{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);const h=n[i],u=n[i+1]-h,d=(o-h)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),c=e||(o.isVector2?new nt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],s=[],o=[],a=new P,c=new Ht;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new P)}s[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ze(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(ze(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vh extends ai{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new nt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class L_ extends vh{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function _h(){let r=0,t=0,e=0,n=0;function i(s,o,a,c){r=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let u=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,i(o,a,u,d)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const ia=new P,Dc=new _h,kc=new _h,Nc=new _h;class Wl extends ai{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(ia.subVectors(i[0],i[1]).add(i[0]),l=ia);const f=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ia.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ia),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Dc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,m,x,g),kc.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,m,x,g),Nc.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),kc.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Nc.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Dc.calc(c),kc.calc(c),Nc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function of(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,c=r*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*r+e}function I_(r,t){const e=1-r;return e*e*t}function D_(r,t){return 2*(1-r)*r*t}function k_(r,t){return r*r*t}function oo(r,t,e,n){return I_(r,t)+D_(r,e)+k_(r,n)}function N_(r,t){const e=1-r;return e*e*e*t}function U_(r,t){const e=1-r;return 3*e*e*r*t}function F_(r,t){return 3*(1-r)*r*r*t}function z_(r,t){return r*r*r*t}function ao(r,t,e,n,i){return N_(r,t)+U_(r,e)+F_(r,n)+z_(r,i)}class Id extends ai{constructor(t=new nt,e=new nt,n=new nt,i=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new nt){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,i.x,s.x,o.x,a.x),ao(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class O_ extends ai{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,i.x,s.x,o.x,a.x),ao(t,i.y,s.y,o.y,a.y),ao(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dd extends ai{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class B_ extends ai{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kd extends ai{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(oo(t,i.x,s.x,o.x),oo(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nd extends ai{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(oo(t,i.x,s.x,o.x),oo(t,i.y,s.y,o.y),oo(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ud extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(of(a,c.x,l.x,h.x,f.x),of(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new nt().fromArray(i))}return this}}var Na=Object.freeze({__proto__:null,ArcCurve:L_,CatmullRomCurve3:Wl,CubicBezierCurve:Id,CubicBezierCurve3:O_,EllipseCurve:vh,LineCurve:Dd,LineCurve3:B_,QuadraticBezierCurve:kd,QuadraticBezierCurve3:Nd,SplineCurve:Ud});class H_ extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Na[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Na[i.type]().fromJSON(i))}return this}}class Xl extends H_{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Dd(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new kd(this.currentPoint.clone(),new nt(t,e),new nt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new Id(this.currentPoint.clone(),new nt(t,e),new nt(n,i),new nt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ud(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,s,o,a,c),this}absellipse(t,e,n,i,s,o,a,c){const l=new vh(t,e,n,i,s,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Wa extends xe{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ze(i,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/e,f=new P,u=new nt,d=new P,m=new P,x=new P;let g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=e;_++){const y=n+_*h*i,v=Math.sin(y),E=Math.cos(y);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*v,f.y=t[T].y,f.z=t[T].x*E,o.push(f.x,f.y,f.z),u.x=_/e,u.y=T/(t.length-1),a.push(u.x,u.y);const w=c[3*T+0]*v,S=c[3*T+1],b=c[3*T+0]*E;l.push(w,S,b)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const v=y+_*t.length,E=v,T=v+t.length,w=v+t.length+1,S=v+1;s.push(E,T,S),s.push(w,S,T)}this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.points,t.segments,t.phiStart,t.phiLength)}}class Xa extends Wa{constructor(t=1,e=1,n=4,i=8){const s=new Xl;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Xa(t.radius,t.length,t.capSegments,t.radialSegments)}}class Mh extends xe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new P,h=new nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mh(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class be extends xe{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],f=[],u=[],d=[];let m=0;const x=[],g=n/2;let p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(d,2));function _(){const v=new P,E=new P;let T=0;const w=(e-t)/n;for(let S=0;S<=s;S++){const b=[],M=S/s,A=M*(e-t)+t;for(let U=0;U<=i;U++){const I=U/i,N=I*c+a,O=Math.sin(N),k=Math.cos(N);E.x=A*O,E.y=-M*n+g,E.z=A*k,f.push(E.x,E.y,E.z),v.set(O,w,k).normalize(),u.push(v.x,v.y,v.z),d.push(I,1-M),b.push(m++)}x.push(b)}for(let S=0;S<i;S++)for(let b=0;b<s;b++){const M=x[b][S],A=x[b+1][S],U=x[b+1][S+1],I=x[b][S+1];(t>0||b!==0)&&(h.push(M,A,I),T+=3),(e>0||b!==s-1)&&(h.push(A,U,I),T+=3)}l.addGroup(p,T,0),p+=T}function y(v){const E=m,T=new nt,w=new P;let S=0;const b=v===!0?t:e,M=v===!0?1:-1;for(let U=1;U<=i;U++)f.push(0,g*M,0),u.push(0,M,0),d.push(.5,.5),m++;const A=m;for(let U=0;U<=i;U++){const N=U/i*c+a,O=Math.cos(N),k=Math.sin(N);w.x=b*k,w.y=g*M,w.z=b*O,f.push(w.x,w.y,w.z),u.push(0,M,0),T.x=O*.5+.5,T.y=k*.5*M+.5,d.push(T.x,T.y),m++}for(let U=0;U<i;U++){const I=E+U,N=A+U;v===!0?h.push(N,N+1,I):h.push(N+1,N,I),S+=3}l.addGroup(p,S,v===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new be(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qa extends be{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new qa(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yh extends xe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new P,v=new P,E=new P;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],v),d(e[T+2],E),c(y,v,E,_)}function c(_,y,v,E){const T=E+1,w=[];for(let S=0;S<=T;S++){w[S]=[];const b=_.clone().lerp(v,S/T),M=y.clone().lerp(v,S/T),A=T-S;for(let U=0;U<=A;U++)U===0&&S===T?w[S][U]=b:w[S][U]=b.clone().lerp(M,U/A)}for(let S=0;S<T;S++)for(let b=0;b<2*(T-S)-1;b++){const M=Math.floor(b/2);b%2===0?(u(w[S][M+1]),u(w[S+1][M]),u(w[S][M])):(u(w[S][M+1]),u(w[S+1][M+1]),u(w[S+1][M]))}}function l(_){const y=new P;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){const _=new P;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];const v=g(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;o.push(v,1-E)}m(),f()}function f(){for(let _=0;_<o.length;_+=6){const y=o[_+0],v=o[_+2],E=o[_+4],T=Math.max(y,v,E),w=Math.min(y,v,E);T>.9&&w<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function d(_,y){const v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){const _=new P,y=new P,v=new P,E=new P,T=new nt,w=new nt,S=new nt;for(let b=0,M=0;b<s.length;b+=9,M+=6){_.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),T.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),E.copy(_).add(y).add(v).divideScalar(3);const A=g(E);x(T,M+0,_,A),x(w,M+2,y,A),x(S,M+4,v,A)}}function x(_,y,v,E){E<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yh(t.vertices,t.indices,t.radius,t.details)}}class $a extends Xl{constructor(t){super(t),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Xl().fromJSON(i))}return this}}const G_={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=Fd(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l,h,f,u,d;if(n&&(s=$_(r,t,s,e)),r.length>80*e){a=l=r[0],c=h=r[1];for(let m=e;m<i;m+=e)f=r[m],u=r[m+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return go(s,o,e,a,c,d,0),o}};function Fd(r,t,e,n,i){let s,o;if(i===s1(r,t,e,n)>0)for(s=t;s<e;s+=n)o=af(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=af(s,r[s],r[s+1],o);return o&&Ya(o,o.next)&&(vo(o),o=o.next),o}function Ts(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Ya(e,e.next)||Pe(e.prev,e,e.next)===0)){if(vo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function go(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Z_(r,n,i,s);let a=r,c,l;for(;r.prev!==r.next;){if(c=r.prev,l=r.next,s?W_(r,n,i,s):V_(r)){t.push(c.i/e|0),t.push(r.i/e|0),t.push(l.i/e|0),vo(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=X_(Ts(r),t,e),go(r,t,e,n,i,s,2)):o===2&&q_(r,t,e,n,i,s):go(Ts(r),t,e,n,i,s,1);break}}}function V_(r){const t=r.prev,e=r,n=r.next;if(Pe(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<s?i<o?i:o:s<o?s:o,f=a<c?a<l?a:l:c<l?c:l,u=i>s?i>o?i:o:s>o?s:o,d=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&ir(i,a,s,c,o,l,m.x,m.y)&&Pe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function W_(r,t,e,n){const i=r.prev,s=r,o=r.next;if(Pe(i,s,o)>=0)return!1;const a=i.x,c=s.x,l=o.x,h=i.y,f=s.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,m=h<f?h<u?h:u:f<u?f:u,x=a>c?a>l?a:l:c>l?c:l,g=h>f?h>u?h:u:f>u?f:u,p=ql(d,m,t,e,n),_=ql(x,g,t,e,n);let y=r.prevZ,v=r.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ir(a,h,c,f,l,u,y.x,y.y)&&Pe(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&ir(a,h,c,f,l,u,v.x,v.y)&&Pe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ir(a,h,c,f,l,u,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&ir(a,h,c,f,l,u,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function X_(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!Ya(i,s)&&zd(i,n,n.next,s)&&xo(i,s)&&xo(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),vo(n),vo(n.next),n=r=s),n=n.next}while(n!==r);return Ts(n)}function q_(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&e1(o,a)){let c=Od(o,a);o=Ts(o,o.next),c=Ts(c,c.next),go(o,t,e,n,i,s,0),go(c,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function $_(r,t,e,n){const i=[];let s,o,a,c,l;for(s=0,o=t.length;s<o;s++)a=t[s]*n,c=s<o-1?t[s+1]*n:r.length,l=Fd(r,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(t1(l));for(i.sort(Y_),s=0;s<i.length;s++)e=j_(i[s],e);return e}function Y_(r,t){return r.x-t.x}function j_(r,t){const e=K_(r,t);if(!e)return t;const n=Od(e,r);return Ts(n,n.next),Ts(e,e.next)}function K_(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=s&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,f;e=i;do s>=e.x&&e.x>=c&&s!==e.x&&ir(o<l?s:n,o,c,l,o<l?n:s,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(s-e.x),xo(e,r)&&(f<h||f===h&&(e.x>i.x||e.x===i.x&&J_(i,e)))&&(i=e,h=f)),e=e.next;while(e!==a);return i}function J_(r,t){return Pe(r.prev,r,t.prev)<0&&Pe(t.next,r,r.next)<0}function Z_(r,t,e,n){let i=r;do i.z===0&&(i.z=ql(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Q_(i)}function Q_(r){let t,e,n,i,s,o,a,c,l=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,l*=2}while(o>1);return r}function ql(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function t1(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function ir(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function e1(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!n1(r,t)&&(xo(r,t)&&xo(t,r)&&i1(r,t)&&(Pe(r.prev,r,t.prev)||Pe(r,t.prev,t))||Ya(r,t)&&Pe(r.prev,r,r.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Ya(r,t){return r.x===t.x&&r.y===t.y}function zd(r,t,e,n){const i=ra(Pe(r,t,e)),s=ra(Pe(r,t,n)),o=ra(Pe(e,n,r)),a=ra(Pe(e,n,t));return!!(i!==s&&o!==a||i===0&&sa(r,e,t)||s===0&&sa(r,n,t)||o===0&&sa(e,r,n)||a===0&&sa(e,t,n))}function sa(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function ra(r){return r>0?1:r<0?-1:0}function n1(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&zd(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function xo(r,t){return Pe(r.prev,r,r.next)<0?Pe(r,t,r.next)>=0&&Pe(r,r.prev,t)>=0:Pe(r,t,r.prev)<0||Pe(r,r.next,t)<0}function i1(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Od(r,t){const e=new $l(r.i,r.x,r.y),n=new $l(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function af(r,t,e,n){const i=new $l(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function vo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function $l(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function s1(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class rs{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return rs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];cf(t),lf(n,t);let o=t.length;e.forEach(cf);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,lf(n,e[c]);const a=G_.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function cf(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function lf(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class bh extends xe{constructor(t=new $a([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Xt(i,3)),this.setAttribute("uv",new Xt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:r1;let y,v=!1,E,T,w,S;p&&(y=p.getSpacedPoints(h),v=!0,u=!1,E=p.computeFrenetFrames(h,!1),T=new P,w=new P,S=new P),u||(g=0,d=0,m=0,x=0);const b=a.extractPoints(l);let M=b.shape;const A=b.holes;if(!rs.isClockWise(M)){M=M.reverse();for(let Q=0,it=A.length;Q<it;Q++){const D=A[Q];rs.isClockWise(D)&&(A[Q]=D.reverse())}}const I=rs.triangulateShape(M,A),N=M;for(let Q=0,it=A.length;Q<it;Q++){const D=A[Q];M=M.concat(D)}function O(Q,it,D){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(it,D)}const k=M.length,F=I.length;function z(Q,it,D){let Mt,rt,gt;const dt=Q.x-it.x,Ot=Q.y-it.y,yt=D.x-Q.x,L=D.y-Q.y,R=dt*dt+Ot*Ot,X=dt*L-Ot*yt;if(Math.abs(X)>Number.EPSILON){const tt=Math.sqrt(R),st=Math.sqrt(yt*yt+L*L),et=it.x-Ot/tt,kt=it.y+dt/tt,xt=D.x-L/st,Rt=D.y+yt/st,ne=((xt-et)*L-(Rt-kt)*yt)/(dt*L-Ot*yt);Mt=et+dt*ne-Q.x,rt=kt+Ot*ne-Q.y;const ft=Mt*Mt+rt*rt;if(ft<=2)return new nt(Mt,rt);gt=Math.sqrt(ft/2)}else{let tt=!1;dt>Number.EPSILON?yt>Number.EPSILON&&(tt=!0):dt<-Number.EPSILON?yt<-Number.EPSILON&&(tt=!0):Math.sign(Ot)===Math.sign(L)&&(tt=!0),tt?(Mt=-Ot,rt=dt,gt=Math.sqrt(R)):(Mt=dt,rt=Ot,gt=Math.sqrt(R/2))}return new nt(Mt/gt,rt/gt)}const W=[];for(let Q=0,it=N.length,D=it-1,Mt=Q+1;Q<it;Q++,D++,Mt++)D===it&&(D=0),Mt===it&&(Mt=0),W[Q]=z(N[Q],N[D],N[Mt]);const J=[];let ct,lt=W.concat();for(let Q=0,it=A.length;Q<it;Q++){const D=A[Q];ct=[];for(let Mt=0,rt=D.length,gt=rt-1,dt=Mt+1;Mt<rt;Mt++,gt++,dt++)gt===rt&&(gt=0),dt===rt&&(dt=0),ct[Mt]=z(D[Mt],D[gt],D[dt]);J.push(ct),lt=lt.concat(ct)}for(let Q=0;Q<g;Q++){const it=Q/g,D=d*Math.cos(it*Math.PI/2),Mt=m*Math.sin(it*Math.PI/2)+x;for(let rt=0,gt=N.length;rt<gt;rt++){const dt=O(N[rt],W[rt],Mt);j(dt.x,dt.y,-D)}for(let rt=0,gt=A.length;rt<gt;rt++){const dt=A[rt];ct=J[rt];for(let Ot=0,yt=dt.length;Ot<yt;Ot++){const L=O(dt[Ot],ct[Ot],Mt);j(L.x,L.y,-D)}}}const Nt=m+x;for(let Q=0;Q<k;Q++){const it=u?O(M[Q],lt[Q],Nt):M[Q];v?(w.copy(E.normals[0]).multiplyScalar(it.x),T.copy(E.binormals[0]).multiplyScalar(it.y),S.copy(y[0]).add(w).add(T),j(S.x,S.y,S.z)):j(it.x,it.y,0)}for(let Q=1;Q<=h;Q++)for(let it=0;it<k;it++){const D=u?O(M[it],lt[it],Nt):M[it];v?(w.copy(E.normals[Q]).multiplyScalar(D.x),T.copy(E.binormals[Q]).multiplyScalar(D.y),S.copy(y[Q]).add(w).add(T),j(S.x,S.y,S.z)):j(D.x,D.y,f/h*Q)}for(let Q=g-1;Q>=0;Q--){const it=Q/g,D=d*Math.cos(it*Math.PI/2),Mt=m*Math.sin(it*Math.PI/2)+x;for(let rt=0,gt=N.length;rt<gt;rt++){const dt=O(N[rt],W[rt],Mt);j(dt.x,dt.y,f+D)}for(let rt=0,gt=A.length;rt<gt;rt++){const dt=A[rt];ct=J[rt];for(let Ot=0,yt=dt.length;Ot<yt;Ot++){const L=O(dt[Ot],ct[Ot],Mt);v?j(L.x,L.y+y[h-1].y,y[h-1].x+D):j(L.x,L.y,f+D)}}}q(),Z();function q(){const Q=i.length/3;if(u){let it=0,D=k*it;for(let Mt=0;Mt<F;Mt++){const rt=I[Mt];ot(rt[2]+D,rt[1]+D,rt[0]+D)}it=h+g*2,D=k*it;for(let Mt=0;Mt<F;Mt++){const rt=I[Mt];ot(rt[0]+D,rt[1]+D,rt[2]+D)}}else{for(let it=0;it<F;it++){const D=I[it];ot(D[2],D[1],D[0])}for(let it=0;it<F;it++){const D=I[it];ot(D[0]+k*h,D[1]+k*h,D[2]+k*h)}}n.addGroup(Q,i.length/3-Q,0)}function Z(){const Q=i.length/3;let it=0;G(N,it),it+=N.length;for(let D=0,Mt=A.length;D<Mt;D++){const rt=A[D];G(rt,it),it+=rt.length}n.addGroup(Q,i.length/3-Q,1)}function G(Q,it){let D=Q.length;for(;--D>=0;){const Mt=D;let rt=D-1;rt<0&&(rt=Q.length-1);for(let gt=0,dt=h+g*2;gt<dt;gt++){const Ot=k*gt,yt=k*(gt+1),L=it+Mt+Ot,R=it+rt+Ot,X=it+rt+yt,tt=it+Mt+yt;pt(L,R,X,tt)}}}function j(Q,it,D){c.push(Q),c.push(it),c.push(D)}function ot(Q,it,D){ut(Q),ut(it),ut(D);const Mt=i.length/3,rt=_.generateTopUV(n,i,Mt-3,Mt-2,Mt-1);vt(rt[0]),vt(rt[1]),vt(rt[2])}function pt(Q,it,D,Mt){ut(Q),ut(it),ut(Mt),ut(it),ut(D),ut(Mt);const rt=i.length/3,gt=_.generateSideWallUV(n,i,rt-6,rt-3,rt-2,rt-1);vt(gt[0]),vt(gt[1]),vt(gt[3]),vt(gt[1]),vt(gt[2]),vt(gt[3])}function ut(Q){i.push(c[Q*3+0]),i.push(c[Q*3+1]),i.push(c[Q*3+2])}function vt(Q){s.push(Q.x),s.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return o1(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Na[i.type]().fromJSON(i)),new bh(n,t.options)}}const r1={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new nt(s,o),new nt(a,c),new nt(l,h)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[i*3],d=t[i*3+1],m=t[i*3+2],x=t[s*3],g=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new nt(o,1-c),new nt(l,1-f),new nt(u,1-m),new nt(x,1-p)]:[new nt(a,1-c),new nt(h,1-f),new nt(d,1-m),new nt(g,1-p)]}};function o1(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Sh extends yh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sh(t.radius,t.detail)}}class wh extends xe{constructor(t=new $a([new nt(0,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Xt(i,3)),this.setAttribute("normal",new Xt(s,3)),this.setAttribute("uv",new Xt(o,2));function l(h){const f=i.length/3,u=h.extractPoints(e);let d=u.shape;const m=u.holes;rs.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const _=m[g];rs.isClockWise(_)===!0&&(m[g]=_.reverse())}const x=rs.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const _=m[g];d=d.concat(_)}for(let g=0,p=d.length;g<p;g++){const _=d[g];i.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=x.length;g<p;g++){const _=x[g],y=_[0]+f,v=_[1]+f,E=_[2]+f;n.push(y,v,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return a1(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const o=e[t.shapes[i]];n.push(o)}return new wh(n,t.curveSegments)}}function a1(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class Ui extends xe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new P,u=new P,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const T=E/e;f.x=-t*Math.cos(i+T*s)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(i+T*s)*Math.sin(o+y*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(T+v,1-y),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const y=h[p][_+1],v=h[p][_],E=h[p+1][_],T=h[p+1][_+1];(p!==0||o>0)&&d.push(y,v,T),(p!==n-1||c<Math.PI)&&d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Es extends xe{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new P,f=new P,u=new P;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const x=m/i*s,g=d/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,_=(i+1)*d+m;o.push(x,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Es(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ua extends xe{constructor(t=new Nd(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,c=new P,l=new nt;let h=new P;const f=[],u=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(d,2));function x(){for(let y=0;y<e;y++)g(y);g(s===!1?e:0),_(),p()}function g(y){h=t.getPointAt(y/e,h);const v=o.normals[y],E=o.binormals[y];for(let T=0;T<=i;T++){const w=T/i*Math.PI*2,S=Math.sin(w),b=-Math.cos(w);c.x=b*v.x+S*E.x,c.y=b*v.y+S*E.y,c.z=b*v.z+S*E.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=i;v++){const E=(i+1)*(y-1)+(v-1),T=(i+1)*y+(v-1),w=(i+1)*y+v,S=(i+1)*(y-1)+v;m.push(E,T,S),m.push(T,w,S)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=i;v++)l.x=y/e,l.y=v/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ua(new Na[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ie extends Xn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ld,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ci extends ie{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function oa(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function c1(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function l1(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function hf(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let c=0;c!==t;++c)i[o++]=r[a+c]}return i}function Bd(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class So{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class h1 extends So{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:s=t,a=2*e-n;break;case jh:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yh:o=t,c=2*n-e;break;case jh:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let E=0;E!==a;++E)s[E]=p*o[h+E]+_*o[l+E]+y*o[c+E]+v*o[f+E];return s}}class u1 extends So{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*f+o[c+u]*h;return s}}class f1 extends So{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class li{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oa(e,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oa(t.times,Array),values:oa(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new f1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new u1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new h1(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ho:e=this.InterpolantFactoryMethodDiscrete;break;case uo:e=this.InterpolantFactoryMethodLinear;break;case ec:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&c1(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ec,s=t.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{const f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){const x=e[f+m];if(x!==e[u+m]||x!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=uo;class Pr extends li{constructor(t,e,n){super(t,e,n)}}Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=ho;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;class Hd extends li{}Hd.prototype.ValueTypeName="color";class Sr extends li{}Sr.prototype.ValueTypeName="number";class d1 extends So{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e);let l=t*a;for(let h=l+a;l!==h;l+=4)Tn.slerpFlat(s,0,o,l-a,o,l,c);return s}}class wr extends li{InterpolantFactoryMethodLinear(t){return new d1(this.times,this.values,this.getValueSize(),t)}}wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;class Lr extends li{constructor(t,e,n){super(t,e,n)}}Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=ho;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;class Tr extends li{}Tr.prototype.ValueTypeName="vector";class p1{constructor(t="",e=-1,n=[],i=H0){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=In(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(g1(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(li.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=l1(c);c=hf(c,1,h),l=hf(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Sr(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],h=l.name.match(s);if(h&&h.length>1){const f=h[1];let u=i[f];u||(i[f]=u=[]),u.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,u,d,m,x){if(d.length!==0){const g=[],p=[];Bd(d,g,p,m),g.length!==0&&x.push(new f(u,g,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let f=0;f<l.length;f++){const u=l[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const d={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let x=0;x<u[m].morphTargets.length;x++)d[u[m].morphTargets[x]]=-1;for(const x in d){const g=[],p=[];for(let _=0;_!==u[m].morphTargets.length;++_){const y=u[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new Sr(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{const d=".bones["+e[f].name+"]";n(Tr,d+".position",u,"pos",i),n(wr,d+".quaternion",u,"rot",i),n(Tr,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function m1(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Sr;case"vector":case"vector2":case"vector3":case"vector4":return Tr;case"color":return Hd;case"quaternion":return wr;case"bool":case"boolean":return Pr;case"string":return Lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function g1(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=m1(r.type);if(r.times===void 0){const e=[],n=[];Bd(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const es={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class x1{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){const d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const v1=new x1;class Ir{constructor(t){this.manager=t!==void 0?t:v1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ir.DEFAULT_MATERIAL_NAME="__DEFAULT";const xi={};class _1 extends Error{constructor(t,e){super(t),this.response=e}}class Gd extends Ir{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=es.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(xi[t]!==void 0){xi[t].push({onLoad:e,onProgress:n,onError:i});return}xi[t]=[],xi[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=xi[t],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,m=d!==0;let x=0;const g=new ReadableStream({start(p){_();function _(){f.read().then(({done:y,value:v})=>{if(y)p.close();else{x+=v.byteLength;const E=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,w=h.length;T<w;T++){const S=h[T];S.onProgress&&S.onProgress(E)}p.enqueue(v),_()}},y=>{p.error(y)})}}});return new Response(g)}else throw new _1(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{es.add(t,l);const h=xi[t];delete xi[t];for(let f=0,u=h.length;f<u;f++){const d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=xi[t];if(h===void 0)throw this.manager.itemError(t),l;delete xi[t];for(let f=0,u=h.length;f<u;f++){const d=h[f];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class M1 extends Ir{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=es.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=fo("img");function c(){h(),es.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(f){h(),i&&i(f),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Th extends Ir{constructor(t){super(t)}load(t,e,n,i){const s=new Oe,o=new M1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class ja extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class y1 extends ja{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Uc=new Ht,uf=new P,ff=new P;class Eh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uh,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(uf),ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ff),e.updateMatrixWorld(),Uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class b1 extends Eh{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Mr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Vd extends ja{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new b1}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const df=new Ht,Xr=new P,Fc=new P;class S1 extends Eh{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Xr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xr),Fc.copy(n.position),Fc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Fc),n.updateMatrixWorld(),i.makeTranslation(-Xr.x,-Xr.y,-Xr.z),df.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(df)}}class Ah extends ja{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new S1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class w1 extends Eh{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wd extends ja{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new w1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class co{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class T1 extends Ir{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=es.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),s.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return es.add(t,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),es.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});es.add(t,c),s.manager.itemStart(t)}}class E1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=pf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function pf(){return performance.now()}const Rh="\\[\\]\\.:\\/",A1=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",R1="[^"+Rh.replace("\\.","")+"]",C1=/((?:WC+[\/:])*)/.source.replace("WC",Ch),P1=/(WCOD+)?/.source.replace("WCOD",R1),L1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),I1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),D1=new RegExp("^"+C1+P1+L1+I1+"$"),k1=["material","materials","bones","map"];class N1{constructor(t,e,n){const i=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ge{constructor(t,e,n){this.path=e,this.parsedPath=n||ge.parseTrackName(e),this.node=ge.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ge.Composite(t,e,n):new ge(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A1,"")}static parseTrackName(t){const e=D1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);k1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=ge.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[i];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ge.Composite=N1;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:th}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=th);const U1={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class F1{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const z1=new bo(-1,1,1,-1,0,1);class O1 extends xe{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const B1=new O1;class H1{constructor(t){this._mesh=new Dt(B1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,z1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const G1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Er extends F1{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new At(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Wn(s,o,{type:Ci}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new Wn(s,o,{type:Ci});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Wn(s,o,{type:Ci});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=G1;this.highPassUniforms=Ca.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new nt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=U1;this.copyUniforms=Ca.clone(h.uniforms),this.blendMaterial=new Xe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:pr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new At,this.oldClearAlpha=1,this.basic=new nn,this.fsQuad=new H1(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new nt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Er.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Er.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Xe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Xe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Er.BlurDirectionX=new nt(1,0);Er.BlurDirectionY=new nt(0,1);const lr={tex:null,mats:new Set,add(r,t=1){return r.envMapIntensity=t,r.envMap=this.tex,this.mats.add(r),r},set(r){const t=!this.tex;this.tex=r;for(const e of this.mats)e.envMap=r,t&&(e.needsUpdate=!0)}},Pt={uTime:{value:0},uWind:{value:1},uWet:{value:0},uSunDirView:{value:new P(0,1,0)},uSunColor:{value:new At(1,.85,.6)},uLeafSat:{value:1},uLeafLight:{value:1},uCam:{value:new P},uFogColor:{value:new At(.8,.7,.5)},uFogDensity:{value:.006},uSkyTop:{value:new At(.4,.55,.8)},uSkyHor:{value:new At(.9,.8,.6)},uSunDirWorld:{value:new P(0,1,0)},uMist:{value:1},uMistY:{value:0},uNight:{value:0}},zc={uniforms:{tColor:{value:null},tDepth:{value:null},uTexel:{value:new nt},uProjInv:{value:new Ht},uCamWorld:{value:new Ht},uCamPos:{value:new P},uSunDir:Pt.uSunDirWorld,uSunCol:Pt.uSunColor,uFogCol:Pt.uFogColor,uMist:Pt.uMist,uMistY:Pt.uMistY,uExposure:{value:1},uTime:{value:0},uNight:Pt.uNight,uSpeed:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
    uniform sampler2D tColor, tDepth; uniform vec2 uTexel; uniform mat4 uProjInv, uCamWorld; uniform vec3 uCamPos, uSunDir, uSunCol, uFogCol;
    uniform float uMist, uMistY, uExposure, uTime, uNight, uSpeed; varying vec2 vUv;
    float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
    void main(){
      vec3 c = texture2D(tColor, vUv).rgb;
      // micro-contrast sharpen (restores leaf and bark detail lost to the lower render resolution)
      vec3 nb = texture2D(tColor, vUv + vec2(uTexel.x, 0.0)).rgb + texture2D(tColor, vUv - vec2(uTexel.x, 0.0)).rgb
              + texture2D(tColor, vUv + vec2(0.0, uTexel.y)).rgb + texture2D(tColor, vUv - vec2(0.0, uTexel.y)).rgb;
      c = max(c + (c - nb * 0.25) * 0.32, 0.0);
      // speed: radial blur toward the screen edges (the cockpit at the bottom stays crisp)
      vec2 rd = vUv - 0.5; float r2 = dot(rd, rd), bw = clamp(uSpeed * r2 * 1.5, 0.0, 0.28) * smoothstep(0.28, 0.5, vUv.y);
      if (bw > 0.01) {
        vec3 bl = c; float st = uSpeed * 0.04;
        bl += texture2D(tColor, vUv - rd * st).rgb; bl += texture2D(tColor, vUv - rd * st * 2.0).rgb; bl += texture2D(tColor, vUv - rd * st * 3.0).rgb; bl += texture2D(tColor, vUv - rd * st * 4.0).rgb;
        c = mix(c, bl * 0.2, bw);
      }
      // reconstruct the view ray and the distance to what we hit
      float d = texture2D(tDepth, vUv).x;
      vec4 vp = uProjInv * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); vp.xyz /= vp.w;
      vec3 wdir = normalize((uCamWorld * vec4(vp.xyz, 0.0)).xyz);
      float dist = d >= 0.99999 ? 1600.0 : length(vp.xyz);
      // height mist: dense in the hollows, thin on the ridges, integrated along the ray
      float H = 7.0, k = 0.0026 * uMist;
      float y0 = uCamPos.y - uMistY, dy = wdir.y * dist;
      float fy = abs(dy) > 0.01 ? (1.0 - exp(-dy / H)) / (dy / H) : 1.0;
      float dm = max(dist - 14.0, 0.0);
      float od = k * exp(-clamp(y0, -20.0, 60.0) / H) * dm * fy;
      od = min(od, 2.2) + 0.00007 * uMist * min(dm, 900.0);
      float mu = max(dot(wdir, uSunDir), 0.0);
      float phase = 0.35 + 1.6 * pow(mu, 6.0) + 5.0 * pow(mu, 48.0);
      vec3 mistCol = mix(uFogCol, uFogCol * 0.6 + uSunCol * 0.7, 0.35) * mix(1.0, 0.5, uNight);
      vec3 inscat = mistCol * (0.7 + 0.4 * phase * (1.0 - uNight));
      float T = exp(-od);
      if (d < 0.99999) c = c * T + inscat * (1.0 - T);
      else c = mix(c, inscat, (1.0 - T) * smoothstep(0.25, -0.02, wdir.y) * 0.6);
      // god-glow: bright haze bleeding around the sun even where trees block the disc
      c += uSunCol * pow(mu, 14.0) * 0.14 * uMist * (1.0 - uNight);
      // filmic tone curve
      // saturation-preserving filmic curve: tone-map luminance, then restore the hue (ACES alone bleaches bright foliage)
      float lin = dot(c, vec3(0.2126, 0.7152, 0.0722));
      vec3 ca = aces(c * uExposure);
      float lt = dot(ca, vec3(0.2126, 0.7152, 0.0722));
      vec3 cp = lin > 1e-4 ? c * (lt / (lin * 1.0)) : ca;
      c = mix(ca, clamp(cp, 0.0, 1.0), 0.4);
      // grade: gentle S-curve, rich but natural saturation, cool shadows / warm highlights
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), sat0 = mx - mn;
      c = mix(vec3(l), c, 1.08 + 0.22 * (1.0 - smoothstep(0.0, 0.5, sat0)));          // saturation + vibrance (muted colours get the most)
      c = max(c, 0.0);
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.5);
      c = max(c - 0.018, 0.0) / 0.982;                                              // true blacks in the shadows
      c += vec3(-0.012, 0.0, 0.018) * (1.0 - smoothstep(0.0, 0.45, l)) + vec3(0.025, 0.01, -0.02) * smoothstep(0.45, 1.0, l);
      vec2 q = vUv - 0.5; c *= 1.0 - dot(q, q) * 0.55;
      c = clamp(c, 0.0, 1.0);
      c = pow(c, vec3(1.0 / 2.2));   // to display gamma
      c += (h21(vUv * 1234.0 + uTime) - 0.5) * 0.006;
      gl_FragColor = vec4(c, 1.0);
    }`};class V1{constructor(t,e){this.q=e,this.renderer=new w_({canvas:t,antialias:e.antialias&&!e.post,powerPreference:"high-performance",preserveDrawingBuffer:new URLSearchParams(location.search).has("debug")}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,e.pixelRatio)),this.renderer.toneMapping=jf,this.renderer.outputColorSpace=se,this.renderer.shadowMap.enabled=e.shadows>0,this.renderer.shadowMap.type=$f,this.scene=new La,this.camera=new an(72,1,.15,1400),e.post&&this._initPost(),this.resize(),addEventListener("resize",()=>this.resize())}_initPost(){this.renderer,this.rt=new Wn(4,4,{type:Ci,samples:this.q.msaa||0}),this.rt.depthTexture=new dh(4,4),this.rt.depthTexture.type=os,this.bloom=new Er(new nt(256,256),this.q.bloomK??.28,.6,.86),this.final=new Xe({...zc,uniforms:Ca.clone(zc.uniforms),depthTest:!1,depthWrite:!1});for(const t of["uSunDir","uSunCol","uFogCol","uMist","uMistY","uNight"])this.final.uniforms[t]=zc.uniforms[t];this.quad=new Dt(new oi(2,2),this.final),this.quad.frustumCulled=!1,this.postScene=new La,this.postScene.add(this.quad),this.postCam=new bo(-1,1,1,-1,0,1)}resize(){const t=innerWidth,e=innerHeight;if(this.renderer.setSize(t,e,!1),this.renderer.domElement.style.width=t+"px",this.renderer.domElement.style.height=e+"px",this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.rt){const n=this.renderer.getDrawingBufferSize(new nt);this.rt.setSize(n.x,n.y),this.bloom.setSize(Math.round(n.x/2),Math.round(n.y/2)),this.final.uniforms.uTexel.value.set(1/n.x,1/n.y)}}render(t){const e=this.renderer;if(!this.rt){e.render(this.scene,this.camera);return}e.setRenderTarget(this.rt),e.render(this.scene,this.camera),this.q.bloomK!==0&&this.bloom.render(e,null,this.rt,0,!1);const n=this.final.uniforms;n.tColor.value=this.rt.texture,n.tDepth.value=this.rt.depthTexture,n.uProjInv.value.copy(this.camera.projectionMatrixInverse),n.uCamWorld.value.copy(this.camera.matrixWorld),n.uCamPos.value.setFromMatrixPosition(this.camera.matrixWorld),n.uExposure.value=e.toneMappingExposure,n.uTime.value=t%10,e.setRenderTarget(null),e.render(this.postScene,this.postCam)}}const St={chunkSize:80,terrainSegments:56,eyeHeight:1.7,waterLevel:-3.2,hillAmplitude:26,trailWidth:1.5},Xd={ultra:{viewChunks:4,shadows:4096,shadowChunks:1,pixelRatio:2,treeCell:5.2,bloom:!0,post:!0,msaa:4,bloomK:.2,grass:46,grassD:2.2,tex:1024,leaves:900,beams:16,understory:2,antialias:!0},high:{viewChunks:3,shadows:2048,shadowChunks:1,pixelRatio:1.5,treeCell:5.8,bloom:!0,post:!0,msaa:4,bloomK:.2,grass:40,grassD:1.8,tex:1024,leaves:600,beams:12,understory:2,antialias:!0},medium:{viewChunks:2,shadows:2048,shadowChunks:1,pixelRatio:1.5,treeCell:6.2,bloom:!0,post:!0,msaa:2,bloomK:.16,grass:32,grassD:1.4,tex:1024,leaves:220,beams:5,understory:1,antialias:!0},low:{viewChunks:2,shadows:0,shadowChunks:0,pixelRatio:1,treeCell:7,bloom:!1,post:!1,grass:0,grassD:0,tex:512,leaves:150,beams:4,understory:1,antialias:!1}};function W1(){const r=new URLSearchParams(location.search).get("quality");return r&&Xd[r]?r:/iPhone|iPad|Android/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&innerWidth<1100?"medium":"high"}function Nn(r){return function(){r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function tr(r,t,e,n){let i=(n|0)^2654435769;return i=Math.imul(i^(r|0),2246822507),i^=i>>>13,i=Math.imul(i^(t|0),3266489909),i^=i>>>16,i=Math.imul(i^(e|0),668265263),i^=i>>>15,i>>>0}const mn=(r,t,e,n)=>Nn(tr(r,t,e,n)),Gt=(r,t,e)=>r<t?t:r>e?e:r,Zt=(r,t,e)=>r+(t-r)*e,It=(r,t,e)=>{const n=Gt((e-r)/(t-r),0,1);return n*n*(3-2*n)};class $i{constructor(t=1){const e=Nn(t*7919+17),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){const s=e()*(i+1)|0,o=n[i];n[i]=n[s],n[s]=o}this.perm=new Uint8Array(512);for(let i=0;i<512;i++)this.perm[i]=n[i&255];this.gx=new Float32Array(256),this.gy=new Float32Array(256);for(let i=0;i<256;i++){const s=e()*Math.PI*2;this.gx[i]=Math.cos(s),this.gy[i]=Math.sin(s)}}noise(t,e){const n=Math.floor(t),i=Math.floor(e),s=t-n,o=e-i,a=n&255,c=i&255,l=this.perm,h=this.gx,f=this.gy,u=l[l[a]+c],d=l[l[a+1]+c],m=l[l[a]+c+1],x=l[l[a+1]+c+1],g=h[u]*s+f[u]*o,p=h[d]*(s-1)+f[d]*o,_=h[m]*s+f[m]*(o-1),y=h[x]*(s-1)+f[x]*(o-1),v=s*s*s*(s*(s*6-15)+10),E=o*o*o*(o*(o*6-15)+10),T=g+v*(p-g),w=_+v*(y-_);return(T+E*(w-T))*1.414}fbm(t,e,n=4,i=2,s=.5){let o=1,a=1,c=0,l=0;for(let h=0;h<n;h++)c+=o*this.noise(t*a+h*31.7,e*a-h*17.3),l+=o,o*=s,a*=i;return c/l}ridged(t,e,n=4,i=2,s=.5){let o=1,a=1,c=0,l=0;for(let h=0;h<n;h++){const f=1-Math.abs(this.noise(t*a+h*13.1,e*a+h*7.7));c+=o*f*f,l+=o,o*=s,a*=i}return c/l}}const as={forest:{id:"forest",label:"Northeast autumn",blurb:"Maple, oak and birch hills",species:["maple","oak","beech","birch","pine"],presets:["golden","clear","overcast","night"],saplings:!0,cellMul:1,treeClear:2.7,ferns:150,shrubs:64,rocks:90,logs:5,logP:.55,logScale:1,leaves:1,fernCol:null,shrubCol:null,rockTint:null,ground:{base:[.3,.2,.12],litter:1,dirt:[.58,.45,.31],strata:0,road:0,sand:0},water:{paint:0,shallow:[.1,.5,.5],deep:[.02,.2,.35]},halfMul:1,profScale:1,jumps:!0,meadows:!0},redwood:{id:"redwood",label:"Redwood grove",blurb:"Giant trunks, ferns, red dirt",species:["redwood","fir","tanoak"],presets:["redwood","overcast","golden","night"],saplings:!1,cellMul:1.9,treeClear:6.5,ferns:420,shrubs:40,rocks:24,logs:16,logP:.9,logScale:2.3,leaves:.15,fernCol:[.2,.42,.12],shrubCol:[.2,.36,.12],rockTint:[.75,.7,.65],ground:{base:[.36,.19,.11],litter:.12,dirt:[.64,.33,.19],strata:0,road:0,sand:0},water:{paint:0,shallow:[.1,.5,.5],deep:[.02,.2,.35]},halfMul:1.25,profScale:.45,jumps:!0,meadows:!1},canyon:{id:"canyon",label:"Red rock canyon",blurb:"Sandstone mesas and a desert road",species:["juniper","cottonwood"],presets:["canyon","sunset","night"],saplings:!1,cellMul:1.9,treeClear:5.2,ferns:0,shrubs:150,rocks:130,logs:0,logP:0,logScale:1,leaves:0,fernCol:null,shrubCol:[.42,.45,.24],rockTint:[1.5,.75,.5],ground:{base:[.6,.29,.16],litter:0,dirt:[.64,.36,.22],strata:1,road:1,sand:0,st:[[.86,.66,.44],[.74,.34,.15],[.56,.2,.11],[.38,.13,.09],[.92,.78,.58]]},water:{paint:0,shallow:[.1,.5,.5],deep:[.02,.2,.35]},halfMul:1,roadHalf:3.9,profScale:.55,jumps:!1,meadows:!1,terrace:!0},coast:{id:"coast",label:"Big Sur coast",blurb:"Cliff road above a turquoise sea",species:["cypress","juniper"],presets:["coast","sunset","overcast","night"],saplings:!1,cellMul:2.2,treeClear:4.5,ferns:0,shrubs:170,rocks:80,logs:0,logP:0,logScale:1,leaves:0,fernCol:null,shrubCol:[.36,.42,.22],rockTint:[1.35,.85,.65],ground:{base:[.4,.42,.2],litter:0,dirt:[.62,.4,.26],strata:1,road:1,sand:1,st:[[.62,.36,.22],[.52,.26,.15],[.7,.45,.28],[.4,.22,.14],[.58,.4,.3]]},water:{paint:1,shallow:[.06,.72,.68],deep:[.01,.22,.4]},halfMul:1,roadHalf:3.9,profScale:0,jumps:!1,meadows:!1,coast:!0}};as.barrington={id:"barrington",label:"Bikepath",blurb:"Coastal bike path along the bay",species:["maple","oak","beech","birch","pine"],presets:["bay","golden","overcast","night"],saplings:!0,cellMul:1.1,treeClear:4.4,ferns:30,shrubs:70,rocks:14,logs:1,logP:.3,logScale:1,leaves:.8,fernCol:null,shrubCol:null,rockTint:null,ground:{base:[.3,.2,.12],litter:1,dirt:[.5,.42,.32],strata:0,road:1,dash:1,sand:1},water:{paint:1,shallow:[.1,.33,.36],deep:[.02,.11,.2]},halfMul:1,roadHalf:1.75,profScale:0,jumps:!1,meadows:!0,rail:!0,noObstacles:!0};const Sn=["forest","redwood","canyon","coast","barrington"],Dn=[{u:0,name:"India Point Park, Providence",R:70,L:9999,kind:"park"},{u:450,name:"Washington Bridge over the Seekonk",R:0,L:0,kind:"bridge"},{u:1e3,name:"Veterans Memorial Parkway woods",R:260,L:9999,kind:"woods"},{u:2800,name:"Watchemoket Cove embankment",R:22,L:30,kind:"causeway"},{u:3700,name:"Squantum Woods",R:90,L:9999,kind:"woods"},{u:4700,name:"Pomham Rocks Lighthouse",R:55,L:9999,kind:"shore"},{u:6300,name:"Riverside",R:240,L:9999,kind:"town"},{u:8e3,name:"Crescent Park woods",R:160,L:9999,kind:"woods"},{u:9400,name:"Haines Memorial State Park, Barrington",R:60,L:9999,kind:"park"},{u:10600,name:"Barrington",R:9999,L:9999,kind:"town"},{u:14600,name:"Brickyard Pond, Barrington",R:9999,L:9999,kind:"pond"},{u:15700,name:"Hundred Acre Cove",R:9999,L:70,kind:"marsh"},{u:16200,name:"Barrington River bridge",R:0,L:0,kind:"bridge"},{u:16500,name:"Warren salt marsh",R:45,L:45,kind:"marsh"},{u:16900,name:"Palmer River bridge",R:0,L:0,kind:"bridge"},{u:17200,name:"Warren",R:9999,L:9999,kind:"town"},{u:18900,name:"Jacobs Point Preserve, Bristol",R:80,L:9999,kind:"marsh"},{u:20300,name:"Bristol shore",R:60,L:9999,kind:"shore"},{u:21500,name:"Colt State Park, Bristol",R:110,L:9999,kind:"park"},{u:22900,name:"Independence Park, Bristol",R:50,L:9999,kind:"park"},{u:23400,name:"Bristol Harbor",R:50,L:9999,kind:"park"}],aa={u:15150,lat:230,au:470,al:170},Ss={u:5300,lat:330},X1=["park","woods","town","shore","marsh","bridge","causeway","pond"];function Ph(r){let t=0;for(;t<Dn.length-1&&Dn[t+1].u<=r;)t++;return t}const Fa=(r,t,e)=>{const n=Math.min(1,Math.max(0,(e-r)/(t-r)));return n*n*(3-2*n)},Ys=140;function hr(r,t={R:0,L:0,w:{}}){const e=Ph(r),n=Dn[e],i=Dn[e+1],s=Dn[e-1];for(const l of X1)t.w[l]=0;let o=Math.min(n.R,2e3),a=Math.min(n.L,2e3),c=1;if(n.kind==="bridge")return t.R=0,t.L=0,t.w.bridge=1,t.seg=e,t;if(i&&i.kind!=="bridge"&&r>i.u-Ys){const l=Fa(i.u-Ys,i.u+Ys,r);o+=(Math.min(i.R,2e3)-o)*l,a+=(Math.min(i.L,2e3)-a)*l,t.w[i.kind]+=l,c-=l}if(s&&s.kind!=="bridge"&&r<n.u+Ys){const l=1-Fa(n.u-Ys,n.u+Ys,r);o+=(Math.min(s.R,2e3)-o)*l,a+=(Math.min(s.L,2e3)-a)*l,t.w[s.kind]+=l,c-=l}return t.w[n.kind]+=Math.max(0,c),t.R=o,t.L=a,t.seg=e,t}function q1(r){const t=Ph(r),e=Dn[t];if(e.kind==="bridge")return 1;const n=Dn[t+1],i=Dn[t-1];let s=0;return n&&n.kind==="bridge"&&(s=Math.max(s,Fa(n.u-25,n.u,r))),i&&i.kind==="bridge"&&(s=Math.max(s,1-Fa(e.u,e.u+25,r))),s}function qd(){const r=[];return Dn.forEach((t,e)=>{t.kind==="bridge"&&r.push([t.u,Dn[e+1].u,t.name])}),r}const js=3,$1=135,mf=380,Ks=55;class Y1{constructor(t,e="forest"){this.seed=t,this.biome=as[e]||as.forest,this.bid=this.biome.id,this.nHill=new $i(t*3+1),this.nDet=new $i(t*3+2),this.nTrail=new $i(t*3+3),this.nBasin=new $i(t*5+4),this.nForest=new $i(t*5+5),this.nColor=new $i(t*5+6),this.nSpecies=new $i(t*5+7),this.nMead=new $i(t*5+9),this.tab=[new Map,new Map],this._sc=[{c:0,w:0,P:0,half:1.5,dc:0},{c:0,w:0,P:0,half:1.5,dc:0}],this._a0=this._rawA(0),this._b0=this._rawB(0),this._tmp={h:0,trailW:0,d:99}}_rawA(t){return 26*this.nTrail.fbm(t/380,.5,3)+7*this.nTrail.noise(t/70,3.3)}_rawB(t){return 26*this.nTrail.fbm(t/380,9.5,3)+7*this.nTrail.noise(t/70,7.1)}trailAx(t){return this._cs(0,t).c}trailBz(t){return this._cs(1,t).c}_prof(t,e){const i=Math.floor(e/950);let s=0;for(let o=i-1;o<=i+1;o++){const a=mn(o,101+t,7,this.seed),c=a(),l=a(),h=a(),f=a(),u=(o+.15+.7*l)*950;if(c<.4){const d=230+150*f;s+=(80+100*h)*Math.exp(-(((e-u)/d)**2))}else if(c<.58){const d=300+220*f;s+=(70+90*h)*Math.exp(-(((e-u)/d)**2))}else if(c<.8){const d=120+80*f,m=42+30*h,x=e-u;s+=m*(1.2*Math.exp(-((x/(2.4*d))**2))-2.2*Math.exp(-((x/d)**2)))}}return s*this.biome.profScale*It(350,800,Math.abs(e))}_sections(){if(this._secs)return this._secs;const t=this.biome,e=mn(17,409,3,this.seed),n=this.raceLen||4023.35,i=t.rail||t.coast?["single","sprint"]:t.roadHalf?["single","sprint","descent"]:["single","sprint","descent","creek","rollers"],s=[];let o=170,a=[],c="";for(;o<n-760;){a.length||(a=i.slice().sort(()=>e()-.5),a[0]===c&&a.length>1&&a.push(a.shift()));const l=a.shift(),h=l==="descent"?300+60*e():l==="sprint"?300+120*e():360+160*e();l==="descent"&&(o+=150),s.push({kind:l,u0:o,u1:o+h}),c=l,o+=h+120+90*e()}if(s.length&&s[s.length-1].kind==="sprint"){const l=s.length>1?s[s.length-2].kind:"";s[s.length-1].kind=i.find(h=>h!=="sprint"&&h!=="descent"&&h!==l)||"single"}return s.push({kind:"sprint",u0:n-340,u1:n+60,final:!0}),this._secs=s}section(t,e={}){if(e.kind="flow",e.k=0,e.s=null,!this.race)return e;for(const n of this._sections())if(t>n.u0-40&&t<n.u1+40){e.kind=n.kind,e.s=n,e.k=It(n.u0-40,n.u0+20,t)*(1-It(n.u1-20,n.u1+40,t));break}return e}_gen(t,e){const n=this._gen0(t,e);if(!this.race||t!==0)return n;const i=e*js,s=this.section(i,this._so||(this._so={})),o=!!this.biome.roadHalf;s.kind==="single"?(n[3]*=Zt(1,o?.84:.82,s.k),n[1]+=s.k*(3.6*Math.sin(i/15)+1.4*Math.sin(i/10+1))):s.kind==="sprint"?n[3]*=Zt(1,o?1.25:1.5,s.k):s.kind==="descent"?n[3]*=Zt(1,1.35,s.k):s.kind==="rollers"&&(n[3]*=Zt(1,1.15,s.k));for(const a of this._sections())a.kind==="descent"&&i>a.u0-320&&i<a.u1&&(n[2]+=20*(It(a.u0-300,a.u0,i)-It(a.u0+20,a.u1-10,i)));return n}_gen0(t,e){const n=e*js,i=t?this._rawB(n)-this._b0:this._rawA(n)-this._a0,s=this._prof(t,n),o=(this._prof(t,n+6)-this._prof(t,n-6))/12,a=44*(this.race&&t===0?.2:1)*It(.09,.2,Math.abs(o)),c=a*Math.sin(n*2*Math.PI/$1+t*1.7);let l=1.5*Gt(1.12+.75*this.nTrail.noise(n/85,11.7+t*5.3),.5,2.1)*this.biome.halfMul*(this.race&&t===0?1.3:1);if(this.biome.roadHalf&&(l=this.biome.roadHalf*(1+.05*this.nTrail.noise(n/85,11.7+t*5.3))),this.biome.rail){if(t===1)return[9e3,9e3,0,l,0];const h=230*Math.sin(n/5200)+70*Math.sin(n/1700+.7)+12*this.nTrail.noise(n/400,4.4)+14*Math.sin(n/55+.4)+9*Math.sin(n/26+1.3)+5*Math.sin(n/17+2.2);return[h,h,0,l,0]}if(this.biome.coast){if(t===1)return[6e3,6e3,0,l,0];const h=.9*i+14*(this.nTrail.fbm(n/140,20.5,2)-this.nTrail.fbm(0,20.5,2));return[h,h,0,l,0]}return[i,i+c,s,l,a]}_amp(t,e){const n=this.tab[t],i=Math.round(e/js);let s=n.get(i);return s||(s=this._gen(t,i),n.set(i,s)),s[4]}_jump(t,e){if(this.race&&t===0){const d=this.section(e,this._sj||(this._sj={}));if(d.kind==="descent"&&d.k>.5){const m=e-d.s.u0-50;if(m<-12||e>d.s.u1-30)return 0;const x=Math.abs(m-Math.round(m/62)*62)-2;return x<0?1.05:x<4.8?1.05*Math.pow(1-x/4.8,1.8):0}if(d.kind==="rollers")return .5*d.k*(.5-.5*Math.cos(2*Math.PI*(e-d.s.u0)/13));if(d.kind!=="flow")return 0}const n=120,i=Math.floor(e/n),s=mn(i,211+t,3,this.seed);if(this.biome.jumps===!1||s()>.75)return 0;const o=(i+.2+.6*s())*n,a=s(),c=s(),l=s();if(Math.abs(o)<70||this._amp(t,o)>.5)return 0;const h=e-o;if(a<.55){const d=.9+.8*c,m=3.5+2.5*l,x=4.8,g=Math.abs(h)-m/2;return g<0?d:g<x?d*Math.pow(1-g/x,1.8):0}const f=.6+.5*c;let u=0;for(let d=-1;d<=1;d++){const m=h-d*7;Math.abs(m)<3.5&&(u=Math.max(u,f*(.5+.5*Math.cos(Math.PI*m/3.5))))}return u}_slot(t,e){const n=this._slots||(this._slots=new Map),i=t*1e7+e;if(n.has(i))return n.get(i);let s=null;const o=mn(e,311+t,5,this.seed),a=this.race&&t===0?this.section((e+.5)*Ks,{}):null,c=a&&a.k>.5?a.kind:"flow";if(c==="sprint"||c==="rollers"||c==="descent"||c==="creek"&&e%2)return n.set(i,null),null;if(!this.biome.noObstacles&&(o()<.78||c==="creek")){const l=(e+.25+.5*o())*Ks,h=o(),f=o(),u=o(),m=!!this.biome.roadHalf?this.race?[["kicker",.5],["gap",.5]]:[["kicker",.36],["gap",.36],["boulder",.28]]:[["kicker",.33],["gap",.2],["creek",.16],["mud",.15],["tree",.16]];let x=m[0][0],g=0;for(const[_,y]of m)if(g+=y,h<g){x=_;break}if(c==="creek"&&(x=h<.6?"creek":"mud"),Math.abs(l)>90&&this._amp(t,l)<.5&&this._amp(t,l-12)<.5&&this._amp(t,l+12)<.5&&this._jump(t,l)<.01&&this._jump(t,l-9)<.01&&this._jump(t,l+9)<.01){const _=this.corridorAt(t,l,{});this.low(_.x,_.z)>St.waterLevel+(x==="creek"?3.2:.8)&&(s={which:t,j:e,uc:l,kind:x,a:f,b:u,id:`o${t}:${e}`,x:_.x,z:_.z,tx:_.tx,tz:_.tz,half:_.half})}}return n.set(i,s),s}_feat(t,e,n){const i=this._slot(t,Math.floor(e/Ks));if(!i)return 0;const s=Math.abs(e-i.uc);if(i.kind==="kicker"){if(s>4.9||n>2.8)return 0;const o=1+.45*i.a,a=Gt(1-(s-.5)/4.3,0,1);let c=s<.5?o:o*Math.pow(a,1.7);return s<.45&&(c+=.22*Math.cos(s/.45*Math.PI*.5)),c*(1-It(1.6,2.8,n))}if(i.kind==="creek"){if(s>4.2||n>9)return 0;const o=1-It(5.5,9,n);return-1.5*It(2.8,1.7,s)*o}return i.kind==="mud"&&s<6&&n<5?-.07*(1-It(.6,1,(s/6)**2))*(1-It(3,5,n)):0}mudAt(t,e){{const n=this.nearestCorridor(t,e),i=this._slot(n.which,Math.floor(n.u/Ks));if(!i||i.kind!=="mud"&&i.kind!=="creek")return 0;const s=Math.abs(n.u-i.uc)/Math.sqrt(1),o=n.dist;if(i.kind==="creek")return s<3.4&&o<7?.75*It(3.4,2.4,s):0;const a=(s/6)**2+(o/(i.half+2))**2+.22*this.nDet.noise(t/1.7,e/1.7);return 1-It(.65,1,a)}}obstaclesIn(t,e,n){const i=[];for(let s=0;s<2;s++){const o=(s?t:e)-10,a=(s?t:e)+n+10;for(let c=Math.floor(o/Ks);c<=Math.floor(a/Ks);c++){const l=this._slot(s,c);!l||l.x<t||l.x>=t+n||l.z<e||l.z>=e+n||i.push(l)}}return i}pickupsIn(t,e,n){if(this.race)return[];const i=[],s={},o=(a,c)=>a>=t&&a<t+n&&c>=e&&c<e+n;for(let a=0;a<2;a++){const c=(a?t:e)-40,l=(a?t:e)+n+40,h=70;for(let u=Math.floor(c/h);u<=Math.floor(l/h);u++){const d=mn(u,411+a,9,this.seed);if(d()>.75)continue;const m=(u+.1+.5*d())*h,x=d()<.5?-1:1,g=6+Math.floor(d()*5);if(!(Math.abs(m)<40))for(let p=0;p<g;p++){this.corridorAt(a,m+p*2.6,s);const _=x*(s.half*.8+1),y=s.x-s.tz*_,v=s.z+s.tx*_;if(!o(y,v))continue;const E=this.height(y,v);E<St.waterLevel+.2||i.push({id:`c${a}:${u}:${p}`,kind:"coin",x:y,z:v,y:E+.85})}}const f=this.race?34:95;for(let u=Math.floor(c/f);u<=Math.floor(l/f);u++){const d=mn(u,511+a,13,this.seed);if(d()>.9)continue;const m=(u+.2+.6*d())*f,x=(d()-.5)*(this.race?1.3:.7);if(Math.abs(m)<60)continue;this.corridorAt(a,m,s);const g=x*s.half,p=s.x-s.tz*g,_=s.z+s.tx*g;if(!o(p,_))continue;const y=this.height(p,_);y<St.waterLevel+.4||i.push({id:`s${a}:${u}`,kind:"battery",x:p,z:_,y:y+1})}}return i}nearestCorridor(t,e){const n=this._cs(0,e),i=Math.abs(t-n.c)/Math.sqrt(1+n.dc*n.dc),s=this._cs(1,t),o=Math.abs(e-s.c)/Math.sqrt(1+s.dc*s.dc);return i<=o?{which:0,u:e,dist:i}:{which:1,u:t,dist:o}}corridorAt(t,e,n={}){const i=this._cs(t,e),s=Math.sqrt(1+i.dc*i.dc);return t===0?(n.x=i.c,n.z=e,n.tx=i.dc/s,n.tz=1/s):(n.x=e,n.z=i.c,n.tx=1/s,n.tz=i.dc/s),n.ds=s,n.half=i.half,n}_cs(t,e){const n=this.tab[t],i=Math.floor(e/js),s=e/js-i;let o=n.get(i),a=n.get(i+1);o||(o=this._gen(t,i),n.set(i,o)),a||(a=this._gen(t,i+1),n.set(i+1,a));const c=this._sc[t];return c.w=o[0]+(a[0]-o[0])*s,c.c=o[1]+(a[1]-o[1])*s,c.P=o[2]+(a[2]-o[2])*s,c.half=o[3]+(a[3]-o[3])*s,c.dc=(a[1]-o[1])/js,c}macro(t,e){let n=0,i=this._cs(0,e),s=(t-i.w)/mf;return s<2.6&&s>-2.6&&i.P!==0&&(n+=i.P*Math.exp(-s*s)),i=this._cs(1,t),s=(e-i.w)/mf,s<2.6&&s>-2.6&&i.P!==0&&(n+=i.P*Math.exp(-s*s)),n}rockBase(t,e){if(this.biome.rail)return .03;if(this.bid==="canyon")return Gt(.25+.6*Math.max(0,this.nDet.noise(t/40+20,e/40)),0,1);if(this.bid==="coast")return Gt(.05+.5*Math.max(0,this.nDet.noise(t/40+20,e/40))+.5*It(120,400,t-this.coastX(e)),0,1);const n=this.macro(t,e);return Gt(It(28,95,n)*.8+.5*Math.max(0,this.nDet.noise(t/52+20,e/52))*It(5,40,Math.abs(n)),0,1)}meadow(t,e,n){if(this.biome.rail){const o=hr(e,this._bo3||(this._bo3={w:{}})).w,a=Math.abs(this._cs(0,e).c-t),c=this._bayH(t,e),l=c<St.waterLevel+.85&&c>St.waterLevel+.05?1:0;return Gt(Math.max(o.park*(a>8?.95:0),o.town*(a>19&&a<64?1:0),l),0,1)}if(!this.biome.meadows)return 0;const i=this.nMead.fbm(t/560+33,e/560-17,2);let s=It(.06,.2,i);return s<=0?0:(n===void 0&&(n=this.macro(t,e)),s*=(1-It(16,42,Math.abs(n)))*It(100,220,Math.hypot(t,e)),s)}roll(t,e){return 2.3*this.nHill.noise(t/46+7,e/46)+.9*this.nHill.noise(t/21,e/21+9)+2.6*this.nHill.noise(t/140+60,e/140)}hills(t,e){return(this.nHill.fbm(t/300,e/300,3)*.72+(this.nHill.ridged(t/150+50,e/150,3)-.45)*.34)*St.hillAmplitude*1.15}basin(t,e){return this.nBasin.fbm(t/170+100,e/170-40,2)}coastX(t){return this._cs(0,t).c-14}_coastH(t,e){const n=t-this.coastX(e),i=-4.6+.08*Math.max(n,-170),o=9+.5*this.hills(t,e)+90*It(110,650,n)*(.55+.9*Math.abs(this.nHill.noise(t/500+3,e/500))),a=It(.38,.56,this.nMead.noise(e/330+9,4.5)),c=Zt(It(-3,8,n),It(2,75,n),a);return Zt(i,o,c)}_bayH(t,e){const n=St.waterLevel,i=this._cs(0,e).c,s=i-t,o=hr(e,this._bo||(this._bo={w:{}}));let a=.7+1.9*this.nHill.fbm(t/420,e/420,2)+.5*this.nHill.noise(t/90+3,e/90);a=Math.max(a,-.5)+.45*(1-It(3,12,Math.abs(s)));const c=s>0?o.R:o.L;if(c<1999){const f=c>0?18*this.nMead.noise(e/240+(s>0?0:50),2.2)*Math.min(1,c/40):0,u=Math.abs(s)-(c+f);if(u>-32){const d=n+.32+.15*this.nDet.noise(t/9,e/9);a=u<0?Zt(a,d,It(-32,0,u)):Zt(d,n-2.2-Math.min(u,400)*.012,It(0,20,u))}}const l=((e-aa.u)/aa.au)**2+((s-aa.lat)/aa.al)**2;l<1.6&&(a=Zt(a,n-2.4,It(1.3,.8,l+.1*this.nDet.noise(t/30,e/30))));const h=Math.hypot(e-Ss.u,s-Ss.lat);return h<42&&(a=Math.max(a,n+1.9*It(40,16,h)+.3*this.nDet.noise(t/4,e/4))),a}low(t,e){if(this.biome.rail)return this._bayH(t,e);if(this.biome.coast)return this._coastH(t,e);const n=this.macro(t,e);let i=this.hills(t,e);const s=It(60,150,Math.hypot(t,e))*(1-It(6,22,Math.abs(n))),o=this.basin(t,e),a=It(-.1,-.38,o)*s;i=Zt(i,St.waterLevel+1.1,a),i-=It(-.28,-.44,o)*s*4.2,i+=n,this.biome.terrace&&(i+=38*It(.06,.3,this.nMead.fbm(t/420+5,e/420-9,2))*It(90,260,Math.hypot(t,e)));const c=this.meadow(t,e,n)*(1-a);if(c>0&&(i=Zt(i,i*.5+1.4+this.roll(t,e),c)),n<0){const l=St.waterLevel+.6,h=3,f=.5*(i+l+Math.sqrt((i-l)*(i-l)+h*h));i=Zt(i,f,It(0,-5,n))}return i}detail(t,e){if(this.biome.rail)return .45*this.nDet.fbm(t/30,e/30,2);const n=Math.abs(this.macro(t,e)),i=Math.min(2.2,n/45);return(2+1.2*i)*this.nDet.fbm(t/34,e/34,3)+.32*this.nDet.noise(t/6.5,e/6.5)+i*2.6*(this.nDet.ridged(t/21,e/21+40,2)-.45)}_trail(t,e,n){const i=this._cs(0,e),s=i.c,o=Math.abs(t-s)/Math.sqrt(1+i.dc*i.dc)*(St.trailWidth/i.half),a=i.half,c=this._cs(1,t),l=c.c,h=Math.abs(e-l)/Math.sqrt(1+c.dc*c.dc)*(St.trailWidth/c.half);let f,u,d,m,x;if(o<=h?(f=o,u=s,d=e,m=0,x=e,n.sd=t<s?-f:f,n.half=a):(f=h,u=t,d=l,m=1,x=t,n.sd=e<l?-f:f,n.half=c.half),n.d=f,n.jump=f<2.4?this._jump(m,x)*(1-It(1.2,2.2,f)):0,f<9&&(n.jump+=this._feat(m,x,f)),f<St.trailWidth*3.4){if(n.target=Math.max(this.low(u,d),St.waterLevel+.85),this.biome.rail){const g=q1(d);g>0&&(n.target=Zt(n.target,St.waterLevel+2.7,g))}}else n.target=NaN}sampleFull(t,e,n){const i=this._tmpT||(this._tmpT={d:99,target:NaN,jump:0});this._trail(t,e,i);const s=i.d<St.trailWidth*3.4?It(St.trailWidth*3.2,St.trailWidth*.9,i.d):0;let o=this.low(t,e);if(this.biome.terrace){const c=10+4*this.nHill.noise(t/500,e/500),l=o/c,h=Math.floor(l);o=Zt(o,(h+It(.45,.95,l-h))*c,.92*(1-s))}let a=o+this.detail(t,e)*(1-s*.85)*(1-.75*this.meadow(t,e))*(this.biome.roadHalf?.5:1);return s>0&&(a=Zt(a,i.target-.06*It(St.trailWidth*1.4,0,i.d),s)),n.h=a+i.jump,n.jump=i.jump,n.trailW=i.d<St.trailWidth*2.2?It(St.trailWidth*2.2,St.trailWidth*.8,i.d):0,n.d=i.d,n.sd=i.sd,n.half=i.half,n}height(t,e){return this.sampleFull(t,e,this._tmp).h}slope(t,e){const i=(this.height(t+1.2,e)-this.height(t-1.2,e))/2.4,s=(this.height(t,e+1.2)-this.height(t,e-1.2))/(2*1.2);return Math.hypot(i,s)}trailDistance(t,e){const n=this._tmpT||(this._tmpT={d:99,target:NaN});return this._trail(t,e,n),n.d}forestDensity(t,e){const n=this.bid;if(this.biome.rail){const a=hr(e,this._bo2||(this._bo2={w:{}})).w,c=Math.abs(this._cs(0,e).c-t),l=a.woods*.92+a.town*(c<17||c>66?.6:.04)+a.park*.24+a.shore*.12*(c<14?2.5:1)+a.marsh*.04+a.causeway*.08+a.pond*.55;return Gt(l*(.75+.6*this.nForest.fbm(t/110,e/110,2)),0,1)}if(n==="redwood")return Gt(.98+.7*this.nForest.fbm(t/140,e/140,3),.25,1);if(n==="canyon")return Gt(.22+.55*this.nForest.fbm(t/90,e/90,3),0,.5)*(1-.8*It(.2,.7,this.rockBase(t,e)));if(n==="coast"){const a=t-this.coastX(e);return Gt(.24+.6*this.nForest.fbm(t/110,e/110,3),0,.55)*It(8,20,a)}const i=Gt(.78+1.1*this.nForest.fbm(t/120,e/120,3),0,1),s=this.macro(t,e);return(s>70?i*(1-It(70,125,s)*.92):i)*(1-.97*this.meadow(t,e,s))}colorMood(t,e){return Gt(.56+1*this.nColor.fbm(t/95+7,e/95,3),0,1)}speciesField(t,e){return{a:this.nSpecies.fbm(t/130,e/130,2),b:this.nSpecies.fbm(t/70+300,e/70-120,2)}}}function wo(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]}function Lh(r,t){const e=t.length;r.beginPath(),r.moveTo((t[0][0]+t[e-1][0])/2,(t[0][1]+t[e-1][1])/2);for(let n=0;n<e;n++){const i=t[n],s=t[(n+1)%e];r.quadraticCurveTo(i[0],i[1],(i[0]+s[0])/2,(i[1]+s[1])/2)}r.closePath()}function j1(r,t,e,n,i,s=.8){r.strokeStyle="rgba(40,40,40,0.38)",r.lineWidth=s,r.beginPath(),r.moveTo(-t*.5,0),r.lineTo(t*.47,0);for(let o=1;o<=e;o++){const a=.08+o/(e+1)*.8,c=-t*.5+a*t;for(const l of[-1,1])r.moveTo(c,0),r.lineTo(c+t*i*Math.cos(n),l*t*i*Math.sin(n)*(1-a*.35))}r.stroke()}function K1(r,t,e=.012){const n=[];for(let s=0;s<2;s++)for(let o=0;o<=44;o++){const a=s?1-o/44:o/44,c=Math.pow(Math.sin(Math.PI*Math.pow(a,.78)),.85)*(1-.25*a*a),l=e*Math.abs(Math.sin(a*34))*Math.min(1,a*6)*(1-a),h=(c*.36+l)*t*(s?1:-1);s===0&&o===44||s===1&&o===0||n.push([(a-.5)*t,h])}Lh(r,n)}function J1(r,t){const e=[];for(let s=0;s<2;s++)for(let o=0;o<=70;o++){const a=s?1-o/70:o/70,c=Math.pow(Math.sin(Math.PI*Math.pow(a,.7)),.8),l=.5+.5*Math.pow(Math.abs(Math.sin(Math.PI*(a*4.5+(s?.35:0)))),.55),h=c*l*.4*t*(s?1:-1);s===0&&o===70||s===1&&o===0||e.push([(a-.5)*t,h])}Lh(r,e)}function Z1(r,t){const e=[[0,.5,.62],[1,.45,.6],[-1,.45,.6],[2,.31,.55],[-2,.31,.55]],n=[],i=150;for(let s=0;s<i;s++){const o=-Math.PI+s/i*Math.PI*2;let a=.25;for(const[l,h,f]of e){let u=o-l;u=Math.atan2(Math.sin(u),Math.cos(u));const d=Math.max(0,1-u/f*(u/f));a=Math.max(a,.25+(h-.25)*Math.pow(d,.9))}a+=.014*Math.abs(Math.sin(o*13))*Math.max(0,(a-.27)*5);const c=Math.abs(Math.atan2(Math.sin(o-Math.PI),Math.cos(o-Math.PI)));c<.3&&(a*=.7+.3*(c/.3)),n.push([Math.cos(o)*a*t*.95+t*.03,Math.sin(o)*a*t*.95])}Lh(r,n)}function Yl(r,t,e,n=!0){if(t==="maple"?Z1(r,e):t==="oak"?J1(r,e):K1(r,e),r.fill(),!!n)if(t==="maple"){r.strokeStyle="rgba(40,40,40,0.4)",r.lineWidth=.9,r.beginPath();for(const i of[0,.95,-.95,1.95,-1.95])r.moveTo(-e*.02,0),r.lineTo(Math.cos(i)*e*(Math.abs(i)>1.5?.2:.38),Math.sin(i)*e*(Math.abs(i)>1.5?.2:.38));r.moveTo(-e*.02,0),r.lineTo(-e*.2,0),r.stroke()}else j1(r,e,t==="oak"?5:7,t==="oak"?.9:.75,t==="oak"?.17:.2)}function $d(r,t,e,n=190){const i=r.getImageData(0,0,t,e),s=i.data;for(let o=0;o<s.length;o+=4)s[o+3]<12&&(s[o]=s[o+1]=s[o+2]=n);r.putImageData(i,0,0)}function To(r,{srgb:t=!0,repeat:e=!1,aniso:n=4}={}){return r.colorSpace=t?se:Zn,r.anisotropy=n,r.generateMipmaps=!0,r.minFilter=Qn,e&&(r.wrapS=r.wrapT=Di),r.needsUpdate=!0,r}function Yd(r,t=2,e=!1){const n=r.width,i=r.height,s=r.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,n,i).data,o=new Float32Array(n*i);for(let f=0;f<n*i;f++){const u=(s[f*4]*.3+s[f*4+1]*.5+s[f*4+2]*.2)/255;o[f]=e?1-u:u}const[a,c]=wo(n,i),l=c.createImageData(n,i),h=l.data;for(let f=0;f<i;f++)for(let u=0;u<n;u++){const d=(u-1+n)%n,m=(u+1)%n,x=(f-1+i)%i,g=(f+1)%i,p=(o[f*n+m]-o[f*n+d])*t,_=(o[g*n+u]-o[x*n+u])*t,y=1/Math.hypot(p,_,1),v=(f*n+u)*4;h[v]=(-p*y*.5+.5)*255,h[v+1]=(_*y*.5+.5)*255,h[v+2]=(y*.5+.5)*255,h[v+3]=255}return c.putImageData(l,0,0),To(new zi(a),{srgb:!1,repeat:!0,aniso:8})}function Oc({size:r=256,leaves:t=170,maple:e=!1,seed:n=5,needles:i=!1,shapes:s=null}={}){s=s||(e?["maple"]:["ovate","oak","ovate"]);const o=r;r=256;const[a,c]=wo(o,o),l=Nn(n);c.clearRect(0,0,o,o),c.setTransform(o/256,0,0,o/256,0,0);const h=r/2,f=r/2,u=r*.46;if(i)for(let d=0;d<70;d++){const m=l()*Math.PI*2,x=Math.sqrt(l())*u*.9,g=h+Math.cos(m)*x,p=f+Math.sin(m)*x*.9,_=(l()-.5)*2.4-Math.PI/2+Math.atan2(p-f,g-h)*.4,y=36+l()*40,v=90+l()*150;c.strokeStyle=`rgb(${v},${v},${v})`,c.lineWidth=1.2;for(let E=0;E<14;E++){const T=E/13,w=g+Math.cos(_)*y*T,S=p+Math.sin(_)*y*T,b=(1-T)*12+4;c.beginPath(),c.moveTo(w,S),c.lineTo(w+Math.cos(_+1.1)*b,S+Math.sin(_+1.1)*b),c.stroke(),c.beginPath(),c.moveTo(w,S),c.lineTo(w+Math.cos(_-1.1)*b,S+Math.sin(_-1.1)*b),c.stroke()}c.lineWidth=1.6,c.beginPath(),c.moveTo(g,p),c.lineTo(g+Math.cos(_)*y,p+Math.sin(_)*y),c.stroke()}else for(let d=0;d<t;d++){const m=l()*Math.PI*2,x=Math.pow(l(),.6)*u*(.78+.22*Math.sin(m*3+n)),g=h+Math.cos(m)*x,p=f+Math.sin(m)*x*.92,_=(e?34:28)+l()*16,y=d/t,v=Math.floor(110+y*100+l()*45);c.save(),c.translate(g,p),c.rotate(l()*Math.PI*2),c.fillStyle=`rgb(${v},${v},${v})`,Yl(c,s[l()*s.length|0],_),c.restore()}return c.setTransform(1,0,0,1,0,0),$d(c,o,o),To(new zi(a),{aniso:8})}function qr({base:r=[88,72,60],dark:t=[40,32,28],birch:e=!1,seed:n=3}={}){const[o,a]=wo(128,256),c=Nn(n);if(a.fillStyle=e?"rgb(226,222,212)":`rgb(${r})`,a.fillRect(0,0,128,256),e){for(let l=0;l<46;l++){const h=c()*256,f=6+c()*34,u=c()*128;a.fillStyle=`rgba(${28+c()*30},${26+c()*24},${24+c()*20},${.55+c()*.4})`;for(const d of[-128,0,128])a.fillRect(u+d,h,f,2+c()*5)}for(let l=0;l<40;l++)a.fillStyle=`rgba(150,140,120,${.1+c()*.18})`,a.fillRect(c()*128,c()*256,1+c()*3,6+c()*30)}else{for(let l=0;l<90;l++){const h=c()*128,f=1.5+c()*4,u=2+c()*4,d=c()*6,m=.25+c()*.5;a.strokeStyle=`rgba(${t[0]},${t[1]},${t[2]},${m})`,a.lineWidth=f;for(const x of[-128,0,128]){a.beginPath();for(let g=0;g<=256;g+=8){const p=h+x+Math.sin(g*.05+d)*u;g===0?a.moveTo(p,g):a.lineTo(p,g)}a.stroke()}}for(let l=0;l<200;l++){const h=70+c()*60;a.fillStyle=`rgba(${h+40},${h+30},${h+20},${.05+c()*.08})`,a.fillRect(c()*128,c()*256,1+c()*3,3+c()*18)}}return To(new zi(o),{repeat:!0,aniso:4})}function Q1({size:r=512,seed:t=11}={}){const e=r/512,[n,i]=wo(r,r),s=Nn(t);i.fillStyle="rgb(70,46,27)",i.fillRect(0,0,r,r);const o=[[196,60,30],[220,96,30],[236,132,38],[240,170,52],[228,190,70],[236,150,44],[226,184,66],[160,80,36],[130,84,42],[180,46,36],[206,120,46],[118,104,44]],a=Math.round(2600*e*e);for(let c=0;c<a;c++){const l=s()*r,h=s()*r,f=(9+s()*16)*e,u=o[s()*o.length|0],d=.72+s()*.5,m=s()*Math.PI*2,x=s()<.35;for(const g of[-r,0,r])for(const p of[-r,0,r])l+g<-30||l+g>r+30||h+p<-30||h+p>r+30||(i.save(),i.translate(l+g,h+p),i.rotate(m),i.fillStyle="rgba(20,10,4,0.35)",i.save(),i.translate(1.6*e,2.2*e),Yl(i,"ovate",f*1.02,!1),i.restore(),i.fillStyle=`rgb(${Math.min(255,u[0]*d)},${Math.min(255,u[1]*d)},${Math.min(255,u[2]*d)})`,Yl(i,x?"maple":s()<.3?"oak":"ovate",f,!1),i.restore())}i.strokeStyle="rgba(50,36,26,0.55)",i.lineWidth=1.4*e;for(let c=0;c<70*e*e;c++){const l=s()*r,h=s()*r,f=s()*Math.PI,u=(12+s()*34)*e;i.beginPath(),i.moveTo(l,h),i.lineTo(l+Math.cos(f)*u,h+Math.sin(f)*u),i.stroke()}return To(new zi(n),{repeat:!0,aniso:8})}function tM({size:r=256,seed:t=9}={}){const e=Nn(t),[n,i]=wo(r,r);i.clearRect(0,0,r,r);const s=r/2,o=r-6;i.strokeStyle="rgb(200,200,200)",i.lineWidth=3,i.beginPath(),i.moveTo(s,o),i.quadraticCurveTo(s+8,r*.5,s-6,14),i.stroke();for(let a=0;a<26;a++){const c=a/26,l=o-c*(o-16),h=s+Math.sin(c*2.2)*6-c*4,f=(1-c*.85)*92+6;for(const u of[-1,1]){const d=150+e()*90;i.fillStyle=`rgb(${d},${d},${d})`,i.save(),i.translate(h,l),i.rotate(-Math.PI/2+u*(1.1-c*.45)),i.beginPath(),i.ellipse(f/2,0,f/2,4.2,0,0,Math.PI*2),i.fill(),i.restore()}}return $d(i,r,r,170),To(new zi(n),{aniso:4})}class eM{constructor(t,e={}){const n=Math.max(256,(e.tex||512)/2),i=Math.min(8,t.capabilities.getMaxAnisotropy());this.tex={leafy:Oc({seed:5,size:n}),maple:Oc({seed:8,maple:!0,leaves:120,size:n}),needle:Oc({seed:3,needles:!0,size:n}),fern:tM()},Object.values(this.tex).forEach(s=>s.anisotropy=i),this.foliage={leafy:this._foliage(this.tex.leafy),maple:this._foliage(this.tex.maple),needle:this._foliage(this.tex.needle,{back:.25}),fern:this._foliage(this.tex.fern,{wind:2.2,back:.5})},this.depth={};for(const s of Object.keys(this.foliage))this.depth[s]=new wd({depthPacking:cd,map:this.tex[s],alphaTest:.4});this.bark={dark:this._bark(qr({base:[138,116,98],dark:[70,56,46],seed:3})),smooth:this._bark(qr({base:[158,152,142],dark:[110,104,98],seed:7})),birch:this._bark(qr({birch:!0,seed:4})),red:this._bark(qr({base:[150,84,58],dark:[66,30,22],seed:21})),pine:this._bark(qr({base:[140,100,78],dark:[62,44,36],seed:12}))},Object.values(this.bark).forEach(s=>s.map.anisotropy=i),this.rock=new ie({vertexColors:!0,roughness:.9,metalness:0}),this.rock.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vRW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vRW;
        float rh(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        float rn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(rh(i), rh(i + vec3(1,0,0)), f.x), mix(rh(i + vec3(0,1,0)), rh(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(rh(i + vec3(0,0,1)), rh(i + vec3(1,0,1)), f.x), mix(rh(i + vec3(0,1,1)), rh(i + vec3(1,1,1)), f.x), f.y), f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
          float n1 = rn(vRW * 1.3), n2 = rn(vRW * 5.0), n3 = rn(vRW * 17.0);
          diffuseColor.rgb *= 0.62 + 0.5 * n1 + 0.22 * n2 + 0.16 * n3;
          diffuseColor.rgb *= 1.0 - 0.25 * smoothstep(0.55, 0.8, rn(vec3(vRW.x * 3.0, vRW.y * 0.4, vRW.z * 3.0)));
          float lich = smoothstep(0.62, 0.8, rn(vRW * 2.2 + 7.0)) * smoothstep(0.2, 0.9, vNormal.y + 0.4);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.38, 0.42, 0.2) * (0.7 + 0.5 * n3), lich * 0.55);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          vec3 gq = vec3(rn(vRW * 9.0 + 1.0), rn(vRW * 9.0 + 2.0), rn(vRW * 9.0 + 3.0)) - 0.5;
          normal = normalize(normal + gq * 0.55);`)}}applyScan(t){if(!t)return;const e=(n,i)=>new ie({map:n.d,normalMap:n.n,vertexColors:!0,roughness:.92,metalness:0,color:new At().setScalar(i)});if(t.fern&&!this.scanFern&&(this.scanFern=this._foliage(t.fern,{wind:1.6,back:.5}),this.scanFern.alphaTest=0,this.scanFern.alphaToCoverage=!1),t.stump&&!this.scanStump&&(this.scanStump=e(t.stump,1.5)),t.log&&!this.scanLog&&(this.scanLog=e(t.log,1.9)),t.crags&&!this.scanCrag&&(this.scanCrag=t.crags.map(n=>e(n,1.35))),t.bark&&!this._scanned)for(const[n,i,s]of[["dark",t.bark.broad,1.55],["smooth",t.bark.broad,1.9],["red",t.bark.conifer,1.7],["pine",t.bark.conifer,1.5]]){const o=this.bark[n];o.map=i.d,o.normalMap=i.n,o.normalScale.set(1.4,1.4),o.color.setScalar(s),o.needsUpdate=!0}t.rocks&&!this.scanRock&&(this.scanRock=t.rocks.map((n,i)=>new ie({map:n.d,normalMap:n.n,vertexColors:!0,roughness:.92,metalness:0,color:new At().setScalar(i?2.4:1.3)}))),this._scanned=!0}_bark(t){const e=new ie({map:t,vertexColors:!0,roughness:.95,metalness:0,normalMap:Yd(t.image,4.5),normalScale:new nt(1.6,1.6)});return e.onBeforeCompile=n=>{n.uniforms.uWet=Pt.uWet,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uWet;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= mix(1.0, 0.62, uWet);`)},e}_foliage(t,{wind:e=1,back:n=1}={}){const i=new ie({map:t,vertexColors:!0,side:Ye,roughness:.78,metalness:0,alphaTest:.38,alphaToCoverage:!0});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,{uTime:Pt.uTime,uWind:Pt.uWind,uSunDirView:Pt.uSunDirView,uSunColor:Pt.uSunColor,uLeafSat:Pt.uLeafSat,uLeafLight:Pt.uLeafLight,uWet:Pt.uWet}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            vec3 iP = vec3(instanceMatrix[3]);
          #else
            vec3 iP = vec3(0.0);
          #endif
          float ph = dot(iP.xz, vec2(0.11, 0.07));
          float hh = max(position.y, 0.0);
          float gust = 0.65 + 0.35 * sin(uTime * 0.31 + iP.x * 0.02 + iP.z * 0.013);
          float sway = (sin(uTime * 1.1 + ph) + 0.5 * sin(uTime * 2.3 + ph * 1.7)) * 0.0012 * uWind * ${e.toFixed(2)} * gust;
          transformed.x += sway * hh * hh;
          transformed.z += sway * 0.6 * hh * hh;
          transformed += vec3(sin(uTime * 3.1 + position.x * 5.0 + ph), sin(uTime * 2.7 + position.y * 4.0 + ph * 1.3), cos(uTime * 3.3 + position.z * 5.0 + ph)) * 0.035 * uWind * gust;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform vec3 uSunColor; uniform float uLeafSat; uniform float uLeafLight; uniform float uWet;`).replace("#include <color_fragment>",`#include <color_fragment>
          float lumL = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
          diffuseColor.rgb = mix(vec3(lumL), diffuseColor.rgb, uLeafSat * (1.0 + 0.12 * uWet)) * uLeafLight * mix(1.0, 0.8, uWet);`).replace("#include <opaque_fragment>",`
          vec3 vdir = normalize(vViewPosition);
          float backL = pow(clamp(-dot(vdir, uSunDirView), 0.0, 1.0), 2.2);
          vec3 trans = diffuseColor.rgb * uSunColor * backL * (0.55 + 1.6 * lumL) * ${(.9*n).toFixed(2)};
          outgoingLight += trans;
          #include <opaque_fragment>`)},i}}const As={maple:{key:"maple",tex:"maple",bark:"dark",type:"round",height:[16,22],trunkR:[.26,.38],trunkFrac:.44,limbs:[6,9],limbAngle:[.65,1.05],limbLen:[.36,.5],tropism:.32,cluster:{size:3.1,count:190,flat:.1},tRange:[.1,.62],tJitter:.07,variants:3,weight:1,light:1},oak:{key:"oak",tex:"leafy",bark:"dark",type:"round",height:[17,24],trunkR:[.34,.5],trunkFrac:.4,limbs:[6,8],limbAngle:[.95,1.4],limbLen:[.42,.62],tropism:.1,cluster:{size:3.3,count:200,flat:.15},tRange:[.22,.46],tJitter:.06,variants:2,weight:.65,light:.95},beech:{key:"beech",tex:"leafy",bark:"smooth",type:"round",height:[15,20],trunkR:[.24,.34],trunkFrac:.4,limbs:[6,8],limbAngle:[.75,1.25],limbLen:[.4,.58],tropism:0,cluster:{size:2.9,count:190,flat:.2},tRange:[.5,.64],tJitter:.05,variants:2,weight:.55,light:1},birch:{key:"birch",tex:"leafy",bark:"birch",type:"narrow",height:[11,16],trunkR:[.1,.17],trunkFrac:.42,limbs:[6,9],limbAngle:[.4,.8],limbLen:[.22,.34],tropism:-.12,cluster:{size:2.1,count:120,flat:.1},tRange:[.66,.8],tJitter:.04,variants:2,weight:.35,light:1.1},pine:{key:"pine",tex:"needle",bark:"pine",type:"conifer",height:[19,28],trunkR:[.3,.45],trunkFrac:.3,limbs:[0,0],limbAngle:[1.35,1.55],limbLen:[.28,.34],tropism:-.05,cluster:{size:3,count:150,flat:.75},tRange:[.97,1],tJitter:0,variants:2,weight:.18,light:.75,fixedColor:[.12,.28,.1]}};As.redwood={key:"redwood",tex:"needle",bark:"red",type:"conifer",height:[58,82],trunkR:[1.5,2.6],trunkFrac:.52,limbs:[0,0],limbAngle:[1.35,1.55],limbLen:[.07,.1],tropism:-.05,cluster:{size:5.2,count:230,flat:.7},tRange:[.97,1],tJitter:0,variants:3,weight:1,light:.8,fixedColor:[.1,.25,.09]};As.fir={key:"fir",tex:"needle",bark:"pine",type:"conifer",height:[30,42],trunkR:[.5,.8],trunkFrac:.3,limbs:[0,0],limbAngle:[1.35,1.55],limbLen:[.2,.26],tropism:-.05,cluster:{size:3.4,count:170,flat:.75},tRange:[.97,1],tJitter:0,variants:2,weight:.3,light:.8,fixedColor:[.11,.27,.1]};As.tanoak={key:"tanoak",tex:"leafy",bark:"dark",type:"round",height:[11,16],trunkR:[.2,.3],trunkFrac:.4,limbs:[6,8],limbAngle:[.8,1.2],limbLen:[.4,.56],tropism:.05,cluster:{size:2.8,count:150,flat:.15},tRange:[.97,1],tJitter:0,variants:2,weight:.4,light:.9,fixedColor:[.16,.32,.1]};As.juniper={key:"juniper",tex:"needle",bark:"dark",type:"round",height:[4,7],trunkR:[.12,.22],trunkFrac:.28,limbs:[5,7],limbAngle:[.9,1.35],limbLen:[.4,.62],tropism:.1,cluster:{size:1.7,count:120,flat:.2},tRange:[.97,1],tJitter:0,variants:3,weight:1,light:1,fixedColor:[.2,.31,.16]};As.cottonwood={key:"cottonwood",tex:"leafy",bark:"smooth",type:"round",height:[10,15],trunkR:[.25,.4],trunkFrac:.4,limbs:[6,8],limbAngle:[.7,1.15],limbLen:[.4,.56],tropism:.05,cluster:{size:2.8,count:150,flat:.15},tRange:[.72,.96],tJitter:.06,variants:2,weight:.25,light:1};As.cypress={key:"cypress",tex:"needle",bark:"dark",type:"round",height:[6,11],trunkR:[.2,.35],trunkFrac:.3,limbs:[6,8],limbAngle:[1.2,1.5],limbLen:[.45,.68],tropism:0,cluster:{size:2.4,count:130,flat:.3},tRange:[.97,1],tJitter:0,variants:3,weight:1,light:.9,fixedColor:[.13,.25,.12]};class Ar{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[],this.v=0}vert(t,e,n,i,s,o,a,c,l=1,h=1,f=1){return this.p.push(t,e,n),this.n.push(i,s,o),this.uv.push(a,c),this.c.push(l,h,f),this.v++}tri(t,e,n){this.i.push(t,e,n)}tube(t,e,n,i=.5,s=null){const o=t.length,a=new P,c=new P,l=new P;a.subVectors(t[1],t[0]).normalize(),c.set(1,0,0),Math.abs(a.x)>.9&&c.set(0,0,1),c.addScaledVector(a,-c.dot(a)).normalize();let h=0;const f=this.v;for(let d=0;d<o;d++){d>0&&(h+=t[d].distanceTo(t[d-1]));const m=t[Math.max(0,d-1)],x=t[Math.min(o-1,d+1)];a.subVectors(x,m).normalize(),c.addScaledVector(a,-c.dot(a)).normalize(),l.crossVectors(a,c);const g=s?s(d/(o-1)):[1,1,1];for(let p=0;p<=n;p++){const _=p/n*Math.PI*2,y=Math.cos(_),v=Math.sin(_),E=c.x*y+l.x*v,T=c.y*y+l.y*v,w=c.z*y+l.z*v;this.vert(t[d].x+E*e[d],t[d].y+T*e[d],t[d].z+w*e[d],E,T,w,p/n,h*i,g[0],g[1],g[2])}}const u=n+1;for(let d=0;d<o-1;d++)for(let m=0;m<n;m++){const x=f+d*u+m,g=x+1,p=x+u,_=p+1;this.tri(x,g,p),this.tri(g,_,p)}}quad(t,e,n,i,s,o,a,c,l,h,f,u,d,m=!1){const x=m?1:0,g=m?0:1,p=this.vert(t-i-a,e-s-c,n-o-l,h,f,u,x,0,d[0],d[1],d[2]),_=this.vert(t+i-a,e+s-c,n+o-l,h,f,u,g,0,d[0],d[1],d[2]),y=this.vert(t+i+a,e+s+c,n+o+l,h,f,u,g,1,d[0],d[1],d[2]),v=this.vert(t-i+a,e-s+c,n-o+l,h,f,u,x,1,d[0],d[1],d[2]);this.tri(p,_,y),this.tri(p,y,v)}build(){const t=new xe;return t.setAttribute("position",new Xt(this.p,3)),t.setAttribute("normal",new Xt(this.n,3)),t.setAttribute("uv",new Xt(this.uv,2)),t.setAttribute("color",new Xt(this.c,3)),t.setIndex(this.v>65535?new hh(this.i,1):new lh(this.i,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}const Qe=(r=0,t=0,e=0)=>new P(r,t,e),$r=(r,[t,e])=>t+(e-t)*r(),nM={dark:r=>{const t=.78+.3*Math.min(1,r*4);return[t,t*(.96+.04*r),.9*t]},smooth:r=>{const t=.85+.25*Math.min(1,r*3);return[t,t*.99,.94*t]},birch:r=>{const t=.78+.3*Math.min(1,r*3);return[t,t,t*.97]},red:r=>{const t=.85+.25*Math.min(1,r*3);return[t,.85*t,.8*t]},pine:r=>{const t=.8+.3*Math.min(1,r*3);return[t,.9*t,.85*t]}};function iM(r,t,e=0){const n=Nn(t),i=new Ar,s=new Ar,o=$r(n,r.height),a=$r(n,r.trunkR),c=o*r.trunkFrac,l=e===0?8:5,h=3,f=nM[r.bark],u=[],d=Qe(0,c+(o-c)*(r.type==="conifer"?.5:.52),0);let m=o*(r.type==="narrow"||r.type==="conifer"?.2:.3);const x=(A,U)=>(A.x+=(n()-.5)*U,A.y+=(n()-.5)*U*.5,A.z+=(n()-.5)*U,A.normalize());function g(A,U,I,N,O,k,F,z,W,J){const ct=[A.clone()],lt=[N],Nt=A.clone(),q=U.clone();for(let Z=1;Z<=k;Z++)x(q,.22+.1*z),q.y+=J/k,q.normalize(),Nt.addScaledVector(q,I/k),ct.push(Nt.clone()),lt.push(N+(O-N)*(Z/k));i.tube(ct,lt,F,.6,f);for(let Z=Math.ceil(k*.5);Z<=k;Z++)u.push({p:ct[Z].clone(),w:z});if(z<W){const Z=z===1&&e===0?3:2;for(let G=0;G<Z;G++){const j=.3+.65*n(),ot=Math.min(k-1,Math.floor(j*k)),pt=ct[ot],ut=ct[ot+1],vt=pt.clone().lerp(ut,j*k-ot),Q=ut.clone().sub(pt).normalize(),it=Qe(n()-.5,n()-.5,n()-.5).cross(Q).normalize(),D=.5+n()*.7,Mt=Q.clone().applyAxisAngle(it,D),rt=lt[ot]*.6;g(vt,Mt,I*(.45+.3*n()),Math.max(.012,rt),.008,2,h,z+1,W,J*.8)}}}const p=f;if(r.type==="conifer"){const A=[],U=[],I=e===0?12:6;for(let z=0;z<=I;z++){const W=z/I;A.push(Qe((n()-.5)*.08*W*o*.1,W*o,(n()-.5)*.08*W*o*.1)),U.push(a*(z===0?1.5:z===1?1.15:1)*Math.pow(1-W,.9)+.02)}i.tube(A,U,l,r.bark==="red"?1/(2*Math.PI*a):.5,p);const N=c*1.1,O=o*r.limbLen[1],k=e===0?1:2;let F=0;for(let z=N;z<o*.97;z+=k*(.8+.4*n()),F++){const W=(z-N)/(o-N),J=e===0?3:2;for(let ct=0;ct<J;ct++){const lt=F*2.4+ct/J*Math.PI*2+n()*.5,Nt=O*Math.pow(1-W,.85)*(.65+.5*n())+.5,q=Qe(Math.cos(lt),.18+.1*n()-.1*W,Math.sin(lt)).normalize(),Z=Qe(0,z,0);g(Z,q,Nt,Math.max(.025,a*.16*(1-W)),.01,3,h,2,2,r.tropism)}}m=O*.9}else{const A=[],U=[],I=e===0?10:6,N=o*(r.type==="narrow"?.95:.88);let O=0,k=0;const F=Qe(n()-.5,0,n()-.5).multiplyScalar(.5);for(let W=0;W<=I;W++){const J=W/I;O+=F.x*.12+(n()-.5)*.12,k+=F.z*.12+(n()-.5)*.12,A.push(Qe(O,J*N,k)),U.push(a*(W===0?1.55:W===1?1.18:1)*(1-J*.78)+.03)}i.tube(A,U,l,.5,p);const z=Math.round($r(n,r.limbs)*(e===0?1:.75));for(let W=0;W<z;W++){const J=.55+.4*(W/z)+(n()-.5)*.06,ct=Math.min(I-1,Math.floor(J*I)),lt=A[ct].clone().lerp(A[ct+1],J*I-ct),Nt=W*2.399+n()*.6,q=$r(n,r.limbAngle)*(.85+.3*(1-J)),Z=Qe(Math.sin(q)*Math.cos(Nt),Math.cos(q),Math.sin(q)*Math.sin(Nt)),G=r.type==="narrow"?1-.55*(J-.5):Math.sin(Math.min(1,J+.12)*Math.PI*.85)+.25,j=o*$r(n,r.limbLen)*(.55+.6*G);g(lt,Z,j,U[ct]*.52,.02,e===0?4:3,h+1,1,e===0?2:1,r.tropism)}for(let W=Math.floor(I*.6);W<=I;W++)u.push({p:A[W].clone(),w:1});m=Math.max(m,o*r.limbLen[1]*.9)}const _=e===0?1:.34,y=e===0?1:1.72,v=Math.round(r.cluster.count*_),E=r.cluster.size*y*(.9+.2*n()),T=Qe(),w=Qe(),S=Qe(),b=Qe(),M=Qe();for(let A=u.length-1;A>0;A--){const U=n()*(A+1)|0;[u[A],u[U]]=[u[U],u[A]]}u.length===0&&u.push({p:d.clone(),w:1});for(let A=0;A<v;A++){const U=u[A%u.length],I=E*(r.type==="conifer"?.35:.55),N=U.p.clone().add(Qe((n()-.5)*I,(n()-.4)*I*.8,(n()-.5)*I));T.copy(N).sub(d);const O=T.length(),k=Math.min(1,O/(m*1.05));T.normalize(),w.copy(T).multiplyScalar(.8).add(Qe(0,.55,0)).normalize(),M.set(n()-.5,n()-.5,n()-.5).normalize(),M.lerp(Qe(0,1,0),r.cluster.flat).normalize(),S.set(n()-.5,n()-.5,n()-.5).cross(M).normalize(),b.crossVectors(M,S).normalize();const F=E*(.75+.5*n())*.5,z=.38+.8*Math.pow(k,.8),W=n()-.5,J=[z*(1+W*.22),z*(1+W*-.28+(n()-.5)*.12),z*(1+(n()-.5)*.1)];s.quad(N.x,N.y,N.z,S.x*F,S.y*F,S.z*F,b.x*F,b.y*F,b.z*F,w.x,w.y,w.z,J,n()<.5),s.quad(N.x,N.y,N.z,M.x*F,M.y*F,M.z*F,b.x*F,b.y*F,b.z*F,w.x,w.y,w.z,J,n()<.5)}return{wood:i.build(),leaf:s.build(),height:o,trunkRadius:a,crownRadius:m}}function Ih(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,c=new xe;let l=0;for(let h=0;h<r.length;++h){const f=r[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const f=[];for(let u=0;u<r.length;++u){const d=r[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=r[u].attributes.position.count}c.setIndex(f)}for(const h in s){const f=gf(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);const m=gf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function gf(r){let t,e,n,i=-1,s=0;for(let l=0;l<r.length;++l){const h=r[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new ae(o,e,n);let c=0;for(let l=0;l<r.length;++l){const h=r[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){const x=h.getComponent(u,m);a.setComponent(u+f,m,x)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function xf(r,t){if(t===G0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Bl||t===ad){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Bl)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}const yn=(r=0,t=0,e=0)=>new P(r,t,e);function sM(r=1){const t=Nn(r),e=new Ar,n=8;for(let i=0;i<n;i++){const s=i/n*Math.PI*2+t()*.5,o=yn(Math.cos(s),0,Math.sin(s)),a=yn(-o.z,0,o.x),c=.7+t()*.35,l=.5+t()*.3,h=.34+t()*.12,f=[[0,0,.5],[c*.45,l,1],[c,l*.8-.1,.75]],u=[];f.forEach((d,m)=>{const x=o.clone().multiplyScalar(d[0]).add(yn(0,d[1],0)),g=h*d[2]*.5+.02,p=yn(0,1,0).addScaledVector(o,.3).normalize(),_=m/(f.length-1),y=.7+.5*_;u.push(e.vert(x.x-a.x*g,x.y,x.z-a.z*g,p.x,p.y,p.z,0,_,y,y,y)),u.push(e.vert(x.x+a.x*g,x.y,x.z+a.z*g,p.x,p.y,p.z,1,_,y,y,y))});for(let d=0;d<f.length-1;d++){const m=u[d*2],x=u[d*2+1],g=u[d*2+2],p=u[d*2+3];e.tri(m,x,p),e.tri(m,p,g)}}return e.build()}function rM(r=1,t=0){const e=Nn(r),n=new Ar,i=t===0?20:11,s=[];for(let c=0;c<4;c++){const l=yn((e()-.5)*.7,.9+e()*.5,(e()-.5)*.7);s.push(l),n.tube([yn(0,0,0),l.clone().multiplyScalar(.5),l],[.03,.022,.012],3,1,()=>[.5,.42,.35])}const o=yn(),a=yn();for(let c=0;c<i;c++){const l=s[c%s.length];o.set(l.x+(e()-.5)*.9,l.y*(.45+e()*.65),l.z+(e()-.5)*.9),a.set(o.x,o.y-.3,o.z).normalize().multiplyScalar(.7).add(yn(0,.6,0)).normalize();const h=yn(e()-.5,e()-.2,e()-.5).normalize(),f=yn(e()-.5,e()-.5,e()-.5).cross(h).normalize(),u=yn().crossVectors(h,f).normalize(),d=(.5+e()*.35)*(t===0?1:1.35)*.5,m=.6+.5*Math.min(1,o.length()/1.1),x=e()-.5,g=[m*(1+x*.2),m*(1-x*.25),m];n.quad(o.x,o.y,o.z,f.x*d,f.y*d,f.z*d,u.x*d,u.y*d,u.z*d,a.x,a.y,a.z,g,e()<.5),n.quad(o.x,o.y,o.z,h.x*d,h.y*d,h.z*d,u.x*d,u.y*d,u.z*d,a.x,a.y,a.z,g,e()<.5)}return n.build()}function vf(r=1,t=0){const e=Nn(r),n=new Sh(1,2),i=n.attributes.position,s=[e()*6,e()*6,e()*6,e()*6],o=new P;for(let l=0;l<i.count;l++){o.fromBufferAttribute(i,l);const h=1+.22*Math.sin(o.x*2.3+s[0])*Math.cos(o.z*2.1+s[1])+.12*Math.sin(o.y*4+o.x*3+s[2])+.05*Math.sin(o.x*9+o.z*8+s[3]);o.multiplyScalar(h),o.y*=.62-t*.38,o.x*=1+t*.25,i.setXYZ(l,o.x,o.y,o.z)}n.computeVertexNormals();const a=n.attributes.normal,c=new Float32Array(i.count*3);for(let l=0;l<i.count;l++){const h=Math.max(0,a.getY(l)),f=.3+.1*Math.sin(i.getX(l)*7+i.getZ(l)*5+s[1]),u=Math.pow(h,2.2)*(.55+.4*Math.sin(i.getX(l)*3+s[0]));c[l*3]=f*1.08*(1-u)+.2*u,c[l*3+1]=f*1*(1-u)+.28*u,c[l*3+2]=f*.82*(1-u)+.08*u}return n.setAttribute("color",new ae(c,3)),n.computeBoundingSphere(),n}function oM(r=1){const t=Nn(r),e=new Ar,n=3+t()*2.5,i=.18+t()*.12,s=[],o=[];for(let a=0;a<=6;a++){const c=a/6;s.push(yn(-n/2+c*n,i*.8+Math.sin(c*3+r)*.05,Math.sin(c*2.2+r)*.12)),o.push(i*(1-c*.25)*(a===0||a===6?.92:1))}return e.tube(s,o,7,.6,a=>[.55+.1*a,.58+.15*a,.5+.12*a]),e.build()}const Js=[[0,[.46,.05,.04]],[.16,[.76,.12,.06]],[.34,[.93,.33,.06]],[.52,[.98,.55,.09]],[.7,[.98,.74,.16]],[.84,[.82,.76,.17]],[.93,[.52,.64,.15]],[1,[.25,.44,.12]]];function sr(r,t=new At){r=Math.min(1,Math.max(0,r));for(let e=1;e<Js.length;e++)if(r<=Js[e][0]){const[n,i]=Js[e-1],[s,o]=Js[e],a=(r-n)/(s-n);return t.setRGB(i[0]+(o[0]-i[0])*a,i[1]+(o[1]-i[1])*a,i[2]+(o[2]-i[2])*a,se)}return t.setRGB(...Js[Js.length-1][1],se)}const ca=new At,aM=Yt.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN = mix(mapN, texture2D(uTrailNor, vNormalMapUv * uTrailRep).xyz * 2.0 - 1.0, trailNK); mapN.xy *= normalScale * mix(nmK, 1.0, trailNK);")+`
  { // relief you can see under the wheel: grain, pebbles and the worn groove down the trail, as real bumps that catch the light
    float nearK = trailK * (1.0 - smoothstep(14.0, 34.0, length(vViewPosition)));
    if (nearK > 0.01) {
      vec2 dH = vec2(dFdx(reliefH), dFdy(reliefH)) * nearK;
      vec3 sX = dFdx(-vViewPosition), sY = dFdy(-vViewPosition);
      vec3 r1 = cross(sY, normal), r2 = cross(normal, sX); float det = dot(sX, r1);
      normal = normalize(abs(det) * normal - sign(det) * (dH.x * r1 + dH.y * r2));
    }
    normal = normalize(mix(normal, nonPerturbedNormal, pud));   // standing water lies flat
  }`,cM=Yt.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","");class lM{constructor(t,e,n={},i=null){this.field=t;const s=Q1({size:n.tex||512});s.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),this.groundMat=new ie({map:s,vertexColors:!0,roughness:.96,metalness:0,normalMap:Yd(s.image,3.2),normalScale:new nt(1.3,1.3)}),lr.add(this.groundMat,1);const o=i&&i.floor&&i.trail?i:null;o&&(this.groundMat.map=o.floor.d,this.groundMat.normalMap=o.floor.n,this.groundMat.normalScale.set(1.15,1.15));const a=new Ia(new Uint8Array([255,255,255,255]),1,1);a.needsUpdate=!0;const c=new Ia(new Uint8Array([128,128,255,255]),1,1);c.needsUpdate=!0;const l=t.biome,h=l.ground,f=m=>new At().setRGB(m[0],m[1],m[2],se),u=f(h.dirt),d=(h.st||[[1,1,1],[1,1,1],[1,1,1],[1,1,1],[1,1,1]]).map(f);this.groundMat.onBeforeCompile=m=>{m.uniforms.uWet=Pt.uWet,m.uniforms.uScan={value:o?1:0},m.uniforms.uFloorGain={value:o?o.floorGain:1},m.uniforms.uTrailGain={value:o?o.trailGain:1},m.uniforms.uTrailMap={value:o?o.trail.d:a},m.uniforms.uTrailNor={value:o?o.trail.n:c},m.uniforms.uRockMap={value:o&&o.rock||a},m.uniforms.uSandMap={value:i&&i.sand||a},m.uniforms.uMudMap={value:i&&i.mud||a},m.uniforms.uSandScan={value:i&&i.sand?1:0},m.uniforms.uMudScan={value:i&&i.mud?1:0},m.uniforms.uRockScan={value:o&&o.rock?1:0},m.uniforms.uTrailRep={value:1},m.uniforms.uDirt={value:u},m.uniforms.uGround={value:f(h.base)},m.uniforms.uLitter={value:h.litter},m.uniforms.uStrata={value:h.strata},m.uniforms.uRoad={value:h.road},m.uniforms.uSand={value:h.sand},m.uniforms.uRoadHalf={value:(l.roadHalf||3.9)-(h.dash?.12:.35)},m.uniforms.uDash={value:h.dash||0},m.uniforms.uSt={value:d},m.uniforms.uWaterY={value:St.waterLevel},m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 mask;
attribute vec4 aux;
varying vec4 vMask;
varying vec4 vAux;
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMask = mask; vAux = aux; vW = (modelMatrix * vec4(position, 1.0)).xyz;`),m.fragmentShader=m.fragmentShader.replace("#include <normal_fragment_maps>",aM).replace("#include <lights_fragment_maps>",cM).replace("#include <common>",`#include <common>
          varying vec4 vMask; varying vec4 vAux; varying vec3 vW;
          uniform float uScan, uFloorGain, uTrailGain, uRockScan, uTrailRep; uniform sampler2D uTrailMap, uTrailNor, uRockMap, uSandMap, uMudMap; uniform float uSandScan, uMudScan;
          uniform float uWet; uniform vec3 uDirt; uniform vec3 uGround; uniform float uLitter, uStrata, uRoad, uSand, uWaterY, uRoadHalf, uDash; uniform vec3 uSt[5];
          float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
            return mix(mix(h21(i), h21(i+vec2(1.0,0.0)), f.x), mix(h21(i+vec2(0.0,1.0)), h21(i+vec2(1.0,1.0)), f.x), f.y); }
          vec3 stCol(float i){ float h = h21(vec2(i, 3.7)) * 4.999; int k = int(floor(h));
            vec3 c = uSt[0]; if (k == 1) c = uSt[1]; else if (k == 2) c = uSt[2]; else if (k == 3) c = uSt[3]; else if (k == 4) c = uSt[4]; return c; }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.18, smoothstep(0.3, 0.8, vAux.w) * step(0.5, vn(vW.xz * 0.9) + 0.25));
roughnessFactor = mix(roughnessFactor, mix(0.5, 0.3, onRoadK), 0.75 * smoothstep(0.3, 1.0, uWet) * flatK);
roughnessFactor = mix(roughnessFactor, 0.03, pud);`).replace("#include <map_fragment>",`#include <map_fragment>
          vec3 tex = diffuseColor.rgb;
          float trailNK = 0.0; vec3 trailTex = texture2D(uTrailMap, vMapUv * uTrailRep).rgb;
          float onRoadK = 0.0, pud = 0.0, reliefH = 0.0, trailK = 0.0, flatK = 1.0 - smoothstep(0.05, 0.35, vMask.w);
          float nmK = max(uLitter, uScan) * (1.0 - smoothstep(0.0, 0.4, vAux.x)) * (1.0 - 0.6 * vMask.x) * (1.0 - uRoad * (1.0 - smoothstep(3.4, 3.9, abs(vAux.y * vAux.z))));
          float tl = dot(tex, vec3(0.3, 0.5, 0.2));
          diffuseColor.rgb = mix(uGround * (0.5 + 1.2 * tl) * (0.85 + 0.3 * vn(vW.xz * 0.35)), tex, uLitter);
          if (uScan > 0.5) diffuseColor.rgb = tex * uFloorGain * (0.88 + 0.24 * vn(vW.xz * 0.07));   // the scanned forest floor, with slow patchiness so the tiling does not show
          // open fields: green and straw-yellow grass, never leaf litter
          float gr = vAux.x;
          if (gr > 0.003) {
            vec2 gp = vW.xz;
            float pat = vn(gp * 0.045 + 3.0) * 0.65 + vn(gp * 0.19) * 0.35;
            vec3 gGreen = vec3(0.06, 0.14, 0.025), gYel = vec3(0.34, 0.26, 0.08);
            vec3 gc = mix(gGreen, gYel, smoothstep(0.45, 0.72, pat));
            float blade = vn(vec2(gp.x * 9.0, gp.y * 2.2) + vn(gp * 3.0) * 3.0) * 0.55 + vn(gp * 11.0) * 0.45;
            gc *= 0.62 + 0.75 * blade;
            gc = mix(gc, gc * vec3(1.15, 1.05, 0.7), smoothstep(0.5, 0.9, vn(gp * 0.8)) * 0.5);
            diffuseColor.rgb = mix(diffuseColor.rgb, gc, smoothstep(0.0, 0.5, gr));
          }
          float gl = dot(diffuseColor.rgb, vec3(0.3, 0.5, 0.2));
          vec3 dirtCol = uDirt * (0.6 + 1.1 * gl);
          { // packed earth: fine grain, tiny pebbles and the odd darker scuff, so the trail has detail right under the wheel
            float dg = 0.7 + 0.55 * vn(vW.xz * 6.5) + 0.35 * vn(vW.xz * 21.0) + 0.2 * vn(vW.xz * 47.0);
            float peb = smoothstep(0.80, 0.9, vn(vW.xz * 13.0 + 4.0));
            dirtCol = dirtCol * dg * (1.0 - 0.18 * smoothstep(0.6, 0.9, vn(vW.xz * 2.1))) + vec3(0.07, 0.065, 0.055) * peb;
          }
          if (uScan > 0.5) dirtCol = mix(dirtCol, trailTex * uTrailGain * (0.9 + 0.2 * vn(vW.xz * 0.6)), 0.85 * (1.0 - uRoad));   // scanned trail dirt
          if (uLitter > 0.5 && uScan < 0.5) diffuseColor.rgb *= mix(1.3, 1.0, smoothstep(0.0, 0.5, vAux.x));
          // beach sand at and under the waterline
          if (uSand > 0.5) {
            float sh = vW.y - uWaterY;
            float sandM = 1.0 - smoothstep(0.9, 2.6, sh);
            vec3 sand = vec3(0.7, 0.58, 0.36) * (0.8 + 0.4 * vn(vW.xz * 1.3));
            if (uSandScan > 0.5) sand *= clamp(texture2D(uSandMap, vMapUv * 0.8).rgb / vec3(0.231, 0.176, 0.109), 0.5, 1.7);   // scanned beach sand
            sand *= mix(0.62, 1.0, smoothstep(-0.2, 1.0, sh));
            diffuseColor.rgb = mix(diffuseColor.rgb, sand, sandM * (1.0 - smoothstep(0.1, 0.4, vMask.w)) * (1.0 - smoothstep(0.0, 0.5, vAux.x)));
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(dirtCol, diffuseColor.rgb, 0.16), vMask.x);
          // exposed stone on steep / high ground; sandstone strata in the desert and on the sea cliffs
          vec3 rockCol = vec3(0.43, 0.41, 0.38) * (0.7 + 0.55 * gl);
          if (uStrata > 0.5) {
            float hh = vW.y * 0.4 + 1.6 * vn(vW.xz * 0.011) + 0.3 * vn(vW.xz * 0.15);
            float bi = floor(hh), bf = fract(hh);
            vec3 sc = mix(stCol(bi), stCol(bi + 1.0), smoothstep(0.86, 1.0, bf));
            sc *= 0.78 + 0.45 * vn(vec2(vW.x + vW.z, vW.y * 7.0) * 1.1) + 0.2 * vn(vW.xz * 2.5);
            rockCol = sc * 1.1;
          }
          if (uRockScan > 0.5) { vec3 rt = texture2D(uRockMap, vMapUv * 0.55).rgb; rockCol *= clamp(rt / 0.16, 0.45, 1.9); }   // scanned rock face modulates the stone
          diffuseColor.rgb = mix(diffuseColor.rgb, rockCol, smoothstep(0.1, 0.5, vMask.w));
          // paved road with a yellow double centre line and white edge lines
          if (uRoad > 0.5) {
            float latM = vAux.y * vAux.z;
            float aw = fwidth(latM) + 0.003;
            float al = abs(latM);
            vec3 asp = vec3(0.034, 0.034, 0.037) * mix(vec3(1.0), vec3(4.1, 3.8, 3.3), uDash) * (0.8 + 0.5 * vn(vW.xz * 2.3) + 0.25 * vn(vW.xz * 11.0));
            float cl = uDash > 0.5 ? (1.0 - smoothstep(0.055 - aw, 0.055 + aw, al)) * step(0.45, fract(vW.z / 7.6))
                                   : 1.0 - smoothstep(0.05 - aw, 0.05 + aw, abs(al - 0.14));
            float el = (1.0 - uDash) * (1.0 - smoothstep(0.075 - aw, 0.075 + aw, abs(al - (uRoadHalf - 0.35))));
            asp *= 1.0 - 0.25 * uDash * smoothstep(uRoadHalf - 0.35, uRoadHalf, al);   // worn, darker edges on the bike path
            asp = mix(asp, vec3(0.78, 0.55, 0.04), cl * 0.95);
            asp = mix(asp, vec3(0.62), el * 0.9);
            float onRoad = 1.0 - smoothstep(uRoadHalf - 0.05, uRoadHalf + 0.3, al); onRoadK = onRoad;
            if (uScan > 0.5) asp *= clamp(trailTex / 0.107, 0.45, 1.9);   // scanned asphalt: aggregate, cracks and wear
            #ifdef USE_COLOR
              asp /= max(vColor.rgb, vec3(0.25));   // the ground's autumn tint is applied after this: keep asphalt neutral grey
            #endif
            diffuseColor.rgb = mix(diffuseColor.rgb, asp, onRoad);
          }
          { // the worn line down a dirt trail: a shallow groove, darker and damper than the rest, with grain and pebbles in relief
            trailK = vMask.x * (1.0 - onRoadK) * flatK;
            trailNK = uScan * max(vMask.x * (1.0 - uRoad), onRoadK);
            float lat = vAux.y * vAux.z + 0.35 * (vn(vW.xz * 0.21) - 0.5);
            float groove = exp(-lat * lat / 0.09) * (0.6 + 0.4 * vn(vW.xz * vec2(0.6, 0.6)));
            reliefH = 0.012 * vn(vW.xz * 6.5) + 0.004 * vn(vW.xz * 21.0) + 0.009 * smoothstep(0.68, 0.95, vn(vW.xz * 13.0 + 4.0)) - 0.03 * groove;
            diffuseColor.rgb *= 1.0 - 0.22 * groove * trailK;
            // rain: puddles gather in the low spots of the trail and the road and mirror the sky
            float low = vn(vW.xz * 0.33 + 7.0) * 0.65 + vn(vW.xz * 1.25) * 0.35 + 0.12 * groove * trailK;
            pud = smoothstep(0.53, 0.6, low) * smoothstep(0.5, 1.0, uWet) * flatK * (0.25 + 0.75 * max(vMask.x, onRoadK)) * (1.0 - smoothstep(0.0, 0.3, vAux.x));
            diffuseColor.rgb *= 1.0 - 0.5 * pud;
          }
          // wet mud: dark, glossy, with standing puddles
          float mudM = smoothstep(0.05, 0.6, vAux.w);
          vec3 mudC = vec3(0.075, 0.05, 0.03) * (0.75 + 0.5 * vn(vW.xz * 2.7));
          if (uMudScan > 0.5) mudC = texture2D(uMudMap, vMapUv * 0.9).rgb * 0.95;   // scanned wet mud
          diffuseColor.rgb = mix(diffuseColor.rgb, mudC, mudM);
          diffuseColor.rgb *= mix(1.0, 0.6, uWet);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.5, 0.68, 0.3) + 0.01, vMask.y * 0.65 * (1.0 - uRoad));
          // beyond the shadow-map range the canopy no longer shades the floor, so fake it by forest density
          diffuseColor.rgb *= 1.0 - 0.5 * vMask.z * smoothstep(38.0, 80.0, length(vViewPosition));`)},this.waterMat=new Xe({transparent:!0,depthWrite:!1,uniforms:{uTime:Pt.uTime,uCam:Pt.uCam,uSkyTop:Pt.uSkyTop,uSkyHor:Pt.uSkyHor,uSunDir:Pt.uSunDirWorld,uSunCol:Pt.uSunColor,uFogColor:Pt.uFogColor,uFogDensity:Pt.uFogDensity,uWPaint:{value:l.water.paint},uWShallow:{value:f(l.water.shallow)},uWDeep:{value:f(l.water.deep)}},vertexShader:`
        attribute float depth; varying float vDepth; varying vec3 vWorld;
        void main(){ vDepth = depth; vec4 wp = modelMatrix * vec4(position, 1.0); vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`
        uniform float uTime; uniform vec3 uCam, uSkyTop, uSkyHor, uSunDir, uSunCol, uFogColor; uniform float uFogDensity; uniform float uWPaint; uniform vec3 uWShallow, uWDeep;
        varying float vDepth; varying vec3 vWorld;
        vec2 wave(vec2 p, vec2 dir, float k, float w, float a, out float h){
          float ph = dot(p, dir) * k + uTime * w; h += a * sin(ph); return dir * (a * k * cos(ph)); }
        void main(){
          vec3 V = uCam - vWorld; float dist = length(V); V /= dist;
          vec2 p = vWorld.xz; float h = 0.0;
          vec2 g = wave(p, normalize(vec2(1.0, 0.3)), 1.6, 0.9, 0.012, h)
                 + wave(p, normalize(vec2(-0.4, 1.0)), 2.7, 1.2, 0.008, h)
                 + wave(p, normalize(vec2(0.7, -0.8)), 4.3, 1.7, 0.005, h);
          g *= 1.0 / (1.0 + dist * 0.03);
          vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
          vec3 R = reflect(-V, N); R.y = abs(R.y);
          vec3 sky = mix(uSkyHor, uSkyTop, pow(clamp(R.y, 0.0, 1.0), 0.22)) * 0.95;
          // fake shoreline-foliage reflection: warm vertical streaks, strongest at grazing angles
          vec2 q = vec2(p.x * 0.5 + g.x * 14.0, p.y * 0.03 + g.y * 2.0);
          float m1 = 0.5 + 0.5 * sin(q.x * 0.9 + sin(q.x * 0.31) * 2.0);
          float m2 = 0.5 + 0.5 * sin(q.x * 0.37 + 1.7);
          vec3 fol = mix(vec3(0.62, 0.10, 0.04), vec3(0.98, 0.5, 0.08), m1);
          fol = mix(fol, vec3(0.95, 0.74, 0.16), smoothstep(0.55, 0.95, m2));
          float shore = 1.0 - smoothstep(0.0, 2.6, vDepth);
          float band = smoothstep(0.42, 0.04, R.y);
          float k = clamp(band * (0.6 + 0.5 * shore) * (0.55 + 0.45 * sin(q.x * 2.3 + m2 * 6.0)), 0.0, 0.9) * (1.0 - uWPaint);
          vec3 refl = mix(sky, fol * (0.35 + 0.65 * uSkyHor), k);
          refl += uSunCol * pow(max(dot(R, uSunDir), 0.0), 500.0) * 6.0;
          float F = 0.03 + 0.97 * pow(clamp(1.0 - dot(N, V), 0.0, 1.0), 5.0);
          vec3 deep = mix(vec3(0.012, 0.04, 0.075) + uSkyTop * 0.02, mix(uWShallow, uWDeep, smoothstep(0.3, 9.0, vDepth)) * (0.35 + 0.65 * uSkyHor), uWPaint);
          vec3 col = mix(deep, refl, clamp(F * 1.0 + 0.2 - 0.12 * uWPaint, 0.0, 1.0));
          float f = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
          col = mix(col, uFogColor, clamp(f, 0.0, 1.0));
          gl_FragColor = vec4(col, clamp(vDepth * 1.8, 0.0, 1.0) * mix(0.95, 0.97, uWPaint));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})}recycle(t){(this.pool||(this.pool=[])).length<40?this.pool.push(t):t.dispose()}buildChunk(t,e){const n=St.chunkSize,i=St.terrainSegments,s=n/i,o=t*n,a=e*n,c=this.field,l=i+3,h=new Float32Array(l*l),f=new Float32Array(l*l),u=new Float32Array(l*l),d=new Float32Array(l*l),m={h:0,trailW:0,d:0};let x=1e9,g=-1e9;for(let I=0;I<l;I++)for(let N=0;N<l;N++)c.sampleFull(o+(N-1)*s,a+(I-1)*s,m),h[I*l+N]=m.h,f[I*l+N]=m.trailW,u[I*l+N]=m.sd||0,d[I*l+N]=(m.half||1.5)/1.5,N>0&&I>0&&N<l-1&&I<l-1&&(x=Math.min(x,m.h),g=Math.max(g,m.h));const p=i+1,_=this.pool&&this.pool.pop(),y=_&&_.attributes,v=y?y.position.array:new Float32Array(p*p*3),E=y?y.normal.array:new Float32Array(p*p*3),T=y?y.color.array:new Float32Array(p*p*3),w=y?y.uv.array:new Float32Array(p*p*2),S=y?y.mask.array:new Float32Array(p*p*4),b=y?y.aux.array:new Float32Array(p*p*4);for(let I=0;I<p;I++)for(let N=0;N<p;N++){const O=(I+1)*l+(N+1),k=o+N*s,F=a+I*s,z=h[O],W=I*p+N;v[W*3]=k-o,v[W*3+1]=z,v[W*3+2]=F-a;const J=(h[O+1]-h[O-1])/(2*s),ct=(h[O+l]-h[O-l])/(2*s),lt=1/Math.hypot(J,1,ct);E[W*3]=-J*lt,E[W*3+1]=lt,E[W*3+2]=-ct*lt,w[W*2]=k/2.8,w[W*2+1]=F/2.8;const Nt=c.colorMood(k,F);sr(Math.min(Nt,.8),ca);const q=.4,Z=c.meadow(k,F);T[W*3]=1-q+ca.r*q*1.3+.1,T[W*3+1]=1-q+ca.g*q*1.3+.1,T[W*3+2]=1-q+ca.b*q*1.3+.1,c.bid!=="forest"&&c.bid!=="barrington"?(T[W*3]=1,T[W*3+1]=1,T[W*3+2]=1):Z>0&&(T[W*3]+=(1-T[W*3])*Z,T[W*3+1]+=(1-T[W*3+1])*Z,T[W*3+2]+=(1-T[W*3+2])*Z),b[W*4]=Z,b[W*4+1]=u[O],b[W*4+2]=d[O],b[W*4+3]=c.mudAt(k,F),S[W*4]=f[O];const G=1-It(0,1.6,z-St.waterLevel);S[W*4+1]=G,S[W*4+2]=c.forestDensity(k,F);const j=Math.min(1,c.rockBase(k,F)+It(.05,.2,1-lt)*1.1);S[W*4+3]=j*(1-.65*f[O])}let M=_;if(M)for(const I of["position","normal","color","uv","mask","aux"])M.attributes[I].needsUpdate=!0;else{const I=new Uint32Array(i*i*6);let N=0;for(let O=0;O<i;O++)for(let k=0;k<i;k++){const F=O*p+k,z=F+1,W=F+p,J=W+1;I[N++]=F,I[N++]=W,I[N++]=z,I[N++]=z,I[N++]=W,I[N++]=J}M=new xe,M.setAttribute("position",new ae(v,3)),M.setAttribute("normal",new ae(E,3)),M.setAttribute("color",new ae(T,3)),M.setAttribute("uv",new ae(w,2)),M.setAttribute("mask",new ae(S,4)),M.setAttribute("aux",new ae(b,4)),M.setIndex(new ae(I,1)),M.userData.terrain=!0}M.boundingBox=new ri(new P(0,x,0),new P(n,g,n)),M.boundingSphere=new kn(new P(n/2,(x+g)/2,n/2),Math.hypot(n/2,n/2,(g-x)/2));const A=new te;A.position.set(o,0,a);const U=new Dt(M,this.groundMat);if(U.receiveShadow=!0,A.add(U),x<St.waterLevel+.2){const I=new Float32Array(p*p*3),N=new Float32Array(p*p);for(let k=0;k<p;k++)for(let F=0;F<p;F++){const z=k*p+F;I[z*3]=F*s,I[z*3+1]=St.waterLevel,I[z*3+2]=k*s,N[z]=St.waterLevel-v[z*3+1]}const O=[];for(let k=0;k<i;k++)for(let F=0;F<i;F++){const z=k*p+F,W=z+1,J=z+p,ct=J+1;(N[z]>-.4||N[W]>-.4||N[J]>-.4||N[ct]>-.4)&&O.push(z,J,W,W,J,ct)}if(O.length){const k=new xe;k.setAttribute("position",new ae(I,3)),k.setAttribute("depth",new ae(N,1)),k.setIndex(O),k.boundingSphere=M.boundingSphere.clone();const F=new Dt(k,this.waterMat);F.renderOrder=2,A.add(F)}}return{group:A,minH:x,maxH:g}}}const Yi=new Ht,ji=new Tn,la=new P,Yr=new P,Zs=new P,hM=new P(1,0,0),_f=new At;class uM{constructor(t){this.w=t}_inst(t,e,n,i,s=!0){const o=new Ni(t,e,n);return o.castShadow=s,o.receiveShadow=!0,o.frustumCulled=!1,i.add(o),o}build(t){const e=this.w,n=e.field,i=e.mats,s=St.chunkSize,o=e.B,a=new te;t.obs=[];const c=e.scanLog?i.scanLog:o.id==="redwood"?i.bark.red:i.bark.dark,l=o.rockTint,h=i.scanRock&&e.kit.has("rock_0")?i.scanRock[0]:i.rock;e.logGeo.computeBoundingBox();const f=e.logGeo.boundingBox.max.x-e.logGeo.boundingBox.min.x;for(const u of n.obstaclesIn(t.cx*s,t.cz*s,s)){const d={...u,circles:[],hit:!1,hitT:-9,done:!1,air:!1,dirty:!1,lastAl:null,state:"wait",t:0},m=-u.tz,x=u.tx,g=n.height(u.x,u.z),p=mn(u.j,u.which,77,n.seed);if(u.kind==="kicker"){const _=this._inst(e.logGeo,c,1,a);ji.setFromAxisAngle(new P(0,1,0),Math.atan2(-x,m)),Yi.compose(Yr.set(u.x,g-.22,u.z),ji,la.set((2*u.half+2.6)/f,1.15,1.15)),_.setMatrixAt(0,Yi)}else if(u.kind==="gap"){const _=(u.a<.5?-1:1)*(1.6+.8*u.b),y=[],v=[];for(let T=0;T<9;T++)for(const w of[-1,1]){const S=_+w*(1.6+T*1.25);Math.abs(S)<u.half+4.5&&v.push(S)}for(const T of v){const w=.95+.3*p(),S=u.x+m*T+u.tx*(p()-.5)*.5,b=u.z+x*T+u.tz*(p()-.5)*.5,M=n.height(S,b)-.1;y.push([S,M,b,w,p()*6.28]),d.circles.push({x:S,z:b,r:.78*w,top:M+.58*w})}const E=this._inst(e.under.rocks[0],h,y.length,a);y.forEach(([T,w,S,b,M],A)=>{ji.setFromAxisAngle(new P(0,1,0),M),Yi.compose(Yr.set(T,w,S),ji,la.set(b,b,b)),E.setMatrixAt(A,Yi),l&&E.setColorAt(A,_f.setRGB(l[0],l[1],l[2]))})}else if(u.kind==="creek"){const _=g+.8,y=6*u.half/1.5+4,v=new oi(y*2,5.6,1,1);v.rotateX(-Math.PI/2),v.setAttribute("depth",new Xt([.7,.7,.7,.7],1));const E=new Dt(v,e.terrain.waterMat);E.position.set(u.x,_,u.z),E.rotation.y=Math.atan2(-x,m),E.renderOrder=2,E.frustumCulled=!1,a.add(E)}else u.kind==="tree"?(d.side=u.a<.5?-1:1,d.bx=u.x+m*d.side*(u.half+1.7),d.bz=u.z+x*d.side*(u.half+1.7),d.by=n.height(d.bx,d.bz)-.3,d.len=2*u.half+6,d.mesh=this._inst(e.logGeo,c,1,a),d.L0=f,d.th=.07,this._poseTree(d)):u.kind==="boulder"&&(d.side=u.a<.5?-1:1,d.sc=1.45+.4*u.b,d.lat=-d.side*(u.half+13),d.spin=0,d.mesh=this._inst(e.under.rocks[0],h,1,a),l&&d.mesh.setColorAt(0,_f.setRGB(l[0],l[1],l[2])),this._poseBoulder(d,n));t.obs.push(d)}a.traverse(u=>{u.isInstancedMesh&&(u.computeBoundingSphere(),u.frustumCulled=!0)}),t.root.add(a),t.obsGroup=a}_poseTree(t){const e=-t.tz,n=t.tx,i=-e*t.side,s=-n*t.side;if(Zs.set(i*Math.sin(t.th),Math.cos(t.th),s*Math.sin(t.th)).normalize(),ji.setFromUnitVectors(hM,Zs),Yr.set(t.bx+Zs.x*t.len/2,t.by+Zs.y*t.len/2,t.bz+Zs.z*t.len/2),Yi.compose(Yr,ji,la.set(t.len/t.L0,1.5,1.5)),t.mesh.setMatrixAt(0,Yi),t.mesh.instanceMatrix.needsUpdate=!0,t.mesh.boundingSphere=null,t.mesh.computeBoundingSphere(),t.th>1.25&&!t.circles.length){const o=this.w.field;for(let a=.6;a<t.len;a+=.9){const c=t.bx+i*a,l=t.bz+s*a;t.circles.push({x:c,z:l,r:.5,top:o.height(c,l)+.75})}}}_poseBoulder(t,e){const n=-t.tz,i=t.tx,s=t.x+n*t.lat,o=t.z+i*t.lat,a=e.height(s,o);ji.setFromAxisAngle(Zs.set(t.tx,0,t.tz),t.spin),Yi.compose(Yr.set(s,a+.35*t.sc,o),ji,la.set(t.sc,t.sc,t.sc)),t.mesh.setMatrixAt(0,Yi),t.mesh.instanceMatrix.needsUpdate=!0,t.mesh.boundingSphere=null,t.mesh.computeBoundingSphere(),t.circles.length=0,t.circles.push({x:s,z:o,r:.85*t.sc,top:a+1*t.sc})}near(t,e){const n=St.chunkSize,i=Math.floor(t/n),s=Math.floor(e/n),o=[];for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=this.w.chunks.get(`${i+c},${s+a}`);if(l&&l.obs)for(const h of l.obs)o.push(h)}return o}hitTest(t,e,n,i=t.x,s=t.z){const o=t.x-i,a=t.z-s,c=o*o+a*a;for(const l of this.near(t.x,t.z))if(!(n-l.hitT<1.6))for(const h of l.circles){if(t.y>h.top-.2)continue;let f=c>1e-9?((h.x-i)*o+(h.z-s)*a)/c:1;f=f<0?0:f>1?1:f;const u=i+o*f-h.x,d=s+a*f-h.z,m=h.r+e;if(u*u+d*d<m*m)return l}return null}topAt(t,e){let n=-1/0;for(const i of this.near(t,e))for(const s of i.circles){const o=t-s.x,a=e-s.z;o*o+a*a<(s.r+.3)**2&&(n=Math.max(n,s.top))}return n}update(t,e,n){if(!e.pos)return;const i=this.w.field,s=e.pos,o=Math.max(e.speed,4),a=e.vel.x,c=e.vel.z;for(const l of this.near(s.x,s.z)){if(l.kind!=="tree"&&l.kind!=="boulder")continue;const h=(s.x-l.x)*l.tx+(s.z-l.z)*l.tz,f=Math.abs(-(s.x-l.x)*l.tz+(s.z-l.z)*l.tx),u=h*(a*l.tx+c*l.tz)<0&&f<l.half+10;if(l.kind==="tree")l.state==="wait"&&u&&Math.abs(h)<o*2.4+8&&Math.abs(h)>3&&(l.state="fall",l.t=0,n?.crash?.(.25)),l.state==="fall"&&(l.t+=t,l.th=Math.min(Math.PI/2,.07+(l.t/1.2)**2*(Math.PI/2)),l.th>=Math.PI/2&&(l.state="down",n?.land?.(1),n?.crash?.(.5)),this._poseTree(l));else if(l.state==="wait"&&u&&Math.abs(h)<o*((l.half+13)/7.5+.15)&&Math.abs(h)>3&&(l.state="roll",n?.land?.(.6)),l.state==="roll"){const d=7.5*l.side;l.lat+=d*t,l.spin+=d*t/(.6*l.sc),Math.abs(l.lat)>l.half+16&&(l.state="rest"),Math.random()<t*6&&n?.land?.(.25),this._poseBoulder(l,i)}}}}const Ve=new Ht,Mn=new Tn,vi=new P,_i=new P,Bc=new At,Hc=new P(0,1,0),bn=(r,t,e)=>new At().setRGB(r,t,e,se);function fM(r,t){const e=r.attributes.position.count,n=new Float32Array(e*3);for(let i=0;i<e;i++)n[i*3]=t.r,n[i*3+1]=t.g,n[i*3+2]=t.b;return r.setAttribute("color",new ae(n,3)),r}function Gc(r){return Ih(r.map(([t,e,n=0,i=0,s=0,o=0])=>{let a=t.index?t.toNonIndexed():t;return a.deleteAttribute("uv"),o&&a.rotateY(o),a.translate(n,i,s),e?fM(a,e):a}))}const ke=(r,t,e)=>new ln(r,t,e);function Sa(r,t,e,n=0,i=.35){const s=r/2+i,o=e/2+i,a=[[-s,0,o],[s,0,o],[s,t,n],[-s,t,n],[s,0,-o],[-s,0,-o],[-s,t,n],[s,t,n]],c=[],l=[],h=(d,m,x,g)=>{const p=c.length/3;for(const _ of[d,m,x,g])c.push(...a[_]);l.push(p,p+1,p+2,p,p+2,p+3)};h(0,1,2,3),h(4,5,6,7);const f=(d,m,x)=>{const g=c.length/3;c.push(...d,...m,...x),l.push(g,g+1,g+2)};f([-s+i,0,o-i],[-s+i,t-.02,n],[-s+i,0,-o+i]),f([s-i,0,-o+i],[s-i,t-.02,n],[s-i,0,o-i]);const u=new xe;return u.setAttribute("position",new Xt(c,3)),u.setIndex(l),u.computeVertexNormals(),u}function dM(){const r=bn(.08,.1,.13),t=bn(.93,.92,.88),e=bn(.08,.12,.1),n=bn(.45,.2,.14),i=bn(.45,.08,.07),s=[],o=(c,l,h,f,u,d,m,x)=>{for(const g of m)for(let p=0;p<f;p++)for(let _=0;_<u;_++){const y=-c/2+c/u*(_+.5),v=d+p*2.7,E=g*(h/2+.03);x.push([ke(1,1.45,.06),t,y,v,E],[ke(.82,1.25,.08),r,y,v,E],[ke(.34,1.45,.07),e,y-.72,v,E],[ke(.34,1.45,.07),e,y+.72,v,E])}},a=(c,l,h,f)=>{for(const u of[-1,1])for(const d of[-1,1])f.push([ke(.2,l,.2),t,u*c/2,l/2,d*h/2])};{const f=[];o(11,6.2,7.8,2,5,1.8,[1,-1],f),a(11,6.2,7.8,f),f.push([ke(1.2,2.3,.1),i,0,1.15,7.8/2+.05],[ke(1.6,.3,.3),t,0,2.45,7.8/2+.1],[ke(1.3,2.8,1.3),n,0,6.2+2.6,0]),s.push({walls:ke(11,6.2,7.8).translate(0,6.2/2,0),roof:Sa(11,3.3,7.8).translate(0,6.2,0),det:Gc(f),W:11,D:7.8})}{const f=[];o(10,3.3,8,1,4,1.6,[1,-1],f),a(10,3.3,8,f),f.push([ke(1.2,2.2,.1),i,0,1.1,8/2+.05],[ke(1.2,2.2,1.2),n,10/2-1.4,3.3+3.6,0]);for(const u of[-2.4,2.4])f.push([ke(1.6,1.6,1.6),t,u,3.3+1.8,8/2-1.6],[ke(.9,1.1,.08),r,u,3.3+1.8,8/2-.78]);s.push({walls:ke(10,3.3,8).translate(0,3.3/2,0),roof:Sa(10,4.4,8).translate(0,3.3,0),det:Gc(f),W:10,D:8})}{const f=[];o(10,6,9,2,4,1.8,[1],f),o(10,6,9,1,4,1.8,[-1],f),a(10,6,9,f),f.push([ke(1.2,2.3,.1),i,.4,1.15,9/2+.05],[ke(1.3,2.4,1.3),n,-1,6+3.4,.8]),s.push({walls:ke(10,6,9).translate(0,6/2,0),roof:Sa(10,3.6,9,1.6).translate(0,6,0),det:Gc(f),W:10,D:9})}return s}const Mf=[[.93,.92,.88],[.93,.92,.88],[.62,.6,.56],[.55,.52,.47],[.9,.84,.62],[.58,.64,.56],[.55,.16,.12],[.25,.3,.4]],yf=[[.18,.18,.19],[.26,.25,.24],[.33,.27,.22],[.2,.22,.25]];class pM{constructor(t){this.w=t,this.houses=dM(),this.mat={siding:new ie({roughness:.82,metalness:0}),roof:new ie({roughness:.9,metalness:0}),det:new ie({vertexColors:!0,roughness:.55,metalness:.05}),deck:new ie({color:bn(.46,.45,.43),roughness:.85,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),steel:new ie({color:bn(.16,.2,.18),roughness:.5,metalness:.6}),conc:new ie({color:bn(.6,.58,.55),roughness:.9}),white:new ie({color:bn(.95,.95,.93),roughness:.6}),hull:new ie({color:bn(.96,.96,.95),roughness:.35,metalness:.1}),sail:new ie({color:bn(.97,.95,.9),roughness:.8,side:Ye}),asph:new ie({map:mM(),roughness:.9})};const e=t.scan&&t.scan.built,n=(a,c,l,h)=>{a.onBeforeCompile=f=>{f.uniforms.uScanTex={value:c},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSW; varying vec3 vSN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
          #ifdef USE_INSTANCING
            vSW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz; vSN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);
          #else
            vSW = (modelMatrix * vec4(transformed, 1.0)).xyz; vSN = normalize(mat3(modelMatrix) * objectNormal);
          #endif`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSW; varying vec3 vSN; uniform sampler2D uScanTex;`).replace("#include <color_fragment>",`#include <color_fragment>
          { vec3 an = abs(vSN); vec2 suv = an.y > 0.55 ? vSW.xz : (an.x > an.z ? vSW.zy : vSW.xy);
            diffuseColor.rgb *= clamp(texture2D(uScanTex, suv * ${l.toFixed(3)}).rgb / vec3(${h.join(",")}), 0.35, 1.8); }`)}};e&&(n(this.mat.siding,e.siding,.5,[.469,.392,.347]),n(this.mat.roof,e.roof,.45,[.3,.256,.195]),n(this.mat.deck,e.concrete,.35,[.092,.093,.087]),n(this.mat.conc,e.concrete,.35,[.092,.093,.087])),this.unit=ke(1,1,1),this.post=new be(.06,.06,1.1,6).translate(0,.55,0),this.pier=new be(.45,.55,1,10).translate(0,-.5,0);const i=new Ui(1,16,8);i.scale(1,.38,3.2),i.translate(0,.1,0);const s=ke(.25,.9,2.6).translate(0,-.35,0);this.boatHull=Ih([i,s].map(a=>{const c=a.index?a.toNonIndexed():a;return c.deleteAttribute("uv"),c})),this.mast=new be(.06,.07,9,6).translate(0,4.8,.4);const o=new $a([new nt(0,0),new nt(0,8.4),new nt(-3.4,0)]);this.sail=new wh(o).rotateY(Math.PI/2).translate(0,.6,.45)}_inst(t,e,n,i,s,o=!0){if(!n.length)return null;const a=new Ni(t,e,n.length);return n.forEach((c,l)=>{a.setMatrixAt(l,c.m),s&&a.setColorAt(l,s(c))}),a.castShadow=o,a.receiveShadow=!0,a.computeBoundingSphere(),i.add(a),a}build(t){const e=this.w,n=e.field,i=St.chunkSize,s=t.cx*i,o=t.cz*i,a=new te,c=mn(t.cx,t.cz,9191,n.seed),l={w:{}},h={},f=[[],[],[]],u=[],d=[],m=new Set;for(let v=Math.floor(o/26)*26;v<o+i;v+=26)if(hr(v,l),!(l.w.town<.6)){n.corridorAt(0,v,h);for(const E of[-1,1]){if(c()<.25)continue;const T=34+14*c(),w=h.x-E*T,S=v+(c()-.5)*6;if(w<s||w>=s+i||S<o||S>=o+i)continue;const b=n.height(w,S);if(b<St.waterLevel+.8)continue;const M=Math.floor(c()*3),A=this.houses[M],I=(E>0?Math.PI/2:-Math.PI/2)+(c()-.5)*.15;Mn.setFromAxisAngle(Hc,I),Ve.compose(_i.set(w,b-.25,S),Mn,vi.set(1,1,1)),f[M].push({m:Ve.clone(),si:Mf[Math.floor(c()*Mf.length)],ro:yf[Math.floor(c()*yf.length)]});const N=Math.cos(I),O=-Math.sin(I);for(const k of[-.33,0,.33])d.push(w+N*A.W*k,S+O*A.W*k,A.D*.5,b+7)}}this.houses.forEach((v,E)=>{this._inst(v.walls,this.mat.siding,f[E],a,T=>Bc.setRGB(...T.si,se)),this._inst(v.roof,this.mat.roof,f[E],a,T=>Bc.setRGB(...T.ro,se)),this._inst(v.det,this.mat.det,f[E],a,null)});for(let v=Math.floor(o/.9)*.9;v<o+i;v+=.9)if(hr(v,l),!(l.w.woods*.9+l.w.park*.6+l.w.town*.7<.5||Math.sin(v/37)+Math.sin(v/11)<-.6)){n.corridorAt(0,v,h);for(const T of[-1,1]){const w=8.5+.4*Math.sin(v/23),S=h.x-T*w,b=v;if(S<s||S>=s+i)continue;const M=n.height(S,b);if(M<St.waterLevel+.7)continue;const A=mn(Math.round(v*10),T,3,n.seed),U=.42+.22*A();Mn.setFromAxisAngle(Hc,A()*6.28),Ve.compose(_i.set(S,M+.05,b),Mn,vi.set(U*1.2,U*.8,U)),u.push({m:Ve.clone(),c:.55+.35*A()}),A()<.6&&(Ve.compose(_i.set(S+(A()-.5)*.3,M+.42,b+.3),Mn,vi.set(U,U*.7,U)),u.push({m:Ve.clone(),c:.55+.35*A()}))}}this._inst(e.under.rocks[0],e.mats.rock,u,a,v=>Bc.setRGB(v.c*1.05,v.c,v.c*.95));const x=[],g=[],p=[],_=[];for(const[v,E]of qd())if(!(E<o-2||v>o+i+2))for(let T=Math.max(v-22,o);T<Math.min(E+22,o+i);T+=2){n.corridorAt(0,T+1,h);const w=n.height(h.x,h.z),S=Math.atan2(h.tx,h.tz),b=2*h.half+1.2;Mn.setFromAxisAngle(Hc,S),Ve.compose(_i.set(h.x,w-.12,h.z),Mn,vi.set(b,.34,2.02)),x.push({m:Ve.clone()}),Ve.compose(_i.set(h.x,w-.75,h.z),Mn,vi.set(b-.2,.9,2.02)),x.push({m:Ve.clone(),girder:!0});const M=-h.tz,A=h.tx;for(const U of[-1,1]){const I=h.x+M*U*(b/2-.08),N=h.z+A*U*(b/2-.08);Ve.compose(_i.set(I,w,N),Mn,vi.set(1,1,1)),g.push({m:Ve.clone()});for(const O of[.55,1.08])Ve.compose(_i.set(I,w+O,N),Mn,vi.set(.07,.07,2.02)),p.push({m:Ve.clone()})}if(T>v&&T<E&&Math.round(T)%14===0)for(const U of[-1,1]){const I=h.x+M*U*(b/2-.5),N=h.z+A*U*(b/2-.5);Ve.compose(_i.set(I,w-1,N),Mn,vi.set(1,6,1)),_.push({m:Ve.clone()})}}this._inst(this.unit,this.mat.deck,x.filter(v=>!v.girder),a),this._inst(this.unit,this.mat.conc,x.filter(v=>v.girder),a),this._inst(this.post,this.mat.steel,g,a,null,!1),this._inst(this.unit,this.mat.steel,p,a,null,!1),this._inst(this.pier,this.mat.conc,_,a);for(const v of Dn)if(v.kind==="town")for(let E=1;E<4;E++)m.add(Math.round(v.u+380*E+40*Math.sin(v.u)));for(const v of m){if(v<o||v>=o+i||hr(v,l).w.town<.8)continue;n.corridorAt(0,v,h);const E=new oi(64,7,32,2);E.rotateX(-Math.PI/2);const T=-h.tz,w=h.tx,S=E.attributes.position;for(let M=0;M<S.count;M++){const A=S.getX(M),U=S.getZ(M),I=h.x+T*A+h.tx*U,N=h.z+w*A+h.tz*U;S.setXYZ(M,I,Math.max(n.height(I,N),St.waterLevel+.4)+.035,N)}E.computeVertexNormals();const b=new Dt(E,this.mat.asph);b.receiveShadow=!0,a.add(b)}if(Ss.u>=o&&Ss.u<o+i){n.corridorAt(0,Ss.u,h);const v=h.x-Ss.lat,E=Ss.u,T=n.height(v,E),w=new te;w.position.set(v,T-.2,E);const S=(b,M,A,U,I)=>{const N=new Dt(b,M);return N.position.set(A,U,I),N.castShadow=!0,w.add(N),N};S(ke(7,5,6).translate(0,2.5,0),this.mat.white,0,0,0),S(Sa(7,2.4,6).translate(0,5,0),new ie({color:bn(.22,.22,.24),roughness:.8}),0,0,0),S(ke(2.6,3.2,2.6).translate(0,1.6,0),this.mat.white,0,6.4,0),S(new be(1,1,1.6,10),new ie({color:1118481,emissive:16769162,emissiveIntensity:.6,roughness:.3}),0,10.4,0),S(new qa(1.25,1.1,10),new ie({color:bn(.55,.1,.08),roughness:.5}),0,11.75,0),a.add(w)}const y=[];for(let v=0;v<6;v++){const E=s+c()*i,T=o+c()*i;n.height(E,T)>St.waterLevel-1.6||n.height(E+8,T)>St.waterLevel-1||n.height(E-8,T)>St.waterLevel-1||n.height(E,T+9)>St.waterLevel-1||(Mn.setFromEuler(new wn((c()-.5)*.08,c()*6.28,(c()-.5)*.12)),Ve.compose(_i.set(E,St.waterLevel,T),Mn,vi.set(1,1,1)),y.push({m:Ve.clone()}))}if(this._inst(this.boatHull,this.mat.hull,y,a),this._inst(this.mast,this.mat.white,y,a,null,!1),this._inst(this.sail,this.mat.sail,y,a),d.length){const v=new Float32Array(t.trunks.length+d.length);v.set(t.trunks),v.set(d,t.trunks.length),t.trunks=v}t.root.add(a)}}function mM(){const r=document.createElement("canvas");r.width=512,r.height=64;const t=r.getContext("2d");t.fillStyle="#2b2b2e",t.fillRect(0,0,512,64);for(let n=0;n<2600;n++){const i=30+Math.random()*40;t.fillStyle=`rgb(${i},${i},${i+2})`,t.fillRect(Math.random()*512,Math.random()*64,2,2)}t.fillStyle="#e8e6df";for(let n=0;n<6;n++)t.fillRect(226+n*11,4,6,56);t.fillStyle="#d8b030",t.fillRect(0,31,200,2),t.fillRect(312,31,200,2);const e=new zi(r);return e.colorSpace=se,e.anisotropy=4,e}class gM extends La{constructor(){super();const t=new ln;t.deleteAttribute("uv");const e=new ie({side:sn}),n=new ie,i=new Ah(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new Dt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new Dt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Dt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Dt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Dt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Dt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const f=new Dt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const u=new Dt(t,Qs(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const d=new Dt(t,Qs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const m=new Dt(t,Qs(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const x=new Dt(t,Qs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const g=new Dt(t,Qs(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const p=new Dt(t,Qs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Qs(r){const t=new nn;return t.color.setScalar(r),t}const bf=new Ht,Sf=new Tn,wf=new wn,Tf=new P,Ef=new P,Af=new At;class xM{constructor({scene:t,renderer:e,field:n,materials:i,kit:s,quality:o,scan:a}){this.B=n.biome,this.speciesList=this.B.species.map(c=>As[c]),this.renderer=e,this.scene=t,this.field=n,this.mats=i,this.q=o,this.kit=s,this.scan=a,this.terrain=new lM(n,e,o,a),this.chunks=new Map,this.root=new te,this.root.name="world",t.add(this.root),this.taken=new Set,this._buildAssets(),this._buildPickupAssets(),this.obstacles=new uM(this),this.B.rail&&(this.town=new pM(this))}_buildAssets(){const t=this.field.seed,e=this.kit;this.variants=this.speciesList.map((i,s)=>{const o=[];for(let a=0;a<i.variants;a++){const c=[0,1].map(l=>{const h=iM(i,tr(s,a,99,t),l),f=e.get(`${i.key}_${a}_lod${l}_wood`)||h.wood,u=e.get(`${i.key}_${a}_lod${l}_leaf`)||h.leaf;return f!==h.wood&&h.wood.dispose(),u!==h.leaf&&h.leaf.dispose(),{wood:f,leaf:u,meta:h}});o.push(c)}return o});const n=(i,s)=>e.get(i)||s();this.heroFern=e.get("fern_s")||null,this.stumpGeo=e.get("stump_0")||null,this.cragGeo=[e.get("crag_0"),e.get("crag_1")],this.scanLog=e.has("log_0")&&!!this.mats.scanLog,this.logGeo=n("log_0",()=>oM(tr(4,4,4,t))),this.under={fern:n("fern_0",()=>sM(1)),shrub:[0,1].map(i=>n(`shrub_0_lod${i}`,()=>rM(tr(1,2,3,t),i))),rocks:[n("rock_0",()=>vf(tr(5,6,7,t),0)),n("rock_1",()=>vf(tr(8,9,1,t),.8))],log:this.logGeo}}_buildPickupAssets(){const t=(d,m,x,g)=>{const p=d.attributes.position.count,_=new Float32Array(p*3);for(let y=0;y<p;y++)_[y*3]=m*.8,_[y*3+1]=x*.8,_[y*3+2]=g*.8;return d.setAttribute("color",new ae(_,3)),d},e=d=>Ih(d.map(([m,x,g=0,p=0,_=0])=>{const y=m.toNonIndexed();return y.translate(g,p,_),y.deleteAttribute("uv"),t(y,x[0],x[1],x[2])})),n=(d,m,x=14)=>new be(d,d,m,x),i=[[0,.03],[.2,.03],[.24,.022],[.3,.05],[.37,.045],[.39,0],[.37,-.045],[.3,-.05],[.24,-.022],[.2,-.03],[0,-.03]].map(([d,m])=>new nt(d,m)),s=new Wa(i,28);s.rotateZ(Math.PI/2),s.computeVertexNormals();const o=new $a([[.02,.17],[-.09,-.01],[-.01,-.01],[-.04,-.17],[.09,.03],[.01,.03],[.05,.17]].map(([d,m])=>new nt(d,m))),a=new bh(o,{depth:.03,bevelEnabled:!1});a.translate(0,0,-.015);const c=a.clone();c.translate(0,0,.165);const l=a.clone();l.translate(0,0,-.165),this.pkGeo={coin:(()=>{const d=s.toNonIndexed();return d.computeVertexNormals(),d.deleteAttribute("uv"),d})(),battery:e([[n(.15,.4,20),[.25,1,.45]],[n(.158,.05,20),[.85,.88,.9],0,.2,0],[n(.158,.05,20),[.85,.88,.9],0,-.2,0],[n(.06,.06,12),[.9,.92,.95],0,.25,0],[c,[1,.85,.15]],[l,[1,.85,.15]]])};const h=d=>{d.uniforms.uTime=Pt.uTime,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float pa = uTime * 2.2 + dot(vec3(instanceMatrix[3]).xz, vec2(0.7, 1.3));
          float pc = cos(pa), ps = sin(pa);
          transformed.xz = mat2(pc, -ps, ps, pc) * transformed.xz;
          transformed.y += sin(uTime * 2.0 + pa) * 0.07;`)};this.pkMat=new nn({vertexColors:!0,fog:!1}),this.pkMat.onBeforeCompile=h;const f=new Pa(this.renderer);this.coinEnv=f.fromScene(new gM,.03).texture,f.dispose(),this.coinMat=new ie({color:16762938,metalness:1,roughness:.16,envMap:this.coinEnv,envMapIntensity:2.6,emissive:5912576,fog:!1}),this.cellMat=new ie({vertexColors:!0,metalness:.35,roughness:.3,envMap:this.coinEnv,envMapIntensity:1.4,fog:!1}),this.cellMat.onBeforeCompile=d=>{h(d),d.vertexShader=d.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        { float pa0 = uTime * 2.2 + dot(vec3(instanceMatrix[3]).xz, vec2(0.7, 1.3)); float c0 = cos(pa0), s0 = sin(pa0); objectNormal.xz = mat2(c0, -s0, s0, c0) * objectNormal.xz; }`),d.fragmentShader=d.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * vec3(0.05, 0.35, 0.1) * (0.8 + 0.3 * sin(uTime * 5.0));`).replace("#include <common>",`#include <common>
uniform float uTime;`)},this.coinMat.onBeforeCompile=d=>{h(d),d.vertexShader=d.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        { float pa0 = uTime * 2.2 + dot(vec3(instanceMatrix[3]).xz, vec2(0.7, 1.3)); float c0 = cos(pa0), s0 = sin(pa0); objectNormal.xz = mat2(c0, -s0, s0, c0) * objectNormal.xz; }`),d.fragmentShader=d.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 vd = normalize(vViewPosition);
        float glint = pow(max(dot(reflect(vd, normal), vec3(0.0, 0.0, 1.0)), 0.0), 40.0);
        outgoingLight += vec3(1.0, 0.85, 0.5) * glint * 2.5 + vec3(0.35, 0.22, 0.02) * pow(1.0 - abs(dot(vd, normal)), 3.0);
        #include <opaque_fragment>`)},this.beamGeo=new be(.38,.38,4,12,1,!0),this.beamGeo.translate(0,2,0);const u=d=>new nn({color:d,transparent:!0,opacity:.32,blending:pr,depthWrite:!1,side:Ye});this.beamMat={water:u(3837183),battery:u(3407705),food:u(16750886)}}_buildPickups(t,e){if(t.pkMeshes=[],!t.pk.length)return;const n=new te,i=new Ht;for(const s of["coin","battery"]){const o=t.pk.filter(l=>l.kind===s);if(!o.length)continue;const a=new Ni(this.pkGeo[s],s==="coin"?this.coinMat:this.cellMat,o.length),c=s==="coin"?1:1.7;o.forEach((l,h)=>{i.makeScale(c,c,c).setPosition(l.x,l.y,l.z),a.setMatrixAt(h,i),l.mesh=a,l.idx=h}),a.computeBoundingSphere(),a.boundingSphere.radius+=.5,n.add(a),t.pkMeshes.push(a)}e.add(n),t.pkGroup=n}collect(t,e,n,i){const s=St.chunkSize,o=Math.floor(t/s),a=Math.floor(n/s),c=new Ht().makeScale(0,0,0);for(let l=-1;l<=1;l++)for(let h=-1;h<=1;h++){const f=this.chunks.get(`${o+h},${a+l}`);if(!(!f||!f.pk))for(const u of f.pk){if(u.got)continue;const d=u.kind==="coin"?2.8:2.6,m=u.x-t,x=u.z-n,g=u.y-e;m*m+x*x>d*d||(u.kind==="coin"?g<-.4||g>2.05:Math.abs(g-1)>2.6)||(u.got=!0,this.taken.add(u.id),u.mesh.setMatrixAt(u.idx,c),u.mesh.instanceMatrix.needsUpdate=!0,u.beams&&(u.beams.setMatrixAt(u.idx,c),u.beams.instanceMatrix.needsUpdate=!0),i(u.kind,u))}}}takeById(t){this.taken.add(t);const e=new Ht().makeScale(0,0,0);for(const n of this.chunks.values()){if(!n.pk)continue;const i=n.pk.find(s=>s.id===t);if(i){i.got=!0,i.mesh.setMatrixAt(i.idx,e),i.mesh.instanceMatrix.needsUpdate=!0,i.beams&&(i.beams.setMatrixAt(i.idx,e),i.beams.instanceMatrix.needsUpdate=!0);return}}}nearestPickup(t,e,n,i,s){const o=St.chunkSize,a=Math.floor(t/o),c=Math.floor(e/o);let l=null,h=1e9;for(let f=0;f<=1;f++)for(let u=-1;u<=1;u++){const d=this.chunks.get(`${a+u},${c+f}`);if(!(!d||!d.pk))for(const m of d.pk){if(m.got||s&&m.kind!==s)continue;const x=m.z-e;if(x<n||x>i||Math.abs(m.x-t)>14)continue;const g=x+2.5*Math.abs(m.x-t);g<h&&(h=g,l=m)}}return l}_pickSpecies(t,e,n){const i=this.field.speciesField(t,e);if(this.B.id!=="forest"){const c=this.speciesList,l=c.map((u,d)=>Math.max(.03,u.weight*(1+.9*(d%2?i.a:i.b))));let h=0;for(const u of l)h+=u;let f=n*h;for(let u=0;u<l.length;u++)if(f-=l[u],f<=0)return u;return 0}const s=[1+.3*i.b,.55*(1+1.5*Math.max(i.a,0)),.5*(1+1.4*Math.max(-i.a,0)+.5*i.b),.15+1.6*It(.05,.3,-i.b),.06+1.8*It(.1,.32,i.a)];let o=0;for(const c of s)o+=Math.max(.001,c);let a=n*o;for(let c=0;c<s.length;c++)if(a-=Math.max(.001,s[c]),a<=0)return c;return 0}_place(t,e){const n=St.chunkSize,i=this.field,s=i.seed,o=this.q,a=t*n,c=e*n,l=[],h=[],f=[],u=[],d=[],m=[],x=this.B,g=o.treeCell*x.cellMul;for(let w=Math.floor(c/g);w<=Math.floor((c+n)/g);w++)for(let S=Math.floor(a/g);S<=Math.floor((a+n)/g);S++){const b=mn(S,w,s+11),M=(S+.1+.8*b())*g,A=(w+.1+.8*b())*g,U=b(),I=b(),N=b(),O=b(),k=b(),F=b();if(M<a||M>=a+n||A<c||A>=c+n)continue;const z=i.forestDensity(M,A);if(U>Math.pow(z,1.15)||i.trailDistance(M,A)<x.treeClear)continue;const W=i.height(M,A);if(W<St.waterLevel+.5||i.slope(M,A)>.85)continue;const J=this._pickSpecies(M,A,I),ct=this.speciesList[J],lt=i.colorMood(M,A),Nt=Zt(ct.tRange[0],ct.tRange[1],lt)+(O-.5)*2*ct.tJitter,q=Math.min(ct.variants-1,Math.floor(k*ct.variants)),Z=.82+.4*N,G=this.variants[J][q][0].meta,j=(G.height*1.15+3.5)*Z;l.push({x:M,y:W-.15,z:A,si:J,vi:q,s:Z,rot:F*Math.PI*2,t:Nt,lj:.88+.24*N,r:G.trunkRadius*Z*1.15,top:j})}const p=g*.5;if(x.saplings)for(let w=Math.floor(c/p);w<=Math.floor((c+n)/p);w++)for(let S=Math.floor(a/p);S<=Math.floor((a+n)/p);S++){const b=mn(S,w,s+23),M=(S+b())*p,A=(w+b())*p,U=b(),I=b(),N=b(),O=b();if(M<a||M>=a+n||A<c||A>=c+n)continue;const k=i.trailDistance(M,A);if(k<1.5)continue;const z=.035*i.forestDensity(M,A)+(k<9?.04:0);if(U>z)continue;const W=i.height(M,A);if(W<St.waterLevel+.4)continue;const J=i.colorMood(M,A);h.push({x:M,y:W-.05,z:A,s:.17+.2*I,rot:O*6.28,t:Gt(Zt(.02,.72,J)+(N-.5)*.3,0,.9),lj:.9+.2*I})}const _=mn(t,e,s+31);for(let w=0;w<x.ferns;w++){const S=a+_()*n,b=c+_()*n,M=_(),A=_(),U=_(),I=i.trailDistance(S,b);if(I<1.3||M>.3+(I<9?.65:0)||i.forestDensity(S,b)<.25)continue;const N=i.height(S,b);N<St.waterLevel+.3||i.slope(S,b)>1||f.push({x:S,y:N-.03,z:b,s:.7+.8*A,rot:U*6.28,t:.5+.4*A*A})}for(let w=0;w<x.shrubs;w++){const S=a+_()*n,b=c+_()*n,M=_(),A=_(),U=_(),I=i.trailDistance(S,b);if(I<1.9||M>(I<11?.85:.25))continue;const N=i.height(S,b);if(N<St.waterLevel+.4||i.slope(S,b)>.9)continue;const O=i.colorMood(S,b);u.push({x:S,y:N-.05,z:b,s:.8+.8*A,rot:U*6.28,t:Gt(Zt(0,.8,O)+(A-.5)*.35,0,.95)})}for(let w=0;w<x.rocks;w++){const S=a+_()*n,b=c+_()*n,M=_(),A=_(),U=_(),I=_(),N=Math.min(1,i.rockBase(S,b));if(N<.02&&w>=40&&x.id==="forest")continue;const O=i.trailDistance(S,b);if(O<1.9&&!(N>.3&&O>.9&&I<.5))continue;const k=O<5.5;if(M>(k?.75:.28)+N*.9)continue;const F=i.height(S,b);if(F<St.waterLevel+.1)continue;const z=k&&I<.7-N*.4;let W=z?.5+.7*A:.4+(1.3+N*1.1)*A*A;O<1.9&&(W=Math.min(W,.65)),d.push({x:S,y:F-.08,z:b,kind:z?1:0,s:W,rot:U*6.28})}for(let w=0;w<x.logs;w++){const S=a+_()*n,b=c+_()*n,M=_(),A=_();if(M>x.logP||i.trailDistance(S,b)<2.4||i.forestDensity(S,b)<.35)continue;const I=i.height(S,b);I<St.waterLevel+.5||i.slope(S,b)>.5||m.push({x:S,y:I,z:b,rot:A*6.28,s:(.8+A*.6)*x.logScale})}const y=[],v=[],E=mn(t,e,s+77);if(this.kit.has("stump_0")&&x.logs>0)for(let w=0;w<7;w++){const S=a+E()*n,b=c+E()*n,M=E(),A=E(),U=i.trailDistance(S,b);if(U<2.6||U>20||i.forestDensity(S,b)<.3)continue;const I=i.height(S,b);I<St.waterLevel+.5||i.slope(S,b)>.5||y.push({x:S,y:I-.05,z:b,rot:A*6.28,s:(.5+.4*M)*Math.sqrt(x.logScale)})}if(this.kit.has("crag_0")&&x.ground.strata)for(let w=0;w<4;w++){const S=a+E()*n,b=c+E()*n,M=E(),A=E();if(i.trailDistance(S,b)<12||E()>.6)continue;const I=i.height(S,b);if(I<St.waterLevel+1.2||i.slope(S,b)>.9)continue;const N=2.2+3.2*M*M;v.push({x:S,y:I+.12*N,z:b,rot:A*6.28,s:N,ck:w%2})}const T=new Float32Array(l.length*4);return l.forEach((w,S)=>{T[S*4]=w.x,T[S*4+1]=w.z,T[S*4+2]=w.r,T[S*4+3]=w.top}),{trees:l,saps:h,ferns:f,shrubs:u,rocks:d,logs:m,trunks:T,stumps:y,crags:v}}_instanced(t,e,n,i,{color:s,shadow:o,depth:a,tiltAmt:c=.05,yScale:l=1,flatten:h=0}={}){if(!n.length)return;const f=new Ni(t,e,n.length);for(let u=0;u<n.length;u++){const d=n[u];wf.set(Math.sin(d.rot*7)*c,d.rot,Math.cos(d.rot*5)*c),Sf.setFromEuler(wf),Tf.set(d.x,d.y,d.z);const m=(d.sy??d.s)*l;Ef.set(d.s,m,d.s*(d.kind===1?.8:1)),bf.compose(Tf,Sf,Ef),f.setMatrixAt(u,bf),s&&(s(d,Af),f.setColorAt(u,Af))}f.instanceMatrix.needsUpdate=!0,f.castShadow=!!o,f.receiveShadow=!0,a&&o&&(f.customDepthMaterial=a),i.add(f)}_buildVeg(t,e){const n=this.q,i=this.mats,s=e<=1?0:1,o=e<n.understory,a=n.shadows>0&&e<=n.shadowChunks,c=new te,l=new Map;for(const h of t.place.trees){const f=h.si*8+h.vi;(l.get(f)||l.set(f,[]).get(f)).push(h)}for(const[h,f]of l){const u=h/8|0,d=h%8,m=this.speciesList[u],x=this.variants[u][d][s];this._instanced(x.wood,i.bark[m.bark],f,c,{shadow:a,tiltAmt:.02}),this._instanced(x.leaf,i.foliage[m.tex],f,c,{shadow:a,depth:i.depth[m.tex],tiltAmt:.02,color:(g,p)=>{m.fixedColor?p.setRGB(m.fixedColor[0]*g.lj,m.fixedColor[1]*g.lj,m.fixedColor[2]*g.lj,se):sr(g.t,p).multiplyScalar(g.lj*m.light)}})}if(e<=1&&t.place.saps.length){const h=this.variants[0][0][1];this._instanced(h.wood,i.bark.dark,t.place.saps,c,{tiltAmt:.06}),this._instanced(h.leaf,i.foliage.maple,t.place.saps,c,{tiltAmt:.06,color:(f,u)=>sr(f.t,u).multiplyScalar(f.lj)})}if(o){const h=t.place,f=this.B,u=s===0&&this.heroFern&&i.scanFern?Math.min(20,h.ferns.length):0;if(u&&this._instanced(this.heroFern,i.scanFern,h.ferns.slice(0,u),c,{tiltAmt:.05,color:(d,m)=>m.setScalar(1.25+.5*d.t)}),this.stumpGeo&&i.scanStump&&h.stumps.length&&this._instanced(this.stumpGeo,i.scanStump,h.stumps,c,{shadow:a,tiltAmt:.03}),i.scanCrag)for(let d=0;d<2;d++)this.cragGeo[d]&&this._instanced(this.cragGeo[d],i.scanCrag[d],h.crags.filter(m=>m.ck===d),c,{shadow:a,tiltAmt:.04,color:f.rockTint?(m,x)=>x.setRGB(f.rockTint[0],f.rockTint[1],f.rockTint[2]):void 0});this._instanced(this.under.fern,i.foliage.fern,h.ferns.slice(u),c,{tiltAmt:.08,color:(d,m)=>f.fernCol?m.setRGB(f.fernCol[0]*(.8+.4*d.t),f.fernCol[1]*(.8+.4*d.t),f.fernCol[2],se):sr(d.t,m).multiplyScalar(.8)}),this._instanced(this.under.shrub[s],i.foliage.leafy,h.shrubs,c,{tiltAmt:.04,color:(d,m)=>f.shrubCol?m.setRGB(f.shrubCol[0]*(.8+.4*d.t),f.shrubCol[1]*(.8+.4*d.t),f.shrubCol[2],se):sr(d.t,m).multiplyScalar(.95)});for(let d=0;d<2;d++)this._instanced(this.under.rocks[d],i.scanRock&&this.kit.has(`rock_${d}`)?i.scanRock[d]:i.rock,h.rocks.filter(m=>m.kind===d),c,{shadow:a,tiltAmt:.1,color:f.rockTint?(m,x)=>x.setRGB(f.rockTint[0],f.rockTint[1],f.rockTint[2]):void 0});this._instanced(this.under.log,this.scanLog?i.scanLog:f.id==="redwood"?i.bark.red:i.bark.dark,h.logs,c,{shadow:a,tiltAmt:0})}return c}_vegState(t){const e=this.q;return(t<=1?0:1)+(t<e.understory?2:0)+(e.shadows>0&&t<=e.shadowChunks?4:0)}_disposeGroup(t){t.traverse(e=>{e.isInstancedMesh?e.dispose():e.isMesh&&e.geometry?.userData.terrain?this.terrain.recycle(e.geometry):e.isMesh&&e.geometry&&e.geometry.dispose()})}_createChunk(t,e,n){const i=this._chunkJob(t,e,n);for(;!i.next().done;);}*_chunkJob(t,e,n){const i=new te,s=this.terrain.buildChunk(t,e);i.add(s.group),yield;const o={cx:t,cz:e,root:i,place:this._place(t,e),veg:null,state:-1,minH:s.minH,maxH:s.maxH};yield,o.trunks=o.place.trunks;const a=[...o.place.stumps.map(c=>[c.x,c.z,c.s*.8,c.s*.36,c.y+c.s*.36]),...o.place.crags.map(c=>[c.x,c.z,c.s*.8,c.s*.8,c.y])];o.rocks=new Float32Array((o.place.rocks.length+a.length)*5),a.forEach((c,l)=>o.rocks.set(c,(o.place.rocks.length+l)*5)),o.place.rocks.forEach((c,l)=>{o.rocks[l*5]=c.x,o.rocks[l*5+1]=c.z,o.rocks[l*5+2]=c.s*(c.kind===1?.95:.9),o.rocks[l*5+3]=c.s*(c.kind===1?.24:.62)*.9,o.rocks[l*5+4]=c.y}),o.pk=this.field.pickupsIn(t*St.chunkSize,e*St.chunkSize,St.chunkSize).filter(c=>!this.taken.has(c.id)),this._buildPickups(o,i),this.obstacles.build(o),this.town&&this.town.build(o),yield,this._refreshVeg(o,n),this.root.add(i),this.chunks.set(`${t},${e}`,o)}_refreshVeg(t,e){const n=this._vegState(e);return t.state===n?!1:(t.veg&&(t.root.remove(t.veg),this._disposeGroup(t.veg)),t.veg=this._buildVeg(t,e),t.root.add(t.veg),t.state=n,!0)}update(t,e,n=6){const i=St.chunkSize,s=this.q.viewChunks+(this.extraView||0),o=Math.floor(t/i),a=Math.floor(e/i);this.playerChunk=[o,a];for(const[d,m]of this.chunks)Math.max(Math.abs(m.cx-o),Math.abs(m.cz-a))>s+1&&(this.root.remove(m.root),this._disposeGroup(m.root),this.chunks.delete(d));const c=this.jobs||(this.jobs=new Map);for(const[d,m]of c)Math.max(Math.abs(m.cx-o),Math.abs(m.cz-a))>s+1&&c.delete(d);const l=performance.now();let h=0;const f=[];for(let d=-s;d<=s;d++)for(let m=-s;m<=s;m++){const x=m*m+d*d;if(x>(s+.45)*(s+.45))continue;const g=`${o+m},${a+d}`;!this.chunks.has(g)&&!c.has(g)&&f.push([m,d,x,g])}f.sort((d,m)=>d[2]-m[2]);for(const[d,m,,x]of f){if(c.size>=2)break;c.set(x,{cx:o+d,cz:a+m,it:this._chunkJob(o+d,a+m,Math.max(Math.abs(d),Math.abs(m)))})}let u=!0;for(const[d,m]of c){for(;u||performance.now()-l<n;)if(u=!1,m.it.next().done){c.delete(d),h++;break}if(performance.now()-l>=n)return h+c.size}for(const d of this.chunks.values()){if(h>0&&performance.now()-l>n)break;const m=Math.max(Math.abs(d.cx-o),Math.abs(d.cz-a));this._refreshVeg(d,m)&&h++}return h}async prime(t,e,n){const i=(()=>{const s=this.q.viewChunks;let o=0;for(let a=-s;a<=s;a++)for(let c=-s;c<=s;c++)c*c+a*a<=(s+.45)**2&&o++;return o})();for(let s=0;s<400;s++){const o=this.chunks.size,a=this.update(t,e,12);if(n?.(Math.min(1,this.chunks.size/i)),await new Promise(c=>requestAnimationFrame(c)),this.chunks.size>=i&&a===0||this.chunks.size===o&&a===0&&!(this.jobs&&this.jobs.size))break}}groundAt(t,e){let n=this.field.height(t,e);const i=St.chunkSize,s=Math.floor(t/i),o=Math.floor(e/i);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=this.chunks.get(`${s+c},${o+a}`);if(!l||!l.rocks)continue;const h=l.rocks;for(let f=0;f<h.length;f+=5){const u=t-h[f],d=e-h[f+1],m=h[f+2],x=(u*u+d*d)/(m*m);x<1&&(n=Math.max(n,h[f+4]+h[f+3]*Math.sqrt(1-x)))}}return n}collide(t,e){const n=St.chunkSize,i=Math.floor(t.x/n),s=Math.floor(t.z/n);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=this.chunks.get(`${i+a},${s+o}`);if(!c)continue;const l=c.rocks;for(let f=0;l&&f<l.length;f+=5){const u=t.y+.5-l[f+4];if(u>=l[f+3])continue;const d=u<=0?1:Math.sqrt(1-(u/l[f+3])**2),m=l[f+2]*d+e*.6,x=t.x-l[f],g=t.z-l[f+1],p=x*x+g*g;if(p<m*m){if(p<1e-8){t.x+=m;continue}const _=Math.sqrt(p),y=m-_;t.x+=x/_*y,t.z+=g/_*y}}const h=c.trunks;for(let f=0;f<h.length;f+=4){const u=t.x-h[f],d=t.z-h[f+1],m=h[f+2]+e,x=u*u+d*d;if(x<m*m){if(x<1e-8){t.x+=m;continue}const g=Math.sqrt(x),p=m-g;t.x+=u/g*p,t.z+=d/g*p}}}}nearestTree(t,e,n=1.5){const i=St.chunkSize,s=Math.floor(t/i),o=Math.floor(e/i);let a=null,c=n;for(let l=-1;l<=1;l++)for(let h=-1;h<=1;h++){const f=this.chunks.get(`${s+h},${o+l}`);if(!f)continue;const u=f.trunks;for(let d=0;d<u.length;d+=4){const m=Math.hypot(t-u[d],e-u[d+1])-u[d+2];m<c&&(c=m,a={x:u[d],z:u[d+1],r:u[d+2],top:u[d+3],d:m})}}return a}dispose(){for(const t of this.chunks.values())this.root.remove(t.root),this._disposeGroup(t.root);this.chunks.clear(),this.scene.remove(this.root);for(const t of this.variants)for(const e of t)for(const n of e)n.wood.dispose(),n.leaf.dispose();this.under.fern.dispose(),this.under.shrub.forEach(t=>t.dispose()),this.under.rocks.forEach(t=>t.dispose()),this.under.log.dispose()}}class vM{constructor(t,e){this.group=new te,this.beams=[],this.uAxis={value:new P(0,-1,0)},this.uIntensity={value:1};const n=new oi(1,1,1,1);n.translate(0,.5,0),this.mat=new Xe({transparent:!0,depthWrite:!1,blending:pr,side:Ye,uniforms:{uAxis:this.uAxis,uSunColor:Pt.uSunColor,uTime:Pt.uTime,uIntensity:this.uIntensity,uFogColor:Pt.uFogColor},vertexShader:`
        uniform vec3 uAxis; attribute vec3 aParams; // x = width, y = length, z = seed
        varying vec2 vUv; varying float vSeed; varying float vDist;
        void main(){
          vUv = uv; vSeed = aParams.z;
          vec3 origin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          vec3 toCam = normalize(cameraPosition - origin);
          vec3 side = normalize(cross(uAxis, toCam));
          vec3 wp = origin + uAxis * (uv.y * aParams.y) + side * ((uv.x - 0.5) * aParams.x);
          vDist = length(cameraPosition - wp);
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        }`,fragmentShader:`
        uniform vec3 uSunColor; uniform float uTime; uniform float uIntensity;
        varying vec2 vUv; varying float vSeed; varying float vDist;
        void main(){
          float across = clamp(1.0 - abs(vUv.x * 2.0 - 1.0), 0.0, 1.0);
          across = across * across * (3.0 - 2.0 * across);
          float along = smoothstep(0.0, 0.18, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
          float flick = 0.75 + 0.25 * sin(uTime * (0.25 + vSeed * 0.3) + vSeed * 40.0);
          float near = smoothstep(5.0, 22.0, vDist);
          float far = 1.0 - smoothstep(60.0, 130.0, vDist);
          float a = across * along * flick * near * far * uIntensity * 1.25;
          gl_FragColor = vec4(uSunColor, a);
        }`});for(let i=0;i<e;i++){const s=n.clone(),o=new Float32Array(12);s.setAttribute("aParams",new ae(o,3));const a=new Dt(s,this.mat);a.frustumCulled=!1,a.renderOrder=5,this.group.add(a),this.beams.push({mesh:a,params:o,seed:Math.random()})}t.add(this.group),this._need=!0}_respawn(t,e,n,i){const s=Math.atan2(n.z,n.x)+(Math.random()-.5)*2.6,o=16+Math.random()*70,a=e.x+Math.cos(s)*o,c=e.z+Math.sin(s)*o,l=20+Math.random()*12;t.mesh.position.set(a,i(a,c)+l,c);const h=4+Math.random()*9,f=Math.min(90,(l+4)/Math.max(.15,this.sinElev));for(let u=0;u<4;u++)t.params[u*3]=h,t.params[u*3+1]=f,t.params[u*3+2]=t.seed*10;t.mesh.geometry.attributes.aParams.needsUpdate=!0,t.seed=Math.random()}update(t,e,n,i,s){if(this.sinElev=Math.max(.12,n.y),this.uAxis.value.set(-n.x,-n.y,-n.z).normalize(),this.uIntensity.value=i,this.group.visible=i>.01,!!this.group.visible)for(const o of this.beams){const a=o.mesh.position.x-t.x,c=o.mesh.position.z-t.z;(!o.init||a*a+c*c>1e4)&&(this._respawn(o,t,e,s),o.init=!0)}}setCount(t){this.beams.forEach((e,n)=>e.mesh.visible=n<t)}}class _M{constructor(t,e){const n=new oi(1,1),i=new Float32Array(e*4),s=new Float32Array(e*3),o=new At;for(let a=0;a<e;a++)i.set([Math.random(),Math.random(),Math.random(),Math.random()],a*4),sr(Math.random()*.75,o),s.set([o.r,o.g,o.b],a*3);n.setAttribute("aSeed",new mo(i,4)),n.setAttribute("aColor",new mo(s,3)),this.mat=new Xe({side:Ye,transparent:!1,alphaTest:.5,uniforms:{uTime:Pt.uTime,uCam:Pt.uCam,uWind:Pt.uWind,uFogColor:Pt.uFogColor,uFogDensity:Pt.uFogDensity,uSunColor:Pt.uSunColor,uAmb:{value:.8}},vertexShader:`
        attribute vec4 aSeed; attribute vec3 aColor;
        uniform float uTime; uniform vec3 uCam; uniform float uWind;
        varying vec2 vUv; varying vec3 vCol; varying float vDist;
        void main(){
          const float B = 40.0, HH = 16.0;
          float w = aSeed.w, t = uTime;
          vec3 off = vec3(aSeed.x * B, aSeed.y * HH, aSeed.z * B);
          off.y -= t * (0.45 + 0.55 * w);
          off.x += t * uWind * 0.9 * (0.4 + w) + sin(t * 0.9 + w * 40.0) * 1.1;
          off.z += t * uWind * 0.35 + cos(t * 0.7 + w * 30.0) * 1.1;
          vec3 p;
          p.x = mod(off.x - uCam.x + B * 0.5, B) - B * 0.5 + uCam.x;
          p.z = mod(off.z - uCam.z + B * 0.5, B) - B * 0.5 + uCam.z;
          float y0 = uCam.y - 6.0;
          p.y = mod(off.y - y0, HH) + y0;
          // tumble
          float ang = t * (1.2 + w * 2.5) + w * 30.0;
          vec3 ax = normalize(vec3(cos(w * 20.0), sin(w * 17.0), 0.6));
          vec3 v = vec3(position.xy * (0.1 + 0.07 * w), 0.0);
          v = v * cos(ang) + cross(ax, v) * sin(ang) + ax * dot(ax, v) * (1.0 - cos(ang));
          vec4 wp = vec4(p + v, 1.0);
          vDist = length(uCam - wp.xyz);
          vUv = uv; vCol = aColor;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,fragmentShader:`
        uniform vec3 uFogColor; uniform float uFogDensity; uniform vec3 uSunColor; uniform float uAmb;
        varying vec2 vUv; varying vec3 vCol; varying float vDist;
        void main(){
          vec2 q = (vUv - 0.5) * 2.0;
          float shape = 1.0 - (q.x * q.x * 1.1 + pow(abs(q.y), 2.0) * 0.9 * (1.0 + 0.4 * q.x));
          if (shape < 0.0) discard;
          vec3 col = vCol * (uAmb + 0.35 * uSunColor) * (0.85 + 0.3 * smoothstep(-0.05, 0.05, abs(q.x) - 0.04));
          float f = 1.0 - exp(-uFogDensity * uFogDensity * vDist * vDist);
          col = mix(col, uFogColor, clamp(f, 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.mesh=new Ni(n,this.mat,e),this.mesh.frustumCulled=!1,t.add(this.mesh)}setCount(t){this.mesh.count=t}}const Vc=Math.PI/180,qe={golden:{label:"Golden mist",sky:"sunset",skyGain:1,skyTop:[.5,.66,.84],skyHor:[.99,.87,.62],sunElev:21,sunAz:35,sunColor:[1,.8,.52],sunInt:6,hemiSky:[.9,.86,.8],hemiGround:[.78,.5,.26],hemiInt:2.4,fog:[.96,.84,.64],fogDensity:.0105,exposure:.95,wet:0,wind:.8,beams:1,leafSat:1,leafLight:1.45,cloud:.15,stars:0,night:0,mist:1},clear:{label:"Clear blue",sky:"day",skyGain:1,skyTop:[.1,.38,.9],skyHor:[.66,.8,.96],sunElev:50,sunAz:120,sunColor:[1,.94,.82],sunInt:6.5,hemiSky:[.72,.76,.86],hemiGround:[.7,.48,.28],hemiInt:2.3,fog:[.74,.83,.95],fogDensity:.0036,exposure:.92,wet:0,wind:1,beams:.35,leafSat:1.08,leafLight:1.5,cloud:.25,stars:0,night:0,mist:.25},overcast:{label:"Overcast / wet",sky:"overcast",skyGain:.9,skyTop:[.6,.64,.68],skyHor:[.8,.81,.8],sunElev:55,sunAz:80,sunColor:[.9,.9,.88],sunInt:.5,hemiSky:[.88,.9,.94],hemiGround:[.58,.45,.34],hemiInt:3.4,fog:[.77,.78,.77],fogDensity:.0068,exposure:1,wet:1,wind:.6,beams:0,leafSat:1.1,leafLight:1.4,cloud:1,stars:0,night:0,mist:.7},night:{label:"Night ride",skyTop:[.015,.03,.09],skyHor:[.07,.1,.18],sunElev:38,sunAz:150,sunColor:[.55,.66,.95],sunInt:.55,hemiSky:[.22,.3,.55],hemiGround:[.1,.1,.14],hemiInt:.75,fog:[.035,.05,.095],fogDensity:.016,exposure:1.25,wet:.3,wind:.6,beams:0,leafSat:.9,leafLight:1,cloud:.1,stars:1,night:1,mist:.5}};qe.redwood={label:"Filtered redwood light",sky:"day",skyGain:1,skyTop:[.38,.58,.8],skyHor:[.86,.92,.84],sunElev:38,sunAz:60,sunColor:[1,.92,.7],sunInt:7.5,hemiSky:[.7,.82,.66],hemiGround:[.6,.38,.22],hemiInt:3.3,fog:[.72,.82,.7],fogDensity:.011,exposure:1.1,wet:.25,wind:.5,beams:1.8,leafSat:1,leafLight:1.3,cloud:.3,stars:0,night:0,mist:1.3};qe.canyon={label:"Desert noon",sky:"day",skyGain:1,skyTop:[.1,.4,.92],skyHor:[.7,.84,.97],sunElev:55,sunAz:150,sunColor:[1,.96,.86],sunInt:7.5,hemiSky:[.55,.72,1],hemiGround:[.75,.42,.25],hemiInt:2.4,fog:[.78,.85,.94],fogDensity:.0026,exposure:.9,wet:0,wind:1,beams:0,leafSat:1.05,leafLight:1.4,cloud:.12,stars:0,night:0,mist:.12};qe.sunset={label:"Sunset glow",sky:"sunset",skyGain:.9,skyTop:[.25,.35,.7],skyHor:[1,.6,.3],sunElev:7,sunAz:250,sunColor:[1,.55,.22],sunInt:7,hemiSky:[.75,.65,.8],hemiGround:[.8,.4,.2],hemiInt:2,fog:[.95,.62,.4],fogDensity:.0045,exposure:.95,wet:0,wind:.9,beams:.6,leafSat:1.05,leafLight:1.4,cloud:.3,stars:0,night:0,mist:.45};qe.coast={label:"Coastal blue",sky:"day",skyGain:1,skyTop:[.14,.42,.9],skyHor:[.8,.89,.96],sunElev:40,sunAz:200,sunColor:[1,.95,.84],sunInt:6.8,hemiSky:[.6,.75,1],hemiGround:[.6,.5,.35],hemiInt:2.3,fog:[.82,.88,.94],fogDensity:.0042,exposure:.92,wet:0,wind:1.3,beams:0,leafSat:1,leafLight:1.4,cloud:.3,stars:0,night:0,mist:.55};qe.bay={label:"Bay afternoon",sky:"day",skyGain:.95,skyTop:[.17,.4,.84],skyHor:[.78,.85,.93],sunElev:30,sunAz:225,sunColor:[1,.88,.7],sunInt:6.6,hemiSky:[.66,.74,.9],hemiGround:[.66,.46,.28],hemiInt:2.3,fog:[.8,.86,.92],fogDensity:.0036,exposure:.93,wet:0,wind:1.1,beams:.4,leafSat:1.05,leafLight:1.45,cloud:.35,stars:0,night:0,mist:.35};qe.dawn={label:"Dawn fog",sky:"sunset",skyGain:.85,skyTop:[.42,.5,.72],skyHor:[1,.74,.66],sunElev:6,sunAz:95,sunColor:[1,.62,.45],sunInt:4.5,hemiSky:[.8,.76,.86],hemiGround:[.6,.42,.3],hemiInt:2.2,fog:[.9,.76,.74],fogDensity:.016,exposure:.98,wet:.4,wind:.4,beams:1.4,leafSat:.95,leafLight:1.3,cloud:.3,stars:0,night:0,mist:1.6};qe.rain={label:"Rain",sky:"overcast",skyGain:.6,skyTop:[.42,.46,.5],skyHor:[.62,.65,.66],sunElev:55,sunAz:80,sunColor:[.9,.9,.88],sunInt:.3,hemiSky:[.8,.83,.88],hemiGround:[.5,.4,.32],hemiInt:2.9,fog:[.56,.6,.62],fogDensity:.015,exposure:.86,wet:1,wind:1.4,beams:0,leafSat:.82,leafLight:1.05,cloud:1,stars:0,night:0,mist:.9,rain:1};function MM(r,t,e){for(const n in t){if(n==="label")continue;const i=t[n];if(typeof i=="string"){r[n]=i;continue}if(Array.isArray(i))for(let s=0;s<i.length;s++)r[n][s]+=(i[s]-r[n][s])*e;else r[n]+=(i-r[n])*e}}const Rf=r=>JSON.parse(JSON.stringify(r));class yM{constructor(t,e,n,i){if(this.scene=t,this.renderer=e,this.camera=n,this.q=i,this.name="golden",this.fogBase=i.post?.7:1,this.fogScale=this.fogBase,this.cur=Rf(qe.golden),this.sunDir=new P(0,1,0),t.fog=new ph(16777215,.006),this.hemi=new y1(16777215,8939076,1),t.add(this.hemi),this.head=new Vd(16773590,0,70,.6,.55,1.6),this.head.position.set(0,-.05,-1.1),this.head.target.position.set(0,-1,-15),n.add(this.head,this.head.target),this.fill=new Ah(16771528,0,7,2),this.fill.position.set(0,-.5,-1.2),n.add(this.fill),this.sun=new Wd(16777215,3),this.sun.castShadow=i.shadows>0,this.sun.castShadow){const a=this.sun.shadow,c=62;a.mapSize.set(i.shadows,i.shadows),a.camera.left=-c,a.camera.right=c,a.camera.top=c,a.camera.bottom=-c,a.camera.near=1,a.camera.far=420,a.bias=-4e-4,a.normalBias=.3,this.shadowExtent=c}t.add(this.sun,this.sun.target);const s=new Dt(new Ui(1,32,16),new Xe({side:sn,depthWrite:!1,fog:!1,uniforms:{uTop:Pt.uSkyTop,uHor:Pt.uSkyHor,uSunDir:Pt.uSunDirWorld,uSunCol:Pt.uSunColor,uTime:Pt.uTime,uCloud:{value:.2},uStars:{value:0},uSkyTex:{value:null},uSkyK:{value:0},uSkyAz:{value:0},uSkyGain:{value:1}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`
          uniform vec3 uTop, uHor, uSunDir, uSunCol; uniform float uTime, uCloud, uStars, uSkyK, uSkyAz, uSkyGain; uniform sampler2D uSkyTex; varying vec3 vDir;
          float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
            return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
          float fbm(vec2 p){ float a = 0.5, s = 0.0; for(int i=0;i<4;i++){ s += a*vn(p); p *= 2.03; a *= 0.5; } return s; }
          void main(){
            vec3 d = normalize(vDir);
            float t = pow(clamp(d.y, 0.0, 1.0), 0.42);
            vec3 col = mix(uHor, uTop, t);
            float s = max(dot(d, uSunDir), 0.0);
            col += uSunCol * (pow(s, 5.0) * 0.28 + pow(s, 48.0) * 0.45 + smoothstep(0.9993, 0.9998, s) * 5.0);
            // clouds
            vec2 cp = d.xz / (d.y + 0.25) * 1.4 + uTime * 0.004;
            float c = fbm(cp * 1.6);
            float cov = smoothstep(1.02 - uCloud * 0.75, 1.1 - uCloud * 0.55, c + 0.12 * uCloud);
            vec3 cc = mix(uHor, vec3(1.0), 0.55) * (0.85 + 0.3 * s * s) + uSunCol * pow(s, 8.0) * 0.4;
            cc = mix(cc, uTop * 0.9 + 0.12, uCloud * 0.6);
            col = mix(col, cc, cov * smoothstep(-0.02, 0.25, d.y) * (0.35 + 0.65 * uCloud));
            if (uStars > 0.01) { vec2 sp = d.xz / (abs(d.y) + 0.35) * 90.0; vec2 id = floor(sp), fr = fract(sp) - 0.5; float h = h21(id); float st = step(0.965, h) * smoothstep(0.35, 0.0, length(fr + (vec2(h21(id + 3.1), h21(id + 7.7)) - 0.5) * 0.5)); st *= 0.6 + 0.4 * sin(uTime * 2.0 + h * 50.0); col += vec3(0.85, 0.9, 1.0) * st * uStars * smoothstep(0.05, 0.4, d.y) * (1.0 - cov * 0.8); }
            if (uSkyK > 0.01) {   // a photographed sky (Poly Haven), turned so its sun sits where the game's sun is
              vec2 suv = vec2(fract(0.595 + (atan(d.z, d.x) - uSkyAz) / 6.2831853), 1.0 - (0.5 - asin(clamp(d.y, -1.0, 1.0)) / 3.14159265) / 0.5625);
              vec3 ph = texture2D(uSkyTex, suv).rgb * uSkyGain;
              ph += uSunCol * (pow(s, 48.0) * 0.3 + smoothstep(0.9993, 0.9998, s) * 5.0);
              ph = mix(ph, uHor, 0.8 * smoothstep(0.045, -0.01, d.y));   // the last few degrees melt into the haze the far hills fade to
              col = mix(col, ph, uSkyK);
            }
            col = mix(col, uHor, smoothstep(0.0, -0.25, d.y));
            gl_FragColor = vec4(col, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`}));s.scale.setScalar(800),s.frustumCulled=!1,s.renderOrder=-10,this.sky=s,t.add(s),this.pmrem=new Pa(e),this.envScene=new La;const o=new Dt(s.geometry,s.material);o.scale.setScalar(50),this.envScene.add(o),this.envGround=new Dt(new Mh(60,24),new nn({color:3154968,fog:!1})),this.envGround.rotation.x=-Math.PI/2,this.envGround.position.y=-1.5,this.envScene.add(this.envGround),this._envT=0,this.shafts=new vM(t,i.beams),this.leaves=new _M(t,900),this.leaves.setCount(i.leaves),this._apply(this.cur)}_sky(t){const e=this.sky.material.uniforms,n=t.sky;if(e.uSkyAz.value=t.sunAz*Vc,e.uSkyGain.value=t.skyGain||1,!n||this.noSky){this._skyKT=0;return}const i=this._skies||(this._skies={});if(i[n]&&i[n].isTexture){e.uSkyTex.value=i[n],this._skyKT=1;return}this._skyKT=0,i[n]||(i[n]=new Promise(s=>new Th().load(`./assets/scan/sky_${n}.jpg`,o=>{o.colorSpace=se,o.wrapS=Di,o.generateMipmaps=!1,o.minFilter=gn,i[n]=o,s(o),this.target&&this.target.sky===n&&(e.uSkyTex.value=o,this._skyKT=1,e.uSkyK.value=1,this.bakeEnv())},void 0,()=>s(null))))}bakeEnv(){const t=this.cur;this.envGround.material.color.setRGB(t.hemiGround[0]*.3,t.hemiGround[1]*.3,t.hemiGround[2]*.3,se).lerp(Pt.uFogColor.value,.35).multiplyScalar(.25+.75*(1-t.night));const n=this._envRT;this._envRT=this.pmrem.fromScene(this.envScene,0,.1,200),lr.set(this._envRT.texture),n&&n.dispose()}setPreset(t,e=!1){qe[t]&&(this.name=t,this.target=qe[t],this._sky(this.target),e?(this.cur=Rf(qe[t]),this._apply(this.cur),this.sky.material.uniforms.uSkyK.value=this._skyKT||0,this.bakeEnv(),this._envT=0):this._envT=3)}_apply(t){const e=(s,o)=>o.setRGB(s[0],s[1],s[2],se);e(t.skyTop,Pt.uSkyTop.value),e(t.skyHor,Pt.uSkyHor.value),e(t.fog,Pt.uFogColor.value),Pt.uFogDensity.value=t.fogDensity*this.fogScale,this.scene.fog.color.copy(Pt.uFogColor.value),this.scene.fog.density=t.fogDensity*this.fogScale,e(t.sunColor,Pt.uSunColor.value),this.hemi.color.setRGB(...t.hemiSky,se),this.hemi.groundColor.setRGB(...t.hemiGround,se),this.hemi.intensity=t.hemiInt,this.sun.color.copy(Pt.uSunColor.value),this.sun.intensity=t.sunInt,this.renderer.toneMappingExposure=t.exposure,Pt.uWet.value=t.wet,Pt.uWind.value=t.wind,Pt.uLeafSat.value=t.leafSat,Pt.uLeafLight.value=t.leafLight,this.sky.material.uniforms.uCloud.value=t.cloud,this.sky.material.uniforms.uStars.value=t.stars,Pt.uMist.value=t.mist,Pt.uNight.value=t.night,this.night=t.night,this.head.intensity=t.night*230,this.fill.intensity=t.night*2.5;const n=t.sunElev*Vc,i=t.sunAz*Vc;this.sunDir.set(Math.cos(n)*Math.cos(i),Math.sin(n),Math.cos(n)*Math.sin(i)).normalize(),Pt.uSunDirWorld.value.copy(this.sunDir)}update(t,e,n,i,s){this.target&&MM(this.cur,this.target,1-Math.exp(-t*1.4));{const a=this.sky.material.uniforms.uSkyK;a.value+=((this._skyKT||0)-a.value)*(1-Math.exp(-t*1.4))}if(this._envT>0){const a=this._envT;this._envT-=t,(this._envT<=0||Math.floor(a)!==Math.floor(this._envT))&&this.bakeEnv()}if(this._apply(this.cur),Pt.uTime.value=e,Pt.uCam.value.copy(this.camera.position),this.sky.position.copy(this.camera.position),this.sun.castShadow){const a=this.shadowExtent,c=2*a/this.q.shadows,l=Math.abs(this.sunDir.y)>.95?new P(1,0,0):new P(0,1,0),h=new P().crossVectors(l,this.sunDir).normalize(),f=new P().crossVectors(this.sunDir,h).normalize(),u=Math.round(n.dot(h)/c)*c,d=Math.round(n.dot(f)/c)*c,m=n.dot(this.sunDir),x=new P().addScaledVector(h,u).addScaledVector(f,d).addScaledVector(this.sunDir,m);this.sun.target.position.copy(x),this.sun.position.copy(x).addScaledVector(this.sunDir,200),this.sun.target.updateMatrixWorld()}else this.sun.position.copy(n).addScaledVector(this.sunDir,100),this.sun.target.position.copy(n),this.sun.target.updateMatrixWorld();this.sun.visible=this.cur.sunInt>.01,Pt.uSunDirView.value.copy(this.sunDir).transformDirection(this.camera.matrixWorldInverse);const o=yr.clamp(1.15-this.sunDir.y*1.1,.25,1);this.shafts.update(this.camera.position,i,this.sunDir,this.cur.beams*o,s)}}const ha=(r,t,e)=>Math.max(t,Math.min(e,r));class bM{constructor(t){this.dom=t,this.keys=new Set,this.look={x:0,y:0},this.move={x:0,y:0},this.run=!1,this.gear=1,this.jumpPressed=!1,this.climbPressed=!1,this.bikePressed=!1,this.locked=!1,this.enabled=!1,this.touch=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1,this.onKey=null,this.sensitivity=.0022,addEventListener("keydown",e=>{e.repeat||(this.keys.add(e.code),e.code==="Space"&&(this.jumpPressed=!0),(e.code==="KeyF"||e.code==="ShiftLeft"||e.code==="ShiftRight")&&(this.boostPressed=!0),e.code==="KeyB"&&(this.bikePressed=!0),this.onKey?.(e))}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>this.keys.clear()),document.addEventListener("mousemove",e=>{this.locked&&(this.look.x+=e.movementX,this.look.y+=e.movementY)}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t,this.onLockChange?.(this.locked)}),this.touch&&this._initTouch()}requestLock(){if(this.touch){this.locked=!0,this.onLockChange?.(!0);return}this.dom.requestPointerLock?.()}cycleGear(){this.gear=(this.gear+1)%6;const t=document.querySelector("#touch-ui .btn-run");t&&(t.textContent=`${this.gear}x`,t.classList.toggle("on",this.gear>0)),this.onGear?.(this.gear)}_initTouch(){const t=document.getElementById("touch-ui");if(!t)return;t.style.display="block";const e=t.querySelector(".stick"),n=t.querySelector(".knob"),i=t.querySelector(".btn-run"),s=t.querySelector(".btn-jump");t.querySelector(".btn-climb"),t.querySelector(".btn-bike");const o=t.querySelector(".btn-night"),a=t.querySelector(".btn-world"),c=t.querySelector(".btn-boost");i.style.display="none",this.ctrl={x:0,rate:0,active:!1},this.started=!1,this.gear=1;let l=null,h=null,f=0,u=0,d=0,m=0,x=0,g=0,p=0,_=!1,y=0,v=0,E=0,T=!1;const w=()=>{this.boostPressed=!0};let S=[],b=0;e.style.opacity=0;const M=150,A=12,U=()=>{l=null,this.ctrl.x=0,this.ctrl.rate=0,this.ctrl.active=!1,n.style.transform="translate(0,0)",e.style.opacity=0},I=k=>{const F=performance.now();for(S.push({t:F,y:k.clientY,g:this.gear});S.length&&F-S[0].t>160;)S.shift();const z=S[0],W=z.y-k.clientY,J=Math.max(1,F-z.t);return W>45&&W/J>.42&&F-b>320?(b=F,this.jumpPressed=!0,this.gear=z.g,m=k.clientY,S=[],!0):!1},N=k=>{const F=ha(k.clientX-d,-M,M),z=k.clientY-m,W=ha(z,-56,56);n.style.transform=`translate(${F}px,${W}px)`,this.ctrl.x=F/M;const J=ha((Math.abs(z)-A)/78,0,1);this.ctrl.rate=z<0?J*1.4:-J*2.4};addEventListener("touchstart",k=>{if(this.enabled)for(const F of k.changedTouches){if(F.target===s){this.jumpPressed=!0;continue}if(F.target===c){this.boostPressed=!0;continue}if(F.target===o){this.onNight?.();continue}if(F.target===a){this.onWorld?.();continue}l===null?(d=F.clientX,m=F.clientY,this.ctrl.active=!0,this.started=!0,e.style.left=`${d}px`,e.style.top=`${m}px`,e.style.bottom="auto",e.style.transform="translate(-50%,-50%)",e.style.opacity=.6,l=F.identifier,S=[],N(F),y=performance.now(),v=F.clientX,E=F.clientY,T=!1):h===null&&(h=F.identifier,f=F.clientX,u=F.clientY,x=performance.now(),g=f,p=u,_=!1)}},{passive:!1}),addEventListener("touchmove",k=>{if(this.enabled){k.preventDefault();for(const F of k.changedTouches)F.identifier===l?(I(F),N(F),Math.hypot(F.clientX-v,F.clientY-E)>14&&(T=!0)):F.identifier===h&&(this.look.x+=(F.clientX-f)*1.5,this.look.y+=(F.clientY-u)*1.5,Math.hypot(F.clientX-g,F.clientY-p)>14&&(_=!0),f=F.clientX,u=F.clientY)}},{passive:!1});const O=k=>{for(const F of k.changedTouches)F.identifier===l&&(!T&&performance.now()-y<260&&w(),U()),F.identifier===h&&(h=null,!_&&performance.now()-x<260&&w());k.touches.length===0&&(U(),h=null)};addEventListener("touchend",O),addEventListener("touchcancel",O),addEventListener("blur",()=>{U(),h=null})}poll(t=.016){const e=Math.min(.05,t);if(this.touch&&this.ctrl&&!this.keys.size){const i=this.ctrl.active&&this.ctrl.rate>0;this.ctrl.active&&this.ctrl.rate&&(this.gear=ha(this.gear+this.ctrl.rate*(i&&this.gear>=4?.3:1)*e,0,5)),!i&&this.gear>4&&(this.gear=Math.max(4,this.gear-.12*e)),this.move.x=this.ctrl.x,this.move.y=this.started&&this.gear>.03?1:0}if(!this.touch||this.keys.size){const i=this.keys,s=(i.has("KeyW")||i.has("ArrowUp")?1:0)-(i.has("KeyS")||i.has("ArrowDown")?1:0),o=(i.has("KeyD")||i.has("ArrowRight")?1:0)-(i.has("KeyA")||i.has("ArrowLeft")?1:0);(!this.touch||s||o)&&(this.move.x=o,this.move.y=s)}this.run=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");const n=Math.hypot(this.move.x,this.move.y);n>1&&!(this.touch&&this.ctrl.active)&&(this.move.x/=n,this.move.y/=n)}consumeLook(){const t={x:this.look.x,y:this.look.y};return this.look.x=this.look.y=0,t}consumeBike(){const t=this.bikePressed;return this.bikePressed=!1,t}consumeClimb(){const t=this.climbPressed;return this.climbPressed=!1,t}consumeBoost(){const t=this.boostPressed;return this.boostPressed=!1,t}consumeJump(){const t=this.jumpPressed;return this.jumpPressed=!1,t}}const jr=new P;function Rn(r,t,e,n,i,s){const o=2*Math.PI*i/4,a=Math.max(s-2*i,0),c=Math.PI/4;jr.copy(t),jr[n]=0,jr.normalize();const l=.5*o/(o+a),h=1-jr.angleTo(r)/c;return Math.sign(jr[e])===1?h*l:a/(o+a)+l+l*(1-h)}class $n extends ln{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new P,c=new P,l=new P(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,m=new P,x=.5/i;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*s,h[g+1]=l.y*Math.sign(a.y)+c.y*s,h[g+2]=l.z*Math.sign(a.z)+c.z*s,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[p+0]=Rn(m,c,"z","y",s,n),u[p+1]=1-Rn(m,c,"y","z",s,e);break;case 1:m.set(-1,0,0),u[p+0]=1-Rn(m,c,"z","y",s,n),u[p+1]=1-Rn(m,c,"y","z",s,e);break;case 2:m.set(0,1,0),u[p+0]=1-Rn(m,c,"x","z",s,t),u[p+1]=Rn(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),u[p+0]=1-Rn(m,c,"x","z",s,t),u[p+1]=1-Rn(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),u[p+0]=1-Rn(m,c,"x","y",s,t),u[p+1]=1-Rn(m,c,"y","x",s,e);break;case 5:m.set(0,0,-1),u[p+0]=Rn(m,c,"x","y",s,t),u[p+1]=1-Rn(m,c,"y","x",s,e);break}}}const ua=(r,t,e)=>{const n=Math.min(1,Math.max(0,(e-r)/(t-r)));return n*n*(3-2*n)};class SM{constructor(){this.group=new te,this.group.visible=!1,this.show=1,this.angle=0,this.steer=0,this.t=0,this.comp=0,this.compV=0;const t=new ie({color:1776414,roughness:.75,metalness:.1,emissive:723724}),e=new ie({color:3421242,roughness:.95,metalness:0,emissive:855310}),n=new ie({color:10132899,roughness:.35,metalness:.5,emissive:1710877}),i=new ie({color:14177820,roughness:.5,metalness:.2,emissive:3805700}),s=new nn({color:16755018});for(const lt of[t,e,n,i,s])lt.fog=!1;for(const lt of[t,n,i])lr.add(lt,1.1);n.metalness=.85,n.roughness=.28,n.emissive.setHex(328966),i.metalness=.45,i.roughness=.32,(this._pm||(this._pm=[])).push([i,0]),this.steerG=new te,this.steerG.position.set(0,-.3,-.56),this.group.add(this.steerG),this._cockpit(t,n);const o=-.6,a=-.2,c=.345,l=Math.hypot(o,a),h=Math.atan2(a,o),f=lt=>[lt*o,lt*a],u=(lt,Nt,q,Z,G,j)=>{const[ot,pt]=f(Nt),[ut,vt]=f(q),Q=Math.abs(q-Nt)*l,it=new Dt(new be(Z,G,Q,10),j);return it.position.set(lt,(ot+ut)/2,(pt+vt)/2),it.rotation.x=h,this.steerG.add(it),it},d=.068,m=.26,[x,g]=f(m),p=new Dt(new $n(d*2+.03,.024,.042,3,.008),t);p.position.set(0,x,g),p.rotation.x=h,this.steerG.add(p),u(0,-.05,m,.016,.016,t);const _=new ie({color:2060248,roughness:.3,metalness:.7,fog:!1});(this._pm||(this._pm=[])).push([_,1]),lr.add(_,1.1);const y=new ie({color:13146698,roughness:.25,metalness:.85,fog:!1});for(const lt of[-1,1]){const[Nt,q]=f(m-.05),Z=new Dt(new be(.016,.016,.022,16),_);Z.position.set(lt*d,Nt,q),Z.rotation.x=h,this.steerG.add(Z);const G=new Dt(new be(.009,.011,.012,12),t);G.position.set(lt*d,Nt+.016,q+.006),G.rotation.x=h,this.steerG.add(G),u(lt*d,m,.48,.0125,.0125,y),u(lt*d,.4,.99,.0165,.014,t);const[j,ot]=f(1),pt=new Dt(new ln(.02,.034,.034),i);pt.position.set(lt*d,j,ot),this.steerG.add(pt)}const[v,E]=f(.36),T=new Dt(new ln(d*2,.016,.026),t);T.position.set(0,v,E-.045),T.rotation.x=h,this.steerG.add(T);const w=new Dt(new ln(.02,.05,.034),i);w.position.set(.05,o+.1,a+.02),this.steerG.add(w),this.wheel=new te,this.wheel.position.set(0,o,a),this.steerG.add(this.wheel);const S=new Dt(new Es(c,.04,10,56),e);S.rotation.y=Math.PI/2,S.scale.z=1.2,this.wheel.add(S);const b=new Dt(new Es(c-.05,.012,6,56),n);b.rotation.y=Math.PI/2,this.wheel.add(b);const M=new ln(.03,.026,.045),A=new ie({color:5921378,roughness:.9,emissive:1315862});A.fog=!1;const U=new Ni(M,A,80),I=new Ht,N=new Tn,O=new wn,k=new P,F=new P(1,1,1);let z=0;for(let lt=0;lt<40;lt++){const Nt=lt/40*Math.PI*2;for(const q of[-1,1]){const Z=Nt+(q>0?Math.PI/40:0);k.set(q*.022,Math.cos(Z)*(c+.038),Math.sin(Z)*(c+.038)),O.set(-Z+Math.PI/2,0,q*.35),N.setFromEuler(O),I.compose(k,N,F),U.setMatrixAt(z++,I)}}this.wheel.add(U);const W=new be(.003,.003,c-.06,4);for(let lt=0;lt<18;lt++){const Nt=lt/18*Math.PI*2,q=c-.06,Z=new Dt(W,n);Z.position.set(lt%2?.012:-.012,Math.cos(Nt)*q/2,Math.sin(Nt)*q/2),Z.rotation.x=Nt,this.wheel.add(Z)}const J=new Dt(new be(.1,.1,.004,24),n);J.rotation.z=Math.PI/2,J.position.x=.035,this.wheel.add(J);const ct=new Dt(new be(.016,.016,.136,10),i);ct.rotation.z=Math.PI/2,this.wheel.add(ct),this.R=c;for(const lt of this.group.children)lt.traverse(Nt=>{Nt.castShadow=!1,Nt.receiveShadow=!1,Nt.frustumCulled=!1})}setPaint(t,e){for(const[n,i]of this._pm||[])n.color.setHex(i?e:t),i||n.emissive.setHex(t).multiplyScalar(.22)}_cockpit(t,e){const n=this.steerG,i=E=>{const T=new ie(E);return T.fog=!1,lr.add(T,1.1)},s=i({color:1315862,roughness:.38,metalness:.55}),o=i({color:1842207,roughness:.92,metalness:0}),a=i({color:2060248,roughness:.3,metalness:.75});(this._pm||(this._pm=[])).push([a,1]);const c=i({color:12106946,roughness:.25,metalness:.9}),l=i({color:2302759,roughness:.78,metalness:0}),h=i({color:4868946,roughness:.55,metalness:.1}),f=i({color:921104,roughness:.5,metalness:.1}),u=(E,T,w)=>new P(E,T,w),d=(E,T,w=0,S=0,b=0,M=0,A=0,U=0)=>{const I=new Dt(E,T);return I.position.set(w,S,b),I.rotation.set(M,A,U),n.add(I),I},m=(E,T,w,S)=>{const b=T.clone().sub(E),M=b.length(),A=new Dt(new Xa(w,Math.max(.001,M),4,10),S);return A.position.copy(E).addScaledVector(b,.5),A.quaternion.setFromUnitVectors(u(0,1,0),b.normalize()),n.add(A),A},x=(E,T,w,S=14)=>{const b=new Ar;return b.tube(E,T,S,1),d(b.build(),w)},g=-.045,p=.035,_=E=>{const T=Math.abs(E);return u(E,p+.018*ua(.06,.22,T),g+.03*Math.pow(ua(.05,.39,T),1.4))};this.barAt=_;const y=[],v=[];for(let E=0;E<=48;E++){const T=-.39+.78*E/48,w=Math.abs(T);y.push(_(T)),v.push(w<.045?.0175:.0111+.0064*(1-ua(.045,.14,w)))}x(y,v,s,16),d(new $n(.044,.04,.06,3,.008),s,0,p-.004,g/2+.004),d(new $n(.05,.046,.016,3,.006),s,0,p,g-.014);for(const[E,T]of[[-.016,.014],[.016,.014],[-.016,-.014],[.016,-.014]])d(new be(.0038,.0038,.006,10),c,E,p+T,g-.024,Math.PI/2);d(new be(.019,.019,.008,20),s,0,p+.024,.006),d(new be(.0055,.0055,.004,12),c,0,p+.029,.006);for(let E=0;E<2;E++)d(new be(.0185,.0185,.009,20),E?a:s,0,p-.032-E*.01,.006);for(const E of[-1,1]){const T=[],w=[];for(let k=0;k<=40;k++){const F=E*(.258+.13*k/40);T.push(_(F)),w.push(.0158+(k%2?.0012:0)+.002*ua(.85,1,k/40))}E<0&&(T.reverse(),w.reverse()),x(T,w,o,14);const S=_(E*.252),b=_(E*.389);for(const[k,F]of[[S,a],[b,s]])d(new be(.0182,.0182,.009,18),F,k.x,k.y,k.z,0,0,Math.PI/2);const M=_(E*.215);d(new be(.02,.02,.016,16),s,M.x,M.y,M.z,0,0,Math.PI/2),d(new $n(.03,.022,.05,3,.006),s,M.x,M.y+.004,M.z-.03),d(new $n(.022,.01,.028,2,.004),a,M.x,M.y+.019,M.z-.032);const U=[u(M.x+E*.008,M.y-.004,M.z-.056),u(M.x+E*.04,M.y-.01,M.z-.06),u(M.x+E*.085,M.y-.016,M.z-.05),u(M.x+E*.11,M.y-.024,M.z-.04)];x(U,[.0055,.0048,.0042,.0045],s,8),d(new Ui(.0055,10,8),c,U[3].x,U[3].y,U[3].z);const I=_(E*.235);d(new $n(.026,.018,.03,2,.005),s,I.x,I.y-.022,I.z+.008),d(new $n(.024,.006,.026,2,.003),E>0?c:s,I.x+E*.016,I.y-.03,I.z+.028,-.4,0,0);const N=new Wl([u(M.x,M.y+.006,M.z-.05),u(M.x*.7,M.y+.05,M.z-.12),u(E*.07,p+.03,-.16),u(E*.03,p-.06,-.12),u(E*.02,p-.2,-.02)]);d(new Ua(N,40,.0028,6),f);const O=new Wl([u(I.x,I.y-.024,I.z-.01),u(E*.16,p-.01,-.12),u(E*.05,p-.03,-.13),u(E*.015,p-.2,-.01)]);d(new Ua(O,32,.0024,6),f),this._hand(E,_,m,d,u,l,h,a)}}_hand(t,e,n,i,s,o,a,c){const l=.026300000000000004,h=(T,w)=>{const S=e(T);return s(T,S.y+l*Math.cos(w),S.z-l*Math.sin(w))},f=[[.3,.0095],[.322,.0092],[.343,.0085]];for(const[T,w]of f){const S=t*T,b=[-.35,.55,1.45,2.3,2.9].map(A=>h(S,A));n(b[0],b[1],w,o),n(b[1],b[2],w*.96,o),n(b[2],b[3],w*.9,o),n(b[3],b[4],w*.85,o);const M=h(S,-.2);i(new Ui(w*1.15,10,8),a,M.x,M.y+.002,M.z+.002)}const u=e(t*.215),d=h(t*.279,-.3),m=s(u.x+t*.07,u.y+.004,u.z-.045),x=s(u.x+t*.1,u.y-.004,u.z-.052),g=s(u.x+t*.112,u.y-.018,u.z-.046);n(d,m,.0098,o),n(m,x,.0092,o),n(x,g,.0087,o);const p=e(t*.318);i(new $n(.094,.034,.088,4,.016),o,p.x+t*.002,p.y+.026,p.z+.05,.42,t*-.08,0),i(new $n(.066,.012,.03,3,.005),a,p.x+t*.004,p.y+.043,p.z+.032,.42,t*-.08,0),i(new $n(.06,.006,.012,2,.003),c,p.x+t*.004,p.y+.041,p.z+.062,.42,t*-.08,0);const _=s(t*.285,p.y+.004,p.z+.05),y=s(t*.272,p.y-.018,p.z+.02),v=s(t*.27,p.y-.026,p.z-.008);n(_,y,.0115,o),n(y,v,.0102,o);const E=s(p.x+t*.012,p.y+.012,p.z+.1);n(E,s(p.x+t*.06,p.y-.05,p.z+.3),.034,o),i(new be(.037,.037,.03,16),a,E.x,E.y,E.z+.01,1.2,0,t*.25)}land(t){Number.isFinite(t)&&(this.compV=(Number.isFinite(this.compV)?this.compV:0)-Math.min(1.4,t*.16))}update(t,e,n,i,s,o=0,a=0){if(this.t+=t,this.show+=((e?1:0)-this.show)*Math.min(1,t*7),this.group.visible=this.show>.02,!this.group.visible)return;this.angle-=(s?n*.5:n)/(this.R+.05)*t,this.wheel.rotation.x=this.angle,this.steer+=(i-this.steer)*Math.min(1,t*14),this.steerG.rotation.y=-this.steer*.42;const c=260,l=2*Math.sqrt(c)*.42;Number.isFinite(this.comp)||(this.comp=0),Number.isFinite(this.compV)||(this.compV=0),this.compV+=(-c*this.comp-l*this.compV)*t,this.comp=Math.max(-.11,Math.min(.05,this.comp+this.compV*t)),this.baseY==null&&(this.baseY=this.steerG.position.y,this.wheelY0=this.wheel.position.y),this.steerG.position.y=this.baseY+this.comp*.55,this.wheel.position.y=this.wheelY0-this.comp*.45,this.steerG.rotation.x=this.comp*.5;const h=s?0:Math.min(1,n/10)*(.003+.012*a);this.group.position.set(Math.sin(this.t*31)*h*.5,-(1-this.show)*.9+Math.sin(this.t*43)*h,0);const f=s?Math.max(-.22,Math.min(.2,o*.025)):0;this.tilt=(this.tilt||0)+(f-(this.tilt||0))*Math.min(1,t*6),this.group.rotation.x=this.tilt,this.group.position.y+=this.tilt*.25}}const Mi=(r,t=.9)=>{const e=new ie({color:r,roughness:t,metalness:0});return e.emissive=new At(r).multiplyScalar(.1),e},Jt={deer:Mi(10119740),deerBelly:Mi(14271394),deerDark:Mi(3811868),tail:Mi(15920612),antler:Mi(13218958),inner:Mi(14202528),bear:Mi(3088665),bearSnout:Mi(8018755),eye:Mi(328965,.3)},Me={sphere:new Ui(1,16,12),cyl:new be(1,.78,1,10),cone:new qa(1,1,8)};function ye(r,t,e,n,i,s,o,a,c){const l=new Dt(r,t);return l.scale.set(e,n,i),l.position.set(s,o,a),l.castShadow=!0,c.add(l),l}function ns(r,t,e,n,i,s,o,a,c){const l=new te;l.position.set(t,e,n),r.add(l),ye(Me.cyl,a,o*1.25,i/2,o*1.25,0,-i/2,0,l);const h=new te;return h.position.set(0,-i,0),l.add(h),ye(Me.cyl,a,o,s/2,o,0,-s/2,0,h),ye(Me.cyl,c,o*1.15,s*.06,o*1.35,0,-s*.97,o*.2,h),{up:l,lo:h,l1:i,l2:s}}function wM(r){const t=new te,e=new te;e.position.y=.98,t.add(e),ye(Me.sphere,Jt.deer,.22,.25,.5,0,0,0,e),ye(Me.sphere,Jt.deerBelly,.19,.16,.44,0,-.1,.02,e),ye(Me.sphere,Jt.deer,.21,.24,.26,0,.02,.3,e),ye(Me.sphere,Jt.deer,.22,.25,.28,0,.03,-.3,e);const n=new te;n.position.set(0,.1,.46),e.add(n),ye(Me.cyl,Jt.deer,.085,.27,.085,0,.27,0,n);const i=new te;i.position.set(0,.55,0),i.rotation.x=1,n.add(i),ye(Me.sphere,Jt.deer,.085,.1,.13,0,0,.02,i),ye(Me.cyl,Jt.deer,.05,.1,.05,0,0,.17,i).rotation.x=Math.PI/2,ye(Me.sphere,Jt.deerDark,.042,.04,.04,0,0,.27,i);const s=[];for(const c of[-1,1]){const l=new te;if(l.position.set(c*.08,.07,-.03),i.add(l),l.rotation.z=-c*.7,l.rotation.x=-.3,ye(Me.sphere,Jt.deer,.035,.1,.018,0,.09,0,l),ye(Me.sphere,Jt.inner,.022,.07,.01,0,.09,.01,l),ye(Me.sphere,Jt.eye,.016,.016,.016,c*.075,.03,.07,i),s.push(l),r){const h=ye(Me.cyl,Jt.antler,.012,.2,.012,c*.05,.2,-.02,i);h.rotation.z=-c*.3,h.rotation.x=-.2;const f=ye(Me.cyl,Jt.antler,.009,.1,.009,c*.11,.3,-.05,i);f.rotation.z=c*.5;const u=ye(Me.cyl,Jt.antler,.009,.08,.009,c*.09,.25,.03,i);u.rotation.x=.9}}const o=new te;o.position.set(0,.14,-.52),e.add(o),ye(Me.sphere,Jt.tail,.05,.12,.04,0,-.04,-.02,o);const a=[ns(e,-.12,-.12,.32,.5,.5,.032,Jt.deer,Jt.deerDark),ns(e,.12,-.12,.32,.5,.5,.032,Jt.deer,Jt.deerDark),ns(e,-.12,-.1,-.32,.5,.5,.036,Jt.deer,Jt.deerDark),ns(e,.12,-.1,-.32,.5,.5,.036,Jt.deer,Jt.deerDark)];return{g:t,body:e,neck:n,head:i,tail:o,ears:s,legs:a,base:.98,scale:1,speed:11.5,bound:.22,kind:"deer",neckRest:.5,neckGraze:1.75}}function TM(){const r=new te,t=new te;t.position.y=.66,r.add(t),ye(Me.sphere,Jt.bear,.36,.36,.62,0,0,0,t),ye(Me.sphere,Jt.bear,.37,.37,.4,0,0,-.42,t),ye(Me.sphere,Jt.bear,.34,.38,.36,0,.06,.38,t);const e=new te;e.position.set(0,.06,.62),t.add(e),ye(Me.sphere,Jt.bear,.2,.2,.22,0,0,.05,e);const n=new te;n.position.set(0,0,.2),e.add(n),ye(Me.sphere,Jt.bear,.17,.16,.19,0,0,.04,n),ye(Me.sphere,Jt.bearSnout,.09,.08,.12,0,-.04,.2,n),ye(Me.sphere,Jt.eye,.04,.03,.03,0,0,.31,n);const i=[];for(const a of[-1,1]){const c=ye(Me.sphere,Jt.bear,.055,.055,.035,a*.12,.14,-.02,n);i.push(c),ye(Me.sphere,Jt.eye,.016,.016,.016,a*.08,.05,.16,n)}const s=new te;s.position.set(0,.05,-.78),t.add(s),ye(Me.sphere,Jt.bear,.05,.05,.05,0,0,0,s);const o=[ns(t,-.2,-.2,.4,.3,.26,.085,Jt.bear,Jt.bear),ns(t,.2,-.2,.4,.3,.26,.085,Jt.bear,Jt.bear),ns(t,-.2,-.2,-.4,.3,.26,.095,Jt.bear,Jt.bear),ns(t,.2,-.2,-.4,.3,.26,.095,Jt.bear,Jt.bear)];return{g:r,body:t,neck:e,head:n,tail:s,ears:i,legs:o,base:.66,scale:1,speed:9,bound:.08,kind:"bear",neckRest:0,neckGraze:.55}}class EM{constructor(t,e){this.scene=t,this.audio=e,this.animals=[],this.timer=3,this.t=0}_spawn(t,e,n,i){const s=-Math.sin(t.yaw),o=-Math.cos(t.yaw);for(let a=0;a<16;a++){const c=(Math.random()-.5)*1.3,l=38+Math.random()*40,h=Math.cos(c),f=Math.sin(c),u=t.pos.x+(s*h-o*f)*l,d=t.pos.z+(s*f+o*h)*l;if(e.height(u,d)<St.waterLevel+.8||e.slope(u,d)>.5||e.macro(u,d)>95||e.trailDistance(u,d)<3.5&&!i)continue;const g=Math.random()<.3,p=g?1:1+(Math.random()<.5?1+(Math.random()*2|0):0);for(let _=0;_<p;_++){const y=g?TM():wM(Math.random()<.35&&_===0),v=(g?1+Math.random()*.2:.92+Math.random()*.16)*(_?.8:1);y.g.scale.setScalar(v),y.scale=v,y.x=u+(Math.random()-.5)*4*_,y.z=d+(Math.random()-.5)*4*_,y.y=e.height(y.x,y.z),y.heading=Math.atan2(-s,-o)+(Math.random()-.5)*3,y.state="idle",y.phase=Math.random()*6,y.gait=0,y.spd=0,y.hoofT=0,y.headUp=Math.random()<.35?1:0,y.nextLook=1+Math.random()*4,y.earT=Math.random()*3,y.look=0,y.avoid=Math.random()<.5?1:-1,y.fleeDir=0,y.st=0,y.hop=0,y.pitch=0,y.g.position.set(y.x,y.y,y.z),y.g.rotation.y=y.heading,this.scene.add(y.g),this.animals.push(y)}return!0}return!1}update(t,e,n,i){this.t+=t,this.timer-=t,this.timer<=0&&(this.timer=8+Math.random()*14,this.animals.length<4&&this._spawn(e,n,i));const s=e.pos.x,o=e.pos.z,a=e.speed,c=e.vel?.x||0,l=e.vel?.z||0,h=Math.hypot(c,l);for(let f=this.animals.length-1;f>=0;f--){const u=this.animals[f],d=u.x-s,m=u.z-o,x=Math.hypot(d,m)||.001,g=h>1.5?(c*d+l*m)/(h*x):0,p=(u.kind==="bear"?18:24)+a*1.5,_=g>.6&&x<p||x<7||this.animals.some(k=>k.state==="flee"&&k!==u&&Math.hypot(k.x-u.x,k.z-u.z)<12);u.state==="idle"&&_&&(u.state="alert",u.st=.55+Math.random()*.4,u.headUp=1,u.heading=Math.atan2(-d,-m),u.fleeDir=Math.atan2(d,m)+(Math.random()-.5)*.7,this.audio?.startle(u.kind,Gt(-Math.sin(e.yaw-Math.atan2(-d,-m))*.8,-1,1),Gt(1-x/80,.2,1))),u.state==="alert"&&(u.st-=t,u.st<=0&&(u.state="flee",u.heading=u.fleeDir)),u.state==="idle"&&(u.nextLook-=t,u.nextLook<=0&&(u.headUp=u.headUp?0:1,u.nextLook=u.headUp?1.5+Math.random()*2.5:4+Math.random()*6));const y=u.state==="flee"?u.speed*(u.state==="flee"&&x>45?.75:1):0;if(u.spd+=Gt(y-u.spd,-14*t,7*t),u.spd>.05){const k=u.x-Math.sin(u.heading)*u.spd*t,F=u.z-Math.cos(u.heading)*u.spd*t,z=this._p||(this._p=new P);z.set(k,u.y,F),i.collide(z,.55),Math.hypot(z.x-k,z.z-F)>.01&&(u.fleeDir+=u.avoid*2.2*t),n.height(z.x,z.z)<St.waterLevel+.3||n.slope(z.x,z.z)>1.1?u.fleeDir+=u.avoid*2.6*t:(u.x=z.x,u.z=z.z);let J=u.fleeDir-u.heading;J=Math.atan2(Math.sin(J),Math.cos(J)),u.heading+=Gt(J,-3.2*t,3.2*t)}const v=n.height(u.x,u.z);u.y=Zt(u.y,v,1-Math.exp(-12*t));const E=Gt(u.spd/u.speed,0,1);u.gait=Zt(u.gait,E,1-Math.exp(-8*t)),u.phase+=t*(u.kind==="deer"?3.4:2.9)*u.spd*.9*(u.spd>.05?1:0)/3;const T=u.phase*Math.PI*2/1,w=.85*u.gait,S=Math.sin(T),b=Math.sin(T-.9),M=(k,F,z)=>{k.up.rotation.x=F*w,k.lo.rotation.x=-Math.max(0,-Math.cos(T+(z||0))*.5+.35)*1.5*u.gait-.05*(1-u.gait)};M(u.legs[0],S,0),M(u.legs[1],Math.sin(T+.35),.35),M(u.legs[2],b,-.9),M(u.legs[3],Math.sin(T-.9+.35),-.55),u.hop=Math.abs(Math.sin(T*.5))*u.bound*u.gait*u.scale,u.pitch=-Math.sin(T)*.1*u.gait,u.body.rotation.x=u.pitch,u.body.position.y=u.base;const A=u.neckRest,U=u.neckGraze;let I=u.state==="flee"?u.kind==="deer"?.95:.3:u.headUp?A:U;u.neck.rotation.x=Zt(u.neck.rotation.x,I+(u.state==="flee"?Math.sin(T)*.06:0),1-Math.exp(-5*t)),u.state==="idle"&&!u.headUp&&u.kind==="deer"&&(u.neck.rotation.x+=Math.sin(this.t*6+u.phase)*.004),u.earT-=t,u.earT<=0&&(u.earT=1.5+Math.random()*4,u.flick=.25),u.flick>0&&(u.flick-=t);const N=u.flick>0?Math.sin((.25-u.flick)*40)*.35:0;u.kind==="deer"&&(u.ears[0].rotation.x=-.3+N,u.ears[1].rotation.x=-.3-N,u.ears.forEach((k,F)=>{k.rotation.z=(F?1:-1)*(u.state==="idle"?.7:.35)})),u.tail.rotation.x=u.state==="flee"?-1.1:u.state==="alert"?-.7:0,u.g.position.set(u.x,u.y+u.hop,u.z);let O=u.heading-u.g.rotation.y;if(O=Math.atan2(Math.sin(O),Math.cos(O)),u.g.rotation.y+=O*(1-Math.exp(-(u.state==="alert"?10:8)*t)),u.state==="flee"&&u.spd>3){const k=Math.floor(T/Math.PI);if(k!==u.lastCyc){u.lastCyc=k;const F=Gt(Math.sin(Math.atan2(-d,-m)-e.yaw+Math.PI)*.8,-1,1);this.audio?.hoof(Gt(1-x/70,0,1),F,u.kind==="bear")}}x>(u.state==="flee"?90:130)&&(this.scene.remove(u.g),this.animals.splice(f,1))}}clear(){for(const t of this.animals)this.scene.remove(t.g);this.animals.length=0}}const pn=(r,t=.8,e=0)=>{const n=new ie({color:r,roughness:t,metalness:e});return n.emissive=new At(r).multiplyScalar(.1),lr.add(n,.8)},AM={tire:pn(1842206,.95),frame:pn(14702107,.32,.45),alloy:pn(9277590,.28,.85),jersey:pn(2071472,.85),pants:pn(2303532,.9),helmet:pn(15921902,.25),skin:pn(12946539,.8),pack:pn(2763309,.9),shoe:pn(1710620,.8),glove:pn(2960689,.85),glass:pn(789520,.2,.3),black:pn(1579034,.6,.1)},ve={sphere:new Ui(1,20,14),cyl:new be(1,.82,1,14),tube:new be(1,1,1,12),box:new ln(1,1,1),tire:new Es(.335,.052,12,56),rim:new Es(.3,.013,6,48),disc:new be(1,1,1,24)};function Ae(r,t,e,n,i,s,o,a,c){const l=new Dt(r,t);return l.scale.set(e,n,i),l.position.set(s,o,a),l.castShadow=!0,c.add(l),l}function We(r,t,e){const n=new Dt(ve.cyl,r);n.castShadow=!0,e.add(n);const i=new P(0,1,0),s=new P;return n.setSpan=(o,a)=>{s.subVectors(a,o);const c=s.length();n.position.copy(o).addScaledVector(s,.5),n.scale.set(t,c,t),n.quaternion.setFromUnitVectors(i,s.divideScalar(c||1))},n}let fa;function RM(){if(fa)return fa;const r=document.createElement("canvas");r.width=r.height=64;const t=r.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,60,50,1)"),e.addColorStop(.25,"rgba(255,30,30,0.55)"),e.addColorStop(1,"rgba(255,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),fa=new mh({map:new zi(r),blending:pr,depthWrite:!1,fog:!1,transparent:!0}),fa}class Ka{constructor(t,e={}){this.scene=t,this.alive=!1,this.mode=e.mode||"lead",this.rel0=e.rel??14,this.off=e.off??0,this.amp=e.amp??10,this.w=e.w??.14,this.ph=e.ph??0,this.tt=0;const n={...AM,jersey:pn(e.color??2071472,.85),helmet:pn(e.helmet??15921902,.5)};this.tailMat=new nn({color:new At(.35,.02,.02)});const i=this.g=new te;i.visible=!1,t.add(i),this.rig=new te,this.rig.position.y=.03,i.add(this.rig);const s=this.rig;this.wf=new te,this.wf.position.set(0,.36,.62),s.add(this.wf),this.wr=new te,this.wr.position.set(0,.36,-.58),s.add(this.wr);for(const a of[this.wf,this.wr]){const c=new Dt(ve.tire,n.tire);c.rotation.y=Math.PI/2,c.castShadow=!0,a.add(c);const l=new Dt(ve.rim,n.alloy);l.rotation.y=Math.PI/2,a.add(l);for(let h=0;h<8;h++){const f=Ae(ve.tube,n.alloy,.0035,.3,.0035,0,0,0,a);f.rotation.x=h*Math.PI/8}Ae(ve.disc,n.alloy,.07,.04,.07,0,0,0,a).rotation.z=Math.PI/2,Ae(ve.disc,n.alloy,.12,.006,.12,.05,0,0,a).rotation.z=Math.PI/2;for(let h=0;h<28;h++){const f=h/28*Math.PI*2,u=Ae(ve.box,n.tire,.07,.022,.03,0,Math.sin(f)*.385,Math.cos(f)*.385,a);u.rotation.x=-f,u.castShadow=!1}}this.limbs={down:We(n.black,.05,s),top:We(n.frame,.024,s),seatT:We(n.frame,.024,s),forkL:We(n.alloy,.02,s),forkR:We(n.alloy,.02,s),stay:We(n.frame,.018,s),stem:We(n.alloy,.022,s),post:We(n.alloy,.016,s),crankL:We(n.alloy,.016,s),crankR:We(n.alloy,.016,s),thighL:We(n.pants,.082,s),shinL:We(n.pants,.06,s),thighR:We(n.pants,.082,s),shinR:We(n.pants,.06,s),armL:We(n.jersey,.052,s),armR:We(n.jersey,.052,s),foreL:We(n.jersey,.044,s),foreR:We(n.jersey,.044,s)},Ae(ve.tube,n.alloy,.011,.33,.011,0,1.03,.47,s).rotation.z=Math.PI/2,Ae(ve.sphere,n.black,.12,.04,.2,0,.945,-.3,s),Ae(ve.disc,n.alloy,.075,.012,.075,0,.34,0,s).rotation.z=Math.PI/2,Ae(ve.sphere,n.black,.06,.07,.1,0,.5,-.02,s),this.joints={};for(const a of["kneeL","kneeR","elbL","elbR"])this.joints[a]=Ae(ve.sphere,a.startsWith("k")?n.pants:n.jersey,a.startsWith("k")?.066:.048,a.startsWith("k")?.066:.048,a.startsWith("k")?.066:.048,0,0,0,s);this.feet=[Ae(ve.sphere,n.shoe,.055,.045,.12,0,0,0,s),Ae(ve.sphere,n.shoe,.055,.045,.12,0,0,0,s)],this.hands=[Ae(ve.sphere,n.glove,.05,.05,.05,0,0,0,s),Ae(ve.sphere,n.glove,.05,.05,.05,0,0,0,s)],Ae(ve.sphere,n.pants,.17,.11,.15,0,.97,-.28,s),Ae(ve.sphere,n.tire,.012,.012,.012,0,0,0,s).visible=!1,this.tailMat&&Ae(ve.box,this.tailMat,.07,.05,.03,0,.9,-.44,s),this.glow=new Ad(RM()),this.glow.position.set(0,.9,-.47),this.glow.scale.setScalar(.7),this.glow.visible=!1,s.add(this.glow),this.body=new te,s.add(this.body),Ae(ve.sphere,n.jersey,.19,.29,.13,0,.26,0,this.body),Ae(ve.sphere,n.jersey,.22,.07,.12,0,.5,0,this.body),Ae(ve.sphere,n.pack,.16,.23,.08,0,.3,-.14,this.body),Ae(ve.tube,n.skin,.045,.06,.045,0,.57,.02,this.body),Ae(ve.sphere,n.skin,.088,.105,.095,0,.67,.05,this.body),Ae(ve.sphere,n.glass,.085,.03,.03,0,.675,.135,this.body);const o=Ae(ve.sphere,n.helmet,.115,.085,.15,0,.73,.03,this.body);o.rotation.x=-.15,Ae(ve.sphere,n.helmet,.09,.012,.07,0,.7,.16,this.body).rotation.x=.25,Ae(ve.box,this.tailMat,.05,.03,.02,0,.72,-.14,this.body),this.crank=0,this.speed=0,this.vy=0,this.air=!1,this.h=0,this.pitchS=0,this._a=new P,this._b=new P,this._c=new P,this._pt={}}place(t,e,n=this.rel0){const i=e.nearestCorridor(t.pos.x,t.pos.z);if(i.dist>16)return this.alive=!1,this.g.visible=!1,!1;const s=e.corridorAt(i.which,i.u,this._pt),o=-Math.sin(t.yaw),a=-Math.cos(t.yaw);this.which=i.which,this.dir=Math.sign(o*s.tx+a*s.tz)||1,this.u=i.u+this.dir*(n/s.ds),this.speed=Math.max(5,t.speed),this.vy=0,this.air=!1;const c=e.corridorAt(this.which,this.u,this._pt);return this.x=c.x,this.z=c.z,this.y=e.height(this.x,this.z),this.heading=Math.atan2(this.dir*c.tx,this.dir*c.tz),this.g.position.set(this.x,this.y,this.z),this.g.rotation.y=this.heading,this.lastGy=this.y,this.gvS=0,this.alive=!0,this.g.visible=!0,this.lastX=this.x,this.lastZ=this.z,this.lastY=this.y,this.gap=n,this.tt=0,!0}placeAt(t,e,n,i=1){this.which=e,this.dir=i,this.u=n,this.speed=0,this.vy=0,this.air=!1,this.go=!1,this.st="cruise",this.stT=0,this.cool=0,this.mul=1,this.cap=1/0,this.wob=0,this._miss=0,this.latT=void 0;const s=t.corridorAt(e,n,this._pt),o=this.off*Math.min(1,s.half*.7);this.latS=o,this.x=s.x-s.tz*o,this.z=s.z+s.tx*o,this.y=t.height(this.x,this.z),this.heading=Math.atan2(i*s.tx,i*s.tz),this.g.position.set(this.x,this.y,this.z),this.g.rotation.y=this.heading,this.lastGy=this.y,this.gvS=0,this.alive=!0,this.g.visible=!0,this.lastX=this.x,this.lastZ=this.z,this.lastY=this.y,this.tt=0}update(t,e,n,i,s=0){if(this.tailMat.color.setRGB(s?5:.35,s?.15:.02,s?.1:.02),this.glow.visible=s>.5,this.tt+=t,!this.alive){this.retry=(this.retry||0)-t,this.retry<=0&&(this.retry=2,e.pos&&this.place(e,n));return}const o=this.x-e.pos.x,a=this.z-e.pos.z,c=Math.hypot(o,a);if(this.mode==="racer"||this.mode==="oncoming")this.g.visible=c<260;else if(c>(this.mode==="lead"?95:70)){this.place(e,n,this.mode==="lead"?this.rel0:-6-Math.random()*10);return}const l=n.corridorAt(this.which,this.u,this._pt),h=n.height(this.x,this.z),f=this.x+l.tx*this.dir*3,u=this.z+l.tz*this.dir*3,d=(n.height(f,u)-h)/3;let m=14.2*(d<0?1-d*.8:Gt(1-d*.35,.8,1.25));const x=o*-Math.sin(e.yaw)+a*-Math.cos(e.yaw);if(this.mode==="oncoming")m=this.base;else if(this.mode==="racer")m=!this.go||this.stop?0:Math.min(this.cap??1/0,this.base/14.2*m*(this.band||1)*(this.mul||1)*(1+.03*Math.sin(this.tt*.23+this.base)));else if(this.mode==="lead")x>0&&c>16&&(m=Math.min(m,Math.max(e.speed*1.03,3.5)));else{const k=this.amp*Math.sin(this.tt*this.w+this.ph);m=Gt(e.speed+1.4*(k-x),0,15.5)*(d<0?1-d*.5:Gt(1-d*.3,.75,1.2)),e.speed<.4&&Math.abs(k-x)<2&&(m=0)}this.air||(this.speed+=(m-this.speed)*Math.min(1,t*(this.stop?3.2:1.5)));const g=this.speed*t/l.ds;this.u+=this.dir*g;const p=n.corridorAt(this.which,this.u,this._pt);(this.mode==="racer"||this.mode==="oncoming")&&(this.latS=(this.latS??this.off*p.half*.6)+((this.latT??this.latS??0)-(this.latS??0))*Math.min(1,t*2.6));const _=this.mode==="racer"||this.mode==="oncoming"?this.latS:this.off*Math.min(1,p.half*.7),y=p.x-p.tz*_,v=p.z+p.tx*_,E=n.height(y,v);if(Math.hypot(y-this.x,v-this.z),this.air)this.vy-=10*t,this.y+=this.vy*t,this.gvS=0,this.y<=E&&(this.y=E,this.air=!1,this.landed=.18,i?.hoof?.(0,0,!0));else{const k=t>0?(E-this.lastGy)/t:0,F=this.gvS||0;if(this.world&&this.speed>1){const z=Math.max(2.2,this.speed*.28),W=y+p.tx*this.dir*z,J=v+p.tz*this.dir*z,ct=n.height(W,J),lt=Math.max(this.world.obstacles?this.world.obstacles.topAt(W,J)-ct:0,this.y-ct>.7&&n.height(W+p.tx*this.dir*z,J+p.tz*this.dir*z)-ct>.7?.9:0);lt>.35&&this.mode==="racer"&&Math.random()<(this.errRate||0)&&!this._miss?(this._miss=1.2,this.speed*=.45,this.wob=1,this.onMistake?.()):lt>.35&&!(this._miss>0)&&(this.onHop?.(),this.air=!0,this.vy=5+lt*1.4,this.speed=Math.max(this.speed,4.5),i?.whoop?.())}!this.air&&this.speed>4.5&&F>1&&k<F*.45&&(this.air=!0,this.y=Math.max(this.y,E),this.vy=Gt(F*1.15+.4,0,10)),this.gvS=F+(k-F)*Math.min(1,t*14),this.air||(this.y=Zt(this.y,E,1-Math.exp(-45*t)))}this.lastGy=E,this.x=y,this.z=v;let w=Math.atan2(this.dir*p.tx,this.dir*p.tz)-this.heading;w=Math.atan2(Math.sin(w),Math.cos(w));const S=t>0?w/t:0;this.heading+=w*Math.min(1,t*9);let b=this.y,M=null;if(!this.air){const k=Math.sin(this.heading),F=Math.cos(this.heading),z=n.height(this.x+k*.62,this.z+F*.62),W=n.height(this.x-k*.58,this.z-F*.58),J=n.height(this.x,this.z),ct=W+(z-W)*(.58/1.2),lt=(z-W)/1.2;b=Math.max(ct,J,this.y-.02)+.39*(Math.sqrt(1+lt*lt)-1)+.02+Math.abs(z-2*J+W)*.5,M=-Math.atan2(z-W,1.2)}this.g.position.set(this.x,b,this.z),this.g.rotation.y=this.heading,this._miss=Math.max(0,(this._miss||0)-t),this.wob=Math.max(0,(this.wob||0)-t*.8);const A=Gt(-S*this.speed*.018,-.5,.5)+Math.sin(this.tt*15)*.22*(this.wob||0);this.lean=Zt(this.lean||0,A,Math.min(1,t*8)),M!==null&&this._wasAir&&(this.pitchS=M),this._wasAir=this.air;const U=M!==null?M:Gt(-this.vy*.04,-.3,.3);this.pitchS=Zt(this.pitchS,U,1-Math.exp(-(M!==null?25:6)*t));const I=this.pitchS;this.rig.rotation.set(I,0,this.lean),this.crank+=t*(this.air?.5:this.speed*1.4);const N=this.speed/.385*t;this.wf.rotation.x-=N,this.wr.rotation.x-=N;const O=this.air||this.landed>0?.1:0;this.landed>0&&(this.landed-=t),this._pose(O),this.air,this.lastY=this.y}_pose(t){const e=this.limbs,n=this._a,i=this._b,s=this._c,o=this.joints;e.down.setSpan(n.set(0,.34,0),i.set(0,.9,.38)),e.top.setSpan(s.set(0,.94,-.12),n.set(0,.96,.42)),e.seatT.setSpan(n.set(0,.34,0),i.set(0,.93,-.3)),e.post.setSpan(n.set(0,.93,-.3),i.set(0,.99,-.31)),e.forkL.setSpan(n.set(-.05,.95,.46),i.set(-.05,.36,.62)),e.forkR.setSpan(n.set(.05,.95,.46),i.set(.05,.36,.62)),e.stem.setSpan(n.set(0,.95,.46),i.set(0,1.03,.47)),e.stay.setSpan(n.set(0,.36,-.58),i.set(0,.34,0));const a=new P(0,.98-t,-.28),c=.75+t*2;this.body.position.set(0,a.y-.02,a.z+.02),this.body.rotation.x=c;const l=new P(0,a.y+Math.cos(c)*.5-.02,a.z+Math.sin(c)*.5),h=[new P(-.3,1.03,.47),new P(.3,1.03,.47)];for(let f=0;f<2;f++){const u=f?.15:-.15,d=this.crank+(f?Math.PI:0),m=u,x=.34+Math.sin(d)*.17*(this.air?0:1),g=Math.cos(d)*.17*(this.air?0:1),p=new P(m,x-.02,g);(f?e.crankR:e.crankL).setSpan(n.set(u*.8,.34,0),i.set(m,x,g));const _=new P(u*.7,a.y,a.z),y=new P().subVectors(p,_),v=Math.min(y.length(),.83),E=.42,T=Math.sqrt(Math.max(0,E*E-(v/2)**2)),w=_.clone().addScaledVector(y.normalize(),v/2).add(new P(u*.4,.2,.55).normalize().multiplyScalar(T));(f?e.thighR:e.thighL).setSpan(_,w),(f?e.shinR:e.shinL).setSpan(w,p),o[f?"kneeR":"kneeL"].position.copy(w),this.feet[f].position.set(p.x,p.y+.01,p.z+.03),this.feet[f].rotation.x=-.08;const S=new P(u*1.45,l.y,l.z),b=S.clone().lerp(h[f],.5).add(new P(f?.1:-.1,-.1,-.05));(f?e.armR:e.armL).setSpan(S,b),(f?e.foreR:e.foreL).setSpan(b,h[f]),o[f?"elbR":"elbL"].position.copy(b),this.hands[f].position.copy(h[f])}}clear(){this.alive=!1,this.g.visible=!1}}const CM=qd();class PM{constructor(t,e,n){this.camera=t,this.input=e,this.audio=n,this.pos=new P,this.vel=new P,this.vy=0,this.grounded=!0,this.yaw=Math.PI,this.pitch=0,this.stamina=1,this.exhausted=!1,this.gear=1,this.bobPhase=0,this.fov=72,this.speed=0,this.running=!1,this.radius=.32,this.inWater=!1,this.gvS=0,this.steerS=0,this.steerV=0,this.yawRate=0,this.barS=0,this.leanS=0,this.accPitch=0,this.prevSp=0,this.rough=0,this.dip=0,this.dipV=0,this._lastHit=-9,this.airPitch=0,this.prevGy=0,this._lastBrush=-9,this.crAcc=0,this.bike=!0,this.eye=St.eyeHeight,this.air=!1,this._fwd=new P,this._tmp=new P}spawn(t){const e=t.biome.rail?10700:0,n=t.trailAx(e),i=t.trailAx(e+6)-t.trailAx(e-6);this.pos.set(n,t.height(n,e),e),this.yaw=Math.atan2(-i,-12),this.pitch=-.03,this.vy=0,this.vel.set(0,0,0)}tryClimb(t,e){return!1}setBike(t){}dismount(t,e){const n=this.climbing;if(!n)return;const i=n.r+.75,s=Math.cos(n.ang),o=Math.sin(n.ang);this.pos.set(n.x+s*i,n.y0+n.h-St.eyeHeight,n.z+o*i);const a=t.height(this.pos.x,this.pos.z);this.pos.y-a<.3?(this.pos.y=a,this.grounded=!0,this.vy=0,this.vel.set(0,0,0)):(this.grounded=!1,this.vy=e?3.2:0,this.vel.set(s*(e?3:.6),0,o*(e?3:.6))),this.climbing=null}_climb(t,e){const n=this.climbing,i=this.input,s=St.eyeHeight,o=i.enabled?i.move:{x:0,y:0};if(i.enabled&&i.consumeJump()){this.dismount(e,!0);return}const a=i.run?3:i.gear,c=[0,1.6,2.6,3.6,4.2,4.8][a];if(n.h=Math.min(n.top,n.h+o.y*c*t),n.h<=s&&o.y<-.1){n.h=s,this.dismount(e,!1);return}n.h=Math.max(s,n.h);const l=n.r+.32+1.2*Math.max(0,1-(n.top-n.h)/4),h=-Math.sin(n.ang),f=Math.cos(n.ang),u=h*Math.cos(this.yaw)+f*-Math.sin(this.yaw);Math.abs(u)>.25&&(n.sgn=Math.sign(u));const d=n.sgn*o.x*Math.min(c,1.6)*t/l;n.ang+=d,this.yaw-=d,n.acc+=Math.abs(o.y)*c*t+Math.abs(d)*l,n.acc>.6&&(n.acc=0,this.audio?.climb()),this.pos.set(n.x+Math.cos(n.ang)*l,n.y0+n.h-s,n.z+Math.sin(n.ang)*l),this.vel.set(0,0,0),this.vy=0,this.grounded=!1,this.speed=0,this.fov+=(72-this.fov)*(1-Math.exp(-5*t)),Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix());const m=Math.sin(this._t*.7)*.025*Math.min(2.5,n.h/8);this.camera.position.set(this.pos.x+m,this.pos.y+s,this.pos.z+m*.6),this.camera.rotation.set(this.pitch,this.yaw,m*.4,"YXZ")}bump(t=.6){this.vel.x*=.15,this.vel.z*=.15,this.wobble=Math.max(this.wobble||0,.6+.4*t),this.trauma=Math.min(1,(this.trauma||0)+.45+.35*t),this.hitStop=.07,this.iframes=.6,this.bumpFx=t,this.dipV-=1.2+t,this.audio?.crash(t*.6),this.onHit?.(t*.6)}nudge(t=1){this.nudgeT=.3,this.wobble=Math.max(this.wobble||0,.7),this.vel.x+=Math.cos(this.yaw)*t*1,this.vel.z+=-Math.sin(this.yaw)*t*1,this.trauma=Math.min(1,(this.trauma||0)+.3),this.dipV-=.5,this.audio?.brush?.(.9)}update(t,e,n){if(this.railK){const G=Math.exp(-7*t);this.vel.x*=G,this.vel.z*=G}if(this.nudgeT>0){const G=Math.pow(.75,Math.min(t,this.nudgeT)/.3);this.vel.x*=G,this.vel.z*=G,this.nudgeT-=t}const i=this.input;if(i.poll(t),this._t=(this._t||0)+t,i.enabled){const G=i.consumeLook();this.yaw-=G.x*i.sensitivity,this.pitch=Gt(this.pitch-G.y*i.sensitivity,-1.45,1.45),Math.abs(G.x)+Math.abs(G.y)>.5?this.lookIdle=0:this.lookIdle=(this.lookIdle||0)+t,this.bike&&this.lookIdle>.7&&(this.pitch+=(-.07-this.pitch)*Math.min(1,t*2.2))}else i.consumeLook();if(i.enabled&&i.consumeBike()&&!this.climbing&&this.setBike(!this.bike),this.climbing){this._climb(t,e);return}this.nearTree=n.nearestTree(this.pos.x,this.pos.z,1.5);const s=i.enabled?i.move:{x:0,y:0},o=Math.hypot(s.x,s.y)>.05;this.exhausted&&this.stamina>.3&&(this.exhausted=!1);let a=i.run?3:i.gear;a>=3&&this.exhausted&&(a=2),this.gear=a;const c=this.bike;if(this.running=!c&&i.enabled&&a>=3&&o&&this.stamina>.02,this.running?(this.stamina-=t*.12*(a-2),this.stamina<=.02&&(this.exhausted=!0)):this.stamina=Math.min(1,this.stamina+t*(o?.1:.2)),c&&i.enabled&&this.grounded){const G=Math.max(0,Math.abs(s.x)-.06)/.94,j=Math.sign(s.x)*Math.pow(G,1.75),ot=Zt(9,8,It(2,8,this.speed));this.steerV+=(ot*ot*(j-this.steerS)-2*ot*this.steerV)*t,this.steerS+=this.steerV*t;const pt=Math.max(this.speed,1.8);let vt=(i.touch?i.ctrl.active?Gt(-i.ctrl.rate/1.2,0,1):0:Math.max(0,-s.y))*It(.3,.7,Math.abs(s.x))*It(3,7,this.speed);vt=Math.max(vt,.7*It(.82,1,Math.abs(s.x))*It(8,12,this.speed)),(this.drift||0)>.35&&Math.abs(s.x)>.3&&this.speed>5&&(vt=Math.max(vt,.75)),this.slideOut&&(vt=1),this.drift=Zt(this.drift||0,vt,1-Math.exp(-(vt>(this.drift||0)?12:4)*t));const Q=this.drift,it=(1+.45*Q)/Math.hypot(1/(.45*pt),pt/(46*(this.gripMul??1)*(1+.3*Q))),D=Zt(2,it,It(1.5,6,this.speed));this.yawRate=this.steerS*D*(this.track?.82:.9),this.yaw-=this.yawRate*t,this.steerMove=Zt(this.steerMove||0,Math.abs(s.x-(this._mvx0||0))/Math.max(t,1e-4),1-Math.exp(-2*t)),this._mvx0=s.x,this.steerAct=Zt(this.steerAct||0,Math.abs(s.x),1-Math.exp(-2.5*t));const Mt=(this.track?2.6*(this.assistMul??1):4.5*(1-It(.18,.5,Math.abs(s.x))))*(1-(this.drift||0))*It(1.5,4,this.speed)*(s.y>.05?1:0);if(Mt>.01){const rt=this.track?{which:0,u:this.pos.z,dist:0}:e.nearestCorridor(this.pos.x,this.pos.z),gt=this._cp||(this._cp={}),dt=e.corridorAt(rt.which,rt.u,gt);if(rt.dist<10&&(rt.dist<dt.half*1.6+3.5||e.meadow(this.pos.x,this.pos.z)<.4)){const Ot=-Math.sin(this.yaw),yt=-Math.cos(this.yaw),L=dt.tx*Ot+dt.tz*yt;if(Math.abs(L)>.2){const R=Math.sign(L),X=dt.ds,tt=Gt(4+.8*this.speed,6,18),st=e.corridorAt(rt.which,rt.u+R*tt/X,gt),et=Math.cos(this.yaw),kt=-Math.sin(this.yaw),xt=Math.sign(-st.tz*et+st.tx*kt)||1,Rt=this.track?0:Math.sign(s.x)*It(.05,.38,Math.abs(s.x))*(st.half+1.2);this.laneS=Zt(this.laneS||0,Rt,1-Math.exp(-2.2*t));const ne=this.laneS,ft=st.x-st.tz*xt*ne,Lt=st.z+st.tx*xt*ne;let Vt=Math.atan2(-(ft-this.pos.x),-(Lt-this.pos.z))-this.yaw;Vt=Math.atan2(Math.sin(Vt),Math.cos(Vt));const Ct=this.track?Math.min(.34,.03*this.speed)*(this.assistMax??1):Math.min(2.2,.25+.13*this.speed),oe=this.track?Math.max(It(.02,.18,-s.x*Math.sign(Vt)),(this.assistMove??.6)*It(.1,.6,this.steerMove||0)):1;this.yaw+=Gt(Vt*Mt*t,-Ct*t,Ct*t)*oe}}}}else this.steerV*=Math.exp(-6*t),this.steerS*=Math.exp(-4*t),this.yawRate=0;this.barS=this.steerS*(1-.8*It(3,14,this.speed));{const G=this.drift||0;this.barS=this.barS*(1-G)-Math.sign(this.steerS)*Math.min(.6,Math.abs(this.steerS)*.8)*G}this.leanS=Zt(this.leanS||0,Gt(Math.atan((this.yawRate||0)*this.speed/9.8)*(.5+.5*(this.drift||0)),-.45-.22*(this.drift||0),.45+.22*(this.drift||0)),1-Math.exp(-9*t));const l=Math.sin(this.yaw),h=Math.cos(this.yaw),f=-l,u=-h,d=h,m=-l;let x=f*s.y+d*s.x,g=u*s.y+m*s.x;const p=Math.hypot(x,g);p>0&&(x/=p,g/=p);const _=this.pos;this.surgeT=Math.max(0,(this.surgeT||0)-t),this.surge=Zt(this.surge||0,this.surgeT>0?1:0,1-Math.exp(-(this.surgeT>0?9:2.2)*t));const y=c?4.6:2.4,v=(c?a<=4?a*3.912:15.65+(a-4)*6.7:y*a)*(this.cap??1)*(this.boost||1)*(this.secMul||1)*(1+.2*(this.surge||0))*(1-.33*(this.shoulder||0))*(this.slideOut?0:1);if(c){if(this.grounded){let G=this.vel.x*f+this.vel.z*u;const j=Math.max(s.y,0),ot=Math.max(-s.y,0),pt=Gt((e.height(_.x+f*1.5,_.z+u*1.5)-e.height(_.x,_.z))/1.5,-.9,.9),ut=v*(pt<0?1-pt*.8:Gt(1-pt*.35,.8,1.25))*Math.min(1,j*1.4);if(a<.05||!i.enabled)G=G>0?Math.max(0,G-14*t):Math.min(0,G+14*t);else if(i.touch)G=G<ut?Math.min(ut,G+((G<15?2.3-.9*G/15:.85)*(1+1.2*Math.min(1,this.relaunch||0))+9*(this.surge||0))*t):Math.max(ut,G-(this.slideOut?6.5:8-4.5*(this.drift||0))*t);else{if(j>.05&&G<ut)G=Math.min(ut,G+((G<15?2.3-.9*G/15:.85)*(1+1.2*Math.min(1,this.relaunch||0))+9*(this.surge||0))*t);else if(G>0){const D=.7+1*this.rough;G=Math.max(0,G-(D+.006*G*G)*t)}G>-.5&&(G-=9*pt*t),ot>.05?G>.25?(G=Math.max(0,G-14*ot*t),ot>.55&&G>5&&this._t-(this._skid||0)>.14&&(this._skid=this._t,this.audio?.skid(ot*Math.min(1,G/14)))):G=Zt(G,-Math.min(2.2,ot*2.4),1-Math.exp(-6*t)):G<0&&(G=Math.min(0,G+6*t))}G=Gt(G,-2.4,25);const vt=this.vel.x*d+this.vel.z*m,Q=Math.exp(-(9-8.1*(this.drift||0))*t);this.vel.x=f*G+d*vt*Q,this.vel.z=u*G+m*vt*Q;const it=this.drift||0;if(it>.05){const D=this.yawRate||0,Mt=-D*Math.min(G,20)*.35*it*t;this.vel.x+=d*Mt,this.vel.z+=m*Mt,this.speed>4&&this._t-(this._skid||0)>.12&&(this._skid=this._t,this.audio?.skid(it*Math.min(1,this.speed/12)))}}}else{let G=[0,1,2,3,4,5][a]*y;if(o){const ut=e.height(_.x+x*1.2,_.z+g*1.2)-e.height(_.x,_.z),vt=Gt(ut/1.2,-.8,.8);G*=Gt(1-vt*.9,.55,1.25)}G*=Math.min(1,Math.hypot(s.x,s.y));const j=Math.hypot(this.vel.x,this.vel.z),ot=this.vel.x*f+this.vel.z*u,pt=this.grounded&&s.y<-.15&&ot>1.2;if(this.grounded&&(pt||!o&&j>.05||a===0)){let ut=j;if(pt)ut=Math.max(0,j+-10*-s.y*t);else{const vt=j>.1?Gt((e.height(_.x+this.vel.x/j*1.2,_.z+this.vel.z/j*1.2)-e.height(_.x,_.z))/1.2,-.9,.9):0;ut=Math.max(0,j-((a===0?14:2.6)+.03*j*j+9*vt)*t)}if(j>1e-4){const vt=ut/j;this.vel.x*=vt,this.vel.z*=vt}}else{const ut=1-Math.exp(-(this.grounded?11:2.5)*t);this.vel.x=Zt(this.vel.x,x*G,ut),this.vel.z=Zt(this.vel.z,g*G,ut)}}const E=e.height(this.pos.x,this.pos.z),T=St.waterLevel-E,w=this.inWater;if(this.inWater=T>.25,this.inWater){const G=Math.min(1.3,T),j=Math.exp(-(.35+.9*G)*t);if(this.vel.x*=j,this.vel.z*=j,this._shoreT=(this._shoreT||0)-t,this.track){const ot=e.corridorAt(0,_.z,this._wc||(this._wc={}));this.shoreDir={x:ot.tx,z:ot.tz}}else if(this._shoreT<=0||!this.shoreDir){this._shoreT=.5;let ot=1e9,pt=0,ut=0,vt=1e9;const Q=-Math.sin(this.yaw),it=-Math.cos(this.yaw),D=this.shoreDir;for(let Mt=0;Mt<16;Mt++){const rt=Mt/16*Math.PI*2,gt=Math.cos(rt),dt=Math.sin(rt);for(let Ot=2;Ot<70;Ot+=2.5)if(e.height(_.x+gt*Ot,_.z+dt*Ot)>St.waterLevel+.35){const yt=Ot*(1+.6*(1-(gt*Q+dt*it)));yt<ot&&(ot=yt,pt=gt,ut=dt),D&&gt*D.x+dt*D.z>.9&&yt<vt&&(vt=yt);break}}D&&vt<1e8&&ot>.7*vt&&(pt=D.x,ut=D.z,ot=vt),this.shoreDir=ot<1e8?{x:pt,z:ut}:null}if(this.shoreDir&&this.grounded){const ot=this.shoreDir,pt=-Math.sin(this.yaw),ut=-Math.cos(this.yaw);if(Math.abs(s.x)<.3){let D=Math.atan2(-ot.x,-ot.z)-this.yaw;D=Math.atan2(Math.sin(D),Math.cos(D)),this.yaw+=Gt(D*3,-1.6,1.6)*t}const vt=pt*ot.x+ut*ot.z,Q=this.vel.x*pt+this.vel.z*ut;if(vt>.5&&Q<4.6){const it=(4.6-Q)*Math.min(1,t*6);this.vel.x+=pt*it,this.vel.z+=ut*it}}}else this.shoreDir=null;this.inWater&&!w&&this.audio?.splash(Gt(this.speed/10+(this.grounded?0:.5),.3,1));const S=this.pos,b=(G,j)=>(e.height(G,j),S.x=G,S.z=j,!0),M=S.x,A=S.z,U=S.x+this.vel.x*t,I=S.z+this.vel.z*t;b(U,I);for(let G=0;G<3;G++)n.collide(S,c?.45:this.radius);if(this.railK=0,e.biome.rail)for(const[G,j]of CM){if(S.z<G-22||S.z>j+22)continue;const ot=e.corridorAt(0,S.z,this._bc||(this._bc={})),pt=-ot.tz,ut=ot.tx,vt=(S.x-ot.x)*pt+(S.z-ot.z)*ut,Q=ot.half+.52-.34;if(Math.abs(vt)>Q&&Math.abs(vt)<Q+1.6){const it=Math.sign(vt),D=Math.abs(vt)-Q;S.x-=pt*it*D,S.z-=ut*it*D;const Mt=this.vel.x*pt*it+this.vel.z*ut*it,rt=Mt>3.5;Mt>0&&(this.vel.x-=pt*it*Mt,this.vel.z-=ut*it*Mt);const gt=Math.exp(-7*t);this.vel.x*=gt,this.vel.z*=gt,this.railK=1,this.wobble=Math.max(this.wobble||0,.35),this.trauma=Math.min(1,(this.trauma||0)+(rt?.5:1.2*t)),rt&&this._t-(this._railHit||-9)>.8&&(this._railHit=this._t,this.audio?.crash(.5),this.onHit?.(.5))}break}const N=(this.iframes||0)>0?null:n.obstacles?.hitTest(S,.25,this._t,M,A);if(N&&(N.hit=!0,N.hitT=this._t,this.bump(.7),this.onBump?.(N)),t>0){const G=(S.x-M)/t,j=(S.z-A)/t,ot=Math.hypot(G,j),pt=Math.hypot(this.vel.x,this.vel.z);if(pt>.01&&ot<pt){this.vel.x=G,this.vel.z=j;const ut=pt-ot;if(ut>2.6&&ut>pt*.45&&this._t-this._lastHit>.8&&this.grounded&&!((this.iframes||0)>0)){this._lastHit=this._t;const vt=Gt(ut/9,.25,1);this.bump(vt)}}}this.relaunch=Math.max(0,(this.relaunch||0)-t/3.5);const O=Math.max(n.groundAt(S.x,S.z),St.waterLevel-1);if(i.enabled&&i.consumeJump()&&(this.jumpBuf=.16),this.jumpBuf=Math.max(0,(this.jumpBuf||0)-t),this.coyote=this.grounded?.13:Math.max(0,(this.coyote||0)-t),this.jumpBuf>0&&(this.grounded||this.coyote>0)){const G=this.grounded?0:Math.max(0,this.vy);if(this.jumpBuf=0,this.coyote=0,this.inWater&&this.shoreDir&&(this.vel.x+=this.shoreDir.x*3.2,this.vel.z+=this.shoreDir.z*3.2),this.vy=(c?6.4+Math.min(2.6,Math.hypot(this.vel.x,this.vel.z)*.2):4.6)+G*.5,this.grounded=!1,c&&i.touch&&a>.3){const j=this.vel.x*-Math.sin(this.yaw)+this.vel.z*-Math.cos(this.yaw);if(j<5){const ot=5-Math.max(j,0);this.vel.x+=-Math.sin(this.yaw)*ot,this.vel.z+=-Math.cos(this.yaw)*ot}}this.audio?.jump(),c&&this.audio?.whoop?.()}if(this.grounded){const G=1-Math.exp(-18*t);S.y=Zt(S.y,O,G),S.y<O-.4&&(S.y=O);const j=t>0?(O-this.prevGy)/t:0,ot=c&&this.speed>4.5&&this.gvS>1&&j<this.gvS*.45;this.gvS+=(j-this.gvS)*Math.min(1,t*14),ot?(S.y=Math.max(S.y,O),this.grounded=!1,this.vy=Gt(this.gvS*1.15+.4,0,10),this.audio?.whoop?.()):(S.y-O>.6||c&&S.y-O>.5&&this.speed>4)&&(this.grounded=!1,c&&t>0&&(this.vy=Gt((O-this.prevGy)/t*.95,-4,9)))}else{this.vy-=(c?10:12.5)*t;{const G=Math.max(0,3.4-(S.y-O)),j=Math.sqrt(20*G)+.2;this.vy>j&&(this.vy=j)}if(S.y+=this.vy*t,this.gvS=0,S.y<=O){const G=-this.vy;S.y=O,G>4&&(this.trauma=Math.min(1,(this.trauma||0)+Math.min(.5,(G-4)*.09))),this.landImpulse=G,G>2.5&&(this.audio?.land(Math.min(1,G/8)),c?this.dipV=-Math.min(5,G*.7):this.dipV=-Math.min(3,G*.4)),this.vy=0,this.grounded=!0}}this.prevGy=O,this.dipV+=(-90*this.dip-11*this.dipV)*t,this.dip+=this.dipV*t,this.dip=Gt(this.dip,-.45,.2),this.speed=Math.hypot(this.vel.x,this.vel.z);let k=0,F=0;if(this.air=!this.grounded,c){const G=this.speed,j=It(1.2,3.6,e.trailDistance(S.x,S.z)),ot=Gt(e.rockBase(S.x,S.z)*.9+j*.45+e.slope(S.x,S.z)*.4,0,1);this.rough+=(ot-this.rough)*Math.min(1,t*2);{const ut=i.enabled&&a>0?Math.max(s.y,0):0;this.audio?.motor(i.enabled,G/16,this.rough,Gt(ut*(.25+.75*Gt((this.accS||0)/3,0,1)),0,1))}if(this.audio?.freehub(this.grounded&&Math.abs(s.y)<.05&&G>1.5,G/16),this.grounded&&G>.5){const ut=Math.min(1,G/10),vt=.35+1.9*this.rough;k=(Math.sin(this._t*38)*.004*ut+Math.sin(this._t*11)*.006*ut)*vt,F=-this.leanS+Math.sin(this._t*23)*.004*ut*vt,this.rough>.12&&Math.random()<t*9*this.rough*ut&&(this.dipV+=(Math.random()-.65)*2.6*this.rough*ut)}const pt=t>0?(G-this.prevSp)/t:0;this.prevSp=G,this.accS=Zt(this.accS||0,pt,Math.min(1,t*5));{const vt=(e.height(S.x-Math.sin(this.yaw)*3,S.z-Math.cos(this.yaw)*3)-e.height(S.x,S.z))/3;this.slopeP=Zt(this.slopeP||0,Gt(Math.atan(vt),-.8,.8),1-Math.exp(-5*t))}this.accPitch+=(Gt(pt*.006,-.06,.04)-this.accPitch)*Math.min(1,t*4),this.crAcc+=this.grounded?G*t:0,this.crAcc>.9&&(this.crAcc=0,this.audio?.crunch(Math.min(1.2,G/9),e.trailDistance(S.x,S.z)<St.trailWidth*1.3))}else this.audio?.motor(!1,0);if(this.audio?.setRush(c?this.speed/16+(this.air?.3:0):this.speed/8*.4),this.speed>2.2&&n.nearestTree(S.x,S.z,.75)&&this._t-this._lastBrush>.55&&(this._lastBrush=this._t,this.audio?.brush(Math.min(1.3,this.speed/8)),this.dipV+=(Math.random()-.5)*1.2),!c&&this.grounded&&this.speed>.3){const G=this.bobPhase,j=this.speed/2.9,ot=Gt((j-1)/1.3,0,1);if(this.bobPhase+=t*2*Math.PI*Math.pow(j,.8),k=Math.sin(this.bobPhase*2)*(.035+.04*ot),F=Math.sin(this.bobPhase)*(.005+.007*ot),Math.floor(G/Math.PI)!==Math.floor(this.bobPhase/Math.PI)){const pt=e.trailDistance(S.x,S.z)<St.trailWidth*1.3;this.audio?.step(this.speed>4,pt,O<St.waterLevel+.4)}}const z=c&&this.air?1:0,W=this.camera.aspect<1,J=c?(W?84:66)+Gt(this.speed/23,0,1)*(W?10:12)+z*5+9*(this.surge||0):72+Gt((this.speed-2.9)/3.9,0,1)*8;this.eye=Zt(this.eye,c?1.55:St.eyeHeight,1-Math.exp(-6*t)),this.fov=Zt(this.fov,J,1-Math.exp(-5*t)),Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix()),this.airPitch=Zt(this.airPitch,this.air?Gt(this.vy*.022,-.22,.16):0,1-Math.exp(-5*t)),this.camera.position.set(S.x,S.y+this.eye+k+this.dip,S.z),this.wobble=(this.wobble||0)*Math.exp(-1.7*t),this.iframes=Math.max(0,(this.iframes||0)-t),this.wobble>.01&&(this.yaw+=Math.sin(this._t*9.5)*.55*this.wobble*t),this.trauma=Math.max(0,(this.trauma||0)-t*1.3);const ct=this.trauma*this.trauma,lt=this._t,Nt=(Math.sin(lt*23.1)+.6*Math.sin(lt*37.7+1.3)+.3*Math.sin(lt*61.3+4.1))/1.9,q=(Math.sin(lt*19.7+2.2)+.6*Math.sin(lt*41.9+.4)+.3*Math.sin(lt*67.1+2.9))/1.9,Z=(Math.sin(lt*17.3+5.1)+.6*Math.sin(lt*33.3+3.7)+.3*Math.sin(lt*71.9+1.1))/1.9;F+=ct*.13*Z,this.camera.rotation.set(this.pitch+ct*.06*Nt+this.airPitch+(c?this.accPitch+(this.grounded?this.slopeP*.85:0):0),this.yaw+ct*.05*q,F,"YXZ")}}const Yn=16;function LM(r,t=16){const e=Nn(r),n=[],i=[],s=[],o=[];let a=0;for(let l=0;l<t;l++){const h=e()*Math.PI*2,f=Math.sqrt(e())*.32,u=Math.cos(h)*f,d=Math.sin(h)*f,m=e()*Math.PI,x=Math.cos(m),g=Math.sin(m),p=e()*Math.PI*2,_=Math.cos(p),y=Math.sin(p),v=.3+e()*.5,E=.011+e()*.01,T=.12+e()*.28,w=3;for(let S=0;S<=w;S++){const b=S/w,M=E*(1-b*.92),A=v*b,U=T*b*b*v,I=u+_*U,N=d+y*U,O=.32+.68*Math.pow(b,.8);for(const k of[-1,1])n.push(I+x*M*k,A,N+g*M*k),i.push(_*.35,1,y*.35),s.push(O,O,O);if(S<w){const k=a+S*2;o.push(k,k+1,k+2,k+1,k+3,k+2)}}a+=(w+1)*2}const c=new xe;return c.setAttribute("position",new Xt(n,3)),c.setAttribute("normal",new Xt(i,3)),c.setAttribute("color",new Xt(s,3)),c.setIndex(o),c.normalizeNormals?.(),c.computeBoundingSphere(),c}const Cf={forest:{a:[.24,.42,.1],b:[.7,.58,.24],c:[.5,.52,.18],h:1.1},redwood:{a:[.12,.32,.07],b:[.24,.44,.1],c:[.18,.38,.08],h:.55},barrington:{a:[.22,.42,.1],b:[.72,.6,.26],c:[.48,.5,.18],h:1},canyon:{a:[.72,.6,.32],b:[.58,.5,.28],c:[.46,.46,.24],h:.8},coast:{a:[.36,.44,.16],b:[.7,.62,.3],c:[.5,.52,.22],h:.95}};class IM{constructor(t,e,n){if(this.scene=t,this.field=e,this.R=n.grass||0,this.D=n.grassD||0,this.tiles=new Map,this.group=new te,t.add(this.group),!this.R)return;this.geo=LM(e.seed*7+3),this.pal=Cf[e.bid]||Cf.forest;const i=this.mat=new ie({vertexColors:!0,side:Ye,roughness:.82,metalness:0});i.onBeforeCompile=s=>{Object.assign(s.uniforms,{uTime:Pt.uTime,uWind:Pt.uWind,uCam:Pt.uCam,uR:{value:this.R},uSunDirView:Pt.uSunDirView,uSunColor:Pt.uSunColor}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uWind, uR; uniform vec3 uCam; varying float vTip;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vec3 iP = vec3(instanceMatrix[3]);
          float dd = length(iP.xz - uCam.xz);
          float fade = 1.0 - smoothstep(uR * 0.7, uR, dd);
          transformed.y *= fade;
          float hh = position.y;
          vTip = clamp(hh / 0.8, 0.0, 1.0);
          float ph = dot(iP.xz, vec2(0.21, 0.13));
          float gust = 0.6 + 0.4 * sin(uTime * 0.7 + iP.x * 0.05 + iP.z * 0.03);
          float sw = (sin(uTime * 1.9 + ph) * 0.6 + sin(uTime * 3.7 + ph * 1.7) * 0.25) * uWind * gust;
          transformed.x += sw * hh * hh * 0.55; transformed.z += sw * hh * hh * 0.3;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView, uSunColor; varying float vTip;`).replace("#include <normal_fragment_begin>",Yt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")).replace("#include <opaque_fragment>",`
          float bl = pow(clamp(-dot(normalize(vViewPosition), uSunDirView), 0.0, 1.0), 3.0);
          outgoingLight += diffuseColor.rgb * uSunColor * bl * vTip * 0.9;
          #include <opaque_fragment>`)},this._c=new At,this._m=new Ht,this._q=new Tn,this._s=new P,this._p=new P,this._y=new P(0,1,0)}_density(t,e){const n=this.field,i=n.bid;if(i==="forest"){const s=n.meadow(t,e);return s>.02?Math.pow(s,.6):.025*(1-n.forestDensity(t,e))}return i==="barrington"?n.meadow(t,e)*.85+.02:i==="redwood"?.16:i==="canyon"?.12*(1-It(.35,.7,n.rockBase(t,e))):i==="coast"?.55*It(9,16,t-n.coastX(e))*(1-It(.35,.7,n.rockBase(t,e))):0}_buildTile(t,e){const n=this.field,i=t*Yn,s=e*Yn,o=this.D,a=this.pal,c=1/Math.sqrt(o),l=Math.ceil(Yn/c),h=[];for(let g=0;g<l;g++)for(let p=0;p<l;p++){const _=mn(t*97+p,e*89+g,n.seed+77),y=i+(p+_())*c,v=s+(g+_())*c,E=_(),T=_(),w=_(),S=_(),b=this._density(y,v);if(E>b)continue;const M=n.trailDistance(y,v);if(M<2.6||M<4.2&&E>b*.4)continue;const A=n.height(y,v);if(A<St.waterLevel+.35)continue;const U=.5+.5*n.nMead.noise(y/22+4,v/22),I=.5+.5*n.nMead.noise(y/7,v/7+9),N=this._c;N.setRGB(...U>.55?a.b:a.a,se);const O=new At().setRGB(...a.c,se);N.lerp(O,I*.45).multiplyScalar(.8+.4*S),h.push(y,A-.04,v,(.7+.7*T)*a.h*(.7+.5*Math.min(1,b*1.5)),w*6.283,N.r,N.g,N.b)}const f=h.length/8,u={key:`${t},${e}`,mesh:null};if(!f)return u;const d=this.cap||(this.cap=Math.ceil(Yn*Math.sqrt(this.D))**2+8),x=(this.pool||(this.pool=[])).pop()||new Ni(this.geo,this.mat,d);x.count=Math.min(f,d);for(let g=0;g<x.count;g++){const p=g*8,_=h[p+3];this._q.setFromAxisAngle(this._y,h[p+4]),this._s.set(_*1.1,_,_*1.1),this._p.set(h[p],h[p+1],h[p+2]),this._m.compose(this._p,this._q,this._s),x.setMatrixAt(g,this._m),this._c.setRGB(h[p+5],h[p+6],h[p+7]),x.setColorAt(g,this._c)}return x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),x.boundingSphere=null,x.computeBoundingSphere(),x.boundingSphere.radius+=1.2,x.frustumCulled=!0,x.receiveShadow=!0,x.castShadow=!1,this.group.add(x),u.mesh=x,u}update(t,e,n=2.5){if(!this.R)return;const i=this.R+Yn*.75,s=Math.floor(t/Yn),o=Math.floor(e/Yn),a=Math.ceil(i/Yn),c=[];for(let u=-a;u<=a;u++)for(let d=-a;d<=a;d++){const m=s+d,x=o+u,g=(m+.5)*Yn-t,p=(x+.5)*Yn-e,_=Math.hypot(g,p);_<i&&c.push([_,m,x])}c.sort((u,d)=>u[0]-d[0]);const l=new Set(c.map(u=>`${u[1]},${u[2]}`));for(const[u,d]of this.tiles)l.has(u)||(d.mesh&&(this.group.remove(d.mesh),(this.pool||(this.pool=[])).push(d.mesh)),this.tiles.delete(u));const h=performance.now();let f=0;for(const[,u,d]of c){const m=`${u},${d}`;if(!this.tiles.has(m)){if(f++>0&&performance.now()-h>n)break;this.tiles.set(m,this._buildTile(u,d))}}}dispose(){for(const t of this.tiles.values())t.mesh&&t.mesh.dispose();for(const t of this.pool||[])t.dispose();this.tiles.clear(),this.scene.remove(this.group),this.geo?.dispose(),this.mat?.dispose()}}const wa={Yellow:{f:1.06,a:.05,T:47,ph:.3,lo:14,hi:17.4,hunter:1,lead:15.65},Blue:{f:1.01,a:.06,T:63,ph:2.1,lo:13,hi:16.4,hunter:1},Green:{f:.96,a:.1,T:55,ph:4,lo:12,hi:16},Red:{f:.9,a:.1,T:80,ph:1.2,lo:11,hi:15.4}},jd=[["Orange",15764004,2105378,1.05,.07,52,.5,1],["Purple",9325272,15790320,1.03,.08,66,1.7,1],["Teal",1357990,1710620,1.02,.09,58,3.3,0],["Pink",16740264,2894896,1,.1,49,5,0],["White",16053488,13647920,.99,.1,71,2.4,0],["Black",2500139,16756782,1.04,.07,61,4.4,1],["Cyan",3721456,2105378,.98,.11,57,.9,0],["Lime",10932527,1579034,1.01,.09,64,3.9,0],["Brown",9067060,15261904,.96,.1,75,1.1,0],["Silver",12041412,2763309,.99,.08,54,5.6,0]];for(const[r,,,t,e,n,i,s]of jd)wa[r]={f:t,a:e,T:n,ph:i,lo:11+4*t-3.4,hi:11.5+5.2*t,hunter:s};const xs=150,Pf=.9144,DM=1.524,Lf=(r,t,e)=>(e=Math.max(0,Math.min(1,(e-r)/(t-r))),e*e*(3-2*e)),If=r=>(r=Math.max(0,Math.min(1,r)),r*r*(3-2*r)),ws=1,bi=5,da={single:{name:"SINGLETRACK",tip:"Tight and twisty - hold your line",mul:.93},sprint:{name:"SPRINT",tip:"Wide open - full gas",mul:1.08},descent:{name:"DESCENT",tip:"Jump line - flick up off the lips",mul:1},creek:{name:"CREEK CROSSING",tip:"Jump the water",mul:.96},rollers:{name:"ROLLERS",tip:"Pump through the humps",mul:.97}},ti=[["Ember",0,14177820,2060248],["Glacier",300,2795752,15267071],["Lime",800,10212896,1579034],["Violet",1500,9325272,16756782],["Gold",2500,15909424,1052690]],Ji={get(r,t){try{const e=localStorage.getItem(r);return e==null?t:JSON.parse(e)}catch{return t}},set(r,t){try{localStorage.setItem(r,JSON.stringify(t))}catch{}}},Ja=()=>+Ji.get("bank",0)||0,Wc=1,kM=[100,75,60,48,38,30,24,20],Xc=r=>`${r}${r%100>=11&&r%100<=13?"th":["th","st","nd","rd"][r%10<4?r%10:0]}`,tn=ws*1609.34;let Ce=0;function NM(r,t){const e=document.createElement("canvas");e.width=1024,e.height=128;const n=e.getContext("2d");for(let s=0;s<64;s++)for(let o=0;o<4;o++)n.fillStyle=t?(s+o)%2?"#0d3b2a":"#e8fff1":(s+o)%2?"#111":"#f4f4f0",n.fillRect(s*16,o*32,16,32);n.fillStyle="rgba(10,10,12,0.88)",n.fillRect(250,14,524,100),n.font="bold 78px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillStyle=t?"#5dff9a":"#ffb02e",n.fillText(r,512,66);const i=new zi(e);return i.colorSpace=se,i.anisotropy=4,i}const Kr=r=>`${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,"0")}.${Math.floor(r*10%10)}`;class UM{constructor({scene:t,Rider:e,player:n,input:i,audio:s,toast:o,onDone:a,run:c,fx:l}){Object.assign(this,{scene:t,player:n,input:i,audio:s,toast:o,onDone:a,run:c,fx:l});const h=[{color:14169387,helmet:1579034,base:14.3,off:-.55,name:"Red"},{color:2915301,helmet:15921902,base:15,off:.55,name:"Blue"},{color:3126123,helmet:2763309,base:15.6,off:-.2,name:"Green"},{color:15778841,helmet:13647920,base:16.2,off:.3,name:"Yellow"}];jd.slice(0,3).forEach(([x,g,p,_],y)=>h.push({color:g,helmet:p,base:13.8+2.2*_-.8+y%3*.2,off:[-.8,.2,.8,-.3,.5][y%5],name:x})),this.racers=h.map((x,g)=>Object.assign(new e(t,{...x,mode:"racer"}),{base:x.base,name:x.name,hex:x.color,errRate:g<4?[.1,.08,.06,.05][g]:.03+.04*(g*7%5)/4,greed:g<4?[.6,.75,.92,.7][g]:.55+.4*(g*5%7)/6}));for(const x of this.racers)x.onMistake=()=>{x.st="recover",x.stT=3,x.mult=1,x.slips++,this.state==="run"&&Math.abs(x.u-this.player.pos.z)<45&&this.toast(`${x.name} clipped it!`)},x.onHop=()=>{x.mult=Math.min(4,(x.mult||1)+1),x.multT=10};for(const x of this.racers)x.base0=x.base;this.diff=1,this.seg=0,this.total=0,this.legMul=1,this.nudges=0,this.cps=[],this.group=new te,t.add(this.group),this.tags=new te,t.add(this.tags),this.stakeN=2*xs,this.stakes=new Ni(new ln(.05,.02,.05).translate(0,.012,0),new nn({color:16777215,fog:!1,toneMapped:!1}),this.stakeN),this.stakes.instanceMatrix.setUsage(eo),this.stakes.frustumCulled=!1,this.stakes.visible=!1,t.add(this.stakes),this._col=new At,this.colorStakes("forest"),this._sk0=-99;for(const x of this.racers){const g=document.createElement("canvas");g.width=g.height=64;const p=g.getContext("2d");p.fillStyle="#"+x.hex.toString(16).padStart(6,"0"),p.strokeStyle="rgba(0,0,0,.65)",p.lineWidth=5,p.beginPath(),p.moveTo(10,14),p.lineTo(54,14),p.lineTo(32,54),p.closePath(),p.stroke(),p.fill();const _=new zi(g);_.colorSpace=se,x.tag=new Ad(new mh({map:_,depthTest:!1,transparent:!0,sizeAttenuation:!1,fog:!1,depthWrite:!1})),x.tag.scale.set(.045,.045,1),x.tag.renderOrder=20,x.tag.visible=!1,this.tags.add(x.tag)}const f=new nn({color:3127551,transparent:!0,opacity:.5,depthWrite:!1,fog:!1});this.ghostG=new te;const u=new Dt(new Xa(.19,.62,4,10),f);u.position.set(0,1.22,-.05),u.rotation.x=.55,this.ghostG.add(u);const d=new Dt(new Ui(.15,12,10),f);d.position.set(0,1.68,.28),this.ghostG.add(d);for(const x of[-.56,.56]){const g=new Dt(new Es(.33,.04,8,22),f);g.rotation.y=Math.PI/2,g.position.set(0,.36,x),this.ghostG.add(g)}const m=new Dt(new ln(.05,.06,1),f);m.position.set(0,.72,0),m.rotation.x=-.25,this.ghostG.add(m),this.ghostG.visible=!1,this.ghostG.renderOrder=5,t.add(this.ghostG),this.flow=0,this.tourPts={},this.sectEl=document.getElementById("sect"),this.flowEl=document.getElementById("flow"),this.state="off",this.el=document.getElementById("race"),this.big=document.getElementById("racebig"),this.res=document.getElementById("results"),this.len=tn,this._c={},this.board=document.getElementById("board")}setSegment(t,e){this.seg=t,this.legMul=e,Ce=0,t%bi===0&&(this.tourPts={})}nextSegment(t){this.setSegment(this.seg+1,this.legMul*(t?1.05:1))}restartCourse(){this.setSegment(0,1),this.total=0}setDifficulty(t){this.diff=t;const e=t<.97?0:t>1.03?2:1;this.tier=e;const n=[{buf:3,assist:3.2,amax:3,grip:1.35,off:1.8},{buf:2.1,assist:1.9,amax:1.7,grip:1.08,off:1},{buf:1,assist:.5,amax:.6,grip:.92,off:.8}][e];this.buf=n.buf,this.offLimit=n.off,Object.assign(this.player,{assistMul:n.assist,assistMax:n.amax,gripMul:n.grip,assistMove:[1,.6,0][e]})}clear(){document.body.classList.remove("racing"),this.state="off",this.player.track=!1;for(const t of this.racers)t.alive=!1,t.g.visible=!1;for(const t of this.racers)t.tag&&(t.tag.visible=!1);this.player.shoulder=0,this.player.slideOut=!1,this.player.cap=1,this._sk0=-99,this.stakes&&(this.stakes.visible=!1),this.group.clear(),this.cps=[],this.player.boost=1,this.player.secMul=1,this.player.surgeT=0,this.player.surge=0,this.ghostG.visible=!1,document.body.classList.remove("boost-ready"),this.sectEl&&this.sectEl.classList.remove("on"),this.board&&(this.board.style.display="none"),this.el&&(this.el.style.display="none"),this.res&&(this.res.style.display="none"),this.big&&(this.big.style.opacity=0)}_arch(t,e,n,i){const s=t.corridorAt(0,e,{}),o=-s.tz,a=s.tx,c=2*s.half+4,l=t.height(s.x,s.z),h=new ie({color:2105380,roughness:.5,metalness:.5});for(const u of[-1,1]){const d=s.x+o*u*c/2,m=s.z+a*u*c/2,x=t.height(d,m),g=new Dt(new be(.14,.16,5.2,12),h);g.position.set(d,x+2.6,m),g.castShadow=!0,this.group.add(g)}const f=new Dt(new oi(c,c/8),new ie({map:NM(n,i),side:Ye,roughness:.7}));f.position.set(s.x,l+4.6,s.z),f.rotation.y=Math.atan2(-a,o),this.group.add(f)}colorStakes(t){const e={forest:[4,4,3.8],redwood:[4,3.4,.2],canyon:[.2,3.2,4],coast:[4,.5,2.6],barrington:[.2,2.6,4]}[t]||[4,4,3.8];for(let n=0;n<this.stakeN;n++)this.stakes.setColorAt(n,this._col.setRGB(e[0],e[1],e[2]));this.stakes.instanceColor&&(this.stakes.instanceColor.needsUpdate=!0)}setup(t){this.clear(),this.field=t,this.colorStakes(t.bid),this.state="grid",this.t=0,this.player.track=!0,this._arch(t,Ce+4,"START"),this._arch(t,Ce+tn,"FINISH");const e=Wc*1609.34;for(let n=1;Ce+n*e<tn-400;n++)this._arch(t,Ce+n*e,`MILE ${n*Wc}`,!0),this.cps.push({u:Ce+n*e,k:n,mile:n*Wc,pt:null,rt:[]});this.flow=.34,this._flowK=-1,this.secKind="flow",this.rec=[],this._recT=0,this.crashes=0,this._evT=14,this._airT=0,this._airAt=-9,this.src={},this._cl=0,this.boosts=0,this._nemDone=!1,this.nem=Ji.get("nem",null),this.racers.some(n=>n.name===this.nem)||(this.nem=null),this.ghostKey=`gh:${t.bid}:${t.seed}:${this.tier??1}`,this.ghost=Ji.get(this.ghostKey,null),(!this.ghost||!Array.isArray(this.ghost.d))&&(this.ghost=null),this._pkc=new Map,this._gone=new Set,this._ms={},this.cpNext=0,this.draft=0,this._toastT=0,this._cool=0,this.racers.forEach((n,i)=>{n.nudgeCd=0,n.off=[-1,0,1][i%3]*.8,n.placeAt(t,0,Ce-1.5-Math.floor(i/3)*3.4,1),n.finishT=null,n.coins=0,n.cells=0,n.bat=1,n.mult=1,n.slips=0,n.tgt=null,n.tgtT=0,n.projT=null}),this._hold(),this._hud()}_hold(){const t=this.field,e=t.corridorAt(0,Ce-1.5-Math.ceil(this.racers.length/3)*3.4-2,this._c),n=this.player;n.pos.set(e.x,t.height(e.x,e.z),e.z),n.vel.set(0,0,0),n.yaw=Math.atan2(-e.tx,-e.tz)}countdown(){this.state==="grid"&&(document.body.classList.add("racing"),this.state="count",this.cd=3.999,this._lastN=4,this.el&&(this.el.style.display=""))}progress(){return this.player.pos.z-Ce}constrain(){if(this.state==="off")return;const t=this.player.pos,e=this.field;let n=e.corridorAt(0,t.z,this._c);const i=(t.x-n.x)*n.tx+(t.z-n.z)*n.tz,s=t.z+i*n.tz;n=e.corridorAt(0,s,this._c);const o=this.buf||DM,a=-n.tz,c=n.tx,l=(t.x-n.x)*a+(t.z-n.z)*c,h=n.half+o+2.4;this.pLat=l;const f=this.player,u=f.vel,d=Math.abs(l)-n.half-o,m=Math.sign(l);f.shoulder=If(d/.8),d>.1&&Math.hypot(u.x,u.z)>4&&f._t-(this._rumT??-9)>.18&&(this._rumT=f._t,f.audio?.brush?.(.5),f.trauma=Math.min(.5,(f.trauma||0)+.04*f.shoulder));{const x=Math.abs(l)-n.half,g=If(x/(o+1.2)),p=this._dt||.008;if(g>0&&f.speed>1){const _=-Math.sin(f.yaw)*n.tx-Math.cos(f.yaw)*n.tz>=0?1:-1;let v=Math.atan2(-n.tx*_,-n.tz*_)-f.yaw;v=Math.atan2(Math.sin(v),Math.cos(v));const E=Lf(.04,.15,f.steerAct||0)*(-(this.input.move?.x||0)*Math.sign(v)<-.2?0:1);f.yaw+=v*Math.min(1,2.6*g*p)*E;const T=u.x*a+u.z*c;if(T*m>0){const w=T*(1-Math.exp(-3.5*g*p*E));u.x-=a*w,u.z-=c*w}}if(this.state==="run"&&d>.2&&(this.offTime=(this.offTime||0)+p),this.state==="run"&&d>.2&&f.grounded?this._offT=(this._offT||0)+p:d<0&&(this._offT=0),this._offT>(this.offLimit||1)){this.respawns=(this.respawns||0)+1,this._offT=0;const _=-Math.sin(f.yaw)*n.tx-Math.cos(f.yaw)*n.tz>=0?1:-1;t.x=n.x,t.z=n.z;const y=this.world?.groundAt?this.world.groundAt(t.x,t.z):t.y;t.y=y,f.yaw=Math.atan2(-n.tx*_,-n.tz*_),f.vel.set(0,0,0),f.speed=0,f.vy=0,f.grounded=!0,f.shoulder=0,f.drift=0,f.steerS=0,f.trauma=0,f.inWater=!1,this.input.gear=Math.max(this.input.gear,2.5),f.relaunch=1,this.toast&&this.toast("Back on the trail");return}}if(Math.abs(l)>h){const x=l-m*h;t.x-=a*x,t.z-=c*x;const g=u.x*a+u.z*c;if(g*m>0){const p=Math.hypot(u.x,u.z);p>6&&Math.abs(g)>2.5&&f._t-(this._edgeT??-9)>.8&&(this._edgeT=f._t,f.trauma=Math.min(1,(f.trauma||0)+.2),f.audio?.crash(Math.min(.5,p/30)),this.toast&&this.toast("Off the trail - ease back on")),u.x-=g*a,u.z-=g*c;const _=Math.hypot(u.x,u.z);f.speed=_*.985,u.x*=.985,u.z*=.985;const y=n.tx,v=n.tz,E=-Math.sin(f.yaw)*y-Math.cos(f.yaw)*v>=0?1:-1;let w=Math.atan2(-y*E,-v*E)-f.yaw;w=Math.atan2(Math.sin(w),Math.cos(w)),f.yaw+=Math.max(-1,Math.min(1,w*2))*(this._dt||.008)*1.2*Lf(.04,.15,f.steerAct||0)*(-(this.input.move?.x||0)*Math.sign(w)<-.2?0:1)}}}update(t){if(this._dt=t,this.state==="off")return;const e=this.progress();if(this.state==="grid"||this.state==="count"){if(this._hold(),this.state==="count"){this.cd-=t;const i=Math.ceil(this.cd);if(i!==this._lastN&&(this._lastN=i,i>0?(this.big.textContent=i,this.audio.ctx&&!this.audio.muted&&this.audio._tone(660,0,.25,.12,"square")):(this.big.textContent="GO!",this.audio.ctx&&!this.audio.muted&&this.audio._tone(1320,0,.5,.14,"square")),this.big.style.opacity=1,this.big.classList.remove("pop"),this.big.offsetWidth,this.big.classList.add("pop")),this.cd<=0){this.state="run",this.t=0,this.input.started=!0,this.input.gear=Math.max(this.input.gear,2.5);for(const s of this.racers)s.go=!0;setTimeout(()=>{this.big.style.opacity=0},700),setTimeout(()=>{this.state==="run"&&this.toast(this.nem?`${this.nem} beat you last leg - get even`:"Slide, draft and jump to charge BOOST - tap to fire it")},1800)}}}else if(this.state==="run"){this.t+=t,this._sectionTick(e),this._boost(t),this._drama(t),this._ghost(t,e);for(const i of this.racers)i.finishT==null&&i.u-Ce>=tn&&(i.finishT=this.t);if(e>=tn){this.state="done",this.ghostG.visible=!1,this.player.secMul=1,this.player.slideOut=!0,this.player.cap=0,this._confetti(),this.audio.cheer?.(1),this.audio.fanfare?.();const i=1+this.racers.filter(s=>s.finishT!=null&&s.finishT<this.t).length;this.audio.pickup?.(),this.toast(i===1?"WINNER!":`Finished P${i}`),setTimeout(()=>this._results(i),1700)}}this.pAvg=(this.pAvg||14)+(Math.max(11,this.player.speed/(1+.2*(this.player.surge||0)))-(this.pAvg||14))*Math.min(1,t/18);const n=(this.diff||1)*(this.legMul||1);for(const i of this.racers){const s=wa[i.name]||wa.Green,o=i.u-Ce-e;let a=(s.lead?s.lead*(this.leadCal||1.02)*(1+.025*Math.sin(this.t*6.283/s.T+s.ph)):this.pAvg*(s.f+s.a*Math.sin(this.t*6.283/s.T+s.ph)))*n;const c=!s.lead&&tn-(i.u-Ce)<805&&(s.hunter||i.name===this.nem)?1.05:1;i.name===this.nem&&!s.lead&&(a*=1.03),s.lead||(s.hunter?o>160?a*=.9:o<-40&&(a*=1.04):o>150?a*=.9:o<-110&&(a*=1.12)),a=s.lead?Math.max(14*n,Math.min(19*n,a)):Math.max(s.lo*n,Math.min(s.hi*n,a));{const l=this.field.section(i.u,this._rs||(this._rs={}));a*=c*(1+((da[l.kind]?.mul||1)-1)*l.k)}i.band=a/i.base,i.stop=i.u-Ce>tn+1}this.state==="run"&&(this._think(t),this._nudge(t),this._economy(t)),this._stakes();for(const i of this.racers){const s=Math.hypot(i.x-this.player.pos.x,i.z-this.player.pos.z);this.state!=="off"&&i.alive&&s>7&&s<150,i.tag.visible=!1}this.state!=="run"&&this.input.consumeBoost?.(),this._flowHud(),(this.state==="run"||this.state==="done")&&(this.run.bat=1),this._hud()}_sectionTick(t){const e=this.player,n=this.field.section(t+6,this._sec||(this._sec={})),i=n.k>.5?n.kind:"flow";if(i!==this.secKind&&(this.secKind=i,i!=="flow")){const o=n.s&&n.s.final;this._announce(o?"SPRINT FINISH":i==="single"&&this.field.biome.roadHalf?"CHICANE":da[i].name,o?"Everything you have left":da[i].tip)}const s=da[n.kind]?.mul||1;e.secMul=s>1?1+(s-1)*n.k:1}_announce(t,e){const n=this.sectEl;n&&(n.innerHTML=`<b>${t}</b><span>${e}</span>`,n.classList.add("on"),clearTimeout(this._sectT),this._sectT=setTimeout(()=>n.classList.remove("on"),2600),this.audio.ctx&&!this.audio.muted&&(this.audio._tone(784,0,.18,.07,"triangle"),this.audio._tone(1175,.09,.3,.07,"triangle")))}_boost(t){const e=this.player;let n=this.flow;const i=this.src||(this.src={});(e.shoulder||0)<.2&&e.speed>9&&(e.drift||0)>.45&&(n+=.045*e.drift*t,i.drift=(i.drift||0)+.045*e.drift*t),this.draft>.3&&(n+=.035*this.draft*t,i.draft=(i.draft||0)+.035*this.draft*t),e.grounded?(this._airT>.8&&e.speed>6&&this.t-(this._airAt??-9)>5&&(this._airAt=this.t,n+=.11,i.air=(i.air||0)+.11),this._airT=0):this._airT+=t;const s=this.run.cleans||0;if(s>this._cl&&(n+=.05*(s-this._cl),i.clean=(i.clean||0)+.05*(s-this._cl)),this._cl=s,n=Math.min(1,n),this.input.consumeBoost?.()&&n>=.333&&(e.surgeT||0)<.5){n-=.333,e.surgeT=2.2,this.boosts++,e.trauma=Math.min(1,(e.trauma||0)+.12),this.audio.ctx&&!this.audio.muted&&([330,494,740,988].forEach((o,a)=>this.audio._tone(o,a*.045,.22,.05,"sawtooth")),this.audio.whoop?.());try{navigator.vibrate?.(30)}catch{}}this.flow=n}_flowHud(){const t=this.flowEl;if(!t)return;const e=Math.round(this.flow*60)+(this.player.surgeT>0?1e3:0);if(e===this._flowK)return;this._flowK=e;const n=t.children;for(let i=0;i<3;i++){const s=Math.max(0,Math.min(1,this.flow*3-i));n[i].firstChild.style.width=`${Math.round(s*100)}%`,n[i].classList.toggle("full",s>=.999)}document.body.classList.toggle("boost-ready",this.state==="run"&&this.flow>=.333),t.classList.toggle("fire",this.player.surgeT>0)}_drama(t){if(this._evT-=t,this._evT>0)return;this._evT=9+11*Math.random();const e=this.player,n=this.racers.filter(o=>o.alive&&o.st!=="recover"&&!(wa[o.name]||{}).lead&&o.u-e.pos.z>6&&o.u-e.pos.z<90&&o.u-Ce<tn-80);if(!n.length||Math.random()>.6)return;const i=n[Math.random()*n.length|0],s=this.crashes<2&&Math.random()<.3;i.st="recover",i.stT=s?5:2.6,i.speed*=s?.25:.65,i.wob=1,i.latS=(i.latS||0)+(Math.random()<.5?-.7:.7),s&&this.crashes++,this.fx?.emit(i.x,i.y+.3,i.z,s?60:22,{spread:s?6:3.5,up:s?4:2,col:[.5,.38,.25],size:.14,life:1.2,g:3,drag:2}),this.toast(s?`${i.name} is down!`:`${i.name} ran wide!`)}_ghost(t,e){this._recT-=t,this._recT<=0&&(this._recT+=.5,this.rec.push(Math.round(e*10),Math.round((this.pLat||0)*10)));const n=this.ghost,i=this.ghostG;if(!n){i.visible=!1;return}const s=this.t/.5,o=Math.floor(s),a=s-o,c=n.d;if(o*2+3>=c.length){i.visible=!1;return}const l=(c[o*2]+(c[o*2+2]-c[o*2])*a)/10,h=(c[o*2+1]+(c[o*2+3]-c[o*2+1])*a)/10,f=this.field.corridorAt(0,Ce+l,this._gc||(this._gc={})),u=f.x-f.tz*h,d=f.z+f.tx*h;i.position.set(u,this.field.height(u,d),d),i.rotation.y=Math.atan2(f.tx,f.tz);const m=Math.hypot(u-this.player.pos.x,d-this.player.pos.z);i.visible=m>3.5&&m<160,this.ghostGap=l-e}_nudge(t){const e=this.player,n=this.racers,i=this.pLat||0;for(const s of n)s.nudgeCd=Math.max(0,(s.nudgeCd||0)-t),s.nudgeS>0&&(s.speed*=Math.pow(.75,Math.min(t,s.nudgeS)/.3),s.nudgeS-=t);this.pCd=Math.max(0,(this.pCd||0)-t);for(let s=0;s<n.length;s++){const o=n[s];if(!(!o.alive||o.u-Ce>tn+10)){for(let a=s+1;a<n.length;a++){const c=n[a];if(o.nudgeCd>0||c.nudgeCd>0||Math.abs(o.u-c.u)>1.5)continue;const l=(c.latS||0)-(o.latS||0);if(Math.abs(l)>.62)continue;const h=l>=0?1:-1;for(const[f,u]of[[o,-h],[c,h]])f.nudgeCd=1.6,f.wob=Math.max(f.wob||0,.8),f.latS=(f.latS||0)+u*.12,f.nudgeT=.9,f.nudgeS=.3;this.nudges++}if(this.pCd<=0&&Math.abs(o.u-e.pos.z)<1.5&&Math.abs((o.latS||0)-i)<.62&&e.speed>3){const a=(o.latS||0)>=i?1:-1;this.pCd=2.2,o.nudgeCd=1.6,o.wob=Math.max(o.wob||0,.8),o.latS=(o.latS||0)+a*.12,o.nudgeT=.9,o.nudgeS=.3,e.nudge?.(-a),this.nudges++,this._toastT<=0&&(this._toastT=2.5,this.toast(`Bumped ${o.name}!`))}}}}_stakes(){const t=this.state!=="off";if(this.stakes.visible=t,!t)return;const e=Math.floor((this.progress()-12)/Pf);if(e===this._sk0)return;const n=this.field,i=this._m||(this._m=new Ht),s=this._cs||(this._cs={}),o=new Ht().makeScale(0,0,0),a=this._sk0<-90||e-this._sk0>=xs?e:this._sk0+xs;this._sk0=e;for(let c=a;c<e+xs;c++){const l=Ce+c*Pf,h=l>Ce-12&&l<Ce+tn+30,f=(c%xs+xs)%xs,u=n.corridorAt(0,l,s),d=-u.tz,m=u.tx;for(let x=0;x<2;x++){const g=(x?1:-1)*u.half,p=u.x+d*g,_=u.z+m*g;h?(i.makeTranslation(p,n.height(p,_),_),this.stakes.setMatrixAt(f*2+x,i)):this.stakes.setMatrixAt(f*2+x,o)}}this.stakes.instanceMatrix.needsUpdate=!0}_pk(t,e){const n=St.chunkSize,i=Math.floor(t/n),s=Math.floor(e/n),o=[];for(let a=0;a<=1;a++)for(let c=-1;c<=1;c++){const l=`${i+c},${s+a}`;let h=this._pkc.get(l);h||(h=this.field.pickupsIn((i+c)*n,(s+a)*n,n),this._pkc.set(l,h),this._pkc.size>400&&this._pkc.delete(this._pkc.keys().next().value));for(const f of h)o.push(f)}return o}_economy(t){if(this._ea=(this._ea||0)+t,this._ea<.033)return;t=this._ea,this._ea=0;const e=this.world,n=this.player,i=this.progress();this._toastT=Math.max(0,this._toastT-t);for(const a of this.racers)if(!(a.u-Ce>=tn)&&(a.bat=1,a.mult>1&&(a.multT-=t)<=0&&(a.mult--,a.multT=10),a.ef=a.bat>.12?1:.72,e))for(const c of this._pk(a.x,a.z)){if(this._gone.has(c.id)||e.taken.has(c.id)||!this._wants(a,c))continue;const l=c.x-a.x,h=c.z-a.z,f=c.y-a.y;l*l+h*h>7.84||(c.kind==="coin"?f<-.4||f>2.05:Math.abs(f-1)>2.6)||(this._gone.add(c.id),e.takeById(c.id),c.kind==="coin"?a.coins+=a.mult||1:(a.cells++,a.bat=Math.min(1,a.bat+.4),this._toastT<=0&&Math.abs(a.u-n.pos.z)<30&&a.u>n.pos.z-4&&(this._toastT=4,this.toast(`${a.name} grabbed the energy cell`))))}for(const a of this.cps){for(const c of this.racers)a.rt[c.name]==null&&c.u>=a.u&&(a.rt[c.name]=this.t,c.bat=Math.min(1,c.bat+.2));if(a.pt==null&&n.pos.z>=a.u){a.pt=this.t;const c=Object.values(a.rt);this.run.bat=Math.min(1,this.run.bat+.2);let l;if(!c.length)l=`Mile ${a.mile} - you lead the race`;else{const h=Math.min(...c),f=this.t-h;l=`Mile ${a.mile} - ${f<=0?"":"+"}${f.toFixed(1)}s ${f<=0?"ahead":"behind"}`}this.toast(l),this.audio.pickup?.(),this.audio.cheer?.(.5)}}this._passT=Math.max(0,(this._passT||0)-t);for(const a of this.racers){const c=a.u-n.pos.z;a.was==null&&(a.was=c>0),a.was&&c<-4?(a.was=!1,this.flow=Math.min(1,this.flow+.08),this._passT<=0&&(this._passT=2,this.toast(a.name===this.nem&&!this._nemDone?`Got ${a.name} back!`:`Passed ${a.name}!`),a.name===this.nem&&(this._nemDone=!0),this.audio.whoop?.())):!a.was&&c>4&&(a.was=!0,this._passT<=0&&(this._passT=2,this.toast(`${a.name} passed you`)))}const s=(tn-i)/1609.34;this._ms||(this._ms={}),!this._ms.half&&s<ws/2&&(this._ms.half=1,this.toast("Halfway there")),!this._ms.att&&s<.5&&(this._ms.att=1,this.toast("Half a mile left - the hunters are attacking!")),!this._ms.last&&s<1&&ws>1.5,!this._ms.k5&&s<.31&&(this._ms.k5=1,this.toast("500 m to the line"));let o=0;for(const a of this.racers){const c=a.u-n.pos.z,l=Math.abs((a.latS||0)-(this.pLat||0));if(c>1.5&&c<13&&l<1.5&&n.speed>6){o=1-c/16;break}}this.draft+=(o-this.draft)*Math.min(1,t*3),n.boost=1+.07*this.draft}_wants(t,e){if(e.kind==="battery")return t.bat<=.62;let n=7;const i=e.id+t.name;for(let s=0;s<i.length;s++)n=n*31+i.charCodeAt(s)>>>0;return n%1e3/1e3<t.greed*.5}_near(t,e,n,i){let s=null,o=1e9;for(const a of this._pk(t.x,t.z)){if(i&&a.kind!==i||this._gone.has(a.id)||this.world.taken.has(a.id)||!this._wants(t,a))continue;const c=a.z-t.z;if(c<e||c>n||Math.abs(a.x-t.x)>14)continue;const l=c+2.5*Math.abs(a.x-t.x);l<o&&(o=l,s=a)}return s}_stats(){const t=this.racers.map(e=>{const n=e.finishT!=null?e.finishT:this.t+Math.max(0,tn-(e.u-Ce))/Math.max(8,e.speed||12);return{name:e.name,hex:e.hex,t:n,est:e.finishT==null||e.finishT>this.t,coins:e.coins,cells:e.cells,extra:-5*e.slips}});return t.push({name:"You",me:!0,t:this.t,est:!1,coins:this.run.coins,cells:this.run.cells,extra:Math.min(20,2*this.run.cleans)}),t.sort((e,n)=>e.t-n.t),t.forEach((e,n)=>{e.place=n+1,e.pts=kM[n]+e.extra}),t}_think(t){const e=this.player,n=this.field,i=this.racers.map(s=>({u:s.u,lat:s.latS||0,v:s.speed,r:s})).concat([{u:e.pos.z,lat:this.pLat||0,v:e.speed,me:!0}]);for(const s of this.racers){const o=n.corridorAt(0,s.u,this._c2||(this._c2={})).half,a=o*.85,c=s.latS||0;let l=s.off*o*.6,h=1/0,f=null,u=1e9;for(const x of i){if(x.r===s)continue;const g=x.u-s.u,p=x.lat-c;if(g>0&&g<14&&Math.abs(p)<1.4&&g<u&&(f=x,u=g),Math.abs(g)<2.6&&Math.abs(p)<1.7){const _=Math.abs(p)>.05?Math.sign(p):(g>0?1:-1)*(s.off>=0?-1:1);l-=_*(1.7-Math.abs(p))*2.2,Math.abs(p)<.9&&g>0&&g<1.6&&(h=Math.min(h,x.v*.96))}}s.stT=(s.stT||0)-t,s.cool=Math.max(0,(s.cool||0)-t);let d=s.st||"cruise";const m=e.pos.z-s.u;if(d==="recover"?s.stT<=0&&(d="cruise"):d==="attack"&&s.stT>0||(m>0&&m<25&&s.cool<=0?(d="attack",s.stT=6,s.cool=16+10*Math.random()):m<0&&m>-9?d="defend":f&&u>2.5&&u<12?d="draft":d="cruise"),d==="defend"&&(l=this.pLat||0),f&&u<7&&f.v<s.speed+.5){const x=f.lat>0?-1:1,g=f.lat+x*1.7;Math.abs(g)<=a?l=g:h=f.v}if(s.tgtT-=t,s.tgtT<=0&&this.world&&d!=="recover"){s.tgtT=.25;const x=s.bat<.55,g=this._near(s,3,x?60:38,x?"battery":null)||(x?this._near(s,3,30,null):null);g&&(!s.tgt||s.tgt.id!==g.id)&&(s.tgtOk=!0),s.tgt=g}if(s.tgt&&s.tgtOk&&!this._gone.has(s.tgt.id)&&!this.world.taken.has(s.tgt.id)&&s.tgt.z>s.z&&d!=="defend"&&!(f&&u<6)){const x=this._c2,g=(s.tgt.x-s.x)*-x.tz+(s.tgt.z-s.z)*x.tx;l=c+g,s.wantLim=o*.97}else s.wantLim=a;s.nudgeT=Math.max(0,(s.nudgeT||0)-t),s.mul=(1-.06*Math.min(1,s.nudgeT/.9))*(d==="recover"?.45+.55*Math.max(0,1-s.stT/3):d==="attack"?1.09:d==="draft"?1.04:d==="defend"?1.02:1)*(s.ef||1),s.cap=Math.max(h,.82*s.base*(s.band||1)),s.latT=Math.max(-s.wantLim,Math.min(s.wantLim,l)),s.st=d}}_confetti(){const t=this.field,e=t.corridorAt(0,Ce+tn,{}),n=t.height(e.x,e.z)+5,i=[[1,.2,.2],[1,.85,.2],[.3,.8,1],[.4,1,.5],[1,1,1],[1,.5,.9]];for(let s=0;s<6;s++)for(const o of[-1,1])this.fx?.emit(e.x-e.tz*o*3,n,e.z+e.tx*o*3,40,{vx:-o*1.5*-e.tz,vz:o*1.5*e.tx,vy:7,spread:5,up:4,col:i[s],colJ:.05,size:.16,life:3.2,g:5,drag:.7,glow:.2});this.audio.pickup?.()}_hud(){if(!this.el)return;const t=this.progress(),e=Math.min(ws,Math.max(0,(tn-t)/1609.34)),n=1+this.racers.filter(l=>l.finishT!=null&&this.state!=="done"||l.u-Ce>t).length;let i=null,s=null;if(this.state==="run")for(const l of this.racers){if(!l.alive||l.finishT!=null)continue;const h=l.u-Ce-t;h>0&&(!i||h<i.g)?i={g:h,r:l}:h<=0&&(!s||h>s.g)&&(s={g:h,r:l})}const o=(l,h)=>l?`<br><span class="gap" style="color:#${l.r.hex.toString(16).padStart(6,"0")}">${h?"▲":"▼"} ${l.r.name}${l.r.name===this.nem?" ★":""} ${Math.round(Math.abs(l.g)/2)*2} m</span>`:"",a=o(i,1)+o(s,0),c=`${n}|${e.toFixed(1)}|${Math.floor(this.t*5)}|${this.state}|${a.length}|${i?Math.round(i.g/2):""}|${s?Math.round(s.g/2):""}`;c!==this._k&&(this._k=c,this.el.innerHTML=`<b>P${n}</b><small>/${this.racers.length+1}</small><br>${e.toFixed(1)} mi to go<br><span>${Kr(this.t)}</span>${`<br><em style="color:#ffcf7a">Leg ${this.seg%bi+1}/${bi}${this.legMul>1?" · +"+Math.round((this.legMul-1)*100)+"%":""}</em>`}${a}${this.draft>.25?"<br><em>DRAFT</em>":""}`,this._board(t))}_board(t){}_record(t){const e=`rec:${this.field?.bid}:${this.tier??1}`;let n=0;try{n=+localStorage.getItem(e)||0}catch{}let i,s;if(n?t>n?(i=50,s="NEW COURSE RECORD"):(i=Math.round(30*Math.max(0,Math.min(1,(t/n-.85)/.15))),s=`record ${n.toFixed(1)}`):(i=20,s="course record set"),t>n)try{localStorage.setItem(e,t.toFixed(2))}catch{}return{bonus:i,note:s}}_leaderboard(t){const e=["Easy","Normal","Hard"][this.tier??1],n=`lb:${this.tier??1}`;let i=[];try{i=JSON.parse(localStorage.getItem(n)||"[]")}catch{}const s={t:+t.t.toFixed(2),leg:this.seg+1,up:Math.round((this.legMul-1)*100),d:Date.now()};i.push(s),i.sort((a,c)=>a.t-c.t),i=i.slice(0,5);try{localStorage.setItem(n,JSON.stringify(i))}catch{}const o=i.findIndex(a=>a.d===s.d&&a.t===s.t)+1;return{tier:e,rank:o,html:`<tr><th colspan="3">Best times · ${e}</th></tr>`+i.map((a,c)=>`<tr class="${c+1===o?"me":""}"><td>${c+1}</td><td>${Kr(a.t)}</td><td>Leg ${a.leg}${a.up?" · +"+a.up+"%":""}</td></tr>`).join("")}}_results(t){const e=this.racers.length+1,n=Xc(t);this.res.querySelector(".place").textContent=n;const i=this._stats(),s=i.find(M=>M.me),o=s.pts-s.extra,a=tn/s.t*2.23694,c=this._record(a);s.pts+=c.bonus;let l="";if(this.nem){const M=i.find(A=>A.name===this.nem);M&&s.place<M.place&&(s.pts+=15,l+=` · Nemesis ${this.nem} beaten <b>+15</b>`)}Ji.set("nem",t>1?i[s.place-2].name:null);let h="";if(this.ghost){const M=this.ghost.t-this.t;h=`  ·  ghost ${M>=0?M.toFixed(1)+"s behind you":(-M).toFixed(1)+"s ahead"}`}if((!this.ghost||this.t<this.ghost.t)&&Ji.set(this.ghostKey,{t:+this.t.toFixed(2),d:this.rec}),this.daily){const M=`daily:${this.daily}:${this.tier??1}`,A=Ji.get(M,0);(!A||this.t<A)&&Ji.set(M,+this.t.toFixed(2)),h+=`  ·  daily best ${Kr(A&&A<this.t?A:this.t)}`}for(const M of i){const A=M.me?"You":M.name;this.tourPts[A]=(this.tourPts[A]||0)+M.pts}const f=this.seg%bi+1,u=Object.entries(this.tourPts).sort((M,A)=>A[1]-M[1]),d=u.findIndex(M=>M[0]==="You")+1,m=f===bi,x=m&&[100,60,40][d-1]||0,g=this.res.querySelector(".tour");g&&(g.innerHTML=m?`<div class="pod"><b>TOUR COMPLETE</b> · you finished ${Xc(d)} overall${x?` <b>+${x}</b>`:""}</div><div class="steps">${[1,0,2].map(M=>u[M]?`<span class="s${M}"><i>${M+1}</i>${u[M][0]}<small>${u[M][1]}</small></span>`:"").join("")}</div>`:`Tour after leg ${f}/${bi}: ${u.slice(0,3).map((M,A)=>`${A+1} ${M[0]} ${M[1]}`).join(" · ")}${d>3?` · ${d} You ${this.tourPts.You}`:""}`),this.tourDone=m,this.total=(this.total||0)+s.pts+x;{const M=Ja(),A=M+s.pts+x;Ji.set("bank",A);const U=ti.filter(N=>N[1]>M&&N[1]<=A).map(N=>N[0]),I=ti.find(N=>N[1]>A);l+=`<br>Lifetime <b>${A}</b>${U.length?` · <b>Unlocked ${U.join(", ")} paint!</b>`:I?` · ${I[1]-A} to ${I[0]} paint`:""}`}const p=i.slice().sort((M,A)=>A.pts-M.pts),_=p[0],y=p.indexOf(s)+1,v=this.res.querySelector(".score");v&&(v.innerHTML=`Placement <b>${o}</b> · Speed <b>+${c.bonus}</b> (${a.toFixed(1)} mph${c.note?" · "+c.note:""}) · Clean <b>${s.extra>=0?"+":""}${s.extra}</b><br>Leg score <b>${s.pts}</b> · Run total <b>${this.total}</b>${l}`),this.res.querySelector(".msg").textContent=(t===1?"You won the segment!":t<=3?`Podium finish - ${n}`:`Finished ${n} of ${e}`)+(_===s?"  ·  Top score ★":`  ·  ${Xc(y)} on points`);const E=this.res.querySelector(".tbl"),T=i.filter(M=>M.place<=5||M.me);E&&(E.innerHTML="<tr><th></th><th></th><th>Time</th><th>Pts</th></tr>"+T.map((M,A)=>`${A>0&&M.place-T[A-1].place>1?'<tr><td colspan="4" style="opacity:.4;padding:0">⋮</td></tr>':""}<tr class="${M.me?"me":""}"><td>${M.place}</td><td>${M.me?"You":M.name}${_===M?" ★":""}</td><td>${M.est?"~":""}${Kr(M.t)}</td><td><b>${M.pts}</b></td></tr>`).join(""));const w=this._leaderboard(s),S=this.res.querySelector(".lb");S&&(S.innerHTML=w.html),this.res.querySelector(".time").textContent=`${Kr(this.t)}  ·  ${ws} mile  ·  leg ${f}/${bi}${h}${w.rank===1?"  ·  New best time!":w.rank?`  ·  #${w.rank} on the ${w.tier} board`:""}`;const b=this.res.querySelector(".ask");b&&(b.textContent=m?"Start the next tour?":t===1?`Continue to next segment? Rivals will ride ${Math.round((this.legMul*1.05-1)*100)}% harder.`:"Continue to next segment?"),this.won=t===1,this.res.style.display="flex",this.onDone?.(t)}}class FM{constructor(t,e=1600){this.max=e,this.n=0,this.head=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.c=new Float32Array(e*3),this.life=new Float32Array(e),this.age=new Float32Array(e),this.sz=new Float32Array(e),this.g=new Float32Array(e),this.drag=new Float32Array(e),this.glow=new Float32Array(e);const n=new xe;this.aP=new ae(this.p,3).setUsage(eo),this.aC=new ae(this.c,3).setUsage(eo),this.aS=new ae(new Float32Array(e),1).setUsage(eo),this.aA=new ae(new Float32Array(e),1).setUsage(eo),n.setAttribute("position",this.aP),n.setAttribute("color",this.aC),n.setAttribute("size",this.aS),n.setAttribute("alpha",this.aA),n.boundingSphere=new kn(new P,1e6),this.mat=new Xe({transparent:!0,depthWrite:!1,vertexColors:!0,uniforms:{uScale:{value:400}},vertexShader:`
        attribute float size, alpha; uniform float uScale; varying vec3 vC; varying float vA;
        void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * uScale / max(0.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`
        varying vec3 vC; varying float vA;
        void main(){ float st = step(1.5, vA), a = vA - 2.0 * st; vec2 q = gl_PointCoord - 0.5; q.x *= mix(1.0, 9.0, st);   // alpha >= 2 marks a streak (rain): a thin vertical sliver of the point
          float d = dot(q, q); if (d > 0.25) discard;
          gl_FragColor = vec4(vC, a * smoothstep(0.25, 0.05, d)); }`}),this.points=new Ld(n,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=4,t.add(this.points)}setViewport(t,e){this.mat.uniforms.uScale.value=t/(2*Math.tan(e*Math.PI/360))}emit(t,e,n,i,{vx:s=0,vy:o=0,vz:a=0,spread:c=1,up:l=0,col:h=[1,1,1],colJ:f=.1,size:u=.06,sizeJ:d=.5,life:m=.8,g:x=9.8,drag:g=1.5,glow:p=0,pos:_=.1}={}){for(let y=0;y<i;y++){const v=this.head;this.head=(this.head+1)%this.max,this.n=Math.min(this.max,this.n+1);const E=v*3;this.p[E]=t+(Math.random()-.5)*_,this.p[E+1]=e+Math.random()*_*.5,this.p[E+2]=n+(Math.random()-.5)*_,this.v[E]=s+(Math.random()-.5)*c,this.v[E+1]=o+l*Math.random()+(Math.random()-.5)*c*.4,this.v[E+2]=a+(Math.random()-.5)*c;const T=1+(Math.random()-.5)*f*2;this.c[E]=h[0]*T,this.c[E+1]=h[1]*T,this.c[E+2]=h[2]*T,this.life[v]=m*(.7+.6*Math.random()),this.age[v]=0,this.sz[v]=u*(1+(Math.random()-.5)*d),this.g[v]=x,this.drag[v]=g,this.glow[v]=p}}update(t){const e=this.aS.array,n=this.aA.array;for(let i=0;i<this.max;i++){if(this.age[i]>=this.life[i]){n[i]!==0&&(n[i]=0,e[i]=0);continue}const s=i*3,o=Math.exp(-this.drag[i]*t);this.age[i]+=t,this.v[s]*=o,this.v[s+1]=this.v[s+1]*o-this.g[i]*t,this.v[s+2]*=o,this.p[s]+=this.v[s]*t,this.p[s+1]+=this.v[s+1]*t,this.p[s+2]+=this.v[s+2]*t;const a=this.age[i]/this.life[i];n[i]=this.glow[i]===2?2.45:(1-a)*(a<.1?a*10:1)*(this.glow[i]?1:.85),e[i]=this.sz[i]*(this.glow[i]===2?1:1+a*(this.glow[i]?-.6:.8))}this.aP.needsUpdate=this.aC.needsUpdate=this.aS.needsUpdate=this.aA.needsUpdate=!0}}const Df={forest:{dust:[.42,.3,.18],bits:[[.8,.25,.06],[.9,.5,.08],[.85,.7,.15]]},redwood:{dust:[.45,.22,.12],bits:[[.4,.2,.1],[.25,.35,.1]]},canyon:{dust:[.75,.42,.24],bits:[[.6,.3,.16]]},coast:{dust:[.6,.48,.32],bits:[[.5,.4,.25]]}};class zM{constructor(t){this.toast=t,this.el={bat:document.getElementById("m-bat"),coins:document.getElementById("m-coins"),combo:document.getElementById("m-combo")},this.reset()}reset(){this.score=0,this.bat=1,this.coins=0,this.cells=0,this.cleans=0,this.drain=this.drain||1,this.cap=1,this.mult=1,this._w=0,this._shown="",this._draw()}breakCombo(t){this.mult>1&&t!==!1&&this.toast(t||"Combo lost"),this.mult=1,this._draw()}_clean(t){this.mult=Math.min(5,this.mult+1),this.cleans++;const e={kicker:"Big air",gap:"Threaded it",creek:"Cleared the creek",mud:"Dodged the mud",tree:"Over the tree",boulder:"Beat the rockfall"}[t.kind];this.toast(`${e}!  x${this.mult}`);const n=this.el.combo;n&&(n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop"))}update(t,e,n,i,s){if(!s||!n)return;const o=n.field,a=e.pos;this.bat=Math.max(0,this.bat-t*this.drain*(6e-4+35e-5*e.speed)*(1+1.2*Math.max(0,e.speed-15.7)/6.7)),n.collect(a.x,a.y,a.z,(l,h)=>{if(this.fx?.(l,h),l==="coin"){this.coins+=this.mult,i.coin?.();return}i.pickup?.(),this.cells++,this.bat=Math.min(1,this.bat+.4),this.toast("Energy +40%")});const c=e.grounded?o.mudAt(a.x,a.z):0;if(c>.35){const l=Math.exp(-.55*c*t);e.vel.x*=l,e.vel.z*=l,e.rough=Math.max(e.rough||0,1)}if(n.obstacles)for(const l of n.obstacles.near(a.x,a.z)){const h=(a.x-l.x)*l.tx+(a.z-l.z)*l.tz,u=Math.abs(-(a.x-l.x)*l.tz+(a.z-l.z)*l.tx)<l.half+5;u&&Math.abs(h)<6&&a.y-o.height(a.x,a.z)>.5&&(l.air=!0),l.kind==="mud"&&u&&!l.dirty&&c>.35&&(l.dirty=!0,this.breakCombo("Bogged in mud"),i.splash?.(.4)),l.kind==="creek"&&u&&!l.dirty&&Math.abs(h)<2&&e.grounded&&(l.dirty=!0,i.splash?.(1),this.fx?.("splash",{x:a.x-Math.sin(e.yaw)*1.2,y:a.y+.3,z:a.z-Math.cos(e.yaw)*1.2}),e.trauma=Math.min(1,(e.trauma||0)+.5),e.vel.x*=.45,e.vel.z*=.45,e.wobble=1,this.bat=Math.max(0,this.bat-.08),this.breakCombo(!1),this.toast("Splash!  -8% energy")),l.entry==null&&u&&Math.abs(h)<14&&(l.entry=Math.sign(h)||1);const d=l.kind==="kicker"?9:l.kind==="creek"||l.kind==="mud"?6:2.5;l.entry!=null&&!l.done&&u&&Math.sign(h)===-l.entry&&Math.abs(h)>d&&(l.done=!0,!l.hit&&!l.dirty&&(l.kind!=="kicker"||l.air)&&this._clean(l)),(!u||Math.abs(h)>30)&&(l.done||(l.entry=null))}this.cap=this.bat>.001?1:.3,this.bat<.2&&!this._w?(this._w=1,this.toast(this.bat<=.001?"Battery flat - grab an energy cell":"Energy low")):this.bat>.3&&(this._w=0),this._draw()}_draw(){const t=`${Math.round(this.bat*100)}|${this.coins}|${this.mult}|${this.score}|${this.showScore}`;if(t===this._shown)return;this._shown=t,this.el.bat&&(this.el.bat.firstChild.style.width=`${Math.round(this.bat*100)}%`,this.el.bat.classList.toggle("low",this.bat<.2)),this.el.coins&&(this.el.coins.textContent=this.coins);const e=document.getElementById("m-score");e&&(e.style.display=this.showScore?"":"none",e.textContent=`★ ${this.score}`,e.classList.toggle("neg",this.score<0)),this.el.combo&&(this.el.combo.textContent=this.mult>1?`x${this.mult}`:"")}}class OM{constructor(){this.ctx=null,this.muted=!1,this.nextBird=3}start(){if(this.ctx){this.ctx.resume(),this._unlock();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this._unlock(),this.master=e.createGain(),this.master.gain.value=this.muted?0:1.4,this.analyser=e.createAnalyser(),this.analyser.fftSize=256;const n=e.createDynamicsCompressor();this.master.connect(n),n.connect(e.destination),n.connect(this.analyser);const i=e.sampleRate*2,s=e.createBuffer(1,i,e.sampleRate),o=s.getChannelData(0);let a=0;for(let l=0;l<i;l++){const h=Math.random()*2-1;a=.97*a+.03*h,o[l]=h*.6+a*6}this.noise=s;const c=(l,h,f,u)=>{const d=e.createBufferSource();d.buffer=s,d.loop=!0;const m=e.createBiquadFilter();m.type=l,m.frequency.value=h,m.Q.value=f;const x=e.createGain();return x.gain.value=u,d.connect(m),m.connect(x),x.connect(this.master),d.start(e.currentTime,Math.random()),{f:m,g:x}};this.wind=c("bandpass",420,.6,0),this.rustle=c("highpass",3200,.5,0),this.low=c("lowpass",160,.7,0),this.rushL=c("bandpass",700,.4,0)}_unlock(){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}if(!this._silent){const e=new ArrayBuffer(1644),n=new DataView(e),i=(a,c)=>{for(let l=0;l<c.length;l++)n.setUint8(a+l,c.charCodeAt(l))};i(0,"RIFF"),n.setUint32(4,36+800*2,!0),i(8,"WAVEfmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,8e3,!0),n.setUint32(28,16e3,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),i(36,"data"),n.setUint32(40,800*2,!0);const s=document.createElement("audio");s.src=URL.createObjectURL(new Blob([e],{type:"audio/wav"})),s.loop=!0,s.setAttribute("playsinline",""),s.volume=.01,this._silent=s;const o=()=>{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume(),s.play().catch(()=>{})};for(const a of["touchend","pointerdown","click","keydown"])addEventListener(a,o,{passive:!0})}this._silent.play().catch(()=>{})}toggleMute(){return this.muted=!this.muted,this.master&&this.master.gain.setTargetAtTime(this.muted?0:1.4,this.ctx.currentTime,.1),this.muted}update(t,e){if(!this.ctx)return;const n=Pt.uWind.value,i=this.ctx.currentTime,s=.55+.45*Math.sin(e*.23)*Math.sin(e*.071+1.3);this.wind.g.gain.setTargetAtTime(.085*n*s+.03,i,.3),this.wind.f.frequency.setTargetAtTime(300+350*s*n,i,.4),this.rustle.g.gain.setTargetAtTime(.025*n*(.3+s*s*1.4),i,.2),this.low.g.gain.setTargetAtTime(.1*n*s,i,.5),e>this.nextBird&&Pt.uWet.value<.6&&(this.nextBird=e+2+Math.random()*6,this._bird())}_burst(t,e,n,i,s,o="bandpass",a=0){const c=this.ctx,l=c.createBufferSource();l.buffer=this.noise;const h=c.createBiquadFilter();h.type=o,h.frequency.value=n,h.Q.value=i;const f=c.createGain();f.gain.setValueAtTime(0,t),f.gain.linearRampToValueAtTime(s,t+.004),f.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(h),h.connect(f);let u=f;if(c.createStereoPanner){const d=c.createStereoPanner();d.pan.value=a,f.connect(d),u=d}u.connect(this.master),l.start(t,Math.random()*1.5,e+.05)}step(t,e,n){if(!this.ctx)return;const i=this.ctx.currentTime,s=t?1:.6,o=(Math.random()-.5)*.15;if(n){this._burst(i,.16,700,1.2,.35*s,"bandpass",o);return}this._burst(i,.09,140+Math.random()*40,.8,.5*s,"lowpass",o);const a=e?2:5+Math.random()*3|0;for(let c=0;c<a;c++)this._burst(i+Math.random()*.07,.03+Math.random()*.04,1800+Math.random()*3500,1.5+Math.random()*2,(e?.14:.3)*s*(.5+Math.random()*.6),"bandpass",o)}freehub(t,e){if(!this.ctx)return;const n=this.ctx.currentTime;if(!this.fh){const i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=2100;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.value=2400,s.Q.value=1.4;const o=this.ctx.createGain();o.gain.value=0;const a=this.ctx.createOscillator();a.type="square",a.frequency.value=30;const c=this.ctx.createGain();c.gain.value=.5;const l=this.ctx.createConstantSource();l.offset.value=.5,a.connect(c),c.connect(o.gain),l.connect(o.gain),i.connect(s),s.connect(o);const h=this.ctx.createGain();h.gain.value=0,o.connect(h),h.connect(this.master),i.start(),a.start(),l.start(),this.fh={lfo:a,out:h,o:i}}this.fh.out.gain.setTargetAtTime(t?.028*Math.min(1,.3+e):0,n,.12),this.fh.lfo.frequency.setTargetAtTime(20+95*Math.min(1.4,e),n,.2)}setRush(t){if(!this.ctx||!this.rushL)return;const e=this.ctx.currentTime,n=Math.min(1.4,Math.max(0,t));this.rushL.g.gain.setTargetAtTime(.06*n*n,e,.15),this.rushL.f.frequency.setTargetAtTime(450+1500*n,e,.2)}crunch(t,e){if(!this.ctx)return;const n=this.ctx.currentTime,i=(e?4:9)+(Math.random()*4|0),s=(Math.random()-.5)*.3;for(let o=0;o<i;o++)this._burst(n+Math.random()*.11,.025+Math.random()*.05,1600+Math.random()*4200,1.2+Math.random()*2.5,(e?.28:.5)*t*(.5+Math.random()*.7),"bandpass",s);this._burst(n,.1,180,.8,.22*t,"lowpass",s)}brush(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=Math.random()<.5?-.5:.5;this._burst(e,.28,1400+Math.random()*500,.6,.3*t,"bandpass",n),this._burst(e+.03,.18,4200,.7,.14*t,"highpass",n),this._burst(e,.12,110,.9,.25*t,"lowpass",n)}skid(t){if(!this.ctx)return;const e=this.ctx.currentTime;this._burst(e,.16,2800+Math.random()*1200,3,.07*t,"bandpass"),this._burst(e,.12,900,1.2,.08*t,"bandpass")}splash(t){if(!this.ctx)return;const e=this.ctx.currentTime;this._burst(e,.4,900,.6,.5*t,"bandpass"),this._burst(e,.3,3200,.7,.22*t,"highpass"),this._burst(e,.25,140,.8,.5*t,"lowpass")}crash(t){if(!this.ctx)return;const e=this.ctx.currentTime;this._burst(e,.22,70,.8,1*t,"lowpass"),this._burst(e,.1,1500,1.2,.5*t,"bandpass"),this._burst(e+.05,.3,380,1.5,.45*t,"bandpass")}whoop(){if(!this.ctx)return;const t=this.ctx.currentTime;this._burst(t,.35,600,.5,.18,"bandpass")}startle(t,e,n){if(!this.ctx)return;const i=this.ctx.currentTime;t==="bear"?(this._burst(i,.55,220,1.2,.7*n,"lowpass",e),this._burst(i+.05,.3,700,1.5,.18*n,"bandpass",e),this._burst(i+.4,.2,2e3,1.2,.22*n,"highpass",e)):(this._burst(i,.28,1100,2.2,.5*n,"bandpass",e),this._burst(i+.02,.2,2600,1,.2*n,"highpass",e))}hoof(t,e,n){if(!this.ctx||t<.01)return;const i=this.ctx.currentTime;this._burst(i,.07,n?90:160,.8,.55*t,"lowpass",e),this._burst(i+.01,.05,2200,1,.22*t,"bandpass",e)}climb(){if(!this.ctx)return;const t=this.ctx.currentTime;this._burst(t,.1,500+Math.random()*300,1.2,.28,"bandpass"),this._burst(t+.02,.15,3200,.8,.07,"highpass")}motor(t,e,n=0,i=0){if(!this.ctx)return;const s=this.ctx.currentTime;if(!this.mot){const l=this.ctx.createOscillator();l.type="sawtooth",l.frequency.value=400;const h=this.ctx.createOscillator();h.type="sine",h.frequency.value=800;const f=this.ctx.createBiquadFilter();f.type="bandpass",f.frequency.value=1800,f.Q.value=1.6;const u=this.ctx.createGain();u.gain.value=0;const d=this.ctx.createGain();d.gain.value=0,l.connect(f),f.connect(u),h.connect(d),u.connect(this.master),d.connect(this.master),l.start(),h.start();const m=this.ctx.createBufferSource();m.buffer=this.noise,m.loop=!0;const x=this.ctx.createBiquadFilter();x.type="bandpass",x.frequency.value=1800,x.Q.value=.7;const g=this.ctx.createGain();g.gain.value=0,m.connect(x),x.connect(g),g.connect(this.master),m.start(s,Math.random()),this.mot={o:l,o2:h,f,g:u,g2:d,nf:x,ng:g}}const o=t?e:0,a=t?i:0,c=330+1500*Math.min(1.2,o)+260*a;this.mot.o.frequency.setTargetAtTime(c,s,.09),this.mot.o2.frequency.setTargetAtTime(c*2.01,s,.09),this.mot.f.frequency.setTargetAtTime(c*1.5,s,.1),this.mot.g.gain.setTargetAtTime(.045*a*(.35+.65*Math.min(1,o*1.5)),s,.08),this.mot.g2.gain.setTargetAtTime(.012*a*Math.min(1,o*1.5),s,.08),this.mot.ng.gain.setTargetAtTime(t?(.15+.1*n)*Math.min(1.3,o):0,s,.1),this.mot.nf.frequency.setTargetAtTime(2200+1800*o-1100*n,s,.15),t&&n>.25&&o>.2&&s>(this._rat||0)&&(this._rat=s+.07+Math.random()*.16/(.4+n),this._burst(s,.03+Math.random()*.03,900+Math.random()*2600,2+Math.random()*3,.16*n*Math.min(1,o),"bandpass",(Math.random()-.5)*.4))}_tone(t,e,n,i,s="sine"){const o=this.ctx.createOscillator(),a=this.ctx.createGain(),c=this.ctx.currentTime+e;o.type=s,o.frequency.value=t,a.gain.setValueAtTime(0,c),a.gain.linearRampToValueAtTime(i,c+.008),a.gain.exponentialRampToValueAtTime(1e-4,c+n),o.connect(a),a.connect(this.master||this.ctx.destination),o.start(c),o.stop(c+n+.02)}coin(){!this.ctx||this.muted||(this._tone(1318,0,.09,.09,"square"),this._tone(1760,.07,.25,.08,"square"))}pickup(){!this.ctx||this.muted||[523,659,784,1047].forEach((t,e)=>this._tone(t,e*.07,.3,.1,"triangle"))}cheer(t=1){if(!this.ctx||this.muted)return;const e=this.ctx.currentTime;for(let n=0;n<9;n++)this._burst(e+n*.13,.9,700+Math.random()*1300,1.4,.05*t,"bandpass",(Math.random()-.5)*.8)}fanfare(){!this.ctx||this.muted||[523,659,784,1047,784,1047,1319].forEach((t,e)=>this._tone(t,e*.11,.4,.09,"triangle"))}jump(){this.ctx&&this._burst(this.ctx.currentTime,.12,900,.8,.25,"bandpass")}land(t){if(this.ctx){const e=this.ctx.currentTime;this._burst(e,.12,120,.8,.7*t,"lowpass"),this._burst(e,.12,2500,1,.3*t)}}_bird(){const t=this.ctx,e=t.currentTime+.05,n=2200+Math.random()*2600,i=2+Math.random()*4|0,s=t.createStereoPanner?t.createStereoPanner():null,o=t.createGain();o.gain.value=0,s?(s.pan.value=Math.random()*2-1,o.connect(s),s.connect(this.master)):o.connect(this.master);const a=t.createOscillator();a.type="sine",a.connect(o);let c=e;const l=.02+Math.random()*.025;for(let h=0;h<i;h++){const f=.07+Math.random()*.09,u=n*(.85+Math.random()*.5),d=u*(.7+Math.random()*.7);a.frequency.setValueAtTime(u,c),a.frequency.exponentialRampToValueAtTime(d,c+f),o.gain.setValueAtTime(0,c),o.gain.linearRampToValueAtTime(l,c+.01),o.gain.linearRampToValueAtTime(0,c+f),c+=f+.05+Math.random()*.08}a.start(e),a.stop(c+.1)}}class BM extends Ir{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new XM(e)}),this.register(function(e){return new qM(e)}),this.register(function(e){return new ey(e)}),this.register(function(e){return new ny(e)}),this.register(function(e){return new iy(e)}),this.register(function(e){return new YM(e)}),this.register(function(e){return new jM(e)}),this.register(function(e){return new KM(e)}),this.register(function(e){return new JM(e)}),this.register(function(e){return new WM(e)}),this.register(function(e){return new ZM(e)}),this.register(function(e){return new $M(e)}),this.register(function(e){return new ty(e)}),this.register(function(e){return new QM(e)}),this.register(function(e){return new GM(e)}),this.register(function(e){return new sy(e)}),this.register(function(e){return new ry(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=co.extractUrlBase(t);o=co.resolveURL(l,this.path)}else o=co.extractUrlBase(t);this.manager.itemStart(t);const a=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new Gd(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Kd){try{o[re.KHR_BINARY_GLTF]=new oy(t)}catch(f){i&&i(f);return}s=JSON.parse(o[re.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new _y(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const f=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(f){case re.KHR_MATERIALS_UNLIT:o[f]=new VM;break;case re.KHR_DRACO_MESH_COMPRESSION:o[f]=new ay(s,this.dracoLoader);break;case re.KHR_TEXTURE_TRANSFORM:o[f]=new cy;break;case re.KHR_MESH_QUANTIZATION:o[f]=new ly;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function HM(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const re={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class GM{constructor(t){this.parser=t,this.name=re.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let l;const h=new At(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],fn);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Wd(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ah(h),l.distance=f;break;case"spot":l=new Vd(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}}class VM{constructor(){this.name=re.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(t,e,n){const i=[];t.color=new At(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],fn),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,se))}return Promise.all(i)}}class WM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class XM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new nt(a,a)}return Promise.all(s)}}class qM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class $M{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class YM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new At(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],fn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,se)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class jM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class KM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new At().setRGB(a[0],a[1],a[2],fn),Promise.all(s)}}class JM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class ZM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new At().setRGB(a[0],a[1],a[2],fn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,se)),Promise.all(s)}}class QM{constructor(t){this.parser=t,this.name=re.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class ty{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class ey{constructor(t){this.parser=t,this.name=re.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class ny{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class iy{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class sy{constructor(t){this.name=re.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,f=i.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,i.mode,i.filter),d})})}else return null}}class ry{constructor(t){this.name=re.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Cn.TRIANGLES&&l.mode!==Cn.TRIANGLE_STRIP&&l.mode!==Cn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{const h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,d=[];for(const m of f){const x=new Ht,g=new P,p=new Tn,_=new P(1,1,1),y=new Ni(m.geometry,m.material,u);for(let v=0;v<u;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,x.compose(g,p,_));for(const v in c)if(v==="_COLOR_0"){const E=c[v];y.instanceColor=new mo(E.array,E.itemSize,E.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);Re.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Kd="glTF",Jr=12,kf={JSON:1313821514,BIN:5130562};class oy{constructor(t){this.name=re.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Jr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Kd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Jr,s=new DataView(t,Jr);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===kf.JSON){const l=new Uint8Array(t,Jr+o,a);this.content=n.decode(l)}else if(c===kf.BIN){const l=Jr+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ay{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=re.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const f=jl[h]||h.toLowerCase();a[f]=o[h]}for(const h in t.attributes){const f=jl[h]||h.toLowerCase();if(o[h]!==void 0){const u=n.accessors[t.attributes[h]],d=ur[u.componentType];l[f]=d.name,c[f]=u.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(f,u){i.decodeDracoFile(h,function(d){for(const m in d.attributes){const x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}f(d)},a,l,fn,u)})})}}class cy{constructor(){this.name=re.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class ly{constructor(){this.name=re.KHR_MESH_QUANTIZATION}}class Jd extends So{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,f=(n-e)/h,u=f*f,d=u*f,m=t*l,x=m-l,g=-2*d+3*u,p=d-u,_=1-g,y=p-u+f;for(let v=0;v!==a;v++){const E=o[x+v+a],T=o[x+v+c]*h,w=o[m+v+a],S=o[m+v]*h;s[v]=_*E+y*T+g*w+p*S}return s}}const hy=new Tn;class uy extends Jd{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return hy.fromArray(s).normalize().toArray(s),s}}const Cn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nf={9728:hn,9729:gn,9984:Jf,9985:ga,9986:to,9987:Qn},Uf={33071:ts,33648:Aa,10497:Di},qc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fy={CUBICSPLINE:void 0,LINEAR:uo,STEP:ho},$c={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dy(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ie({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii})),r.DefaultMaterial}function vs(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Si(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function py(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,h=t.length;l<h;l++){const f=t[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){const f=t[l];if(n){const u=f.POSITION!==void 0?e.getDependency("accessor",f.POSITION):r.attributes.position;o.push(u)}if(i){const u=f.NORMAL!==void 0?e.getDependency("accessor",f.NORMAL):r.attributes.normal;a.push(u)}if(s){const u=f.COLOR_0!==void 0?e.getDependency("accessor",f.COLOR_0):r.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],f=l[1],u=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=f),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function my(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gy(r){let t;const e=r.extensions&&r.extensions[re.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Yc(e.attributes):t=r.indices+":"+Yc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Yc(r.targets[n]);return t}function Yc(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Kl(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xy(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const vy=new Ht;class _y{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new HM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Th(this.options.manager):this.textureLoader=new T1(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return vs(s,a,i),Si(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[re.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(co.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=qc[i.type],a=ur[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new ae(l,o,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=qc[i.type],l=ur[i.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let x,g;if(d&&d!==f){const p=Math.floor(u/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=e.cache.get(_);y||(x=new l(a,p*d,i.count*d/h),y=new Td(x,d/h),e.cache.add(_,y)),g=new po(y,c,u%d/h,m)}else a===null?x=new l(i.count*c):x=new l(a,u,i.count*c),g=new ae(x,c,m);if(i.sparse!==void 0){const p=qc.SCALAR,_=ur[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,E=new _(o[1],y,i.sparse.count*p),T=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new ae(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,S=E.length;w<S;w++){const b=E[w];if(g.setX(b,T[w*c]),c>=2&&g.setY(b,T[w*c+1]),c>=3&&g.setZ(b,T[w*c+2]),c>=4&&g.setW(b,T[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(s.samplers||{})[o.sampler]||{};return h.magFilter=Nf[u.magFilter]||gn,h.minFilter=Nf[u.minFilter]||Qn,h.wrapS=Uf[u.wrapS]||Di,h.wrapT=Uf[u.wrapT]||Di,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==hn&&h.minFilter!==gn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());const o=i.images[t],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const u=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(f){return new Promise(function(u,d){let m=u;e.isImageBitmapLoader===!0&&(m=function(x){const g=new Oe(x);g.needsUpdate=!0,u(g)}),e.load(co.resolveURL(f,s.path),m,void 0,d)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Si(f,o),f.userData.mimeType=o.mimeType||xy(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[re.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[re.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[re.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Pd,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Cd,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return ie}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},c=s.extensions||{},l=[];if(c[re.KHR_MATERIALS_UNLIT]){const f=i[re.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,s,e))}else{const f=s.pbrMetallicRoughness||{};if(a.color=new At(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],fn),a.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",f.baseColorTexture,se)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Ye);const h=s.alphaMode||$c.OPAQUE;if(h===$c.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===$c.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==nn&&(l.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new nt(1,1),s.normalTexture.scale!==void 0)){const f=s.normalTexture.scale;a.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&o!==nn&&(l.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==nn){const f=s.emissiveFactor;a.emissive=new At().setRGB(f[0],f[1],f[2],fn)}return s.emissiveTexture!==void 0&&o!==nn&&l.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,se)),Promise.all(l).then(function(){const f=new o(a);return s.name&&(f.name=s.name),Si(f,s),e.associations.set(f,{materials:t}),s.extensions&&vs(i,f,s),f})}createUniqueName(t){const e=ge.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[re.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Ff(c,a,e)})}const o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a],h=gy(l),f=i[h];if(f)o.push(f.promise);else{let u;l.extensions&&l.extensions[re.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=Ff(new xe,l,e),i[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?dy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let d=0,m=h.length;d<m;d++){const x=h[d],g=o[d];let p;const _=l[d];if(g.mode===Cn.TRIANGLES||g.mode===Cn.TRIANGLE_STRIP||g.mode===Cn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new E_(x,_):new Dt(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Cn.TRIANGLE_STRIP?p.geometry=xf(p.geometry,ad):g.mode===Cn.TRIANGLE_FAN&&(p.geometry=xf(p.geometry,Bl));else if(g.mode===Cn.LINES)p=new C_(x,_);else if(g.mode===Cn.LINE_STRIP)p=new xh(x,_);else if(g.mode===Cn.LINE_LOOP)p=new P_(x,_);else if(g.mode===Cn.POINTS)p=new Ld(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&my(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Si(p,s),g.extensions&&vs(i,p,g),e.assignFinalMaterial(p),f.push(p)}for(let d=0,m=f.length;d<m;d++)e.associations.set(f[d],{meshes:t,primitives:d});if(f.length===1)return s.extensions&&vs(i,f[0],s),f[0];const u=new te;s.extensions&&vs(i,u,s),e.associations.set(u,{meshes:t});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);return u})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new an(yr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new bo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Si(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const f=o[l];if(f){a.push(f);const u=new Ht;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new gh(a,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let f=0,u=i.channels.length;f<u;f++){const d=i.channels[f],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,_=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){const u=f[0],d=f[1],m=f[2],x=f[3],g=f[4],p=[];for(let _=0,y=u.length;_<y;_++){const v=u[_],E=d[_],T=m[_],w=x[_],S=g[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const b=n._createAnimationTracks(v,E,T,w,S);if(b)for(let M=0;M<b.length;M++)p.push(b[M])}return new p1(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,vy)});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new Rd:l.length>1?h=new te:l.length===1?h=l[0]:h=new Re,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(s.name&&(h.userData.name=s.name,h.name=o),Si(h,s),s.extensions&&vs(n,h,s),s.matrix!==void 0){const f=new Ht;f.fromArray(s.matrix),h.applyMatrix4(f)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new te;n.name&&(s.name=i.createUniqueName(n.name)),Si(s,n),n.extensions&&vs(e,s,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,f=c.length;h<f;h++)s.add(c[h]);const l=h=>{const f=new Map;for(const[u,d]of i.associations)(u instanceof Xn||u instanceof Oe)&&f.set(u,d);return h.traverse(u=>{const d=i.associations.get(u);d!=null&&f.set(u,d)}),f};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,c=[];Ki[s.path]===Ki.weights?t.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(a);let l;switch(Ki[s.path]){case Ki.weights:l=Sr;break;case Ki.rotation:l=wr;break;case Ki.position:case Ki.scale:l=Tr;break;default:switch(n.itemSize){case 1:l=Sr;break;case 2:case 3:default:l=Tr;break}break}const h=i.interpolation!==void 0?fy[i.interpolation]:uo,f=this._getArrayFromAccessor(n);for(let u=0,d=c.length;u<d;u++){const m=new l(c[u]+"."+Ki[s.path],e.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Kl(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof wr?uy:Jd;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function My(r,t,e){const n=t.attributes,i=new ri;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){const h=Kl(ur[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new P,c=new P;for(let l=0,h=s.length;l<h;l++){const f=s[l];if(f.POSITION!==void 0){const u=e.json.accessors[f.POSITION],d=u.min,m=u.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),u.normalized){const x=Kl(ur[u.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new kn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Ff(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(const o in n){const a=jl[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return ce.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ce.workingColorSpace}" not supported.`),Si(r,t),My(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?py(r,t.targets,e):r})}async function yy(r="./assets/forest_kit.glb"){const t=new Map;try{const e=await fetch(r,{method:"HEAD"});if(!e.ok||/text\/html/.test(e.headers.get("content-type")||""))return t;(await new BM().loadAsync(r)).scene.traverse(i=>{if(!i.isMesh)return;const s=i.geometry.clone();if(i.updateWorldMatrix(!0,!1),s.applyMatrix4(i.matrixWorld),s.attributes.color){if(s.attributes.color.itemSize===4){const o=s.attributes.color,a=new Float32Array(o.count*3);for(let c=0;c<o.count;c++)a[c*3]=o.getX(c),a[c*3+1]=o.getY(c),a[c*3+2]=o.getZ(c);s.setAttribute("color",new ae(a,3))}}else{const o=s.attributes.position.count;s.setAttribute("color",new ae(new Float32Array(o*3).fill(1),3))}s.computeBoundingSphere(),s.computeBoundingBox(),t.set(i.name,s)}),console.info(`[AssetKit] loaded ${t.size} meshes from ${r}`)}catch{console.info("[AssetKit] no Blender kit found - using procedural assets")}return t}const Zd="./assets/scan/",zf={forest:{floor:["dry_decay_leaves",2.1],trail:["rocky_trail_02",.95],plants:1,mud:1},redwood:{floor:["forest_leaves_04",.8],trail:["rocky_trail_02",.8],plants:1,mud:1},canyon:{floor:["cracked_red_ground",2.3],trail:["asphalt_02",1],crags:1},coast:{floor:["forrest_ground_01",.7],trail:["asphalt_02",1],crags:1,sand:1},barrington:{floor:["forrest_ground_01",.75],trail:["asphalt_02",1],plants:1,sand:1,built:1}},jc=new Map;function wi(r,t=!0){return jc.has(r)||jc.set(r,new Promise(e=>{const n=setTimeout(()=>e(null),12e3);new Th().load(`${Zd}${r}.jpg`,i=>{clearTimeout(n),i.wrapS=i.wrapT=Di,i.anisotropy=8,i.colorSpace=t?se:Zn,e(i)},void 0,()=>{clearTimeout(n),e(null)})})),jc.get(r)}const jn=async r=>{const[t,e]=await Promise.all([wi(`${r}_d`),wi(`${r}_n`,!1)]);return t&&e?{d:t,n:e}:null},Kc=new Map;function Jc(r){return Kc.has(r)||Kc.set(r,fetch(`${Zd}${r}.json`).then(t=>t.json()).then(t=>{const e=new Map;for(const[n,i]of Object.entries(t)){const s=new xe;s.setAttribute("position",new Xt(i.p,3)),s.setAttribute("normal",new Xt(i.n,3)),s.setAttribute("uv",new Xt(i.uv,2)),s.setAttribute("color",new ae(new Float32Array(i.p.length).fill(1),3)),s.setIndex(i.i),s.computeBoundingSphere(),s.computeBoundingBox(),e.set(n,s)}return e}).catch(()=>new Map)),Kc.get(r)}const Kn=Promise.resolve(null),Of=Promise.resolve(new Map);async function by(r){const t=zf[r]||zf.forest,[e,n,i,s,o,a,c,l,h,f,u,d,m,x,g,p,_,y,v,E]=await Promise.all([jn(t.floor[0]),jn(t.trail[0]),wi("rock_face_03_d"),jn("bark_brown_02"),jn("pine_bark"),jn("rock_0"),jn("rock_1"),Jc("rocks"),t.plants?Jc("plants"):Of,t.plants?wi("fern_d"):Kn,t.plants?jn("stump"):Kn,t.plants?jn("log"):Kn,t.crags?Jc("crags"):Of,t.crags?jn("crag_0"):Kn,t.crags?jn("crag_1"):Kn,t.mud?wi("mud_d"):Kn,t.sand?wi("sand_d"):Kn,t.built?wi("siding_d"):Kn,t.built?wi("roof_d"):Kn,t.built?wi("concrete_d"):Kn]),T=new Map;if(a&&c)for(const[w,S]of l)T.set(w,S);if(f&&h.has("fern_s")&&T.set("fern_s",h.get("fern_s")),u&&h.has("stump_0")&&T.set("stump_0",h.get("stump_0")),d&&h.has("log_0")&&T.set("log_0",h.get("log_0")),x&&g)for(const[w,S]of m)T.set(w,S);return{floor:e,trail:n,rock:i,floorGain:t.floor[1],trailGain:t.trail[1],mud:p,sand:_,bark:s&&o?{broad:s,conifer:o}:null,rocks:a&&c?[a,c]:null,fern:f,stump:u,log:d,crags:x&&g?[x,g]:null,built:y&&v&&E?{siding:y,roof:v,concrete:E}:null,kit:T}}const un=new URLSearchParams(location.search),qt=r=>document.getElementById(r),Qd=un.has("debug");window.__paused=un.has("paused");const Dh=W1(),fr={...Xd[Dh]};let cn=parseInt(un.get("seed")??"",10);Number.isFinite(cn)||(cn=1+Math.floor(Math.random()*99999));const Ai=new V1(qt("view"),fr),{scene:ii,camera:Ue,renderer:Li}=Ai,$e=new bM(qt("view")),ei=new OM,ht=new PM(Ue,$e,ei),cs=new SM,t0=new EM(ii,ei),_o=new Ka(ii),Fi=new zM(r=>si(r)),en=new FM(ii,2800);Fi.fx=(r,t)=>{r==="coin"?en.emit(t.x,t.y,t.z,14,{spread:2.6,up:1.5,col:[3.2,2.3,.6],colJ:.2,size:.05,life:.5,g:2,drag:3,glow:1}):r==="battery"?en.emit(t.x,t.y,t.z,30,{spread:3.5,up:2.5,col:[.6,3,.9],size:.07,life:.7,g:1,drag:2.5,glow:1}):r==="splash"&&en.emit(t.x,t.y,t.z,70,{spread:4.5,up:5.5,col:[.75,.85,.95],colJ:.15,size:.07,life:.9,g:9.8,drag:1.2,pos:1.2})};ht.onBump=()=>Fi.breakCombo();const Sy=[{color:14169387,off:1,amp:11,w:.13,ph:.5,rel:-7},{color:15250720,off:-1,amp:13,w:.1,ph:2.4,rel:5,helmet:2763309},{color:6962101,off:.2,amp:9,w:.17,ph:4.4,rel:-13,helmet:13647920}],Mo=Sy.map(r=>new Ka(ii,{...r,mode:"friend"}));let e0=2,Ie=un.get("mode")==="roam"?"roam":"track",De=null;const za=[2781147,14869218,3971660].map((r,t)=>Object.assign(new Ka(ii,{color:r,helmet:t===1?2236962:15790318,mode:"oncoming"}),{base:6+t*1.2})),wy=()=>le&&le.biome.rail?za.filter(r=>r.alive):[],kh=()=>(Ie==="track"?De.racers.filter(r=>r.alive):[_o,...Mo.slice(0,e0)]).concat(wy());let Ta=-1;const Bf={};function n0(r){if(!le.biome.rail){for(const s of za)s.alive=!1,s.g.visible=!1;return}const t=ht.pos,e=le.corridorAt(0,t.z,Bf),n=(t.x-e.x)*-e.tz+(t.z-e.z)*e.tx;za.forEach((s,o)=>{(!s.alive||s.u<t.z-40||s.u>t.z+320)&&(s.off=-.5,s.placeAt(le,0,t.z+160+o*70+Math.random()*60,-1),s.go=!0,s.hitT=-9);const a=le.corridorAt(0,s.u,Bf).half,c=a*.85,l=s.u-t.z;let h=-a*.5;l>0&&l<28&&Math.abs(n-(s.latS||0))<1.4&&(h=n>(s.latS||0)?-c:Math.min(c,n+1.5)),s.latT=Math.max(-c,Math.min(c,h)),Math.abs(l)<1&&Math.abs(n-(s.latS||0))<.75&&ht.grounded&&Ri-s.hitT>2&&(s.hitT=Ri,ht.bump(.5),Fi.breakCombo("Watch the oncoming riders!"))});const i=Ph(Math.max(0,t.z));i!==Ta&&((Ta>=0||Ie!=="track")&&si(Dn[i].name),Ta=i)}Ue.add(cs.group);ii.add(Ue);ht.onHit=r=>{const t=qt("wince");t.style.transition="opacity .06s",t.classList.add("on"),t.style.filter=`opacity(${.55+.45*r})`,clearTimeout(ht._wt),ht._wt=setTimeout(()=>{t.style.transition="opacity .5s",t.classList.remove("on")},160+220*r);try{navigator.vibrate?.(r>.6?[70,35,110]:[55])}catch{}};const Hf=new eM(Li,fr),je=new yM(ii,Li,Ue,fr);let er=new Map,le,Fe,rr,Vn=as[un.get("world")]?un.get("world"):Ie==="track"?Sn[Math.floor(Math.random()*Sn.length)]:"forest";const Ti=()=>as[Vn];let yo=!1,Ri=0;const Ty=un.has("seed");let ni=!1;const dr=()=>{const r=new Date;return{key:`${r.getFullYear()}-${r.getMonth()+1}-${r.getDate()}`,n:r.getFullYear()*1e4+(r.getMonth()+1)*100+r.getDate()}},Ey=r=>4100+Sn.indexOf(r)*10+Math.floor(Math.random()*3),Gf=["day","sunset","rain","dawn","night"],Ay=()=>{const r=qe[un.get("look")]?un.get("look"):Gf[(ni?dr().n:De.seg)%Gf.length];return r==="day"?Ti().presets[0]:r},Ry=r=>`${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,"0")}.${Math.floor(r*10%10)}`;async function ls(r,t=!1,e=Vn){yo=!1,Ie==="track"&&ni?(r=dr().n,e=Sn[dr().n%Sn.length]):Ie==="track"&&!Ty&&(r=Ey(e)),De.daily=Ie==="track"&&ni?dr().key:null,cn=r,Vn=e,document.querySelectorAll("#worlds button").forEach(s=>s.classList.toggle("on",s.dataset.id===Vn)),qt("loading").classList.remove("hidden"),qt("go").style.display="none",qt("keys").style.display="none",qt("load-bar").style.width="0%",qt("load-msg").textContent=`Growing ${Ti().label.toLowerCase()} #${cn}…`,await new Promise(s=>setTimeout(s,30)),Fe&&Fe.dispose(),rr&&rr.dispose(),t0.clear(),_o.clear(),Mo.forEach(s=>s.clear()),e0=1+Math.floor(Math.random()*3),le=new Y1(cn,Vn),le.race=Ie==="track",le.raceLen=ws*1609.34;const n=un.get("scan")==="0"?null:await by(e);if(n){Hf.applyScan(n),er=new Map([...er].filter(([s])=>!/^(fern_s|stump_0|log_0|crag_\d)$/.test(s)));for(const[s,o]of n.kit)er.has(s)||er.set(s,o)}Fe=new xM({scene:ii,renderer:Li,field:le,materials:Hf,kit:er,quality:fr,scan:n});for(const s of[_o,...Mo,...De.racers])s.world=Fe;De.world=Fe,Ta=-1;for(const s of za)s.alive=!1,s.g.visible=!1,s.world=Fe;ht.spawn(le),Ie==="track"?De.setup(le):De.clear(),Zl=0,Ea=null,Fi.drain=Ie==="track"?0:1,Fi.reset(),ht.cap=1,je.setPreset(Ie==="track"?Ay():Ti().presets[0],!0),je.leaves.setCount(Math.round(fr.leaves*Ti().leaves));const i=document.querySelector(".btn-night");if(i&&(i.classList.remove("on"),i.textContent="NIGHT"),await Fe.prime(ht.pos.x,ht.pos.z,s=>{qt("load-bar").style.width=`${Math.round(s*100)}%`}),rr=new IM(ii,le,fr),rr.update(ht.pos.x,ht.pos.z,999),Ie!=="track")try{history.replaceState(null,"",`?${new URLSearchParams({...Object.fromEntries(un),seed:cn,mode:Ie}).toString()}`)}catch{}if(yo=!0,Qd){qt("loading").classList.add("hidden");return}qt("load-msg").textContent=Ie==="track"?`${ni?"Daily course":`Leg ${De.seg%bi+1}/${bi}`} · ${Ti().label} · ${qe[je.name].label}`:`${Ti().label} #${cn} · ${Dh} quality`,r0(),qt("go").style.display="",qt("keys").style.display="",$e.touch&&(qt("keys").style.display="none")}function si(r){const t=qt("toast");t.textContent=r,t.style.opacity=1,clearTimeout(si._t),si._t=setTimeout(()=>t.style.opacity=0,1800)}function Za(){Ie==="track"&&De.countdown(),ei.start(),$e.touch&&si("Drag anywhere: up faster · down slower · sideways steers · flick up to jump"),$e.requestLock()}qt("go").addEventListener("click",Za);qt("view").addEventListener("click",()=>{yo&&!$e.locked&&Za()});$e.onLockChange=r=>{$e.enabled=r,r?qt("loading").classList.add("hidden"):Qd||(qt("loading").classList.remove("hidden"),qt("go").textContent="Resume",qt("go").style.display="",qt("keys").style.display=$e.touch?"none":"",qt("load-msg").textContent="Paused")};const Cy=()=>{const r=je.name==="night"?Ti().presets[0]:"night";je.setPreset(r),si(qe[r].label),document.querySelector(".btn-night")?.classList.toggle("on",r==="night"),document.querySelector(".btn-night")&&(document.querySelector(".btn-night").textContent=r==="night"?"DAY":"NIGHT")};$e.onNight=Cy;const i0=r=>{!as[r]||r===Vn||(document.exitPointerLock?.(),ls(cn,!1,r))};$e.onWorld=()=>Ie==="roam"&&i0(Sn[(Sn.indexOf(Vn)+1)%Sn.length]);De=new UM({scene:ii,Rider:Ka,player:ht,input:$e,audio:ei,toast:si,run:Fi,fx:en,onDone:()=>{document.exitPointerLock?.()}});const s0={roam:"Explore freely - you choose the world",track:`A tour of five ${ws} mile legs against 7 riders - the game picks the worlds and the weather`};let Qi=0;try{Qi=+localStorage.getItem("paint")||0}catch{}const Py=r=>{if(!(ti[r][1]>Ja())){Qi=r,cs.setPaint(ti[r][2],ti[r][3]);try{localStorage.setItem("paint",r)}catch{}r0()}};function r0(){const r=Ja(),t=qt("paints");if(!t)return;t.innerHTML=`<span>Paint · ${r} pts</span>`+ti.map((n,i)=>`<button data-i="${i}" class="${i===Qi?"on":""} ${n[1]>r?"lock":""}" style="--c:#${n[2].toString(16).padStart(6,"0")}">${n[1]>r?n[1]:n[0]}</button>`).join(""),t.querySelectorAll("button").forEach(n=>n.addEventListener("click",()=>Py(+n.dataset.i))),qt("daily").classList.toggle("on",ni),qt("daily").style.display=Ie==="track"?"":"none";let e=0;try{e=+JSON.parse(localStorage.getItem(`daily:${dr().key}:${De.tier??1}`)||"0")}catch{}Ie==="track"&&(qt("modes-note").textContent=ni?`Today's course: ${as[Sn[dr().n%Sn.length]].label}${e?` · your best ${Ry(e)}`:" · no time set yet"}`:s0.track)}ti[Qi]&&ti[Qi][1]<=Ja()?cs.setPaint(ti[Qi][2],ti[Qi][3]):Qi=0;qt("daily").addEventListener("click",()=>{ni=!ni,De.restartCourse(),ls(cn)});let Zi=[];const Ly=()=>{Zi.length||(Zi=Sn.slice().sort(()=>Math.random()-.5),Zi[0]===Vn&&Zi.push(Zi.shift()));const r=Zi.findIndex(t=>t!==Vn);return Zi.splice(r<0?0:r,1)[0]},Qa=(r,t=!0)=>{r==="track"&&Ie!=="track"&&De.restartCourse(),Ie=r,qt("diff").style.display=r==="track"?"":"none",qt("worlds").style.display=r==="track"?"none":"";{const e=document.querySelector(".btn-world");e&&(e.style.display=r==="track"?"none":"")}r==="track"&&(Zi=Sn.filter(e=>e!==Vn).sort(()=>Math.random()-.5)),document.querySelectorAll("#modes button").forEach(e=>e.classList.toggle("on",e.dataset.m===r)),qt("modes-note").textContent=s0[r];for(const e of[_o,...Mo])e.clear();t&&le&&ls(cn)};document.querySelectorAll("#modes button").forEach(r=>r.addEventListener("click",()=>{ni=!1,Qa(r.dataset.m)}));{let r=1;try{r=+localStorage.getItem("diff")||1}catch{}const t=e=>{De.diff!==e&&De.restartCourse(),De.setDifficulty(e),document.querySelectorAll("#diff button").forEach(n=>n.classList.toggle("on",+n.dataset.d===e));try{localStorage.setItem("diff",e)}catch{}};document.querySelectorAll("#diff button").forEach(e=>e.addEventListener("click",()=>t(+e.dataset.d))),t(r)}Qa(Ie,!1);qt("cont").addEventListener("click",()=>{qt("results").style.display="none",ni=!1,De.nextSegment(De.won),ls(cn,!1,Ly()).then(()=>Za())});qt("again").addEventListener("click",()=>{qt("results").style.display="none",De.restartCourse(),ls(cn).then(()=>Za())});qt("toroam").addEventListener("click",()=>{qt("results").style.display="none",Qa("roam")});for(const r of Sn){const t=document.createElement("button");t.dataset.id=r,t.textContent=as[r].label,t.addEventListener("click",()=>i0(r)),qt("worlds").appendChild(t)}let Jl=!1;$e.onGear=r=>si(r===0?"Standing (0x) - look around":`Speed ${r}x`);$e.onKey=r=>{if(r.code==="Digit1"||r.code==="Digit2"||r.code==="Digit3"||r.code==="Digit4"){const t=Ti().presets[+r.code.slice(-1)-1];if(!t)return;je.setPreset(t),si(qe[t].label)}else r.code==="KeyM"?si(ei.toggleMute()?"Sound off":"Sound on"):r.code==="KeyB"?$e.onWorld():r.code==="KeyR"?(document.exitPointerLock?.(),ls(1+Math.floor(Math.random()*99999))):r.code==="KeyE"?$e.cycleGear():r.code==="F3"&&(r.preventDefault(),Jl=!Jl)};je.setPreset(un.get("preset")&&qe[un.get("preset")]?un.get("preset"):Ti().presets[0],!0);const Vf=new E1;let Zc=0,pa=0,Wf=0;const Oa=new P,o0=(r,t)=>le.height(r,t);let Zl=0,Ea=null,Xf=null,Qc=0,tl=0;const Iy={};function Dy(r){if(!ht.pos||!le)return;if(Ea!==null){const a=Math.hypot(ht.pos.x-Ea,ht.pos.z-Xf);a<4&&(Zl+=a)}if(Ea=ht.pos.x,Xf=ht.pos.z,tl+=(ht.speed-tl)*Math.min(1,r*6),Qc-=r,Qc>0)return;Qc=.12,qt("spd").textContent=Math.round(tl*2.23694),qt("dst").textContent=`${(Zl/1609.34).toFixed(2)} MI`;const t=le.nearestCorridor(ht.pos.x,ht.pos.z),e=le.corridorAt(t.which,t.u,Iy),n=Ie!=="track"&&t.dist>e.half*1.15+.7&&!ht.climbing;let i=!1,s=!1,o="";if(n){const a=e.x-ht.pos.x,c=e.z-ht.pos.z,l=-Math.sin(ht.yaw),h=-Math.cos(ht.yaw),f=Math.cos(ht.yaw),u=-Math.sin(ht.yaw),d=a*l+c*h,m=a*f+c*u;d<-Math.abs(m)*1.4?i=s=!0:m<0?i=!0:s=!0,o=`${Math.round(Math.hypot(a,c))} m`}qt("off-l").classList.toggle("on",i),qt("off-r").classList.toggle("on",s),qt("off-lt").textContent=i?o:"",qt("off-rt").textContent=s?o:""}const ma=1/120;let Zr=0;const el=new P,Qr=new P;function a0(r){Ri+=r,ht.update(r,le,Fe),Ie==="track"&&(De.constrain(),De.update(r));for(const t of kh())t.update(r,ht,le,ei,je.night);Fe.obstacles.update(r,ht,ei),Fi.update(r,ht,Fe,ei,$e.enabled),ht.cap=Fi.cap}let nl=0;function c0(r){const t=le.biome,e=Df[t.id]||Df.forest,n=ht.pos,i=-Math.sin(ht.yaw),s=-Math.cos(ht.yaw),o=Math.cos(ht.yaw),a=-Math.sin(ht.yaw),c=le.nearestCorridor(n.x,n.z),l=!!t.roadHalf&&c.dist<t.roadHalf,h=n.x+i*1,f=n.z+s*1,u=le.height(h,f);if(nl+=r,ht.grounded&&ht.speed>3&&nl>.03){nl=0;const d=ht.drift||0,m=le.mudAt(n.x,n.z),x=ht.speed;if(m>.35)en.emit(h,u+.1,f,4,{vx:i*x*.3,vz:s*x*.3,spread:2.2,up:3.5,col:[.12,.08,.05],size:.06,life:.7,g:9.8,drag:1});else if(d>.2&&x>4){const g=-(ht.yawRate||0)>0?1:-1,p=n.x-i*.8,_=n.z-s*.8,y=le.height(p,_)+.06,v=e.bits[Math.random()*e.bits.length|0],E=l?[.55,.52,.48]:e.dust;en.emit(p,y,_,Math.round(3+7*d),{vx:o*g*(3+6*d)-i*2,vz:a*g*(3+6*d)-s*2,spread:1.1,up:2+2.2*d,col:Math.random()<.45?E:v,size:.07+.05*d,life:.85,g:7,drag:1.7});const T=n.x-o*g*.5+i*.1,w=n.z-a*g*.5+s*.1;en.emit(T,le.height(T,w)+.12,w,Math.round(2+3*d),{vx:-o*g*1.2-i*1.5,vz:-a*g*1.2-s*1.5,spread:.7,up:1.4,col:E,size:.1,life:.7,g:2.5,drag:2.2})}else if(!l){const g=Math.min(4,Math.round(x/7+d*4)),p=-(ht.yawRate||0)>0?1:-1,_=d*5*p,y=e.bits[Math.random()*e.bits.length|0];en.emit(h,u+.05,f,g,{vx:i*x*.25+o*_,vz:s*x*.25+a*_,spread:1.4+d*2,up:1.6+d*2,col:Math.random()<.5?e.dust:y,size:.05+.04*d,life:.6,g:6,drag:2.2})}}if(ht.landImpulse){const d=ht.landImpulse;ht.landImpulse=0,cs.land(d),d>3&&en.emit(h,u+.05,f,Math.min(40,Math.round(d*5)),{spread:3+d*.3,up:1.2,col:l?[.3,.3,.3]:e.dust,size:.08,life:.9,g:2,drag:2.5,pos:.8})}ht.bumpFx&&(cs.land(5+5*ht.bumpFx),ht.bumpFx=0);for(const d of kh()){if(!d.alive||d.air||d.speed<6||!d.g.visible||Math.random()>r*22)continue;const m=d.x-Math.sin(d.heading)*.7,x=d.z-Math.cos(d.heading)*.7;t.roadHalf&&le.nearestCorridor(m,x).dist<t.roadHalf||(en.emit(m,le.height(m,x)+.08,x,2,{vx:-Math.sin(d.heading)*1.5,vz:-Math.cos(d.heading)*1.5,spread:1.2,up:1.2,col:e.dust,size:.12,life:1.1,g:.6,drag:2.2}),t.leaves>.5&&d.speed>10&&Math.random()<.5&&en.emit(m,le.height(m,x)+.15,x,2,{vx:Math.sin(d.heading)*2,vz:Math.cos(d.heading)*2,spread:3.2,up:2.6,col:e.bits[Math.random()*e.bits.length|0],size:.085,life:1.5,g:2.2,drag:1.4}))}qe[je.name].rain&&en.emit(n.x+i*11,Ue.position.y+2.5,n.z+s*11,Math.min(40,Math.round(r*1100)),{vx:2.2-i*ht.speed*.2,vy:-17,vz:1-s*ht.speed*.2,spread:1,col:[.8,.86,.95],colJ:.05,size:.55,sizeJ:.4,life:.5,g:0,drag:0,glow:2,pos:26}),(ht.surge||0)>.15&&en.emit(n.x+i*15,Ue.position.y-.2,n.z+s*15,3,{vx:-i*26,vz:-s*26,spread:.6,col:[2.4,2.6,3.2],colJ:.05,size:.035,life:.32,g:0,drag:0,glow:1,pos:9}),en.setViewport(Li.getDrawingBufferSize(new nt).y,Ue.fov),en.update(r)}function Ql(){if(window.__paused){Vf.getDelta(),requestAnimationFrame(Ql);return}const r=Math.min(.05,Vf.getDelta());if(Ri+=r,yo){(ht.hitStop||0)>0?ht.hitStop-=r:Zr+=r;let t=0;for(Qr.lengthSq()||(Qr.copy(Ue.position),el.copy(Ue.position));Zr>=ma&&t<8;)el.copy(Qr),a0(ma),Qr.copy(Ue.position),Zr-=ma,t++;t===8&&(Zr=0),Ue.position.lerpVectors(el,Qr,Zr/ma),Fe.update(ht.pos.x,ht.pos.z,5),rr.update(ht.pos.x,ht.pos.z,2),c0(r),n0(),Pt.uMistY.value+=(le.height(ht.pos.x,ht.pos.z)-5-Pt.uMistY.value)*Math.min(1,r*.5),Ue.updateMatrixWorld(),Ue.matrixWorldInverse.copy(Ue.matrixWorld).invert(),Ue.getWorldDirection(Oa);const e=Ue.position.y-le.height(ht.pos.x,ht.pos.z),n=yr.clamp((e-8)/14,0,1);je.fogScale+=(je.fogBase*yr.lerp(1,.45,n)-je.fogScale)*Math.min(1,r*2),Fe.extraView=n>.3?1:0;const i=qt("prompt"),s=document.querySelector(".btn-climb"),o="";if(i.textContent!==o&&(i.textContent=o,i.style.opacity=0),s){const a=!!ht.climbing;s.classList.contains("on")!==a&&(s.classList.toggle("on",a),s.textContent=a?"LET GO":"CLIMB")}cs.update(r,ht.bike&&!ht.climbing,ht.speed,ht.barS,ht.air,ht.vy,ht.rough),je.update(r,Ri,ht.pos,Oa,o0),ei.update(r,Ri),qt("stam").firstChild.style.width=`${Math.round(ht.stamina*100)}%`,qt("stam").classList.toggle("low",ht.exhausted)}Ai.final&&(Ai.final.uniforms.uSpeed.value+=(Math.max(0,Math.min(1,(ht.speed-13)/12))-Ai.final.uniforms.uSpeed.value)*.08),Ai.render(Ri),Zc++,pa+=r,pa>.5&&(Wf=Zc/pa,Zc=0,pa=0),qt("hud-text").textContent=Jl?`${Wf.toFixed(0)} fps · ${Li.info.render.calls} draws · ${(Li.info.render.triangles/1e3).toFixed(0)}k tris · chunks ${Fe?.chunks.size??0} · seed ${cn} · ${Dh}`:`seed ${cn} · ${qe[je.name].label} · ${ht.climbing?`climbing ${Math.round(ht.climbing.h)} m`:ht.bike?"e-bike":`speed ${ht.gear}x`}`,Dy(r),Li.info.reset(),requestAnimationFrame(Ql)}window.__forest={get ready(){return yo},teleport(r,t,e=0,n=0){ht.pos.set(r,le.height(r,t),t),ht.yaw=yr.degToRad(e),ht.pitch=yr.degToRad(n),ht.update(.016,le,Fe);for(let i=0;i<80&&!(!Fe.update(r,t,1e6)&&!(Fe.jobs&&Fe.jobs.size));i++);rr?.update(r,t,999)},setPreset(r){je.setPreset(r,!0)},step(r=.016,t=1){for(let e=0;e<t;e++)$e.enabled,a0(r),cs.update(r,ht.bike&&!ht.climbing,ht.speed,ht.barS,ht.air,ht.vy,ht.rough),c0(r),n0()},get race(){return De},fx:en,bikeRig:cs,setMode:Qa,run:Fi,wildlife:t0,audio:ei,rider:_o,friends:Mo,allRiders:kh,info:()=>({draws:Li.info.render.calls,tris:Li.info.render.triangles,chunks:Fe.chunks.size,pos:ht.pos.toArray()}),newSeed:(r,t)=>ls(r,!1,t||Vn),get field(){return le},get atmo(){return je},get engine(){return Ai},get input(){return $e},get player(){return ht},get world(){return Fe},pause:()=>{window.__paused=!0},renderOnce:()=>{Pt.uMistY.value=le.height(ht.pos.x,ht.pos.z)-5,Ue.updateMatrixWorld(),Ue.matrixWorldInverse.copy(Ue.matrixWorld).invert(),Ue.getWorldDirection(Oa),je.update(.016,Ri,ht.pos,Oa,o0),Ai.final&&(Ai.final.uniforms.uSpeed.value=Math.max(0,Math.min(1,(ht.speed-13)/12))),Ai.render(Ri)}};(async()=>(un.get("kit")==="1"&&(er=await yy()),await ls(cn,!0),Ql()))();
