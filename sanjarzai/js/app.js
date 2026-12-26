(()=>{var Zl=Object.defineProperty;var Jl=(i,t,e)=>t in i?Zl(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var bt=(i,t,e)=>Jl(i,typeof t!="symbol"?t+"":t,e);var Kl="1.1.18";function e0(i,t,e){return Math.max(i,Math.min(t,e))}function Ql(i,t,e){return(1-e)*i+e*t}function jl(i,t,e,n){return Ql(i,t,1-Math.exp(-e*n))}function tc(i,t){return(i%t+t)%t}var ec=class{constructor(){bt(this,"isRunning",!1);bt(this,"value",0);bt(this,"from",0);bt(this,"to",0);bt(this,"currentTime",0);bt(this,"lerp");bt(this,"duration");bt(this,"easing");bt(this,"onUpdate")}advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=e0(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=jl(this.value,this.to,this.lerp*60,i),Math.round(this.value)===this.to&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function nc(i,t){let e;return function(...n){let s=this;clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(s,n)},t)}}var ic=class{constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){bt(this,"width",0);bt(this,"height",0);bt(this,"scrollHeight",0);bt(this,"scrollWidth",0);bt(this,"debouncedResize");bt(this,"wrapperResizeObserver");bt(this,"contentResizeObserver");bt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});bt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});bt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=i,this.content=t,e&&(this.debouncedResize=nc(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},n0=class{constructor(){bt(this,"events",{})}emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?.push(t)||(this.events[i]=[t]),()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},t0=100/6,xn={passive:!1},sc=class{constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){bt(this,"touchStart",{x:0,y:0});bt(this,"lastDelta",{x:0,y:0});bt(this,"window",{width:0,height:0});bt(this,"emitter",new n0);bt(this,"onTouchStart",i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})});bt(this,"onTouchMove",i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})});bt(this,"onTouchEnd",i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})});bt(this,"onWheel",i=>{let{deltaX:t,deltaY:e,deltaMode:n}=i,s=n===1?t0:n===2?this.window.width:1,r=n===1?t0:n===2?this.window.height:1;t*=s,e*=r,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:i})});bt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,xn),this.element.addEventListener("touchstart",this.onTouchStart,xn),this.element.addEventListener("touchmove",this.onTouchMove,xn),this.element.addEventListener("touchend",this.onTouchEnd,xn)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,xn),this.element.removeEventListener("touchstart",this.onTouchStart,xn),this.element.removeEventListener("touchmove",this.onTouchMove,xn),this.element.removeEventListener("touchend",this.onTouchEnd,xn)}},i0=class{constructor({wrapper:i=window,content:t=document.documentElement,eventsTarget:e=i,smoothWheel:n=!0,syncTouch:s=!1,syncTouchLerp:r=.075,touchInertiaMultiplier:o=35,duration:a,easing:l=A=>Math.min(1,1.001-Math.pow(2,-10*A)),lerp:c=.1,infinite:h=!1,orientation:f="vertical",gestureOrientation:d="vertical",touchMultiplier:p=1,wheelMultiplier:g=1,autoResize:y=!0,prevent:m,virtualScroll:u,overscroll:T=!0,autoRaf:S=!1,__experimental__naiveDimensions:x=!1}={}){bt(this,"_isScrolling",!1);bt(this,"_isStopped",!1);bt(this,"_isLocked",!1);bt(this,"_preventNextNativeScrollEvent",!1);bt(this,"_resetVelocityTimeout",null);bt(this,"__rafID",null);bt(this,"isTouching");bt(this,"time",0);bt(this,"userData",{});bt(this,"lastVelocity",0);bt(this,"velocity",0);bt(this,"direction",0);bt(this,"options");bt(this,"targetScroll");bt(this,"animatedScroll");bt(this,"animate",new ec);bt(this,"emitter",new n0);bt(this,"dimensions");bt(this,"virtualScroll");bt(this,"onPointerDown",i=>{i.button===1&&this.reset()});bt(this,"onVirtualScroll",i=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(i)===!1)return;let{deltaX:t,deltaY:e,event:n}=i;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:e,event:n}),n.ctrlKey||n.lenisStopPropagation)return;let s=n.type.includes("touch"),r=n.type.includes("wheel");this.isTouching=n.type==="touchstart"||n.type==="touchmove";let o=t===0&&e===0;if(this.options.syncTouch&&s&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let l=this.options.gestureOrientation==="vertical"&&e===0||this.options.gestureOrientation==="horizontal"&&t===0;if(o||l)return;let c=n.composedPath();c=c.slice(0,c.indexOf(this.rootElement));let h=this.options.prevent;if(c.find(m=>m instanceof HTMLElement&&(typeof h=="function"&&h?.(m)||m.hasAttribute?.("data-lenis-prevent")||s&&m.hasAttribute?.("data-lenis-prevent-touch")||r&&m.hasAttribute?.("data-lenis-prevent-wheel"))))return;if(this.isStopped||this.isLocked){n.preventDefault();return}if(!(this.options.syncTouch&&s||this.options.smoothWheel&&r)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let d=e;this.options.gestureOrientation==="both"?d=Math.abs(e)>Math.abs(t)?e:t:this.options.gestureOrientation==="horizontal"&&(d=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&e>0||this.animatedScroll===this.limit&&e<0))&&(n.lenisStopPropagation=!0),n.preventDefault();let p=s&&this.options.syncTouch,y=s&&n.type==="touchend"&&Math.abs(d)>5;y&&(d=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+d,{programmatic:!1,...p?{lerp:y?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});bt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let i=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-i,this.direction=Math.sign(this.animatedScroll-i),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});bt(this,"raf",i=>{let t=i-(this.time||i);this.time=i,this.animate.advance(t*.001),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))});window.lenisVersion=Kl,(!i||i===document.documentElement||i===document.body)&&(i=window),this.options={wrapper:i,content:t,eventsTarget:e,smoothWheel:n,syncTouch:s,syncTouchLerp:r,touchInertiaMultiplier:o,duration:a,easing:l,lerp:c,infinite:h,gestureOrientation:d,orientation:f,touchMultiplier:p,wheelMultiplier:g,autoResize:y,prevent:m,virtualScroll:u,overscroll:T,autoRaf:S,__experimental__naiveDimensions:x},this.dimensions=new ic(i,t,{autoResize:y}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new sc(e,{touchMultiplier:p,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this.__rafID&&cancelAnimationFrame(this.__rafID)}on(i,t){return this.emitter.on(i,t)}off(i,t){return this.emitter.off(i,t)}setScroll(i){this.isHorizontal?this.rootElement.scrollLeft=i:this.rootElement.scrollTop=i}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.reset(),this.isStopped=!1)}stop(){this.isStopped||(this.reset(),this.isStopped=!0)}scrollTo(i,{offset:t=0,immediate:e=!1,lock:n=!1,duration:s=this.options.duration,easing:r=this.options.easing,lerp:o=this.options.lerp,onStart:a,onComplete:l,force:c=!1,programmatic:h=!0,userData:f}={}){if(!((this.isStopped||this.isLocked)&&!c)){if(typeof i=="string"&&["top","left","start"].includes(i))i=0;else if(typeof i=="string"&&["bottom","right","end"].includes(i))i=this.limit;else{let d;if(typeof i=="string"?d=document.querySelector(i):i instanceof HTMLElement&&i?.nodeType&&(d=i),d){if(this.options.wrapper!==window){let g=this.rootElement.getBoundingClientRect();t-=this.isHorizontal?g.left:g.top}let p=d.getBoundingClientRect();i=(this.isHorizontal?p.left:p.top)+this.animatedScroll}}if(typeof i=="number"){if(i+=t,i=Math.round(i),this.options.infinite?h&&(this.targetScroll=this.animatedScroll=this.scroll):i=e0(0,i,this.limit),i===this.targetScroll){a?.(this),l?.(this);return}if(this.userData=f??{},e){this.animatedScroll=this.targetScroll=i,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={};return}h||(this.targetScroll=i),this.animate.fromTo(this.animatedScroll,i,{duration:s,easing:r,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",a?.(this)},onUpdate:(d,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=d-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=d,this.setScroll(this.scroll),h&&(this.targetScroll=d),p||this.emit(),p&&(this.reset(),this.emit(),l?.(this),this.userData={},this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){return this.isHorizontal?this.rootElement.scrollLeft:this.rootElement.scrollTop}get scroll(){return this.options.infinite?tc(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(i){this._isScrolling!==i&&(this._isScrolling=i,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(i){this._isStopped!==i&&(this._isStopped=i,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(i){this._isLocked!==i&&(this._isLocked=i,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let i="lenis";return this.isStopped&&(i+=" lenis-stopped"),this.isLocked&&(i+=" lenis-locked"),this.isScrolling&&(i+=" lenis-scrolling"),this.isScrolling==="smooth"&&(i+=" lenis-smooth"),i}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};var rc=0,s0=1,oc=2;var rl=1,ac=2,sn=3,Cn=0,we=1,ze=2,Tn=0,yi=1,r0=2,o0=3,a0=4,lc=5,Wn=100,cc=101,hc=102,uc=103,dc=104,fc=200,pc=201,mc=202,gc=203,Kr=204,Qr=205,_c=206,xc=207,vc=208,yc=209,Mc=210,Sc=211,bc=212,wc=213,Ec=214,jr=0,to=1,eo=2,wi=3,no=4,io=5,so=6,ro=7,ol=0,Tc=1,Ac=2,An=0,Cc=1,Rc=2,Ic=3,Pc=4,Lc=5,Dc=6,Uc=7;var al=300,Ei=301,Ti=302,oo=303,ao=304,lr=306,lo=1e3,Yn=1001,co=1002,Ve=1003,Nc=1004;var ds=1005;var $e=1006,xr=1007;var $n=1008;var hn=1009,ll=1010,cl=1011,ji=1012,Ma=1013,Zn=1014,on=1015,ss=1016,Sa=1017,ba=1018,Ai=1020,hl=35902,ul=1021,dl=1022,ke=1023,fl=1024,pl=1025,Mi=1026,Ci=1027,ml=1028,wa=1029,gl=1030,Ea=1031;var Ta=1033,Ns=33776,Fs=33777,Os=33778,Bs=33779,ho=35840,uo=35841,fo=35842,po=35843,mo=36196,go=37492,_o=37496,xo=37808,vo=37809,yo=37810,Mo=37811,So=37812,bo=37813,wo=37814,Eo=37815,To=37816,Ao=37817,Co=37818,Ro=37819,Io=37820,Po=37821,zs=36492,Lo=36494,Do=36495,_l=36283,Uo=36284,No=36285,Fo=36286;var ks=2300,Oo=2301,vr=2302,l0=2400,c0=2401,h0=2402;var Fc=3200,Oc=3201;var Bc=0,zc=1,En="",Le="srgb",Di="srgb-linear",cr="linear",Jt="srgb";var ri=7680;var u0=519,kc=512,Vc=513,Hc=514,xl=515,Gc=516,Wc=517,Xc=518,qc=519,d0=35044,vl=35048;var f0="300 es",an=2e3,Vs=2001,Rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yr=Math.PI/180,Bo=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fe[i&255]+fe[i>>8&255]+fe[i>>16&255]+fe[i>>24&255]+"-"+fe[t&255]+fe[t>>8&255]+"-"+fe[t>>16&15|64]+fe[t>>24&255]+"-"+fe[e&63|128]+fe[e>>8&255]+"-"+fe[e>>16&255]+fe[e>>24&255]+fe[n&255]+fe[n>>8&255]+fe[n>>16&255]+fe[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Yc(i,t){return(i%t+t)%t}function Mr(i,t,e){return(1-e)*i+e*t}function Gi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var At=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],y=s[0],m=s[3],u=s[6],T=s[1],S=s[4],x=s[7],A=s[2],E=s[5],C=s[8];return r[0]=o*y+a*T+l*A,r[3]=o*m+a*S+l*E,r[6]=o*u+a*x+l*C,r[1]=c*y+h*T+f*A,r[4]=c*m+h*S+f*E,r[7]=c*u+h*x+f*C,r[2]=d*y+p*T+g*A,r[5]=d*m+p*S+g*E,r[8]=d*u+p*x+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=e*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sr.makeScale(t,e)),this}rotate(t){return this.premultiply(Sr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sr=new Nt;function yl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $c(){let i=Hs("canvas");return i.style.display="block",i}var p0={};function $i(i){i in p0||(p0[i]=!0,console.warn(i))}function Zc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Jc(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kc(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ht={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Jt&&(i.r=cn(i.r),i.g=cn(i.g),i.b=cn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Jt&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===En?cr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Si(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var m0=[.64,.33,.3,.6,.15,.06],g0=[.2126,.7152,.0722],_0=[.3127,.329],x0=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),v0=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ht.define({[Di]:{primaries:m0,whitePoint:_0,transfer:cr,toXYZ:x0,fromXYZ:v0,luminanceCoefficients:g0,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:m0,whitePoint:_0,transfer:Jt,toXYZ:x0,fromXYZ:v0,luminanceCoefficients:g0,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}});var oi,zo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{oi===void 0&&(oi=Hs("canvas")),oi.width=t.width,oi.height=t.height;let n=oi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=oi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cn(e[n]/255)*255):e[n]=cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qc=0,Gs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(br(s[o].image)):r.push(br(s[o]))}else r=br(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function br(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jc=0,De=class i extends Rn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=$e,o=$n,a=ke,l=hn,c=i.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=rs(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lo:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lo:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=al;De.DEFAULT_ANISOTROPY=1;var re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],g=l[9],y=l[2],m=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,x=(p+1)/2,A=(u+1)/2,E=(h+d)/4,C=(f+y)/4,I=(g+m)/4;return S>x&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=C/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=I/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(f-y)/T,this.z=(d-h)/T,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends Rn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new De(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Gs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ws=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=y;return}if(f!==y||l!==d||c!==p||h!==g){let m=1-a,u=l*d+c*p+h*g+f*y,T=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){let A=Math.sqrt(S),E=Math.atan2(A,u*T);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let x=a*T;if(l=l*m+d*x,c=c*m+p*x,h=h*m+g*x,f=f*m+y*x,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*p-c*d,t[e+1]=l*g+h*d+c*f-a*p,t[e+2]=c*g+h*p+a*d-l*f,t[e+3]=h*g-a*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"YZX":this._x=d*h*f+c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f-d*p*g;break;case"XZY":this._x=d*h*f-c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(y0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(y0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wr.copy(this).projectOnVector(t),this.sub(wr)}reflect(t){return this.sub(wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wr=new L,y0=new In,Jn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fe):Fe.fromBufferAttribute(r,o),Fe.applyMatrix4(t.matrixWorld),this.expandByPoint(Fe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fs.copy(n.boundingBox)),fs.applyMatrix4(t.matrixWorld),this.union(fs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fe),Fe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),ps.subVectors(this.max,Wi),ai.subVectors(t.a,Wi),li.subVectors(t.b,Wi),ci.subVectors(t.c,Wi),vn.subVectors(li,ai),yn.subVectors(ci,li),On.subVectors(ai,ci);let e=[0,-vn.z,vn.y,0,-yn.z,yn.y,0,-On.z,On.y,vn.z,0,-vn.x,yn.z,0,-yn.x,On.z,0,-On.x,-vn.y,vn.x,0,-yn.y,yn.x,0,-On.y,On.x,0];return!Er(e,ai,li,ci,ps)||(e=[1,0,0,0,1,0,0,0,1],!Er(e,ai,li,ci,ps))?!1:(ms.crossVectors(vn,yn),e=[ms.x,ms.y,ms.z],Er(e,ai,li,ci,ps))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qe=[new L,new L,new L,new L,new L,new L,new L,new L],Fe=new L,fs=new Jn,ai=new L,li=new L,ci=new L,vn=new L,yn=new L,On=new L,Wi=new L,ps=new L,ms=new L,Bn=new L;function Er(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bn.fromArray(i,r);let a=s.x*Math.abs(Bn.x)+s.y*Math.abs(Bn.y)+s.z*Math.abs(Bn.z),l=t.dot(Bn),c=e.dot(Bn),h=n.dot(Bn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var th=new Jn,Xi=new L,Tr=new L,ts=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):th.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);let e=Xi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(Tr)),this.expandByPoint(Xi.copy(t.center).sub(Tr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},je=new L,Ar=new L,gs=new L,Mn=new L,Cr=new L,_s=new L,Rr=new L,Ho=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,je)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=je.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(je.copy(this.origin).addScaledVector(this.direction,e),je.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ar.copy(t).add(e).multiplyScalar(.5),gs.copy(e).sub(t).normalize(),Mn.copy(this.origin).sub(Ar);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gs),a=Mn.dot(this.direction),l=-Mn.dot(gs),c=Mn.lengthSq(),h=Math.abs(1-o*o),f,d,p,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let y=1/h;f*=y,d*=y,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ar).addScaledVector(gs,d),p}intersectSphere(t,e){je.subVectors(t.center,this.origin);let n=je.dot(this.direction),s=je.dot(je)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,je)!==null}intersectTriangle(t,e,n,s,r){Cr.subVectors(e,t),_s.subVectors(n,t),Rr.crossVectors(Cr,_s);let o=this.direction.dot(Rr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mn.subVectors(this.origin,t);let l=a*this.direction.dot(_s.crossVectors(Mn,_s));if(l<0)return null;let c=a*this.direction.dot(Cr.cross(Mn));if(c<0||l+c>o)return null;let h=-a*Mn.dot(Rr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,d,p,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,p,g,y,m)}set(t,e,n,s,r,o,a,l,c,h,f,d,p,g,y,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=y,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/hi.setFromMatrixColumn(t,0).length(),r=1/hi.setFromMatrixColumn(t,1).length(),o=1/hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,g=c*h,y=c*f;e[0]=d+y*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,g=c*h,y=c*f;e[0]=d-y*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-d*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+g,e[10]=d-y*f}else if(t.order==="XZY"){let d=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+y,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(eh,t,nh)}lookAt(t,e,n){let s=this.elements;return Ae.subVectors(t,e),Ae.lengthSq()===0&&(Ae.z=1),Ae.normalize(),Sn.crossVectors(n,Ae),Sn.lengthSq()===0&&(Math.abs(n.z)===1?Ae.x+=1e-4:Ae.z+=1e-4,Ae.normalize(),Sn.crossVectors(n,Ae)),Sn.normalize(),xs.crossVectors(Ae,Sn),s[0]=Sn.x,s[4]=xs.x,s[8]=Ae.x,s[1]=Sn.y,s[5]=xs.y,s[9]=Ae.y,s[2]=Sn.z,s[6]=xs.z,s[10]=Ae.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],y=n[6],m=n[10],u=n[14],T=n[3],S=n[7],x=n[11],A=n[15],E=s[0],C=s[4],I=s[8],b=s[12],v=s[1],R=s[5],B=s[9],O=s[13],H=s[2],J=s[6],X=s[10],Q=s[14],G=s[3],nt=s[7],ct=s[11],vt=s[15];return r[0]=o*E+a*v+l*H+c*G,r[4]=o*C+a*R+l*J+c*nt,r[8]=o*I+a*B+l*X+c*ct,r[12]=o*b+a*O+l*Q+c*vt,r[1]=h*E+f*v+d*H+p*G,r[5]=h*C+f*R+d*J+p*nt,r[9]=h*I+f*B+d*X+p*ct,r[13]=h*b+f*O+d*Q+p*vt,r[2]=g*E+y*v+m*H+u*G,r[6]=g*C+y*R+m*J+u*nt,r[10]=g*I+y*B+m*X+u*ct,r[14]=g*b+y*O+m*Q+u*vt,r[3]=T*E+S*v+x*H+A*G,r[7]=T*C+S*R+x*J+A*nt,r[11]=T*I+S*B+x*X+A*ct,r[15]=T*b+S*O+x*Q+A*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],g=t[3],y=t[7],m=t[11],u=t[15];return g*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*p-n*l*p)+y*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+e*c*f-e*a*p-r*o*f+n*o*p+r*a*h-n*c*h)+u*(-s*a*h-e*l*f+e*a*d+s*o*f-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],g=t[12],y=t[13],m=t[14],u=t[15],T=f*m*c-y*d*c+y*l*p-a*m*p-f*l*u+a*d*u,S=g*d*c-h*m*c-g*l*p+o*m*p+h*l*u-o*d*u,x=h*y*c-g*f*c+g*a*p-o*y*p-h*a*u+o*f*u,A=g*f*l-h*y*l-g*a*d+o*y*d+h*a*m-o*f*m,E=e*T+n*S+s*x+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=T*C,t[1]=(y*d*r-f*m*r-y*s*p+n*m*p+f*s*u-n*d*u)*C,t[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*u+n*l*u)*C,t[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*p-n*l*p)*C,t[4]=S*C,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*u+e*d*u)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*u-e*l*u)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*C,t[8]=x*C,t[9]=(g*f*r-h*y*r-g*n*p+e*y*p+h*n*u-e*f*u)*C,t[10]=(o*y*r-g*a*r+g*n*c-e*y*c-o*n*u+e*a*u)*C,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*p-e*a*p)*C,t[12]=A*C,t[13]=(h*y*s-g*f*s+g*n*d-e*y*d-h*n*m+e*f*m)*C,t[14]=(g*a*s-o*y*s-g*n*l+e*y*l+o*n*m-e*a*m)*C,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,p=r*h,g=r*f,y=o*h,m=o*f,u=a*f,T=l*c,S=l*h,x=l*f,A=n.x,E=n.y,C=n.z;return s[0]=(1-(y+u))*A,s[1]=(p+x)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(d+u))*E,s[6]=(m+T)*E,s[7]=0,s[8]=(g+S)*C,s[9]=(m-T)*C,s[10]=(1-(d+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=hi.set(s[0],s[1],s[2]).length(),o=hi.set(s[4],s[5],s[6]).length(),a=hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Oe.copy(this);let c=1/r,h=1/o,f=1/a;return Oe.elements[0]*=c,Oe.elements[1]*=c,Oe.elements[2]*=c,Oe.elements[4]*=h,Oe.elements[5]*=h,Oe.elements[6]*=h,Oe.elements[8]*=f,Oe.elements[9]*=f,Oe.elements[10]*=f,e.setFromRotationMatrix(Oe),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=an){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(a===an)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Vs)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=an){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),d=(e+t)*c,p=(n+s)*h,g,y;if(a===an)g=(o+r)*f,y=-2*f;else if(a===Vs)g=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hi=new L,Oe=new ae,eh=new L(0,0,0),nh=new L(1,1,1),Sn=new L,xs=new L,Ae=new L,M0=new ae,S0=new In,dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return M0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(M0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return S0.setFromEuler(this),this.setFromQuaternion(S0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ih=0,b0=new L,ui=new In,tn=new ae,vs=new L,qi=new L,sh=new L,rh=new In,w0=new L(1,0,0),E0=new L(0,1,0),T0=new L(0,0,1),A0={type:"added"},oh={type:"removed"},di={type:"childadded",child:null},Ir={type:"childremoved",child:null},He=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new dn,n=new In,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Nt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.multiply(ui),this}rotateOnWorldAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.premultiply(ui),this}rotateX(t){return this.rotateOnAxis(w0,t)}rotateY(t){return this.rotateOnAxis(E0,t)}rotateZ(t){return this.rotateOnAxis(T0,t)}translateOnAxis(t,e){return b0.copy(t).applyQuaternion(this.quaternion),this.position.add(b0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(w0,t)}translateY(t){return this.translateOnAxis(E0,t)}translateZ(t){return this.translateOnAxis(T0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vs.copy(t):vs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(qi,vs,this.up):tn.lookAt(vs,qi,this.up),this.quaternion.setFromRotationMatrix(tn),s&&(tn.extractRotation(s.matrixWorld),ui.setFromRotationMatrix(tn),this.quaternion.premultiply(ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(A0),di.child=t,this.dispatchEvent(di),di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(oh),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(A0),di.child=t,this.dispatchEvent(di),di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,t,sh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,rh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};He.DEFAULT_UP=new L(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Be=new L,en=new L,Pr=new L,nn=new L,fi=new L,pi=new L,C0=new L,Lr=new L,Dr=new L,Ur=new L,Nr=new re,Fr=new re,Or=new re,Xn=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Be.subVectors(t,e),s.cross(Be);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Be.subVectors(s,e),en.subVectors(n,e),Pr.subVectors(t,e);let o=Be.dot(Be),a=Be.dot(en),l=Be.dot(Pr),c=en.dot(en),h=en.dot(Pr),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,nn.x),l.addScaledVector(o,nn.y),l.addScaledVector(a,nn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Nr.setScalar(0),Fr.setScalar(0),Or.setScalar(0),Nr.fromBufferAttribute(t,e),Fr.fromBufferAttribute(t,n),Or.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nr,r.x),o.addScaledVector(Fr,r.y),o.addScaledVector(Or,r.z),o}static isFrontFacing(t,e,n,s){return Be.subVectors(n,e),en.subVectors(t,e),Be.cross(en).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Be.subVectors(this.c,this.b),en.subVectors(this.a,this.b),Be.cross(en).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;fi.subVectors(s,n),pi.subVectors(r,n),Lr.subVectors(t,n);let l=fi.dot(Lr),c=pi.dot(Lr);if(l<=0&&c<=0)return e.copy(n);Dr.subVectors(t,s);let h=fi.dot(Dr),f=pi.dot(Dr);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(fi,o);Ur.subVectors(t,r);let p=fi.dot(Ur),g=pi.dot(Ur);if(g>=0&&p<=g)return e.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(pi,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return C0.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(C0,a);let u=1/(m+y+d);return o=y*u,a=d*u,e.copy(n).addScaledVector(fi,o).addScaledVector(pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Br(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ht.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ht.workingColorSpace){if(t=Yc(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Br(o,r,t+1/3),this.g=Br(o,r,t),this.b=Br(o,r,t-1/3)}return Ht.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Ml[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cn(t.r),this.g=cn(t.g),this.b=cn(t.b),this}copyLinearToSRGB(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Ht.fromWorkingColorSpace(pe.copy(this),t),Math.round(me(pe.r*255,0,255))*65536+Math.round(me(pe.g*255,0,255))*256+Math.round(me(pe.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.fromWorkingColorSpace(pe.copy(this),e);let n=pe.r,s=pe.g,r=pe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(pe.copy(this),e),t.r=pe.r,t.g=pe.g,t.b=pe.b,t}getStyle(t=Le){Ht.fromWorkingColorSpace(pe.copy(this),t);let e=pe.r,n=pe.g,s=pe.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(ys);let n=Mr(bn.h,ys.h,e),s=Mr(bn.s,ys.s,e),r=Mr(bn.l,ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pe=new Yt;Yt.NAMES=Ml;var ah=0,Ri=class extends Rn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=rs(),this.name="",this.blending=yi,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=Qr,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kr&&(n.blendSrc=this.blendSrc),this.blendDst!==Qr&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==u0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qs=class extends Ri{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var oe=new L,Ms=new At,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=d0,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ms.fromBufferAttribute(this,e),Ms.applyMatrix3(t),this.setXY(e,Ms.x,Ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix3(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix4(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyNormalMatrix(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.transformDirection(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==d0&&(t.usage=this.usage),t}};var Ys=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $s=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},lh=0,Pe=new ae,zr=new He,mi=new L,Ce=new Jn,Yi=new Jn,he=new L,Ge=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yl(t)?$s:Ys)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pe.makeRotationFromQuaternion(t),this.applyMatrix4(Pe),this}rotateX(t){return Pe.makeRotationX(t),this.applyMatrix4(Pe),this}rotateY(t){return Pe.makeRotationY(t),this.applyMatrix4(Pe),this}rotateZ(t){return Pe.makeRotationZ(t),this.applyMatrix4(Pe),this}translate(t,e,n){return Pe.makeTranslation(t,e,n),this.applyMatrix4(Pe),this}scale(t,e,n){return Pe.makeScale(t,e,n),this.applyMatrix4(Pe),this}lookAt(t){return zr.lookAt(t),zr.updateMatrix(),this.applyMatrix4(zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mi).negate(),this.translate(mi.x,mi.y,mi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ce.setFromBufferAttribute(r),this.morphTargetsRelative?(he.addVectors(this.boundingBox.min,Ce.min),this.boundingBox.expandByPoint(he),he.addVectors(this.boundingBox.max,Ce.max),this.boundingBox.expandByPoint(he)):(this.boundingBox.expandByPoint(Ce.min),this.boundingBox.expandByPoint(Ce.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ce.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yi.setFromBufferAttribute(a),this.morphTargetsRelative?(he.addVectors(Ce.min,Yi.min),Ce.expandByPoint(he),he.addVectors(Ce.max,Yi.max),Ce.expandByPoint(he)):(Ce.expandByPoint(Yi.min),Ce.expandByPoint(Yi.max))}Ce.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)he.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(he));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)he.fromBufferAttribute(a,c),l&&(mi.fromBufferAttribute(t,c),he.add(mi)),s=Math.max(s,n.distanceToSquared(he))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;let c=new L,h=new L,f=new L,d=new At,p=new At,g=new At,y=new L,m=new L;function u(I,b,v){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,v),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,v),h.sub(c),f.sub(c),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),a[I].add(y),a[b].add(y),a[v].add(y),l[I].add(m),l[b].add(m),l[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,b=T.length;I<b;++I){let v=T[I],R=v.start,B=v.count;for(let O=R,H=R+B;O<H;O+=3)u(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new L,x=new L,A=new L,E=new L;function C(I){A.fromBufferAttribute(s,I),E.copy(A);let b=a[I];S.copy(b),S.sub(A.multiplyScalar(A.dot(b))).normalize(),x.crossVectors(E,b);let R=x.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,R)}for(let I=0,b=T.length;I<b;++I){let v=T[I],R=v.start,B=v.count;for(let O=R,H=R+B;O<H;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)he.fromBufferAttribute(t,e),he.normalize(),t.setXYZ(e,he.x,he.y,he.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let u=0;u<h;u++)d[g++]=c[p++]}return new Re(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},R0=new ae,zn=new Ho,Ss=new ts,I0=new L,bs=new L,ws=new L,Es=new L,kr=new L,Ts=new L,P0=new L,As=new L,ge=class extends He{constructor(t=new Ge,e=new qs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ts.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(kr.fromBufferAttribute(f,t),o?Ts.addScaledVector(kr,h):Ts.addScaledVector(kr.sub(e),h))}e.add(Ts)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(r),zn.copy(t.ray).recast(t.near),!(Ss.containsPoint(zn.origin)===!1&&(zn.intersectSphere(Ss,I0)===null||zn.origin.distanceToSquared(I0)>(t.far-t.near)**2))&&(R0.copy(r).invert(),zn.copy(t.ray).applyMatrix4(R0),!(n.boundingBox!==null&&zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],u=o[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=T,A=S;x<A;x+=3){let E=a.getX(x),C=a.getX(x+1),I=a.getX(x+2);s=Cs(this,u,t,n,c,h,f,E,C,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,u=y;m<u;m+=3){let T=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=Cs(this,o,t,n,c,h,f,T,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],u=o[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=T,A=S;x<A;x+=3){let E=x,C=x+1,I=x+2;s=Cs(this,u,t,n,c,h,f,E,C,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,u=y;m<u;m+=3){let T=m,S=m+1,x=m+2;s=Cs(this,o,t,n,c,h,f,T,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ch(i,t,e,n,s,r,o,a){let l;if(t.side===we?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Cn,a),l===null)return null;As.copy(a),As.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(As);return c<e.near||c>e.far?null:{distance:c,point:As.clone(),object:i}}function Cs(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,bs),i.getVertexPosition(l,ws),i.getVertexPosition(c,Es);let h=ch(i,t,e,n,bs,ws,Es,P0);if(h){let f=new L;Xn.getBarycoord(P0,bs,ws,Es,f),s&&(h.uv=Xn.getInterpolatedAttribute(s,a,l,c,f,new At)),r&&(h.uv1=Xn.getInterpolatedAttribute(r,a,l,c,f,new At)),o&&(h.normal=Xn.getInterpolatedAttribute(o,a,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Xn.getNormal(bs,ws,Es,d.normal),h.face=d,h.barycoord=f}return h}var es=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(f,2));function g(y,m,u,T,S,x,A,E,C,I,b){let v=x/C,R=A/I,B=x/2,O=A/2,H=E/2,J=C+1,X=I+1,Q=0,G=0,nt=new L;for(let ct=0;ct<X;ct++){let vt=ct*R-O;for(let Lt=0;Lt<J;Lt++){let Wt=Lt*v-B;nt[y]=Wt*T,nt[m]=vt*S,nt[u]=H,c.push(nt.x,nt.y,nt.z),nt[y]=0,nt[m]=0,nt[u]=E>0?1:-1,h.push(nt.x,nt.y,nt.z),f.push(Lt/C),f.push(1-ct/I),Q+=1}}for(let ct=0;ct<I;ct++)for(let vt=0;vt<C;vt++){let Lt=d+vt+J*ct,Wt=d+vt+J*(ct+1),q=d+(vt+1)+J*(ct+1),j=d+(vt+1)+J*ct;l.push(Lt,Wt,j),l.push(Wt,q,j),G+=6}a.addGroup(p,G,b),p+=G,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ii(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xe(i){let t={};for(let e=0;e<i.length;e++){let n=Ii(i[e]);for(let s in n)t[s]=n[s]}return t}function hh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var uh={clone:Ii,merge:xe},dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends Ri{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dh,this.fragmentShader=fh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=hh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zs=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=an}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wn=new L,L0=new At,D0=new At,ve=class extends Zs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wn.x,wn.y).multiplyScalar(-t/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wn.x,wn.y).multiplyScalar(-t/wn.z)}getViewSize(t,e){return this.getViewBounds(t,L0,D0),e.subVectors(D0,L0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gi=-90,_i=1,Go=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ve(gi,_i,t,e);s.layers=this.layers,this.add(s);let r=new ve(gi,_i,t,e);r.layers=this.layers,this.add(r);let o=new ve(gi,_i,t,e);o.layers=this.layers,this.add(o);let a=new ve(gi,_i,t,e);a.layers=this.layers,this.add(a);let l=new ve(gi,_i,t,e);l.layers=this.layers,this.add(l);let c=new ve(gi,_i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===an)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Js=class extends De{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ei,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wo=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Js(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new es(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:we,blending:Tn});r.uniforms.tEquirect.value=e;let o=new ge(s,r),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=$e),new Go(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Vr=new L,ph=new L,mh=new Nt,rn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vr.subVectors(n,e).cross(ph.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Vr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mh.getNormalMatrix(t),s=this.coplanarPoint(Vr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},kn=new ts,Rs=new L,Ks=class{constructor(t=new rn,e=new rn,n=new rn,s=new rn,r=new rn,o=new rn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=an){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],p=s[8],g=s[9],y=s[10],m=s[11],u=s[12],T=s[13],S=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,m-p,x-u).normalize(),n[1].setComponents(l+r,d+c,m+p,x+u).normalize(),n[2].setComponents(l+o,d+h,m+g,x+T).normalize(),n[3].setComponents(l-o,d-h,m-g,x-T).normalize(),n[4].setComponents(l-a,d-f,m-y,x-S).normalize(),e===an)n[5].setComponents(l+a,d+f,m+y,x+S).normalize();else if(e===Vs)n[5].setComponents(a,f,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kn)}intersectsSprite(t){return kn.center.set(0,0,0),kn.radius=.7071067811865476,kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(kn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rs.x=s.normal.x>0?t.max.x:t.min.x,Rs.y=s.normal.y>0?t.max.y:t.min.y,Rs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bl(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gh(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],y=f[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,f[d]=y)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let y=f[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qs=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,p=[],g=[],y=[],m=[];for(let u=0;u<h;u++){let T=u*d-o;for(let S=0;S<c;S++){let x=S*f-r;g.push(x,-T,0),y.push(0,0,1),m.push(S/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let T=0;T<a;T++){let S=T+c*u,x=T+c*(u+1),A=T+1+c*(u+1),E=T+1+c*u;p.push(S,x,E),p.push(x,A,E)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(y,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_h=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xh=`#ifdef USE_ALPHAHASH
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
#endif`,vh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bh=`#ifdef USE_AOMAP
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
#endif`,wh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eh=`#ifdef USE_BATCHING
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
#endif`,Th=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ah=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ch=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ih=`#ifdef USE_IRIDESCENCE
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
#endif`,Ph=`#ifdef USE_BUMPMAP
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
#endif`,Lh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Oh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kh=`#define PI 3.141592653589793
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
} // validated`,Vh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hh=`vec3 transformedNormal = objectNormal;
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
#endif`,Gh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yh="gl_FragColor = linearToOutputTexel( gl_FragColor );",$h=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zh=`#ifdef USE_ENVMAP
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
#endif`,Jh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kh=`#ifdef USE_ENVMAP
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
#endif`,Qh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jh=`#ifdef USE_ENVMAP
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
#endif`,tu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,su=`#ifdef USE_GRADIENTMAP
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
}`,ru=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ou=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lu=`uniform bool receiveShadow;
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
#endif`,cu=`#ifdef USE_ENVMAP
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
#endif`,hu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,du=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pu=`PhysicalMaterial material;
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
#endif`,mu=`struct PhysicalMaterial {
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
}`,gu=`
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
#endif`,_u=`#if defined( RE_IndirectDiffuse )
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
#endif`,xu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Su=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tu=`#if defined( USE_POINTS_UV )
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
#endif`,Au=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ru=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lu=`#ifdef USE_MORPHTARGETS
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
#endif`,Du=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ou=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zu=`#ifdef USE_NORMALMAP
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
#endif`,ku=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$u=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ju=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ku=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ju=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,td=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ed=`float getShadowMask() {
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
}`,nd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,id=`#ifdef USE_SKINNING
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
#endif`,sd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rd=`#ifdef USE_SKINNING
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
#endif`,od=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ad=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ld=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hd=`#ifdef USE_TRANSMISSION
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
#endif`,ud=`#ifdef USE_TRANSMISSION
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
#endif`,dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,md=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_d=`uniform sampler2D t2D;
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
}`,xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Md=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sd=`#include <common>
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
}`,bd=`#if DEPTH_PACKING == 3200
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
}`,wd=`#define DISTANCE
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
}`,Ed=`#define DISTANCE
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
}`,Td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ad=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cd=`uniform float scale;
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
}`,Rd=`uniform vec3 diffuse;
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
}`,Id=`#include <common>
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
}`,Pd=`uniform vec3 diffuse;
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
}`,Ld=`#define LAMBERT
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
}`,Dd=`#define LAMBERT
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
}`,Ud=`#define MATCAP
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
}`,Nd=`#define MATCAP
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
}`,Fd=`#define NORMAL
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
}`,Od=`#define NORMAL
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
}`,Bd=`#define PHONG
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
}`,zd=`#define PHONG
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
}`,kd=`#define STANDARD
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
}`,Vd=`#define STANDARD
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
}`,Hd=`#define TOON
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
}`,Gd=`#define TOON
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
}`,Wd=`uniform float size;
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
}`,Xd=`uniform vec3 diffuse;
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
}`,qd=`#include <common>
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
}`,Yd=`uniform vec3 color;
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
}`,$d=`uniform float rotation;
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
}`,Zd=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:_h,alphahash_pars_fragment:xh,alphamap_fragment:vh,alphamap_pars_fragment:yh,alphatest_fragment:Mh,alphatest_pars_fragment:Sh,aomap_fragment:bh,aomap_pars_fragment:wh,batching_pars_vertex:Eh,batching_vertex:Th,begin_vertex:Ah,beginnormal_vertex:Ch,bsdfs:Rh,iridescence_fragment:Ih,bumpmap_pars_fragment:Ph,clipping_planes_fragment:Lh,clipping_planes_pars_fragment:Dh,clipping_planes_pars_vertex:Uh,clipping_planes_vertex:Nh,color_fragment:Fh,color_pars_fragment:Oh,color_pars_vertex:Bh,color_vertex:zh,common:kh,cube_uv_reflection_fragment:Vh,defaultnormal_vertex:Hh,displacementmap_pars_vertex:Gh,displacementmap_vertex:Wh,emissivemap_fragment:Xh,emissivemap_pars_fragment:qh,colorspace_fragment:Yh,colorspace_pars_fragment:$h,envmap_fragment:Zh,envmap_common_pars_fragment:Jh,envmap_pars_fragment:Kh,envmap_pars_vertex:Qh,envmap_physical_pars_fragment:cu,envmap_vertex:jh,fog_vertex:tu,fog_pars_vertex:eu,fog_fragment:nu,fog_pars_fragment:iu,gradientmap_pars_fragment:su,lightmap_pars_fragment:ru,lights_lambert_fragment:ou,lights_lambert_pars_fragment:au,lights_pars_begin:lu,lights_toon_fragment:hu,lights_toon_pars_fragment:uu,lights_phong_fragment:du,lights_phong_pars_fragment:fu,lights_physical_fragment:pu,lights_physical_pars_fragment:mu,lights_fragment_begin:gu,lights_fragment_maps:_u,lights_fragment_end:xu,logdepthbuf_fragment:vu,logdepthbuf_pars_fragment:yu,logdepthbuf_pars_vertex:Mu,logdepthbuf_vertex:Su,map_fragment:bu,map_pars_fragment:wu,map_particle_fragment:Eu,map_particle_pars_fragment:Tu,metalnessmap_fragment:Au,metalnessmap_pars_fragment:Cu,morphinstance_vertex:Ru,morphcolor_vertex:Iu,morphnormal_vertex:Pu,morphtarget_pars_vertex:Lu,morphtarget_vertex:Du,normal_fragment_begin:Uu,normal_fragment_maps:Nu,normal_pars_fragment:Fu,normal_pars_vertex:Ou,normal_vertex:Bu,normalmap_pars_fragment:zu,clearcoat_normal_fragment_begin:ku,clearcoat_normal_fragment_maps:Vu,clearcoat_pars_fragment:Hu,iridescence_pars_fragment:Gu,opaque_fragment:Wu,packing:Xu,premultiplied_alpha_fragment:qu,project_vertex:Yu,dithering_fragment:$u,dithering_pars_fragment:Zu,roughnessmap_fragment:Ju,roughnessmap_pars_fragment:Ku,shadowmap_pars_fragment:Qu,shadowmap_pars_vertex:ju,shadowmap_vertex:td,shadowmask_pars_fragment:ed,skinbase_vertex:nd,skinning_pars_vertex:id,skinning_vertex:sd,skinnormal_vertex:rd,specularmap_fragment:od,specularmap_pars_fragment:ad,tonemapping_fragment:ld,tonemapping_pars_fragment:cd,transmission_fragment:hd,transmission_pars_fragment:ud,uv_pars_fragment:dd,uv_pars_vertex:fd,uv_vertex:pd,worldpos_vertex:md,background_vert:gd,background_frag:_d,backgroundCube_vert:xd,backgroundCube_frag:vd,cube_vert:yd,cube_frag:Md,depth_vert:Sd,depth_frag:bd,distanceRGBA_vert:wd,distanceRGBA_frag:Ed,equirect_vert:Td,equirect_frag:Ad,linedashed_vert:Cd,linedashed_frag:Rd,meshbasic_vert:Id,meshbasic_frag:Pd,meshlambert_vert:Ld,meshlambert_frag:Dd,meshmatcap_vert:Ud,meshmatcap_frag:Nd,meshnormal_vert:Fd,meshnormal_frag:Od,meshphong_vert:Bd,meshphong_frag:zd,meshphysical_vert:kd,meshphysical_frag:Vd,meshtoon_vert:Hd,meshtoon_frag:Gd,points_vert:Wd,points_frag:Xd,shadow_vert:qd,shadow_frag:Yd,sprite_vert:$d,sprite_frag:Zd},st={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Ye={basic:{uniforms:xe([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:xe([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:xe([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:xe([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:xe([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:xe([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:xe([st.points,st.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:xe([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:xe([st.common,st.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:xe([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:xe([st.sprite,st.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:xe([st.common,st.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:xe([st.lights,st.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Ye.physical={uniforms:xe([Ye.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Is={r:0,b:0,g:0},Vn=new dn,Jd=new ae;function Kd(i,t,e,n,s,r,o){let a=new Yt(0),l=r===!0?0:1,c,h,f=null,d=0,p=null;function g(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?e:t).get(S)),S}function y(T){let S=!1,x=g(T);x===null?u(a,l):x&&x.isColor&&(u(x,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,S){let x=g(S);x&&(x.isCubeTexture||x.mapping===lr)?(h===void 0&&(h=new ge(new es(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Ii(Ye.backgroundCube.uniforms),vertexShader:Ye.backgroundCube.vertexShader,fragmentShader:Ye.backgroundCube.fragmentShader,side:we,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vn.copy(S.backgroundRotation),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jd.makeRotationFromEuler(Vn)),h.material.toneMapped=Ht.getTransfer(x.colorSpace)!==Jt,(f!==x||d!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,d=x.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ge(new Qs(2,2),new ye({name:"BackgroundMaterial",uniforms:Ii(Ye.background.uniforms),vertexShader:Ye.background.vertexShader,fragmentShader:Ye.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(x.colorSpace)!==Jt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function u(T,S){T.getRGB(Is,Sl(i)),n.buffers.color.setClear(Is.r,Is.g,Is.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),l=S,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,u(a,l)},render:y,addToRenderList:m}}function Qd(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,R,B,O,H){let J=!1,X=f(O,B,R);r!==X&&(r=X,c(r.object)),J=p(v,O,B,H),J&&g(v,O,B,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,x(v,R,B,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,R,B){let O=B.wireframe===!0,H=n[v.id];H===void 0&&(H={},n[v.id]=H);let J=H[R.id];J===void 0&&(J={},H[R.id]=J);let X=J[O];return X===void 0&&(X=d(l()),J[O]=X),X}function d(v){let R=[],B=[],O=[];for(let H=0;H<e;H++)R[H]=0,B[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:O,object:v,attributes:{},index:null}}function p(v,R,B,O){let H=r.attributes,J=R.attributes,X=0,Q=B.getAttributes();for(let G in Q)if(Q[G].location>=0){let ct=H[G],vt=J[G];if(vt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(vt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(vt=v.instanceColor)),ct===void 0||ct.attribute!==vt||vt&&ct.data!==vt.data)return!0;X++}return r.attributesNum!==X||r.index!==O}function g(v,R,B,O){let H={},J=R.attributes,X=0,Q=B.getAttributes();for(let G in Q)if(Q[G].location>=0){let ct=J[G];ct===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor));let vt={};vt.attribute=ct,ct&&ct.data&&(vt.data=ct.data),H[G]=vt,X++}r.attributes=H,r.attributesNum=X,r.index=O}function y(){let v=r.newAttributes;for(let R=0,B=v.length;R<B;R++)v[R]=0}function m(v){u(v,0)}function u(v,R){let B=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;B[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),H[v]!==R&&(i.vertexAttribDivisor(v,R),H[v]=R)}function T(){let v=r.newAttributes,R=r.enabledAttributes;for(let B=0,O=R.length;B<O;B++)R[B]!==v[B]&&(i.disableVertexAttribArray(B),R[B]=0)}function S(v,R,B,O,H,J,X){X===!0?i.vertexAttribIPointer(v,R,B,H,J):i.vertexAttribPointer(v,R,B,O,H,J)}function x(v,R,B,O){y();let H=O.attributes,J=B.getAttributes(),X=R.defaultAttributeValues;for(let Q in J){let G=J[Q];if(G.location>=0){let nt=H[Q];if(nt===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor)),nt!==void 0){let ct=nt.normalized,vt=nt.itemSize,Lt=t.get(nt);if(Lt===void 0)continue;let Wt=Lt.buffer,q=Lt.type,j=Lt.bytesPerElement,mt=q===i.INT||q===i.UNSIGNED_INT||nt.gpuType===Ma;if(nt.isInterleavedBufferAttribute){let V=nt.data,ut=V.stride,Mt=nt.offset;if(V.isInstancedInterleavedBuffer){for(let Ct=0;Ct<G.locationSize;Ct++)u(G.location+Ct,V.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Ct=0;Ct<G.locationSize;Ct++)m(G.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Ct=0;Ct<G.locationSize;Ct++)S(G.location+Ct,vt/G.locationSize,q,ct,ut*j,(Mt+vt/G.locationSize*Ct)*j,mt)}else{if(nt.isInstancedBufferAttribute){for(let V=0;V<G.locationSize;V++)u(G.location+V,nt.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let V=0;V<G.locationSize;V++)m(G.location+V);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let V=0;V<G.locationSize;V++)S(G.location+V,vt/G.locationSize,q,ct,vt*j,vt/G.locationSize*V*j,mt)}}else if(X!==void 0){let ct=X[Q];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(G.location,ct);break;case 3:i.vertexAttrib3fv(G.location,ct);break;case 4:i.vertexAttrib4fv(G.location,ct);break;default:i.vertexAttrib1fv(G.location,ct)}}}}T()}function A(){I();for(let v in n){let R=n[v];for(let B in R){let O=R[B];for(let H in O)h(O[H].object),delete O[H];delete R[B]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let B in R){let O=R[B];for(let H in O)h(O[H].object),delete O[H];delete R[B]}delete n[v.id]}function C(v){for(let R in n){let B=n[R];if(B[v.id]===void 0)continue;let O=B[v.id];for(let H in O)h(O[H].object),delete O[H];delete B[v.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function jd(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,n,1)}function l(c,h,f,d){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let g=0;for(let y=0;y<f;y++)g+=h[y]*d[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function t1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ke&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let I=C===ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==hn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==on&&!I)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:A,maxSamples:E}}function e1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new rn,a=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,S=T*4,x=u.clippingState||null;l.value=x,x=h(g,d,S,p);for(let A=0;A!==S;++A)x[A]=e[A];u.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let u=p+y*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let S=0,x=p;S!==y;++S,x+=4)o.copy(f[S]).applyMatrix4(T,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function n1(i){let t=new WeakMap;function e(o,a){return a===oo?o.mapping=Ei:a===ao&&(o.mapping=Ti),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===oo||a===ao)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wo(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xo=class extends Zs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vi=4,U0=[.125,.215,.35,.446,.526,.582],qn=20,Hr=new Xo,N0=new Yt,Gr=null,Wr=0,Xr=0,qr=!1,Gn=(1+Math.sqrt(5))/2,xi=1/Gn,F0=[new L(-Gn,xi,0),new L(Gn,xi,0),new L(-xi,0,Gn),new L(xi,0,Gn),new L(0,Gn,-xi),new L(0,Gn,xi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],js=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Gr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=z0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gr,Wr,Xr),this._renderer.xr.enabled=qr,t.scissorTest=!1,Ps(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ei||t.mapping===Ti?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:ss,format:ke,colorSpace:Di,depthBuffer:!1},s=O0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=O0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i1(r)),this._blurMaterial=s1(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,Hr)}_sceneToCubeUV(t,e,n,s){let a=new ve(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(N0),h.toneMapping=An,h.autoClear=!1;let p=new qs({name:"PMREM.Background",side:we,depthWrite:!1,depthTest:!1}),g=new ge(new es,p),y=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(N0),y=!0);for(let u=0;u<6;u++){let T=u%3;T===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):T===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let S=this._cubeSize;Ps(s,T*S,u>2?S:0,S,S),h.setRenderTarget(s),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ei||t.mapping===Ti;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=z0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=B0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ps(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Hr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=F0[(s-r-1)%F0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ge(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*qn-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):qn;m>qn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qn}`);let u=[],T=0;for(let C=0;C<qn;++C){let I=C/y,b=Math.exp(-I*I/2);u.push(b),C===0?T+=b:C<m&&(T+=2*b)}for(let C=0;C<u.length;C++)u[C]=u[C]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let x=this._sizeLods[s],A=3*x*(s>S-vi?s-S+vi:0),E=4*(this._cubeSize-x);Ps(e,A,E,3*x,2*x),l.setRenderTarget(e),l.render(f,Hr)}};function i1(i){let t=[],e=[],n=[],s=i,r=i-vi+1+U0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-vi?l=U0[o-i+vi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,y=3,m=2,u=1,T=new Float32Array(y*g*p),S=new Float32Array(m*g*p),x=new Float32Array(u*g*p);for(let E=0;E<p;E++){let C=E%3*2/3-1,I=E>2?0:-1,b=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];T.set(b,y*g*E),S.set(d,m*g*E);let v=[E,E,E,E,E,E];x.set(v,u*g*E)}let A=new Ge;A.setAttribute("position",new Re(T,y)),A.setAttribute("uv",new Re(S,m)),A.setAttribute("faceIndex",new Re(x,u)),t.push(A),s>vi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function O0(i,t,e){let n=new un(i,t,e);return n.texture.mapping=lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ps(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function s1(i,t,e){let n=new Float32Array(qn),s=new L(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:qn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function B0(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function z0(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Aa(){return`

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
	`}function r1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===oo||l===ao,h=l===Ei||l===Ti;if(c||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new js(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new js(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function o1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$i("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function a1(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let m=0,u=y.length;m<u;m++)t.remove(y[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let g in p){let y=p[g];for(let m=0,u=y.length;m<u;m++)t.update(y[m],i.ARRAY_BUFFER)}}function c(f){let d=[],p=f.index,g=f.attributes.position,y=0;if(p!==null){let T=p.array;y=p.version;for(let S=0,x=T.length;S<x;S+=3){let A=T[S+0],E=T[S+1],C=T[S+2];d.push(A,E,E,C,C,A)}}else if(g!==void 0){let T=g.array;y=g.version;for(let S=0,x=T.length/3-1;S<x;S+=3){let A=S+0,E=S+1,C=S+2;d.push(A,E,E,C,C,A)}}else return;let m=new(yl(d)?$s:Ys)(d,1);m.version=y;let u=r.get(f);u&&t.remove(u),r.set(f,m)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function l1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function f(d,p,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/o,p[u],y[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,y,0,g);let u=0;for(let T=0;T<g;T++)u+=p[T]*y[T];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function c1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h1(i,t,e){let n=new WeakMap,s=new re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let x=a.attributes.position.count*S,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*A*4*f),C=new Ws(E,x,A,f);C.type=on,C.needsUpdate=!0;let I=S*4;for(let v=0;v<f;v++){let R=m[v],B=u[v],O=T[v],H=x*A*4*v;for(let J=0;J<R.count;J++){let X=J*I;p===!0&&(s.fromBufferAttribute(R,J),E[H+X+0]=s.x,E[H+X+1]=s.y,E[H+X+2]=s.z,E[H+X+3]=0),g===!0&&(s.fromBufferAttribute(B,J),E[H+X+4]=s.x,E[H+X+5]=s.y,E[H+X+6]=s.z,E[H+X+7]=0),y===!0&&(s.fromBufferAttribute(O,J),E[H+X+8]=s.x,E[H+X+9]=s.y,E[H+X+10]=s.z,E[H+X+11]=O.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new At(x,A)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function u1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var tr=class extends De{constructor(t,e,n,s,r,o,a,l,c,h=Mi){if(h!==Mi&&h!==Ci)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Mi&&(n=Zn),n===void 0&&h===Ci&&(n=Ai),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wl=new De,k0=new tr(1,1),El=new Ws,Tl=new Vo,Al=new Js,V0=[],H0=[],G0=new Float32Array(16),W0=new Float32Array(9),X0=new Float32Array(4);function Ui(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=V0[s];if(r===void 0&&(r=new Float32Array(s),V0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hr(i,t){let e=H0[t];e===void 0&&(e=new Int32Array(t),H0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(le(e,t))return;i.uniform2fv(this.addr,t),ce(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(le(e,t))return;i.uniform3fv(this.addr,t),ce(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(le(e,t))return;i.uniform4fv(this.addr,t),ce(e,t)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ce(e,t)}else{if(le(e,n))return;X0.set(n),i.uniformMatrix2fv(this.addr,!1,X0),ce(e,n)}}function _1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ce(e,t)}else{if(le(e,n))return;W0.set(n),i.uniformMatrix3fv(this.addr,!1,W0),ce(e,n)}}function x1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ce(e,t)}else{if(le(e,n))return;G0.set(n),i.uniformMatrix4fv(this.addr,!1,G0),ce(e,n)}}function v1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(le(e,t))return;i.uniform2iv(this.addr,t),ce(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(le(e,t))return;i.uniform3iv(this.addr,t),ce(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(le(e,t))return;i.uniform4iv(this.addr,t),ce(e,t)}}function b1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(le(e,t))return;i.uniform2uiv(this.addr,t),ce(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(le(e,t))return;i.uniform3uiv(this.addr,t),ce(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(le(e,t))return;i.uniform4uiv(this.addr,t),ce(e,t)}}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(k0.compareFunction=xl,r=k0):r=wl,e.setTexture2D(t||r,s)}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tl,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Al,s)}function I1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||El,s)}function P1(i){switch(i){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return _1;case 35676:return x1;case 5124:case 35670:return v1;case 35667:case 35671:return y1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return w1;case 36295:return E1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return I1}}function L1(i,t){i.uniform1fv(this.addr,t)}function D1(i,t){let e=Ui(t,this.size,2);i.uniform2fv(this.addr,e)}function U1(i,t){let e=Ui(t,this.size,3);i.uniform3fv(this.addr,e)}function N1(i,t){let e=Ui(t,this.size,4);i.uniform4fv(this.addr,e)}function F1(i,t){let e=Ui(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function O1(i,t){let e=Ui(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function B1(i,t){let e=Ui(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z1(i,t){i.uniform1iv(this.addr,t)}function k1(i,t){i.uniform2iv(this.addr,t)}function V1(i,t){i.uniform3iv(this.addr,t)}function H1(i,t){i.uniform4iv(this.addr,t)}function G1(i,t){i.uniform1uiv(this.addr,t)}function W1(i,t){i.uniform2uiv(this.addr,t)}function X1(i,t){i.uniform3uiv(this.addr,t)}function q1(i,t){i.uniform4uiv(this.addr,t)}function Y1(i,t,e){let n=this.cache,s=t.length,r=hr(e,s);le(n,r)||(i.uniform1iv(this.addr,r),ce(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wl,r[o])}function $1(i,t,e){let n=this.cache,s=t.length,r=hr(e,s);le(n,r)||(i.uniform1iv(this.addr,r),ce(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tl,r[o])}function Z1(i,t,e){let n=this.cache,s=t.length,r=hr(e,s);le(n,r)||(i.uniform1iv(this.addr,r),ce(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Al,r[o])}function J1(i,t,e){let n=this.cache,s=t.length,r=hr(e,s);le(n,r)||(i.uniform1iv(this.addr,r),ce(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||El,r[o])}function K1(i){switch(i){case 5126:return L1;case 35664:return D1;case 35665:return U1;case 35666:return N1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return z1;case 35667:case 35671:return k1;case 35668:case 35672:return V1;case 35669:case 35673:return H1;case 5125:return G1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return J1}}var qo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P1(e.type)}},Yo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K1(e.type)}},$o=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Yr=/(\w+)(\])?(\[|\.)?/g;function q0(i,t){i.seq.push(t),i.map[t.id]=t}function Q1(i,t,e){let n=i.name,s=n.length;for(Yr.lastIndex=0;;){let r=Yr.exec(n),o=Yr.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){q0(e,c===void 0?new qo(a,i,t):new Yo(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new $o(a),q0(e,f)),e=f}}}var bi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Q1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Y0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var j1=37297,tf=0;function ef(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $0=new Nt;function nf(i){Ht._getMatrix($0,Ht.workingColorSpace,i);let t=`mat3( ${$0.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(i)){case cr:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Z0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ef(i.getShaderSource(t),o)}else return s}function sf(i,t){let e=nf(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rf(i,t){let e;switch(t){case Cc:e="Linear";break;case Rc:e="Reinhard";break;case Ic:e="Cineon";break;case Pc:e="ACESFilmic";break;case Dc:e="AgX";break;case Uc:e="Neutral";break;case Lc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ls=new L;function of(){Ht.getLuminanceCoefficients(Ls);let i=Ls.x.toFixed(4),t=Ls.y.toFixed(4),e=Ls.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function af(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}function lf(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cf(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Zi(i){return i!==""}function J0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function K0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zo(i){return i.replace(hf,df)}var uf=new Map;function df(i,t){let e=Ot[t];if(e===void 0){let n=uf.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zo(e)}var ff=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q0(i){return i.replace(ff,pf)}function pf(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function j0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function mf(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ac?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===sn&&(t="SHADOWMAP_TYPE_VSM"),t}function gf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ei:case Ti:t="ENVMAP_TYPE_CUBE";break;case lr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _f(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ti&&(t="ENVMAP_MODE_REFRACTION"),t}function xf(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ol:t="ENVMAP_BLENDING_MULTIPLY";break;case Tc:t="ENVMAP_BLENDING_MIX";break;case Ac:t="ENVMAP_BLENDING_ADD";break}return t}function vf(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function yf(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=mf(e),c=gf(e),h=_f(e),f=xf(e),d=vf(e),p=af(e),g=lf(r),y=s.createProgram(),m,u,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zi).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zi).join(`
`),u.length>0&&(u+=`
`)):(m=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),u=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?Ot.tonemapping_pars_fragment:"",e.toneMapping!==An?rf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,sf("linearToOutputTexel",e.outputColorSpace),of(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),o=Zo(o),o=J0(o,e),o=K0(o,e),a=Zo(a),a=J0(a,e),a=K0(a,e),o=Q0(o),a=Q0(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===f0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===f0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let S=T+m+o,x=T+u+a,A=Y0(s,s.VERTEX_SHADER,S),E=Y0(s,s.FRAGMENT_SHADER,x);s.attachShader(y,A),s.attachShader(y,E),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(R){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(y).trim(),O=s.getShaderInfoLog(A).trim(),H=s.getShaderInfoLog(E).trim(),J=!0,X=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,E);else{let Q=Z0(s,A,"vertex"),G=Z0(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+Q+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||H==="")&&(X=!1);X&&(R.diagnostics={runnable:J,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:H,prefix:u}})}s.deleteShader(A),s.deleteShader(E),I=new bi(s,y),b=cf(s,y)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,j1)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tf++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=E,this}var Mf=0,Jo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ko(t),e.set(t,n)),n}},Ko=class{constructor(t){this.id=Mf++,this.code=t,this.usedTimes=0}};function Sf(i,t,e,n,s,r,o){let a=new Xs,l=new Jo,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,v,R,B,O){let H=B.fog,J=O.geometry,X=b.isMeshStandardMaterial?B.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),G=Q&&Q.mapping===lr?Q.image.height:null,nt=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ct=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,vt=ct!==void 0?ct.length:0,Lt=0;J.morphAttributes.position!==void 0&&(Lt=1),J.morphAttributes.normal!==void 0&&(Lt=2),J.morphAttributes.color!==void 0&&(Lt=3);let Wt,q,j,mt;if(nt){let Zt=Ye[nt];Wt=Zt.vertexShader,q=Zt.fragmentShader}else Wt=b.vertexShader,q=b.fragmentShader,l.update(b),j=l.getVertexShaderID(b),mt=l.getFragmentShaderID(b);let V=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Mt=O.isInstancedMesh===!0,Ct=O.isBatchedMesh===!0,$t=!!b.map,Pt=!!b.matcap,Kt=!!Q,N=!!b.aoMap,_e=!!b.lightMap,Bt=!!b.bumpMap,zt=!!b.normalMap,St=!!b.displacementMap,Qt=!!b.emissiveMap,wt=!!b.metalnessMap,w=!!b.roughnessMap,_=b.anisotropy>0,F=b.clearcoat>0,$=b.dispersion>0,K=b.iridescence>0,Y=b.sheen>0,dt=b.transmission>0,it=_&&!!b.anisotropyMap,ht=F&&!!b.clearcoatMap,kt=F&&!!b.clearcoatNormalMap,tt=F&&!!b.clearcoatRoughnessMap,ft=K&&!!b.iridescenceMap,Tt=K&&!!b.iridescenceThicknessMap,Rt=Y&&!!b.sheenColorMap,pt=Y&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,Ft=!!b.specularColorMap,jt=!!b.specularIntensityMap,P=dt&&!!b.transmissionMap,rt=dt&&!!b.thicknessMap,W=!!b.gradientMap,Z=!!b.alphaMap,lt=b.alphaTest>0,ot=!!b.alphaHash,Dt=!!b.extensions,se=An;b.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(se=i.toneMapping);let de={shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:Wt,fragmentShader:q,defines:b.defines,customVertexShaderID:j,customFragmentShaderID:mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ct,batchingColor:Ct&&O._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&O.instanceColor!==null,instancingMorph:Mt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Di,alphaToCoverage:!!b.alphaToCoverage,map:$t,matcap:Pt,envMap:Kt,envMapMode:Kt&&Q.mapping,envMapCubeUVHeight:G,aoMap:N,lightMap:_e,bumpMap:Bt,normalMap:zt,displacementMap:d&&St,emissiveMap:Qt,normalMapObjectSpace:zt&&b.normalMapType===zc,normalMapTangentSpace:zt&&b.normalMapType===Bc,metalnessMap:wt,roughnessMap:w,anisotropy:_,anisotropyMap:it,clearcoat:F,clearcoatMap:ht,clearcoatNormalMap:kt,clearcoatRoughnessMap:tt,dispersion:$,iridescence:K,iridescenceMap:ft,iridescenceThicknessMap:Tt,sheen:Y,sheenColorMap:Rt,sheenRoughnessMap:pt,specularMap:Vt,specularColorMap:Ft,specularIntensityMap:jt,transmission:dt,transmissionMap:P,thicknessMap:rt,gradientMap:W,opaque:b.transparent===!1&&b.blending===yi&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:lt,alphaHash:ot,combine:b.combine,mapUv:$t&&y(b.map.channel),aoMapUv:N&&y(b.aoMap.channel),lightMapUv:_e&&y(b.lightMap.channel),bumpMapUv:Bt&&y(b.bumpMap.channel),normalMapUv:zt&&y(b.normalMap.channel),displacementMapUv:St&&y(b.displacementMap.channel),emissiveMapUv:Qt&&y(b.emissiveMap.channel),metalnessMapUv:wt&&y(b.metalnessMap.channel),roughnessMapUv:w&&y(b.roughnessMap.channel),anisotropyMapUv:it&&y(b.anisotropyMap.channel),clearcoatMapUv:ht&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:kt&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:pt&&y(b.sheenRoughnessMap.channel),specularMapUv:Vt&&y(b.specularMap.channel),specularColorMapUv:Ft&&y(b.specularColorMap.channel),specularIntensityMapUv:jt&&y(b.specularIntensityMap.channel),transmissionMapUv:P&&y(b.transmissionMap.channel),thicknessMapUv:rt&&y(b.thicknessMap.channel),alphaMapUv:Z&&y(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(zt||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!J.attributes.uv&&($t||Z),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ut,skinning:O.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:$t&&b.map.isVideoTexture===!0&&Ht.getTransfer(b.map.colorSpace)===Jt,decodeVideoTextureEmissive:Qt&&b.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(b.emissiveMap.colorSpace)===Jt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ze,flipSided:b.side===we,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Dt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&b.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function u(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)v.push(R),v.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(T(v,b),S(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function T(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function S(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let v=g[b.type],R;if(v){let B=Ye[v];R=uh.clone(B.uniforms)}else R=b.uniforms;return R}function A(b,v){let R;for(let B=0,O=h.length;B<O;B++){let H=h[B];if(H.cacheKey===v){R=H,++R.usedTimes;break}}return R===void 0&&(R=new yf(i,v,b,r),h.push(R)),R}function E(b){if(--b.usedTimes===0){let v=h.indexOf(b);h[v]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:A,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:I}}function bf(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function el(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,p,g,y,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:y,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=y,u.group=m),t++,u}function a(f,d,p,g,y,m){let u=o(f,d,p,g,y,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(f,d,p,g,y,m){let u=o(f,d,p,g,y,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(f,d){e.length>1&&e.sort(f||wf),n.length>1&&n.sort(d||tl),s.length>1&&s.sort(d||tl)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ef(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new el,i.set(n,[o])):s>=r.length?(o=new el,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Yt};break;case"SpotLight":e={position:new L,direction:new L,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Af(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cf=0;function Rf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function If(i){let t=new Tf,e=Af(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new ae,o=new ae;function a(c){let h=0,f=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,y=0,m=0,u=0,T=0,S=0,x=0,A=0,E=0,C=0;c.sort(Rf);for(let b=0,v=c.length;b<v;b++){let R=c[b],B=R.color,O=R.intensity,H=R.distance,J=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=B.r*O,f+=B.g*O,d+=B.b*O;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],O);C++}else if(R.isDirectionalLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=R.shadow.matrix,T++}n.directional[p]=X,p++}else if(R.isSpotLight){let X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(B).multiplyScalar(O),X.distance=H,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[y]=X;let Q=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,Q.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[y]=Q.matrix,R.castShadow){let G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=J,x++}y++}else if(R.isRectAreaLight){let X=t.get(R);X.color.copy(B).multiplyScalar(O),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=X,m++}else if(R.isPointLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let Q=R.shadow,G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=X,g++}else if(R.isHemisphereLight){let X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(O),X.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[u]=X,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==m||I.hemiLength!==u||I.numDirectionalShadows!==T||I.numPointShadows!==S||I.numSpotShadows!==x||I.numSpotMaps!==A||I.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,I.directionalLength=p,I.pointLength=g,I.spotLength=y,I.rectAreaLength=m,I.hemiLength=u,I.numDirectionalShadows=T,I.numPointShadows=S,I.numSpotShadows=x,I.numSpotMaps=A,I.numLightProbes=C,n.version=Cf++)}function l(c,h){let f=0,d=0,p=0,g=0,y=0,m=h.matrixWorldInverse;for(let u=0,T=c.length;u<T;u++){let S=c[u];if(S.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(S.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function nl(i){let t=new If(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Pf(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nl(i),t.set(s,[a])):r>=o.length?(a=new nl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qo=class extends Ri{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jo=class extends Ri{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Lf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Df=`uniform sampler2D shadow_pass;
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
}`;function Uf(i,t,e){let n=new Ks,s=new At,r=new At,o=new re,a=new Qo({depthPacking:Oc}),l=new jo,c={},h=e.maxTextureSize,f={[Cn]:we,[we]:Cn,[ze]:ze},d=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Lf,fragmentShader:Df}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let u=this.type;this.render=function(E,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Tn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=u!==sn&&this.type===sn,H=u===sn&&this.type!==sn;for(let J=0,X=E.length;J<X;J++){let Q=E[J],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let nt=G.getFrameExtents();if(s.multiply(nt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,G.mapSize.y=r.y)),G.map===null||O===!0||H===!0){let vt=this.type!==sn?{minFilter:Ve,magFilter:Ve}:{};G.map!==null&&G.map.dispose(),G.map=new un(s.x,s.y,vt),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let ct=G.getViewportCount();for(let vt=0;vt<ct;vt++){let Lt=G.getViewport(vt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),B.viewport(o),G.updateMatrices(Q,vt),n=G.getFrustum(),x(C,I,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===sn&&T(G,I),G.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(b,v,R)};function T(E,C){let I=t.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new un(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,I,d,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,I,p,y,null)}function S(E,C,I,b){let v=null,R=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)v=R;else if(v=I.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let B=v.uuid,O=C.uuid,H=c[B];H===void 0&&(H={},c[B]=H);let J=H[O];J===void 0&&(J=v.clone(),H[O]=J,C.addEventListener("dispose",A)),v=J}if(v.visible=C.visible,v.wireframe=C.wireframe,b===sn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:f[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let B=i.properties.get(v);B.light=I}return v}function x(E,C,I,b,v){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===sn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let O=t.update(E),H=E.material;if(Array.isArray(H)){let J=O.groups;for(let X=0,Q=J.length;X<Q;X++){let G=J[X],nt=H[G.materialIndex];if(nt&&nt.visible){let ct=S(E,nt,b,v);E.onBeforeShadow(i,E,C,I,O,ct,G),i.renderBufferDirect(I,null,O,ct,E,G),E.onAfterShadow(i,E,C,I,O,ct,G)}}}else if(H.visible){let J=S(E,H,b,v);E.onBeforeShadow(i,E,C,I,O,J,null),i.renderBufferDirect(I,null,O,J,E,null),E.onAfterShadow(i,E,C,I,O,J,null)}}let B=E.children;for(let O=0,H=B.length;O<H;O++)x(B[O],C,I,b,v)}function A(E){E.target.removeEventListener("dispose",A);for(let I in c){let b=c[I],v=E.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var Nf={[jr]:to,[eo]:so,[no]:ro,[wi]:io,[to]:jr,[so]:eo,[ro]:no,[io]:wi};function Ff(i,t){function e(){let P=!1,rt=new re,W=null,Z=new re(0,0,0,0);return{setMask:function(lt){W!==lt&&!P&&(i.colorMask(lt,lt,lt,lt),W=lt)},setLocked:function(lt){P=lt},setClear:function(lt,ot,Dt,se,de){de===!0&&(lt*=se,ot*=se,Dt*=se),rt.set(lt,ot,Dt,se),Z.equals(rt)===!1&&(i.clearColor(lt,ot,Dt,se),Z.copy(rt))},reset:function(){P=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let P=!1,rt=!1,W=null,Z=null,lt=null;return{setReversed:function(ot){if(rt!==ot){let Dt=t.get("EXT_clip_control");rt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);let se=lt;lt=null,this.setClear(se)}rt=ot},getReversed:function(){return rt},setTest:function(ot){ot?V(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(ot){W!==ot&&!P&&(i.depthMask(ot),W=ot)},setFunc:function(ot){if(rt&&(ot=Nf[ot]),Z!==ot){switch(ot){case jr:i.depthFunc(i.NEVER);break;case to:i.depthFunc(i.ALWAYS);break;case eo:i.depthFunc(i.LESS);break;case wi:i.depthFunc(i.LEQUAL);break;case no:i.depthFunc(i.EQUAL);break;case io:i.depthFunc(i.GEQUAL);break;case so:i.depthFunc(i.GREATER);break;case ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=ot}},setLocked:function(ot){P=ot},setClear:function(ot){lt!==ot&&(rt&&(ot=1-ot),i.clearDepth(ot),lt=ot)},reset:function(){P=!1,W=null,Z=null,lt=null,rt=!1}}}function s(){let P=!1,rt=null,W=null,Z=null,lt=null,ot=null,Dt=null,se=null,de=null;return{setTest:function(Zt){P||(Zt?V(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(Zt){rt!==Zt&&!P&&(i.stencilMask(Zt),rt=Zt)},setFunc:function(Zt,Ue,Je){(W!==Zt||Z!==Ue||lt!==Je)&&(i.stencilFunc(Zt,Ue,Je),W=Zt,Z=Ue,lt=Je)},setOp:function(Zt,Ue,Je){(ot!==Zt||Dt!==Ue||se!==Je)&&(i.stencilOp(Zt,Ue,Je),ot=Zt,Dt=Ue,se=Je)},setLocked:function(Zt){P=Zt},setClear:function(Zt){de!==Zt&&(i.clearStencil(Zt),de=Zt)},reset:function(){P=!1,rt=null,W=null,Z=null,lt=null,ot=null,Dt=null,se=null,de=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,p=[],g=null,y=!1,m=null,u=null,T=null,S=null,x=null,A=null,E=null,C=new Yt(0,0,0),I=0,b=!1,v=null,R=null,B=null,O=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=Q>=2);let nt=null,ct={},vt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),Wt=new re().fromArray(vt),q=new re().fromArray(Lt);function j(P,rt,W,Z){let lt=new Uint8Array(4),ot=i.createTexture();i.bindTexture(P,ot),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<W;Dt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(rt+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return ot}let mt={};mt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(wi),Bt(!1),zt(s0),V(i.CULL_FACE),N(Tn);function V(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function ut(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Mt(P,rt){return f[P]!==rt?(i.bindFramebuffer(P,rt),f[P]=rt,P===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=rt),P===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Ct(P,rt){let W=p,Z=!1;if(P){W=d.get(rt),W===void 0&&(W=[],d.set(rt,W));let lt=P.textures;if(W.length!==lt.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Dt=lt.length;ot<Dt;ot++)W[ot]=i.COLOR_ATTACHMENT0+ot;W.length=lt.length,Z=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,Z=!0);Z&&i.drawBuffers(W)}function $t(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let Pt={[Wn]:i.FUNC_ADD,[cc]:i.FUNC_SUBTRACT,[hc]:i.FUNC_REVERSE_SUBTRACT};Pt[uc]=i.MIN,Pt[dc]=i.MAX;let Kt={[fc]:i.ZERO,[pc]:i.ONE,[mc]:i.SRC_COLOR,[Kr]:i.SRC_ALPHA,[Mc]:i.SRC_ALPHA_SATURATE,[vc]:i.DST_COLOR,[_c]:i.DST_ALPHA,[gc]:i.ONE_MINUS_SRC_COLOR,[Qr]:i.ONE_MINUS_SRC_ALPHA,[yc]:i.ONE_MINUS_DST_COLOR,[xc]:i.ONE_MINUS_DST_ALPHA,[Sc]:i.CONSTANT_COLOR,[bc]:i.ONE_MINUS_CONSTANT_COLOR,[wc]:i.CONSTANT_ALPHA,[Ec]:i.ONE_MINUS_CONSTANT_ALPHA};function N(P,rt,W,Z,lt,ot,Dt,se,de,Zt){if(P===Tn){y===!0&&(ut(i.BLEND),y=!1);return}if(y===!1&&(V(i.BLEND),y=!0),P!==lc){if(P!==m||Zt!==b){if((u!==Wn||x!==Wn)&&(i.blendEquation(i.FUNC_ADD),u=Wn,x=Wn),Zt)switch(P){case yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case r0:i.blendFunc(i.ONE,i.ONE);break;case o0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case a0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case r0:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case o0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case a0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}T=null,S=null,A=null,E=null,C.set(0,0,0),I=0,m=P,b=Zt}return}lt=lt||rt,ot=ot||W,Dt=Dt||Z,(rt!==u||lt!==x)&&(i.blendEquationSeparate(Pt[rt],Pt[lt]),u=rt,x=lt),(W!==T||Z!==S||ot!==A||Dt!==E)&&(i.blendFuncSeparate(Kt[W],Kt[Z],Kt[ot],Kt[Dt]),T=W,S=Z,A=ot,E=Dt),(se.equals(C)===!1||de!==I)&&(i.blendColor(se.r,se.g,se.b,de),C.copy(se),I=de),m=P,b=!1}function _e(P,rt){P.side===ze?ut(i.CULL_FACE):V(i.CULL_FACE);let W=P.side===we;rt&&(W=!W),Bt(W),P.blending===yi&&P.transparent===!1?N(Tn):N(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let Z=P.stencilWrite;a.setTest(Z),Z&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Qt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(P){v!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),v=P)}function zt(P){P!==rc?(V(i.CULL_FACE),P!==R&&(P===s0?i.cullFace(i.BACK):P===oc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),R=P}function St(P){P!==B&&(X&&i.lineWidth(P),B=P)}function Qt(P,rt,W){P?(V(i.POLYGON_OFFSET_FILL),(O!==rt||H!==W)&&(i.polygonOffset(rt,W),O=rt,H=W)):ut(i.POLYGON_OFFSET_FILL)}function wt(P){P?V(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function w(P){P===void 0&&(P=i.TEXTURE0+J-1),nt!==P&&(i.activeTexture(P),nt=P)}function _(P,rt,W){W===void 0&&(nt===null?W=i.TEXTURE0+J-1:W=nt);let Z=ct[W];Z===void 0&&(Z={type:void 0,texture:void 0},ct[W]=Z),(Z.type!==P||Z.texture!==rt)&&(nt!==W&&(i.activeTexture(W),nt=W),i.bindTexture(P,rt||mt[P]),Z.type=P,Z.texture=rt)}function F(){let P=ct[nt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function dt(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function it(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function kt(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ft(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Rt(P){Wt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Wt.copy(P))}function pt(P){q.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),q.copy(P))}function Vt(P,rt){let W=c.get(rt);W===void 0&&(W=new WeakMap,c.set(rt,W));let Z=W.get(P);Z===void 0&&(Z=i.getUniformBlockIndex(rt,P.name),W.set(P,Z))}function Ft(P,rt){let Z=c.get(rt).get(P);l.get(rt)!==Z&&(i.uniformBlockBinding(rt,Z,P.__bindingPointIndex),l.set(rt,Z))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},nt=null,ct={},f={},d=new WeakMap,p=[],g=null,y=!1,m=null,u=null,T=null,S=null,x=null,A=null,E=null,C=new Yt(0,0,0),I=0,b=!1,v=null,R=null,B=null,O=null,H=null,Wt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:ut,bindFramebuffer:Mt,drawBuffers:Ct,useProgram:$t,setBlending:N,setMaterial:_e,setFlipSided:Bt,setCullFace:zt,setLineWidth:St,setPolygonOffset:Qt,setScissorTest:wt,activeTexture:w,bindTexture:_,unbindTexture:F,compressedTexImage2D:$,compressedTexImage3D:K,texImage2D:ft,texImage3D:Tt,updateUBOMapping:Vt,uniformBlockBinding:Ft,texStorage2D:kt,texStorage3D:tt,texSubImage2D:Y,texSubImage3D:dt,compressedTexSubImage2D:it,compressedTexSubImage3D:ht,scissor:Rt,viewport:pt,reset:jt}}function il(i,t,e,n){let s=Of(n);switch(e){case ul:return i*t;case fl:return i*t;case pl:return i*t*2;case ml:return i*t/s.components*s.byteLength;case wa:return i*t/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case Ea:return i*t*2/s.components*s.byteLength;case dl:return i*t*3/s.components*s.byteLength;case ke:return i*t*4/s.components*s.byteLength;case Ta:return i*t*4/s.components*s.byteLength;case Ns:case Fs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Os:case Bs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:case po:return Math.max(i,16)*Math.max(t,8)/4;case ho:case fo:return Math.max(i,8)*Math.max(t,8)/2;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zs:case Lo:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _l:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case No:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Of(i){switch(i){case hn:case ll:return{byteLength:1,components:1};case ji:case cl:case ss:return{byteLength:2,components:1};case Sa:case ba:return{byteLength:2,components:4};case Zn:case Ma:case on:return{byteLength:4,components:1};case hl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Bf(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return p?new OffscreenCanvas(w,_):Hs("canvas")}function y(w,_,F){let $=1,K=wt(w);if((K.width>F||K.height>F)&&($=F/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Y=Math.floor($*K.width),dt=Math.floor($*K.height);f===void 0&&(f=g(Y,dt));let it=_?g(Y,dt):f;return it.width=Y,it.height=dt,it.getContext("2d").drawImage(w,0,0,Y,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+dt+")."),it}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function m(w){return w.generateMipmaps}function u(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,_,F,$,K=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=_;if(_===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),_===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),_===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),_===i.RGBA){let dt=K?cr:Ht.getTransfer($);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=dt===Jt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(w,_){let F;return w?_===null||_===Zn||_===Ai?F=i.DEPTH24_STENCIL8:_===on?F=i.DEPTH32F_STENCIL8:_===ji&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Zn||_===Ai?F=i.DEPTH_COMPONENT24:_===on?F=i.DEPTH_COMPONENT32F:_===ji&&(F=i.DEPTH_COMPONENT16),F}function A(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ve&&w.minFilter!==$e?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function E(w){let _=w.target;_.removeEventListener("dispose",E),I(_),_.isVideoTexture&&h.delete(_)}function C(w){let _=w.target;_.removeEventListener("dispose",C),v(_)}function I(w){let _=n.get(w);if(_.__webglInit===void 0)return;let F=w.source,$=d.get(F);if($){let K=$[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(w),Object.keys($).length===0&&d.delete(F)}n.remove(w)}function b(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let F=w.source,$=d.get(F);delete $[_.__cacheKey],o.memory.textures--}function v(w){let _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let K=0;K<_.__webglFramebuffer[$].length;K++)i.deleteFramebuffer(_.__webglFramebuffer[$][K]);else i.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)i.deleteFramebuffer(_.__webglFramebuffer[$]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=w.textures;for(let $=0,K=F.length;$<K;$++){let Y=n.get(F[$]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(F[$])}n.remove(w)}let R=0;function B(){R=0}function O(){let w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function H(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function J(w,_){let F=n.get(w);if(w.isVideoTexture&&St(w),w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){let $=w.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,w,_);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function X(w,_){let F=n.get(w);if(w.version>0&&F.__version!==w.version){q(F,w,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function Q(w,_){let F=n.get(w);if(w.version>0&&F.__version!==w.version){q(F,w,_);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function G(w,_){let F=n.get(w);if(w.version>0&&F.__version!==w.version){j(F,w,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let nt={[lo]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},ct={[Ve]:i.NEAREST,[Nc]:i.NEAREST_MIPMAP_NEAREST,[ds]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[xr]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},vt={[kc]:i.NEVER,[qc]:i.ALWAYS,[Vc]:i.LESS,[xl]:i.LEQUAL,[Hc]:i.EQUAL,[Xc]:i.GEQUAL,[Gc]:i.GREATER,[Wc]:i.NOTEQUAL};function Lt(w,_){if(_.type===on&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===$e||_.magFilter===xr||_.magFilter===ds||_.magFilter===$n||_.minFilter===$e||_.minFilter===xr||_.minFilter===ds||_.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,nt[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,nt[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,nt[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ct[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ct[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,vt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ve||_.minFilter!==ds&&_.minFilter!==$n||_.type===on&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Wt(w,_){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",E));let $=_.source,K=d.get($);K===void 0&&(K={},d.set($,K));let Y=H(_);if(Y!==w.__cacheKey){K[Y]===void 0&&(K[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),K[Y].usedTimes++;let dt=K[w.__cacheKey];dt!==void 0&&(K[w.__cacheKey].usedTimes--,dt.usedTimes===0&&b(_)),w.__cacheKey=Y,w.__webglTexture=K[Y].texture}return F}function q(w,_,F){let $=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=i.TEXTURE_3D);let K=Wt(w,_),Y=_.source;e.bindTexture($,w.__webglTexture,i.TEXTURE0+F);let dt=n.get(Y);if(Y.version!==dt.__version||K===!0){e.activeTexture(i.TEXTURE0+F);let it=Ht.getPrimaries(Ht.workingColorSpace),ht=_.colorSpace===En?null:Ht.getPrimaries(_.colorSpace),kt=_.colorSpace===En||it===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let tt=y(_.image,!1,s.maxTextureSize);tt=Qt(_,tt);let ft=r.convert(_.format,_.colorSpace),Tt=r.convert(_.type),Rt=S(_.internalFormat,ft,Tt,_.colorSpace,_.isVideoTexture);Lt($,_);let pt,Vt=_.mipmaps,Ft=_.isVideoTexture!==!0,jt=dt.__version===void 0||K===!0,P=Y.dataReady,rt=A(_,tt);if(_.isDepthTexture)Rt=x(_.format===Ci,_.type),jt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,Rt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,Rt,tt.width,tt.height,0,ft,Tt,null));else if(_.isDataTexture)if(Vt.length>0){Ft&&jt&&e.texStorage2D(i.TEXTURE_2D,rt,Rt,Vt[0].width,Vt[0].height);for(let W=0,Z=Vt.length;W<Z;W++)pt=Vt[W],Ft?P&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,pt.width,pt.height,ft,Tt,pt.data):e.texImage2D(i.TEXTURE_2D,W,Rt,pt.width,pt.height,0,ft,Tt,pt.data);_.generateMipmaps=!1}else Ft?(jt&&e.texStorage2D(i.TEXTURE_2D,rt,Rt,tt.width,tt.height),P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,ft,Tt,tt.data)):e.texImage2D(i.TEXTURE_2D,0,Rt,tt.width,tt.height,0,ft,Tt,tt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ft&&jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,Rt,Vt[0].width,Vt[0].height,tt.depth);for(let W=0,Z=Vt.length;W<Z;W++)if(pt=Vt[W],_.format!==ke)if(ft!==null)if(Ft){if(P)if(_.layerUpdates.size>0){let lt=il(pt.width,pt.height,_.format,_.type);for(let ot of _.layerUpdates){let Dt=pt.data.subarray(ot*lt/pt.data.BYTES_PER_ELEMENT,(ot+1)*lt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ot,pt.width,pt.height,1,ft,Dt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,pt.width,pt.height,tt.depth,ft,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Rt,pt.width,pt.height,tt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?P&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,pt.width,pt.height,tt.depth,ft,Tt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,Rt,pt.width,pt.height,tt.depth,0,ft,Tt,pt.data)}else{Ft&&jt&&e.texStorage2D(i.TEXTURE_2D,rt,Rt,Vt[0].width,Vt[0].height);for(let W=0,Z=Vt.length;W<Z;W++)pt=Vt[W],_.format!==ke?ft!==null?Ft?P&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,W,Rt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?P&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,pt.width,pt.height,ft,Tt,pt.data):e.texImage2D(i.TEXTURE_2D,W,Rt,pt.width,pt.height,0,ft,Tt,pt.data)}else if(_.isDataArrayTexture)if(Ft){if(jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,Rt,tt.width,tt.height,tt.depth),P)if(_.layerUpdates.size>0){let W=il(tt.width,tt.height,_.format,_.type);for(let Z of _.layerUpdates){let lt=tt.data.subarray(Z*W/tt.data.BYTES_PER_ELEMENT,(Z+1)*W/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,tt.width,tt.height,1,ft,Tt,lt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,Tt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,tt.width,tt.height,tt.depth,0,ft,Tt,tt.data);else if(_.isData3DTexture)Ft?(jt&&e.texStorage3D(i.TEXTURE_3D,rt,Rt,tt.width,tt.height,tt.depth),P&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,Tt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,tt.width,tt.height,tt.depth,0,ft,Tt,tt.data);else if(_.isFramebufferTexture){if(jt)if(Ft)e.texStorage2D(i.TEXTURE_2D,rt,Rt,tt.width,tt.height);else{let W=tt.width,Z=tt.height;for(let lt=0;lt<rt;lt++)e.texImage2D(i.TEXTURE_2D,lt,Rt,W,Z,0,ft,Tt,null),W>>=1,Z>>=1}}else if(Vt.length>0){if(Ft&&jt){let W=wt(Vt[0]);e.texStorage2D(i.TEXTURE_2D,rt,Rt,W.width,W.height)}for(let W=0,Z=Vt.length;W<Z;W++)pt=Vt[W],Ft?P&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,ft,Tt,pt):e.texImage2D(i.TEXTURE_2D,W,Rt,ft,Tt,pt);_.generateMipmaps=!1}else if(Ft){if(jt){let W=wt(tt);e.texStorage2D(i.TEXTURE_2D,rt,Rt,W.width,W.height)}P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Tt,tt)}else e.texImage2D(i.TEXTURE_2D,0,Rt,ft,Tt,tt);m(_)&&u($),dt.__version=Y.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function j(w,_,F){if(_.image.length!==6)return;let $=Wt(w,_),K=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);let Y=n.get(K);if(K.version!==Y.__version||$===!0){e.activeTexture(i.TEXTURE0+F);let dt=Ht.getPrimaries(Ht.workingColorSpace),it=_.colorSpace===En?null:Ht.getPrimaries(_.colorSpace),ht=_.colorSpace===En||dt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let kt=_.isCompressedTexture||_.image[0].isCompressedTexture,tt=_.image[0]&&_.image[0].isDataTexture,ft=[];for(let Z=0;Z<6;Z++)!kt&&!tt?ft[Z]=y(_.image[Z],!0,s.maxCubemapSize):ft[Z]=tt?_.image[Z].image:_.image[Z],ft[Z]=Qt(_,ft[Z]);let Tt=ft[0],Rt=r.convert(_.format,_.colorSpace),pt=r.convert(_.type),Vt=S(_.internalFormat,Rt,pt,_.colorSpace),Ft=_.isVideoTexture!==!0,jt=Y.__version===void 0||$===!0,P=K.dataReady,rt=A(_,Tt);Lt(i.TEXTURE_CUBE_MAP,_);let W;if(kt){Ft&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Vt,Tt.width,Tt.height);for(let Z=0;Z<6;Z++){W=ft[Z].mipmaps;for(let lt=0;lt<W.length;lt++){let ot=W[lt];_.format!==ke?Rt!==null?Ft?P&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt,0,0,ot.width,ot.height,Rt,ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt,Vt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt,0,0,ot.width,ot.height,Rt,pt,ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt,Vt,ot.width,ot.height,0,Rt,pt,ot.data)}}}else{if(W=_.mipmaps,Ft&&jt){W.length>0&&rt++;let Z=wt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Vt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(tt){Ft?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ft[Z].width,ft[Z].height,Rt,pt,ft[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Vt,ft[Z].width,ft[Z].height,0,Rt,pt,ft[Z].data);for(let lt=0;lt<W.length;lt++){let Dt=W[lt].image[Z].image;Ft?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt+1,0,0,Dt.width,Dt.height,Rt,pt,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt+1,Vt,Dt.width,Dt.height,0,Rt,pt,Dt.data)}}else{Ft?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Rt,pt,ft[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Vt,Rt,pt,ft[Z]);for(let lt=0;lt<W.length;lt++){let ot=W[lt];Ft?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt+1,0,0,Rt,pt,ot.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt+1,Vt,Rt,pt,ot.image[Z])}}}m(_)&&u(i.TEXTURE_CUBE_MAP),Y.__version=K.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function mt(w,_,F,$,K,Y){let dt=r.convert(F.format,F.colorSpace),it=r.convert(F.type),ht=S(F.internalFormat,dt,it,F.colorSpace),kt=n.get(_),tt=n.get(F);if(tt.__renderTarget=_,!kt.__hasExternalTextures){let ft=Math.max(1,_.width>>Y),Tt=Math.max(1,_.height>>Y);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,Y,ht,ft,Tt,_.depth,0,dt,it,null):e.texImage2D(K,Y,ht,ft,Tt,0,dt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),zt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,K,tt.__webglTexture,0,Bt(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,K,tt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(w,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let $=_.depthTexture,K=$&&$.isDepthTexture?$.type:null,Y=x(_.stencilBuffer,K),dt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=Bt(_);zt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,Y,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,Y,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Y,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,w)}else{let $=_.textures;for(let K=0;K<$.length;K++){let Y=$[K],dt=r.convert(Y.format,Y.colorSpace),it=r.convert(Y.type),ht=S(Y.internalFormat,dt,it,Y.colorSpace),kt=Bt(_);F&&zt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,ht,_.width,_.height):zt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,ht,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ht,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),J(_.depthTexture,0);let K=$.__webglTexture,Y=Bt(_);if(_.depthTexture.format===Mi)zt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(_.depthTexture.format===Ci)zt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Mt(w){let _=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let $=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=$}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");ut(_.__webglFramebuffer,w)}else if(F){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=i.createRenderbuffer(),V(_.__webglDepthbuffer[$],w,!1);else{let K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),V(_.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(w,_,F){let $=n.get(w);_!==void 0&&mt($.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Mt(w)}function $t(w){let _=w.texture,F=n.get(w),$=n.get(_);w.addEventListener("dispose",C);let K=w.textures,Y=w.isWebGLCubeRenderTarget===!0,dt=K.length>1;if(dt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=_.version,o.memory.textures++),Y){F.__webglFramebuffer=[];for(let it=0;it<6;it++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[it]=[];for(let ht=0;ht<_.mipmaps.length;ht++)F.__webglFramebuffer[it][ht]=i.createFramebuffer()}else F.__webglFramebuffer[it]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let it=0;it<_.mipmaps.length;it++)F.__webglFramebuffer[it]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(dt)for(let it=0,ht=K.length;it<ht;it++){let kt=n.get(K[it]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&zt(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let it=0;it<K.length;it++){let ht=K[it];F.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[it]);let kt=r.convert(ht.format,ht.colorSpace),tt=r.convert(ht.type),ft=S(ht.internalFormat,kt,tt,ht.colorSpace,w.isXRRenderTarget===!0),Tt=Bt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,ft,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,F.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),V(F.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,_);for(let it=0;it<6;it++)if(_.mipmaps&&_.mipmaps.length>0)for(let ht=0;ht<_.mipmaps.length;ht++)mt(F.__webglFramebuffer[it][ht],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht);else mt(F.__webglFramebuffer[it],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(_)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let it=0,ht=K.length;it<ht;it++){let kt=K[it],tt=n.get(kt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),Lt(i.TEXTURE_2D,kt),mt(F.__webglFramebuffer,w,kt,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,0),m(kt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(it=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,$.__webglTexture),Lt(it,_),_.mipmaps&&_.mipmaps.length>0)for(let ht=0;ht<_.mipmaps.length;ht++)mt(F.__webglFramebuffer[ht],w,_,i.COLOR_ATTACHMENT0,it,ht);else mt(F.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,it,0);m(_)&&u(it),e.unbindTexture()}w.depthBuffer&&Mt(w)}function Pt(w){let _=w.textures;for(let F=0,$=_.length;F<$;F++){let K=_[F];if(m(K)){let Y=T(w),dt=n.get(K).__webglTexture;e.bindTexture(Y,dt),u(Y),e.unbindTexture()}}}let Kt=[],N=[];function _e(w){if(w.samples>0){if(zt(w)===!1){let _=w.textures,F=w.width,$=w.height,K=i.COLOR_BUFFER_BIT,Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(w),it=_.length>1;if(it)for(let ht=0;ht<_.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<_.length;ht++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let kt=n.get(_[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,F,$,0,0,F,$,K,i.NEAREST),l===!0&&(Kt.length=0,N.length=0,Kt.push(i.COLOR_ATTACHMENT0+ht),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Kt.push(Y),N.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let ht=0;ht<_.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let kt=n.get(_[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Bt(w){return Math.min(s.maxSamples,w.samples)}function zt(w){let _=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function St(w){let _=o.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function Qt(w,_){let F=w.colorSpace,$=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==Di&&F!==En&&(Ht.getTransfer(F)===Jt?($!==ke||K!==hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function wt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=J,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Ct,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=zt}function zf(i,t){function e(n,s=En){let r,o=Ht.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ll)return i.BYTE;if(n===cl)return i.SHORT;if(n===ji)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===ss)return i.HALF_FLOAT;if(n===ul)return i.ALPHA;if(n===dl)return i.RGB;if(n===ke)return i.RGBA;if(n===fl)return i.LUMINANCE;if(n===pl)return i.LUMINANCE_ALPHA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===gl)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===Ns||n===Fs||n===Os||n===Bs)if(o===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ns)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ns)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ho||n===uo||n===fo||n===po)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mo||n===go||n===_o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mo||n===go)return o===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_o)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xo||n===vo||n===yo||n===Mo||n===So||n===bo||n===wo||n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Io||n===Po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===So)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Co)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ro)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Io)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zs||n===Lo||n===Do)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zs)return o===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===Uo||n===No||n===Fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ta=class extends ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ln=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},kf={type:"move"},Ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),u=this._getHandJoint(c,y);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hf=`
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

}`,ea=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new De,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:Vf,fragmentShader:Hf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Qs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},na=class extends Rn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,g=null,y=new ea,m=e.getContextAttributes(),u=null,T=null,S=[],x=[],A=new At,E=null,C=new ve;C.viewport=new re;let I=new ve;I.viewport=new re;let b=[C,I],v=new ta,R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=S[q];return j===void 0&&(j=new Ji,S[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=S[q];return j===void 0&&(j=new Ji,S[q]=j),j.getGripSpace()},this.getHand=function(q){let j=S[q];return j===void 0&&(j=new Ji,S[q]=j),j.getHandSpace()};function O(q){let j=x.indexOf(q.inputSource);if(j===-1)return;let mt=S[j];mt!==void 0&&(mt.update(q.inputSource,q.frame,c||o),mt.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let q=0;q<S.length;q++){let j=x[q];j!==null&&(x[q]=null,S[q].disconnect(j))}R=null,B=null,y.reset(),t.setRenderTarget(u),p=null,d=null,f=null,s=null,T=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new un(p.framebufferWidth,p.framebufferHeight,{format:ke,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,mt=null,V=null;m.depth&&(V=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?Ci:Mi,mt=m.stencil?Ai:Zn);let ut={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new un(d.textureWidth,d.textureHeight,{format:ke,type:hn,depthTexture:new tr(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function J(q){for(let j=0;j<q.removed.length;j++){let mt=q.removed[j],V=x.indexOf(mt);V>=0&&(x[V]=null,S[V].disconnect(mt))}for(let j=0;j<q.added.length;j++){let mt=q.added[j],V=x.indexOf(mt);if(V===-1){for(let Mt=0;Mt<S.length;Mt++)if(Mt>=x.length){x.push(mt),V=Mt;break}else if(x[Mt]===null){x[Mt]=mt,V=Mt;break}if(V===-1)break}let ut=S[V];ut&&ut.connect(mt)}}let X=new L,Q=new L;function G(q,j,mt){X.setFromMatrixPosition(j.matrixWorld),Q.setFromMatrixPosition(mt.matrixWorld);let V=X.distanceTo(Q),ut=j.projectionMatrix.elements,Mt=mt.projectionMatrix.elements,Ct=ut[14]/(ut[10]-1),$t=ut[14]/(ut[10]+1),Pt=(ut[9]+1)/ut[5],Kt=(ut[9]-1)/ut[5],N=(ut[8]-1)/ut[0],_e=(Mt[8]+1)/Mt[0],Bt=Ct*N,zt=Ct*_e,St=V/(-N+_e),Qt=St*-N;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Qt),q.translateZ(St),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ut[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let wt=Ct+St,w=$t+St,_=Bt-Qt,F=zt+(V-Qt),$=Pt*$t/w*wt,K=Kt*$t/w*wt;q.projectionMatrix.makePerspective(_,F,$,K,wt,w),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function nt(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let j=q.near,mt=q.far;y.texture!==null&&(y.depthNear>0&&(j=y.depthNear),y.depthFar>0&&(mt=y.depthFar)),v.near=I.near=C.near=j,v.far=I.far=C.far=mt,(R!==v.near||B!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,B=v.far),C.layers.mask=q.layers.mask|2,I.layers.mask=q.layers.mask|4,v.layers.mask=C.layers.mask|I.layers.mask;let V=q.parent,ut=v.cameras;nt(v,V);for(let Mt=0;Mt<ut.length;Mt++)nt(ut[Mt],V);ut.length===2?G(v,C,I):v.projectionMatrix.copy(C.projectionMatrix),ct(q,v,V)};function ct(q,j,mt){mt===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(mt.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Bo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let vt=null;function Lt(q,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let V=!1;mt.length!==v.cameras.length&&(v.cameras.length=0,V=!0);for(let Mt=0;Mt<mt.length;Mt++){let Ct=mt[Mt],$t=null;if(p!==null)$t=p.getViewport(Ct);else{let Kt=f.getViewSubImage(d,Ct);$t=Kt.viewport,Mt===0&&(t.setRenderTargetTextures(T,Kt.colorTexture,d.ignoreDepthValues?void 0:Kt.depthStencilTexture),t.setRenderTarget(T))}let Pt=b[Mt];Pt===void 0&&(Pt=new ve,Pt.layers.enable(Mt),Pt.viewport=new re,b[Mt]=Pt),Pt.matrix.fromArray(Ct.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Ct.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set($t.x,$t.y,$t.width,$t.height),Mt===0&&(v.matrix.copy(Pt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),V===!0&&v.cameras.push(Pt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")){let Mt=f.getDepthInformation(mt[0]);Mt&&Mt.isValid&&Mt.texture&&y.init(t,Mt,s.renderState)}}for(let mt=0;mt<S.length;mt++){let V=x[mt],ut=S[mt];V!==null&&ut!==void 0&&ut.update(V,j,c||o)}vt&&vt(q,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Wt=new bl;Wt.setAnimationLoop(Lt),this.setAnimationLoop=function(q){vt=q},this.dispose=function(){}}},Hn=new dn,Gf=new ae;function Wf(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Sl(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,T,S,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),y(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,T,S):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===we&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===we&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let T=t.get(u),S=T.envMap,x=T.envMapRotation;S&&(m.envMap.value=S,Hn.copy(x),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),m.envMapRotation.value.setFromMatrix4(Gf.makeRotationFromEuler(Hn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,T,S){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=S*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,T){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===we&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function y(m,u){let T=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xf(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let x=S.program;n.uniformBlockBinding(T,x)}function c(T,S){let x=s[T.id];x===void 0&&(g(T),x=h(T),s[T.id]=x,T.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(T,A);let E=t.render.frame;r[T.id]!==E&&(d(T),r[T.id]=E)}function h(T){let S=f();T.__bindingPointIndex=S;let x=i.createBuffer(),A=T.__size,E=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let S=s[T.id],x=T.uniforms,A=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,C=x.length;E<C;E++){let I=Array.isArray(x[E])?x[E]:[x[E]];for(let b=0,v=I.length;b<v;b++){let R=I[b];if(p(R,E,b,A)===!0){let B=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],H=0;for(let J=0;J<O.length;J++){let X=O[J],Q=y(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,B+H,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,S,x,A){let E=T.value,C=S+"_"+x;if(A[C]===void 0)return typeof E=="number"||typeof E=="boolean"?A[C]=E:A[C]=E.clone(),!0;{let I=A[C];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return A[C]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(T){let S=T.uniforms,x=0,A=16;for(let C=0,I=S.length;C<I;C++){let b=Array.isArray(S[C])?S[C]:[S[C]];for(let v=0,R=b.length;v<R;v++){let B=b[v],O=Array.isArray(B.value)?B.value:[B.value];for(let H=0,J=O.length;H<J;H++){let X=O[H],Q=y(X),G=x%A,nt=G%Q.boundary,ct=G+nt;x+=nt,ct!==0&&A-ct<Q.storage&&(x+=A-ct),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=Q.storage}}}let E=x%A;return E>0&&(x+=A-E),T.__size=x,T.__cache={},this}function y(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function u(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var er=class{constructor(t={}){let{canvas:e=$c(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,u=null,T=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=An,this.toneMappingExposure=1;let x=this,A=!1,E=0,C=0,I=null,b=-1,v=null,R=new re,B=new re,O=null,H=new Yt(0),J=0,X=e.width,Q=e.height,G=1,nt=null,ct=null,vt=new re(0,0,X,Q),Lt=new re(0,0,X,Q),Wt=!1,q=new Ks,j=!1,mt=!1,V=new ae,ut=new ae,Mt=new L,Ct=new re,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Kt(){return I===null?G:1}let N=n;function _e(M,D){return e.getContext(M,D)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),N===null){let D="webgl2";if(N=_e(D,M),N===null)throw _e(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Bt,zt,St,Qt,wt,w,_,F,$,K,Y,dt,it,ht,kt,tt,ft,Tt,Rt,pt,Vt,Ft,jt,P;function rt(){Bt=new o1(N),Bt.init(),Ft=new zf(N,Bt),zt=new t1(N,Bt,t,Ft),St=new Ff(N,Bt),zt.reverseDepthBuffer&&d&&St.buffers.depth.setReversed(!0),Qt=new c1(N),wt=new bf,w=new Bf(N,Bt,St,wt,zt,Ft,Qt),_=new n1(x),F=new r1(x),$=new gh(N),jt=new Qd(N,$),K=new a1(N,$,Qt,jt),Y=new u1(N,K,$,Qt),Rt=new h1(N,zt,w),tt=new e1(wt),dt=new Sf(x,_,F,Bt,zt,jt,tt),it=new Wf(x,wt),ht=new Ef,kt=new Pf(Bt),Tt=new Kd(x,_,F,St,Y,p,l),ft=new Uf(x,Y,zt),P=new Xf(N,Qt,zt,St),pt=new jd(N,Bt,Qt),Vt=new l1(N,Bt,Qt),Qt.programs=dt.programs,x.capabilities=zt,x.extensions=Bt,x.properties=wt,x.renderLists=ht,x.shadowMap=ft,x.state=St,x.info=Qt}rt();let W=new na(x,N);this.xr=W,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=Bt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Bt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize(X,Q,!1))},this.getSize=function(M){return M.set(X,Q)},this.setSize=function(M,D,z=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=M,Q=D,e.width=Math.floor(M*G),e.height=Math.floor(D*G),z===!0&&(e.style.width=M+"px",e.style.height=D+"px"),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(X*G,Q*G).floor()},this.setDrawingBufferSize=function(M,D,z){X=M,Q=D,G=z,e.width=Math.floor(M*z),e.height=Math.floor(D*z),this.setViewport(0,0,M,D)},this.getCurrentViewport=function(M){return M.copy(R)},this.getViewport=function(M){return M.copy(vt)},this.setViewport=function(M,D,z,k){M.isVector4?vt.set(M.x,M.y,M.z,M.w):vt.set(M,D,z,k),St.viewport(R.copy(vt).multiplyScalar(G).round())},this.getScissor=function(M){return M.copy(Lt)},this.setScissor=function(M,D,z,k){M.isVector4?Lt.set(M.x,M.y,M.z,M.w):Lt.set(M,D,z,k),St.scissor(B.copy(Lt).multiplyScalar(G).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(M){St.setScissorTest(Wt=M)},this.setOpaqueSort=function(M){nt=M},this.setTransparentSort=function(M){ct=M},this.getClearColor=function(M){return M.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(M=!0,D=!0,z=!0){let k=0;if(M){let U=!1;if(I!==null){let et=I.texture.format;U=et===Ta||et===Ea||et===wa}if(U){let et=I.texture.type,at=et===hn||et===Zn||et===ji||et===Ai||et===Sa||et===ba,gt=Tt.getClearColor(),_t=Tt.getClearAlpha(),It=gt.r,Ut=gt.g,xt=gt.b;at?(g[0]=It,g[1]=Ut,g[2]=xt,g[3]=_t,N.clearBufferuiv(N.COLOR,0,g)):(y[0]=It,y[1]=Ut,y[2]=xt,y[3]=_t,N.clearBufferiv(N.COLOR,0,y))}else k|=N.COLOR_BUFFER_BIT}D&&(k|=N.DEPTH_BUFFER_BIT),z&&(k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),ht.dispose(),kt.dispose(),wt.dispose(),_.dispose(),F.dispose(),Y.dispose(),jt.dispose(),P.dispose(),dt.dispose(),W.dispose(),W.removeEventListener("sessionstart",qa),W.removeEventListener("sessionend",Ya),Fn.stop()};function Z(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let M=Qt.autoReset,D=ft.enabled,z=ft.autoUpdate,k=ft.needsUpdate,U=ft.type;rt(),Qt.autoReset=M,ft.enabled=D,ft.autoUpdate=z,ft.needsUpdate=k,ft.type=U}function ot(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Dt(M){let D=M.target;D.removeEventListener("dispose",Dt),se(D)}function se(M){de(M),wt.remove(M)}function de(M){let D=wt.get(M).programs;D!==void 0&&(D.forEach(function(z){dt.releaseProgram(z)}),M.isShaderMaterial&&dt.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,z,k,U,et){D===null&&(D=$t);let at=U.isMesh&&U.matrixWorld.determinant()<0,gt=ql(M,D,z,k,U);St.setMaterial(k,at);let _t=z.index,It=1;if(k.wireframe===!0){if(_t=K.getWireframeAttribute(z),_t===void 0)return;It=2}let Ut=z.drawRange,xt=z.attributes.position,Gt=Ut.start*It,te=(Ut.start+Ut.count)*It;et!==null&&(Gt=Math.max(Gt,et.start*It),te=Math.min(te,(et.start+et.count)*It)),_t!==null?(Gt=Math.max(Gt,0),te=Math.min(te,_t.count)):xt!=null&&(Gt=Math.max(Gt,0),te=Math.min(te,xt.count));let ee=te-Gt;if(ee<0||ee===1/0)return;jt.setup(U,k,gt,z,_t);let Se,Xt=pt;if(_t!==null&&(Se=$.get(_t),Xt=Vt,Xt.setIndex(Se)),U.isMesh)k.wireframe===!0?(St.setLineWidth(k.wireframeLinewidth*Kt()),Xt.setMode(N.LINES)):Xt.setMode(N.TRIANGLES);else if(U.isLine){let yt=k.linewidth;yt===void 0&&(yt=1),St.setLineWidth(yt*Kt()),U.isLineSegments?Xt.setMode(N.LINES):U.isLineLoop?Xt.setMode(N.LINE_LOOP):Xt.setMode(N.LINE_STRIP)}else U.isPoints?Xt.setMode(N.POINTS):U.isSprite&&Xt.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Xt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Xt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let yt=U._multiDrawStarts,Ke=U._multiDrawCounts,qt=U._multiDrawCount,Ne=_t?$.get(_t).bytesPerElement:1,si=wt.get(k).currentProgram.getUniforms();for(let Te=0;Te<qt;Te++)si.setValue(N,"_gl_DrawID",Te),Xt.render(yt[Te]/Ne,Ke[Te])}else if(U.isInstancedMesh)Xt.renderInstances(Gt,ee,U.count);else if(z.isInstancedBufferGeometry){let yt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ke=Math.min(z.instanceCount,yt);Xt.renderInstances(Gt,ee,Ke)}else Xt.render(Gt,ee)};function Zt(M,D,z){M.transparent===!0&&M.side===ze&&M.forceSinglePass===!1?(M.side=we,M.needsUpdate=!0,us(M,D,z),M.side=Cn,M.needsUpdate=!0,us(M,D,z),M.side=ze):us(M,D,z)}this.compile=function(M,D,z=null){z===null&&(z=M),u=kt.get(z),u.init(D),S.push(u),z.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),M!==z&&M.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),u.setupLights();let k=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let et=U.material;if(et)if(Array.isArray(et))for(let at=0;at<et.length;at++){let gt=et[at];Zt(gt,z,U),k.add(gt)}else Zt(et,z,U),k.add(et)}),S.pop(),u=null,k},this.compileAsync=function(M,D,z=null){let k=this.compile(M,D,z);return new Promise(U=>{function et(){if(k.forEach(function(at){wt.get(at).currentProgram.isReady()&&k.delete(at)}),k.size===0){U(M);return}setTimeout(et,10)}Bt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Ue=null;function Je(M){Ue&&Ue(M)}function qa(){Fn.stop()}function Ya(){Fn.start()}let Fn=new bl;Fn.setAnimationLoop(Je),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(M){Ue=M,W.setAnimationLoop(M),M===null?Fn.stop():Fn.start()},W.addEventListener("sessionstart",qa),W.addEventListener("sessionend",Ya),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(D),D=W.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,D,I),u=kt.get(M,S.length),u.init(D),S.push(u),ut.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),q.setFromProjectionMatrix(ut),mt=this.localClippingEnabled,j=tt.init(this.clippingPlanes,mt),m=ht.get(M,T.length),m.init(),T.push(m),W.enabled===!0&&W.isPresenting===!0){let et=x.xr.getDepthSensingMesh();et!==null&&_r(et,D,-1/0,x.sortObjects)}_r(M,D,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(nt,ct),Pt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Pt&&Tt.addToRenderList(m,M),this.info.render.frame++,j===!0&&tt.beginShadows();let z=u.state.shadowsArray;ft.render(z,M,D),j===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,U=m.transmissive;if(u.setupLights(),D.isArrayCamera){let et=D.cameras;if(U.length>0)for(let at=0,gt=et.length;at<gt;at++){let _t=et[at];Za(k,U,M,_t)}Pt&&Tt.render(M);for(let at=0,gt=et.length;at<gt;at++){let _t=et[at];$a(m,M,_t,_t.viewport)}}else U.length>0&&Za(k,U,M,D),Pt&&Tt.render(M),$a(m,M,D);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),M.isScene===!0&&M.onAfterRender(x,M,D),jt.resetDefaultState(),b=-1,v=null,S.pop(),S.length>0?(u=S[S.length-1],j===!0&&tt.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function _r(M,D,z,k){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)u.pushLight(M),M.castShadow&&u.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||q.intersectsSprite(M)){k&&Ct.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ut);let at=Y.update(M),gt=M.material;gt.visible&&m.push(M,at,gt,z,Ct.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||q.intersectsObject(M))){let at=Y.update(M),gt=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ct.copy(M.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Ct.copy(at.boundingSphere.center)),Ct.applyMatrix4(M.matrixWorld).applyMatrix4(ut)),Array.isArray(gt)){let _t=at.groups;for(let It=0,Ut=_t.length;It<Ut;It++){let xt=_t[It],Gt=gt[xt.materialIndex];Gt&&Gt.visible&&m.push(M,at,Gt,z,Ct.z,xt)}}else gt.visible&&m.push(M,at,gt,z,Ct.z,null)}}let et=M.children;for(let at=0,gt=et.length;at<gt;at++)_r(et[at],D,z,k)}function $a(M,D,z,k){let U=M.opaque,et=M.transmissive,at=M.transparent;u.setupLightsView(z),j===!0&&tt.setGlobalState(x.clippingPlanes,z),k&&St.viewport(R.copy(k)),U.length>0&&hs(U,D,z),et.length>0&&hs(et,D,z),at.length>0&&hs(at,D,z),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Za(M,D,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[k.id]===void 0&&(u.state.transmissionRenderTarget[k.id]=new un(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?ss:hn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace}));let et=u.state.transmissionRenderTarget[k.id],at=k.viewport||R;et.setSize(at.z,at.w);let gt=x.getRenderTarget();x.setRenderTarget(et),x.getClearColor(H),J=x.getClearAlpha(),J<1&&x.setClearColor(16777215,.5),x.clear(),Pt&&Tt.render(z);let _t=x.toneMapping;x.toneMapping=An;let It=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),u.setupLightsView(k),j===!0&&tt.setGlobalState(x.clippingPlanes,k),hs(M,z,k),w.updateMultisampleRenderTarget(et),w.updateRenderTargetMipmap(et),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let xt=0,Gt=D.length;xt<Gt;xt++){let te=D[xt],ee=te.object,Se=te.geometry,Xt=te.material,yt=te.group;if(Xt.side===ze&&ee.layers.test(k.layers)){let Ke=Xt.side;Xt.side=we,Xt.needsUpdate=!0,Ja(ee,z,k,Se,Xt,yt),Xt.side=Ke,Xt.needsUpdate=!0,Ut=!0}}Ut===!0&&(w.updateMultisampleRenderTarget(et),w.updateRenderTargetMipmap(et))}x.setRenderTarget(gt),x.setClearColor(H,J),It!==void 0&&(k.viewport=It),x.toneMapping=_t}function hs(M,D,z){let k=D.isScene===!0?D.overrideMaterial:null;for(let U=0,et=M.length;U<et;U++){let at=M[U],gt=at.object,_t=at.geometry,It=k===null?at.material:k,Ut=at.group;gt.layers.test(z.layers)&&Ja(gt,D,z,_t,It,Ut)}}function Ja(M,D,z,k,U,et){M.onBeforeRender(x,D,z,k,U,et),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(x,D,z,k,M,et),U.transparent===!0&&U.side===ze&&U.forceSinglePass===!1?(U.side=we,U.needsUpdate=!0,x.renderBufferDirect(z,D,k,U,M,et),U.side=Cn,U.needsUpdate=!0,x.renderBufferDirect(z,D,k,U,M,et),U.side=ze):x.renderBufferDirect(z,D,k,U,M,et),M.onAfterRender(x,D,z,k,U,et)}function us(M,D,z){D.isScene!==!0&&(D=$t);let k=wt.get(M),U=u.state.lights,et=u.state.shadowsArray,at=U.state.version,gt=dt.getParameters(M,U.state,et,D,z),_t=dt.getProgramCacheKey(gt),It=k.programs;k.environment=M.isMeshStandardMaterial?D.environment:null,k.fog=D.fog,k.envMap=(M.isMeshStandardMaterial?F:_).get(M.envMap||k.environment),k.envMapRotation=k.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,It===void 0&&(M.addEventListener("dispose",Dt),It=new Map,k.programs=It);let Ut=It.get(_t);if(Ut!==void 0){if(k.currentProgram===Ut&&k.lightsStateVersion===at)return Qa(M,gt),Ut}else gt.uniforms=dt.getUniforms(M),M.onBeforeCompile(gt,x),Ut=dt.acquireProgram(gt,_t),It.set(_t,Ut),k.uniforms=gt.uniforms;let xt=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(xt.clippingPlanes=tt.uniform),Qa(M,gt),k.needsLights=$l(M),k.lightsStateVersion=at,k.needsLights&&(xt.ambientLightColor.value=U.state.ambient,xt.lightProbe.value=U.state.probe,xt.directionalLights.value=U.state.directional,xt.directionalLightShadows.value=U.state.directionalShadow,xt.spotLights.value=U.state.spot,xt.spotLightShadows.value=U.state.spotShadow,xt.rectAreaLights.value=U.state.rectArea,xt.ltc_1.value=U.state.rectAreaLTC1,xt.ltc_2.value=U.state.rectAreaLTC2,xt.pointLights.value=U.state.point,xt.pointLightShadows.value=U.state.pointShadow,xt.hemisphereLights.value=U.state.hemi,xt.directionalShadowMap.value=U.state.directionalShadowMap,xt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,xt.spotShadowMap.value=U.state.spotShadowMap,xt.spotLightMatrix.value=U.state.spotLightMatrix,xt.spotLightMap.value=U.state.spotLightMap,xt.pointShadowMap.value=U.state.pointShadowMap,xt.pointShadowMatrix.value=U.state.pointShadowMatrix),k.currentProgram=Ut,k.uniformsList=null,Ut}function Ka(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=bi.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function Qa(M,D){let z=wt.get(M);z.outputColorSpace=D.outputColorSpace,z.batching=D.batching,z.batchingColor=D.batchingColor,z.instancing=D.instancing,z.instancingColor=D.instancingColor,z.instancingMorph=D.instancingMorph,z.skinning=D.skinning,z.morphTargets=D.morphTargets,z.morphNormals=D.morphNormals,z.morphColors=D.morphColors,z.morphTargetsCount=D.morphTargetsCount,z.numClippingPlanes=D.numClippingPlanes,z.numIntersection=D.numClipIntersection,z.vertexAlphas=D.vertexAlphas,z.vertexTangents=D.vertexTangents,z.toneMapping=D.toneMapping}function ql(M,D,z,k,U){D.isScene!==!0&&(D=$t),w.resetTextureUnits();let et=D.fog,at=k.isMeshStandardMaterial?D.environment:null,gt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Di,_t=(k.isMeshStandardMaterial?F:_).get(k.envMap||at),It=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ut=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),xt=!!z.morphAttributes.position,Gt=!!z.morphAttributes.normal,te=!!z.morphAttributes.color,ee=An;k.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ee=x.toneMapping);let Se=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Xt=Se!==void 0?Se.length:0,yt=wt.get(k),Ke=u.state.lights;if(j===!0&&(mt===!0||M!==v)){let Ie=M===v&&k.id===b;tt.setState(k,M,Ie)}let qt=!1;k.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==Ke.state.version||yt.outputColorSpace!==gt||U.isBatchedMesh&&yt.batching===!1||!U.isBatchedMesh&&yt.batching===!0||U.isBatchedMesh&&yt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&yt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&yt.instancing===!1||!U.isInstancedMesh&&yt.instancing===!0||U.isSkinnedMesh&&yt.skinning===!1||!U.isSkinnedMesh&&yt.skinning===!0||U.isInstancedMesh&&yt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&yt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&yt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&yt.instancingMorph===!1&&U.morphTexture!==null||yt.envMap!==_t||k.fog===!0&&yt.fog!==et||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==tt.numPlanes||yt.numIntersection!==tt.numIntersection)||yt.vertexAlphas!==It||yt.vertexTangents!==Ut||yt.morphTargets!==xt||yt.morphNormals!==Gt||yt.morphColors!==te||yt.toneMapping!==ee||yt.morphTargetsCount!==Xt)&&(qt=!0):(qt=!0,yt.__version=k.version);let Ne=yt.currentProgram;qt===!0&&(Ne=us(k,D,U));let si=!1,Te=!1,Vi=!1,ne=Ne.getUniforms(),qe=yt.uniforms;if(St.useProgram(Ne.program)&&(si=!0,Te=!0,Vi=!0),k.id!==b&&(b=k.id,Te=!0),si||v!==M){St.buffers.depth.getReversed()?(V.copy(M.projectionMatrix),Jc(V),Kc(V),ne.setValue(N,"projectionMatrix",V)):ne.setValue(N,"projectionMatrix",M.projectionMatrix),ne.setValue(N,"viewMatrix",M.matrixWorldInverse);let gn=ne.map.cameraPosition;gn!==void 0&&gn.setValue(N,Mt.setFromMatrixPosition(M.matrixWorld)),zt.logarithmicDepthBuffer&&ne.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ne.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,Te=!0,Vi=!0)}if(U.isSkinnedMesh){ne.setOptional(N,U,"bindMatrix"),ne.setOptional(N,U,"bindMatrixInverse");let Ie=U.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ne.setValue(N,"boneTexture",Ie.boneTexture,w))}U.isBatchedMesh&&(ne.setOptional(N,U,"batchingTexture"),ne.setValue(N,"batchingTexture",U._matricesTexture,w),ne.setOptional(N,U,"batchingIdTexture"),ne.setValue(N,"batchingIdTexture",U._indirectTexture,w),ne.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&ne.setValue(N,"batchingColorTexture",U._colorsTexture,w));let Hi=z.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&Rt.update(U,z,Ne),(Te||yt.receiveShadow!==U.receiveShadow)&&(yt.receiveShadow=U.receiveShadow,ne.setValue(N,"receiveShadow",U.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(qe.envMap.value=_t,qe.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&D.environment!==null&&(qe.envMapIntensity.value=D.environmentIntensity),Te&&(ne.setValue(N,"toneMappingExposure",x.toneMappingExposure),yt.needsLights&&Yl(qe,Vi),et&&k.fog===!0&&it.refreshFogUniforms(qe,et),it.refreshMaterialUniforms(qe,k,G,Q,u.state.transmissionRenderTarget[M.id]),bi.upload(N,Ka(yt),qe,w)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(bi.upload(N,Ka(yt),qe,w),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ne.setValue(N,"center",U.center),ne.setValue(N,"modelViewMatrix",U.modelViewMatrix),ne.setValue(N,"normalMatrix",U.normalMatrix),ne.setValue(N,"modelMatrix",U.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Ie=k.uniformsGroups;for(let gn=0,_n=Ie.length;gn<_n;gn++){let ja=Ie[gn];P.update(ja,Ne),P.bind(ja,Ne)}}return Ne}function Yl(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function $l(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(M,D,z){wt.get(M.texture).__webglTexture=D,wt.get(M.depthTexture).__webglTexture=z;let k=wt.get(M);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=z===void 0,k.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,D){let z=wt.get(M);z.__webglFramebuffer=D,z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,z=0){I=M,E=D,C=z;let k=!0,U=null,et=!1,at=!1;if(M){let _t=wt.get(M);if(_t.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(N.FRAMEBUFFER,null),k=!1;else if(_t.__webglFramebuffer===void 0)w.setupRenderTarget(M);else if(_t.__hasExternalTextures)w.rebindTextures(M,wt.get(M.texture).__webglTexture,wt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let xt=M.depthTexture;if(_t.__boundDepthTexture!==xt){if(xt!==null&&wt.has(xt)&&(M.width!==xt.image.width||M.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(M)}}let It=M.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(at=!0);let Ut=wt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ut[D])?U=Ut[D][z]:U=Ut[D],et=!0):M.samples>0&&w.useMultisampledRTT(M)===!1?U=wt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ut)?U=Ut[z]:U=Ut,R.copy(M.viewport),B.copy(M.scissor),O=M.scissorTest}else R.copy(vt).multiplyScalar(G).floor(),B.copy(Lt).multiplyScalar(G).floor(),O=Wt;if(St.bindFramebuffer(N.FRAMEBUFFER,U)&&k&&St.drawBuffers(M,U),St.viewport(R),St.scissor(B),St.setScissorTest(O),et){let _t=wt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,_t.__webglTexture,z)}else if(at){let _t=wt.get(M.texture),It=D||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.__webglTexture,z||0,It)}b=-1},this.readRenderTargetPixels=function(M,D,z,k,U,et,at){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=wt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&at!==void 0&&(gt=gt[at]),gt){St.bindFramebuffer(N.FRAMEBUFFER,gt);try{let _t=M.texture,It=_t.format,Ut=_t.type;if(!zt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-k&&z>=0&&z<=M.height-U&&N.readPixels(D,z,k,U,Ft.convert(It),Ft.convert(Ut),et)}finally{let _t=I!==null?wt.get(I).__webglFramebuffer:null;St.bindFramebuffer(N.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(M,D,z,k,U,et,at){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=wt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&at!==void 0&&(gt=gt[at]),gt){let _t=M.texture,It=_t.format,Ut=_t.type;if(!zt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=M.width-k&&z>=0&&z<=M.height-U){St.bindFramebuffer(N.FRAMEBUFFER,gt);let xt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.bufferData(N.PIXEL_PACK_BUFFER,et.byteLength,N.STREAM_READ),N.readPixels(D,z,k,U,Ft.convert(It),Ft.convert(Ut),0);let Gt=I!==null?wt.get(I).__webglFramebuffer:null;St.bindFramebuffer(N.FRAMEBUFFER,Gt);let te=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Zc(N,te,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,et),N.deleteBuffer(xt),N.deleteSync(te),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,D=null,z=0){M.isTexture!==!0&&($i("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,M=arguments[1]);let k=Math.pow(2,-z),U=Math.floor(M.image.width*k),et=Math.floor(M.image.height*k),at=D!==null?D.x:0,gt=D!==null?D.y:0;w.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,z,0,0,at,gt,U,et),St.unbindTexture()},this.copyTextureToTexture=function(M,D,z=null,k=null,U=0){M.isTexture!==!0&&($i("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,M=arguments[1],D=arguments[2],U=arguments[3]||0,z=null);let et,at,gt,_t,It,Ut,xt,Gt,te,ee=M.isCompressedTexture?M.mipmaps[U]:M.image;z!==null?(et=z.max.x-z.min.x,at=z.max.y-z.min.y,gt=z.isBox3?z.max.z-z.min.z:1,_t=z.min.x,It=z.min.y,Ut=z.isBox3?z.min.z:0):(et=ee.width,at=ee.height,gt=ee.depth||1,_t=0,It=0,Ut=0),k!==null?(xt=k.x,Gt=k.y,te=k.z):(xt=0,Gt=0,te=0);let Se=Ft.convert(D.format),Xt=Ft.convert(D.type),yt;D.isData3DTexture?(w.setTexture3D(D,0),yt=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(w.setTexture2DArray(D,0),yt=N.TEXTURE_2D_ARRAY):(w.setTexture2D(D,0),yt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let Ke=N.getParameter(N.UNPACK_ROW_LENGTH),qt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ne=N.getParameter(N.UNPACK_SKIP_PIXELS),si=N.getParameter(N.UNPACK_SKIP_ROWS),Te=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ee.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ee.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_t),N.pixelStorei(N.UNPACK_SKIP_ROWS,It),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ut);let Vi=M.isDataArrayTexture||M.isData3DTexture,ne=D.isDataArrayTexture||D.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let qe=wt.get(M),Hi=wt.get(D),Ie=wt.get(qe.__renderTarget),gn=wt.get(Hi.__renderTarget);St.bindFramebuffer(N.READ_FRAMEBUFFER,Ie.__webglFramebuffer),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let _n=0;_n<gt;_n++)Vi&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(M).__webglTexture,U,Ut+_n),M.isDepthTexture?(ne&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(D).__webglTexture,U,te+_n),N.blitFramebuffer(_t,It,et,at,xt,Gt,et,at,N.DEPTH_BUFFER_BIT,N.NEAREST)):ne?N.copyTexSubImage3D(yt,U,xt,Gt,te+_n,_t,It,et,at):N.copyTexSubImage2D(yt,U,xt,Gt,te+_n,_t,It,et,at);St.bindFramebuffer(N.READ_FRAMEBUFFER,null),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ne?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(yt,U,xt,Gt,te,et,at,gt,Se,Xt,ee.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(yt,U,xt,Gt,te,et,at,gt,Se,ee.data):N.texSubImage3D(yt,U,xt,Gt,te,et,at,gt,Se,Xt,ee):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,xt,Gt,et,at,Se,Xt,ee.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,xt,Gt,ee.width,ee.height,Se,ee.data):N.texSubImage2D(N.TEXTURE_2D,U,xt,Gt,et,at,Se,Xt,ee);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ke),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,qt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ne),N.pixelStorei(N.UNPACK_SKIP_ROWS,si),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Te),U===0&&D.generateMipmaps&&N.generateMipmap(yt),St.unbindTexture()},this.copyTextureToTexture3D=function(M,D,z=null,k=null,U=0){return M.isTexture!==!0&&($i("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,k=arguments[1]||null,M=arguments[2],D=arguments[3],U=arguments[4]||0),$i('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,D,z,k,U)},this.initRenderTarget=function(M){wt.get(M).__webglFramebuffer===void 0&&w.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?w.setTextureCube(M,0):M.isData3DTexture?w.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?w.setTexture2DArray(M,0):w.setTexture2D(M,0),St.unbindTexture()},this.resetState=function(){E=0,C=0,I=null,St.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}};var nr=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ns=class extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var We=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new At:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],o=[],a=new L,l=new ae;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(me(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(me(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ir=class extends We{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ia=class extends ir{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ca(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ds=new L,$r=new Ca,Zr=new Ca,Jr=new Ca,sa=class extends We{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ds.subVectors(s[0],s[1]).add(s[0]),c=Ds);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ds.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ds),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),$r.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,y,m),Zr.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,y,m),Jr.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&($r.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Zr.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Jr.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set($r.calc(l),Zr.calc(l),Jr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function qf(i,t){let e=1-i;return e*e*t}function Yf(i,t){return 2*(1-i)*i*t}function $f(i,t){return i*i*t}function Ki(i,t,e,n){return qf(i,t)+Yf(i,e)+$f(i,n)}function Zf(i,t){let e=1-i;return e*e*e*t}function Jf(i,t){let e=1-i;return 3*e*e*i*t}function Kf(i,t){return 3*(1-i)*i*i*t}function Qf(i,t){return i*i*i*t}function Qi(i,t,e,n,s){return Zf(i,t)+Jf(i,e)+Kf(i,n)+Qf(i,s)}var ra=class extends We{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qi(t,s.x,r.x,o.x,a.x),Qi(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends We{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qi(t,s.x,r.x,o.x,a.x),Qi(t,s.y,r.y,o.y,a.y),Qi(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends We{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends We{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends We{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ki(t,s.x,r.x,o.x),Ki(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pi=class extends We{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ki(t,s.x,r.x,o.x),Ki(t,s.y,r.y,o.y),Ki(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends We{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(sl(a,l.x,c.x,h.x,f.x),sl(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},jf=Object.freeze({__proto__:null,ArcCurve:ia,CatmullRomCurve3:sa,CubicBezierCurve:ra,CubicBezierCurve3:oa,EllipseCurve:ir,LineCurve:aa,LineCurve3:la,QuadraticBezierCurve:ca,QuadraticBezierCurve3:Pi,SplineCurve:ha});var sr=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],g=0,y=[],m=n/2,u=0;T(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(p,2));function T(){let x=new L,A=new L,E=0,C=(e-t)/n;for(let I=0;I<=r;I++){let b=[],v=I/r,R=v*(e-t)+t;for(let B=0;B<=s;B++){let O=B/s,H=O*l+a,J=Math.sin(H),X=Math.cos(H);A.x=R*J,A.y=-v*n+m,A.z=R*X,f.push(A.x,A.y,A.z),x.set(J,C,X).normalize(),d.push(x.x,x.y,x.z),p.push(O,1-v),b.push(g++)}y.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let v=y[b][I],R=y[b+1][I],B=y[b+1][I+1],O=y[b][I+1];(t>0||b!==0)&&(h.push(v,R,O),E+=3),(e>0||b!==r-1)&&(h.push(R,B,O),E+=3)}c.addGroup(u,E,0),u+=E}function S(x){let A=g,E=new At,C=new L,I=0,b=x===!0?t:e,v=x===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;let R=g;for(let B=0;B<=s;B++){let H=B/s*l+a,J=Math.cos(H),X=Math.sin(H);C.x=b*X,C.y=m*v,C.z=b*J,f.push(C.x,C.y,C.z),d.push(0,v,0),E.x=J*.5+.5,E.y=X*.5*v+.5,p.push(E.x,E.y),g++}for(let B=0;B<s;B++){let O=A+B,H=R+B;x===!0?h.push(H,H+1,O):h.push(H+1,H,O),I+=3}c.addGroup(u,I,x===!0?1:2),u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var is=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new L,d=new L,p=[],g=[],y=[],m=[];for(let u=0;u<=n;u++){let T=[],S=u/n,x=0;u===0&&o===0?x=.5/e:u===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let E=A/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+S*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),m.push(E+x,1-S),T.push(c++)}h.push(T)}for(let u=0;u<n;u++)for(let T=0;T<e;T++){let S=h[u][T+1],x=h[u][T],A=h[u+1][T],E=h[u+1][T+1];(u!==0||o>0)&&p.push(S,x,E),(u!==n-1||l<Math.PI)&&p.push(x,A,E)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(y,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var rr=class i extends Ge{constructor(t=new Pi(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new At,h=new L,f=[],d=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(p,2));function y(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),T(),u()}function m(S){h=t.getPointAt(S/e,h);let x=o.normals[S],A=o.binormals[S];for(let E=0;E<=s;E++){let C=E/s*Math.PI*2,I=Math.sin(C),b=-Math.cos(C);l.x=b*x.x+I*A.x,l.y=b*x.y+I*A.y,l.z=b*x.z+I*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function u(){for(let S=1;S<=e;S++)for(let x=1;x<=s;x++){let A=(s+1)*(S-1)+(x-1),E=(s+1)*S+(x-1),C=(s+1)*S+x,I=(s+1)*(S-1)+x;g.push(A,E,I),g.push(E,C,I)}}function T(){for(let S=0;S<=e;S++)for(let x=0;x<=s;x++)c.x=S/e,c.y=x/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new jf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Us(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ua=class extends Li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:l0,endingEnd:l0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case c0:r=t,a=2*e-n;break;case h0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case c0:o=t,l=2*n-e;break;case h0:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,u=-d*m+2*d*y-d*g,T=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*y+.5*g,x=p*m-p*y;for(let A=0;A!==a;++A)r[A]=u*o[h+A]+T*o[c+A]+S*o[l+A]+x*o[f+A];return r}},da=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},fa=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ua(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ks:e=this.InterpolantFactoryMethodDiscrete;break;case Oo:e=this.InterpolantFactoryMethodLinear;break;case vr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return Oo;case this.InterpolantFactoryMethodSmooth:return vr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&tp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[d+g]||y!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=Oo;var Kn=class extends Xe{constructor(t,e,n){super(t,e,n)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=ks;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends Xe{};pa.prototype.ValueTypeName="color";var ma=class extends Xe{};ma.prototype.ValueTypeName="number";var ga=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)In.slerpFlat(r,0,o,c-a,o,c,l);return r}},or=class extends Xe{InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}};or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Xe{constructor(t,e,n){super(t,e,n)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=ks;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Xe{};_a.prototype.ValueTypeName="vector";var xa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},ep=new xa,va=class{constructor(t){this.manager=t!==void 0?t:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};va.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends Ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ra="\\[\\]\\.:\\/",np=new RegExp("["+Ra+"]","g"),Ia="[^"+Ra+"]",ip="[^"+Ra.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",Ia),rp=/(WCOD+)?/.source.replace("WCOD",ip),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ia),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ia),lp=new RegExp("^"+sp+rp+op+ap+"$"),cp=["material","materials","bones","map"],ya=class{constructor(t,e,n){let s=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(np,"")}static parseTrackName(t){let e=lp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=ya;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var os={full:[8296,-4193,0,8272,-7439,0,8259,-2187,0,8214,-8679,0,8202,-3427,0,8181,-6673,0,8168,-1421,0,8148,-4667,0,8129,-7913,0,8117,-2661,0,8098,-5907,0,8080,-9153,0,8069,-3901,0,8051,-7147,0,8040,-1894,0,8023,-5141,0,8006,-8387,0,7995,-3134,0,7985,2118,0,7979,-6380,0,7952,-4374,0,7949,9377,0,7936,-7620,0,7927,-2368,0,7911,-5614,0,7896,-8860,0,7887,-3608,0,7884,10143,0,7878,1644,0,7872,-6854,0,7857,-10100,0,7848,-4848,0,7833,-8094,0,7824,-2842,0,7810,-6088,0,7788,-4082,0,7765,-2075,0,7752,-5321,0,7738,-8568,0,7730,-3315,0,7727,10436,0,7725,-11814,0,7717,-6561,0,7696,-4555,0,7683,-7801,0,7675,-2549,0,7662,-5795,0,7642,-3789,0,7640,9962,0,7627,6716,0,7610,-5029,0,7600,13974,0,7591,-3023,0,7588,10728,0,7586,-11521,0,7560,-4262,0,7557,9488,0,7545,6242,0,7541,-2256,0,7536,-10755,0,7529,-5502,0,7518,-8748,0,7511,-3496,0,7508,10255,0,7481,-4736,0,7479,9015,0,7468,5769,0,7463,-2730,0,7461,11021,0,7459,-11228,0,7435,-3970,0,7433,9781,0,7407,-5210,0,7390,-3203,0,7388,10547,0,7386,-11702,0,7362,-4443,0,7360,9307,0,7346,-2437,0,7344,11314,0,7334,8068,0,7319,-3677,0,7317,10074,0,7315,-12175,0,7301,12080,0,7293,-4917,0,7291,8834,0,7283,-8163,0,7281,5588,0,7277,-2911,0,7275,10840,0,7259,12846,0,7257,-9403,0,7251,-4151,0,7250,9600,0,7234,11606,0,7232,-10643,0,7226,-5391,0,7224,8360,0,7217,-8637,0,7211,-3384,0,7209,10366,0,7207,-11883,0,7199,7120,0,7194,12373,0,7192,-9877,0,7186,-4624,0,7184,9127,0,7179,14379,0,7177,-7870,0,7171,-2618,0,7169,11133,0,7167,-11116,0,7160,7887,0,7147,-3858,0,7145,9893,0,7143,-12356,0,7130,11899,0,7123,-5098,0,7121,8653,0,7116,13905,0,7114,-8344,0,7112,5407,0,7108,-3092,0,7107,10659,0,7105,-11590,0,7098,7413,0,7092,12665,0,7090,-9584,0,7087,17918,0,7085,-4332,0,7083,9419,0,7078,14672,0,7076,-7578,0,7071,-2325,0,7069,11425,0,7067,-10824,0,7065,2927,0,7060,8179,0,7055,13432,0,7053,-8818,0,7048,-3565,0,7046,10186,0,7041,15438,0,7037,6939,0,7036,-15310,0,7032,12192,0,7025,-4805,0,7023,8946,0,7018,14198,0,7016,-8051,0,7011,-2799,0,7009,10952,0,7008,-11297,0,7006,2453,0,7001,7706,0,6999,-14543,0,6996,12958,0,6994,-9291,0,6989,-4039,0,6987,9712,0,6982,14964,0,6980,-7285,0,6977,-15783,0,6974,11718,0,6972,-10531,0,6970,3220,0,6967,-5279,0,6965,8472,0,6960,13724,0,6958,-8525,0,6953,-3273,0,6952,10478,0,6948,1980,0,6947,15731,0,6943,7232,0,6942,-15017,0,6938,12484,0,6937,-9765,0,6933,17737,0,6932,-4512,0,6930,9238,0,6928,-13011,0,6925,14491,0,6920,-16257,0,6917,11245,0,6915,-11005,0,6913,2746,0,6912,16497,0,6908,7998,0,6907,-14251,0,6903,13251,0,6897,-3746,0,6895,10005,0,6894,-12245,0,6890,15257,0,6889,-6992,0,6885,-15491,0,6882,12011,0,6881,-10238,0,6879,3512,0,6877,17263,0,6876,-4986,0,6874,8765,0,6872,-13484,0,6869,14017,0,6868,-8232,0,6863,-2980,0,6861,10771,0,6860,-11478,0,6858,2273,0,6856,16023,0,6853,7525,0,6851,-14724,0,6848,12777,0,6843,-17970,0,6842,-4220,0,6840,9531,0,6839,-12718,0,6836,14783,0,6832,6285,0,6831,-15964,0,6828,11537,0,6826,-10712,0,6824,3039,0,6823,16790,0,6820,8291,0,6818,-13958,0,6815,13543,0,6809,-3453,0,6807,10297,0,6805,-11952,0,6804,1799,0,6802,15550,0,6801,-6700,0,6799,7051,0,6798,-15198,0,6794,12304,0,6791,3805,0,6790,17556,0,6788,-4693,0,6787,9057,0,6785,-13192,0,6782,14310,0,6779,5811,0,6777,-16438,0,6774,11064,0,6773,-11186,0,6771,2565,0,6770,16316,0,6766,7818,0,6765,-14432,0,6762,13070,0,6760,-9179,0,6759,4571,0,6757,-17678,0,6756,-3927,0,6754,9824,0,6753,-12425,0,6750,15076,0,6748,-7173,0,6746,6578,0,6745,-15672,0,6742,11830,0,6740,-10419,0,6739,3332,0,6737,17082,0,6736,-5167,0,6734,8584,0,6733,-13665,0,6730,13836,0,6728,-8413,0,6727,5338,0,6722,10590,0,6721,-11659,0,6719,2092,0,6717,15842,0,6716,-6407,0,6713,-14905,0,6710,12596,0,6708,-9653,0,6707,4098,0,6705,17849,0,6704,-4401,0,6702,9350,0,6701,-12899,0,6698,14602,0,6695,6104,0,6693,-16145,0,6690,11356,0,6689,-10893,0,6687,2858,0,6686,16609,0,6683,8110,0,6681,-14139,0,6678,13363,0,6677,-8887,0,6675,4864,0,6674,-17385,0,6672,-3634,0,6671,10116,0,6669,-12133,0,6668,1618,0,6667,15369,0,6665,-6880,0,6664,6870,0,6662,-15379,0,6659,12123,0,6658,-10127,0,6656,3624,0,6655,17375,0,6653,-4874,0,6652,8877,0,6650,-13373,0,6647,14129,0,6644,5630,0,6640,10883,0,6638,-11366,0,6637,2384,0,6636,16135,0,6633,7637,0,6631,-14613,0,6628,12889,0,6627,-9360,0,6624,-17859,0,6622,-4108,0,6621,9643,0,6619,-12606,0,6617,14895,0,6615,-7354,0,6614,6397,0,6612,-15852,0,6609,11649,0,6608,-10600,0,6606,3151,0,6605,16901,0,6604,-5348,0,6602,8403,0,6601,-13846,0,6598,13655,0,6595,5157,0,6593,-17092,0,6591,10409,0,6589,-11840,0,6588,1911,0,6586,15661,0,6583,7163,0,6582,-15086,0,6579,12415,0,6578,-9834,0,6575,17668,0,6573,-4582,0,6572,9169,0,6570,-13080,0,6568,14422,0,6565,5923,0,6563,-16326,0,6560,11175,0,6559,-11074,0,6558,2677,0,6556,16428,0,6553,7929,0,6552,-14320,0,6549,13182,0,6548,-9068,0,6546,4683,0,6545,-17566,0,6542,9936,0,6541,-12314,0,6539,1437,0,6538,15188,0,6536,-7061,0,6535,6689,0,6534,-15560,0,6532,-1809,0,6531,11942,0,6529,-10307,0,6528,3443,0,6527,17194,0,6525,-5055,0,6524,8696,0,6522,-13554,0,6520,13948,0,6517,5450,0,6513,10702,0,6511,-11547,0,6508,15954,0,6506,7456,0,6504,-14793,0,6501,12708,0,6500,-9541,0,6499,4210,0,6497,17960,0,6496,-4289,0,6494,9462,0,6493,-12787,0,6490,14714,0,6489,-7535,0,6488,6216,0,6486,-16033,0,6485,-2283,0,6483,11468,0,6482,-10781,0,6481,2970,0,6479,16721,0,6476,8222,0,6475,-14027,0,6472,13474,0,6471,-8775,0,6470,4976,0,6468,-17273,0,6465,10228,0,6464,-12021,0,6463,1730,0,6461,15481,0,6460,-6769,0,6459,6982,0,6457,-15267,0,6456,-1516,0,6454,12234,0,6453,-10015,0,6452,3736,0,6450,17487,0,6449,-4762,0,6448,8988,0,6446,-13261,0,6444,14241,0,6441,5742,0,6437,10995,0,6435,-11255,0,6434,2496,0,6433,16247,0,6430,7748,0,6429,-14501,0,6426,13001,0,6425,-9248,0,6423,4502,0,6419,9755,0,6418,-12495,0,6416,1256,0,6415,15007,0,6414,-7242,0,6412,6509,0,6411,-15741,0,6410,-1990,0,6408,11761,0,6407,-10488,0,6406,3262,0,6404,17013,0,6402,8515,0,6400,-13734,0,6398,13767,0,6396,-8482,0,6395,5269,0,6391,10521,0,6390,-11728,0,6388,2023,0,6387,15773,0,6384,7275,0,6383,-14974,0,6380,12527,0,6379,-9722,0,6378,4029,0,6376,17780,0,6375,-4470,0,6374,9281,0,6372,-12968,0,6370,14533,0,6367,6035,0,6363,11287,0,6362,-10962,0,6360,2789,0,6359,16540,0,6356,8041,0,6355,-14208,0,6352,13293,0,6350,4795,0,6346,10047,0,6345,-12202,0,6343,1549,0,6342,15300,0,6341,-6950,0,6339,6801,0,6338,-15448,0,6335,12054,0,6334,-10196,0,6333,3555,0,6331,17306,0,6330,-4943,0,6329,8807,0,6328,-13442,0,6325,14060,0,6322,5561,0,6318,10814,0,6317,-11436,0,6316,2315,0,6315,16066,0,6312,7568,0,6311,-14682,0,6308,12820,0,6307,-9429,0,6305,4321,0,6302,9574,0,6300,-12675,0,6299,1075,0,6298,14826,0,6295,6328,0,6294,-15922,0,6291,11580,0,6290,-10669,0,6289,3082,0,6287,16832,0,6285,8334,0,6283,-13915,0,6281,13586,0,6278,5088,0,6274,10340,0,6273,-11909,0,6271,15592,0,6268,7094,0,6267,-15155,0,6264,12346,0,6263,-9903,0,6262,3848,0,6260,17599,0,6259,-4651,0,6258,9100,0,6257,-13149,0,6255,602,0,6254,14352,0,6251,5854,0,6250,-16395,0,6248,11106,0,6246,-11143,0,6245,2608,0,6241,7860,0,6240,-14389,0,6237,13113,0,6235,4614,0,6231,9866,0,6230,-12383,0,6229,1368,0,6227,15119,0,6225,6620,0,6224,-15629,0,6221,11873,0,6220,-10377,0,6219,3374,0,6217,17125,0,6215,8627,0,6213,-13623,0,6211,13879,0,6208,5380,0,6205,10633,0,6203,-11616,0,6201,15885,0,6198,7387,0,6197,-14863,0,6195,12639,0,6193,-9610,0,6192,4141,0,6190,-4358,0,6188,9393,0,6187,-12856,0,6186,894,0,6185,14645,0,6183,-7604,0,6182,6147,0,6181,-16102,0,6178,11399,0,6177,-10850,0,6176,2901,0,6175,16651,0,6172,8153,0,6171,-14096,0,6169,13405,0,6166,4907,0,6162,10159,0,6161,-12090,0,6160,1661,0,6159,15411,0,6156,6913,0,6155,-15336,0,6153,12165,0,6151,-10084,0,6150,3667,0,6148,-4832,0,6146,8919,0,6145,-13330,0,6143,14172,0,6140,5673,0,6139,-16576,0,6137,10925,0,6135,-11324,0,6134,2427,0,6133,16178,0,6130,7679,0,6129,-14570,0,6127,12932,0,6124,4433,0,6121,9686,0,6119,-12564,0,6118,1187,0,6117,14938,0,6116,-7311,0,6115,6439,0,6113,-15810,0,6111,11692,0,6110,-10557,0,6108,3193,0,6107,16944,0,6105,8446,0,6104,-13804,0,6101,13698,0,6099,5200,0,6095,10452,0,6094,-11797,0,6089,7206,0,6088,-15043,0,6085,12458,0,6084,-9791,0,6083,3960,0,6081,-4539,0,6079,9212,0,6078,-13037,0,6077,714,0,6076,14464,0,6073,5966,0,6072,-16283,0,6070,11218,0,6069,-11031,0,6067,2720,0,6066,16471,0,6064,7972,0,6063,-14277,0,6060,13224,0,6058,4726,0,6054,9978,0,6053,-12271,0,6052,1480,0,6051,15231,0,6049,-7019,0,6048,6732,0,6047,-15517,0,6045,11984,0,6043,-10265,0,6042,3486,0,6039,8738,0,6038,-13511,0,6035,13991,0,6033,5492,0,6029,10745,0,6028,-11505,0,6027,2246,0,6023,7498,0,6020,12751,0,6019,-9498,0,6017,4252,0,6014,9505,0,6013,-12745,0,6011,1006,0,6010,14757,0,6009,-7492,0,6008,6259,0,6007,-15991,0,6004,11511,0,6003,-10738,0,6002,3012,0,5999,8265,0,5997,-13984,0,5995,13517,0,5993,5019,0,5989,10271,0,5988,-11978,0,5987,1773,0,5983,7025,0,5980,12277,0,5979,-9972,0,5977,3779,0,5974,9031,0,5973,-13218,0,5972,533,0,5970,14283,0,5968,5785,0,5965,11037,0,5963,-11212,0,5961,16290,0,5959,7791,0,5955,13043,0,5953,4545,0,5950,9797,0,5948,-12452,0,5947,1299,0,5945,-7200,0,5944,6551,0,5943,-15698,0,5940,11804,0,5939,-10446,0,5938,3305,0,5935,8557,0,5933,-13692,0,5931,13810,0,5929,5311,0,5925,10564,0,5924,-11686,0,5921,-6433,0,5920,7318,0,5916,12570,0,5915,-9679,0,5914,4071,0,5910,9324,0,5909,-12925,0,5908,825,0,5906,-7673,0,5905,6078,0,5904,-16172,0,5901,11330,0,5900,-10919,0,5899,2832,0,5896,8084,0,5892,13336,0,5890,4838,0,5886,10090,0,5885,-12159,0,5884,1592,0,5882,-6907,0,5881,6844,0,5880,-15405,0,5877,12096,0,5876,-10153,0,5875,3598,0,5872,8850,0,5871,-13399,0,5868,14102,0,5866,5604,0,5863,10856,0,5862,-11393,0,5860,2358,0,5859,16109,0,5857,7610,0,5854,12863,0,5853,-9387,0,5851,4364,0,5848,9616,0,5847,-12633,0,5844,-7380,0,5842,6370,0,5839,11623,0,5838,-10627,0,5837,3124,0,5833,8377,0,5830,13629,0,5828,5130,0,5825,10383,0,5823,-11866,0,5820,-6614,0,5819,7137,0,5816,12389,0,5814,-9860,0,5813,3891,0,5810,9143,0,5809,-13106,0,5804,5897,0,5801,11149,0,5800,-11100,0,5799,2651,0,5796,7903,0,5792,13155,0,5790,4657,0,5787,9909,0,5786,-12340,0,5785,1411,0,5782,-7088,0,5781,6663,0,5780,-15586,0,5778,11915,0,5777,-10334,0,5776,3417,0,5772,8669,0,5769,13922,0,5767,5423,0,5764,10675,0,5763,-11574,0,5760,15928,0,5759,-6321,0,5758,7429,0,5755,12682,0,5754,-9568,0,5753,4183,0,5749,9436,0,5748,-12814,0,5745,-7561,0,5744,6189,0,5741,11442,0,5740,-10807,0,5738,2943,0,5735,8196,0,5733,-303,0,5732,13448,0,5730,4950,0,5726,10202,0,5725,-12047,0,5722,-6795,0,5721,6956,0,5720,-15293,0,5718,12208,0,5717,-10041,0,5716,3710,0,5712,8962,0,5711,-13287,0,5707,5716,0,5704,10968,0,5703,-11281,0,5702,2470,0,5700,16221,0,5698,7722,0,5695,12974,0,5694,-9275,0,5693,4476,0,5690,9728,0,5689,-12521,0,5688,1230,0,5685,-7269,0,5684,6482,0,5683,-15767,0,5681,11734,0,5680,-10515,0,5679,3236,0,5676,8488,0,5673,13741,0,5670,5242,0,5667,10495,0,5666,-11755,0,5664,15747,0,5663,-6502,0,5662,7248,0,5659,12501,0,5658,-9748,0,5657,4002,0,5653,9255,0,5652,-12995,0,5648,6009,0,5645,11261,0,5644,-10988,0,5643,2762,0,5639,8015,0,5637,-484,0,5636,13267,0,5635,-8982,0,5634,4769,0,5631,10021,0,5630,-12228,0,5629,1523,0,5627,-6976,0,5626,6775,0,5623,12027,0,5621,-10222,0,5620,3529,0,5617,8781,0,5612,5535,0,5609,10787,0,5608,-11462,0,5607,2289,0,5606,16040,0,5605,-6210,0,5604,7541,0,5600,12793,0,5599,-9456,0,5598,4295,0,5595,9547,0,5594,-12702,0,5591,-7450,0,5590,6301,0,5589,-15948,0,5587,11554,0,5586,-10696,0,5585,3055,0,5582,8307,0,5578,13560,0,5577,-8689,0,5576,5061,0,5573,10314,0,5572,-11936,0,5570,15566,0,5569,-6683,0,5568,7068,0,5565,12320,0,5564,-9929,0,5563,3821,0,5560,9074,0,5559,-13175,0,5554,5828,0,5551,11080,0,5550,-11169,0,5549,2582,0,5546,7834,0,5543,13086,0,5542,-9163,0,5541,4588,0,5538,9840,0,5537,-12409,0,5534,-7157,0,5533,6594,0,5530,11846,0,5529,-10403,0,5528,3348,0,5524,8600,0,5520,-8397,0,5519,5354,0,5516,10606,0,5515,-11643,0,5514,2108,0,5513,15859,0,5512,-6391,0,5511,7360,0,5508,12613,0,5507,-9637,0,5506,4114,0,5503,9366,0,5502,-12883,0,5501,868,0,5499,-7630,0,5498,6120,0,5495,11373,0,5494,-10877,0,5493,2874,0,5490,8127,0,5487,-372,0,5486,13379,0,5485,-8870,0,5484,4880,0,5481,10133,0,5480,-12116,0,5477,-6864,0,5476,6887,0,5473,12139,0,5472,-10110,0,5471,3641,0,5468,8893,0,5463,5647,0,5460,10899,0,5459,-11350,0,5458,2401,0,5456,-6098,0,5455,7653,0,5453,-845,0,5452,12905,0,5451,-9344,0,5450,4407,0,5447,9659,0,5446,-12590,0,5443,-7338,0,5442,6413,0,5439,11665,0,5438,-10584,0,5437,3167,0,5434,8419,0,5432,-79,0,5431,13672,0,5430,-8578,0,5429,5173,0,5426,10425,0,5425,-11824,0,5424,1927,0,5423,15678,0,5422,-6571,0,5421,7179,0,5418,12432,0,5417,-9818,0,5416,3933,0,5413,9186,0,5409,-7811,0,5408,5939,0,5405,11192,0,5404,-11057,0,5403,2693,0,5401,-5805,0,5400,7946,0,5397,13198,0,5396,-9051,0,5395,4700,0,5392,9952,0,5391,-12297,0,5390,1453,0,5388,-7045,0,5387,6706,0,5384,11958,0,5383,-10291,0,5382,3460,0,5379,8712,0,5376,13964,0,5375,-8285,0,5374,5466,0,5371,10718,0,5370,-11531,0,5369,2220,0,5368,15971,0,5367,-6279,0,5366,7472,0,5363,12724,0,5362,-9525,0,5361,4226,0,5358,9478,0,5357,-12771,0,5356,980,0,5354,-7519,0,5353,6232,0,5350,11484,0,5349,-10765,0,5348,2986,0,5345,8238,0,5343,-260,0,5342,13491,0,5341,-8759,0,5340,4992,0,5337,10245,0,5336,-12005,0,5335,1746,0,5333,-6752,0,5332,6998,0,5329,12251,0,5328,-9998,0,5327,3752,0,5324,9005,0,5323,-13245,0,5321,14257,0,5319,5759,0,5316,11011,0,5315,-11238,0,5314,2512,0,5313,-5986,0,5312,7765,0,5310,-734,0,5309,13017,0,5308,-9232,0,5307,4519,0,5304,9771,0,5303,-12478,0,5302,1273,0,5300,-7226,0,5299,6525,0,5296,11777,0,5295,-10472,0,5294,3279,0,5291,8531,0,5289,33,0,5288,13783,0,5287,-8466,0,5286,5285,0,5283,10537,0,5282,-11712,0,5281,2039,0,5280,15790,0,5279,-6460,0,5278,7291,0,5275,12543,0,5274,-9706,0,5274,4045,0,5271,9297,0,5269,799,0,5267,-7700,0,5266,6051,0,5263,11304,0,5262,-10946,0,5261,2805,0,5259,-5693,0,5258,8057,0,5256,-441,0,5255,13310,0,5254,-8939,0,5253,4811,0,5250,10064,0,5249,-12186,0,5248,1565,0,5246,-6933,0,5245,6818,0,5243,12070,0,5242,-10179,0,5241,3571,0,5238,8824,0,5235,14076,0,5234,-8173,0,5233,5578,0,5230,10830,0,5229,-11419,0,5228,2332,0,5226,-6167,0,5225,7584,0,5223,-915,0,5222,12836,0,5221,-9413,0,5220,4338,0,5218,9590,0,5217,-12659,0,5216,1092,0,5214,-7407,0,5213,6344,0,5210,11596,0,5209,-10653,0,5208,3098,0,5205,8350,0,5203,-148,0,5202,13602,0,5201,-8647,0,5200,5104,0,5198,10356,0,5197,-11893,0,5196,1858,0,5194,-6641,0,5193,7110,0,5190,12363,0,5189,-9887,0,5188,3864,0,5185,9116,0,5183,618,0,5181,-7880,0,5180,5870,0,5178,11123,0,5177,-11127,0,5176,2624,0,5174,-5874,0,5173,7877,0,5170,13129,0,5169,-9120,0,5168,4630,0,5165,9883,0,5164,-12366,0,5163,1384,0,5161,-7114,0,5160,6637,0,5158,11889,0,5157,-10360,0,5156,3391,0,5153,8643,0,5150,13895,0,5149,-8354,0,5148,5397,0,5145,10649,0,5144,-11600,0,5143,2151,0,5142,-6348,0,5141,7403,0,5138,12655,0,5137,-9594,0,5136,4157,0,5133,9409,0,5131,911,0,5129,-7588,0,5128,6163,0,5126,11415,0,5125,-10834,0,5124,2917,0,5122,-5582,0,5121,8169,0,5119,-329,0,5118,13422,0,5117,-8828,0,5116,4923,0,5113,10175,0,5112,-12074,0,5112,1677,0,5110,-6821,0,5109,6929,0,5106,12182,0,5105,-10068,0,5104,3683,0,5101,8936,0,5099,437,0,5098,-8061,0,5097,5689,0,5094,10942,0,5093,-11307,0,5092,2443,0,5090,-6055,0,5089,7696,0,5086,12948,0,5085,-9301,0,5084,4450,0,5082,9702,0,5081,-12547,0,5080,1203,0,5078,-7295,0,5077,6456,0,5074,11708,0,5073,-10541,0,5072,3210,0,5070,8462,0,5067,13714,0,5066,-8535,0,5065,5216,0,5062,10468,0,5061,-11781,0,5060,1970,0,5058,-6529,0,5058,7222,0,5055,12474,0,5054,-9775,0,5053,3976,0,5050,9228,0,5048,730,0,5046,-7769,0,5046,5982,0,5043,11234,0,5042,-11015,0,5041,2736,0,5038,7988,0,5036,-510,0,5035,13241,0,5034,-9009,0,5034,4742,0,5031,9995,0,5030,-12255,0,5029,1496,0,5027,-7002,0,5026,6748,0,5023,12001,0,5023,-10248,0,5022,3502,0,5019,8755,0,5017,256,0,5016,14007,0,5015,-8242,0,5014,5509,0,5012,10761,0,5011,-11488,0,5010,2262,0,5007,7515,0,5004,12767,0,5003,-9482,0,5002,4269,0,5e3,9521,0,4999,-12728,0,4998,1023,0,4996,-7476,0,4995,6275,0,4992,11527,0,4991,-10722,0,4990,3029,0,4988,8281,0,4985,13533,0,4984,-8716,0,4983,5035,0,4980,10287,0,4980,-11962,0,4979,1789,0,4977,-6710,0,4976,7041,0,4973,12293,0,4972,-9956,0,4971,3795,0,4969,9047,0,4967,549,0,4966,14300,0,4965,-7950,0,4964,5801,0,4961,11054,0,4960,-11196,0,4960,2555,0,4957,7807,0,4954,13060,0,4953,-9189,0,4952,4561,0,4950,9814,0,4948,1315,0,4946,-7183,0,4945,6568,0,4942,11820,0,4941,-10429,0,4941,3321,0,4938,8574,0,4936,75,0,4935,13826,0,4934,-8423,0,4933,5328,0,4931,10580,0,4930,-11669,0,4929,2082,0,4926,7334,0,4923,12586,0,4923,-9663,0,4922,4088,0,4919,9340,0,4917,842,0,4915,-7657,0,4914,6094,0,4912,11346,0,4911,-10903,0,4910,2848,0,4908,-5651,0,4907,8100,0,4905,13353,0,4904,-8897,0,4903,4854,0,4900,10106,0,4899,-12143,0,4898,1608,0,4896,-6891,0,4896,6860,0,4893,12113,0,4892,-10137,0,4891,3614,0,4888,8866,0,4887,368,0,4885,-8130,0,4884,5620,0,4881,10873,0,4880,-11377,0,4880,2374,0,4877,7627,0,4874,12879,0,4873,-9370,0,4872,4380,0,4870,9633,0,4868,1134,0,4866,-7364,0,4865,6387,0,4863,11639,0,4862,-10610,0,4861,3141,0,4858,8393,0,4856,-106,0,4855,13645,0,4855,-8604,0,4854,5147,0,4851,10399,0,4850,-11850,0,4849,1901,0,4848,-6598,0,4847,7153,0,4844,12405,0,4843,-9844,0,4842,3907,0,4840,9159,0,4838,661,0,4836,-7838,0,4835,5913,0,4832,11165,0,4832,-11084,0,4831,2667,0,4829,-5832,0,4828,7919,0,4825,13172,0,4825,-9078,0,4824,4673,0,4821,9925,0,4819,1427,0,4817,-7071,0,4817,6679,0,4814,11932,0,4813,-10318,0,4812,3433,0,4810,8686,0,4808,187,0,4807,13938,0,4806,-8311,0,4805,5439,0,4802,10692,0,4802,-11557,0,4801,2193,0,4798,7446,0,4795,12698,0,4795,-9551,0,4794,4200,0,4791,9452,0,4789,953,0,4788,-7545,0,4787,6206,0,4784,11458,0,4783,-10791,0,4782,2960,0,4781,-5539,0,4780,8212,0,4778,-286,0,4777,13464,0,4776,-8785,0,4775,4966,0,4773,10218,0,4772,-12031,0,4771,1720,0,4769,-6779,0,4768,6972,0,4766,12224,0,4765,-10025,0,4764,3726,0,4761,8978,0,4760,480,0,4759,14231,0,4758,-8019,0,4757,5732,0,4754,10984,0,4754,-11265,0,4753,2486,0,4750,7738,0,4747,12991,0,4747,-9259,0,4746,4492,0,4743,9745,0,4741,1246,0,4740,-7252,0,4739,6498,0,4736,11751,0,4735,-10498,0,4734,3252,0,4732,8505,0,4730,6,0,4729,13757,0,4728,-8492,0,4727,5259,0,4725,10511,0,4724,-11738,0,4723,2012,0,4721,7265,0,4718,12517,0,4717,-9732,0,4716,4019,0,4714,9271,0,4712,773,0,4710,-7726,0,4709,6025,0,4707,11277,0,4706,-10972,0,4705,2779,0,4702,8031,0,4700,13283,0,4699,-8966,0,4698,4785,0,4696,10037,0,4695,-12212,0,4694,1539,0,4692,-6960,0,4691,6791,0,4689,12043,0,4688,-10206,0,4687,3545,0,4684,8797,0,4683,299,0,4681,-8200,0,4680,5551,0,4677,10804,0,4677,-11446,0,4676,2305,0,4673,7557,0,4671,12810,0,4670,-9439,0,4669,4311,0,4666,9564,0,4665,1065,0,4663,-7433,0,4662,6318,0,4659,11570,0,4659,-10679,0,4658,3071,0,4655,8324,0,4653,13576,0,4652,-8673,0,4648,10330,0,4648,-11919,0,4647,1832,0,4645,-6667,0,4644,7084,0,4642,12336,0,4641,-9913,0,4640,3838,0,4637,9090,0,4636,592,0,4635,14342,0,4634,-7907,0,4633,5844,0,4630,11096,0,4630,-11153,0,4629,2598,0,4626,7850,0,4624,13103,0,4623,-9147,0,4622,4604,0,4619,9856,0,4619,-12393,0,4618,1358,0,4616,-7141,0,4615,6610,0,4613,11863,0,4612,-10387,0,4611,3364,0,4608,8616,0,4607,118,0,4605,-8380,0,4604,5370,0,4602,10623,0,4601,-11627,0,4600,2124,0,4597,7377,0,4595,12629,0,4594,-9620,0,4593,4130,0,4591,9383,0,4589,884,0,4587,-7614,0,4586,6137,0,4584,11389,0,4583,-10860,0,4582,2891,0,4580,8143,0,4577,13395,0,4576,-8854,0,4573,10149,0,4572,-12100,0,4571,1651,0,4570,-6848,0,4569,6903,0,4566,12155,0,4565,-10094,0,4562,8909,0,4560,411,0,4559,-8088,0,4558,5663,0,4555,10915,0,4554,-11334,0,4554,2417,0,4552,-6082,0,4551,7669,0,4549,12922,0,4548,-9328,0,4547,4423,0,4544,9675,0,4543,1177,0,4541,-7321,0,4540,6429,0,4538,11682,0,4537,-10568,0,4534,8436,0,4532,-63,0,4531,13688,0,4530,-8561,0,4529,5189,0,4527,10442,0,4526,-11807,0,4525,1943,0,4523,7196,0,4520,12448,0,4519,-9801,0,4518,3950,0,4516,9202,0,4514,703,0,4513,-7795,0,4512,5956,0,4509,11208,0,4508,-11041,0,4508,2710,0,4505,7962,0,4503,13214,0,4502,-9035,0,4499,9968,0,4498,-12281,0,4495,-7029,0,4494,6722,0,4492,11974,0,4491,-10275,0,4490,3476,0,4488,8728,0,4486,230,0,4484,-8269,0,4484,5482,0,4481,10734,0,4480,-11515,0,4479,2236,0,4477,7488,0,4474,12741,0,4474,-9509,0,4473,4242,0,4470,9495,0,4469,996,0,4467,-7502,0,4466,6248,0,4464,11501,0,4463,-10748,0,4460,8255,0,4457,13507,0,4456,-8742,0,4453,10261,0,4452,-11988,0,4451,1762,0,4449,7015,0,4446,12267,0,4446,-9982,0,4442,9021,0,4441,523,0,4440,14273,0,4439,-7976,0,4438,5775,0,4436,11027,0,4435,-11222,0,4434,2529,0,4432,7781,0,4429,13033,0,4428,-9216,0,4427,4535,0,4425,9787,0,4422,-7210,0,4421,6541,0,4418,11794,0,4418,-10456,0,4414,8547,0,4413,49,0,4411,-8450,0,4410,5301,0,4408,10554,0,4407,-11696,0,4406,2055,0,4404,7307,0,4401,12560,0,4400,-9689,0,4400,4061,0,4397,9314,0,4394,-7683,0,4393,6068,0,4391,11320,0,4390,-10929,0,4389,2821,0,4387,8074,0,4384,13326,0,4383,-8923,0,4380,10080,0,4379,-12169,0,4378,1582,0,4376,6834,0,4374,12086,0,4373,-10163,0,4370,8840,0,4368,342,0,4366,-8157,0,4365,5594,0,4363,10846,0,4362,-11403,0,4361,2348,0,4359,7600,0,4357,12853,0,4356,-9397,0,4355,4354,0,4352,9606,0,4351,1108,0,4349,-7391,0,4348,6360,0,4346,11613,0,4345,-10637,0,4342,8366,0,4340,-132,0,4339,-8630,0,4335,10373,0,4335,-11877,0,4334,1874,0,4331,7127,0,4329,12379,0,4328,-9870,0,4325,9133,0,4323,634,0,4323,14385,0,4322,-7864,0,4321,5887,0,4319,11139,0,4318,-11110,0,4317,2641,0,4314,7893,0,4313,-606,0,4312,13145,0,4311,-9104,0,4310,4647,0,4308,9899,0,4307,-12350,0,4305,-7098,0,4304,6653,0,4302,11905,0,4301,-10344,0,4298,8659,0,4296,161,0,4294,-8338,0,4294,5413,0,4291,10665,0,4290,-11584,0,4290,2167,0,4287,7419,0,4285,12672,0,4284,-9578,0,4283,4173,0,4281,9425,0,4279,927,0,4278,-7571,0,4277,6179,0,4274,11432,0,4274,-10818,0,4270,8186,0,4269,-313,0,4267,-8811,0,4264,10192,0,4263,-12057,0,4260,6946,0,4258,12198,0,4257,-10051,0,4254,8952,0,4251,14204,0,4250,-8045,0,4250,5706,0,4247,10958,0,4246,-11291,0,4246,2460,0,4243,7712,0,4242,-786,0,4241,12964,0,4240,-9285,0,4239,4466,0,4237,9718,0,4235,1220,0,4234,-7279,0,4233,6472,0,4230,11724,0,4230,-10525,0,4227,8478,0,4225,-20,0,4223,-8519,0,4220,10484,0,4219,-11765,0,4219,1986,0,4216,7238,0,4214,12491,0,4213,-9759,0,4210,9245,0,4207,-7752,0,4206,5998,0,4204,11251,0,4203,-10998,0,4202,2752,0,4200,8005,0,4198,-494,0,4196,-8992,0,4196,4759,0,4193,10011,0,4192,-12238,0,4192,1512,0,4189,6765,0,4187,12017,0,4186,-10232,0,4185,3519,0,4183,8771,0,4181,273,0,4181,14023,0,4180,-8226,0,4179,5525,0,4177,10777,0,4176,-11472,0,4175,2279,0,4173,7531,0,4170,12783,0,4170,-9466,0,4169,4285,0,4166,9537,0,4163,-7460,0,4163,6291,0,4160,11544,0,4159,-10706,0,4156,8297,0,4155,-201,0,4153,-8700,0,4150,10304,0,4149,-11946,0,4146,7057,0,4144,12310,0,4143,-9939,0,4140,9064,0,4137,-7933,0,4136,5818,0,4134,11070,0,4133,-11179,0,4132,2571,0,4130,7824,0,4128,-675,0,4126,-9173,0,4126,4578,0,4123,9830,0,4122,1332,0,4119,6584,0,4117,11836,0,4116,-10413,0,4116,3338,0,4113,8590,0,4112,92,0,4110,-8407,0,4107,10596,0,4106,-11653,0,4105,2098,0,4103,7350,0,4101,12603,0,4100,-9647,0,4099,4104,0,4097,9356,0,4094,-7641,0,4093,6110,0,4091,11363,0,4090,-10887,0,4087,8116,0,4085,-382,0,4084,-8880,0,4083,4870,0,4081,10123,0,4080,-12127,0,4079,1624,0,4077,6877,0,4074,-10120,0,4073,3630,0,4070,8883,0,4068,14135,0,4067,-8114,0,4067,5637,0,4064,10889,0,4063,-11360,0,4060,7643,0,4059,-856,0,4058,12895,0,4057,-9354,0,4056,4397,0,4054,9649,0,4050,6403,0,4048,11655,0,4047,-10594,0,4046,3157,0,4044,8409,0,4043,-89,0,4041,-8588,0,4038,10415,0,4037,-11834,0,4034,7169,0,4032,12422,0,4031,-9828,0,4030,3923,0,4028,9175,0,4025,-7821,0,4024,5929,0,4022,11182,0,4021,-11068,0,4018,7936,0,4016,-563,0,4015,-9061,0,4014,4689,0,4012,9942,0,4011,-12307,0,4008,6696,0,4006,11948,0,4005,-10301,0,4004,3450,0,4002,8702,0,3999,-8295,0,3998,5456,0,3996,10708,0,3995,-11541,0,3994,2210,0,3992,7462,0,3990,12714,0,3989,-9535,0,3988,4216,0,3986,9468,0,3984,970,0,3983,-7529,0,3982,6222,0,3980,11474,0,3979,-10775,0,3978,2976,0,3976,8228,0,3974,-270,0,3973,-8769,0,3970,10234,0,3969,-12015,0,3966,6988,0,3964,12241,0,3963,-10009,0,3962,3742,0,3960,8995,0,3957,-8002,0,3956,5748,0,3954,11001,0,3953,-11248,0,3950,7755,0,3948,-744,0,3947,-9242,0,3946,4509,0,3944,9761,0,3940,6515,0,3938,11767,0,3937,-10482,0,3936,3269,0,3934,8521,0,3931,-8476,0,3928,10527,0,3927,-11722,0,3926,2029,0,3924,7281,0,3922,12533,0,3921,-9716,0,3920,4035,0,3918,9287,0,3915,-7710,0,3914,6041,0,3912,11294,0,3911,-10956,0,3910,2795,0,3908,8047,0,3907,-451,0,3905,-8950,0,3904,4801,0,3902,10054,0,3901,-12196,0,3898,6807,0,3895,-10189,0,3894,3561,0,3892,8814,0,3890,14066,0,3889,-8183,0,3888,5568,0,3886,10820,0,3885,-11429,0,3882,7574,0,3881,-925,0,3879,-9423,0,3879,4328,0,3876,9580,0,3873,6334,0,3870,11586,0,3870,-10663,0,3869,3088,0,3867,8340,0,3865,-158,0,3864,-8657,0,3861,10346,0,3860,-11903,0,3857,7100,0,3854,-9897,0,3853,3854,0,3851,9106,0,3848,-7891,0,3847,5860,0,3845,11113,0,3844,-11137,0,3841,7866,0,3839,-632,0,3838,-9130,0,3837,4620,0,3835,9873,0,3831,6627,0,3828,-10370,0,3827,3380,0,3825,8633,0,3822,-8364,0,3822,5387,0,3819,10639,0,3819,-11610,0,3818,2141,0,3816,7393,0,3813,12645,0,3813,-9604,0,3812,4147,0,3810,9399,0,3806,6153,0,3804,11405,0,3803,-10844,0,3802,2907,0,3800,8159,0,3798,-339,0,3797,-8838,0,3794,10165,0,3793,-12084,0,3790,6919,0,3787,-10078,0,3786,3673,0,3784,8925,0,3781,-8071,0,3780,5679,0,3778,10932,0,3778,-11318,0,3775,7686,0,3773,-813,0,3772,-9311,0,3771,4439,0,3769,9692,0,3765,6446,0,3763,11698,0,3762,-10551,0,3761,3200,0,3759,8452,0,3756,-8545,0,3753,10458,0,3752,-11791,0,3749,7212,0,3746,-9785,0,3746,3966,0,3743,9218,0,3740,-7779,0,3740,5972,0,3737,11224,0,3737,-11025,0,3736,2726,0,3734,7978,0,3732,-520,0,3731,-9019,0,3730,4732,0,3728,9985,0,3726,1486,0,3724,6738,0,3722,11991,0,3721,-10259,0,3720,3492,0,3718,8745,0,3716,13997,0,3715,-8252,0,3715,5498,0,3712,10751,0,3712,-11498,0,3711,2252,0,3709,7505,1,3706,12757,0,3706,-9492,0,3705,4259,0,3703,9511,0,3701,1012,0,3699,6265,0,3697,11517,0,3696,-10732,0,3695,3019,0,3693,8271,0,3692,-227,0,3690,-8726,0,3690,5025,0,3687,10277,0,3687,-11972,0,3684,7031,0,3681,-9966,0,3680,3785,0,3678,9037,0,3675,-7960,0,3674,5791,0,3672,11044,0,3671,-11206,0,3668,7797,0,3665,-9200,0,3665,4551,0,3662,9804,0,3659,6557,0,3657,11810,0,3656,-10439,0,3655,3311,0,3653,8564,0,3651,13816,0,3650,-8433,0,3649,5318,0,3647,10570,0,3646,-11679,0,3643,7324,1,3640,-9673,0,3640,4078,0,3638,9330,0,3636,832,0,3635,-7667,0,3634,6084,0,3632,11336,0,3631,-10913,0,3628,8090,0,3625,-8907,0,3624,4844,0,3622,10096,0,3622,-12153,0,3619,6850,0,3616,-10147,0,3615,3604,0,3613,8856,0,3611,358,0,3610,-8140,0,3609,5610,0,3607,10863,0,3606,-11387,0,3603,7616,0,3601,12869,0,3600,-9380,0,3600,4370,0,3598,9623,0,3594,6377,0,3592,11629,0,3591,-10620,0,3588,8383,0,3586,13635,0,3585,-8614,0,3584,5137,0,3582,10389,0,3582,-11860,0,3579,7143,1,3576,-9854,0,3575,3897,0,3573,9149,0,3571,651,0,3570,-7848,0,3569,5903,0,3567,11155,0,3566,-11094,0,3563,7909,0,3562,-589,0,3561,-9088,0,3560,4663,0,3558,9915,0,3554,6669,0,3552,11922,0,3551,-10328,0,3550,3423,0,3548,8675,0,3547,177,0,3546,13928,0,3545,-8321,0,3545,5429,0,3543,10682,0,3542,-11568,0,3539,7436,1,3537,12688,0,3536,-9561,0,3535,4189,0,3533,9442,0,3532,943,0,3530,6196,0,3527,11448,0,3527,-10801,0,3524,8202,0,3522,-297,0,3522,13454,0,3521,-8795,0,3520,4956,0,3518,10208,0,3517,-12041,0,3514,6962,0,3512,-10035,0,3511,3716,0,3509,8968,0,3507,470,0,3506,-8029,0,3505,5722,0,3503,10974,0,3502,-11275,0,3502,2476,0,3499,7728,0,3497,-9269,0,3496,4482,0,3494,9735,0,3490,6488,0,3488,11741,0,3487,-10509,0,3486,3242,0,3484,8495,0,3483,-4,0,3482,13747,0,3481,-8502,0,3481,5248,0,3479,10501,0,3478,-11748,0,3475,7255,1,3472,-9742,0,3471,4009,0,3469,9261,0,3468,762,0,3466,-7736,0,3466,6015,0,3464,11267,0,3463,-10982,0,3460,8021,0,3459,-477,0,3458,13273,0,3457,-8976,0,3456,4775,0,3454,10027,0,3451,6781,0,3448,-10216,0,3445,8787,0,3444,289,0,3442,-8210,0,3441,5541,0,3439,10794,0,3439,-11456,0,3436,7547,0,3433,-9450,0,3432,4301,0,3430,9554,0,3427,6307,0,3424,11560,0,3424,-10689,0,3421,8314,0,3419,-185,0,3419,13566,0,3418,-8683,0,3417,5068,0,3415,10320,0,3412,7074,0,3409,-9923,0,3408,3828,0,3406,9080,0,3405,582,0,3403,-7917,0,3402,5834,0,3400,11086,0,3400,-11163,0,3397,7840,0,3395,-658,0,3395,13092,0,3394,-9157,0,3393,4594,0,3391,9846,0,3388,6600,0,3385,11853,0,3385,-10397,0,3382,8606,0,3380,108,0,3379,-8390,0,3378,5360,0,3376,10613,0,3375,-11637,0,3373,7366,1,3370,-9630,0,3369,4120,0,3367,9373,0,3366,874,0,3363,6127,0,3361,11379,0,3361,-10870,0,3358,8133,0,3356,-366,0,3356,13385,0,3355,-8864,0,3354,4887,0,3352,10139,0,3349,6893,0,3346,-10104,0,3345,3647,0,3343,8899,0,3342,401,0,3340,-8098,0,3340,5653,0,3337,10905,0,3337,-11344,0,3334,7659,0,3332,-839,0,3331,-9338,0,3330,4413,0,3328,9665,0,3325,6419,0,3323,11672,0,3322,-10578,0,3319,8425,0,3318,-73,0,3316,-8571,0,3316,5179,0,3314,10432,0,3310,7186,1,3307,-9811,0,3306,3939,0,3304,9192,0,3303,693,0,3301,5946,0,3299,11198,0,3298,-11051,0,3295,7952,0,3294,-547,0,3292,-9045,0,3292,4706,0,3290,9958,0,3286,6712,0,3284,11964,0,3283,-10285,0,3281,8718,0,3279,220,0,3278,-8279,0,3277,5472,0,3275,10724,0,3274,-11525,0,3272,7478,0,3269,-9519,0,3268,4232,0,3266,9485,0,3265,986,0,3262,6238,0,3260,11491,0,3260,-10759,0,3257,8245,0,3255,-254,0,3254,-8752,0,3253,4998,0,3251,10251,0,3248,7005,1,3245,-9992,0,3244,3759,0,3242,9011,0,3241,512,0,3239,5765,0,3237,11017,0,3236,-11232,0,3233,7771,0,3232,-727,0,3230,-9226,0,3230,4525,0,3228,9777,0,3226,1279,0,3224,6531,0,3222,11783,0,3221,-10466,0,3219,8537,0,3217,39,0,3216,-8460,0,3215,5291,0,3213,10544,0,3212,2045,0,3210,7297,1,3207,-9699,0,3206,4051,0,3204,9304,0,3203,805,0,3201,6057,0,3198,11310,0,3198,-10939,0,3195,8064,0,3194,-435,0,3192,-8933,0,3192,4818,0,3189,10070,0,3186,6824,0,3184,12076,0,3183,-10173,0,3183,3578,0,3180,8830,0,3179,332,0,3178,-8167,0,3177,5584,0,3175,10836,0,3174,-11413,0,3174,2338,0,3171,7590,0,3170,-908,0,3169,-9407,0,3168,4344,0,3166,9596,0,3165,1098,0,3163,6350,0,3160,11603,0,3160,-10647,0,3157,8356,0,3156,-142,0,3154,-8640,0,3154,5110,0,3151,10363,0,3148,7116,1,3145,-9880,0,3145,3870,0,3143,9123,0,3141,624,0,3139,5877,0,3137,11129,0,3136,-11120,0,3136,2630,0,3134,7883,0,3132,-616,0,3131,-9114,0,3130,4637,0,3128,9889,0,3127,1391,0,3125,6643,0,3123,11895,0,3122,-10354,0,3119,8649,0,3118,151,0,3116,-8348,0,3116,5403,0,3114,10655,0,3113,-11594,0,3112,2157,0,3110,7409,1,3107,-9588,0,3107,4163,0,3105,9415,0,3103,917,0,3101,6169,0,3099,11422,0,3099,-10828,0,3098,2923,0,3096,8176,0,3094,-323,0,3093,-8821,0,3092,4929,0,3090,10182,0,3089,1683,0,3087,6936,1,3084,-10061,0,3083,3689,0,3081,8942,0,3080,443,0,3078,5696,0,3076,10948,0,3075,-11301,0,3075,2450,0,3073,7702,0,3071,-797,0,3070,-9295,0,3069,4456,0,3067,9708,0,3066,1210,0,3064,6462,0,3062,11714,0,3061,-10535,0,3060,3216,0,3058,8468,0,3057,-30,0,3055,-8529,0,3055,5222,0,3053,10474,0,3051,1976,0,3049,7228,1,3047,-9769,0,3046,3982,0,3044,9235,0,3043,736,0,3040,5988,0,3038,11241,0,3038,-11009,0,3037,2742,0,3035,7995,0,3034,-504,0,3032,-9002,0,3032,4748,0,3030,10001,0,3028,1502,0,3026,6755,1,3024,12007,0,3023,-10242,0,3023,3509,0,3021,8761,0,3019,262,0,3018,-8236,0,3017,5515,0,3015,10767,0,3015,-11482,0,3014,2269,0,3012,7521,0,3009,-9476,0,3008,4275,0,3006,9527,0,3005,1029,0,3003,6281,0,3001,11533,0,3e3,-10716,0,3e3,3035,0,2998,8287,0,2996,-211,0,2994,5041,0,2992,10294,0,2991,1795,0,2989,7047,1,2986,-9949,0,2985,3801,0,2983,9054,0,2982,555,0,2980,5807,0,2978,11060,0,2977,-11189,0,2977,2561,0,2975,7814,0,2973,-685,0,2972,-9183,0,2971,4568,0,2969,9820,0,2968,1321,0,2966,6574,1,2964,11826,0,2963,-10423,0,2962,3328,0,2960,8580,0,2959,82,0,2957,5334,0,2955,10586,0,2954,2088,0,2952,7340,0,2949,-9657,0,2948,4094,0,2946,9346,0,2945,848,0,2943,6100,0,2941,11353,0,2940,-10897,0,2939,2854,0,2937,8106,0,2936,-392,0,2932,10113,0,2931,1614,0,2929,6866,1,2927,12119,0,2926,-10130,0,2925,3620,0,2923,8873,0,2922,374,0,2921,-8124,0,2920,5627,0,2918,10879,0,2917,2380,0,2915,7633,0,2913,-866,0,2911,4387,0,2909,9639,0,2908,1141,0,2906,6393,1,2904,11645,0,2903,-10604,0,2902,3147,0,2900,8399,0,2899,-99,0,2897,5153,0,2895,10405,0,2894,1907,0,2892,7159,1,2889,-9838,0,2888,3913,0,2886,9165,0,2885,667,0,2883,5919,0,2881,11172,0,2880,-11078,0,2880,2673,0,2878,7926,0,2876,-573,0,2874,4679,0,2872,9932,0,2871,1433,0,2869,6686,1,2867,11938,0,2866,-10311,0,2866,3439,0,2864,8692,0,2862,193,0,2860,5446,0,2858,10698,0,2857,2200,0,2855,7452,0,2853,-1047,0,2851,4206,0,2849,9458,0,2848,960,0,2846,6212,0,2844,11464,0,2843,-10785,0,2843,2966,0,2841,8218,0,2839,-280,0,2835,10224,0,2834,1726,0,2832,6978,1,2829,-10019,0,2829,3732,0,2827,8985,0,2825,486,0,2823,5738,0,2821,10991,0,2820,2492,0,2818,7745,0,2817,-754,0,2815,4498,0,2813,9751,0,2811,1252,0,2809,6505,1,2807,11757,0,2807,-10492,0,2806,3259,0,2804,8511,0,2803,12,0,2801,5265,0,2799,10517,0,2797,2019,0,2795,7271,0,2794,-1227,0,2793,-9726,0,2792,4025,0,2790,9277,0,2789,779,0,2787,6031,0,2785,11283,0,2784,-10966,0,2783,2785,0,2781,8037,0,2780,-461,0,2778,4791,0,2776,10044,0,2775,1545,0,2773,6797,1,2771,12050,0,2770,-10199,0,2770,3551,0,2768,8804,0,2766,305,0,2765,-8193,0,2764,5557,0,2762,10810,0,2762,-11439,0,2761,2311,0,2759,7564,0,2758,-935,0,2756,4318,0,2754,9570,0,2752,1071,0,2750,6324,1,2748,11576,0,2748,-10673,0,2747,3078,0,2745,8330,0,2744,-168,0,2740,10336,0,2738,1838,0,2736,7090,0,2734,-9907,0,2733,3844,0,2731,9096,0,2730,598,0,2728,5850,0,2726,11103,0,2724,2604,0,2723,7856,0,2721,-642,0,2719,4610,0,2717,9863,0,2716,1364,0,2714,6616,1,2712,11869,0,2711,-10380,0,2709,8623,0,2707,124,0,2705,5377,0,2703,10629,0,2702,2130,0,2700,7383,0,2699,-1116,0,2697,4137,0,2695,9389,0,2693,891,0,2691,6143,0,2690,11395,0,2689,-10854,0,2688,2897,0,2686,8149,0,2685,-349,0,2683,4903,0,2681,10155,0,2680,1657,0,2678,6909,1,2675,-10088,0,2674,3663,0,2672,8915,0,2671,417,0,2670,-8081,0,2667,10922,0,2666,-11328,0,2666,2423,0,2664,7676,0,2663,-823,0,2661,4429,0,2659,9682,0,2657,1183,0,2655,6436,1,2653,11688,0,2653,-10561,0,2652,3189,0,2650,8442,0,2649,-57,0,2645,10448,0,2643,1950,0,2642,7202,0,2640,-1297,0,2639,-9795,0,2638,3956,0,2636,9208,0,2635,710,0,2633,5962,0,2631,11214,0,2630,2716,0,2628,7968,0,2626,-530,0,2624,4722,0,2623,9974,0,2621,1476,0,2619,6728,1,2617,11981,0,2617,-10269,0,2614,8735,0,2613,236,0,2609,10741,0,2607,2242,0,2605,7495,0,2604,-1004,0,2602,4248,0,2600,9501,0,2599,1002,0,2597,6255,1,2595,11507,0,2594,-10742,0,2594,3009,0,2592,8261,0,2590,-238,0,2587,10267,0,2585,1769,0,2583,7021,1,2581,-9976,0,2580,3775,0,2578,9027,0,2577,529,0,2575,5781,0,2573,11033,0,2572,-11216,0,2572,2535,0,2570,7787,0,2568,-711,0,2566,4541,0,2564,9794,0,2563,1295,0,2561,6547,1,2559,11800,0,2558,-10449,0,2558,3301,0,2556,8554,0,2555,55,0,2551,10560,0,2549,2061,0,2547,7314,0,2546,-1185,0,2544,4068,0,2542,9320,0,2541,821,0,2539,6074,0,2537,11326,0,2536,2828,0,2534,8080,0,2532,-418,0,2530,4834,0,2529,10086,0,2527,1588,0,2525,6840,1,2523,-10157,0,2520,8846,0,2519,348,0,2517,5600,0,2515,10853,0,2514,2354,0,2512,7606,0,2510,-892,0,2508,4360,0,2506,9613,0,2505,1114,0,2501,11619,0,2501,-10630,0,2500,3120,0,2498,8373,0,2497,-126,0,2495,5127,0,2493,10379,0,2492,1880,0,2490,7133,0,2488,-1366,0,2487,-9864,0,2486,3887,0,2484,9139,0,2483,641,0,2479,11145,0,2479,-11104,0,2478,2647,0,2476,7899,0,2475,-599,0,2473,4653,0,2471,9905,0,2470,1407,0,2465,-10338,0,2464,3413,0,2462,8665,0,2461,167,0,2457,10672,0,2456,2173,0,2454,7426,0,2453,-1073,0,2451,4179,0,2449,9432,0,2448,933,0,2444,11438,0,2442,2939,0,2440,8192,0,2439,-307,0,2437,4946,0,2435,10198,0,2434,1700,0,2432,6952,0,2431,-1547,0,2430,-10045,0,2427,8958,0,2426,460,0,2422,10964,0,2420,2466,0,2419,7718,0,2417,-780,0,2415,4472,0,2413,9724,0,2412,1226,0,2408,11731,0,2408,-10519,0,2407,3232,0,2405,8485,0,2404,-14,0,2402,5238,0,2400,10491,0,2399,1992,0,2397,7245,0,2395,-1254,0,2393,3998,0,2392,9251,0,2390,752,0,2386,11257,0,2386,-10992,0,2385,2759,0,2383,8011,0,2382,-488,0,2380,4765,0,2378,10017,0,2377,1519,0,2373,12023,0,2372,-10226,0,2372,3525,0,2370,8777,0,2368,279,0,2366,5531,0,2365,10783,0,2363,2285,0,2361,7537,0,2360,-961,0,2358,4291,0,2356,9544,0,2355,1045,0,2351,11550,0,2350,3051,0,2348,8304,0,2347,-195,0,2345,5057,0,2343,10310,0,2341,1811,0,2340,7064,0,2338,-1435,0,2337,-9933,0,2334,9070,0,2333,571,0,2331,5824,0,2329,11076,0,2328,2578,0,2326,7830,0,2325,-668,0,2323,4584,0,2321,9836,0,2320,1338,0,2315,-10407,0,2315,3344,0,2313,8596,0,2311,98,0,2309,5350,0,2308,10603,0,2306,2104,0,2304,7356,0,2303,-1142,0,2301,4110,0,2299,9363,0,2298,864,0,2294,11369,0,2293,2870,0,2291,8123,0,2290,-376,0,2288,4877,0,2286,10129,0,2285,1630,0,2281,-1616,0,2280,-10114,0,2278,8889,0,2276,391,0,2275,-8108,0,2274,5643,0,2272,10895,0,2271,2397,0,2269,7649,0,2268,-849,0,2266,4403,0,2264,9655,0,2263,1157,0,2258,-10588,0,2258,3163,0,2256,8415,0,2255,-83,0,2253,5169,0,2251,10422,0,2250,1923,0,2248,7176,0,2246,-1323,0,2245,-9821,0,2244,3929,0,2243,9182,0,2241,683,0,2239,5936,0,2237,11188,0,2236,2689,0,2234,7942,0,2233,-557,0,2231,4696,0,2229,9948,0,2228,1450,0,2224,-10295,0,2223,3456,0,2221,8708,0,2220,210,0,2218,5462,0,2216,10714,0,2215,2216,0,2213,7468,0,2211,-1030,0,2210,4222,0,2208,9474,0,2206,976,0,2201,2982,0,2199,8235,0,2198,-264,0,2196,4988,0,2194,10241,0,2193,1742,0,2191,6995,0,2190,-1504,0,2189,-10002,0,2185,502,0,2184,-7996,0,2183,5755,0,2181,11007,0,2180,2509,0,2178,7761,0,2177,-738,0,2175,4515,0,2173,9767,0,2172,1269,0,2167,-10476,0,2167,3275,0,2165,8527,0,2163,29,0,2161,5281,0,2160,10533,0,2158,2035,0,2156,7287,0,2155,-1211,0,2153,4041,0,2151,9294,0,2150,795,0,2149,-7703,0,2145,2801,0,2143,8054,0,2142,-445,0,2140,4807,0,2138,10060,0,2137,1561,0,2134,-1685,0,2132,-10183,0,2132,3568,0,2129,321,0,2127,5574,0,2124,2328,0,2122,7580,0,2120,-918,0,2119,4334,0,2117,9586,0,2115,1088,0,2110,3094,0,2108,8346,0,2107,-152,0,2105,5100,0,2103,10353,0,2102,1854,0,2100,7106,0,2099,-1392,0,2098,-9890,0,2094,614,0,2092,5867,0,2089,2620,0,2087,7873,0,2086,-626,0,2084,4627,0,2082,9879,0,2081,1380,0,2078,-15616,0,2076,-10364,0,2076,3387,0,2074,8639,0,2073,141,0,2071,5393,0,2069,10645,0,2068,2147,0,2066,7399,0,2064,-1099,0,2063,4153,0,2061,9405,0,2059,907,0,2058,-7592,0,2054,2913,0,2052,8165,0,2051,-333,0,2050,-8831,0,2049,4919,0,2047,10172,0,2046,1673,0,2043,-1573,0,2042,-10071,0,2041,3679,0,2038,433,0,2036,5686,0,2033,2439,0,2031,7692,0,2030,-807,0,2028,4446,0,2026,9698,0,2025,1200,0,2021,-10545,0,2020,3206,0,2018,8458,0,2017,-40,0,2015,5212,0,2013,10464,0,2012,1966,0,2009,-1280,0,2007,-9779,0,2004,726,0,1999,2732,0,1997,7985,0,1996,-514,0,1994,-9012,0,1994,4738,0,1992,9991,0,1990,1492,0,1986,-10252,0,1986,3498,0,1982,252,0,1981,5505,0,1977,2259,0,1976,7511,0,1974,-988,0,1972,4265,0,1971,9517,0,1969,1019,0,1964,3025,0,1962,8277,0,1961,-221,0,1959,5031,0,1957,10283,0,1956,1785,0,1953,-1461,0,1952,-9960,0,1948,545,0,1944,11050,0,1943,2551,0,1941,7804,0,1940,-695,0,1938,4558,0,1936,9810,0,1935,1311,0,1934,-7187,0,1931,-10433,0,1930,3318,0,1927,71,0,1925,5324,0,1922,2078,0,1920,7330,0,1919,-1168,0,1918,-9667,0,1914,838,0,1909,2844,0,1907,8096,0,1906,-402,0,1904,-8901,0,1904,4850,0,1902,10103,0,1901,1604,0,1896,-10140,0,1896,3610,0,1893,364,0,1891,5617,0,1889,10869,0,1888,2370,0,1886,7623,0,1885,-876,0,1883,4377,0,1881,9629,0,1880,1130,0,1875,3137,0,1873,8389,0,1872,-109,0,1870,5143,0,1868,10395,0,1867,1897,0,1864,-1349,0,1862,-9848,0,1859,657,0,1854,2663,0,1852,7915,0,1850,-583,0,1849,-9081,0,1849,4669,0,1847,9922,0,1846,1423,0,1844,-7075,0,1841,-10321,0,1841,3429,0,1837,183,0,1836,5436,0,1833,2189,0,1831,7442,0,1829,-1057,0,1828,-9555,0,1828,4196,0,1826,9448,0,1824,950,0,1820,2956,0,1818,8208,0,1816,-290,0,1815,4962,0,1813,10214,0,1811,1716,0,1808,-1530,0,1808,12221,0,1807,-10029,0,1807,3722,0,1803,476,0,1799,2482,0,1797,7735,0,1795,-764,0,1794,-9262,0,1794,4488,0,1792,9741,0,1790,1242,0,1786,3248,0,1782,2,0,1781,5255,0,1779,10507,0,1778,2009,0,1774,-1238,0,1773,-9736,0,1769,769,0,1765,2775,0,1763,8027,0,1761,-471,0,1760,-8970,0,1760,4781,0,1758,10033,0,1757,1535,0,1753,12040,0,1752,3541,0,1749,295,0,1744,2301,0,1742,7554,0,1741,-945,0,1739,-9443,0,1739,4308,0,1737,9560,0,1736,1061,0,1731,3068,0,1728,-179,0,1726,5074,0,1724,10326,0,1723,1828,0,1720,-1418,0,1718,-9917,0,1718,3834,0,1715,588,0,1710,2594,0,1708,7846,0,1707,-652,0,1705,-9151,0,1705,4600,0,1703,9853,0,1702,1354,0,1697,3360,0,1694,114,0,1692,5367,0,1690,10619,0,1689,2120,0,1687,7373,0,1686,-1126,0,1685,-9624,0,1681,880,0,1676,2887,0,1674,8139,0,1673,-359,0,1672,-8858,0,1671,4893,0,1669,10145,0,1668,1647,0,1665,-1599,0,1664,12151,0,1663,3653,0,1660,407,0,1655,2413,0,1653,7665,0,1652,-833,0,1651,-9331,0,1650,4419,0,1647,1173,0,1642,3179,0,1639,-67,0,1637,5186,0,1636,10438,0,1634,1939,0,1631,-1307,0,1630,-9805,0,1626,700,0,1621,2706,0,1620,7958,0,1618,-540,0,1617,-9039,0,1617,4712,0,1615,9964,0,1613,1466,0,1609,3472,0,1606,226,0,1602,10731,0,1601,2232,0,1599,7485,0,1598,-1014,0,1594,9491,0,1593,992,0,1588,2999,0,1585,-248,0,1583,5005,0,1581,10257,0,1580,1759,0,1577,-1488,0,1575,3765,0,1572,519,0,1567,2525,0,1565,7777,0,1564,-721,0,1563,-9220,0,1562,4531,0,1560,9783,0,1559,1285,0,1554,3291,0,1551,45,0,1550,-8453,0,1548,10550,0,1546,2051,0,1543,-1195,0,1538,811,0,1533,2818,0,1530,-429,0,1529,-8927,0,1529,4824,0,1527,10076,0,1526,1578,0,1523,-1668,0,1522,12082,0,1521,3584,0,1518,338,0,1514,10842,0,1513,2344,0,1511,7596,0,1510,-902,0,1508,4350,0,1505,1104,0,1500,3110,0,1497,-136,0,1496,-8634,0,1493,10369,0,1492,1870,0,1489,-1376,0,1487,3877,0,1484,630,0,1479,2637,0,1478,7889,0,1476,-609,0,1475,-9108,0,1474,4643,0,1473,9895,0,1471,1397,0,1467,3403,0,1464,157,0,1462,-8342,0,1460,10662,0,1459,2163,0,1456,-1083,0,1451,923,0,1446,2929,0,1443,-317,0,1442,-8815,0,1439,10188,0,1438,1689,0,1435,-1557,0,1433,3696,0,1430,450,0,1425,2456,0,1423,7708,0,1422,-790,0,1420,4462,0,1417,1216,0,1413,3222,0,1410,-24,0,1408,-8522,0,1406,10481,0,1405,1982,0,1402,-1264,0,1400,3988,0,1397,742,0,1392,2749,0,1390,8001,0,1389,-498,0,1388,-8996,0,1387,4755,0,1385,10007,0,1384,1509,0,1379,3515,0,1376,269,0,1373,10773,0,1371,2275,0,1370,7527,0,1368,-971,0,1364,1035,0,1359,3041,0,1356,-205,0,1354,-8703,0,1352,10300,0,1351,1801,0,1348,-1445,0,1347,12306,0,1346,3808,0,1343,561,0,1338,2568,0,1336,7820,0,1335,-679,0,1333,4574,0,1330,1328,0,1325,3334,0,1322,88,0,1321,-8411,0,1319,10592,0,1318,2094,0,1315,-1152,0,1313,4100,0,1310,854,0,1305,2860,0,1302,-386,0,1298,10119,0,1297,1620,0,1294,-1626,0,1294,12125,0,1292,3627,0,1289,380,0,1286,10885,0,1284,2387,0,1283,7639,0,1281,-859,0,1280,4393,0,1277,1147,0,1272,3153,0,1269,-93,0,1268,-8592,0,1265,10412,0,1264,1913,0,1261,-1333,0,1259,3919,0,1256,673,0,1251,2679,0,1250,7932,0,1248,-567,0,1245,9938,0,1244,1439,0,1239,3446,0,1236,200,0,1232,10704,0,1231,2206,0,1228,-1040,0,1226,4212,0,1223,966,0,1218,2972,0,1215,-274,0,1210,1732,0,1207,-1514,0,1206,3738,0,1203,492,0,1198,2499,0,1196,7751,0,1195,-748,0,1190,1259,0,1185,3265,0,1182,19,0,1181,-8480,0,1179,10523,0,1177,2025,0,1174,-1221,0,1174,12530,0,1173,4031,0,1170,785,0,1165,2791,0,1162,-455,0,1157,1551,0,1152,3558,0,1149,311,0,1146,10816,0,1144,2318,0,1143,7570,0,1141,-929,0,1140,4324,0,1137,1078,0,1132,3084,0,1129,-162,0,1127,5090,0,1125,10342,0,1124,1844,0,1121,-1402,0,1119,3850,0,1116,604,0,1111,2610,0,1110,7863,0,1108,-636,0,1105,9869,0,1104,1370,0,1099,3377,0,1096,130,0,1095,-8368,0,1092,10635,0,1091,2137,0,1088,-1109,0,1086,4143,0,1083,897,0,1079,2903,0,1076,-343,0,1074,4909,0,1071,1663,0,1070,-6835,0,1066,3669,0,1063,423,0,1058,2429,0,1056,7682,0,1055,-817,0,1050,1190,0,1049,-7309,0,1046,3196,0,1043,-50,0,1041,-8549,0,1039,10454,0,1038,1956,0,1035,-1290,0,1033,3962,0,1030,716,0,1025,2722,0,1022,-524,0,1021,4728,0,1018,1482,0,1016,-7016,0,1013,3488,0,1010,242,0,1005,2249,0,1004,-6250,0,1002,-998,0,1e3,4255,0,997,1009,0,996,-7490,0,993,3015,0,990,-231,0,988,5021,0,985,1775,0,984,-6724,0,981,12280,0,980,3781,0,977,535,0,972,2541,0,970,7794,0,969,-705,0,967,4547,0,964,1301,0,963,-7197,0,960,3308,0,957,61,0,956,-8437,0,953,10566,0,952,2068,0,951,-6431,0,949,-1179,0,948,12572,0,947,4074,0,944,828,0,939,2834,0,936,-412,0,935,4840,0,932,1594,0,931,-6904,0,927,3600,0,924,354,0,919,2360,0,918,-6138,0,916,-886,0,914,4367,0,911,1120,0,910,-7378,0,907,3127,0,904,-120,0,899,1887,0,898,-6612,0,894,3893,0,891,647,0,890,-7852,0,886,2653,0,884,-593,0,882,4659,0,880,9912,0,879,1413,0,878,-7085,0,874,3419,0,871,173,0,870,-8325,0,866,2179,0,865,-6319,0,863,-1067,0,862,4186,0,859,940,0,857,-7559,0,854,2946,0,851,-300,0,849,4952,0,846,1706,0,845,-6793,0,841,3712,0,838,466,0,837,-8033,0,834,2472,0,832,-6026,0,832,7724,0,831,-774,0,829,4478,0,826,1232,0,825,-7266,0,821,3238,0,818,-8,0,813,1999,0,812,-6500,0,810,-1248,0,810,12503,0,809,4005,0,806,759,0,804,-7740,0,801,2765,0,799,8017,0,798,-481,0,796,4771,0,794,10023,0,793,1525,0,792,-6974,0,788,3531,0,786,285,0,781,2291,0,780,-6207,0,778,-955,0,776,4297,0,773,1051,0,772,-7447,0,768,3058,0,765,-189,0,761,1818,0,759,-6681,0,757,12322,0,756,3824,0,753,578,0,748,2584,0,747,-5915,0,745,-662,0,743,4590,0,740,1344,0,739,-7154,0,736,3350,0,733,104,0,728,2110,0,727,-6388,0,725,-1136,0,724,12615,0,723,4117,0,720,870,0,719,-7628,0,716,2877,0,714,8129,0,713,-370,0,711,4883,0,708,1637,0,707,-6862,0,703,3643,0,700,397,0,695,2403,0,694,-6095,0,692,-843,0,691,4409,0,688,1163,0,687,-7335,0,684,11668,0,683,3169,0,680,-77,0,675,1929,0,674,-6569,0,672,12434,0,671,3936,0,668,690,0,663,2696,0,662,-5803,0,660,-550,0,658,4702,0,655,1456,0,654,-7043,0,650,3462,0,647,216,0,643,2222,0,642,-6276,0,640,-1024,0,638,4228,0,635,982,0,634,-7516,0,630,2988,0,627,-258,0,623,1749,0,621,-6750,0,618,3755,0,615,509,0,610,2515,0,609,-5984,0,607,-731,0,606,4521,0,603,1275,0,601,-7224,0,598,3281,0,595,35,0,590,2041,0,589,-6457,0,587,12546,0,585,4047,0,582,801,0,581,-7697,0,578,2808,0,577,-5691,0,575,-439,0,573,4814,0,571,10066,0,570,1568,0,569,-6931,0,565,3574,0,558,2334,0,556,-6165,0,555,-912,0,553,4340,0,550,1094,0,549,-7404,0,546,11599,0,545,3100,0,544,-5398,0,542,-146,0,538,1860,0,536,-6638,0,533,3867,0,530,620,0,525,2627,0,524,-5872,0,522,-619,0,520,4633,0,518,1387,0,516,-7112,0,514,11891,0,513,3393,0,505,2153,0,504,-6345,0,500,4159,0,497,913,0,496,-7585,0,493,2919,0,492,-5579,0,486,10178,0,485,1679,0,484,-6819,0,480,3686,0,473,2446,0,472,-6053,0,470,-800,0,468,4452,0,466,9704,0,465,1206,0,464,-7293,0,462,11710,0,460,3212,0,459,-5286,0,453,1972,0,451,-6526,0,448,3978,0,445,732,0,440,2738,0,439,-5760,0,436,4745,0,433,1499,0,431,-7e3,0,428,3505,0,420,2265,0,419,-6234,0,416,4271,0,413,1025,0,411,-7474,0,409,11530,0,408,3031,0,407,-5467,0,401,10290,0,400,1791,0,399,-6707,0,396,3797,0,388,2558,0,387,-5941,0,383,4564,0,381,9816,0,380,1318,0,379,-7181,0,375,3324,0,374,-5175,0,368,2084,0,367,-6415,0,363,4090,0,359,-7654,0,357,11349,0,355,2850,0,354,-5648,0,349,10109,0,348,1610,0,347,-6888,0,343,3617,0,335,2377,0,334,-6122,0,331,4383,0,328,1137,0,327,-7362,0,324,11641,0,323,3143,0,322,-5356,0,315,1903,0,314,-6595,0,311,3909,0,303,2669,0,302,-5829,0,297,9928,0,295,1429,0,294,-7069,0,291,3436,0,283,2196,0,282,-6303,0,278,4202,0,274,-7543,0,272,11460,0,271,2962,0,270,-5536,0,264,10221,0,263,1722,0,262,-6776,0,258,3728,0,251,2488,0,250,-6010,0,246,4495,0,243,1249,0,242,-7250,0,240,11753,0,238,3255,0,237,-5244,0,231,2015,0,230,-6484,0,226,4021,0,222,-7724,0,220,11280,0,218,2781,0,217,-5717,0,212,10040,0,211,1541,0,210,-6957,0,206,3547,0,198,2308,0,197,-6191,0,194,4314,0,191,1068,0,190,-7431,0,187,11572,0,186,3074,0,185,-5425,0,180,10332,0,178,1834,0,177,-6665,0,174,3840,0,167,11099,0,166,2600,0,165,-5898,0,158,1360,0,157,-7138,0,154,3367,0,153,-5132,0,146,2127,0,145,-6372,0,141,4133,0,137,-7612,0,135,11391,0,134,2893,0,133,-5606,0,127,10151,0,126,1653,0,125,-6845,0,121,3659,0,115,10918,0,114,2419,0,113,-6079,0,106,1179,0,105,-7319,0,103,11684,0,101,3186,0,100,-5313,0,94,1946,0,93,-6553,0,90,12450,0,89,3952,0,85,-7793,0,83,11210,0,81,2712,0,80,-5786,0,75,9971,0,74,1472,0,73,-7026,0,69,3478,0,61,2238,0,60,-6260,0,57,4245,0,54,999,0,53,-7500,0,50,11503,0,49,3005,0,48,-5494,0,43,10263,0,41,1765,0,40,-6734,0,37,3771,0,33,-7974,0,30,11030,0,29,2531,0,28,-5967,0,21,1291,0,20,-7207,0,17,3297,0,16,-5201,0,9,2058,0,8,-6441,0,4,4064,0,0,-7681,0,-2,11322,0,-3,2824,0,-4,-5675,0,-10,10082,0,-11,1584,0,-12,-6915,0,-16,3590,0,-23,2350,0,-24,-6148,0,-31,1110,0,-32,-7388,0,-34,11615,0,-36,3117,0,-37,-5382,0,-43,1877,0,-44,-6622,0,-48,3883,0,-52,-7862,0,-54,11141,0,-56,2643,0,-57,-5856,0,-63,1403,0,-64,-7095,0,-68,3409,0,-69,-5089,0,-76,2169,0,-77,-6329,0,-80,4176,0,-83,929,0,-84,-7569,0,-87,11434,0,-88,2936,0,-89,-5563,0,-94,10194,0,-95,1696,0,-97,-6803,0,-99,12200,0,-100,3702,0,-101,-4797,0,-104,-8043,0,-107,10960,0,-108,2462,0,-109,-6036,0,-115,1222,0,-117,-7276,0,-120,3228,0,-121,-5270,0,-128,1988,0,-129,-6510,0,-133,3995,0,-137,-7750,0,-139,11253,0,-140,2755,0,-141,-5744,0,-144,13259,0,-148,1515,0,-149,-6984,0,-151,12019,0,-153,3521,0,-154,-4977,0,-160,2281,0,-161,-6217,0,-168,1041,0,-169,-7457,0,-171,11546,0,-173,3047,0,-174,-5451,0,-179,10306,0,-180,1808,0,-181,-6691,0,-185,3814,0,-186,-4685,0,-189,-7931,0,-191,11072,0,-192,2574,0,-194,-5925,0,-200,1334,0,-201,-7165,0,-205,3340,0,-206,-5158,0,-208,13845,0,-212,2100,0,-214,-6398,0,-221,-7638,0,-224,11365,0,-225,2867,0,-226,-5632,0,-231,10125,0,-232,1627,0,-234,-6872,0,-236,12131,0,-237,3633,0,-238,-4866,0,-245,2393,0,-246,-6106,0,-252,1153,0,-254,-7345,0,-257,3159,0,-258,-5339,0,-261,13664,0,-264,10418,0,-265,1919,0,-266,-6579,0,-270,3926,0,-271,-4573,0,-274,-7819,0,-276,11184,0,-277,2686,0,-278,-5813,0,-285,1446,0,-286,-7053,0,-288,11950,0,-290,3452,0,-291,-5047,0,-293,13957,0,-297,2212,0,-298,-6286,0,-303,-4280,0,-306,-7526,0,-308,11477,0,-310,2978,0,-311,-5520,0,-313,13483,0,-316,10237,0,-317,1738,0,-318,-6760,0,-321,12243,0,-322,3745,0,-323,-4754,0,-325,14249,0,-326,-8e3,0,-330,2505,0,-331,-5994,0,-333,13009,0,-335,-3988,0,-337,1265,0,-338,-7234,0,-342,3271,0,-343,-5227,0,-345,13776,0,-348,10530,0,-350,2031,0,-351,-6467,0,-355,-4461,0,-358,-7707,0,-362,2797,0,-363,-5701,0,-365,13302,0,-370,1558,0,-371,-6941,0,-374,3564,0,-375,-4935,0,-378,14068,0,-382,2324,0,-383,-6175,0,-388,-4168,0,-391,-7415,0,-394,3090,0,-396,-5408,0,-398,13595,0,-401,10349,0,-402,1850,0,-403,-6648,0,-407,3856,0,-408,-4642,0,-410,14361,0,-411,-7888,0,-414,2617,0,-416,-5882,0,-420,-3876,0,-422,1377,0,-423,-7122,0,-427,3383,0,-428,-5116,0,-430,13888,0,-434,2143,0,-436,-6356,0,-440,-4349,0,-443,-7595,0,-447,2909,0,-448,-5589,0,-454,1669,0,-456,-6829,0,-458,12174,0,-459,3676,0,-460,-4823,0,-463,14180,0,-463,-8069,0,-467,2436,0,-468,-6063,0,-473,-4057,0,-474,1196,0,-476,-7303,0,-479,3202,0,-480,-5297,0,-483,13707,0,-486,10460,0,-487,1962,0,-488,-6536,0,-493,-4530,0,-495,14473,0,-496,-7776,0,-499,2728,0,-500,-5770,0,-505,-3764,0,-507,1488,0,-508,-7010,0,-510,11993,0,-512,3495,0,-513,-5004,0,-515,13999,0,-519,2255,0,-520,-6244,0,-525,-4237,0,-528,-7484,0,-532,3021,0,-533,-5477,0,-539,1781,0,-541,-6717,0,-543,12286,0,-544,3787,0,-545,-4711,0,-548,14292,0,-548,-7957,0,-552,2547,0,-553,-5951,0,-558,-3945,0,-559,1308,0,-560,15058,0,-561,-7191,0,-564,3314,0,-565,-5185,0,-568,13818,0,-571,10572,0,-572,2074,0,-573,-6425,0,-578,-4418,0,-580,14585,0,-581,-7665,0,-584,2840,0,-585,-5658,0,-590,-3652,0,-592,1600,0,-593,-6898,0,-597,3606,0,-598,-4892,0,-600,14111,0,-604,2367,0,-606,-6132,0,-610,-4126,0,-613,-7372,0,-617,3133,0,-618,-5366,0,-624,1893,0,-626,-6606,0,-630,-4599,0,-633,14404,0,-633,-7845,0,-637,2659,0,-638,-5839,0,-643,-3833,0,-645,1419,0,-646,-7079,0,-649,3426,0,-650,-5073,0,-653,13930,0,-656,10684,0,-657,2186,0,-658,-6313,0,-663,-4307,0,-665,14697,0,-666,-7553,0,-669,2952,0,-671,-5547,0,-675,-3540,0,-677,1712,0,-678,-6786,0,-682,3718,0,-683,-4780,0,-685,14223,0,-688,10977,0,-690,2478,0,-691,-6020,0,-695,-4014,0,-698,-7260,0,-702,3245,0,-703,-5254,0,-710,2005,0,-711,-6494,0,-716,-4487,0,-718,14516,0,-719,-7734,0,-721,11269,0,-722,2771,0,-723,-5727,0,-728,-3721,0,-730,1531,0,-731,-6967,0,-735,3537,0,-736,-4961,0,-738,14042,0,-741,10796,0,-742,2297,0,-743,-6201,0,-748,-4195,0,-751,-7441,0,-755,3064,0,-756,-5435,0,-762,1824,0,-764,-6675,0,-767,3830,0,-768,-4668,0,-771,14335,0,-771,-7915,0,-774,11089,0,-775,2590,0,-776,-5908,0,-781,-3902,0,-783,1350,0,-784,-7148,0,-787,3356,0,-788,-5142,0,-791,13861,0,-795,2117,0,-796,-6382,0,-801,-4376,0,-803,14627,0,-804,-7622,0,-806,11381,0,-807,2883,0,-809,-5616,0,-813,-3609,0,-815,1643,0,-816,-6856,0,-820,3649,0,-821,-4849,0,-823,14154,0,-828,2409,0,-829,-6089,0,-834,-4083,0,-837,-7329,0,-840,3176,0,-841,-5323,0,-848,1936,0,-849,-6563,0,-854,-4557,0,-857,-7803,0,-860,2702,0,-862,-5796,0,-866,-3790,0,-868,1462,0,-869,-7036,0,-873,3468,0,-874,-5030,0,-881,2228,0,-882,-6270,0,-886,-4264,0,-889,14739,0,-889,-7510,0,-893,2995,0,-894,-5504,0,-901,1755,0,-902,-6744,0,-906,3761,0,-907,-4737,0,-909,14266,0,-913,2521,0,-914,-5977,0,-919,-3971,0,-922,-7217,0,-926,3287,0,-927,-5211,0,-933,2047,0,-935,-6451,0,-939,-4445,0,-942,-7691,0,-946,2814,0,-947,-5685,0,-952,-3678,0,-954,1574,0,-955,-6925,0,-959,3580,0,-960,-4918,0,-966,2340,0,-967,-6158,0,-972,-4152,0,-975,14851,0,-975,-7398,0,-979,3106,0,-980,-5392,0,-987,1867,0,-988,-6632,0,-990,12371,0,-991,3873,0,-993,-4626,0,-999,2633,0,-1e3,-5866,0,-1005,-3859,0,-1007,1393,0,-1008,-7106,0,-1012,3399,0,-1013,-5099,0,-1019,2159,0,-1021,-6339,0,-1025,-4333,0,-1028,-7579,0,-1032,2926,0,-1033,-5573,0,-1040,1686,0,-1041,-6813,0,-1044,3692,0,-1046,-4807,0,-1052,2452,0,-1053,16203,0,-1053,-6046,0,-1058,-4040,0,-1061,-7286,0,-1065,3218,0,-1066,-5280,0,-1073,1978,0,-1074,-6520,0,-1077,3985,0,-1079,-4514,0,-1082,-7760,0,-1085,2745,0,-1086,-5754,0,-1091,-3748,0,-1093,1505,0,-1094,-6994,0,-1098,3511,0,-1099,-4987,0,-1105,2271,0,-1107,-6227,0,-1111,-4221,0,-1114,-7467,0,-1118,3037,0,-1119,-5461,0,-1126,1797,0,-1127,-6701,0,-1131,3804,0,-1132,-4695,0,-1138,2564,0,-1140,-5935,0,-1144,-3928,0,-1147,-7175,0,-1151,3330,0,-1152,-5168,0,-1159,2090,0,-1160,-6408,0,-1165,-4402,0,-1168,-7648,0,-1171,2856,0,-1173,-5642,0,-1179,1617,0,-1180,-6882,0,-1184,3623,0,-1185,-4876,0,-1192,2383,0,-1193,-6116,0,-1198,-4109,0,-1201,-7356,0,-1204,3149,0,-1206,-5349,0,-1208,13654,0,-1212,1909,0,-1213,-6589,0,-1217,3915,0,-1218,-4583,0,-1225,2676,0,-1226,-5823,0,-1231,-3817,0,-1233,1436,0,-1234,-7063,0,-1237,3442,0,-1239,-5057,0,-1245,2202,0,-1247,-6296,0,-1251,-4290,0,-1254,-7536,0,-1258,2968,0,-1259,-5530,0,-1262,13473,0,-1266,1728,0,-1267,-6770,0,-1271,3735,0,-1272,-4764,0,-1274,14239,0,-1278,2495,0,-1280,-6004,0,-1284,-3998,0,-1287,-7244,0,-1291,3261,0,-1292,-5237,0,-1299,2021,0,-1300,-6477,0,-1304,4027,0,-1305,-4471,0,-1312,2787,0,-1313,-5711,0,-1315,13292,0,-1319,1547,0,-1321,-6951,0,-1324,3554,0,-1325,-4945,0,-1332,2314,0,-1333,-6185,0,-1338,-4178,0,-1341,-7425,0,-1345,3080,0,-1346,-5418,0,-1348,13585,0,-1353,1840,0,-1354,-6658,0,-1357,3846,0,-1359,-4652,0,-1361,14351,0,-1365,2606,0,-1367,-5892,0,-1369,13111,0,-1373,1367,0,-1374,-7132,0,-1378,3373,0,-1379,-5126,0,-1386,2133,0,-1387,-6366,0,-1392,-4359,0,-1395,-7605,0,-1399,2899,0,-1400,-5599,0,-1402,13404,0,-1403,4905,0,-1407,1659,0,-1408,-6839,0,-1411,3665,0,-1413,-4833,0,-1415,14170,0,-1419,2426,0,-1420,-6073,0,-1425,-4067,0,-1428,-7313,0,-1432,3192,0,-1433,-5307,0,-1440,1952,0,-1441,-6546,0,-1445,3958,0,-1446,-4540,0,-1448,14463,0,-1453,2718,0,-1454,-5780,0,-1456,13223,0,-1461,1478,0,-1462,-7020,0,-1465,3485,0,-1467,-5014,0,-1473,2245,0,-1474,-6254,0,-1477,12749,0,-1479,-4248,0,-1482,-7494,0,-1486,3011,0,-1487,-5487,0,-1490,13516,0,-1491,5017,0,-1494,1771,0,-1495,-6727,0,-1499,3777,0,-1500,-4721,0,-1502,14282,0,-1507,2537,0,-1508,-5961,0,-1510,13042,0,-1513,-3955,0,-1515,1297,0,-1516,-7201,0,-1519,3304,0,-1521,-5195,0,-1527,2064,0,-1529,-6435,0,-1531,12568,0,-1533,-4428,0,-1540,2830,0,-1541,-5668,0,-1544,13335,0,-1545,4836,0,-1548,1590,0,-1549,-6908,0,-1553,3596,0,-1554,-4902,0,-1561,2356,0,-1562,-6142,0,-1565,12861,0,-1567,-4136,0,-1570,-7382,0,-1574,3123,0,-1575,-5376,0,-1577,13627,0,-1582,1883,0,-1583,-6616,0,-1587,3889,0,-1588,-4609,0,-1590,14394,0,-1595,2649,0,-1596,-5849,0,-1598,13154,0,-1599,4655,0,-1602,1409,0,-1604,-7089,0,-1607,3415,0,-1609,-5083,0,-1615,2176,0,-1617,-6323,0,-1619,12680,0,-1621,-4317,0,-1628,2942,0,-1629,-5557,0,-1632,13447,0,-1633,4948,0,-1636,1702,0,-1637,-6796,0,-1641,3708,0,-1642,-4790,0,-1645,14213,0,-1649,2468,0,-1650,-6030,0,-1653,12973,0,-1654,4474,0,-1655,-4024,0,-1657,1228,0,-1658,-7270,0,-1662,3235,0,-1663,-5264,0,-1666,13739,0,-1670,1995,0,-1671,-6504,0,-1674,12499,0,-1676,-4498,0,-1678,14506,0,-1683,2761,0,-1684,-5737,0,-1686,13266,0,-1688,4767,0,-1691,1521,0,-1692,-6977,0,-1696,3527,0,-1697,-4971,0,-1704,2287,0,-1705,-6211,0,-1707,12792,0,-1710,-4205,0,-1717,3054,0,-1718,-5445,0,-1720,13558,0,-1725,1814,0,-1726,-6685,0,-1728,12318,0,-1731,-4678,0,-1733,14325,0,-1737,2580,0,-1739,-5918,0,-1741,13085,0,-1742,4586,0,-1745,1340,0,-1750,3346,0,-1752,-5152,0,-1754,13851,0,-1758,2106,0,-1760,-6392,0,-1762,12611,0,-1764,17863,0,-1765,-4386,0,-1771,2873,0,-1773,-5626,0,-1775,13377,0,-1776,4879,0,-1779,1633,0,-1781,-6866,0,-1784,3639,0,-1786,-4859,0,-1788,14144,0,-1792,2399,0,-1794,-6099,0,-1796,12904,0,-1797,4405,0,-1799,-4093,0,-1805,3165,0,-1807,-5333,0,-1809,13670,0,-1813,1926,0,-1815,-6573,0,-1817,12430,0,-1820,-4567,0,-1822,14436,0,-1826,2692,0,-1828,-5807,0,-1830,13197,0,-1831,4698,0,-1834,1452,0,-1839,3458,0,-1841,-5040,0,-1843,13963,0,-1847,2218,0,-1849,-6280,0,-1851,12723,0,-1854,-4274,0,-1860,2985,0,-1862,-5514,0,-1864,13489,0,-1868,1745,0,-1870,-6754,0,-1872,12249,0,-1875,-4748,0,-1877,14256,0,-1881,2511,0,-1883,-5987,0,-1885,13016,0,-1886,4517,0,-1888,-3981,0,-1890,1271,0,-1895,3277,0,-1896,-5221,0,-1898,13782,0,-1903,2037,0,-1904,-6461,0,-1906,12542,0,-1909,-4455,0,-1911,14548,0,-1916,2804,0,-1917,-5695,0,-1919,13308,0,-1921,4810,0,-1924,1564,0,-1925,-6935,0,-1930,-4928,0,-1932,14075,0,-1937,2330,0,-1938,-6168,0,-1941,12835,0,-1943,-4162,0,-1950,3096,0,-1951,-5402,0,-1954,13601,0,-1958,1856,0,-1959,-6642,0,-1962,12361,0,-1964,-4636,0,-1967,14367,0,-1971,2623,0,-1972,-5876,0,-1975,13127,0,-1976,4629,0,-1979,1383,0,-1984,3389,0,-1986,-5109,0,-1988,13894,0,-1992,2149,0,-1994,-6349,0,-1996,12654,0,-1999,-4343,0,-2001,14660,0,-2006,2915,0,-2007,-5583,0,-2009,13420,0,-2014,1676,0,-2015,-6823,0,-2017,12180,0,-2020,-4817,0,-2022,14186,0,-2027,2442,0,-2028,-6057,0,-2031,12947,0,-2032,4448,0,-2033,-4050,0,-2040,3208,0,-2041,-5290,0,-2044,13713,0,-2048,1968,0,-2049,-6530,0,-2052,12473,0,-2054,-4524,0,-2057,14479,0,-2061,2735,0,-2062,16485,0,-2063,-5764,0,-2065,13239,0,-2066,4741,0,-2069,1495,0,-2071,-7004,0,-2073,11999,0,-2076,-4998,0,-2078,14006,0,-2083,2261,0,-2084,-6237,0,-2086,12766,0,-2089,-4231,0,-2091,14772,0,-2096,3027,0,-2097,-5471,0,-2100,13532,0,-2104,1787,0,-2105,-6711,0,-2108,12292,0,-2110,-4705,0,-2113,14298,0,-2117,2554,0,-2119,-5945,0,-2121,13058,0,-2122,4560,0,-2129,11818,0,-2131,3320,0,-2132,-5178,0,-2134,13825,0,-2139,2080,0,-2140,-6418,0,-2142,12585,0,-2145,-4412,0,-2148,14591,0,-2152,2846,0,-2153,16597,0,-2153,-5652,0,-2156,13351,0,-2160,1606,0,-2161,-6892,0,-2164,12111,0,-2167,-4886,0,-2169,14117,0,-2173,2373,0,-2175,-6126,0,-2177,12877,0,-2179,4379,0,-2180,-4119,0,-2182,14884,0,-2185,11638,0,-2187,3139,0,-2188,-5359,0,-2191,13644,0,-2195,1899,0,-2196,-6599,0,-2199,12404,0,-2201,-4593,0,-2204,14410,0,-2208,2665,0,-2210,-5833,0,-2212,13170,0,-2213,4672,0,-2220,11930,0,-2222,3432,0,-2223,-5067,0,-2225,13936,0,-2230,2192,0,-2231,-6307,0,-2234,12697,0,-2236,-4300,0,-2239,14703,0,-2242,11457,0,-2243,2958,0,-2244,-5540,0,-2247,13463,0,-2251,1718,0,-2253,-6780,0,-2255,12223,0,-2258,-4774,0,-2260,14229,0,-2265,2485,0,-2266,-6014,0,-2269,12989,0,-2270,4491,0,-2274,14995,0,-2277,11749,0,-2278,3251,0,-2280,-5248,0,-2282,13756,0,-2287,2011,0,-2288,-6487,0,-2290,12516,0,-2293,-4481,0,-2295,14522,0,-2300,2777,0,-2301,-5721,0,-2304,13282,0,-2308,1537,0,-2309,-6961,0,-2312,12042,0,-2313,3544,0,-2315,-4955,0,-2317,14048,0,-2322,2304,0,-2323,-6195,0,-2325,12808,0,-2331,14815,0,-2334,11568,0,-2335,3070,0,-2336,-5428,0,-2339,13575,0,-2343,1830,0,-2345,-6668,0,-2347,12335,0,-2350,-4662,0,-2352,14341,0,-2357,2596,0,-2358,-5902,0,-2361,13101,0,-2362,4603,0,-2366,15107,0,-2369,11861,0,-2370,3363,0,-2372,-5136,0,-2374,13867,0,-2379,2123,0,-2380,-6376,0,-2383,12627,0,-2388,14634,0,-2391,11388,0,-2392,2889,0,-2393,-5609,0,-2396,13394,0,-2401,1649,0,-2402,-6849,0,-2404,12154,0,-2407,-4843,0,-2410,14160,0,-2414,2415,0,-2415,-6083,0,-2418,12920,0,-2419,4422,0,-2423,14926,0,-2426,11680,0,-2428,3182,0,-2429,-5317,0,-2431,13686,0,-2436,1942,0,-2437,-6557,0,-2440,12447,0,-2445,14453,0,-2450,2708,0,-2451,-5790,0,-2453,13213,0,-2455,4714,0,-2458,1468,0,-2459,15219,0,-2459,-7030,0,-2462,11973,0,-2464,-5024,0,-2467,13979,0,-2471,2235,0,-2473,-6264,0,-2475,12739,0,-2481,14745,0,-2484,11499,0,-2485,3001,0,-2486,-5498,0,-2489,13506,0,-2493,1761,0,-2495,-6737,0,-2497,12266,0,-2503,14272,0,-2507,2527,0,-2508,-5971,0,-2511,13032,0,-2512,4533,0,-2516,15038,0,-2519,11792,0,-2521,3294,0,-2522,-5205,0,-2525,13798,0,-2529,2054,0,-2530,-6445,0,-2533,12558,0,-2538,14565,0,-2543,2820,0,-2544,-5678,0,-2547,13325,0,-2551,1580,0,-2553,-6918,0,-2555,12085,0,-2558,-4912,0,-2560,14091,0,-2565,2346,0,-2566,-6152,0,-2569,12851,0,-2574,14857,0,-2577,11611,0,-2579,3113,0,-2580,-5386,0,-2583,13617,0,-2587,1873,0,-2588,-6626,0,-2591,12377,0,-2596,14384,0,-2601,2639,0,-2602,-5859,0,-2605,13144,0,-2610,15150,0,-2613,11904,0,-2616,-5093,0,-2619,13910,0,-2623,2165,0,-2624,-6333,0,-2627,12670,0,-2632,14676,0,-2636,11430,0,-2637,2932,0,-2638,-5567,0,-2641,13436,0,-2645,1692,0,-2647,-6807,0,-2649,12197,0,-2655,14203,0,-2659,2458,0,-2661,-6040,0,-2663,12963,0,-2668,14969,0,-2672,11723,0,-2673,3224,0,-2674,-5274,0,-2677,13729,0,-2682,1985,0,-2683,-6514,0,-2686,12489,0,-2691,14495,0,-2695,2751,0,-2697,-5748,0,-2699,13256,0,-2705,15262,0,-2705,-6987,0,-2708,12016,0,-2711,-4981,0,-2713,14022,0,-2718,2277,0,-2719,-6221,0,-2722,12782,0,-2727,14788,0,-2730,11542,0,-2732,3044,0,-2733,-5455,0,-2736,13548,0,-2740,1804,0,-2742,-6695,0,-2744,12308,0,-2750,14315,0,-2754,2570,0,-2756,-5928,0,-2758,13075,0,-2764,15081,0,-2767,11835,0,-2770,-5162,0,-2772,13841,0,-2777,2096,0,-2778,-6402,0,-2781,12601,0,-2786,14607,0,-2791,2863,0,-2792,-5636,0,-2795,13367,0,-2799,1623,0,-2801,-6876,0,-2803,12127,0,-2806,-4869,0,-2809,14134,0,-2813,2389,0,-2815,-6109,0,-2817,12894,0,-2823,14900,0,-2826,11654,0,-2827,3155,0,-2829,-5343,0,-2831,13660,0,-2836,1915,0,-2837,-6583,0,-2840,12420,0,-2845,14426,0,-2850,2682,0,-2851,-5817,0,-2854,13186,0,-2860,15193,0,-2860,-7057,0,-2863,11947,0,-2866,-5050,0,-2868,13953,0,-2873,2208,0,-2874,-6290,0,-2877,12713,0,-2882,14719,0,-2886,11473,0,-2887,2974,0,-2888,-5524,0,-2891,13479,0,-2896,1735,0,-2897,-6764,0,-2900,12239,0,-2905,14245,0,-2910,2501,0,-2911,-5998,0,-2914,13006,0,-2919,15012,0,-2923,11766,0,-2925,-5231,0,-2928,13772,0,-2933,2027,0,-2934,-6471,0,-2937,12532,0,-2942,14538,0,-2947,2794,0,-2948,-5705,0,-2951,13298,0,-2956,15304,0,-2957,-6945,0,-2960,12058,0,-2965,14065,0,-2970,2320,0,-2971,-6178,0,-2974,12825,0,-2979,14831,0,-2983,11585,0,-2984,3086,0,-2985,-5412,0,-2988,13591,0,-2993,1846,0,-2994,-6652,0,-2997,12351,0,-3002,14357,0,-3007,2613,0,-3008,-5886,0,-3011,13117,0,-3017,15124,0,-3017,-7126,0,-3020,11877,0,-3023,-5119,0,-3025,13884,0,-3030,2139,0,-3032,-6359,0,-3034,12644,0,-3040,14650,0,-3045,2905,0,-3046,-5593,0,-3049,13410,0,-3055,-6833,0,-3058,12170,0,-3063,14176,0,-3068,2432,0,-3069,-6067,0,-3072,12936,0,-3077,14943,0,-3081,11697,0,-3083,-5300,0,-3086,13703,0,-3091,1958,0,-3092,-6540,0,-3095,12463,0,-3101,14469,0,-3105,2724,0,-3107,-5774,0,-3110,13229,0,-3115,15235,0,-3116,-7014,0,-3118,11989,0,-3124,13995,0,-3129,2251,0,-3130,-6248,0,-3133,12756,0,-3138,14762,0,-3145,-5481,0,-3147,13522,0,-3154,-6721,0,-3156,12282,0,-3162,14288,0,-3167,2544,0,-3168,-5955,0,-3176,15054,0,-3180,11808,0,-3183,-5189,0,-3185,13815,0,-3190,2070,0,-3192,-6428,0,-3194,12575,0,-3200,14581,0,-3205,2836,0,-3206,-5662,0,-3209,13341,0,-3215,-6902,0,-3218,12101,0,-3223,14107,0,-3228,2363,0,-3230,-6136,0,-3238,14874,0,-3242,11627,0,-3244,-5369,0,-3247,13634,0,-3252,1889,0,-3253,-6609,0,-3256,12394,0,-3262,14400,0,-3267,2655,0,-3268,-5843,0,-3276,15166,0,-3277,-7083,0,-3280,11920,0,-3285,13926,0,-3290,2182,0,-3292,-6317,0,-3300,14693,0,-3306,-5550,0,-3309,13453,0,-3316,-6790,0,-3318,12213,0,-3324,14219,0,-3329,2474,0,-3330,-6024,0,-3339,14985,0,-3342,11739,0,-3353,2001,0,-3354,-6498,0,-3363,14512,0,-3369,-5731,0,-3378,-6971,0,-3381,12032,0,-3387,14038,0,-3393,-6205,0,-3402,14804,0,-3405,11558,0,-3408,-5439,0,-3411,13565,0,-3417,-6678,0,-3426,14331,0,-3432,-5912,0,-3441,15097,0,-3441,-7152,0,-3444,11851,0,-3450,13857,0,-3456,-6386,0,-3465,14624,0,-3471,-5619,0,-3481,-6859,0,-3489,14150,0,-3496,-6093,0,-3504,14916,0,-3520,-6567,0,-3529,14443,0,-3535,-5800,0,-3545,-7040,0,-3553,13969,0,-3560,-6274,0,-3569,14735,0,-3584,-6748,0,-3593,14262,0,-3600,-5981,0,-3609,-7221,0,-3624,-6455,0,-3633,14554,0,-3640,-5689,0,-3649,-6928,0,-3658,14081,0,-3665,-6162,0,-3673,14847,0,-3690,-6636,0,-3698,14374,0,-3705,-5869,0,-3715,-7109,0,-3730,-6343,0,-3739,14666,0,-3755,-6817,0,-3764,14193,0,-3771,-6050,0,-3780,-7290,0,-3796,-6524,0,-3801,17731,0,-3822,-6998,0,-3837,-6231,0,-3863,-6705,0,-3868,17551,0,-3888,-7178,0,-3904,-6412,0,-3930,-6886,0,-3972,-6593,0,-3977,17662,0,-3998,-7067,0,-4014,-6300,0,-4040,-6774,0,-4067,-7248,0,-4083,-6481,0,-4092,14528,0,-4109,-6955,0,-4115,17301,0,-4135,14821,0,-4152,-6662,0,-4179,-7136,0,-4205,14640,0,-4223,-6843,0,-4266,-6550,0,-4294,-7024,0,-4299,17231,0,-4338,-6731,0,-4365,-7205,0,-4371,17051,0,-4410,-6912,0,-4438,-7386,0,-4444,16870,0,-4455,-6619,0,-4484,-7093,0,-4529,-6800,0,-4558,-7274,0,-4564,16981,0,-4604,-6981,0,-4633,-7455,0,-4639,16801,0,-4680,-7162,0,-4727,-6869,0,-4757,-7343,0,-4805,-7050,0,-4835,-7524,0,-4854,-6758,0,-4884,-7231,0,-4933,-6939,0,-4964,-7412,0,-5014,-7119,0,-5097,-7300,0,-5148,-7008,0,-5180,-7481,0,-5233,-7189,0,-5286,-6896,0,-5319,-7369,0,-5429,-6784,0,-5519,-6965,0],lite:[8328,-3720,0,8287,-6966,0,8225,-4960,0,8189,-8206,0,8168,-2953,0,8134,-6200,0,8083,-4193,0,8077,9557,0,8052,-7439,0,8034,-2187,0,8005,-5433,0,7960,-3427,0,7943,1825,0,7890,-4667,0,7865,-7913,0,7850,-2661,0,7825,-5907,0,7786,-3901,0,7726,-5141,0,7704,-8387,0,7691,-3134,0,7686,10616,0,7669,-6380,0,7635,-4374,0,7610,6130,0,7601,-2368,0,7597,11383,0,7593,-10866,0,7581,-5614,0,7549,-3608,0,7545,10143,0,7498,-4848,0,7494,8903,0,7479,-8094,0,7475,5657,0,7467,-2842,0,7464,10909,0,7460,-11340,0,7419,-4082,0,7415,9669,0,7390,-2075,0,7372,-5321,0,7369,8429,0,7344,-3315,0,7341,10436,0,7337,-11814,0,7313,12442,0,7309,-9807,0,7299,-4555,0,7296,9196,0,7272,-2549,0,7269,11202,0,7265,-11047,0,7229,-3789,0,7226,9962,0,7222,-12287,0,7200,11968,0,7187,-5029,0,7184,8722,0,7174,13974,0,7171,-8275,0,7168,5476,0,7161,-3023,0,7158,10728,0,7155,-11521,0,7143,7482,0,7133,12734,0,7130,-9515,0,7124,17987,0,7121,-4262,0,7118,9488,0,7108,14741,0,7105,-7509,0,7096,-2256,0,7093,11495,0,7090,-10755,0,7078,8248,0,7069,13501,0,7066,-8748,0,7057,-3496,0,7054,10255,0,7045,15507,0,7039,7009,0,7036,-15241,0,7030,12261,0,7018,-4736,0,7015,9015,0,7007,14267,0,7004,-7982,0,6995,-2730,0,6992,11021,0,6989,-11228,0,6986,2523,0,6978,7775,0,6975,-14474,0,6969,13027,0,6966,-9222,0,6958,-3970,0,6955,9781,0,6952,-12468,0,6946,15033,0,6943,-7216,0,6938,-15714,0,6932,11787,0,6929,-10462,0,6926,3289,0,6918,8541,0,6910,13793,0,6907,-8456,0,6898,-3203,0,6896,10547,0,6893,-11702,0,6890,2049,0,6887,15800,0,6879,-14948,0,6874,12554,0,6865,17806,0,6863,-4443,0,6860,9307,0,6857,-12942,0,6852,14560,0,6846,6061,0,6843,-16188,0,6838,11314,0,6833,2815,0,6830,16566,0,6825,8068,0,6822,-14182,0,6817,13320,0,6814,-8929,0,6806,-3677,0,6803,10074,0,6801,-12175,0,6798,1575,0,6795,15326,0,6793,-6923,0,6790,6828,0,6787,-15422,0,6782,12080,0,6777,3582,0,6774,17332,0,6771,-4917,0,6769,8834,0,6766,-13415,0,6761,14086,0,6758,-8163,0,6756,5588,0,6748,10840,0,6745,-11409,0,6743,2342,0,6740,16092,0,6735,7594,0,6732,-14655,0,6727,12846,0,6725,-9403,0,6719,-17901,0,6717,-4151,0,6714,9600,0,6712,-12649,0,6707,14852,0,6702,6354,0,6699,-15895,0,6694,11606,0,6691,-10643,0,6689,3108,0,6686,16859,0,6681,8360,0,6679,-13889,0,6674,13613,0,6671,-8637,0,6669,5114,0,6666,-17135,0,6661,10366,0,6659,-11883,0,6656,1868,0,6654,15619,0,6651,-6630,0,6649,7120,0,6646,-15129,0,6641,12373,0,6639,-9877,0,6636,3874,0,6634,17625,0,6631,-4624,0,6629,9127,0,6626,-13123,0,6621,14379,0,6616,5880,0,6609,11133,0,6606,-11116,0,6604,2634,0,6602,16385,0,6597,7887,0,6594,-14363,0,6589,13139,0,6587,-9110,0,6584,4641,0,6582,-17609,0,6580,-3858,0,6577,9893,0,6575,-12356,0,6572,1394,0,6570,15145,0,6567,-7104,0,6565,6647,0,6563,-15602,0,6560,-1852,0,6558,11899,0,6555,-10350,0,6553,3401,0,6551,17151,0,6548,-5098,0,6546,8653,0,6543,-13596,0,6539,13905,0,6534,5407,0,6527,10659,0,6524,-11590,0,6519,15911,0,6515,7413,0,6512,-14836,0,6508,12665,0,6505,-9584,0,6503,4167,0,6501,17918,0,6498,-4332,0,6496,9419,0,6493,-12830,0,6489,14672,0,6486,-7578,0,6484,6173,0,6482,-16076,0,6479,-2325,0,6477,11425,0,6475,-10824,0,6472,2927,0,6470,16678,0,6465,8179,0,6463,-14070,0,6458,13432,0,6456,-8818,0,6454,4933,0,6451,-17316,0,6447,10186,0,6445,-12064,0,6442,1687,0,6440,15438,0,6438,-6811,0,6435,6939,0,6433,-15310,0,6431,-1559,0,6428,12192,0,6426,-10057,0,6422,17444,0,6419,-4805,0,6417,8946,0,6415,-13304,0,6410,14198,0,6406,5700,0,6399,10952,0,6396,-11297,0,6394,2453,0,6392,16204,0,6387,7706,0,6385,-14543,0,6381,12958,0,6378,-9291,0,6376,4460,0,6369,9712,0,6367,-12537,0,6365,1214,0,6363,14964,0,6358,6466,0,6356,-15783,0,6351,11718,0,6349,-10531,0,6347,3220,0,6345,16971,0,6340,8472,0,6338,-13777,0,6334,13724,0,6331,-8525,0,6329,5226,0,6327,-17023,0,6323,10478,0,6320,-11771,0,6316,15731,0,6314,-6519,0,6311,7232,0,6309,-15017,0,6305,12484,0,6303,-9765,0,6300,3986,0,6298,17737,0,6296,-4512,0,6294,9238,0,6292,-13011,0,6290,740,0,6287,14491,0,6283,5992,0,6281,-16257,0,6276,11245,0,6274,-11005,0,6272,2746,0,6270,16497,0,6266,7998,0,6263,-14251,0,6259,13251,0,6255,4752,0,6248,10005,0,6246,-12245,0,6244,1506,0,6242,15257,0,6237,6759,0,6235,-15491,0,6231,12011,0,6229,-10238,0,6227,3512,0,6225,17263,0,6220,8765,0,6218,-13484,0,6214,14017,0,6210,5519,0,6203,10771,0,6201,-11478,0,6199,2273,0,6197,16023,0,6193,7525,0,6191,-14724,0,6186,12777,0,6184,-9472,0,6182,4279,0,6176,9531,0,6174,-12718,0,6172,1033,0,6169,14783,0,6167,-7466,0,6165,6285,0,6163,-15964,0,6159,11537,0,6157,-10712,0,6155,3039,0,6153,16790,0,6149,8291,0,6146,-13958,0,6142,13543,0,6138,5045,0,6132,10297,0,6130,-11952,0,6126,15550,0,6122,7051,0,6119,-15198,0,6115,12304,0,6113,-9946,0,6111,3805,0,6107,-4693,0,6105,9057,0,6103,-13192,0,6101,559,0,6099,14310,0,6095,5811,0,6093,-16438,0,6089,11064,0,6087,-11186,0,6084,2565,0,6082,16316,0,6078,7818,0,6076,-14432,0,6072,13070,0,6068,4571,0,6062,9824,0,6060,-12425,0,6058,1325,0,6056,15076,0,6054,-7173,0,6052,6578,0,6050,-15672,0,6046,11830,0,6044,-10419,0,6042,3332,0,6040,17082,0,6036,8584,0,6034,-13665,0,6030,13836,0,6026,5338,0,6020,10590,0,6018,-11659,0,6010,7344,0,6008,-14905,0,6004,12596,0,6002,-9653,0,6e3,4098,0,5994,9350,0,5992,-12899,0,5990,852,0,5988,14602,0,5986,-7647,0,5984,6104,0,5982,-16145,0,5978,11356,0,5976,-10893,0,5974,2858,0,5968,8110,0,5962,13363,0,5958,4864,0,5952,10116,0,5950,-12133,0,5948,1618,0,5946,15369,0,5942,6870,0,5937,12123,0,5935,-10127,0,5933,3624,0,5927,8877,0,5925,-13373,0,5921,14129,0,5917,5630,0,5911,10883,0,5909,-11366,0,5907,2384,0,5905,16135,0,5902,7637,0,5896,12889,0,5892,4391,0,5886,9643,0,5884,-12606,0,5882,1144,0,5878,-7354,0,5876,6397,0,5871,11649,0,5869,-10600,0,5867,3151,0,5861,8403,0,5855,13655,0,5852,5157,0,5846,10409,0,5844,-11840,0,5838,-6588,0,5836,7163,0,5831,12415,0,5829,-9834,0,5827,3917,0,5821,9169,0,5819,-13080,0,5812,5923,0,5806,11175,0,5804,-11074,0,5802,2677,0,5797,7929,0,5791,13182,0,5787,4683,0,5782,9936,0,5780,-12314,0,5778,1437,0,5774,-7061,0,5772,6689,0,5770,-15560,0,5767,11942,0,5765,-10307,0,5763,3443,0,5757,8696,0,5752,13948,0,5748,5450,0,5743,10702,0,5741,-11547,0,5739,2203,0,5737,15954,0,5735,-6295,0,5733,7456,0,5728,12708,0,5726,-9541,0,5724,4210,0,5719,9462,0,5717,-12787,0,5715,964,0,5711,-7535,0,5709,6216,0,5704,11468,0,5702,-10781,0,5700,2970,0,5695,8222,0,5691,-276,0,5689,13474,0,5686,4976,0,5680,10228,0,5678,-12021,0,5673,-6769,0,5671,6982,0,5666,12234,0,5664,-10015,0,5662,3736,0,5657,8988,0,5648,5742,0,5642,10995,0,5640,-11255,0,5639,2496,0,5637,16247,0,5633,7748,0,5628,13001,0,5626,-9248,0,5624,4502,0,5619,9755,0,5617,-12495,0,5612,-7242,0,5610,6509,0,5605,11761,0,5603,-10488,0,5601,3262,0,5596,8515,0,5587,5269,0,5581,10521,0,5580,-11728,0,5576,15773,0,5574,-6476,0,5573,7275,0,5567,12527,0,5565,-9722,0,5564,4029,0,5558,9281,0,5557,-12968,0,5551,-7716,0,5550,6035,0,5548,-16214,0,5544,11287,0,5543,-10962,0,5541,2789,0,5536,8041,0,5532,-457,0,5530,13293,0,5529,-8956,0,5527,4795,0,5522,10047,0,5520,-12202,0,5515,-6950,0,5513,6801,0,5508,12054,0,5506,-10196,0,5504,3555,0,5499,8807,0,5490,5561,0,5485,10814,0,5483,-11436,0,5482,2315,0,5480,16066,0,5478,-6183,0,5476,7568,0,5471,12820,0,5469,-9429,0,5468,4321,0,5463,9574,0,5461,-12675,0,5456,-7423,0,5454,6328,0,5449,11580,0,5447,-10669,0,5445,3082,0,5440,8334,0,5437,-165,0,5435,13586,0,5433,-8663,0,5432,5088,0,5427,10340,0,5425,-11909,0,5423,1842,0,5422,15592,0,5420,-6657,0,5418,7094,0,5413,12346,0,5411,-9903,0,5410,3848,0,5404,9100,0,5398,-7897,0,5396,5854,0,5391,11106,0,5389,-11143,0,5388,2608,0,5384,-5891,0,5382,7860,0,5379,-638,0,5377,13113,0,5376,-9137,0,5374,4614,0,5369,9866,0,5367,-12383,0,5366,1368,0,5362,-7130,0,5361,6620,0,5356,11873,0,5354,-10377,0,5352,3374,0,5347,8627,0,5342,13879,0,5341,-8370,0,5339,5380,0,5334,10633,0,5332,-11616,0,5330,2134,0,5329,15885,0,5327,-6364,0,5325,7387,0,5320,12639,0,5319,-9610,0,5317,4141,0,5312,9393,0,5311,-12856,0,5309,894,0,5306,-7604,0,5304,6147,0,5299,11399,0,5297,-10850,0,5296,2901,0,5292,-5598,0,5291,8153,0,5287,-345,0,5286,13405,0,5284,-8844,0,5282,4907,0,5277,10159,0,5276,-12090,0,5274,1661,0,5271,-6838,0,5269,6913,0,5264,12165,0,5263,-10084,0,5261,3667,0,5256,8919,0,5251,14172,0,5248,5673,0,5243,10925,0,5241,-11324,0,5240,2427,0,5236,-6071,0,5235,7679,0,5232,-819,0,5230,12932,0,5228,-9318,0,5227,4433,0,5222,9686,0,5220,-12564,0,5219,1187,0,5215,-7311,0,5214,6439,0,5209,11692,0,5207,-10557,0,5206,3193,0,5201,8446,0,5197,-53,0,5196,13698,0,5194,-8551,0,5193,5200,0,5188,10452,0,5186,-11797,0,5185,1953,0,5183,15704,0,5181,-6545,0,5180,7206,0,5175,12458,0,5173,-9791,0,5172,3960,0,5167,9212,0,5164,714,0,5160,-7785,0,5159,5966,0,5154,11218,0,5152,-11031,0,5151,2720,0,5148,-5779,0,5146,7972,0,5141,13224,0,5140,-9025,0,5138,4726,0,5133,9978,0,5132,-12271,0,5130,1480,0,5127,-7019,0,5125,6732,0,5120,11984,0,5119,-10265,0,5117,3486,0,5113,8738,0,5109,240,0,5108,13991,0,5106,-8259,0,5105,5492,0,5100,10745,0,5098,-11505,0,5097,2246,0,5094,-6252,0,5092,7498,0,5087,12751,0,5086,-9498,0,5084,4252,0,5079,9505,0,5076,1006,0,5073,-7492,0,5071,6259,0,5067,11511,0,5065,-10738,0,5064,3012,0,5059,8265,0,5056,-234,0,5054,13517,0,5053,-8732,0,5051,5019,0,5046,10271,0,5045,-11978,0,5043,1773,0,5040,-6726,0,5039,7025,0,5034,12277,0,5032,-9972,0,5031,3779,0,5026,9031,0,5023,533,0,5021,14283,0,5020,-7966,0,5018,5785,0,5014,11037,0,5012,-11212,0,5010,2539,0,5006,7791,0,5001,13043,0,5e3,-9206,0,4998,4545,0,4993,9797,0,4992,-12452,0,4990,1299,0,4987,-7200,0,4986,6551,0,4981,11804,0,4979,-10446,0,4978,3305,0,4973,8557,0,4970,59,0,4969,13810,0,4967,-8439,0,4966,5311,0,4961,10564,0,4959,-11686,0,4958,2065,0,4953,7318,0,4949,12570,0,4947,-9679,0,4946,4071,0,4941,9324,0,4938,825,0,4935,-7673,0,4933,6078,0,4929,11330,0,4927,-10919,0,4926,2832,0,4923,-5667,0,4921,8084,0,4917,13336,0,4915,-8913,0,4914,4838,0,4909,10090,0,4907,-12159,0,4906,1592,0,4903,-6907,0,4901,6844,0,4897,12096,0,4895,-10153,0,4894,3598,0,4889,8850,0,4886,352,0,4883,-8147,0,4882,5604,0,4877,10856,0,4876,-11393,0,4874,2358,0,4870,7610,0,4865,12863,0,4864,-9387,0,4862,4364,0,4858,9616,0,4855,1118,0,4852,-7380,0,4850,6370,0,4845,11623,0,4844,-10627,0,4842,3124,0,4839,-5374,0,4838,8377,0,4835,-122,0,4833,13629,0,4832,-8620,0,4830,5130,0,4826,10383,0,4825,-11866,0,4823,1884,0,4820,-6614,0,4819,7137,0,4814,12389,0,4813,-9860,0,4811,3891,0,4807,9143,0,4804,644,0,4801,-7854,0,4799,5897,0,4795,11149,0,4793,-11100,0,4792,2651,0,4789,-5848,0,4787,7903,0,4783,13155,0,4781,-9094,0,4780,4657,0,4775,9909,0,4774,-12340,0,4772,1411,0,4769,-7088,0,4768,6663,0,4764,11915,0,4762,-10334,0,4761,3417,0,4756,8669,0,4753,171,0,4750,-8328,0,4749,5423,0,4744,10675,0,4743,-11574,0,4741,2177,0,4737,7429,0,4733,12682,0,4731,-9568,0,4730,4183,0,4725,9436,0,4722,937,0,4719,-7561,0,4718,6189,0,4713,11442,0,4712,-10807,0,4711,2943,0,4708,-5555,0,4706,8196,0,4702,13448,0,4700,-8801,0,4699,4950,0,4694,10202,0,4693,-12047,0,4692,1703,0,4689,-6795,0,4687,6956,0,4683,12208,0,4681,-10041,0,4676,8962,0,4673,464,0,4671,14214,0,4670,-8035,0,4668,5716,0,4664,10968,0,4662,-11281,0,4661,2470,0,4657,7722,0,4652,12974,0,4651,-9275,0,4649,4476,0,4645,9728,0,4642,1230,0,4639,-7269,0,4638,6482,0,4634,11734,0,4632,-10515,0,4631,3236,0,4626,8488,0,4623,-10,0,4622,13741,0,4621,-8509,0,4615,10495,0,4613,-11755,0,4612,1996,0,4609,-6502,0,4608,7248,0,4603,12501,0,4602,-9748,0,4600,4002,0,4596,9255,0,4593,756,0,4590,-7742,0,4589,6009,0,4585,11261,0,4583,-10988,0,4582,2762,0,4578,8015,0,4573,13267,0,4572,-8982,0,4570,4769,0,4566,10021,0,4565,-12228,0,4563,1523,0,4560,-6976,0,4559,6775,0,4555,12027,0,4553,-10222,0,4552,3529,0,4548,8781,0,4545,283,0,4542,-8216,0,4540,5535,0,4536,10787,0,4535,-11462,0,4533,2289,0,4531,-6210,0,4529,7541,0,4525,12793,0,4523,-9456,0,4522,4295,0,4518,9547,0,4515,1049,0,4512,-7450,0,4511,6301,0,4507,11554,0,4505,-10696,0,4499,8307,0,4495,13560,0,4494,-8689,0,4488,10314,0,4487,-11936,0,4485,1815,0,4481,7068,0,4477,12320,0,4476,-9929,0,4474,3821,0,4470,9074,0,4467,575,0,4464,-7923,0,4463,5828,0,4459,11080,0,4457,-11169,0,4456,2582,0,4452,7834,0,4448,13086,0,4446,-9163,0,4445,4588,0,4441,9840,0,4435,-7157,0,4434,6594,0,4429,11846,0,4428,-10403,0,4423,8600,0,4420,102,0,4417,-8397,0,4416,5354,0,4411,10606,0,4410,-11643,0,4409,2108,0,4404,7360,0,4400,12613,0,4399,-9637,0,4398,4114,0,4393,9366,0,4388,-7630,0,4386,6120,0,4382,11373,0,4381,-10877,0,4375,8127,0,4371,13379,0,4370,-8870,0,4364,10133,0,4363,-12116,0,4362,1634,0,4358,6887,0,4353,12139,0,4352,-10110,0,4347,8893,0,4344,394,0,4342,14145,0,4341,-8104,0,4340,5647,0,4336,10899,0,4334,-11350,0,4333,2401,0,4329,7653,0,4326,-845,0,4325,12905,0,4323,-9344,0,4322,4407,0,4318,9659,0,4315,1161,0,4312,-7338,0,4311,6413,0,4307,11665,0,4305,-10584,0,4300,8419,0,4297,-79,0,4295,-8578,0,4289,10425,0,4288,-11824,0,4286,1927,0,4282,7179,0,4278,12432,0,4277,-9818,0,4271,9186,0,4266,-7811,0,4265,5939,0,4261,11192,0,4259,-11057,0,4258,2693,0,4254,7946,0,4251,-553,0,4248,-9051,0,4247,4700,0,4243,9952,0,4242,-12297,0,4236,6706,0,4232,11958,0,4231,-10291,0,4226,8712,0,4223,214,0,4220,-8285,0,4219,5466,0,4215,10718,0,4213,-11531,0,4212,2220,0,4208,7472,0,4204,12724,0,4203,-9525,0,4201,4226,0,4197,9478,0,4192,-7519,0,4191,6232,0,4187,11484,0,4185,-10765,0,4180,8238,0,4177,-260,0,4175,-8759,0,4169,10245,0,4168,-12005,0,4163,6998,0,4159,12251,0,4157,-9998,0,4152,9005,0,4147,-7992,0,4145,5759,0,4141,11011,0,4140,-11238,0,4139,2512,0,4135,7765,0,4132,-734,0,4129,-9232,0,4128,4519,0,4124,9771,0,4117,6525,0,4113,11777,0,4112,-10472,0,4111,3279,0,4107,8531,0,4104,33,0,4102,-8466,0,4096,10537,0,4095,-11712,0,4094,2039,0,4090,7291,0,4086,12543,0,4084,-9706,0,4083,4045,0,4079,9297,0,4074,-7700,0,4073,6051,0,4069,11304,0,4067,-10946,0,4062,8057,0,4059,-441,0,4057,-8939,0,4055,4811,0,4052,10064,0,4050,-12186,0,4049,1565,0,4045,6818,0,4040,-10179,0,4038,3571,0,4035,8824,0,4031,14076,0,4029,-8173,0,4028,5578,0,4024,10830,0,4023,-11419,0,4021,2332,0,4018,7584,0,4014,12836,0,4012,-9413,0,4011,4338,0,4007,9590,0,4001,6344,0,3997,11596,0,3995,-10653,0,3994,3098,0,3990,8350,0,3988,-148,0,3985,-8647,0,3980,10356,0,3979,-11893,0,3973,7110,0,3968,-9887,0,3967,3864,0,3963,9116,0,3958,-7880,0,3957,5870,0,3953,11123,0,3951,-11127,0,3950,2624,0,3946,7877,0,3944,-622,0,3941,-9120,0,3940,4630,0,3936,9883,0,3935,-12366,0,3929,6637,0,3926,11889,0,3924,-10360,0,3923,3391,0,3919,8643,0,3914,-8354,0,3913,5397,0,3909,10649,0,3908,-11600,0,3906,2151,0,3902,7403,0,3899,12655,0,3897,-9594,0,3896,4157,0,3892,9409,0,3887,-7588,0,3886,6163,0,3882,11415,0,3881,-10834,0,3879,2917,0,3876,8169,0,3873,-329,0,3870,-8828,0,3865,10175,0,3864,-12074,0,3859,6929,0,3854,-10068,0,3853,3683,0,3849,8936,0,3844,-8061,0,3842,5689,0,3839,10942,0,3837,-11307,0,3832,7696,0,3830,-803,0,3827,-9301,0,3826,4450,0,3822,9702,0,3816,6456,0,3812,11708,0,3811,-10541,0,3809,3210,0,3806,8462,0,3801,-8535,0,3796,10468,0,3794,-11781,0,3789,7222,0,3784,-9775,0,3783,3976,0,3779,9228,0,3774,-7769,0,3773,5982,0,3769,11234,0,3768,-11015,0,3766,2736,0,3763,7988,0,3760,-510,0,3758,-9009,0,3756,4742,0,3753,9995,0,3750,1496,0,3746,6748,0,3741,-10248,0,3740,3502,0,3736,8755,0,3733,14007,0,3731,-8242,0,3730,5509,0,3726,10761,0,3725,-11488,0,3724,2262,0,3720,7515,0,3716,12767,0,3715,-9482,0,3714,4269,0,3710,9521,0,3704,6275,0,3700,11527,0,3699,-10722,0,3698,3029,0,3694,8281,0,3691,-217,0,3689,-8716,0,3688,5035,0,3684,10287,0,3683,-11962,0,3678,7041,0,3673,-9956,0,3671,3795,0,3668,9047,0,3665,549,0,3663,-7950,0,3661,5801,0,3658,11054,0,3657,-11196,0,3652,7807,0,3647,-9189,0,3645,4561,0,3642,9814,0,3635,6568,0,3632,11820,0,3631,-10429,0,3629,3321,0,3626,8574,0,3623,75,0,3622,13826,0,3621,-8423,0,3619,5328,0,3616,10580,0,3614,-11669,0,3610,7334,1,3605,-9663,0,3603,4088,0,3600,9340,0,3597,842,0,3595,-7657,0,3594,6094,0,3590,11346,0,3589,-10903,0,3584,8100,0,3579,-8897,0,3578,4854,0,3574,10106,0,3568,6860,0,3563,-10137,0,3562,3614,0,3558,8866,0,3555,368,0,3553,-8130,0,3552,5620,0,3548,10873,0,3547,-11377,0,3546,2374,0,3542,7627,1,3538,12879,0,3537,-9370,0,3536,4380,0,3532,9633,0,3526,6387,0,3522,11639,0,3521,-10610,0,3516,8393,0,3514,-106,0,3513,13645,0,3511,-8604,0,3510,5147,0,3507,10399,0,3505,-11850,0,3501,7153,1,3496,-9844,0,3494,3907,0,3491,9159,0,3488,661,0,3486,-7838,0,3485,5913,0,3481,11165,0,3480,-11084,0,3475,7919,0,3473,-579,0,3470,-9078,0,3469,4673,0,3465,9925,0,3459,6679,0,3456,11932,0,3454,-10318,0,3450,8686,0,3447,187,0,3445,-8311,0,3444,5439,0,3440,10692,0,3439,-11557,0,3434,7446,0,3429,-9551,0,3428,4200,0,3424,9452,0,3422,953,0,3418,6206,0,3415,11458,0,3413,-10791,0,3409,8212,0,3406,-286,0,3405,13464,0,3404,-8785,0,3403,4966,0,3399,10218,0,3393,6972,0,3388,-10025,0,3387,3726,0,3383,8978,0,3381,480,0,3379,-8019,0,3377,5732,0,3374,10984,0,3373,-11265,0,3368,7738,0,3365,-760,0,3363,-9259,0,3362,4492,0,3358,9745,0,3352,6498,0,3349,11751,0,3347,-10498,0,3343,8505,0,3340,6,0,3338,-8492,0,3337,5259,0,3333,10511,0,3332,-11738,0,3327,7265,1,3322,-9732,0,3321,4019,0,3318,9271,0,3315,773,0,3312,6025,0,3308,11277,0,3307,-10972,0,3302,8031,0,3300,-467,0,3299,13283,0,3297,-8966,0,3296,4785,0,3293,10037,0,3287,6791,0,3283,12043,0,3282,-10206,0,3281,3545,0,3277,8797,0,3275,299,0,3273,-8200,0,3271,5551,0,3268,10804,0,3267,-11446,0,3262,7557,0,3257,-9439,0,3256,4311,0,3252,9564,0,3250,1065,0,3246,6318,0,3243,11570,0,3242,-10679,0,3237,8324,0,3235,-175,0,3232,-8673,0,3231,5078,0,3228,10330,0,3222,7084,1,3217,-9913,0,3216,3838,0,3212,9090,0,3210,592,0,3206,5844,0,3203,11096,0,3202,-11153,0,3197,7850,0,3195,-648,0,3193,13103,0,3192,-9147,0,3191,4604,0,3188,9856,0,3185,1358,0,3182,6610,0,3178,11863,0,3177,-10387,0,3172,8616,0,3170,118,0,3168,-8380,0,3167,5370,0,3163,10623,0,3162,-11627,0,3161,2124,0,3157,7377,1,3152,-9620,0,3151,4130,0,3148,9383,0,3145,884,0,3142,6137,0,3138,11389,0,3137,-10860,0,3133,8143,0,3130,-356,0,3128,-8854,0,3127,4897,0,3123,10149,0,3117,6903,1,3114,12155,0,3113,-10094,0,3112,3657,0,3108,8909,0,3106,411,0,3102,5663,0,3099,10915,0,3097,2417,0,3093,7669,0,3091,-829,0,3088,-9328,0,3087,4423,0,3084,9675,0,3081,1177,0,3078,6429,0,3074,11682,0,3073,-10568,0,3072,3183,0,3069,8436,0,3066,-63,0,3064,-8561,0,3063,5189,0,3059,10442,0,3054,7196,1,3049,-9801,0,3048,3950,0,3044,9202,0,3042,703,0,3039,5956,0,3035,11208,0,3034,-11041,0,3033,2710,0,3029,7962,0,3027,-536,0,3025,-9035,0,3024,4716,0,3020,9968,0,3018,1470,0,3014,6722,1,3011,11974,0,3010,-10275,0,3009,3476,0,3005,8728,0,3003,230,0,3001,-8269,0,2999,5482,0,2996,10734,0,2995,-11515,0,2994,2236,0,2990,7488,0,2986,-9509,0,2984,4242,0,2981,9495,0,2979,996,0,2975,6248,0,2972,11501,0,2971,-10748,0,2970,3002,0,2966,8255,0,2964,-244,0,2957,10261,0,2955,1762,0,2951,7015,1,2947,-9982,0,2945,3769,0,2942,9021,0,2940,523,0,2936,5775,0,2933,11027,0,2932,-11222,0,2931,2529,0,2927,7781,0,2925,-717,0,2921,4535,0,2918,9787,0,2916,1289,0,2912,6541,1,2909,11794,0,2908,-10456,0,2907,3295,0,2903,8547,0,2901,49,0,2898,5301,0,2894,10554,0,2892,2055,0,2888,7307,0,2884,-9689,0,2883,4061,0,2879,9314,0,2877,815,0,2874,6068,0,2870,11320,0,2869,-10929,0,2868,2821,0,2865,8074,0,2862,-425,0,2859,4828,0,2855,10080,0,2853,1582,0,2850,6834,1,2846,12086,0,2845,-10163,0,2844,3588,0,2841,8840,0,2838,342,0,2836,-8157,0,2835,5594,0,2832,10846,0,2831,-11403,0,2829,2348,0,2826,7600,0,2824,-898,0,2820,4354,0,2817,9606,0,2815,1108,0,2811,6360,1,2808,11613,0,2807,-10637,0,2806,3114,0,2802,8366,0,2800,-132,0,2793,10373,0,2791,1874,0,2788,7127,0,2783,-9870,0,2782,3880,0,2779,9133,0,2776,634,0,2773,5887,0,2770,11139,0,2767,2641,0,2764,7893,0,2762,-606,0,2758,4647,0,2755,9899,0,2753,1401,0,2749,6653,1,2746,11905,0,2745,-10344,0,2740,8659,0,2738,161,0,2735,5413,0,2731,10665,0,2729,2167,0,2726,7419,0,2724,-1079,0,2720,4173,0,2717,9425,0,2715,927,0,2711,6179,0,2708,11432,0,2707,-10818,0,2706,2933,0,2702,8186,0,2700,-313,0,2697,4939,0,2693,10192,0,2691,1693,0,2688,6946,1,2683,-10051,0,2682,3700,0,2679,8952,0,2677,453,0,2674,-8045,0,2673,5706,0,2670,10958,0,2669,-11291,0,2668,2460,0,2664,7712,0,2662,-786,0,2659,4466,0,2655,9718,0,2653,1220,0,2650,6472,1,2647,11724,0,2645,-10525,0,2644,3226,0,2641,8478,0,2639,-20,0,2632,10484,0,2630,1986,0,2626,7238,0,2624,-1260,0,2622,-9759,0,2621,3992,0,2618,9245,0,2615,746,0,2612,5998,0,2609,11251,0,2607,2752,0,2603,8005,0,2601,-494,0,2598,4759,0,2594,10011,0,2592,1512,0,2589,6765,1,2584,-10232,0,2580,8771,0,2578,273,0,2571,10777,0,2569,2279,0,2566,7531,0,2563,-967,0,2560,4285,0,2557,9537,0,2554,1039,0,2551,6291,1,2548,11544,0,2547,-10706,0,2546,3045,0,2542,8297,0,2540,-201,0,2534,10304,0,2531,1805,0,2528,7057,1,2526,-1441,0,2524,-9939,0,2522,3811,0,2519,9064,0,2517,565,0,2510,11070,0,2509,-11179,0,2508,2571,0,2505,7824,0,2503,-675,0,2499,4578,0,2496,9830,0,2494,1332,0,2487,11836,0,2486,-10413,0,2485,3338,0,2482,8590,0,2480,92,0,2473,10596,0,2471,2098,0,2468,7350,0,2465,-1148,0,2462,4104,0,2459,9356,0,2457,858,0,2450,11363,0,2448,2864,0,2445,8116,0,2442,-382,0,2439,4870,0,2436,10123,0,2434,1624,0,2430,6877,1,2427,12129,0,2426,-10120,0,2422,8883,0,2419,384,0,2416,5637,0,2413,10889,0,2411,2391,0,2407,7643,0,2405,-856,0,2402,4397,0,2399,9649,0,2396,1151,0,2390,11655,0,2389,-10594,0,2388,3157,0,2384,8409,0,2382,-89,0,2379,5163,0,2376,10415,0,2374,1917,0,2370,7169,0,2368,-1329,0,2366,-9828,0,2365,3923,0,2362,9175,0,2359,677,0,2353,11182,0,2351,2683,0,2347,7936,0,2345,-563,0,2342,4689,0,2339,9942,0,2337,1443,0,2329,-10301,0,2328,3450,0,2325,8702,0,2323,203,0,2319,5456,0,2316,10708,0,2314,2210,0,2311,7462,0,2308,-1036,0,2305,4216,0,2302,9468,0,2300,970,0,2293,11474,0,2291,2976,0,2288,8228,0,2286,-270,0,2282,4982,0,2279,10234,0,2277,1736,0,2274,6988,0,2272,-1510,0,2270,-10009,0,2265,8995,0,2263,496,0,2261,-8002,0,2260,5748,0,2257,11001,0,2254,2502,0,2251,7755,0,2249,-744,0,2246,4509,0,2243,9761,0,2240,1262,0,2233,-10482,0,2232,3269,0,2229,8521,0,2226,23,0,2223,5275,0,2220,10527,0,2218,2029,0,2215,7281,0,2212,-1217,0,2209,4035,0,2206,9287,0,2204,789,0,2197,11294,0,2195,2795,0,2192,8047,0,2190,-451,0,2187,4801,0,2183,10054,0,2181,1555,0,2176,-1691,0,2174,-10189,0,2173,3561,0,2169,8814,0,2167,315,0,2164,5568,0,2161,10820,0,2159,2321,0,2155,7574,0,2153,-925,0,2150,4328,0,2147,9580,0,2145,1082,0,2136,3088,0,2133,8340,0,2131,-158,0,2128,5094,0,2124,10346,0,2122,1848,0,2119,7100,0,2117,-1398,0,2115,-9897,0,2108,608,0,2105,5860,0,2100,2614,0,2097,7866,0,2095,-632,0,2091,4620,0,2088,9873,0,2086,1374,0,2082,-15623,0,2079,-10370,0,2077,3380,0,2074,8633,0,2072,134,0,2069,5387,0,2066,10639,0,2064,2141,0,2060,7393,0,2058,-1106,0,2055,4147,0,2052,9399,0,2050,901,0,2048,-7598,0,2041,2907,0,2038,8159,0,2036,-339,0,2034,-8838,0,2033,4913,0,2030,10165,0,2027,1667,0,2022,-1579,0,2020,-10078,0,2019,3673,0,2014,427,0,2010,5679,0,2005,2433,0,2002,7686,0,2e3,-813,0,1997,4439,0,1994,9692,0,1991,1193,0,1989,-7305,0,1983,3200,0,1980,8452,0,1978,-47,0,1974,5206,0,1971,10458,0,1969,1960,0,1964,-1286,0,1962,-9785,0,1955,720,0,1947,2726,0,1944,7978,0,1942,-520,0,1940,-9019,0,1938,4732,0,1935,9985,0,1933,1486,0,1931,-7012,0,1926,-10259,0,1925,3492,0,1919,246,0,1916,5498,0,1911,2252,0,1908,7505,0,1906,-994,0,1903,4259,0,1899,9511,0,1897,1012,0,1889,3019,0,1886,8271,0,1884,-227,0,1880,5025,0,1877,10277,0,1875,1779,0,1870,-1467,0,1868,-9966,0,1862,539,0,1853,2545,0,1850,7797,0,1848,-701,0,1846,-9200,0,1845,4551,0,1842,9804,0,1839,1305,0,1837,-7193,0,1831,3311,0,1826,65,0,1823,5318,0,1820,10570,0,1817,2071,0,1814,7324,0,1812,-1175,0,1810,-9673,0,1804,832,0,1802,-7667,0,1795,2838,0,1792,8090,0,1790,-408,0,1788,-8907,0,1787,4844,0,1784,10096,0,1782,1598,0,1776,12103,0,1775,-10147,0,1773,3604,0,1768,358,0,1760,2364,0,1757,7616,0,1755,-882,0,1753,-9380,0,1752,4370,0,1748,9623,0,1746,1124,0,1738,3130,0,1733,-116,0,1730,5137,0,1726,10389,0,1724,1891,0,1719,-1356,0,1717,-9854,0,1711,651,0,1702,2657,0,1699,7909,0,1697,-589,0,1695,-9088,0,1694,4663,0,1691,9915,0,1689,1417,0,1681,3423,0,1675,177,0,1669,10682,0,1667,2183,0,1664,7436,0,1662,-1063,0,1660,-9561,0,1656,9442,0,1654,943,0,1645,2950,0,1640,-297,0,1637,4956,0,1634,10208,0,1632,1710,0,1627,-1536,0,1626,12214,0,1623,3716,0,1618,470,0,1610,2476,0,1607,7728,0,1605,-770,0,1603,-9269,0,1602,4482,0,1596,1236,0,1588,3242,0,1583,-4,0,1581,-8502,0,1577,10501,0,1575,2002,0,1570,-1244,0,1561,762,0,1553,2769,0,1548,-477,0,1546,-8976,0,1545,4775,0,1542,10027,0,1540,1529,0,1533,12033,0,1531,3535,0,1526,289,0,1520,10794,0,1518,2295,0,1515,7547,0,1513,-951,0,1510,4301,0,1504,1055,0,1496,3061,0,1491,-185,0,1489,-8683,0,1485,10320,0,1483,1821,0,1478,-1425,0,1475,3828,0,1469,582,0,1461,2588,0,1458,7840,0,1456,-658,0,1454,-9157,0,1453,4594,0,1450,9846,0,1448,1348,0,1440,3354,0,1434,108,0,1432,-8390,0,1428,10613,0,1426,2114,0,1421,-1132,0,1418,4120,0,1413,874,0,1405,2880,0,1399,-366,0,1397,-8864,0,1393,10139,0,1391,1641,0,1386,-1606,0,1385,12145,0,1383,3647,0,1378,401,0,1372,10905,0,1370,2407,0,1367,7659,0,1365,-839,0,1361,4413,0,1356,1167,0,1348,3173,0,1343,-73,0,1341,-8571,0,1337,10432,0,1335,1933,0,1330,-1313,0,1327,3939,0,1322,693,0,1313,2700,0,1310,7952,0,1308,-547,0,1302,9958,0,1300,1460,0,1292,3466,0,1287,220,0,1281,10724,0,1279,2226,0,1273,-1020,0,1270,4232,0,1265,986,0,1257,2992,0,1252,-254,0,1246,10251,0,1244,1752,0,1239,-1494,0,1236,3759,0,1231,512,0,1222,2519,0,1219,7771,0,1217,-727,0,1209,1279,0,1201,3285,0,1196,39,0,1194,-8460,0,1190,10544,0,1188,2045,0,1183,-1201,0,1182,12550,0,1180,4051,0,1175,805,0,1166,2811,0,1161,-435,0,1153,1571,0,1145,3578,0,1140,332,0,1134,10836,0,1132,2338,0,1129,7590,0,1127,-908,0,1124,4344,0,1119,1098,0,1117,-7401,0,1111,3104,0,1105,-142,0,1099,10363,0,1097,1864,0,1092,-1382,0,1089,3870,0,1084,624,0,1076,2630,0,1073,7883,0,1071,-616,0,1068,4637,0,1065,9889,0,1063,1391,0,1061,-7108,0,1055,3397,0,1050,151,0,1048,-8348,0,1044,10655,0,1042,2157,0,1040,-6342,0,1036,-1089,0,1033,4163,0,1028,917,0,1020,2923,0,1015,-323,0,1012,4929,0,1007,1683,0,1005,-6815,0,999,3689,0,994,443,0,986,2450,0,983,7702,0,981,-797,0,978,4456,0,973,1210,0,971,-7289,0,965,3216,0,960,-30,0,951,1976,0,949,-6522,0,946,-1270,0,943,3982,0,938,736,0,930,2742,0,925,-504,0,922,4748,0,917,1502,0,915,-6996,0,909,3509,0,904,262,0,902,-8236,0,896,2269,0,894,-6230,0,891,-977,0,888,4275,0,883,1029,0,881,-7470,0,875,3035,0,870,-211,0,862,1795,0,860,-6703,0,854,3801,0,849,555,0,841,2561,0,835,-685,0,832,4568,0,829,9820,0,827,1321,0,825,-7177,0,819,3328,0,814,82,0,806,2088,0,804,-6411,0,801,-1158,0,800,12592,0,798,4094,0,793,848,0,791,-7651,0,785,2854,0,782,8106,0,780,-392,0,777,4860,0,772,1614,0,770,-6884,0,764,3620,0,759,374,0,751,2380,0,749,-6118,0,746,-866,0,743,4387,0,738,1141,0,736,-7358,0,730,3147,0,725,-99,0,717,1907,0,715,-6592,0,711,12412,0,709,3913,0,704,667,0,696,2673,0,691,-573,0,688,4679,0,683,1433,0,681,-7065,0,675,3439,0,670,193,0,662,2200,0,660,-6299,0,657,-1047,0,654,4206,0,649,960,0,647,-7539,0,641,2966,0,636,-280,0,628,1726,0,626,-6772,0,620,3732,0,614,486,0,606,2492,0,604,-6006,0,601,-754,0,598,4498,0,593,1252,0,591,-7246,0,587,11757,0,585,3259,0,580,12,0,572,2019,0,570,-6480,0,566,12523,0,564,4025,0,559,779,0,557,-7720,0,551,2785,0,549,-5713,0,546,-461,0,543,4791,0,540,10044,0,538,1545,0,536,-6953,0,530,3551,0,517,2311,0,515,-6187,0,512,-935,0,509,4318,0,506,9570,0,504,1071,0,502,-7427,0,498,11576,0,496,3078,0,494,-5421,0,491,-168,0,485,10336,0,483,1838,0,481,-6661,0,475,3844,0,470,598,0,462,2604,0,460,-5894,0,454,4610,0,449,1364,0,447,-7134,0,441,3370,0,428,2130,0,426,-6368,0,420,4137,0,415,891,0,413,-7608,0,409,11395,0,407,2897,0,405,-5602,0,396,10155,0,394,1657,0,392,-6842,0,386,3663,0,373,2423,0,371,-6075,0,365,4429,0,362,9682,0,360,1183,0,358,-7315,0,354,11688,0,352,3189,0,350,-5309,0,339,1950,0,337,-6549,0,332,3956,0,319,2716,0,317,-5783,0,308,9974,0,306,1476,0,304,-7022,0,298,3482,0,285,2242,0,283,-6256,0,277,4248,0,272,1002,0,270,-7496,0,266,11507,0,264,3009,0,262,-5490,0,253,10267,0,251,1769,0,249,-6730,0,243,3775,0,230,2535,0,228,-5963,0,222,4541,0,217,1295,0,215,-7203,0,209,3301,0,207,-5197,0,196,2061,0,194,-6437,0,188,4068,0,181,-7677,0,177,11326,0,175,2828,0,173,-5671,0,164,10086,0,162,1588,0,160,-6911,0,154,3594,0,141,2354,0,139,-6144,0,135,12859,0,133,4360,0,128,1114,0,126,-7384,0,122,11619,0,120,3120,0,118,-5378,0,107,1880,0,105,-6618,0,99,3887,0,92,-7858,0,88,11145,0,86,2647,0,84,-5852,0,73,1407,0,71,-7092,0,65,3413,0,63,-5085,0,52,2173,0,50,-6325,0,44,4179,0,39,933,0,37,-7565,0,33,11438,0,31,2939,0,29,-5559,0,20,10198,0,18,1700,0,16,-6799,0,10,3706,0,0,10964,0,-2,2466,0,-4,-6033,0,-15,1226,0,-17,-7272,0,-21,11731,0,-23,3232,0,-25,-5266,0,-36,1992,0,-38,-6506,0,-44,3998,0,-51,-7746,0,-55,11257,0,-57,2759,0,-59,-5740,0,-63,13263,0,-68,10017,0,-70,1519,0,-72,-6980,0,-76,12023,0,-78,3525,0,-80,-4974,0,-91,2285,0,-93,-6213,0,-104,1045,0,-106,-7453,0,-110,11550,0,-112,3051,0,-114,-5447,0,-123,10310,0,-125,1811,0,-127,-6687,0,-133,3818,0,-135,-4681,0,-140,-7927,0,-144,11076,0,-146,2578,0,-148,-5921,0,-159,1338,0,-161,-7161,0,-167,3344,0,-169,-5154,0,-180,2104,0,-182,-6394,0,-188,4110,0,-195,-7634,0,-199,11369,0,-201,2870,0,-203,-5628,0,-207,13375,0,-212,10129,0,-214,1630,0,-216,-6868,0,-220,12135,0,-222,3637,0,-224,-4862,0,-235,2397,0,-237,-6102,0,-248,1157,0,-250,-7342,0,-256,3163,0,-258,-5335,0,-262,13668,0,-267,10422,0,-269,1923,0,-271,-6575,0,-277,3929,0,-279,-4569,0,-284,-7815,0,-288,11188,0,-290,2689,0,-292,-5809,0,-303,1450,0,-305,-7049,0,-309,11954,0,-311,3456,0,-313,-5043,0,-317,13960,0,-324,2216,0,-326,-6283,0,-334,-4276,0,-338,-7522,0,-342,11481,0,-344,2982,0,-346,-5516,0,-350,13487,0,-355,10241,0,-357,1742,0,-359,-6756,0,-365,3748,0,-367,-4750,0,-371,14253,0,-372,-7996,0,-378,2509,0,-380,-5990,0,-388,-3984,0,-391,1269,0,-393,-7230,0,-399,3275,0,-401,-5224,0,-405,13780,0,-410,10533,0,-412,2035,0,-414,-6463,0,-422,-4457,0,-427,-7703,0,-433,2801,0,-435,-5697,0,-446,1561,0,-447,15312,0,-448,-6937,0,-454,3568,0,-456,-4931,0,-460,14072,0,-467,2328,0,-469,-6171,0,-477,-4165,0,-482,-7411,0,-488,3094,0,-490,-5404,0,-501,1854,0,-503,-6644,0,-509,3860,0,-511,-4638,0,-515,14365,0,-516,-7884,0,-522,2620,0,-524,-5878,0,-532,-3872,0,-535,1380,0,-536,15131,0,-537,-7118,0,-543,3387,0,-545,-5112,0,-549,13891,0,-556,2147,0,-558,-6352,0,-566,-4345,0,-570,14658,0,-571,-7592,0,-577,2913,0,-579,-5585,0,-587,-3579,0,-590,1673,0,-592,-6825,0,-598,3679,0,-600,-4819,0,-604,14184,0,-605,-8065,0,-611,2439,0,-613,-6059,0,-622,-4053,0,-627,-7299,0,-633,3206,0,-635,-5293,0,-646,1966,0,-648,-6533,0,-656,-4526,0,-660,14477,0,-661,-7772,0,-667,2732,0,-669,-5766,0,-677,-3760,0,-680,1492,0,-682,-7006,0,-688,3498,0,-690,-5e3,0,-694,14003,0,-699,10757,0,-701,2259,0,-703,-6240,0,-711,-4234,0,-716,-7480,0,-722,3025,0,-724,-5474,0,-735,1785,0,-737,-6713,0,-743,3791,0,-745,-4707,0,-749,14296,0,-750,-7953,0,-754,11050,0,-756,2551,0,-758,-5947,0,-766,-3941,0,-769,1311,0,-771,-7187,0,-777,3318,0,-779,-5181,0,-783,13822,0,-790,2078,0,-792,-6421,0,-800,-4415,0,-805,-7661,0,-809,11342,0,-811,2844,0,-813,-5654,0,-821,-3648,0,-824,1604,0,-826,-6894,0,-832,3610,0,-834,-4888,0,-839,14115,0,-846,2370,0,-848,-6128,0,-856,-4122,0,-861,-7368,0,-867,3137,0,-869,-5362,0,-880,1897,0,-882,-6602,0,-888,3903,0,-890,-4595,0,-895,-7842,0,-901,2663,0,-903,-5835,0,-911,-3829,0,-914,1423,0,-916,-7075,0,-922,3429,0,-924,-5069,0,-935,2189,0,-937,-6309,0,-945,-4303,0,-950,-7549,0,-957,2956,0,-959,-5543,0,-970,1716,0,-972,-6783,0,-978,3722,0,-980,-4776,0,-991,2482,0,-993,-6016,0,-1001,-4010,0,-1005,14993,0,-1006,-7256,0,-1012,3248,0,-1014,-5250,0,-1025,2009,0,-1027,-6490,0,-1033,4015,0,-1035,-4484,0,-1041,-7730,0,-1047,2775,0,-1049,-5724,0,-1057,-3717,0,-1060,1535,0,-1062,-6963,0,-1068,3541,0,-1070,-4957,0,-1081,2301,0,-1083,-6197,0,-1091,-4191,0,-1096,-7437,0,-1102,3068,0,-1104,-5431,0,-1116,1828,0,-1118,-6671,0,-1124,3834,0,-1126,-4665,0,-1137,2594,0,-1139,-5904,0,-1147,-3898,0,-1152,-7144,0,-1158,3360,0,-1160,-5138,0,-1171,2120,0,-1174,-6378,0,-1182,-4372,0,-1187,-7618,0,-1193,2887,0,-1195,-5612,0,-1199,13391,0,-1206,1647,0,-1208,-6852,0,-1214,3653,0,-1216,-4845,0,-1228,2413,0,-1230,-6085,0,-1238,-4079,0,-1243,-7325,0,-1249,3179,0,-1251,-5319,0,-1255,13684,0,-1262,1939,0,-1264,-6559,0,-1270,3946,0,-1272,-4553,0,-1284,2706,0,-1286,-5793,0,-1290,13210,0,-1297,1466,0,-1299,-7033,0,-1305,3472,0,-1307,-5026,0,-1318,2232,0,-1320,-6266,0,-1329,-4260,0,-1334,-7506,0,-1340,2999,0,-1342,-5500,0,-1346,13503,0,-1353,1759,0,-1355,-6740,0,-1361,3765,0,-1364,-4734,0,-1368,14269,0,-1375,2525,0,-1377,-5974,0,-1381,13030,0,-1385,-3967,0,-1388,1285,0,-1390,-7213,0,-1396,3291,0,-1398,-5207,0,-1410,2051,0,-1412,-6447,0,-1418,4058,0,-1420,-4441,0,-1431,2818,0,-1433,-5681,0,-1437,13322,0,-1440,4824,0,-1445,1578,0,-1447,-6921,0,-1453,3584,0,-1455,-4915,0,-1466,2344,0,-1468,-6154,0,-1477,-4148,0,-1482,-7394,0,-1488,3110,0,-1490,-5388,0,-1501,1870,0,-1503,-6628,0,-1510,3877,0,-1512,-4622,0,-1516,14381,0,-1523,2637,0,-1525,-5862,0,-1529,13141,0,-1536,1397,0,-1539,-7102,0,-1545,3403,0,-1547,-5095,0,-1558,2163,0,-1560,-6335,0,-1564,12668,0,-1568,-4329,0,-1580,2929,0,-1582,-5569,0,-1586,13434,0,-1588,4936,0,-1593,1689,0,-1595,-6809,0,-1602,3696,0,-1604,-4803,0,-1608,14200,0,-1615,2456,0,-1617,-6043,0,-1621,12960,0,-1623,4462,0,-1626,-4036,0,-1629,1216,0,-1631,-7283,0,-1637,3222,0,-1639,-5276,0,-1643,13727,0,-1650,1982,0,-1653,-6516,0,-1657,12487,0,-1661,-4510,0,-1665,14493,0,-1672,2749,0,-1674,-5750,0,-1679,13253,0,-1681,4755,0,-1686,1509,0,-1688,-6990,0,-1694,3515,0,-1696,-4984,0,-1708,2275,0,-1710,-6224,0,-1714,12780,0,-1718,-4217,0,-1730,3041,0,-1732,-5457,0,-1736,13546,0,-1743,1801,0,-1745,-6697,0,-1749,12306,0,-1754,-4691,0,-1758,14312,0,-1765,2568,0,-1767,-5931,0,-1771,13072,0,-1773,4574,0,-1779,1328,0,-1787,3334,0,-1789,-5165,0,-1793,13839,0,-1801,2094,0,-1803,-6404,0,-1807,12599,0,-1810,17851,0,-1811,-4398,0,-1815,14605,0,-1823,2860,0,-1825,-5638,0,-1829,13365,0,-1831,4867,0,-1836,1620,0,-1838,-6878,0,-1845,3627,0,-1847,-4872,0,-1851,14131,0,-1858,2387,0,-1861,-6112,0,-1865,12891,0,-1869,-4106,0,-1880,3153,0,-1883,-5345,0,-1887,13658,0,-1894,1913,0,-1896,-6585,0,-1901,12418,0,-1905,-4579,0,-1909,14424,0,-1916,2679,0,-1918,-5819,0,-1923,13184,0,-1925,4686,0,-1930,1439,0,-1938,3446,0,-1941,-5053,0,-1945,13950,0,-1952,2206,0,-1954,-6293,0,-1959,12710,0,-1963,-4286,0,-1967,14717,0,-1974,2972,0,-1977,-5526,0,-1981,13477,0,-1988,1732,0,-1990,-6766,0,-1995,12237,0,-1999,-4760,0,-2003,14243,0,-2010,2499,0,-2013,-6e3,0,-2017,13003,0,-2019,4505,0,-2033,3265,0,-2035,-5234,0,-2039,13769,0,-2047,2025,0,-2049,-6474,0,-2053,12530,0,-2057,-4467,0,-2062,14536,0,-2069,2791,0,-2071,-5707,0,-2075,13296,0,-2077,4797,0,-2083,1551,0,-2085,-6947,0,-2089,12056,0,-2093,-4941,0,-2098,14062,0,-2105,2318,0,-2107,-6181,0,-2112,12822,0,-2116,-4175,0,-2120,14828,0,-2126,11582,0,-2128,3084,0,-2130,-5415,0,-2134,13589,0,-2142,1844,0,-2144,-6654,0,-2148,12349,0,-2152,-4648,0,-2157,14355,0,-2164,2610,0,-2166,-5888,0,-2170,13115,0,-2173,4617,0,-2184,11875,0,-2187,3377,0,-2189,-5122,0,-2193,13881,0,-2201,2137,0,-2203,-6362,0,-2207,12641,0,-2211,-4356,0,-2216,14648,0,-2221,11401,0,-2223,2903,0,-2224,16654,0,-2225,-5595,0,-2230,13408,0,-2237,1663,0,-2239,-6835,0,-2244,12168,0,-2248,-4829,0,-2252,14174,0,-2260,2429,0,-2262,-6069,0,-2266,12934,0,-2268,4436,0,-2275,14940,0,-2280,11694,0,-2282,3196,0,-2285,-5303,0,-2289,13700,0,-2297,1956,0,-2299,-6543,0,-2303,12460,0,-2307,-4536,0,-2312,14467,0,-2319,2722,0,-2321,-5776,0,-2326,13227,0,-2328,4728,0,-2333,1482,0,-2336,-7016,0,-2340,11987,0,-2342,3488,0,-2344,-5010,0,-2349,13993,0,-2356,2249,0,-2358,-6250,0,-2363,12753,0,-2371,14759,0,-2377,11513,0,-2379,3015,0,-2381,-5484,0,-2386,13519,0,-2393,1775,0,-2395,-6724,0,-2400,12280,0,-2404,-4717,0,-2408,14286,0,-2416,2541,0,-2418,-5957,0,-2423,13046,0,-2425,4547,0,-2431,15052,0,-2437,11806,0,-2439,3308,0,-2441,-5191,0,-2446,13812,0,-2453,2068,0,-2455,-6431,0,-2460,12572,0,-2469,14578,0,-2476,2834,0,-2479,-5665,0,-2483,13339,0,-2491,1594,0,-2493,-6904,0,-2497,12099,0,-2502,-4898,0,-2506,14105,0,-2514,2360,0,-2516,-6138,0,-2520,12865,0,-2529,14871,0,-2535,11625,0,-2537,3127,0,-2539,-5372,0,-2543,13631,0,-2551,1887,0,-2553,-6612,0,-2558,12391,0,-2567,14398,0,-2574,2653,0,-2577,-5845,0,-2581,13158,0,-2590,15164,0,-2595,11918,0,-2600,-5079,0,-2604,13924,0,-2612,2179,0,-2614,-6319,0,-2619,12684,0,-2628,14690,0,-2633,11444,0,-2635,2946,0,-2638,-5553,0,-2642,13450,0,-2650,1706,0,-2652,-6793,0,-2657,12210,0,-2665,14217,0,-2673,2472,0,-2675,-6026,0,-2680,12977,0,-2689,14983,0,-2694,11737,0,-2697,3238,0,-2699,-5260,0,-2703,13743,0,-2711,1999,0,-2713,-6500,0,-2718,12503,0,-2727,14509,0,-2735,2765,0,-2737,-5734,0,-2742,13269,0,-2751,15276,0,-2752,-6974,0,-2756,12030,0,-2761,-4967,0,-2765,14036,0,-2773,2291,0,-2775,-6207,0,-2780,12796,0,-2789,14802,0,-2794,11556,0,-2797,3058,0,-2799,-5441,0,-2803,13562,0,-2811,1818,0,-2814,-6681,0,-2818,12322,0,-2827,14328,0,-2835,2584,0,-2837,-5915,0,-2842,13089,0,-2851,15095,0,-2857,11849,0,-2861,-5148,0,-2866,13855,0,-2874,2110,0,-2876,-6388,0,-2880,12615,0,-2890,14621,0,-2898,2877,0,-2900,-5622,0,-2904,13381,0,-2915,-6862,0,-2919,12141,0,-2928,14148,0,-2936,2403,0,-2939,-6095,0,-2943,12908,0,-2952,14914,0,-2958,11668,0,-2963,-5329,0,-2967,13674,0,-2975,1929,0,-2978,-6569,0,-2982,12434,0,-2991,14440,0,-2999,2696,0,-3002,-5803,0,-3006,13200,0,-3016,15207,0,-3017,-7043,0,-3021,11960,0,-3026,-5036,0,-3031,13967,0,-3039,2222,0,-3041,-6276,0,-3046,12727,0,-3055,14733,0,-3063,2988,0,-3065,-5510,0,-3070,13493,0,-3080,-6750,0,-3085,12253,0,-3094,14259,0,-3102,2515,0,-3105,-5984,0,-3109,13019,0,-3119,15026,0,-3124,11780,0,-3129,-5217,0,-3134,13786,0,-3142,2041,0,-3144,-6457,0,-3149,12546,0,-3158,14552,0,-3167,2808,0,-3169,-5691,0,-3174,13312,0,-3184,-6931,0,-3189,12072,0,-3198,14078,0,-3206,2334,0,-3209,-6165,0,-3223,14845,0,-3229,11599,0,-3234,-5398,0,-3238,13605,0,-3246,1860,0,-3249,-6638,0,-3254,12365,0,-3263,14371,0,-3271,2627,0,-3274,-5872,0,-3288,15137,0,-3289,-7112,0,-3294,11891,0,-3303,13898,0,-3312,2153,0,-3314,-6345,0,-3328,14664,0,-3339,-5579,0,-3355,-6819,0,-3359,12184,0,-3369,14190,0,-3377,2446,0,-3380,-6053,0,-3394,14957,0,-3400,11710,0,-3418,1972,0,-3421,-6526,0,-3435,14483,0,-3462,-7e3,0,-3476,14009,0,-3487,-6234,0,-3502,14776,0,-3529,-6707,0,-3543,14302,0,-3554,-5941,0,-3570,-7181,0,-3596,-6415,0,-3611,14595,0,-3638,-6888,0,-3653,14121,0,-3664,-6122,0,-3679,14887,0,-3706,-6595,0,-3721,14414,0,-3733,-5829,0,-3749,-7069,0,-3775,-6303,0,-3790,14707,0,-3818,-6776,0,-3827,17479,0,-3834,14233,0,-3845,-6010,0,-3862,-7250,0,-3888,-6484,0,-3897,17772,0,-3932,-6957,0,-4003,-6665,0,-4012,17591,0,-4048,-7138,0,-4075,-6372,0,-4120,-6845,0,-4129,17410,0,-4165,-7319,0,-4193,-6553,0,-4239,-7026,0,-4248,17229,0,-4284,14749,0,-4314,-6734,0,-4360,-7207,0,-4370,17048,0,-4436,-6915,0,-4484,-7388,0,-4494,16867,0,-4562,-7095,0,-4621,16686,0,-4641,-6803,0,-4690,-7276,0,-4771,-6984,0,-4822,-7457,0,-4853,-6691,0,-4904,-7165,0,-4989,-6872,0,-5042,-7345,0,-5128,-7053,0,-5273,-7234,0,-5364,-6941,0,-5457,-6648,0]};var fn=(i,t,e)=>`M${i-e} ${t}a${e} ${e} 0 1 0 ${2*e} 0a${e} ${e} 0 1 0 ${-2*e} 0Z`,Ze=(i,t,e,n,s)=>`M${i+s} ${t}h${e-2*s}q${s} 0 ${s} ${s}v${n-2*s}q0 ${s} ${-s} ${s}h${-(e-2*s)}q${-s} 0 ${-s} ${-s}v${-(n-2*s)}q0 ${-s} ${s} ${-s}Z`,Cl=(i,t,e,n)=>[i+e*Math.cos(n),t+e*Math.sin(n)].map(s=>+s.toFixed(2)),Rl=[],Il=[];for(let i=0;i<10;i++){let t=i/10*Math.PI*2-Math.PI/2;Rl.push(`M50 45L${Cl(50,45,36,t).join(" ")}`),Il.push(fn(...Cl(50,45,37,t),5.6))}var Pa={s:"M409 124A432 432 0 0 0 96 590H409V845A326 326 0 0 1 238 695H122A432 432 0 0 0 409 956L511 810V487H203A326 326 0 0 1 409 235V382H511V270Z",c:"M641 124A432 432 0 0 1 928 385H812A326 326 0 0 0 641 235V845A326 326 0 0 0 812 695H928A432 432 0 0 1 641 956L539 810V270Z",k:"M433 118A432 432 0 0 1 617 118L525 238ZM433 962A432 432 0 0 0 617 962L525 842Z"},Pl={visa:{tilt:-.14,round:4,layers:[{d:Ze(3,22,94,56,8),c:0},{d:Ze(9,28,82,44,4),c:1,w:2.6,z:1.5},{d:"M18 39L26.5 61L35 39M44 39V61M66 43.5C64 38 53 38 53 44.5C53 51 66.5 49 66.5 55.5C66.5 62.5 54 62.5 52 56M71 61L78 39L85 61M74 54H82",c:2,w:4.6,z:3}]},work:{tilt:.1,round:5,layers:[{d:"M35 30V19Q35 12 42 12H58Q65 12 65 19V30",c:2,w:6},{d:Ze(4,28,92,62,9),c:0},{d:"M5 55Q50 68 95 55",c:1,w:4.6,z:2},{d:Ze(41,51,18,19,3.5),c:2,z:4},{d:"M46 60.5H54",c:1,w:3.4,z:5}]},tickets:{tilt:-.7,round:5,layers:[{d:"M50 2C54.5 6 56 15 56 24V38L97 62V71L56 60L54.5 80L68 89V96L50 91.5L32 96V89L45.5 80L44 60L3 71V62L44 38V24C44 15 45.5 6 50 2Z",c:0},{d:"M97 62V71L81 66.7V52.6ZM3 62V71L19 66.7V52.6ZM54.5 80L68 89V96L50 91.5L32 96V89L45.5 80Z",c:1,z:1},{d:Ze(66,42,7,15,3)+Ze(27,42,7,15,3),c:2,z:4},{d:"M46 15Q50 11 54 15L53.5 19Q50 16.5 46.5 19Z",c:2,z:2}]},attestation:{tilt:.08,round:3,layers:[{d:Ze(6,8,88,64,4),c:0},{d:"M20 24H80M20 36H80M20 48H48",c:2,w:3.6,z:1.5},{d:"M60 66L55 97L69 88L83 97L78 66Z",c:1,z:1},{d:fn(69,62,16),c:1,z:5},{d:fn(69,62,8),c:2,w:2.6,z:6}]},tourism:{tilt:0,round:3,layers:[{d:"M50 45L29 97M50 45L71 97M20 97H80",c:2,w:4},{d:Rl.join(""),c:0,w:1.9,z:2},{d:fn(50,45,24),c:0,w:2.2,z:2},{d:fn(50,45,37),c:0,w:4.4,z:3},{d:Il.join(""),c:1,z:6},{d:fn(50,45,6.5),c:2,z:7}]},global:{tilt:-.06,round:3,layers:[{d:Ze(8,9,62,84,6),c:0},{d:Ze(26,3,26,13,4),c:2,z:4},{d:"M34 32H58M34 46H58M34 60H44",c:2,w:3.4,z:1.5},{d:"M16 31L20 35L27 27M16 45L20 49L27 41M16 59L20 63L27 55",c:1,w:3.4,z:2},{d:fn(73,71,24),c:1,z:6,dome:1},{d:fn(73,71,18)+"M73 53C62 62 62 80 73 89C84 80 84 62 73 53ZM55 71H91",c:2,w:2.2,z:7}]},passport:{tilt:.12,round:3.5,layers:[{d:Ze(17,2,66,96,7),c:0},{d:"M33 15H67M33 78H67M40 87H60",c:1,w:3.4,z:1.5},{d:fn(50,46,20)+"M50 26C38 36 38 56 50 66C62 56 62 36 50 26ZM30 46H70",c:1,w:2.8,z:2.5}]},insurance:{tilt:0,round:9,layers:[{d:"M50 2C38 10 24 14 8 14V47C8 74 28 90 50 98Z",c:0},{d:"M50 2C62 10 76 14 92 14V47C92 74 72 90 50 98Z",c:1},{d:"M30 49L45 64L72 35",c:2,w:8,z:4}]},logo:{tilt:0,round:3,scale:100/870,dx:-525,dy:-540,layers:[{d:Pa.s,c:0},{d:Pa.c,c:1},{d:Pa.k,c:2}]}};var Ni=[30.4,69.3],jn=1.3,as=Math.PI/180,La=i=>new L(...[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255)),ti=([i,t],e=jn)=>{let n=i*as,s=t*as;return new L(e*Math.cos(n)*Math.sin(s),e*Math.sin(n),e*Math.cos(n)*Math.cos(s))};function up(i,t){let n=Pl[i],s=300/100,r=document.createElement("canvas");r.width=r.height=300;let o=r.getContext("2d",{willReadFrequently:!0}),a=new Int8Array(300*300).fill(-1),l=new Float32Array(300*300),c=new Uint8Array(300*300);for(let A of n.layers){o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,300,300),n.scale?(o.translate(300/2,300/2),o.scale(s*n.scale,s*n.scale),o.translate(n.dx,n.dy)):o.scale(s,s);let E=new Path2D(A.d);A.w?(o.lineWidth=A.w,o.lineCap=o.lineJoin="round",o.stroke(E)):o.fill(E);let C=o.getImageData(0,0,300,300).data;for(let I=0;I<300*300;I++)C[I*4+3]>127&&(a[I]=A.c,l[I]=A.z||0,A.dome&&(c[I]=1))}let h=new Float32Array(300*300),f=0;for(let A=0;A<300*300;A++)h[A]=a[A]<0?0:1e4,a[A]>=0&&f++;let d=(A,E)=>A<0||E<0||A>=300||E>=300?0:h[E*300+A];for(let A=0;A<300;A++)for(let E=0;E<300;E++){let C=A*300+E;h[C]&&(h[C]=Math.min(h[C],d(E-1,A)+1,d(E,A-1)+1,d(E-1,A-1)+1.414,d(E+1,A-1)+1.414))}for(let A=299;A>=0;A--)for(let E=299;E>=0;E--){let C=A*300+E;h[C]&&(h[C]=Math.min(h[C],d(E+1,A)+1,d(E,A+1)+1,d(E+1,A+1)+1.414,d(E-1,A+1)+1.414))}let p=(A,E)=>{let C=Math.min(299,Math.max(0,Math.round(E)))*300+Math.min(299,Math.max(0,Math.round(A))),I=Math.min(1,h[C]/s/n.round),b=Math.hypot(A/s-73,E/s-71)/24;return n.round*1.25*Math.sqrt(1-(1-I)**2)+l[C]+(c[C]?8*Math.sqrt(Math.max(0,1-b*b)):0)},g=2.6/100,y=[],m=Math.sqrt(f*1.1547/t),u=A=>{let E=[],C=0;for(let I=A/2;I<300;I+=A*.866,C++)for(let b=C%2?A:A/2;b<300;b+=A){let v=a[(I|0)*300+(b|0)];v>=0&&E.push([b,I,v])}return E},T=u(m);for(;T.length>t;)T=u(m*=1.006);let S=Math.cos(n.tilt),x=Math.sin(n.tilt);for(let[A,E,C]of T){let b=p(A,E),v=(p(A-2,E)-p(A+2,E))*s/4,R=-(p(A,E-2)-p(A,E+2))*s/4;v=Math.max(-1.6,Math.min(1.6,v)),R=Math.max(-1.6,Math.min(1.6,R));let B=Math.hypot(v,R,1),O=A/s-50,H=50-E/s;y.push([(O*S+H*x)*g,(-O*x+H*S)*g,(b-6)*g,(v*S+R*x)/B,(-v*x+R*S)/B,1/B,C,m/s*g*.5])}return y}function dp(i,t){let e=t?os.lite:os.full,n=e.length/3,s=[],r=t?.0205:.0158;for(let o=0;o<n&&o<i;o++){let a=e[o*3]/100,l=e[o*3+1]/100,c=e[o*3+2],h=ti([a,l],c?jn+.012:jn),f=h.length();s.push([h.x,h.y,h.z,h.x/f,h.y/f,h.z/f,c?2:l<Ni[1]?0:1,c?r*1.12:r])}return s}function fp(i,t){i.sort((r,o)=>r[0]+r[8]-o[0]-o[8]);let e=new Float32Array(t*4),n=new Float32Array(t*4),s=i.length/t;for(let r=0;r<t;r++){let o=i.length>=t?r:Math.floor(r*s),a=i.length<t&&r&&Math.floor((r-1)*s)===o,l=i[o];e.set([l[0],l[1],l[2],a?0:l[7]],r*4),n.set(l.slice(3,7),r*4)}return{pos:e,nor:n}}var pp=`
attribute vec4 aPos,bPos,aNor,bNor; attribute vec4 aRnd;
uniform float uMix,uTime,uAspect,uHover; uniform vec2 uPointer;
varying vec3 vN; varying float vA,vB,vCap; varying vec3 vV;
mat3 basis(vec3 n){vec3 t=normalize(abs(n.y)>.95?cross(n,vec3(1.,0.,0.)):cross(n,vec3(0.,1.,0.)));return mat3(t,n,cross(t,n));}
void main(){
  float d=aRnd.x*.45, m=clamp((uMix-d)/(1.-.45),0.,1.); m=m*m*(3.-2.*m);
  float arc=sin(m*3.14159);
  vec3 c=mix(aPos.xyz,bPos.xyz,m);
  float s=mix(aPos.w,bPos.w,m);
  float a=arc*(aRnd.y-.5)*2.6; c.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*c.xz;
  c+=arc*(aRnd.yzw-.5)*vec3(.9,1.3,1.1);
  s=mix(s,max(s,.012),arc)*(1.+arc*.25);
  vec3 n=normalize(mix(aNor.xyz,bNor.xyz,m)+arc*(aRnd.wyz-.5)*3.+vec3(0.,0.,.001));
  float w=sin(c.x*2.2+c.y*1.6-uTime*.9); n=normalize(n+vec3(.1,.07,0.)*w);
  vec4 cp=projectionMatrix*modelViewMatrix*vec4(c,1.);
  vec2 q=(cp.xy/cp.w-uPointer)*vec2(uAspect,1.); float near=uHover*exp(-dot(q,q)*34.);
  c+=n*near*.2; n=normalize(n+near*vec3(q,0.)*4.);
  vec3 p=basis(n)*(position*s);
  vec4 mv=modelViewMatrix*vec4(c+p,1.);
  vN=normalize(normalMatrix*(basis(n)*normal)); vCap=step(.5,normal.y);
  vA=aNor.w; vB=mix(aNor.w,bNor.w,step(.5,m)); vV=normalize(-mv.xyz);
  gl_Position=projectionMatrix*mv;
}`,Da=`
uniform vec3 uA[3],uB[3]; uniform float uEdge;
vec3 pick(float i){bool under=gl_FragCoord.y<uEdge; if(i<.5)return under?uB[0]:uA[0]; if(i<1.5)return under?uB[1]:uA[1]; return under?uB[2]:uA[2];}`,mp=`${Da}
varying vec3 vN,vV; varying float vA,vB,vCap;
void main(){
  vec3 n=normalize(vN); if(!gl_FrontFacing)n=-n;
  vec3 l=normalize(vec3(-.45,.75,.7)); float d=dot(n,l)*.5+.5;
  float sp=pow(max(dot(n,normalize(l+vV)),0.),26.);
  vec3 c=pick(vB); c*=mix(.5,1.07,d*d+.1)*mix(.72,1.,vCap); c+=sp*.17;
  gl_FragColor=vec4(c,1.);
}`;function Ll(i,t){let e=innerWidth<=860||matchMedia("(pointer:coarse)").matches||(navigator.hardwareConcurrency||8)<4,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=e?os.lite.length/3:os.full.length/3,r=new er({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});r.setClearColor(0,0);let o=new nr,a=22,l=14,c=new ve(a,1,1,40);c.position.z=l;let h=2*l*Math.tan(a*as/2),f=new ln,d=new ln;f.add(d),o.add(f);let p={},g=V=>p[V]||(p[V]=fp((V==="globe"?dp(s,e):up(V,s)).map(ut=>(ut[8]=Math.random()*.9,ut)),s)),y=new sr(1,1.02,.55,e?6:8,1),m=new ar;m.index=y.index,m.setAttribute("position",y.attributes.position),m.setAttribute("normal",y.attributes.normal);let u={};for(let V of["aPos","bPos","aNor","bNor"])u[V]=new ns(new Float32Array(s*4),4).setUsage(vl),m.setAttribute(V,u[V]);m.setAttribute("aRnd",new ns(Float32Array.from({length:s*4},Math.random),4)),m.instanceCount=s;let T={uA:{value:[0,0,0].map(()=>new L)},uB:{value:[0,0,0].map(()=>new L)},uEdge:{value:-1}},S={...T,uMix:{value:0},uTime:{value:0},uAspect:{value:1},uHover:{value:0},uPointer:{value:new At(9,9)}},x=new ge(m,new ye({vertexShader:pp,fragmentShader:mp,uniforms:S,side:ze}));x.frustumCulled=!1,d.add(x);let A={uEdge:T.uEdge,uSA:{value:new L},uSB:{value:new L}},E=new ge(new is(jn-.012,64,48),new ye({uniforms:A,vertexShader:"varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 uSA,uSB;uniform float uEdge;varying vec3 vN;void main(){vec3 c=gl_FragCoord.y<uEdge?uSB:uSA;vec3 n=normalize(vN);float d=dot(n,normalize(vec3(-.45,.75,.7)))*.5+.5;gl_FragColor=vec4(c*mix(.7,1.05,d),1.);}"}));d.add(E);let C=ti(Ni,jn+.01),I=t.map(V=>{let ut=ti(V.at,jn+.01),Mt=C.clone().add(ut).normalize().multiplyScalar(jn+.12+C.distanceTo(ut)*.33),Ct={...T,uP:{value:0},uT:{value:0},uOn:{value:0}},$t=new ge(new rr(new Pi(C,Mt,ut),60,.0105,6),new ye({uniforms:Ct,vertexShader:"varying float vU;void main(){vU=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Da} uniform float uP,uT,uOn;varying float vU;void main(){if(vU>uP)discard;float g=smoothstep(.09,0.,abs(vU-uT));gl_FragColor=vec4(mix(pick(2.),pick(1.),max(g,uOn)),1.);}`})),Pt=new ge(new is(.026,14,10),new ye({uniforms:Ct,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Da} uniform float uOn;void main(){gl_FragColor=vec4(mix(pick(2.),pick(1.),uOn),1.);}`}));return Pt.position.copy(ut),d.add($t,Pt),{m:$t,pin:Pt,u:Ct,end:ut}}),b=1,v=0,R=0,B=0,O="",H=0,J=0,X=0,Q={rx:0,ry:0},G={x:0,y:0},nt={x:0,y:0,on:0},ct=()=>{R=i.clientWidth,B=i.clientHeight,!(!R||!B)&&(r.setPixelRatio(b*Math.min(devicePixelRatio||1,e?2:1.75,Math.sqrt(6e6/(R*B)))),r.setSize(R,B,!1),c.aspect=R/B,c.updateProjectionMatrix(),S.uAspect.value=R/B)};new ResizeObserver(ct).observe(i),ct(),addEventListener("pointermove",V=>{nt.x=V.clientX/R*2-1,nt.y=1-V.clientY/B*2,nt.on=V.pointerType==="mouse"?1:0},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>nt.on=0);let vt=(V,ut)=>ut.tiles.forEach((Mt,Ct)=>V[Ct].copy(La(Mt))),Lt=(V,ut,Mt)=>V+(ut-V)*Mt,Wt=(V,ut)=>V+((ut-V)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI,q=V=>V.shape==="globe"?[V.view[0]*as+G.y,-V.view[1]*as+G.x]:[0,0],j=new L,mt=V=>{j.copy(V).applyMatrix4(d.matrixWorld);let ut=j.z-f.position.z>.12*f.scale.x;return j.project(c),{x:(j.x+1)/2*R,y:(1-j.y)/2*B,front:ut}};return{drag:G,warm:V=>g(V),project:V=>mt(V),arcs:I,still:n,draw(V){v=V.dt>.026?v+1:Math.max(0,v-1),v>50&&b>.7&&(b*=.8,v=0,ct());let ut=V.a.shape+">"+V.b.shape;if(ut!==O){O=ut;let dt=g(V.a.shape),it=g(V.b.shape);u.aPos.array.set(dt.pos),u.aNor.array.set(dt.nor),u.bPos.array.set(it.pos),u.bNor.array.set(it.nor);for(let ht in u)u[ht].needsUpdate=!0}vt(T.uA.value,V.a.tone),vt(T.uB.value,V.b.tone),A.uSA.value.copy(La(V.a.tone.sea)),A.uSB.value.copy(La(V.b.tone.sea)),T.uEdge.value=(B-V.edge)*r.getPixelRatio(),S.uMix.value=V.mix,S.uTime.value=n?0:V.time;let Mt=1-Math.exp(-V.dt*6);S.uPointer.value.lerp(j.set(nt.x,nt.y,0),Mt*1.6>1?1:Mt*1.6),S.uHover.value+=((n?0:nt.on)-S.uHover.value)*Mt;let Ct=+(V.a.shape==="globe"),$t=+(V.b.shape==="globe"),Pt=V.mix,Kt=Math.max(Ct*(1-Math.min(1,Pt*2.4)),$t*Math.max(0,(Pt-.62)/.38));E.visible=Kt>.01,E.scale.setScalar(Math.max(.001,Kt**.5));let[N,_e]=q(V.a),[Bt,zt]=q(V.b),St=Pt*Pt*(3-2*Pt),Qt=Lt(N,Bt,St),wt=Lt(_e,Wt(_e,zt),St),w=V.snap?1:1-Math.exp(-V.dt*4.5);Q.rx+=(Qt-Q.rx)*w,Q.ry+=(Wt(Q.ry,wt)-Q.ry)*w;let _=n?0:1;H=Math.sin(V.time*.32)*_,J=Math.cos(V.time*.27)*_,X+=(nt.on*_-X)*Mt;let F=Lt(Ct?V.a.sway??.2:.3,$t?V.b.sway??.2:.3,St);d.rotation.set(Q.rx+J*.06-S.uPointer.value.y*.1*X,Q.ry+H*F+S.uPointer.value.x*.16*X,0);let $=V.box,K=h/B,Y=$.size*K/2.6;f.position.set(($.x-R/2)*K,(B/2-$.y)*K,0),f.scale.setScalar(Y),I.forEach((dt,it)=>{let ht=Kt>.95,kt=ht&&(V.picked<0||V.picked===it)?1:0;dt.u.uP.value+=(kt-dt.u.uP.value)*(n?1:1-Math.exp(-V.dt*(kt?2.4:9))),dt.m.visible=dt.u.uP.value>.01&&Kt>.9,dt.pin.visible=Kt>.95,dt.u.uOn.value=V.picked===it?1:0,dt.u.uT.value=n?-1:(V.time*.22+it*.31)%1.4-.2}),r.render(o,c)}}}var Et=(i,t=document)=>t.querySelector(i),Ee=(i,t=document)=>[...t.querySelectorAll(i)],{docs:gp,places:Bi}=JSON.parse(Et("#data").textContent),ls=matchMedia("(prefers-reduced-motion: reduce)").matches,mn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Dl={white:{bg:"#ffffff",sea:"#dcefe8",tiles:["#079871","#cc8019","#1b1712"]},teal:{bg:"#066049",sea:"#0a7a5d",tiles:["#ffffff","#f0a63a","#04271d"]},ochre:{bg:"#c98420",sea:"#dca04a",tiles:["#06664e","#ffffff","#14110d"]},ink:{bg:"#14110d",sea:"#2a251d",tiles:["#12b98b","#e6a13c","#ffffff"]}},zi=Et(".stage"),Un=Ee(".panel"),Ln=[...Ee(".hero"),...Un,...Ee(".dest"),...Ee(".contact")].map(i=>{let t=document.createElement("i"),e=i.dataset;return t.style.background=Dl[e.tone].bg,Et("#fields").append(t),{el:i,div:t,shape:e.shape,tone:Dl[e.tone],view:(e.view||"0,0").split(",").map(Number),sway:e.sway?+e.sway:void 0,spot:Et(".spot",i),panel:Un.indexOf(i)}}),Nn=!ls&&matchMedia("(pointer:fine)").matches?new i0({lerp:.11}):null,Ol=i=>Nn?Nn.scrollTo(i,{force:!0}):scrollTo({top:i,behavior:ls?"auto":"smooth"}),Bl=()=>(zi.offsetHeight-innerHeight)/(Un.length-1),zl=i=>Ol(zi.offsetTop+Bl()*i+2),Va=Et("#nav"),Ba=Et(".menu"),pr=i=>{Va.classList.toggle("open",i),Ba.setAttribute("aria-expanded",i),Ba.textContent=i?"Close":"Menu"};Ba.onclick=()=>pr(!Va.classList.contains("open"));addEventListener("click",i=>{let t=i.target.closest("[data-go]");if(t){i.preventDefault(),zl(+t.dataset.go);return}let e=i.target.closest("[data-open]");if(e){let s=Et("#sheet-"+e.dataset.open);s.showModal(),s.scrollTop=0,Nn?.stop();return}let n=i.target.closest('a[href^="#"]');if(n){let s=document.getElementById(n.hash.slice(1));if(!s)return;i.preventDefault(),pr(!1);let r=n.closest("dialog");r&&(r.close(),Nn?.start()),n.dataset.pick&&(Et("#f-what").value=n.dataset.pick,Xa()),Ol(s.id==="home"?0:s.getBoundingClientRect().top+scrollY),s.tabIndex=-1,s.focus({preventScroll:!0})}else i.target.closest(".top")||pr(!1)});Ee("dialog:not(.film)").forEach(i=>{i.addEventListener("click",t=>{(t.target===i||t.target.closest(".x"))&&i.close()}),i.addEventListener("close",()=>Nn?.start())});addEventListener("keydown",i=>{i.key==="Escape"&&pr(!1);let t={ArrowRight:1,ArrowLeft:-1}[i.key];if(!t||i.altKey||i.ctrlKey||i.metaKey||i.target.closest?.("input,textarea,select,dialog"))return;let e=zi.getBoundingClientRect();if(e.top>4||e.bottom<innerHeight-4)return;let n=mn(gr+t,0,Un.length-1);n!==gr&&(i.preventDefault(),zl(n))});var mr=Et("#film");new MutationObserver(()=>mr.open?Nn?.stop():Nn?.start()).observe(mr,{attributeFilter:["open"]});var Me=null,cs=Et("#gl");try{Me=Ll(cs,Bi)}catch{document.documentElement.classList.add("nogl"),cs.remove(),Ln.forEach(t=>t.spot.append((t.panel<0?Et(".brand .mark"):Ee(".chips .ico")[t.panel]).cloneNode(!0)))}cs.addEventListener("webglcontextlost",()=>{Me=null,cs.style.display="none"});var Ua=i=>{let t=i.spot.getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2,size:Math.min(t.width,t.height)}},_p=(i,t,e)=>({x:i.x+(t.x-i.x)*e,y:i.y+(t.y-i.y)*e,size:i.size+(t.size-i.size)*e}),xp=Ee(".chips button"),Ul=Ee("#nav a").map(i=>[i,Et(i.hash)]),vp=Et(".top"),ur=Ee("#tags span"),Fi=Et(".dest"),ei=-1,dr="study",Na=!0,Fa=0,Oa=0,Nl=0,gr=-1,Fl=-2;var yp=i=>{let t=zi.getBoundingClientRect().top,e=Bl(),n=mn(-t/e,0,Un.length-1);return Ln.map(s=>{if(s.panel<0)return s.el.getBoundingClientRect().top;if(s.panel===0)return t;let r=mn((n-(s.panel-1)-.3)/.55);return r=r*r*(3-2*r),t>0||r===0?1e5:(1-r)*i})};function kl(i){requestAnimationFrame(kl),Nn?.raf(i);let t=Math.min(.05,(i-Nl)/1e3);Nl=i;let e=innerHeight,n=scrollY,s=yp(e);Math.abs(n-Oa)>6&&(vp.classList.toggle("up",n>Oa&&n>300&&!Va.classList.contains("open")),Oa=n);let r=zi.getBoundingClientRect().bottom<=0;Ln.forEach((S,x)=>{S.div.style.transform=`translate3d(0,${mn(s[x],0,e*2)}px,0)`,S.div.style.visibility=s[x]<e*1.3?"visible":"hidden"}),r||Un.forEach((S,x)=>{let A=x+1,E=x?Math.max(0,s[A]):0,C=x<Un.length-1?Math.max(0,e-s[A+1]):0,I=E<e&&C<e;S.style.visibility=I?"visible":"hidden",I&&(S.style.clipPath=`inset(${E}px -100vw ${C}px -100vw)`)});let o=0;s.forEach((S,x)=>{S<=0&&(o=x)});let a=s[o+1]<e?o+1:o,l=Ln[o],c=Ln[a],h=a===o?e*2:s[a],f=mn((h<e*.5?c:l).panel,-1,Un.length-1);f!==gr&&(gr=f,xp.forEach((S,x)=>S.setAttribute("aria-current",x===f)));let d=Ul.reduce((S,[,x],A)=>x.getBoundingClientRect().top<=e*.4?A:S,-1);if(d!==Fl&&(Fl=d,Ul.forEach(([S],x)=>x===d?S.setAttribute("aria-current","true"):S.removeAttribute("aria-current"))),Ip(),!Me)return;let p=[l,c].some(S=>{let x=(S.panel<0?S.el:zi).getBoundingClientRect();return x.top<e&&x.bottom>0});if(cs.style.visibility=p?"visible":"hidden",ur.forEach(S=>S.style.visibility="hidden"),!p||document.hidden||mr.open&&mr.dataset.state==="on"&&!Na)return;Fa||(Fa=i);let g=l,y=c,m=a===o?0:mn(1-h/e),u=a===o?Ua(l):_p(Ua(l),Ua(c),m*m*(3-2*m));ls&&(m=m>.5?1:0);let T=ls?1:mn((i-Fa-500)/2300);o===0&&a===0&&T<1&&(g={...Ln.at(-1),shape:"logo",tone:l.tone},m=T),Me.draw({a:g,b:y,mix:m,edge:h,box:u,picked:l.el===Fi||c.el===Fi?ei:-1,time:i/1e3,dt:t,snap:Na}),Na=!1,(l.el===Fi&&o===a||c.el===Fi&&m>.97)&&[[Ni,"Pakistan"],ei>=0&&[Bi[ei].at,Bi[ei].city]].forEach((S,x)=>{if(!S)return;let A=Me.project(ti(S[0],1.34));ur[x].textContent=S[1],ur[x].style.visibility=A.front?"visible":"hidden",ur[x].style.transform=`translate(${Math.min(A.x+10,innerWidth-84)}px,${A.y-34}px)`})}var ni=Math.PI/180,Mp=([i,t],[e,n])=>6371*2*Math.asin(Math.sqrt(Math.sin((e-i)*ni/2)**2+Math.cos(i*ni)*Math.cos(e*ni)*Math.sin((n-t)*ni/2)**2)),Vl=()=>{let i=Bi[ei];Et("#dtime").textContent=new Intl.DateTimeFormat("en-GB",{timeZone:i.tz,hour:"2-digit",minute:"2-digit"}).format(new Date)},Sp=Ln.find(i=>i.el===Fi);function Hl(){let i=Bi[ei],[t,e]=dr==="work"?i.wsrc:i.src;Et("#dhours").textContent=i.hours[0],Et("#dhsrc").href=i.hours[1],Fi.classList.toggle("working",dr==="work"),Et("#dfact").textContent=dr==="work"?i.work:i.fact,Et("#dsrc").textContent=t,Et("#dsrc").href=e}Et("#why").onclick=i=>{let t=i.target.closest("button");t&&(dr=t.dataset.why,Ee("#why button").forEach(e=>e.setAttribute("aria-pressed",e===t)),Hl())};function Gl(i){ei=i;let t=Bi[i];Ee("#picks button").forEach((n,s)=>n.setAttribute("aria-pressed",s===i)),Hl(),Et("#dkm").textContent=(Math.round(Mp(Ni,t.at)/100)*100).toLocaleString("en-GB")+" km",Et("#dclab").textContent=`Time in ${t.city} now`,Vl();let e=ti(Ni,1).add(ti(t.at,1)).normalize();Sp.view=[Math.asin(e.y)/ni*.8,Math.atan2(e.x,e.z)/ni],Me&&(Me.drag.x=Me.drag.y=0)}Et("#picks").onclick=i=>{let t=i.target.closest("button");t&&(Gl(+t.dataset.d),t.parentNode.scrollTo({left:t.offsetLeft-60,behavior:ls?"auto":"smooth"}))};Gl(0);setInterval(Vl,15e3);var ki=Et(".drag"),Oi=null;ki.onpointerdown=i=>{Oi=[i.clientX,i.clientY],ki.setPointerCapture(i.pointerId)};ki.onpointermove=i=>{if(!Oi||!Me)return;let t=3/ki.clientHeight;Me.drag.y+=(i.clientX-Oi[0])*t,Me.drag.x=mn(Me.drag.x+(i.clientY-Oi[1])*t,-.7,.7),Oi=[i.clientX,i.clientY]};ki.onpointerup=ki.onpointercancel=()=>Oi=null;var bp={MOFA:"Foreign Affairs",IBCC:"IBCC",HEC:"HEC",NHS:"Health Services",Board:"Technical board",NAVTTC:"NAVTTC",ACCA:"ACCA","British Council":"British Council"},wp={2:[[41,48,-14],[62,26,9]],3:[[34,50,-12],[50,14,8],[63,44,-6]]};function Ha(i){let t=gp[i];Et("#ptitle").textContent=t.title,Et("#note").textContent=t.note,Et("#chain").innerHTML=t.chain.map(e=>`<li>${bp[e]}</li>`).join(""),Et("#stamps").innerHTML=t.chain.map((e,n)=>{let[s,r,o]=wp[t.chain.length][n],a=e.split(" "),l=Math.min(27,118/Math.max(...a.map(c=>c.length)));return`<div class="stamp${e==="MOFA"?" last":""}" style="left:${s}%;top:${r}%;--r:${o}deg;animation-delay:${.15+n*.32}s"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="50" cy="50" r="38.5" fill="none" stroke="currentColor" stroke-width="1.5"/>${a.map((c,h)=>`<text x="50" y="${50+l*.36+(h-(a.length-1)/2)*l*1.05}" font-size="${l}" text-anchor="middle" fill="currentColor" font-weight="850" font-stretch="75%">${c}</text>`).join("")}<path d="M24 68H76M32 74H68" stroke="currentColor" stroke-width="2.5"/></svg></div>`}).join("")}Et(".pills").onchange=i=>Ha(+i.target.value);Ha(0);new IntersectionObserver((i,t)=>i.forEach(e=>{e.isIntersecting&&(Ha(+Et(".pills :checked").value),t.disconnect())}),{threshold:.5}).observe(Et("#paper"));var Ep=JSON.parse(Et("#lists").textContent),Dn={study:[],work:[]},pn="study";try{Object.assign(Dn,JSON.parse(sessionStorage.getItem("papers")))}catch{}function Ga(i){let t=Ep[pn],e=t.filter((r,o)=>Dn[pn].includes(o)),n=t.filter((r,o)=>!Dn[pn].includes(o));i&&(Et("#ticks").innerHTML=t.map((r,o)=>`<li><label><input type="checkbox" value="${o}"${Dn[pn].includes(o)?" checked":""}><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l5 5L19.5 7"/></svg></i><span>${r}</span></label></li>`).join("")),Et("#got").textContent=e.length,Et("#of").textContent=`of ${t.length} ready`,Et("#fill").style.transform=`scaleX(${e.length/t.length})`,Et("#papersay").textContent=n.length?"Tick what you already have. We will help with the rest.":"Your file is ready. Send it to us and we will check it with you.";let s=(r,o)=>o.length?`

${r}
${o.map(a=>"- "+a).join(`
`)}`:"";Et("#sendlist").href="https://wa.me/923352825380?text="+encodeURIComponent(`Assalam o Alaikum. I want a ${pn} visa.${s("I have:",e)}${s("I still need:",n)}`);try{sessionStorage.setItem("papers",JSON.stringify(Dn))}catch{}}Et("#ticks").onchange=i=>{let t=+i.target.value;Dn[pn]=i.target.checked?[...Dn[pn],t]:Dn[pn].filter(e=>e!==t),Ga()};Et("#which").onclick=i=>{let t=i.target.closest("button");t&&(pn=t.dataset.list,Ee("#which button").forEach(e=>e.setAttribute("aria-pressed",e===t)),Ga(!0))};Ga(!0);var Wa=Et("#route"),[Tp,ii]=Ee("path",Wa),Ap=Et("#plane"),Wl=Ee(".route li"),Cp=Wl.map(i=>Et(".node",i)),Pn=0,Xl=[];function Rp(){let i=Wa.getBoundingClientRect(),t=Cp.map(s=>[s.offsetLeft+s.parentNode.offsetLeft+9,s.offsetTop+s.parentNode.offsetTop+9]),e=`M${t[0]}`;for(let s=1;s<t.length;s++){let[r,o]=t[s-1],[a,l]=t[s],c=l-o,h=s%2?-1:1,f=Math.min(26,i.width*.04);e+=`C${r+h*f*2} ${o+c*.4} ${a+h*f*-2} ${l-c*.4} ${a} ${l}`}let n=t.at(-1);e+=`Q${n[0]} ${n[1]+60} ${n[0]+Math.min(200,i.width*.4)} ${i.height+10}`,Tp.setAttribute("d",e),ii.setAttribute("d",e),Pn=ii.getTotalLength(),ii.style.strokeDasharray=Pn,Xl=t.map(s=>s[1])}var za=-1;function Ip(){let i=Wa.getBoundingClientRect();if(i.top>innerHeight||i.bottom<0||!Pn)return;let t=mn((innerHeight*.58-i.top)/i.height)*Pn;if(Math.abs(t-za)<.3)return;za=t;let e=ii.getPointAtLength(t),n=ii.getPointAtLength(Math.min(Pn,t+3)),s=t+3>Pn?ii.getPointAtLength(Pn-4):e,r=Math.atan2(n.y-s.y,n.x-s.x)/ni+90;ii.style.strokeDashoffset=Pn-t,Ap.setAttribute("transform",`translate(${e.x} ${e.y}) rotate(${r}) scale(.56) translate(-50 -50)`),Wl.forEach((o,a)=>o.classList.toggle("on",e.y>=Xl[a]-6))}new ResizeObserver(()=>{Rp(),za=-1}).observe(Et(".route"));var ka=["name","what","where","when","more"].map(i=>Et("#f-"+i)),fr="";function Xa(){let[i,t,e,n,s]=ka.map(r=>r.value.trim());fr=`Assalam o Alaikum${i?`, my name is ${i}`:""}. I need help with ${t} for ${e}, and I want to go ${n}.${s?`

${s}`:""}`,Et("#send").href="https://wa.me/923352825380?text="+encodeURIComponent(fr),Et("#mail").href="mailto:sanjarzaiconsultancy@gmail.com?subject="+encodeURIComponent("Enquiry from the website")+"&body="+encodeURIComponent(fr);try{sessionStorage.setItem("enquiry",JSON.stringify(ka.map(r=>r.value)))}catch{}}try{let i=JSON.parse(sessionStorage.getItem("enquiry"));i&&ka.forEach((t,e)=>{t.value=i[e]??"",t.tagName==="SELECT"&&t.selectedIndex<0&&(t.selectedIndex=0)})}catch{}Et("#form").oninput=Xa;Et("#form").onsubmit=i=>i.preventDefault();Xa();Et("#copy").onclick=async()=>{let i=!0;try{await navigator.clipboard.writeText(fr)}catch{i=!1}Et("#said").textContent=i?"Copied. Paste it into any chat with 0335-2825380.":"Your browser blocked copying. Use the WhatsApp button, or message 0335-2825380."};requestAnimationFrame(kl);if(Me){let i=Ln.map(e=>e.shape),t=()=>{let e=i.shift();e&&Me&&(Me.warm(e),setTimeout(t,60))};setTimeout(t,400)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
