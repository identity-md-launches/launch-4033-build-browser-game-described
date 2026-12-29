(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var sx={exports:{}},eh={},ox={exports:{}},ft={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rl=Symbol.for("react.element"),wy=Symbol.for("react.portal"),Ey=Symbol.for("react.fragment"),Ty=Symbol.for("react.strict_mode"),Ay=Symbol.for("react.profiler"),by=Symbol.for("react.provider"),Ry=Symbol.for("react.context"),Cy=Symbol.for("react.forward_ref"),Py=Symbol.for("react.suspense"),Ly=Symbol.for("react.memo"),Ny=Symbol.for("react.lazy"),y0=Symbol.iterator;function Dy(n){return n===null||typeof n!="object"?null:(n=y0&&n[y0]||n["@@iterator"],typeof n=="function"?n:null)}var ax={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lx=Object.assign,ux={};function Zo(n,e,t){this.props=n,this.context=e,this.refs=ux,this.updater=t||ax}Zo.prototype.isReactComponent={};Zo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Zo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function cx(){}cx.prototype=Zo.prototype;function kp(n,e,t){this.props=n,this.context=e,this.refs=ux,this.updater=t||ax}var Bp=kp.prototype=new cx;Bp.constructor=kp;lx(Bp,Zo.prototype);Bp.isPureReactComponent=!0;var M0=Array.isArray,hx=Object.prototype.hasOwnProperty,Hp={current:null},fx={key:!0,ref:!0,__self:!0,__source:!0};function dx(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)hx.call(e,i)&&!fx.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Rl,type:n,key:s,ref:o,props:r,_owner:Hp.current}}function Iy(n,e){return{$$typeof:Rl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Gp(n){return typeof n=="object"&&n!==null&&n.$$typeof===Rl}function Uy(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var S0=/\/+/g;function Eh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Uy(""+n.key):e.toString(36)}function Yu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Rl:case wy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Eh(o,0):i,M0(r)?(t="",n!=null&&(t=n.replace(S0,"$&/")+"/"),Yu(r,e,t,"",function(u){return u})):r!=null&&(Gp(r)&&(r=Iy(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(S0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",M0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Eh(s,a);o+=Yu(s,e,t,l,r)}else if(l=Dy(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Eh(s,a++),o+=Yu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Hl(n,e,t){if(n==null)return n;var i=[],r=0;return Yu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Fy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Kn={current:null},qu={transition:null},Oy={ReactCurrentDispatcher:Kn,ReactCurrentBatchConfig:qu,ReactCurrentOwner:Hp};function px(){throw Error("act(...) is not supported in production builds of React.")}ft.Children={map:Hl,forEach:function(n,e,t){Hl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Hl(n,function(){e++}),e},toArray:function(n){return Hl(n,function(e){return e})||[]},only:function(n){if(!Gp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ft.Component=Zo;ft.Fragment=Ey;ft.Profiler=Ay;ft.PureComponent=kp;ft.StrictMode=Ty;ft.Suspense=Py;ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Oy;ft.act=px;ft.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=lx({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Hp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)hx.call(e,l)&&!fx.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Rl,type:n.type,key:r,ref:s,props:i,_owner:o}};ft.createContext=function(n){return n={$$typeof:Ry,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:by,_context:n},n.Consumer=n};ft.createElement=dx;ft.createFactory=function(n){var e=dx.bind(null,n);return e.type=n,e};ft.createRef=function(){return{current:null}};ft.forwardRef=function(n){return{$$typeof:Cy,render:n}};ft.isValidElement=Gp;ft.lazy=function(n){return{$$typeof:Ny,_payload:{_status:-1,_result:n},_init:Fy}};ft.memo=function(n,e){return{$$typeof:Ly,type:n,compare:e===void 0?null:e}};ft.startTransition=function(n){var e=qu.transition;qu.transition={};try{n()}finally{qu.transition=e}};ft.unstable_act=px;ft.useCallback=function(n,e){return Kn.current.useCallback(n,e)};ft.useContext=function(n){return Kn.current.useContext(n)};ft.useDebugValue=function(){};ft.useDeferredValue=function(n){return Kn.current.useDeferredValue(n)};ft.useEffect=function(n,e){return Kn.current.useEffect(n,e)};ft.useId=function(){return Kn.current.useId()};ft.useImperativeHandle=function(n,e,t){return Kn.current.useImperativeHandle(n,e,t)};ft.useInsertionEffect=function(n,e){return Kn.current.useInsertionEffect(n,e)};ft.useLayoutEffect=function(n,e){return Kn.current.useLayoutEffect(n,e)};ft.useMemo=function(n,e){return Kn.current.useMemo(n,e)};ft.useReducer=function(n,e,t){return Kn.current.useReducer(n,e,t)};ft.useRef=function(n){return Kn.current.useRef(n)};ft.useState=function(n){return Kn.current.useState(n)};ft.useSyncExternalStore=function(n,e,t){return Kn.current.useSyncExternalStore(n,e,t)};ft.useTransition=function(){return Kn.current.useTransition()};ft.version="18.3.1";ox.exports=ft;var Fa=ox.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zy=Fa,ky=Symbol.for("react.element"),By=Symbol.for("react.fragment"),Hy=Object.prototype.hasOwnProperty,Gy=zy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Vy={key:!0,ref:!0,__self:!0,__source:!0};function mx(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Hy.call(e,i)&&!Vy.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:ky,type:n,key:s,ref:o,props:r,_owner:Gy.current}}eh.Fragment=By;eh.jsx=mx;eh.jsxs=mx;sx.exports=eh;var gx=sx.exports;const $u={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Wy="arcade-sdk",Xy="arcade-host",vx=2,kf=/^[a-z][a-z0-9-]{1,23}$/,xx=4096;let Ku={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:$u,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},w0=!1,Bf=new Set,Hf="",Gf=null,Oa=!1,Vf=null,ba=!1,Zu="",Ra=null;function Es(n){window.parent!==window&&window.parent.postMessage({ns:Wy,v:vx,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==Xy||e.v!==vx||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Bf=new Set(e.owned.filter(t=>typeof t=="string"&&kf.test(t))),typeof e.saved=="string"&&e.saved.length<=xx&&(Hf=e.saved),ba=e.store===!0,Zu=typeof e.coin=="string"&&kf.test(e.coin)?e.coin:"",Ra==null||Ra(),Ra=null):e.type==="continue"&&Oa&&Gf?(Oa=!1,Gf()):e.type==="pause"&&Vf&&Vf())});function Yy(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Ra=()=>{window.clearTimeout(t),e()},Es({type:"hello"})})}const Pn={ready(){w0||(w0=!0,Es({type:"ready"}))},gameplayStart(){Oa=!1,Es({type:"gameplayStart"})},gameOver(n,e){Oa=!e,Es({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Ku=n},owns(n){return Bf.has(n)},setOwnedForPreview(n){Bf=new Set(n.filter(e=>kf.test(e)))},onContinue(n){Gf=n},onPause(n){Vf=n},hasStore(){return ba},hasContinue(){return ba&&Zu!==""},openStore(){ba&&Es({type:"store"})},offerContinue(){ba&&Zu&&Oa&&Es({type:"store",item:Zu})},loadSaved(){return Hf},save(n){n.length>xx||(Hf=n,Es({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Ku,stats:{...Ku.stats},camera:[...Ku.camera]}),writable:!1,configurable:!1});var _x={exports:{}},gi={},yx={exports:{}},Mx={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(G,z){var $=G.length;G.push(z);e:for(;0<$;){var re=$-1>>>1,fe=G[re];if(0<r(fe,z))G[re]=z,G[$]=fe,$=re;else break e}}function t(G){return G.length===0?null:G[0]}function i(G){if(G.length===0)return null;var z=G[0],$=G.pop();if($!==z){G[0]=$;e:for(var re=0,fe=G.length,Ie=fe>>>1;re<Ie;){var ae=2*(re+1)-1,ve=G[ae],Ae=ae+1,be=G[Ae];if(0>r(ve,$))Ae<fe&&0>r(be,ve)?(G[re]=be,G[Ae]=$,re=Ae):(G[re]=ve,G[ae]=$,re=ae);else if(Ae<fe&&0>r(be,$))G[re]=be,G[Ae]=$,re=Ae;else break e}}return z}function r(G,z){var $=G.sortIndex-z.sortIndex;return $!==0?$:G.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,f=null,h=3,p=!1,g=!1,_=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(G){for(var z=t(u);z!==null;){if(z.callback===null)i(u);else if(z.startTime<=G)i(u),z.sortIndex=z.expirationTime,e(l,z);else break;z=t(u)}}function x(G){if(_=!1,M(G),!g)if(t(l)!==null)g=!0,se(E);else{var z=t(u);z!==null&&q(x,z.startTime-G)}}function E(G,z){g=!1,_&&(_=!1,d(S),S=-1),p=!0;var $=h;try{for(M(z),f=t(l);f!==null&&(!(f.expirationTime>z)||G&&!U());){var re=f.callback;if(typeof re=="function"){f.callback=null,h=f.priorityLevel;var fe=re(f.expirationTime<=z);z=n.unstable_now(),typeof fe=="function"?f.callback=fe:f===t(l)&&i(l),M(z)}else i(l);f=t(l)}if(f!==null)var Ie=!0;else{var ae=t(u);ae!==null&&q(x,ae.startTime-z),Ie=!1}return Ie}finally{f=null,h=$,p=!1}}var w=!1,y=null,S=-1,P=5,b=-1;function U(){return!(n.unstable_now()-b<P)}function X(){if(y!==null){var G=n.unstable_now();b=G;var z=!0;try{z=y(!0,G)}finally{z?O():(w=!1,y=null)}}else w=!1}var O;if(typeof m=="function")O=function(){m(X)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,Y=L.port2;L.port1.onmessage=X,O=function(){Y.postMessage(null)}}else O=function(){v(X,0)};function se(G){y=G,w||(w=!0,O())}function q(G,z){S=v(function(){G(n.unstable_now())},z)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(G){G.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,se(E))},n.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<G?Math.floor(1e3/G):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(G){switch(h){case 1:case 2:case 3:var z=3;break;default:z=h}var $=h;h=z;try{return G()}finally{h=$}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(G,z){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var $=h;h=G;try{return z()}finally{h=$}},n.unstable_scheduleCallback=function(G,z,$){var re=n.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?re+$:re):$=re,G){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=$+fe,G={id:c++,callback:z,priorityLevel:G,startTime:$,expirationTime:fe,sortIndex:-1},$>re?(G.sortIndex=$,e(u,G),t(l)===null&&G===t(u)&&(_?(d(S),S=-1):_=!0,q(x,$-re))):(G.sortIndex=fe,e(l,G),g||p||(g=!0,se(E))),G},n.unstable_shouldYield=U,n.unstable_wrapCallback=function(G){var z=h;return function(){var $=h;h=z;try{return G.apply(this,arguments)}finally{h=$}}}})(Mx);yx.exports=Mx;var qy=yx.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $y=Fa,mi=qy;function we(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Sx=new Set,ja={};function Ys(n,e){Uo(n,e),Uo(n+"Capture",e)}function Uo(n,e){for(ja[n]=e,n=0;n<e.length;n++)Sx.add(e[n])}var Tr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wf=Object.prototype.hasOwnProperty,Ky=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,E0={},T0={};function Zy(n){return Wf.call(T0,n)?!0:Wf.call(E0,n)?!1:Ky.test(n)?T0[n]=!0:(E0[n]=!0,!1)}function Jy(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function Qy(n,e,t,i){if(e===null||typeof e>"u"||Jy(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Zn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Tn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Tn[n]=new Zn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Tn[e]=new Zn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Tn[n]=new Zn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Tn[n]=new Zn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Tn[n]=new Zn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Tn[n]=new Zn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Tn[n]=new Zn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Tn[n]=new Zn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Tn[n]=new Zn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Vp=/[\-:]([a-z])/g;function Wp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Vp,Wp);Tn[e]=new Zn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Vp,Wp);Tn[e]=new Zn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Vp,Wp);Tn[e]=new Zn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Tn[n]=new Zn(n,1,!1,n.toLowerCase(),null,!1,!1)});Tn.xlinkHref=new Zn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Tn[n]=new Zn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Xp(n,e,t,i){var r=Tn.hasOwnProperty(e)?Tn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Qy(e,t,r,i)&&(t=null),i||r===null?Zy(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Pr=$y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Gl=Symbol.for("react.element"),go=Symbol.for("react.portal"),vo=Symbol.for("react.fragment"),Yp=Symbol.for("react.strict_mode"),Xf=Symbol.for("react.profiler"),wx=Symbol.for("react.provider"),Ex=Symbol.for("react.context"),qp=Symbol.for("react.forward_ref"),Yf=Symbol.for("react.suspense"),qf=Symbol.for("react.suspense_list"),$p=Symbol.for("react.memo"),kr=Symbol.for("react.lazy"),Tx=Symbol.for("react.offscreen"),A0=Symbol.iterator;function oa(n){return n===null||typeof n!="object"?null:(n=A0&&n[A0]||n["@@iterator"],typeof n=="function"?n:null)}var Yt=Object.assign,Th;function Ca(n){if(Th===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Th=e&&e[1]||""}return`
`+Th+n}var Ah=!1;function bh(n,e){if(!n||Ah)return"";Ah=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Ah=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Ca(n):""}function jy(n){switch(n.tag){case 5:return Ca(n.type);case 16:return Ca("Lazy");case 13:return Ca("Suspense");case 19:return Ca("SuspenseList");case 0:case 2:case 15:return n=bh(n.type,!1),n;case 11:return n=bh(n.type.render,!1),n;case 1:return n=bh(n.type,!0),n;default:return""}}function $f(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case vo:return"Fragment";case go:return"Portal";case Xf:return"Profiler";case Yp:return"StrictMode";case Yf:return"Suspense";case qf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Ex:return(n.displayName||"Context")+".Consumer";case wx:return(n._context.displayName||"Context")+".Provider";case qp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case $p:return e=n.displayName||null,e!==null?e:$f(n.type)||"Memo";case kr:e=n._payload,n=n._init;try{return $f(n(e))}catch{}}return null}function eM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return $f(e);case 8:return e===Yp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function as(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ax(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function tM(n){var e=Ax(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Vl(n){n._valueTracker||(n._valueTracker=tM(n))}function bx(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Ax(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function yc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Kf(n,e){var t=e.checked;return Yt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function b0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=as(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Rx(n,e){e=e.checked,e!=null&&Xp(n,"checked",e,!1)}function Zf(n,e){Rx(n,e);var t=as(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Jf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Jf(n,e.type,as(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function R0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Jf(n,e,t){(e!=="number"||yc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Pa=Array.isArray;function Ro(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+as(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Qf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(we(91));return Yt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function C0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(we(92));if(Pa(t)){if(1<t.length)throw Error(we(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:as(t)}}function Cx(n,e){var t=as(e.value),i=as(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function P0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Px(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function jf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Px(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Wl,Lx=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Wl=Wl||document.createElement("div"),Wl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Wl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function el(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var za={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},nM=["Webkit","ms","Moz","O"];Object.keys(za).forEach(function(n){nM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),za[e]=za[n]})});function Nx(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||za.hasOwnProperty(n)&&za[n]?(""+e).trim():e+"px"}function Dx(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Nx(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var iM=Yt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ed(n,e){if(e){if(iM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(we(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(we(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(we(61))}if(e.style!=null&&typeof e.style!="object")throw Error(we(62))}}function td(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nd=null;function Kp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var id=null,Co=null,Po=null;function L0(n){if(n=Ll(n)){if(typeof id!="function")throw Error(we(280));var e=n.stateNode;e&&(e=sh(e),id(n.stateNode,n.type,e))}}function Ix(n){Co?Po?Po.push(n):Po=[n]:Co=n}function Ux(){if(Co){var n=Co,e=Po;if(Po=Co=null,L0(n),e)for(n=0;n<e.length;n++)L0(e[n])}}function Fx(n,e){return n(e)}function Ox(){}var Rh=!1;function zx(n,e,t){if(Rh)return n(e,t);Rh=!0;try{return Fx(n,e,t)}finally{Rh=!1,(Co!==null||Po!==null)&&(Ox(),Ux())}}function tl(n,e){var t=n.stateNode;if(t===null)return null;var i=sh(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(we(231,e,typeof t));return t}var rd=!1;if(Tr)try{var aa={};Object.defineProperty(aa,"passive",{get:function(){rd=!0}}),window.addEventListener("test",aa,aa),window.removeEventListener("test",aa,aa)}catch{rd=!1}function rM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var ka=!1,Mc=null,Sc=!1,sd=null,sM={onError:function(n){ka=!0,Mc=n}};function oM(n,e,t,i,r,s,o,a,l){ka=!1,Mc=null,rM.apply(sM,arguments)}function aM(n,e,t,i,r,s,o,a,l){if(oM.apply(this,arguments),ka){if(ka){var u=Mc;ka=!1,Mc=null}else throw Error(we(198));Sc||(Sc=!0,sd=u)}}function qs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function kx(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function N0(n){if(qs(n)!==n)throw Error(we(188))}function lM(n){var e=n.alternate;if(!e){if(e=qs(n),e===null)throw Error(we(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return N0(r),n;if(s===i)return N0(r),e;s=s.sibling}throw Error(we(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(we(189))}}if(t.alternate!==i)throw Error(we(190))}if(t.tag!==3)throw Error(we(188));return t.stateNode.current===t?n:e}function Bx(n){return n=lM(n),n!==null?Hx(n):null}function Hx(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Hx(n);if(e!==null)return e;n=n.sibling}return null}var Gx=mi.unstable_scheduleCallback,D0=mi.unstable_cancelCallback,uM=mi.unstable_shouldYield,cM=mi.unstable_requestPaint,Jt=mi.unstable_now,hM=mi.unstable_getCurrentPriorityLevel,Zp=mi.unstable_ImmediatePriority,Vx=mi.unstable_UserBlockingPriority,wc=mi.unstable_NormalPriority,fM=mi.unstable_LowPriority,Wx=mi.unstable_IdlePriority,th=null,Qi=null;function dM(n){if(Qi&&typeof Qi.onCommitFiberRoot=="function")try{Qi.onCommitFiberRoot(th,n,void 0,(n.current.flags&128)===128)}catch{}}var Hi=Math.clz32?Math.clz32:gM,pM=Math.log,mM=Math.LN2;function gM(n){return n>>>=0,n===0?32:31-(pM(n)/mM|0)|0}var Xl=64,Yl=4194304;function La(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ec(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=La(a):(s&=o,s!==0&&(i=La(s)))}else o=t&~r,o!==0?i=La(o):s!==0&&(i=La(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Hi(e),r=1<<t,i|=n[t],e&=~r;return i}function vM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Hi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=vM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function od(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Xx(){var n=Xl;return Xl<<=1,!(Xl&4194240)&&(Xl=64),n}function Ch(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Cl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Hi(e),n[e]=t}function _M(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Hi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Jp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Hi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Tt=0;function Yx(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var qx,Qp,$x,Kx,Zx,ad=!1,ql=[],Qr=null,jr=null,es=null,nl=new Map,il=new Map,Vr=[],yM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function I0(n,e){switch(n){case"focusin":case"focusout":Qr=null;break;case"dragenter":case"dragleave":jr=null;break;case"mouseover":case"mouseout":es=null;break;case"pointerover":case"pointerout":nl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":il.delete(e.pointerId)}}function la(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ll(e),e!==null&&Qp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function MM(n,e,t,i,r){switch(e){case"focusin":return Qr=la(Qr,n,e,t,i,r),!0;case"dragenter":return jr=la(jr,n,e,t,i,r),!0;case"mouseover":return es=la(es,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return nl.set(s,la(nl.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,il.set(s,la(il.get(s)||null,n,e,t,i,r)),!0}return!1}function Jx(n){var e=bs(n.target);if(e!==null){var t=qs(e);if(t!==null){if(e=t.tag,e===13){if(e=kx(t),e!==null){n.blockedOn=e,Zx(n.priority,function(){$x(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ju(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=ld(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);nd=i,t.target.dispatchEvent(i),nd=null}else return e=Ll(t),e!==null&&Qp(e),n.blockedOn=t,!1;e.shift()}return!0}function U0(n,e,t){Ju(n)&&t.delete(e)}function SM(){ad=!1,Qr!==null&&Ju(Qr)&&(Qr=null),jr!==null&&Ju(jr)&&(jr=null),es!==null&&Ju(es)&&(es=null),nl.forEach(U0),il.forEach(U0)}function ua(n,e){n.blockedOn===e&&(n.blockedOn=null,ad||(ad=!0,mi.unstable_scheduleCallback(mi.unstable_NormalPriority,SM)))}function rl(n){function e(r){return ua(r,n)}if(0<ql.length){ua(ql[0],n);for(var t=1;t<ql.length;t++){var i=ql[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Qr!==null&&ua(Qr,n),jr!==null&&ua(jr,n),es!==null&&ua(es,n),nl.forEach(e),il.forEach(e),t=0;t<Vr.length;t++)i=Vr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Vr.length&&(t=Vr[0],t.blockedOn===null);)Jx(t),t.blockedOn===null&&Vr.shift()}var Lo=Pr.ReactCurrentBatchConfig,Tc=!0;function wM(n,e,t,i){var r=Tt,s=Lo.transition;Lo.transition=null;try{Tt=1,jp(n,e,t,i)}finally{Tt=r,Lo.transition=s}}function EM(n,e,t,i){var r=Tt,s=Lo.transition;Lo.transition=null;try{Tt=4,jp(n,e,t,i)}finally{Tt=r,Lo.transition=s}}function jp(n,e,t,i){if(Tc){var r=ld(n,e,t,i);if(r===null)kh(n,e,i,Ac,t),I0(n,i);else if(MM(r,n,e,t,i))i.stopPropagation();else if(I0(n,i),e&4&&-1<yM.indexOf(n)){for(;r!==null;){var s=Ll(r);if(s!==null&&qx(s),s=ld(n,e,t,i),s===null&&kh(n,e,i,Ac,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else kh(n,e,i,null,t)}}var Ac=null;function ld(n,e,t,i){if(Ac=null,n=Kp(i),n=bs(n),n!==null)if(e=qs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=kx(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Ac=n,null}function Qx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(hM()){case Zp:return 1;case Vx:return 4;case wc:case fM:return 16;case Wx:return 536870912;default:return 16}default:return 16}}var $r=null,em=null,Qu=null;function jx(){if(Qu)return Qu;var n,e=em,t=e.length,i,r="value"in $r?$r.value:$r.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Qu=r.slice(n,1<i?1-i:void 0)}function ju(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function $l(){return!0}function F0(){return!1}function vi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?$l:F0,this.isPropagationStopped=F0,this}return Yt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=$l)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=$l)},persist:function(){},isPersistent:$l}),e}var Jo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},tm=vi(Jo),Pl=Yt({},Jo,{view:0,detail:0}),TM=vi(Pl),Ph,Lh,ca,nh=Yt({},Pl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nm,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ca&&(ca&&n.type==="mousemove"?(Ph=n.screenX-ca.screenX,Lh=n.screenY-ca.screenY):Lh=Ph=0,ca=n),Ph)},movementY:function(n){return"movementY"in n?n.movementY:Lh}}),O0=vi(nh),AM=Yt({},nh,{dataTransfer:0}),bM=vi(AM),RM=Yt({},Pl,{relatedTarget:0}),Nh=vi(RM),CM=Yt({},Jo,{animationName:0,elapsedTime:0,pseudoElement:0}),PM=vi(CM),LM=Yt({},Jo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),NM=vi(LM),DM=Yt({},Jo,{data:0}),z0=vi(DM),IM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},UM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},FM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function OM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=FM[n])?!!e[n]:!1}function nm(){return OM}var zM=Yt({},Pl,{key:function(n){if(n.key){var e=IM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=ju(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?UM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nm,charCode:function(n){return n.type==="keypress"?ju(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ju(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),kM=vi(zM),BM=Yt({},nh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),k0=vi(BM),HM=Yt({},Pl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nm}),GM=vi(HM),VM=Yt({},Jo,{propertyName:0,elapsedTime:0,pseudoElement:0}),WM=vi(VM),XM=Yt({},nh,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),YM=vi(XM),qM=[9,13,27,32],im=Tr&&"CompositionEvent"in window,Ba=null;Tr&&"documentMode"in document&&(Ba=document.documentMode);var $M=Tr&&"TextEvent"in window&&!Ba,e_=Tr&&(!im||Ba&&8<Ba&&11>=Ba),B0=" ",H0=!1;function t_(n,e){switch(n){case"keyup":return qM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function n_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var xo=!1;function KM(n,e){switch(n){case"compositionend":return n_(e);case"keypress":return e.which!==32?null:(H0=!0,B0);case"textInput":return n=e.data,n===B0&&H0?null:n;default:return null}}function ZM(n,e){if(xo)return n==="compositionend"||!im&&t_(n,e)?(n=jx(),Qu=em=$r=null,xo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return e_&&e.locale!=="ko"?null:e.data;default:return null}}var JM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function G0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!JM[n.type]:e==="textarea"}function i_(n,e,t,i){Ix(i),e=bc(e,"onChange"),0<e.length&&(t=new tm("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ha=null,sl=null;function QM(n){p_(n,0)}function ih(n){var e=Mo(n);if(bx(e))return n}function jM(n,e){if(n==="change")return e}var r_=!1;if(Tr){var Dh;if(Tr){var Ih="oninput"in document;if(!Ih){var V0=document.createElement("div");V0.setAttribute("oninput","return;"),Ih=typeof V0.oninput=="function"}Dh=Ih}else Dh=!1;r_=Dh&&(!document.documentMode||9<document.documentMode)}function W0(){Ha&&(Ha.detachEvent("onpropertychange",s_),sl=Ha=null)}function s_(n){if(n.propertyName==="value"&&ih(sl)){var e=[];i_(e,sl,n,Kp(n)),zx(QM,e)}}function eS(n,e,t){n==="focusin"?(W0(),Ha=e,sl=t,Ha.attachEvent("onpropertychange",s_)):n==="focusout"&&W0()}function tS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return ih(sl)}function nS(n,e){if(n==="click")return ih(e)}function iS(n,e){if(n==="input"||n==="change")return ih(e)}function rS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Vi=typeof Object.is=="function"?Object.is:rS;function ol(n,e){if(Vi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Wf.call(e,r)||!Vi(n[r],e[r]))return!1}return!0}function X0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Y0(n,e){var t=X0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=X0(t)}}function o_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?o_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function a_(){for(var n=window,e=yc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=yc(n.document)}return e}function rm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function sS(n){var e=a_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&o_(t.ownerDocument.documentElement,t)){if(i!==null&&rm(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Y0(t,s);var o=Y0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var oS=Tr&&"documentMode"in document&&11>=document.documentMode,_o=null,ud=null,Ga=null,cd=!1;function q0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;cd||_o==null||_o!==yc(i)||(i=_o,"selectionStart"in i&&rm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ga&&ol(Ga,i)||(Ga=i,i=bc(ud,"onSelect"),0<i.length&&(e=new tm("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=_o)))}function Kl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var yo={animationend:Kl("Animation","AnimationEnd"),animationiteration:Kl("Animation","AnimationIteration"),animationstart:Kl("Animation","AnimationStart"),transitionend:Kl("Transition","TransitionEnd")},Uh={},l_={};Tr&&(l_=document.createElement("div").style,"AnimationEvent"in window||(delete yo.animationend.animation,delete yo.animationiteration.animation,delete yo.animationstart.animation),"TransitionEvent"in window||delete yo.transitionend.transition);function rh(n){if(Uh[n])return Uh[n];if(!yo[n])return n;var e=yo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in l_)return Uh[n]=e[t];return n}var u_=rh("animationend"),c_=rh("animationiteration"),h_=rh("animationstart"),f_=rh("transitionend"),d_=new Map,$0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function hs(n,e){d_.set(n,e),Ys(e,[n])}for(var Fh=0;Fh<$0.length;Fh++){var Oh=$0[Fh],aS=Oh.toLowerCase(),lS=Oh[0].toUpperCase()+Oh.slice(1);hs(aS,"on"+lS)}hs(u_,"onAnimationEnd");hs(c_,"onAnimationIteration");hs(h_,"onAnimationStart");hs("dblclick","onDoubleClick");hs("focusin","onFocus");hs("focusout","onBlur");hs(f_,"onTransitionEnd");Uo("onMouseEnter",["mouseout","mouseover"]);Uo("onMouseLeave",["mouseout","mouseover"]);Uo("onPointerEnter",["pointerout","pointerover"]);Uo("onPointerLeave",["pointerout","pointerover"]);Ys("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ys("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ys("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ys("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ys("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ys("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Na="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Na));function K0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,aM(i,e,void 0,n),n.currentTarget=null}function p_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;K0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;K0(r,a,u),s=l}}}if(Sc)throw n=sd,Sc=!1,sd=null,n}function Ft(n,e){var t=e[md];t===void 0&&(t=e[md]=new Set);var i=n+"__bubble";t.has(i)||(m_(e,n,2,!1),t.add(i))}function zh(n,e,t){var i=0;e&&(i|=4),m_(t,n,i,e)}var Zl="_reactListening"+Math.random().toString(36).slice(2);function al(n){if(!n[Zl]){n[Zl]=!0,Sx.forEach(function(t){t!=="selectionchange"&&(uS.has(t)||zh(t,!1,n),zh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Zl]||(e[Zl]=!0,zh("selectionchange",!1,e))}}function m_(n,e,t,i){switch(Qx(e)){case 1:var r=wM;break;case 4:r=EM;break;default:r=jp}t=r.bind(null,e,t,n),r=void 0,!rd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function kh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=bs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}zx(function(){var u=s,c=Kp(t),f=[];e:{var h=d_.get(n);if(h!==void 0){var p=tm,g=n;switch(n){case"keypress":if(ju(t)===0)break e;case"keydown":case"keyup":p=kM;break;case"focusin":g="focus",p=Nh;break;case"focusout":g="blur",p=Nh;break;case"beforeblur":case"afterblur":p=Nh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=O0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=bM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=GM;break;case u_:case c_:case h_:p=PM;break;case f_:p=WM;break;case"scroll":p=TM;break;case"wheel":p=YM;break;case"copy":case"cut":case"paste":p=NM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=k0}var _=(e&4)!==0,v=!_&&n==="scroll",d=_?h!==null?h+"Capture":null:h;_=[];for(var m=u,M;m!==null;){M=m;var x=M.stateNode;if(M.tag===5&&x!==null&&(M=x,d!==null&&(x=tl(m,d),x!=null&&_.push(ll(m,x,M)))),v)break;m=m.return}0<_.length&&(h=new p(h,g,null,t,c),f.push({event:h,listeners:_}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",h&&t!==nd&&(g=t.relatedTarget||t.fromElement)&&(bs(g)||g[Ar]))break e;if((p||h)&&(h=c.window===c?c:(h=c.ownerDocument)?h.defaultView||h.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=u,g=g?bs(g):null,g!==null&&(v=qs(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=u),p!==g)){if(_=O0,x="onMouseLeave",d="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(_=k0,x="onPointerLeave",d="onPointerEnter",m="pointer"),v=p==null?h:Mo(p),M=g==null?h:Mo(g),h=new _(x,m+"leave",p,t,c),h.target=v,h.relatedTarget=M,x=null,bs(c)===u&&(_=new _(d,m+"enter",g,t,c),_.target=M,_.relatedTarget=v,x=_),v=x,p&&g)t:{for(_=p,d=g,m=0,M=_;M;M=Js(M))m++;for(M=0,x=d;x;x=Js(x))M++;for(;0<m-M;)_=Js(_),m--;for(;0<M-m;)d=Js(d),M--;for(;m--;){if(_===d||d!==null&&_===d.alternate)break t;_=Js(_),d=Js(d)}_=null}else _=null;p!==null&&Z0(f,h,p,_,!1),g!==null&&v!==null&&Z0(f,v,g,_,!0)}}e:{if(h=u?Mo(u):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var E=jM;else if(G0(h))if(r_)E=iS;else{E=tS;var w=eS}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(E=nS);if(E&&(E=E(n,u))){i_(f,E,t,c);break e}w&&w(n,h,u),n==="focusout"&&(w=h._wrapperState)&&w.controlled&&h.type==="number"&&Jf(h,"number",h.value)}switch(w=u?Mo(u):window,n){case"focusin":(G0(w)||w.contentEditable==="true")&&(_o=w,ud=u,Ga=null);break;case"focusout":Ga=ud=_o=null;break;case"mousedown":cd=!0;break;case"contextmenu":case"mouseup":case"dragend":cd=!1,q0(f,t,c);break;case"selectionchange":if(oS)break;case"keydown":case"keyup":q0(f,t,c)}var y;if(im)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else xo?t_(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(e_&&t.locale!=="ko"&&(xo||S!=="onCompositionStart"?S==="onCompositionEnd"&&xo&&(y=jx()):($r=c,em="value"in $r?$r.value:$r.textContent,xo=!0)),w=bc(u,S),0<w.length&&(S=new z0(S,n,null,t,c),f.push({event:S,listeners:w}),y?S.data=y:(y=n_(t),y!==null&&(S.data=y)))),(y=$M?KM(n,t):ZM(n,t))&&(u=bc(u,"onBeforeInput"),0<u.length&&(c=new z0("onBeforeInput","beforeinput",null,t,c),f.push({event:c,listeners:u}),c.data=y))}p_(f,e)})}function ll(n,e,t){return{instance:n,listener:e,currentTarget:t}}function bc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=tl(n,t),s!=null&&i.unshift(ll(n,s,r)),s=tl(n,e),s!=null&&i.push(ll(n,s,r))),n=n.return}return i}function Js(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Z0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=tl(t,s),l!=null&&o.unshift(ll(t,l,a))):r||(l=tl(t,s),l!=null&&o.push(ll(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var cS=/\r\n?/g,hS=/\u0000|\uFFFD/g;function J0(n){return(typeof n=="string"?n:""+n).replace(cS,`
`).replace(hS,"")}function Jl(n,e,t){if(e=J0(e),J0(n)!==e&&t)throw Error(we(425))}function Rc(){}var hd=null,fd=null;function dd(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var pd=typeof setTimeout=="function"?setTimeout:void 0,fS=typeof clearTimeout=="function"?clearTimeout:void 0,Q0=typeof Promise=="function"?Promise:void 0,dS=typeof queueMicrotask=="function"?queueMicrotask:typeof Q0<"u"?function(n){return Q0.resolve(null).then(n).catch(pS)}:pd;function pS(n){setTimeout(function(){throw n})}function Bh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),rl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);rl(e)}function ts(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function j0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Qo=Math.random().toString(36).slice(2),Zi="__reactFiber$"+Qo,ul="__reactProps$"+Qo,Ar="__reactContainer$"+Qo,md="__reactEvents$"+Qo,mS="__reactListeners$"+Qo,gS="__reactHandles$"+Qo;function bs(n){var e=n[Zi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Ar]||t[Zi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=j0(n);n!==null;){if(t=n[Zi])return t;n=j0(n)}return e}n=t,t=n.parentNode}return null}function Ll(n){return n=n[Zi]||n[Ar],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Mo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(we(33))}function sh(n){return n[ul]||null}var gd=[],So=-1;function fs(n){return{current:n}}function Ot(n){0>So||(n.current=gd[So],gd[So]=null,So--)}function Ut(n,e){So++,gd[So]=n.current,n.current=e}var ls={},kn=fs(ls),ii=fs(!1),Fs=ls;function Fo(n,e){var t=n.type.contextTypes;if(!t)return ls;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function ri(n){return n=n.childContextTypes,n!=null}function Cc(){Ot(ii),Ot(kn)}function eg(n,e,t){if(kn.current!==ls)throw Error(we(168));Ut(kn,e),Ut(ii,t)}function g_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(we(108,eM(n)||"Unknown",r));return Yt({},t,i)}function Pc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ls,Fs=kn.current,Ut(kn,n),Ut(ii,ii.current),!0}function tg(n,e,t){var i=n.stateNode;if(!i)throw Error(we(169));t?(n=g_(n,e,Fs),i.__reactInternalMemoizedMergedChildContext=n,Ot(ii),Ot(kn),Ut(kn,n)):Ot(ii),Ut(ii,t)}var pr=null,oh=!1,Hh=!1;function v_(n){pr===null?pr=[n]:pr.push(n)}function vS(n){oh=!0,v_(n)}function ds(){if(!Hh&&pr!==null){Hh=!0;var n=0,e=Tt;try{var t=pr;for(Tt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}pr=null,oh=!1}catch(r){throw pr!==null&&(pr=pr.slice(n+1)),Gx(Zp,ds),r}finally{Tt=e,Hh=!1}}return null}var wo=[],Eo=0,Lc=null,Nc=0,Si=[],wi=0,Os=null,vr=1,xr="";function Ts(n,e){wo[Eo++]=Nc,wo[Eo++]=Lc,Lc=n,Nc=e}function x_(n,e,t){Si[wi++]=vr,Si[wi++]=xr,Si[wi++]=Os,Os=n;var i=vr;n=xr;var r=32-Hi(i)-1;i&=~(1<<r),t+=1;var s=32-Hi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,vr=1<<32-Hi(e)+r|t<<r|i,xr=s+n}else vr=1<<s|t<<r|i,xr=n}function sm(n){n.return!==null&&(Ts(n,1),x_(n,1,0))}function om(n){for(;n===Lc;)Lc=wo[--Eo],wo[Eo]=null,Nc=wo[--Eo],wo[Eo]=null;for(;n===Os;)Os=Si[--wi],Si[wi]=null,xr=Si[--wi],Si[wi]=null,vr=Si[--wi],Si[wi]=null}var pi=null,di=null,kt=!1,Oi=null;function __(n,e){var t=Ei(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function ng(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,pi=n,di=ts(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,pi=n,di=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Os!==null?{id:vr,overflow:xr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Ei(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,pi=n,di=null,!0):!1;default:return!1}}function vd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function xd(n){if(kt){var e=di;if(e){var t=e;if(!ng(n,e)){if(vd(n))throw Error(we(418));e=ts(t.nextSibling);var i=pi;e&&ng(n,e)?__(i,t):(n.flags=n.flags&-4097|2,kt=!1,pi=n)}}else{if(vd(n))throw Error(we(418));n.flags=n.flags&-4097|2,kt=!1,pi=n}}}function ig(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;pi=n}function Ql(n){if(n!==pi)return!1;if(!kt)return ig(n),kt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!dd(n.type,n.memoizedProps)),e&&(e=di)){if(vd(n))throw y_(),Error(we(418));for(;e;)__(n,e),e=ts(e.nextSibling)}if(ig(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(we(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){di=ts(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}di=null}}else di=pi?ts(n.stateNode.nextSibling):null;return!0}function y_(){for(var n=di;n;)n=ts(n.nextSibling)}function Oo(){di=pi=null,kt=!1}function am(n){Oi===null?Oi=[n]:Oi.push(n)}var xS=Pr.ReactCurrentBatchConfig;function ha(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(we(309));var i=t.stateNode}if(!i)throw Error(we(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(we(284));if(!t._owner)throw Error(we(290,n))}return n}function jl(n,e){throw n=Object.prototype.toString.call(e),Error(we(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function rg(n){var e=n._init;return e(n._payload)}function M_(n){function e(d,m){if(n){var M=d.deletions;M===null?(d.deletions=[m],d.flags|=16):M.push(m)}}function t(d,m){if(!n)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function i(d,m){for(d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function r(d,m){return d=ss(d,m),d.index=0,d.sibling=null,d}function s(d,m,M){return d.index=M,n?(M=d.alternate,M!==null?(M=M.index,M<m?(d.flags|=2,m):M):(d.flags|=2,m)):(d.flags|=1048576,m)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,m,M,x){return m===null||m.tag!==6?(m=$h(M,d.mode,x),m.return=d,m):(m=r(m,M),m.return=d,m)}function l(d,m,M,x){var E=M.type;return E===vo?c(d,m,M.props.children,x,M.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===kr&&rg(E)===m.type)?(x=r(m,M.props),x.ref=ha(d,m,M),x.return=d,x):(x=oc(M.type,M.key,M.props,null,d.mode,x),x.ref=ha(d,m,M),x.return=d,x)}function u(d,m,M,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==M.containerInfo||m.stateNode.implementation!==M.implementation?(m=Kh(M,d.mode,x),m.return=d,m):(m=r(m,M.children||[]),m.return=d,m)}function c(d,m,M,x,E){return m===null||m.tag!==7?(m=Ns(M,d.mode,x,E),m.return=d,m):(m=r(m,M),m.return=d,m)}function f(d,m,M){if(typeof m=="string"&&m!==""||typeof m=="number")return m=$h(""+m,d.mode,M),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Gl:return M=oc(m.type,m.key,m.props,null,d.mode,M),M.ref=ha(d,null,m),M.return=d,M;case go:return m=Kh(m,d.mode,M),m.return=d,m;case kr:var x=m._init;return f(d,x(m._payload),M)}if(Pa(m)||oa(m))return m=Ns(m,d.mode,M,null),m.return=d,m;jl(d,m)}return null}function h(d,m,M,x){var E=m!==null?m.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return E!==null?null:a(d,m,""+M,x);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Gl:return M.key===E?l(d,m,M,x):null;case go:return M.key===E?u(d,m,M,x):null;case kr:return E=M._init,h(d,m,E(M._payload),x)}if(Pa(M)||oa(M))return E!==null?null:c(d,m,M,x,null);jl(d,M)}return null}function p(d,m,M,x,E){if(typeof x=="string"&&x!==""||typeof x=="number")return d=d.get(M)||null,a(m,d,""+x,E);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Gl:return d=d.get(x.key===null?M:x.key)||null,l(m,d,x,E);case go:return d=d.get(x.key===null?M:x.key)||null,u(m,d,x,E);case kr:var w=x._init;return p(d,m,M,w(x._payload),E)}if(Pa(x)||oa(x))return d=d.get(M)||null,c(m,d,x,E,null);jl(m,x)}return null}function g(d,m,M,x){for(var E=null,w=null,y=m,S=m=0,P=null;y!==null&&S<M.length;S++){y.index>S?(P=y,y=null):P=y.sibling;var b=h(d,y,M[S],x);if(b===null){y===null&&(y=P);break}n&&y&&b.alternate===null&&e(d,y),m=s(b,m,S),w===null?E=b:w.sibling=b,w=b,y=P}if(S===M.length)return t(d,y),kt&&Ts(d,S),E;if(y===null){for(;S<M.length;S++)y=f(d,M[S],x),y!==null&&(m=s(y,m,S),w===null?E=y:w.sibling=y,w=y);return kt&&Ts(d,S),E}for(y=i(d,y);S<M.length;S++)P=p(y,d,S,M[S],x),P!==null&&(n&&P.alternate!==null&&y.delete(P.key===null?S:P.key),m=s(P,m,S),w===null?E=P:w.sibling=P,w=P);return n&&y.forEach(function(U){return e(d,U)}),kt&&Ts(d,S),E}function _(d,m,M,x){var E=oa(M);if(typeof E!="function")throw Error(we(150));if(M=E.call(M),M==null)throw Error(we(151));for(var w=E=null,y=m,S=m=0,P=null,b=M.next();y!==null&&!b.done;S++,b=M.next()){y.index>S?(P=y,y=null):P=y.sibling;var U=h(d,y,b.value,x);if(U===null){y===null&&(y=P);break}n&&y&&U.alternate===null&&e(d,y),m=s(U,m,S),w===null?E=U:w.sibling=U,w=U,y=P}if(b.done)return t(d,y),kt&&Ts(d,S),E;if(y===null){for(;!b.done;S++,b=M.next())b=f(d,b.value,x),b!==null&&(m=s(b,m,S),w===null?E=b:w.sibling=b,w=b);return kt&&Ts(d,S),E}for(y=i(d,y);!b.done;S++,b=M.next())b=p(y,d,S,b.value,x),b!==null&&(n&&b.alternate!==null&&y.delete(b.key===null?S:b.key),m=s(b,m,S),w===null?E=b:w.sibling=b,w=b);return n&&y.forEach(function(X){return e(d,X)}),kt&&Ts(d,S),E}function v(d,m,M,x){if(typeof M=="object"&&M!==null&&M.type===vo&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case Gl:e:{for(var E=M.key,w=m;w!==null;){if(w.key===E){if(E=M.type,E===vo){if(w.tag===7){t(d,w.sibling),m=r(w,M.props.children),m.return=d,d=m;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===kr&&rg(E)===w.type){t(d,w.sibling),m=r(w,M.props),m.ref=ha(d,w,M),m.return=d,d=m;break e}t(d,w);break}else e(d,w);w=w.sibling}M.type===vo?(m=Ns(M.props.children,d.mode,x,M.key),m.return=d,d=m):(x=oc(M.type,M.key,M.props,null,d.mode,x),x.ref=ha(d,m,M),x.return=d,d=x)}return o(d);case go:e:{for(w=M.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===M.containerInfo&&m.stateNode.implementation===M.implementation){t(d,m.sibling),m=r(m,M.children||[]),m.return=d,d=m;break e}else{t(d,m);break}else e(d,m);m=m.sibling}m=Kh(M,d.mode,x),m.return=d,d=m}return o(d);case kr:return w=M._init,v(d,m,w(M._payload),x)}if(Pa(M))return g(d,m,M,x);if(oa(M))return _(d,m,M,x);jl(d,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,m!==null&&m.tag===6?(t(d,m.sibling),m=r(m,M),m.return=d,d=m):(t(d,m),m=$h(M,d.mode,x),m.return=d,d=m),o(d)):t(d,m)}return v}var zo=M_(!0),S_=M_(!1),Dc=fs(null),Ic=null,To=null,lm=null;function um(){lm=To=Ic=null}function cm(n){var e=Dc.current;Ot(Dc),n._currentValue=e}function _d(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function No(n,e){Ic=n,lm=To=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(ni=!0),n.firstContext=null)}function bi(n){var e=n._currentValue;if(lm!==n)if(n={context:n,memoizedValue:e,next:null},To===null){if(Ic===null)throw Error(we(308));To=n,Ic.dependencies={lanes:0,firstContext:n}}else To=To.next=n;return e}var Rs=null;function hm(n){Rs===null?Rs=[n]:Rs.push(n)}function w_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,hm(e)):(t.next=r.next,r.next=t),e.interleaved=t,br(n,i)}function br(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Br=!1;function fm(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function E_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Mr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function ns(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,_t&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,br(n,t)}return r=i.interleaved,r===null?(e.next=e,hm(i)):(e.next=r.next,r.next=e),i.interleaved=e,br(n,t)}function ec(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Jp(n,t)}}function sg(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Uc(n,e,t,i){var r=n.updateQueue;Br=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,c=u=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,_=a;switch(h=e,p=t,_.tag){case 1:if(g=_.payload,typeof g=="function"){f=g.call(p,f,h);break e}f=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=_.payload,h=typeof g=="function"?g.call(p,f,h):g,h==null)break e;f=Yt({},f,h);break e;case 2:Br=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=f):c=c.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(c===null&&(l=f),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ks|=o,n.lanes=o,n.memoizedState=f}}function og(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(we(191,r));r.call(i)}}}var Nl={},ji=fs(Nl),cl=fs(Nl),hl=fs(Nl);function Cs(n){if(n===Nl)throw Error(we(174));return n}function dm(n,e){switch(Ut(hl,e),Ut(cl,n),Ut(ji,Nl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:jf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=jf(e,n)}Ot(ji),Ut(ji,e)}function ko(){Ot(ji),Ot(cl),Ot(hl)}function T_(n){Cs(hl.current);var e=Cs(ji.current),t=jf(e,n.type);e!==t&&(Ut(cl,n),Ut(ji,t))}function pm(n){cl.current===n&&(Ot(ji),Ot(cl))}var Vt=fs(0);function Fc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Gh=[];function mm(){for(var n=0;n<Gh.length;n++)Gh[n]._workInProgressVersionPrimary=null;Gh.length=0}var tc=Pr.ReactCurrentDispatcher,Vh=Pr.ReactCurrentBatchConfig,zs=0,Xt=null,sn=null,gn=null,Oc=!1,Va=!1,fl=0,_S=0;function Ln(){throw Error(we(321))}function gm(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Vi(n[t],e[t]))return!1;return!0}function vm(n,e,t,i,r,s){if(zs=s,Xt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,tc.current=n===null||n.memoizedState===null?wS:ES,n=t(i,r),Va){s=0;do{if(Va=!1,fl=0,25<=s)throw Error(we(301));s+=1,gn=sn=null,e.updateQueue=null,tc.current=TS,n=t(i,r)}while(Va)}if(tc.current=zc,e=sn!==null&&sn.next!==null,zs=0,gn=sn=Xt=null,Oc=!1,e)throw Error(we(300));return n}function xm(){var n=fl!==0;return fl=0,n}function qi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Xt.memoizedState=gn=n:gn=gn.next=n,gn}function Ri(){if(sn===null){var n=Xt.alternate;n=n!==null?n.memoizedState:null}else n=sn.next;var e=gn===null?Xt.memoizedState:gn.next;if(e!==null)gn=e,sn=n;else{if(n===null)throw Error(we(310));sn=n,n={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},gn===null?Xt.memoizedState=gn=n:gn=gn.next=n}return gn}function dl(n,e){return typeof e=="function"?e(n):e}function Wh(n){var e=Ri(),t=e.queue;if(t===null)throw Error(we(311));t.lastRenderedReducer=n;var i=sn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((zs&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var f={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,Xt.lanes|=c,ks|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Vi(i,e.memoizedState)||(ni=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Xt.lanes|=s,ks|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Xh(n){var e=Ri(),t=e.queue;if(t===null)throw Error(we(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Vi(s,e.memoizedState)||(ni=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function A_(){}function b_(n,e){var t=Xt,i=Ri(),r=e(),s=!Vi(i.memoizedState,r);if(s&&(i.memoizedState=r,ni=!0),i=i.queue,_m(P_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||gn!==null&&gn.memoizedState.tag&1){if(t.flags|=2048,pl(9,C_.bind(null,t,i,r,e),void 0,null),vn===null)throw Error(we(349));zs&30||R_(t,e,r)}return r}function R_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function C_(n,e,t,i){e.value=t,e.getSnapshot=i,L_(e)&&N_(n)}function P_(n,e,t){return t(function(){L_(e)&&N_(n)})}function L_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Vi(n,t)}catch{return!0}}function N_(n){var e=br(n,1);e!==null&&Gi(e,n,1,-1)}function ag(n){var e=qi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:dl,lastRenderedState:n},e.queue=n,n=n.dispatch=SS.bind(null,Xt,n),[e.memoizedState,n]}function pl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function D_(){return Ri().memoizedState}function nc(n,e,t,i){var r=qi();Xt.flags|=n,r.memoizedState=pl(1|e,t,void 0,i===void 0?null:i)}function ah(n,e,t,i){var r=Ri();i=i===void 0?null:i;var s=void 0;if(sn!==null){var o=sn.memoizedState;if(s=o.destroy,i!==null&&gm(i,o.deps)){r.memoizedState=pl(e,t,s,i);return}}Xt.flags|=n,r.memoizedState=pl(1|e,t,s,i)}function lg(n,e){return nc(8390656,8,n,e)}function _m(n,e){return ah(2048,8,n,e)}function I_(n,e){return ah(4,2,n,e)}function U_(n,e){return ah(4,4,n,e)}function F_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function O_(n,e,t){return t=t!=null?t.concat([n]):null,ah(4,4,F_.bind(null,e,n),t)}function ym(){}function z_(n,e){var t=Ri();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&gm(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function k_(n,e){var t=Ri();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&gm(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function B_(n,e,t){return zs&21?(Vi(t,e)||(t=Xx(),Xt.lanes|=t,ks|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,ni=!0),n.memoizedState=t)}function yS(n,e){var t=Tt;Tt=t!==0&&4>t?t:4,n(!0);var i=Vh.transition;Vh.transition={};try{n(!1),e()}finally{Tt=t,Vh.transition=i}}function H_(){return Ri().memoizedState}function MS(n,e,t){var i=rs(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},G_(n))V_(e,t);else if(t=w_(n,e,t,i),t!==null){var r=Yn();Gi(t,n,i,r),W_(t,e,i)}}function SS(n,e,t){var i=rs(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(G_(n))V_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Vi(a,o)){var l=e.interleaved;l===null?(r.next=r,hm(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=w_(n,e,r,i),t!==null&&(r=Yn(),Gi(t,n,i,r),W_(t,e,i))}}function G_(n){var e=n.alternate;return n===Xt||e!==null&&e===Xt}function V_(n,e){Va=Oc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function W_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Jp(n,t)}}var zc={readContext:bi,useCallback:Ln,useContext:Ln,useEffect:Ln,useImperativeHandle:Ln,useInsertionEffect:Ln,useLayoutEffect:Ln,useMemo:Ln,useReducer:Ln,useRef:Ln,useState:Ln,useDebugValue:Ln,useDeferredValue:Ln,useTransition:Ln,useMutableSource:Ln,useSyncExternalStore:Ln,useId:Ln,unstable_isNewReconciler:!1},wS={readContext:bi,useCallback:function(n,e){return qi().memoizedState=[n,e===void 0?null:e],n},useContext:bi,useEffect:lg,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,nc(4194308,4,F_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return nc(4194308,4,n,e)},useInsertionEffect:function(n,e){return nc(4,2,n,e)},useMemo:function(n,e){var t=qi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=qi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=MS.bind(null,Xt,n),[i.memoizedState,n]},useRef:function(n){var e=qi();return n={current:n},e.memoizedState=n},useState:ag,useDebugValue:ym,useDeferredValue:function(n){return qi().memoizedState=n},useTransition:function(){var n=ag(!1),e=n[0];return n=yS.bind(null,n[1]),qi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Xt,r=qi();if(kt){if(t===void 0)throw Error(we(407));t=t()}else{if(t=e(),vn===null)throw Error(we(349));zs&30||R_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,lg(P_.bind(null,i,s,n),[n]),i.flags|=2048,pl(9,C_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=qi(),e=vn.identifierPrefix;if(kt){var t=xr,i=vr;t=(i&~(1<<32-Hi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=fl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=_S++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},ES={readContext:bi,useCallback:z_,useContext:bi,useEffect:_m,useImperativeHandle:O_,useInsertionEffect:I_,useLayoutEffect:U_,useMemo:k_,useReducer:Wh,useRef:D_,useState:function(){return Wh(dl)},useDebugValue:ym,useDeferredValue:function(n){var e=Ri();return B_(e,sn.memoizedState,n)},useTransition:function(){var n=Wh(dl)[0],e=Ri().memoizedState;return[n,e]},useMutableSource:A_,useSyncExternalStore:b_,useId:H_,unstable_isNewReconciler:!1},TS={readContext:bi,useCallback:z_,useContext:bi,useEffect:_m,useImperativeHandle:O_,useInsertionEffect:I_,useLayoutEffect:U_,useMemo:k_,useReducer:Xh,useRef:D_,useState:function(){return Xh(dl)},useDebugValue:ym,useDeferredValue:function(n){var e=Ri();return sn===null?e.memoizedState=n:B_(e,sn.memoizedState,n)},useTransition:function(){var n=Xh(dl)[0],e=Ri().memoizedState;return[n,e]},useMutableSource:A_,useSyncExternalStore:b_,useId:H_,unstable_isNewReconciler:!1};function Ui(n,e){if(n&&n.defaultProps){e=Yt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function yd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Yt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var lh={isMounted:function(n){return(n=n._reactInternals)?qs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Yn(),r=rs(n),s=Mr(i,r);s.payload=e,t!=null&&(s.callback=t),e=ns(n,s,r),e!==null&&(Gi(e,n,r,i),ec(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Yn(),r=rs(n),s=Mr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=ns(n,s,r),e!==null&&(Gi(e,n,r,i),ec(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Yn(),i=rs(n),r=Mr(t,i);r.tag=2,e!=null&&(r.callback=e),e=ns(n,r,i),e!==null&&(Gi(e,n,i,t),ec(e,n,i))}};function ug(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!ol(t,i)||!ol(r,s):!0}function X_(n,e,t){var i=!1,r=ls,s=e.contextType;return typeof s=="object"&&s!==null?s=bi(s):(r=ri(e)?Fs:kn.current,i=e.contextTypes,s=(i=i!=null)?Fo(n,r):ls),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=lh,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function cg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&lh.enqueueReplaceState(e,e.state,null)}function Md(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},fm(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=bi(s):(s=ri(e)?Fs:kn.current,r.context=Fo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(yd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&lh.enqueueReplaceState(r,r.state,null),Uc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Bo(n,e){try{var t="",i=e;do t+=jy(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Yh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Sd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var AS=typeof WeakMap=="function"?WeakMap:Map;function Y_(n,e,t){t=Mr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Bc||(Bc=!0,Nd=i),Sd(n,e)},t}function q_(n,e,t){t=Mr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Sd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Sd(n,e),typeof i!="function"&&(is===null?is=new Set([this]):is.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function hg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new AS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=BS.bind(null,n,e,t),e.then(n,n))}function fg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function dg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Mr(-1,1),e.tag=2,ns(t,e,1))),t.lanes|=1),n)}var bS=Pr.ReactCurrentOwner,ni=!1;function Vn(n,e,t,i){e.child=n===null?S_(e,null,t,i):zo(e,n.child,t,i)}function pg(n,e,t,i,r){t=t.render;var s=e.ref;return No(e,r),i=vm(n,e,t,i,s,r),t=xm(),n!==null&&!ni?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Rr(n,e,r)):(kt&&t&&sm(e),e.flags|=1,Vn(n,e,i,r),e.child)}function mg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Rm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,$_(n,e,s,i,r)):(n=oc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:ol,t(o,i)&&n.ref===e.ref)return Rr(n,e,r)}return e.flags|=1,n=ss(s,i),n.ref=e.ref,n.return=e,e.child=n}function $_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(ol(s,i)&&n.ref===e.ref)if(ni=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(ni=!0);else return e.lanes=n.lanes,Rr(n,e,r)}return wd(n,e,t,i,r)}function K_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ut(bo,ci),ci|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Ut(bo,ci),ci|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Ut(bo,ci),ci|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Ut(bo,ci),ci|=i;return Vn(n,e,r,t),e.child}function Z_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function wd(n,e,t,i,r){var s=ri(t)?Fs:kn.current;return s=Fo(e,s),No(e,r),t=vm(n,e,t,i,s,r),i=xm(),n!==null&&!ni?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Rr(n,e,r)):(kt&&i&&sm(e),e.flags|=1,Vn(n,e,t,r),e.child)}function gg(n,e,t,i,r){if(ri(t)){var s=!0;Pc(e)}else s=!1;if(No(e,r),e.stateNode===null)ic(n,e),X_(e,t,i),Md(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=bi(u):(u=ri(t)?Fs:kn.current,u=Fo(e,u));var c=t.getDerivedStateFromProps,f=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&cg(e,o,i,u),Br=!1;var h=e.memoizedState;o.state=h,Uc(e,i,o,r),l=e.memoizedState,a!==i||h!==l||ii.current||Br?(typeof c=="function"&&(yd(e,t,c,i),l=e.memoizedState),(a=Br||ug(e,t,a,i,h,l,u))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,E_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ui(e.type,a),o.props=u,f=e.pendingProps,h=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=bi(l):(l=ri(t)?Fs:kn.current,l=Fo(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||h!==l)&&cg(e,o,i,l),Br=!1,h=e.memoizedState,o.state=h,Uc(e,i,o,r);var g=e.memoizedState;a!==f||h!==g||ii.current||Br?(typeof p=="function"&&(yd(e,t,p,i),g=e.memoizedState),(u=Br||ug(e,t,u,i,h,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return Ed(n,e,t,i,s,r)}function Ed(n,e,t,i,r,s){Z_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&tg(e,t,!1),Rr(n,e,s);i=e.stateNode,bS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=zo(e,n.child,null,s),e.child=zo(e,null,a,s)):Vn(n,e,a,s),e.memoizedState=i.state,r&&tg(e,t,!0),e.child}function J_(n){var e=n.stateNode;e.pendingContext?eg(n,e.pendingContext,e.pendingContext!==e.context):e.context&&eg(n,e.context,!1),dm(n,e.containerInfo)}function vg(n,e,t,i,r){return Oo(),am(r),e.flags|=256,Vn(n,e,t,i),e.child}var Td={dehydrated:null,treeContext:null,retryLane:0};function Ad(n){return{baseLanes:n,cachePool:null,transitions:null}}function Q_(n,e,t){var i=e.pendingProps,r=Vt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Ut(Vt,r&1),n===null)return xd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=hh(o,i,0,null),n=Ns(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Ad(t),e.memoizedState=Td,n):Mm(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return RS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ss(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=ss(a,s):(s=Ns(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Ad(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Td,i}return s=n.child,n=s.sibling,i=ss(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Mm(n,e){return e=hh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function eu(n,e,t,i){return i!==null&&am(i),zo(e,n.child,null,t),n=Mm(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function RS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Yh(Error(we(422))),eu(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=hh({mode:"visible",children:i.children},r,0,null),s=Ns(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&zo(e,n.child,null,o),e.child.memoizedState=Ad(o),e.memoizedState=Td,s);if(!(e.mode&1))return eu(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(we(419)),i=Yh(s,i,void 0),eu(n,e,o,i)}if(a=(o&n.childLanes)!==0,ni||a){if(i=vn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,br(n,r),Gi(i,n,r,-1))}return bm(),i=Yh(Error(we(421))),eu(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=HS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,di=ts(r.nextSibling),pi=e,kt=!0,Oi=null,n!==null&&(Si[wi++]=vr,Si[wi++]=xr,Si[wi++]=Os,vr=n.id,xr=n.overflow,Os=e),e=Mm(e,i.children),e.flags|=4096,e)}function xg(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),_d(n.return,e,t)}function qh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function j_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Vn(n,e,i.children,t),i=Vt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&xg(n,t,e);else if(n.tag===19)xg(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Ut(Vt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Fc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),qh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Fc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}qh(e,!0,t,null,s);break;case"together":qh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ic(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Rr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ks|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(we(153));if(e.child!==null){for(n=e.child,t=ss(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ss(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function CS(n,e,t){switch(e.tag){case 3:J_(e),Oo();break;case 5:T_(e);break;case 1:ri(e.type)&&Pc(e);break;case 4:dm(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ut(Dc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ut(Vt,Vt.current&1),e.flags|=128,null):t&e.child.childLanes?Q_(n,e,t):(Ut(Vt,Vt.current&1),n=Rr(n,e,t),n!==null?n.sibling:null);Ut(Vt,Vt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return j_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ut(Vt,Vt.current),i)break;return null;case 22:case 23:return e.lanes=0,K_(n,e,t)}return Rr(n,e,t)}var e1,bd,t1,n1;e1=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};bd=function(){};t1=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Cs(ji.current);var s=null;switch(t){case"input":r=Kf(n,r),i=Kf(n,i),s=[];break;case"select":r=Yt({},r,{value:void 0}),i=Yt({},i,{value:void 0}),s=[];break;case"textarea":r=Qf(n,r),i=Qf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Rc)}ed(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ja.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ja.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Ft("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};n1=function(n,e,t,i){t!==i&&(e.flags|=4)};function fa(n,e){if(!kt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Nn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function PS(n,e,t){var i=e.pendingProps;switch(om(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Nn(e),null;case 1:return ri(e.type)&&Cc(),Nn(e),null;case 3:return i=e.stateNode,ko(),Ot(ii),Ot(kn),mm(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Ql(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Oi!==null&&(Ud(Oi),Oi=null))),bd(n,e),Nn(e),null;case 5:pm(e);var r=Cs(hl.current);if(t=e.type,n!==null&&e.stateNode!=null)t1(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(we(166));return Nn(e),null}if(n=Cs(ji.current),Ql(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Zi]=e,i[ul]=s,n=(e.mode&1)!==0,t){case"dialog":Ft("cancel",i),Ft("close",i);break;case"iframe":case"object":case"embed":Ft("load",i);break;case"video":case"audio":for(r=0;r<Na.length;r++)Ft(Na[r],i);break;case"source":Ft("error",i);break;case"img":case"image":case"link":Ft("error",i),Ft("load",i);break;case"details":Ft("toggle",i);break;case"input":b0(i,s),Ft("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ft("invalid",i);break;case"textarea":C0(i,s),Ft("invalid",i)}ed(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Jl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Jl(i.textContent,a,n),r=["children",""+a]):ja.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Ft("scroll",i)}switch(t){case"input":Vl(i),R0(i,s,!0);break;case"textarea":Vl(i),P0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Rc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Px(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Zi]=e,n[ul]=i,e1(n,e,!1,!1),e.stateNode=n;e:{switch(o=td(t,i),t){case"dialog":Ft("cancel",n),Ft("close",n),r=i;break;case"iframe":case"object":case"embed":Ft("load",n),r=i;break;case"video":case"audio":for(r=0;r<Na.length;r++)Ft(Na[r],n);r=i;break;case"source":Ft("error",n),r=i;break;case"img":case"image":case"link":Ft("error",n),Ft("load",n),r=i;break;case"details":Ft("toggle",n),r=i;break;case"input":b0(n,i),r=Kf(n,i),Ft("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Yt({},i,{value:void 0}),Ft("invalid",n);break;case"textarea":C0(n,i),r=Qf(n,i),Ft("invalid",n);break;default:r=i}ed(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Dx(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Lx(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&el(n,l):typeof l=="number"&&el(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ja.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ft("scroll",n):l!=null&&Xp(n,s,l,o))}switch(t){case"input":Vl(n),R0(n,i,!1);break;case"textarea":Vl(n),P0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+as(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Ro(n,!!i.multiple,s,!1):i.defaultValue!=null&&Ro(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Rc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Nn(e),null;case 6:if(n&&e.stateNode!=null)n1(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(we(166));if(t=Cs(hl.current),Cs(ji.current),Ql(e)){if(i=e.stateNode,t=e.memoizedProps,i[Zi]=e,(s=i.nodeValue!==t)&&(n=pi,n!==null))switch(n.tag){case 3:Jl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Jl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Zi]=e,e.stateNode=i}return Nn(e),null;case 13:if(Ot(Vt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(kt&&di!==null&&e.mode&1&&!(e.flags&128))y_(),Oo(),e.flags|=98560,s=!1;else if(s=Ql(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(we(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(we(317));s[Zi]=e}else Oo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Nn(e),s=!1}else Oi!==null&&(Ud(Oi),Oi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Vt.current&1?on===0&&(on=3):bm())),e.updateQueue!==null&&(e.flags|=4),Nn(e),null);case 4:return ko(),bd(n,e),n===null&&al(e.stateNode.containerInfo),Nn(e),null;case 10:return cm(e.type._context),Nn(e),null;case 17:return ri(e.type)&&Cc(),Nn(e),null;case 19:if(Ot(Vt),s=e.memoizedState,s===null)return Nn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)fa(s,!1);else{if(on!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Fc(n),o!==null){for(e.flags|=128,fa(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Ut(Vt,Vt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Jt()>Ho&&(e.flags|=128,i=!0,fa(s,!1),e.lanes=4194304)}else{if(!i)if(n=Fc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),fa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!kt)return Nn(e),null}else 2*Jt()-s.renderingStartTime>Ho&&t!==1073741824&&(e.flags|=128,i=!0,fa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Jt(),e.sibling=null,t=Vt.current,Ut(Vt,i?t&1|2:t&1),e):(Nn(e),null);case 22:case 23:return Am(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ci&1073741824&&(Nn(e),e.subtreeFlags&6&&(e.flags|=8192)):Nn(e),null;case 24:return null;case 25:return null}throw Error(we(156,e.tag))}function LS(n,e){switch(om(e),e.tag){case 1:return ri(e.type)&&Cc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ko(),Ot(ii),Ot(kn),mm(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return pm(e),null;case 13:if(Ot(Vt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(we(340));Oo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ot(Vt),null;case 4:return ko(),null;case 10:return cm(e.type._context),null;case 22:case 23:return Am(),null;case 24:return null;default:return null}}var tu=!1,Un=!1,NS=typeof WeakSet=="function"?WeakSet:Set,Be=null;function Ao(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){qt(n,e,i)}else t.current=null}function Rd(n,e,t){try{t()}catch(i){qt(n,e,i)}}var _g=!1;function DS(n,e){if(hd=Tc,n=a_(),rm(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,f=n,h=null;t:for(;;){for(var p;f!==t||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)h=f,f=p;for(;;){if(f===n)break t;if(h===t&&++u===r&&(a=o),h===s&&++c===i&&(l=o),(p=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(fd={focusedElem:n,selectionRange:t},Tc=!1,Be=e;Be!==null;)if(e=Be,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Be=n;else for(;Be!==null;){e=Be;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var _=g.memoizedProps,v=g.memoizedState,d=e.stateNode,m=d.getSnapshotBeforeUpdate(e.elementType===e.type?_:Ui(e.type,_),v);d.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(we(163))}}catch(x){qt(e,e.return,x)}if(n=e.sibling,n!==null){n.return=e.return,Be=n;break}Be=e.return}return g=_g,_g=!1,g}function Wa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Rd(e,t,s)}r=r.next}while(r!==i)}}function uh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Cd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function i1(n){var e=n.alternate;e!==null&&(n.alternate=null,i1(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Zi],delete e[ul],delete e[md],delete e[mS],delete e[gS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function r1(n){return n.tag===5||n.tag===3||n.tag===4}function yg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||r1(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Pd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Rc));else if(i!==4&&(n=n.child,n!==null))for(Pd(n,e,t),n=n.sibling;n!==null;)Pd(n,e,t),n=n.sibling}function Ld(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Ld(n,e,t),n=n.sibling;n!==null;)Ld(n,e,t),n=n.sibling}var yn=null,Fi=!1;function Nr(n,e,t){for(t=t.child;t!==null;)s1(n,e,t),t=t.sibling}function s1(n,e,t){if(Qi&&typeof Qi.onCommitFiberUnmount=="function")try{Qi.onCommitFiberUnmount(th,t)}catch{}switch(t.tag){case 5:Un||Ao(t,e);case 6:var i=yn,r=Fi;yn=null,Nr(n,e,t),yn=i,Fi=r,yn!==null&&(Fi?(n=yn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):yn.removeChild(t.stateNode));break;case 18:yn!==null&&(Fi?(n=yn,t=t.stateNode,n.nodeType===8?Bh(n.parentNode,t):n.nodeType===1&&Bh(n,t),rl(n)):Bh(yn,t.stateNode));break;case 4:i=yn,r=Fi,yn=t.stateNode.containerInfo,Fi=!0,Nr(n,e,t),yn=i,Fi=r;break;case 0:case 11:case 14:case 15:if(!Un&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Rd(t,e,o),r=r.next}while(r!==i)}Nr(n,e,t);break;case 1:if(!Un&&(Ao(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){qt(t,e,a)}Nr(n,e,t);break;case 21:Nr(n,e,t);break;case 22:t.mode&1?(Un=(i=Un)||t.memoizedState!==null,Nr(n,e,t),Un=i):Nr(n,e,t);break;default:Nr(n,e,t)}}function Mg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new NS),e.forEach(function(i){var r=GS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Pi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:yn=a.stateNode,Fi=!1;break e;case 3:yn=a.stateNode.containerInfo,Fi=!0;break e;case 4:yn=a.stateNode.containerInfo,Fi=!0;break e}a=a.return}if(yn===null)throw Error(we(160));s1(s,o,r),yn=null,Fi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){qt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)o1(e,n),e=e.sibling}function o1(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Pi(e,n),Wi(n),i&4){try{Wa(3,n,n.return),uh(3,n)}catch(_){qt(n,n.return,_)}try{Wa(5,n,n.return)}catch(_){qt(n,n.return,_)}}break;case 1:Pi(e,n),Wi(n),i&512&&t!==null&&Ao(t,t.return);break;case 5:if(Pi(e,n),Wi(n),i&512&&t!==null&&Ao(t,t.return),n.flags&32){var r=n.stateNode;try{el(r,"")}catch(_){qt(n,n.return,_)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Rx(r,s),td(a,o);var u=td(a,s);for(o=0;o<l.length;o+=2){var c=l[o],f=l[o+1];c==="style"?Dx(r,f):c==="dangerouslySetInnerHTML"?Lx(r,f):c==="children"?el(r,f):Xp(r,c,f,u)}switch(a){case"input":Zf(r,s);break;case"textarea":Cx(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Ro(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?Ro(r,!!s.multiple,s.defaultValue,!0):Ro(r,!!s.multiple,s.multiple?[]:"",!1))}r[ul]=s}catch(_){qt(n,n.return,_)}}break;case 6:if(Pi(e,n),Wi(n),i&4){if(n.stateNode===null)throw Error(we(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(_){qt(n,n.return,_)}}break;case 3:if(Pi(e,n),Wi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{rl(e.containerInfo)}catch(_){qt(n,n.return,_)}break;case 4:Pi(e,n),Wi(n);break;case 13:Pi(e,n),Wi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Em=Jt())),i&4&&Mg(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(Un=(u=Un)||c,Pi(e,n),Un=u):Pi(e,n),Wi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Be=n,c=n.child;c!==null;){for(f=Be=c;Be!==null;){switch(h=Be,p=h.child,h.tag){case 0:case 11:case 14:case 15:Wa(4,h,h.return);break;case 1:Ao(h,h.return);var g=h.stateNode;if(typeof g.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(_){qt(i,t,_)}}break;case 5:Ao(h,h.return);break;case 22:if(h.memoizedState!==null){wg(f);continue}}p!==null?(p.return=h,Be=p):wg(f)}c=c.sibling}e:for(c=null,f=n;;){if(f.tag===5){if(c===null){c=f;try{r=f.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Nx("display",o))}catch(_){qt(n,n.return,_)}}}else if(f.tag===6){if(c===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(_){qt(n,n.return,_)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===n)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===n)break e;for(;f.sibling===null;){if(f.return===null||f.return===n)break e;c===f&&(c=null),f=f.return}c===f&&(c=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Pi(e,n),Wi(n),i&4&&Mg(n);break;case 21:break;default:Pi(e,n),Wi(n)}}function Wi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(r1(t)){var i=t;break e}t=t.return}throw Error(we(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(el(r,""),i.flags&=-33);var s=yg(n);Ld(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=yg(n);Pd(n,a,o);break;default:throw Error(we(161))}}catch(l){qt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function IS(n,e,t){Be=n,a1(n)}function a1(n,e,t){for(var i=(n.mode&1)!==0;Be!==null;){var r=Be,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||tu;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Un;a=tu;var u=Un;if(tu=o,(Un=l)&&!u)for(Be=r;Be!==null;)o=Be,l=o.child,o.tag===22&&o.memoizedState!==null?Eg(r):l!==null?(l.return=o,Be=l):Eg(r);for(;s!==null;)Be=s,a1(s),s=s.sibling;Be=r,tu=a,Un=u}Sg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Be=s):Sg(n)}}function Sg(n){for(;Be!==null;){var e=Be;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Un||uh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Un)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ui(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&og(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}og(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var f=c.dehydrated;f!==null&&rl(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(we(163))}Un||e.flags&512&&Cd(e)}catch(h){qt(e,e.return,h)}}if(e===n){Be=null;break}if(t=e.sibling,t!==null){t.return=e.return,Be=t;break}Be=e.return}}function wg(n){for(;Be!==null;){var e=Be;if(e===n){Be=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Be=t;break}Be=e.return}}function Eg(n){for(;Be!==null;){var e=Be;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{uh(4,e)}catch(l){qt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){qt(e,r,l)}}var s=e.return;try{Cd(e)}catch(l){qt(e,s,l)}break;case 5:var o=e.return;try{Cd(e)}catch(l){qt(e,o,l)}}}catch(l){qt(e,e.return,l)}if(e===n){Be=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Be=a;break}Be=e.return}}var US=Math.ceil,kc=Pr.ReactCurrentDispatcher,Sm=Pr.ReactCurrentOwner,Ai=Pr.ReactCurrentBatchConfig,_t=0,vn=null,tn=null,wn=0,ci=0,bo=fs(0),on=0,ml=null,ks=0,ch=0,wm=0,Xa=null,Qn=null,Em=0,Ho=1/0,dr=null,Bc=!1,Nd=null,is=null,nu=!1,Kr=null,Hc=0,Ya=0,Dd=null,rc=-1,sc=0;function Yn(){return _t&6?Jt():rc!==-1?rc:rc=Jt()}function rs(n){return n.mode&1?_t&2&&wn!==0?wn&-wn:xS.transition!==null?(sc===0&&(sc=Xx()),sc):(n=Tt,n!==0||(n=window.event,n=n===void 0?16:Qx(n.type)),n):1}function Gi(n,e,t,i){if(50<Ya)throw Ya=0,Dd=null,Error(we(185));Cl(n,t,i),(!(_t&2)||n!==vn)&&(n===vn&&(!(_t&2)&&(ch|=t),on===4&&Wr(n,wn)),si(n,i),t===1&&_t===0&&!(e.mode&1)&&(Ho=Jt()+500,oh&&ds()))}function si(n,e){var t=n.callbackNode;xM(n,e);var i=Ec(n,n===vn?wn:0);if(i===0)t!==null&&D0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&D0(t),e===1)n.tag===0?vS(Tg.bind(null,n)):v_(Tg.bind(null,n)),dS(function(){!(_t&6)&&ds()}),t=null;else{switch(Yx(i)){case 1:t=Zp;break;case 4:t=Vx;break;case 16:t=wc;break;case 536870912:t=Wx;break;default:t=wc}t=m1(t,l1.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function l1(n,e){if(rc=-1,sc=0,_t&6)throw Error(we(327));var t=n.callbackNode;if(Do()&&n.callbackNode!==t)return null;var i=Ec(n,n===vn?wn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Gc(n,i);else{e=i;var r=_t;_t|=2;var s=c1();(vn!==n||wn!==e)&&(dr=null,Ho=Jt()+500,Ls(n,e));do try{zS();break}catch(a){u1(n,a)}while(!0);um(),kc.current=s,_t=r,tn!==null?e=0:(vn=null,wn=0,e=on)}if(e!==0){if(e===2&&(r=od(n),r!==0&&(i=r,e=Id(n,r))),e===1)throw t=ml,Ls(n,0),Wr(n,i),si(n,Jt()),t;if(e===6)Wr(n,i);else{if(r=n.current.alternate,!(i&30)&&!FS(r)&&(e=Gc(n,i),e===2&&(s=od(n),s!==0&&(i=s,e=Id(n,s))),e===1))throw t=ml,Ls(n,0),Wr(n,i),si(n,Jt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(we(345));case 2:As(n,Qn,dr);break;case 3:if(Wr(n,i),(i&130023424)===i&&(e=Em+500-Jt(),10<e)){if(Ec(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Yn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=pd(As.bind(null,n,Qn,dr),e);break}As(n,Qn,dr);break;case 4:if(Wr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Hi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*US(i/1960))-i,10<i){n.timeoutHandle=pd(As.bind(null,n,Qn,dr),i);break}As(n,Qn,dr);break;case 5:As(n,Qn,dr);break;default:throw Error(we(329))}}}return si(n,Jt()),n.callbackNode===t?l1.bind(null,n):null}function Id(n,e){var t=Xa;return n.current.memoizedState.isDehydrated&&(Ls(n,e).flags|=256),n=Gc(n,e),n!==2&&(e=Qn,Qn=t,e!==null&&Ud(e)),n}function Ud(n){Qn===null?Qn=n:Qn.push.apply(Qn,n)}function FS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Vi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Wr(n,e){for(e&=~wm,e&=~ch,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Hi(e),i=1<<t;n[t]=-1,e&=~i}}function Tg(n){if(_t&6)throw Error(we(327));Do();var e=Ec(n,0);if(!(e&1))return si(n,Jt()),null;var t=Gc(n,e);if(n.tag!==0&&t===2){var i=od(n);i!==0&&(e=i,t=Id(n,i))}if(t===1)throw t=ml,Ls(n,0),Wr(n,e),si(n,Jt()),t;if(t===6)throw Error(we(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,As(n,Qn,dr),si(n,Jt()),null}function Tm(n,e){var t=_t;_t|=1;try{return n(e)}finally{_t=t,_t===0&&(Ho=Jt()+500,oh&&ds())}}function Bs(n){Kr!==null&&Kr.tag===0&&!(_t&6)&&Do();var e=_t;_t|=1;var t=Ai.transition,i=Tt;try{if(Ai.transition=null,Tt=1,n)return n()}finally{Tt=i,Ai.transition=t,_t=e,!(_t&6)&&ds()}}function Am(){ci=bo.current,Ot(bo)}function Ls(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,fS(t)),tn!==null)for(t=tn.return;t!==null;){var i=t;switch(om(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Cc();break;case 3:ko(),Ot(ii),Ot(kn),mm();break;case 5:pm(i);break;case 4:ko();break;case 13:Ot(Vt);break;case 19:Ot(Vt);break;case 10:cm(i.type._context);break;case 22:case 23:Am()}t=t.return}if(vn=n,tn=n=ss(n.current,null),wn=ci=e,on=0,ml=null,wm=ch=ks=0,Qn=Xa=null,Rs!==null){for(e=0;e<Rs.length;e++)if(t=Rs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Rs=null}return n}function u1(n,e){do{var t=tn;try{if(um(),tc.current=zc,Oc){for(var i=Xt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Oc=!1}if(zs=0,gn=sn=Xt=null,Va=!1,fl=0,Sm.current=null,t===null||t.return===null){on=1,ml=e,tn=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=wn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,f=c.tag;if(!(c.mode&1)&&(f===0||f===11||f===15)){var h=c.alternate;h?(c.updateQueue=h.updateQueue,c.memoizedState=h.memoizedState,c.lanes=h.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=fg(o);if(p!==null){p.flags&=-257,dg(p,o,a,s,e),p.mode&1&&hg(s,u,e),e=p,l=u;var g=e.updateQueue;if(g===null){var _=new Set;_.add(l),e.updateQueue=_}else g.add(l);break e}else{if(!(e&1)){hg(s,u,e),bm();break e}l=Error(we(426))}}else if(kt&&a.mode&1){var v=fg(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),dg(v,o,a,s,e),am(Bo(l,a));break e}}s=l=Bo(l,a),on!==4&&(on=2),Xa===null?Xa=[s]:Xa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Y_(s,l,e);sg(s,d);break e;case 1:a=l;var m=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(is===null||!is.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=q_(s,a,e);sg(s,x);break e}}s=s.return}while(s!==null)}f1(t)}catch(E){e=E,tn===t&&t!==null&&(tn=t=t.return);continue}break}while(!0)}function c1(){var n=kc.current;return kc.current=zc,n===null?zc:n}function bm(){(on===0||on===3||on===2)&&(on=4),vn===null||!(ks&268435455)&&!(ch&268435455)||Wr(vn,wn)}function Gc(n,e){var t=_t;_t|=2;var i=c1();(vn!==n||wn!==e)&&(dr=null,Ls(n,e));do try{OS();break}catch(r){u1(n,r)}while(!0);if(um(),_t=t,kc.current=i,tn!==null)throw Error(we(261));return vn=null,wn=0,on}function OS(){for(;tn!==null;)h1(tn)}function zS(){for(;tn!==null&&!uM();)h1(tn)}function h1(n){var e=p1(n.alternate,n,ci);n.memoizedProps=n.pendingProps,e===null?f1(n):tn=e,Sm.current=null}function f1(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=LS(t,e),t!==null){t.flags&=32767,tn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{on=6,tn=null;return}}else if(t=PS(t,e,ci),t!==null){tn=t;return}if(e=e.sibling,e!==null){tn=e;return}tn=e=n}while(e!==null);on===0&&(on=5)}function As(n,e,t){var i=Tt,r=Ai.transition;try{Ai.transition=null,Tt=1,kS(n,e,t,i)}finally{Ai.transition=r,Tt=i}return null}function kS(n,e,t,i){do Do();while(Kr!==null);if(_t&6)throw Error(we(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(we(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(_M(n,s),n===vn&&(tn=vn=null,wn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||nu||(nu=!0,m1(wc,function(){return Do(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Ai.transition,Ai.transition=null;var o=Tt;Tt=1;var a=_t;_t|=4,Sm.current=null,DS(n,t),o1(t,n),sS(fd),Tc=!!hd,fd=hd=null,n.current=t,IS(t),cM(),_t=a,Tt=o,Ai.transition=s}else n.current=t;if(nu&&(nu=!1,Kr=n,Hc=r),s=n.pendingLanes,s===0&&(is=null),dM(t.stateNode),si(n,Jt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Bc)throw Bc=!1,n=Nd,Nd=null,n;return Hc&1&&n.tag!==0&&Do(),s=n.pendingLanes,s&1?n===Dd?Ya++:(Ya=0,Dd=n):Ya=0,ds(),null}function Do(){if(Kr!==null){var n=Yx(Hc),e=Ai.transition,t=Tt;try{if(Ai.transition=null,Tt=16>n?16:n,Kr===null)var i=!1;else{if(n=Kr,Kr=null,Hc=0,_t&6)throw Error(we(331));var r=_t;for(_t|=4,Be=n.current;Be!==null;){var s=Be,o=s.child;if(Be.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Be=u;Be!==null;){var c=Be;switch(c.tag){case 0:case 11:case 15:Wa(8,c,s)}var f=c.child;if(f!==null)f.return=c,Be=f;else for(;Be!==null;){c=Be;var h=c.sibling,p=c.return;if(i1(c),c===u){Be=null;break}if(h!==null){h.return=p,Be=h;break}Be=p}}}var g=s.alternate;if(g!==null){var _=g.child;if(_!==null){g.child=null;do{var v=_.sibling;_.sibling=null,_=v}while(_!==null)}}Be=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Be=o;else e:for(;Be!==null;){if(s=Be,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Wa(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Be=d;break e}Be=s.return}}var m=n.current;for(Be=m;Be!==null;){o=Be;var M=o.child;if(o.subtreeFlags&2064&&M!==null)M.return=o,Be=M;else e:for(o=m;Be!==null;){if(a=Be,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:uh(9,a)}}catch(E){qt(a,a.return,E)}if(a===o){Be=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,Be=x;break e}Be=a.return}}if(_t=r,ds(),Qi&&typeof Qi.onPostCommitFiberRoot=="function")try{Qi.onPostCommitFiberRoot(th,n)}catch{}i=!0}return i}finally{Tt=t,Ai.transition=e}}return!1}function Ag(n,e,t){e=Bo(t,e),e=Y_(n,e,1),n=ns(n,e,1),e=Yn(),n!==null&&(Cl(n,1,e),si(n,e))}function qt(n,e,t){if(n.tag===3)Ag(n,n,t);else for(;e!==null;){if(e.tag===3){Ag(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(is===null||!is.has(i))){n=Bo(t,n),n=q_(e,n,1),e=ns(e,n,1),n=Yn(),e!==null&&(Cl(e,1,n),si(e,n));break}}e=e.return}}function BS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Yn(),n.pingedLanes|=n.suspendedLanes&t,vn===n&&(wn&t)===t&&(on===4||on===3&&(wn&130023424)===wn&&500>Jt()-Em?Ls(n,0):wm|=t),si(n,e)}function d1(n,e){e===0&&(n.mode&1?(e=Yl,Yl<<=1,!(Yl&130023424)&&(Yl=4194304)):e=1);var t=Yn();n=br(n,e),n!==null&&(Cl(n,e,t),si(n,t))}function HS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),d1(n,t)}function GS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(we(314))}i!==null&&i.delete(e),d1(n,t)}var p1;p1=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||ii.current)ni=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return ni=!1,CS(n,e,t);ni=!!(n.flags&131072)}else ni=!1,kt&&e.flags&1048576&&x_(e,Nc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;ic(n,e),n=e.pendingProps;var r=Fo(e,kn.current);No(e,t),r=vm(null,e,i,n,r,t);var s=xm();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ri(i)?(s=!0,Pc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,fm(e),r.updater=lh,e.stateNode=r,r._reactInternals=e,Md(e,i,n,t),e=Ed(null,e,i,!0,s,t)):(e.tag=0,kt&&s&&sm(e),Vn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(ic(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=WS(i),n=Ui(i,n),r){case 0:e=wd(null,e,i,n,t);break e;case 1:e=gg(null,e,i,n,t);break e;case 11:e=pg(null,e,i,n,t);break e;case 14:e=mg(null,e,i,Ui(i.type,n),t);break e}throw Error(we(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),wd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),gg(n,e,i,r,t);case 3:e:{if(J_(e),n===null)throw Error(we(387));i=e.pendingProps,s=e.memoizedState,r=s.element,E_(n,e),Uc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Bo(Error(we(423)),e),e=vg(n,e,i,t,r);break e}else if(i!==r){r=Bo(Error(we(424)),e),e=vg(n,e,i,t,r);break e}else for(di=ts(e.stateNode.containerInfo.firstChild),pi=e,kt=!0,Oi=null,t=S_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Oo(),i===r){e=Rr(n,e,t);break e}Vn(n,e,i,t)}e=e.child}return e;case 5:return T_(e),n===null&&xd(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,dd(i,r)?o=null:s!==null&&dd(i,s)&&(e.flags|=32),Z_(n,e),Vn(n,e,o,t),e.child;case 6:return n===null&&xd(e),null;case 13:return Q_(n,e,t);case 4:return dm(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=zo(e,null,i,t):Vn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),pg(n,e,i,r,t);case 7:return Vn(n,e,e.pendingProps,t),e.child;case 8:return Vn(n,e,e.pendingProps.children,t),e.child;case 12:return Vn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Ut(Dc,i._currentValue),i._currentValue=o,s!==null)if(Vi(s.value,o)){if(s.children===r.children&&!ii.current){e=Rr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Mr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),_d(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(we(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),_d(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Vn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,No(e,t),r=bi(r),i=i(r),e.flags|=1,Vn(n,e,i,t),e.child;case 14:return i=e.type,r=Ui(i,e.pendingProps),r=Ui(i.type,r),mg(n,e,i,r,t);case 15:return $_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),ic(n,e),e.tag=1,ri(i)?(n=!0,Pc(e)):n=!1,No(e,t),X_(e,i,r),Md(e,i,r,t),Ed(null,e,i,!0,n,t);case 19:return j_(n,e,t);case 22:return K_(n,e,t)}throw Error(we(156,e.tag))};function m1(n,e){return Gx(n,e)}function VS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ei(n,e,t,i){return new VS(n,e,t,i)}function Rm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function WS(n){if(typeof n=="function")return Rm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===qp)return 11;if(n===$p)return 14}return 2}function ss(n,e){var t=n.alternate;return t===null?(t=Ei(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function oc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Rm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case vo:return Ns(t.children,r,s,e);case Yp:o=8,r|=8;break;case Xf:return n=Ei(12,t,e,r|2),n.elementType=Xf,n.lanes=s,n;case Yf:return n=Ei(13,t,e,r),n.elementType=Yf,n.lanes=s,n;case qf:return n=Ei(19,t,e,r),n.elementType=qf,n.lanes=s,n;case Tx:return hh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case wx:o=10;break e;case Ex:o=9;break e;case qp:o=11;break e;case $p:o=14;break e;case kr:o=16,i=null;break e}throw Error(we(130,n==null?n:typeof n,""))}return e=Ei(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Ns(n,e,t,i){return n=Ei(7,n,i,e),n.lanes=t,n}function hh(n,e,t,i){return n=Ei(22,n,i,e),n.elementType=Tx,n.lanes=t,n.stateNode={isHidden:!1},n}function $h(n,e,t){return n=Ei(6,n,null,e),n.lanes=t,n}function Kh(n,e,t){return e=Ei(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function XS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ch(0),this.expirationTimes=Ch(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ch(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Cm(n,e,t,i,r,s,o,a,l){return n=new XS(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ei(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},fm(s),n}function YS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:go,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function g1(n){if(!n)return ls;n=n._reactInternals;e:{if(qs(n)!==n||n.tag!==1)throw Error(we(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ri(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(we(171))}if(n.tag===1){var t=n.type;if(ri(t))return g_(n,t,e)}return e}function v1(n,e,t,i,r,s,o,a,l){return n=Cm(t,i,!0,n,r,s,o,a,l),n.context=g1(null),t=n.current,i=Yn(),r=rs(t),s=Mr(i,r),s.callback=e??null,ns(t,s,r),n.current.lanes=r,Cl(n,r,i),si(n,i),n}function fh(n,e,t,i){var r=e.current,s=Yn(),o=rs(r);return t=g1(t),e.context===null?e.context=t:e.pendingContext=t,e=Mr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=ns(r,e,o),n!==null&&(Gi(n,r,o,s),ec(n,r,o)),o}function Vc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function bg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Pm(n,e){bg(n,e),(n=n.alternate)&&bg(n,e)}function qS(){return null}var x1=typeof reportError=="function"?reportError:function(n){console.error(n)};function Lm(n){this._internalRoot=n}dh.prototype.render=Lm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(we(409));fh(n,e,null,null)};dh.prototype.unmount=Lm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Bs(function(){fh(null,n,null,null)}),e[Ar]=null}};function dh(n){this._internalRoot=n}dh.prototype.unstable_scheduleHydration=function(n){if(n){var e=Kx();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Vr.length&&e!==0&&e<Vr[t].priority;t++);Vr.splice(t,0,n),t===0&&Jx(n)}};function Nm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ph(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Rg(){}function $S(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Vc(o);s.call(u)}}var o=v1(e,i,n,0,null,!1,!1,"",Rg);return n._reactRootContainer=o,n[Ar]=o.current,al(n.nodeType===8?n.parentNode:n),Bs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Vc(l);a.call(u)}}var l=Cm(n,0,!1,null,null,!1,!1,"",Rg);return n._reactRootContainer=l,n[Ar]=l.current,al(n.nodeType===8?n.parentNode:n),Bs(function(){fh(e,l,t,i)}),l}function mh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Vc(o);a.call(l)}}fh(e,o,n,r)}else o=$S(t,e,n,r,i);return Vc(o)}qx=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=La(e.pendingLanes);t!==0&&(Jp(e,t|1),si(e,Jt()),!(_t&6)&&(Ho=Jt()+500,ds()))}break;case 13:Bs(function(){var i=br(n,1);if(i!==null){var r=Yn();Gi(i,n,1,r)}}),Pm(n,1)}};Qp=function(n){if(n.tag===13){var e=br(n,134217728);if(e!==null){var t=Yn();Gi(e,n,134217728,t)}Pm(n,134217728)}};$x=function(n){if(n.tag===13){var e=rs(n),t=br(n,e);if(t!==null){var i=Yn();Gi(t,n,e,i)}Pm(n,e)}};Kx=function(){return Tt};Zx=function(n,e){var t=Tt;try{return Tt=n,e()}finally{Tt=t}};id=function(n,e,t){switch(e){case"input":if(Zf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=sh(i);if(!r)throw Error(we(90));bx(i),Zf(i,r)}}}break;case"textarea":Cx(n,t);break;case"select":e=t.value,e!=null&&Ro(n,!!t.multiple,e,!1)}};Fx=Tm;Ox=Bs;var KS={usingClientEntryPoint:!1,Events:[Ll,Mo,sh,Ix,Ux,Tm]},da={findFiberByHostInstance:bs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ZS={bundleType:da.bundleType,version:da.version,rendererPackageName:da.rendererPackageName,rendererConfig:da.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Pr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Bx(n),n===null?null:n.stateNode},findFiberByHostInstance:da.findFiberByHostInstance||qS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var iu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!iu.isDisabled&&iu.supportsFiber)try{th=iu.inject(ZS),Qi=iu}catch{}}gi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=KS;gi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Nm(e))throw Error(we(200));return YS(n,e,null,t)};gi.createRoot=function(n,e){if(!Nm(n))throw Error(we(299));var t=!1,i="",r=x1;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Cm(n,1,!1,null,null,t,!1,i,r),n[Ar]=e.current,al(n.nodeType===8?n.parentNode:n),new Lm(e)};gi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(we(188)):(n=Object.keys(n).join(","),Error(we(268,n)));return n=Bx(e),n=n===null?null:n.stateNode,n};gi.flushSync=function(n){return Bs(n)};gi.hydrate=function(n,e,t){if(!ph(e))throw Error(we(200));return mh(null,n,e,!0,t)};gi.hydrateRoot=function(n,e,t){if(!Nm(n))throw Error(we(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=x1;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=v1(e,null,n,1,t??null,r,!1,s,o),n[Ar]=e.current,al(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new dh(e)};gi.render=function(n,e,t){if(!ph(e))throw Error(we(200));return mh(null,n,e,!1,t)};gi.unmountComponentAtNode=function(n){if(!ph(n))throw Error(we(40));return n._reactRootContainer?(Bs(function(){mh(null,null,n,!1,function(){n._reactRootContainer=null,n[Ar]=null})}),!0):!1};gi.unstable_batchedUpdates=Tm;gi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!ph(t))throw Error(we(200));if(n==null||n._reactInternals===void 0)throw Error(we(38));return mh(n,e,t,!1,i)};gi.version="18.3.1-next-f1338f8080-20240426";function _1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_1)}catch(n){console.error(n)}}_1(),_x.exports=gi;var JS=_x.exports,y1,Cg=JS;y1=Cg.createRoot,Cg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dm="187",QS=0,Pg=1,jS=2,ac=1,M1=2,Da=3,us=0,qn=1,ei=2,Ds=0,qa=1,gl=2,Lg=3,Ng=4,ew=5,mo=100,tw=101,nw=102,iw=103,rw=104,sw=200,ow=201,aw=202,lw=203,S1=204,w1=205,uw=206,cw=207,hw=208,fw=209,dw=210,pw=211,mw=212,gw=213,vw=214,Fd=0,Od=1,zd=2,vl=3,kd=4,Bd=5,Hd=6,Gd=7,gh=0,xw=1,_w=2,Sr=0,Im=1,Um=2,Fm=3,vh=4,Om=5,zm=6,km=7,E1=300,Go=301,xl=302,Zh=303,Jh=304,Hs=1e3,_r=1001,Vd=1002,Mn=1003,yw=1004,ru=1005,Sn=1006,Qh=1007,yr=1008,fi=1009,T1=1010,A1=1011,_l=1012,Bm=1013,er=1014,ki=1015,Fn=1016,Hm=1017,Gm=1018,Vo=1020,b1=35902,R1=35899,C1=1021,P1=1022,Ti=1023,cs=1026,Zr=1027,Vm=1028,Wm=1029,Gs=1030,Xm=1031,Ym=1033,lc=33776,uc=33777,cc=33778,hc=33779,Wd=35840,Xd=35841,Yd=35842,qd=35843,$d=36196,Kd=37492,Zd=37496,Jd=37488,Qd=37489,Wc=37490,jd=37491,ep=37808,tp=37809,np=37810,ip=37811,rp=37812,sp=37813,op=37814,ap=37815,lp=37816,up=37817,cp=37818,hp=37819,fp=37820,dp=37821,pp=36492,mp=36494,gp=36495,vp=36283,xp=36284,Xc=36285,_p=36286,Mw=3200,Wo=0,Sw=1,Xr="",hi="srgb",Yc="srgb-linear",qc="linear",Et="srgb",jh=7680,ww=519,Ew=512,Tw=513,Aw=514,L1=515,bw=516,Rw=517,N1=518,D1=519,Cw=35044,Is=35048,Dg="300 es",Bi=2e3,yl=2001;function Pw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $c(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lw(){const n=$c("canvas");return n.style.display="block",n}const Ig={};function Ug(...n){const e="THREE."+n.shift();console.log(e,...n)}function I1(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ke(...n){n=I1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function wt(...n){n=I1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function fc(...n){const e=n.join(" ");e in Ig||(Ig[e]=!0,Ke(...n))}function Nw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Dw={[Fd]:Fd,[zd]:Hd,[kd]:kd,[vl]:Bd,[Od]:Od,[Hd]:zd,[Gd]:Gd,[Bd]:vl};class $s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=Math.PI/180,yp=180/Math.PI;function jo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Iw(n,e){return(n%e+e)%e}function tf(n,e,t){return(1-t)*n+t*e}function Uw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fw(n,e){if(e.constructor===Float32Array)return n;const t=qm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ow(n,e){if(e.constructor===Float32Array)return n;const t=qm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const m0=class m0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};m0.prototype.isVector2=!0;let Se=m0;class xi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],f=i[r+3],h=s[o+0],p=s[o+1],g=s[o+2],_=s[o+3];if(f!==_||l!==h||u!==p||c!==g){let v=l*h+u*p+c*g+f*_;v<0&&(h=-h,p=-p,g=-g,_=-_,v=-v);let d=1-a;if(v<.9995){const m=Math.acos(v),M=Math.sin(m);d=Math.sin(d*m)/M,a=Math.sin(a*m)/M,l=l*d+h*a,u=u*d+p*a,c=c*d+g*a,f=f*d+_*a}else{l=l*d+h*a,u=u*d+p*a,c=c*d+g*a,f=f*d+_*a;const m=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=m,u*=m,c*=m,f*=m}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],f=s[o],h=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+c*f+l*p-u*h,e[t+1]=l*g+c*h+u*f-a*p,e[t+2]=u*g+c*p+a*h-l*f,e[t+3]=c*g-a*f-l*h-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),f=a(s/2),h=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*c*f+u*p*g,this._y=u*p*f-h*c*g,this._z=u*c*g+h*p*f,this._w=u*c*f-h*p*g;break;case"YXZ":this._x=h*c*f+u*p*g,this._y=u*p*f-h*c*g,this._z=u*c*g-h*p*f,this._w=u*c*f+h*p*g;break;case"ZXY":this._x=h*c*f-u*p*g,this._y=u*p*f+h*c*g,this._z=u*c*g+h*p*f,this._w=u*c*f-h*p*g;break;case"ZYX":this._x=h*c*f-u*p*g,this._y=u*p*f+h*c*g,this._z=u*c*g-h*p*f,this._w=u*c*f+h*p*g;break;case"YZX":this._x=h*c*f+u*p*g,this._y=u*p*f+h*c*g,this._z=u*c*g-h*p*f,this._w=u*c*f-h*p*g;break;case"XZY":this._x=h*c*f-u*p*g,this._y=u*p*f-h*c*g,this._z=u*c*g+h*p*f,this._w=u*c*f+h*p*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],f=t[10],h=i+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const g0=class g0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*u+o*f-a*c,this.y=i+l*c+a*u-s*f,this.z=r+l*f+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nf.copy(this).projectOnVector(e),this.sub(nf)}reflect(e){return this.sub(nf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};g0.prototype.isVector3=!0;let D=g0;const nf=new D,Fg=new xi,v0=class v0{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],f=i[7],h=i[2],p=i[5],g=i[8],_=r[0],v=r[3],d=r[6],m=r[1],M=r[4],x=r[7],E=r[2],w=r[5],y=r[8];return s[0]=o*_+a*m+l*E,s[3]=o*v+a*M+l*w,s[6]=o*d+a*x+l*y,s[1]=u*_+c*m+f*E,s[4]=u*v+c*M+f*w,s[7]=u*d+c*x+f*y,s[2]=h*_+p*m+g*E,s[5]=h*v+p*M+g*w,s[8]=h*d+p*x+g*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=c*o-a*u,h=a*l-c*s,p=u*s-o*l,g=t*f+i*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(r*u-c*i)*_,e[2]=(a*i-r*o)*_,e[3]=h*_,e[4]=(c*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*l-u*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return fc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rf.makeScale(e,t)),this}rotate(e){return fc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rf.makeRotation(-e)),this}translate(e,t){return fc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};v0.prototype.isMatrix3=!0;let je=v0;const rf=new je,Og=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zg=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zw(){const n={enabled:!0,workingColorSpace:Yc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=Io(r.r),r.g=Io(r.g),r.b=Io(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xr?qc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Yc]:{primaries:e,whitePoint:i,transfer:qc,toXYZ:Og,fromXYZ:zg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:Og,fromXYZ:zg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),n}const mt=zw();function wr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Qs;class kw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qs===void 0&&(Qs=$c("canvas")),Qs.width=e.width,Qs.height=e.height;const r=Qs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$c("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=wr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wr(t[i]/255)*255):t[i]=wr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bw=0;class $m{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bw++}),this.uuid=jo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(sf(r[o].image)):s.push(sf(r[o]))}else s=sf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function sf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let Hw=0;const of=new D;class On extends $s{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,i=_r,r=_r,s=Sn,o=yr,a=Ti,l=fi,u=On.DEFAULT_ANISOTROPY,c=Xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hw++}),this.uuid=jo(),this.name="",this.source=new $m(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(of).x}get height(){return this.source.getSize(of).y}get depth(){return this.source.getSize(of).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==E1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case _r:e.x=e.x<0?0:1;break;case Vd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case _r:e.y=e.y<0?0:1;break;case Vd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=E1;On.DEFAULT_ANISOTROPY=1;const x0=class x0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],f=l[8],h=l[1],p=l[5],g=l[9],_=l[2],v=l[6],d=l[10];if(Math.abs(c-h)<.01&&Math.abs(f-_)<.01&&Math.abs(g-v)<.01){if(Math.abs(c+h)<.1&&Math.abs(f+_)<.1&&Math.abs(g+v)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(u+1)/2,x=(p+1)/2,E=(d+1)/2,w=(c+h)/4,y=(f+_)/4,S=(g+v)/4;return M>x&&M>E?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=w/i,s=y/i):x>E?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=w/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=y/s,r=S/s),this.set(i,r,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(f-_)*(f-_)+(h-c)*(h-c));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(f-_)/m,this.z=(h-c)/m,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};x0.prototype.isVector4=!0;let Pt=x0;class Gw extends $s{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new On({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new $m(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends Gw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class U1 extends On{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vw extends On{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const jc=class jc{constructor(e,t,i,r,s,o,a,l,u,c,f,h,p,g,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,f,h,p,g,_,v)}set(e,t,i,r,s,o,a,l,u,c,f,h,p,g,_,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=c,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=_,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/js.setFromMatrixColumn(e,0).length(),s=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*c,p=o*f,g=a*c,_=a*f;t[0]=l*c,t[4]=-l*f,t[8]=u,t[1]=p+g*u,t[5]=h-_*u,t[9]=-a*l,t[2]=_-h*u,t[6]=g+p*u,t[10]=o*l}else if(e.order==="YXZ"){const h=l*c,p=l*f,g=u*c,_=u*f;t[0]=h+_*a,t[4]=g*a-p,t[8]=o*u,t[1]=o*f,t[5]=o*c,t[9]=-a,t[2]=p*a-g,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*c,p=l*f,g=u*c,_=u*f;t[0]=h-_*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*c,t[9]=_-h*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*c,p=o*f,g=a*c,_=a*f;t[0]=l*c,t[4]=g*u-p,t[8]=h*u+_,t[1]=l*f,t[5]=_*u+h,t[9]=p*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*u,g=a*l,_=a*u;t[0]=l*c,t[4]=_-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*f+g,t[10]=h-_*f}else if(e.order==="XZY"){const h=o*l,p=o*u,g=a*l,_=a*u;t[0]=l*c,t[4]=-f,t[8]=u*c,t[1]=h*f+_,t[5]=o*c,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*c,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ww,e,Xw)}lookAt(e,t,i){const r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Dr.crossVectors(i,ai),Dr.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Dr.crossVectors(i,ai)),Dr.normalize(),su.crossVectors(ai,Dr),r[0]=Dr.x,r[4]=su.x,r[8]=ai.x,r[1]=Dr.y,r[5]=su.y,r[9]=ai.y,r[2]=Dr.z,r[6]=su.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],f=i[5],h=i[9],p=i[13],g=i[2],_=i[6],v=i[10],d=i[14],m=i[3],M=i[7],x=i[11],E=i[15],w=r[0],y=r[4],S=r[8],P=r[12],b=r[1],U=r[5],X=r[9],O=r[13],L=r[2],Y=r[6],se=r[10],q=r[14],G=r[3],z=r[7],$=r[11],re=r[15];return s[0]=o*w+a*b+l*L+u*G,s[4]=o*y+a*U+l*Y+u*z,s[8]=o*S+a*X+l*se+u*$,s[12]=o*P+a*O+l*q+u*re,s[1]=c*w+f*b+h*L+p*G,s[5]=c*y+f*U+h*Y+p*z,s[9]=c*S+f*X+h*se+p*$,s[13]=c*P+f*O+h*q+p*re,s[2]=g*w+_*b+v*L+d*G,s[6]=g*y+_*U+v*Y+d*z,s[10]=g*S+_*X+v*se+d*$,s[14]=g*P+_*O+v*q+d*re,s[3]=m*w+M*b+x*L+E*G,s[7]=m*y+M*U+x*Y+E*z,s[11]=m*S+M*X+x*se+E*$,s[15]=m*P+M*O+x*q+E*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],f=e[6],h=e[10],p=e[14],g=e[3],_=e[7],v=e[11],d=e[15],m=l*p-u*h,M=a*p-u*f,x=a*h-l*f,E=o*p-u*c,w=o*h-l*c,y=o*f-a*c;return t*(_*m-v*M+d*x)-i*(g*m-v*E+d*w)+r*(g*M-_*E+d*y)-s*(g*x-_*w+v*y)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=e[9],h=e[10],p=e[11],g=e[12],_=e[13],v=e[14],d=e[15],m=t*a-i*o,M=t*l-r*o,x=t*u-s*o,E=i*l-r*a,w=i*u-s*a,y=r*u-s*l,S=c*_-f*g,P=c*v-h*g,b=c*d-p*g,U=f*v-h*_,X=f*d-p*_,O=h*d-p*v,L=m*O-M*X+x*U+E*b-w*P+y*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/L;return e[0]=(a*O-l*X+u*U)*Y,e[1]=(r*X-i*O-s*U)*Y,e[2]=(_*y-v*w+d*E)*Y,e[3]=(h*w-f*y-p*E)*Y,e[4]=(l*b-o*O-u*P)*Y,e[5]=(t*O-r*b+s*P)*Y,e[6]=(v*x-g*y-d*M)*Y,e[7]=(c*y-h*x+p*M)*Y,e[8]=(o*X-a*b+u*S)*Y,e[9]=(i*b-t*X-s*S)*Y,e[10]=(g*w-_*x+d*m)*Y,e[11]=(f*x-c*w-p*m)*Y,e[12]=(a*P-o*U-l*S)*Y,e[13]=(t*U-i*P+r*S)*Y,e[14]=(_*M-g*E-v*m)*Y,e[15]=(c*E-f*M+h*m)*Y,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,f=a+a,h=s*u,p=s*c,g=s*f,_=o*c,v=o*f,d=a*f,m=l*u,M=l*c,x=l*f,E=i.x,w=i.y,y=i.z;return r[0]=(1-(_+d))*E,r[1]=(p+x)*E,r[2]=(g-M)*E,r[3]=0,r[4]=(p-x)*w,r[5]=(1-(h+d))*w,r[6]=(v+m)*w,r[7]=0,r[8]=(g+M)*y,r[9]=(v-m)*y,r[10]=(1-(h+_))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=js.set(r[0],r[1],r[2]).length();const a=js.set(r[4],r[5],r[6]).length(),l=js.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Li.copy(this);const u=1/o,c=1/a,f=1/l;return Li.elements[0]*=u,Li.elements[1]*=u,Li.elements[2]*=u,Li.elements[4]*=c,Li.elements[5]*=c,Li.elements[6]*=c,Li.elements[8]*=f,Li.elements[9]*=f,Li.elements[10]*=f,t.setFromRotationMatrix(Li),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Bi,l=!1){const u=this.elements,c=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===Bi)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===yl)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=f,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Bi,l=!1){const u=this.elements,c=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===Bi)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===yl)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=f,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};jc.prototype.isMatrix4=!0;let ot=jc;const js=new D,Li=new ot,Ww=new D(0,0,0),Xw=new D(1,1,1),Dr=new D,su=new D,ai=new D,kg=new ot,Bg=new xi;class $n{constructor(e=0,t=0,i=0,r=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bg.setFromEuler(this),this.setFromQuaternion(Bg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class F1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yw=0;const Hg=new D,eo=new xi,or=new ot,ou=new D,pa=new D,qw=new D,$w=new xi,Gg=new D(1,0,0),Vg=new D(0,1,0),Wg=new D(0,0,1),Xg={type:"added"},Kw={type:"removed"},to={type:"childadded",child:null},af={type:"childremoved",child:null};class ln extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yw++}),this.uuid=jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new D,t=new $n,i=new xi,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new je}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new F1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(Gg,e)}rotateY(e){return this.rotateOnAxis(Vg,e)}rotateZ(e){return this.rotateOnAxis(Wg,e)}translateOnAxis(e,t){return Hg.copy(e).applyQuaternion(this.quaternion),this.position.add(Hg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gg,e)}translateY(e){return this.translateOnAxis(Vg,e)}translateZ(e){return this.translateOnAxis(Wg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ou.copy(e):ou.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(pa,ou,this.up):or.lookAt(ou,pa,this.up),this.quaternion.setFromRotationMatrix(or),r&&(or.extractRotation(r.matrixWorld),eo.setFromRotationMatrix(or),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xg),to.child=e,this.dispatchEvent(to),to.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kw),af.child=e,this.dispatchEvent(af),af.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xg),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,qw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,$w,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const f=l[u];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ln.DEFAULT_UP=new D(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Kt extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zw={type:"move"};class lf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,i),d=this._getHandJoint(u,_);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],h=c.position.distanceTo(f.position),p=.02,g=.005;u.inputState.pinching&&h>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const O1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ir={h:0,s:0,l:0},au={h:0,s:0,l:0};function uf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Pe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=Iw(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=uf(o,s,e+1/3),this.g=uf(o,s,e),this.b=uf(o,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=hi){function i(s){s!==void 0&&parseFloat(s)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hi){const i=O1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}copyLinearToSRGB(e){return this.r=Io(e.r),this.g=Io(e.g),this.b=Io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return mt.workingToColorSpace(In.copy(this),e),Math.round(ht(In.r*255,0,255))*65536+Math.round(ht(In.g*255,0,255))*256+Math.round(ht(In.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(In.copy(this),t);const i=In.r,r=In.g,s=In.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const f=o-a;switch(u=c<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=hi){mt.workingToColorSpace(In.copy(this),e);const t=In.r,i=In.g,r=In.b;return e!==hi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ir),this.setHSL(Ir.h+e,Ir.s+t,Ir.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ir),e.getHSL(au);const i=tf(Ir.h,au.h,t),r=tf(Ir.s,au.s,t),s=tf(Ir.l,au.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new Pe;Pe.NAMES=O1;class Km{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new Km(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zm extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ni=new D,ar=new D,cf=new D,lr=new D,no=new D,io=new D,Yg=new D,hf=new D,ff=new D,df=new D,pf=new Pt,mf=new Pt,gf=new Pt;class zi{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ni.subVectors(e,t),r.cross(Ni);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ni.subVectors(r,t),ar.subVectors(i,t),cf.subVectors(e,t);const o=Ni.dot(Ni),a=Ni.dot(ar),l=Ni.dot(cf),u=ar.dot(ar),c=ar.dot(cf),f=o*u-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,p=(u*l-a*c)*h,g=(o*c-a*l)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,lr.x),l.addScaledVector(o,lr.y),l.addScaledVector(a,lr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return pf.setScalar(0),mf.setScalar(0),gf.setScalar(0),pf.fromBufferAttribute(e,t),mf.fromBufferAttribute(e,i),gf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(pf,s.x),o.addScaledVector(mf,s.y),o.addScaledVector(gf,s.z),o}static isFrontFacing(e,t,i,r){return Ni.subVectors(i,t),ar.subVectors(e,t),Ni.cross(ar).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),Ni.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return zi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return zi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;no.subVectors(r,i),io.subVectors(s,i),hf.subVectors(e,i);const l=no.dot(hf),u=io.dot(hf);if(l<=0&&u<=0)return t.copy(i);ff.subVectors(e,r);const c=no.dot(ff),f=io.dot(ff);if(c>=0&&f<=c)return t.copy(r);const h=l*f-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(no,o);df.subVectors(e,s);const p=no.dot(df),g=io.dot(df);if(g>=0&&p<=g)return t.copy(s);const _=p*u-l*g;if(_<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(io,a);const v=c*g-p*f;if(v<=0&&f-c>=0&&p-g>=0)return Yg.subVectors(s,r),a=(f-c)/(f-c+(p-g)),t.copy(r).addScaledVector(Yg,a);const d=1/(v+_+h);return o=_*d,a=h*d,t.copy(i).addScaledVector(no,o).addScaledVector(io,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ps{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(s,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lu.copy(i.boundingBox)),lu.applyMatrix4(e.matrixWorld),this.union(lu)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),uu.subVectors(this.max,ma),ro.subVectors(e.a,ma),so.subVectors(e.b,ma),oo.subVectors(e.c,ma),Ur.subVectors(so,ro),Fr.subVectors(oo,so),xs.subVectors(ro,oo);let t=[0,-Ur.z,Ur.y,0,-Fr.z,Fr.y,0,-xs.z,xs.y,Ur.z,0,-Ur.x,Fr.z,0,-Fr.x,xs.z,0,-xs.x,-Ur.y,Ur.x,0,-Fr.y,Fr.x,0,-xs.y,xs.x,0];return!vf(t,ro,so,oo,uu)||(t=[1,0,0,0,1,0,0,0,1],!vf(t,ro,so,oo,uu))?!1:(cu.crossVectors(Ur,Fr),t=[cu.x,cu.y,cu.z],vf(t,ro,so,oo,uu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ur=[new D,new D,new D,new D,new D,new D,new D,new D],Di=new D,lu=new ps,ro=new D,so=new D,oo=new D,Ur=new D,Fr=new D,xs=new D,ma=new D,uu=new D,cu=new D,_s=new D;function vf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){_s.fromArray(n,s);const a=r.x*Math.abs(_s.x)+r.y*Math.abs(_s.y)+r.z*Math.abs(_s.z),l=e.dot(_s),u=t.dot(_s),c=i.dot(_s);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const en=new D,hu=new Se;let Jw=0;class nn extends $s{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cw,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?qm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hu.fromBufferAttribute(this,t),hu.applyMatrix3(e),this.setXY(t,hu.x,hu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fw(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ow(e,this.array)}}class z1 extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class k1 extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class qe extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Qw=new ps,ga=new D,xf=new D;class Ks{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Qw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);const t=ga.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ga,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(xf)),this.expandByPoint(ga.copy(e.center).sub(xf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let jw=0;const yi=new ot,_f=new ln,ao=new D,li=new ps,va=new ps,pn=new D;class Lt extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jw++}),this.uuid=jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pw(e)?k1:z1)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,i){return yi.makeTranslation(e,t,i),this.applyMatrix4(yi),this}scale(e,t,i){return yi.makeScale(e,t,i),this.applyMatrix4(yi),this}lookAt(e){return _f.lookAt(e),_f.updateMatrix(),this.applyMatrix4(_f.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];li.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];va.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(li.min,va.min),li.expandByPoint(pn),pn.addVectors(li.max,va.max),li.expandByPoint(pn)):(li.expandByPoint(va.min),li.expandByPoint(va.max))}li.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(pn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)pn.fromBufferAttribute(a,u),l&&(ao.fromBufferAttribute(e,u),pn.add(ao)),r=Math.max(r,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new D,l[P]=new D;const c=new D,f=new D,h=new D,p=new Se,g=new Se,_=new Se,v=new D,d=new D;function m(P,b,U){u[P]=u[b]=u[U]=1,c.fromBufferAttribute(i,P),f.fromBufferAttribute(i,b),h.fromBufferAttribute(i,U),p.fromBufferAttribute(s,P),g.fromBufferAttribute(s,b),_.fromBufferAttribute(s,U),f.sub(c),h.sub(c),g.sub(p),_.sub(p);const X=1/(g.x*_.y-_.x*g.y);isFinite(X)&&(v.copy(f).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(X),d.copy(h).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(X),a[P].add(v),a[b].add(v),a[U].add(v),l[P].add(d),l[b].add(d),l[U].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,b=M.length;P<b;++P){const U=M[P],X=U.start,O=U.count;for(let L=X,Y=X+O;L<Y;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const x=new D,E=new D,w=new D,y=new D;function S(P){w.fromBufferAttribute(r,P),y.copy(w);const b=a[P];x.copy(b),x.sub(w.multiplyScalar(w.dot(b))).normalize(),E.crossVectors(y,b);const X=E.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,X)}for(let P=0,b=i.count;P<b;++P)u[P]&&S(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,u=new D,c=new D,f=new D;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),_=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,v),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,f=a.normalized,h=new u.constructor(l.length*c);let p=0,g=0;for(let _=0,v=l.length;_<v;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*c;for(let d=0;d<c;d++)h[g++]=u[p++]}return new nn(h,c,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,f=u.length;c<f;c++){const h=u[c],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let f=0,h=u.length;f<h;f++){const p=u[f];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],f=s[u];for(let h=0,p=f.length;h<p;h++)c.push(f[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yf=new D,eE=new D,tE=new je;class mr{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=yf.subVectors(i,t).cross(eE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(yf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||tE.getNormalMatrix(e),r=this.coplanarPoint(yf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let nE=0;class nr extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nE++}),this.uuid=jo(),this.name="",this.type="Material",this.blending=qa,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=S1,this.blendDst=w1,this.blendEquation=mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=vl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ww,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jh,this.stencilZFail=jh,this.stencilZPass=jh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const cr=new D,Mf=new D,fu=new D,du=new D;class Jm{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cr.copy(this.origin).addScaledVector(this.direction,t),cr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Mf.copy(e).add(t).multiplyScalar(.5),fu.copy(t).sub(e).normalize(),du.copy(this.origin).sub(Mf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(fu),a=du.dot(this.direction),l=-du.dot(fu),u=du.lengthSq(),c=Math.abs(1-o*o);let f,h,p,g;if(c>0)if(f=o*l-a,h=o*a-l,g=s*c,f>=0)if(h>=-g)if(h<=g){const _=1/c;f*=_,h*=_,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+u}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+u;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+u;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+u):h<=g?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+u):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+u);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Mf).addScaledVector(fu,h),p}intersectSphere(e,t){if(e.radius<0)return null;cr.subVectors(e.center,this.origin);const i=cr.dot(this.direction),r=cr.dot(cr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(s=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,cr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,g=t.x-o.x,_=t.y-o.y,v=t.z-o.z,d=i.x-o.x,m=i.y-o.y,M=i.z-o.z,x=Math.abs(l),E=Math.abs(u),w=Math.abs(c);let y,S,P,b,U,X,O,L,Y,se,q,G;if(x>=E&&x>=w?(P=l,X=f,Y=g,G=d,l>=0?(y=u,S=c,b=h,U=p,O=_,L=v,se=m,q=M):(y=c,S=u,b=p,U=h,O=v,L=_,se=M,q=m)):E>=w?(P=u,X=h,Y=_,G=m,u>=0?(y=c,S=l,b=p,U=f,O=v,L=g,se=M,q=d):(y=l,S=c,b=f,U=p,O=g,L=v,se=d,q=M)):(P=c,X=p,Y=v,G=M,c>=0?(y=l,S=u,b=f,U=h,O=g,L=_,se=d,q=m):(y=u,S=l,b=h,U=f,O=_,L=g,se=m,q=d)),P===0)return null;const z=y/P,$=S/P,re=1/P,fe=b-z*X,Ie=U-$*X,ae=O-z*Y,ve=L-$*Y,Ae=se-z*G,be=q-$*G,_e=Ae*ve-be*ae,Fe=fe*be-Ie*Ae,ut=ae*Ie-ve*fe;if(r){if(_e<0||Fe<0||ut<0)return null}else if((_e<0||Fe<0||ut<0)&&(_e>0||Fe>0||ut>0))return null;const Ve=_e+Fe+ut;if(Ve===0)return null;const nt=re*(_e*X+Fe*Y+ut*G);return(Ve>0?nt<0:nt>0)?null:this.at(nt/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qm extends nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qg=new ot,ys=new Jm,pu=new Ks,$g=new D,mu=new D,gu=new D,vu=new D,Sf=new D,xu=new D,Kg=new D,_u=new D;class xn extends ln{constructor(e=new Lt,t=new Qm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){xu.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],f=s[l];c!==0&&(Sf.fromBufferAttribute(f,e),o?xu.addScaledVector(Sf,c):xu.addScaledVector(Sf.sub(t),c))}t.add(xu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pu.copy(i.boundingSphere),pu.applyMatrix4(s),ys.copy(e.ray).recast(e.near),!(pu.containsPoint(ys.origin)===!1&&(ys.intersectSphere(pu,$g)===null||ys.origin.distanceToSquared($g)>(e.far-e.near)**2))&&(qg.copy(s).invert(),ys.copy(e.ray).applyMatrix4(qg),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const v=h[g],d=o[v.materialIndex],m=Math.max(v.start,p.start),M=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let x=m,E=M;x<E;x+=3){const w=a.getX(x),y=a.getX(x+1),S=a.getX(x+2);r=yu(this,d,e,i,u,c,f,w,y,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let v=g,d=_;v<d;v+=3){const m=a.getX(v),M=a.getX(v+1),x=a.getX(v+2);r=yu(this,o,e,i,u,c,f,m,M,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const v=h[g],d=o[v.materialIndex],m=Math.max(v.start,p.start),M=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let x=m,E=M;x<E;x+=3){const w=x,y=x+1,S=x+2;r=yu(this,d,e,i,u,c,f,w,y,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let v=g,d=_;v<d;v+=3){const m=v,M=v+1,x=v+2;r=yu(this,o,e,i,u,c,f,m,M,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function iE(n,e,t,i,r,s,o,a){let l;if(e.side===qn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===us,a),l===null)return null;_u.copy(a),_u.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(_u);return u<t.near||u>t.far?null:{distance:u,point:_u.clone(),object:n}}function yu(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,mu),n.getVertexPosition(l,gu),n.getVertexPosition(u,vu);const c=iE(n,e,t,i,mu,gu,vu,Kg);if(c){const f=new D;zi.getBarycoord(Kg,mu,gu,vu,f),r&&(c.uv=zi.getInterpolatedAttribute(r,a,l,u,f,new Se)),s&&(c.uv1=zi.getInterpolatedAttribute(s,a,l,u,f,new Se)),o&&(c.normal=zi.getInterpolatedAttribute(o,a,l,u,f,new D),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a,b:l,c:u,normal:new D,materialIndex:0};zi.getNormal(mu,gu,vu,h.normal),c.face=h,c.barycoord=f}return c}class xh extends On{constructor(e=null,t=1,i=1,r,s,o,a,l,u=Mn,c=Mn,f,h){super(null,o,a,l,u,c,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tr extends nn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const lo=new ot,Zg=new ot,Mu=[],Jg=new ps,rE=new ot,xa=new xn,_a=new Ks;class Er extends xn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,rE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lo),Jg.copy(e.boundingBox).applyMatrix4(lo),this.boundingBox.union(Jg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ks),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lo),_a.copy(e.boundingSphere).applyMatrix4(lo),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),e.ray.intersectsSphere(_a)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,lo),Zg.multiplyMatrices(i,lo),xa.matrixWorld=Zg,xa.raycast(e,Mu);for(let o=0,a=Mu.length;o<a;o++){const l=Mu[o];l.instanceId=s,l.object=this,t.push(l)}Mu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new xh(new Float32Array(r*this.count),r,this.count,Vm,ki));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ms=new Ks,sE=new Se(.5,.5),Su=new D;class Ml{constructor(e=new mr,t=new mr,i=new mr,r=new mr,s=new mr,o=new mr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],f=s[5],h=s[6],p=s[7],g=s[8],_=s[9],v=s[10],d=s[11],m=s[12],M=s[13],x=s[14],E=s[15];if(r[0].setComponents(u-o,p-c,d-g,E-m).normalize(),r[1].setComponents(u+o,p+c,d+g,E+m).normalize(),r[2].setComponents(u+a,p+f,d+_,E+M).normalize(),r[3].setComponents(u-a,p-f,d-_,E-M).normalize(),i)r[4].setComponents(l,h,v,x).normalize(),r[5].setComponents(u-l,p-h,d-v,E-x).normalize();else if(r[4].setComponents(u-l,p-h,d-v,E-x).normalize(),t===Bi)r[5].setComponents(u+l,p+h,d+v,E+x).normalize();else if(t===yl)r[5].setComponents(l,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);const t=sE.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Su.x=r.normal.x>0?e.max.x:e.min.x,Su.y=r.normal.y>0?e.max.y:e.min.y,Su.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Su)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Qg=new ot;class jm{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Qg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ml),i[r].setFromProjectionMatrix(Qg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ml),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new jm().copy(this)}}class oE extends nr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Kc=new D,Zc=new D,jg=new ot,ya=new Jm,wu=new Ks,wf=new D,ev=new D;class aE extends ln{constructor(e=new Lt,t=new oE){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Kc.fromBufferAttribute(t,r-1),Zc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Kc.distanceTo(Zc);e.setAttribute("lineDistance",new qe(i,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wu.copy(i.boundingSphere),wu.applyMatrix4(r),wu.radius+=s,e.ray.intersectsSphere(wu)===!1)return;jg.copy(r).invert(),ya.copy(e.ray).applyMatrix4(jg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){const p=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let _=p,v=g-1;_<v;_+=u){const d=c.getX(_),m=c.getX(_+1),M=Eu(this,e,ya,l,d,m,_);M&&t.push(M)}if(this.isLineLoop){const _=c.getX(g-1),v=c.getX(p),d=Eu(this,e,ya,l,_,v,g-1);d&&t.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,v=g-1;_<v;_+=u){const d=Eu(this,e,ya,l,_,_+1,_);d&&t.push(d)}if(this.isLineLoop){const _=Eu(this,e,ya,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Eu(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Kc.fromBufferAttribute(a,r),Zc.fromBufferAttribute(a,s),t.distanceSqToSegment(Kc,Zc,wf,ev)>i)return;wf.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(wf);if(!(u<e.near||u>e.far))return{distance:u,point:ev.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const tv=new D,nv=new D;class lE extends aE{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)tv.fromBufferAttribute(t,r),nv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+tv.distanceTo(nv);e.setAttribute("lineDistance",new qe(i,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uE extends nr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const iv=new ot,Mp=new Jm,Tu=new Ks,Au=new D;class cE extends ln{constructor(e=new Lt,t=new uE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tu.copy(i.boundingSphere),Tu.applyMatrix4(r),Tu.radius+=s,e.ray.intersectsSphere(Tu)===!1)return;iv.copy(r).invert(),Mp.copy(e.ray).applyMatrix4(iv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,f=i.attributes.position;if(u!==null){const h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=h,_=p;g<_;g++){const v=u.getX(g);Au.fromBufferAttribute(f,v),rv(Au,v,l,r,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=h,_=p;g<_;g++)Au.fromBufferAttribute(f,g),rv(Au,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function rv(n,e,t,i,r,s,o){const a=Mp.distanceSqToPoint(n);if(a<t){const l=new D;Mp.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class B1 extends On{constructor(e=[],t=Go,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hE extends On{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xo extends On{constructor(e,t,i=er,r,s,o,a=Mn,l=Mn,u,c=cs,f=1){if(c!==cs&&c!==Zr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $m(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class H1 extends Xo{constructor(e,t=er,i=Go,r,s,o=Mn,a=Mn,l,u=cs){const c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class G1 extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ea extends Lt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],f=[];let h=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(f,2));function g(_,v,d,m,M,x,E,w,y,S,P){const b=x/y,U=E/S,X=x/2,O=E/2,L=w/2,Y=y+1,se=S+1;let q=0,G=0;const z=new D;for(let $=0;$<se;$++){const re=$*U-O;for(let fe=0;fe<Y;fe++){const Ie=fe*b-X;z[_]=Ie*m,z[v]=re*M,z[d]=L,u.push(z.x,z.y,z.z),z[_]=0,z[v]=0,z[d]=w>0?1:-1,c.push(z.x,z.y,z.z),f.push(fe/y),f.push(1-$/S),q+=1}}for(let $=0;$<S;$++)for(let re=0;re<y;re++){const fe=h+re+Y*$,Ie=h+re+Y*($+1),ae=h+(re+1)+Y*($+1),ve=h+(re+1)+Y*$;l.push(fe,Ie,ve),l.push(Ie,ae,ve),G+=6}a.addGroup(p,G,P),p+=G,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ea(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Dl extends Lt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new D,c=new Se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const p=i+f/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[h]/e+1)/2,c.y=(o[h+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class En extends Lt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],f=[],h=[],p=[];let g=0;const _=[],v=i/2;let d=0;m(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new qe(f,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(p,2));function m(){const x=new D,E=new D;let w=0;const y=(t-e)/i;for(let S=0;S<=s;S++){const P=[],b=S/s,U=b*(t-e)+e;for(let X=0;X<=r;X++){const O=X/r,L=O*l+a,Y=Math.sin(L),se=Math.cos(L);E.x=U*Y,E.y=-b*i+v,E.z=U*se,f.push(E.x,E.y,E.z),x.set(Y,y,se).normalize(),h.push(x.x,x.y,x.z),p.push(O,1-b),P.push(g++)}_.push(P)}for(let S=0;S<r;S++)for(let P=0;P<s;P++){const b=_[P][S],U=_[P+1][S],X=_[P+1][S+1],O=_[P][S+1];(e>0||P!==0)&&(c.push(b,U,O),w+=3),(t>0||P!==s-1)&&(c.push(U,X,O),w+=3)}u.addGroup(d,w,0),d+=w}function M(x){const E=g,w=new Se,y=new D;let S=0;const P=x===!0?e:t,b=x===!0?1:-1;for(let X=1;X<=r;X++)f.push(0,v*b,0),h.push(0,b,0),p.push(.5,.5),g++;const U=g;for(let X=0;X<=r;X++){const L=X/r*l+a,Y=Math.cos(L),se=Math.sin(L);y.x=P*se,y.y=v*b,y.z=P*Y,f.push(y.x,y.y,y.z),h.push(0,b,0),w.x=Y*.5+.5,w.y=se*.5*b+.5,p.push(w.x,w.y),g++}for(let X=0;X<r;X++){const O=E+X,L=U+X;x===!0?c.push(L,L+1,O):c.push(L+1,L,O),S+=3}u.addGroup(d,S,x===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Cr extends En{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Cr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class e0 extends Lt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(s.slice(),3)),this.setAttribute("uv",new qe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const M=new D,x=new D,E=new D;for(let w=0;w<t.length;w+=3)p(t[w+0],M),p(t[w+1],x),p(t[w+2],E),l(M,x,E,m)}function l(m,M,x,E){const w=E+1,y=[];for(let S=0;S<=w;S++){y[S]=[];const P=m.clone().lerp(x,S/w),b=M.clone().lerp(x,S/w),U=w-S;for(let X=0;X<=U;X++)X===0&&S===w?y[S][X]=P:y[S][X]=P.clone().lerp(b,X/U)}for(let S=0;S<w;S++)for(let P=0;P<2*(w-S)-1;P++){const b=Math.floor(P/2);P%2===0?(h(y[S][b+1]),h(y[S+1][b]),h(y[S][b])):(h(y[S][b+1]),h(y[S+1][b+1]),h(y[S+1][b]))}}function u(m){const M=new D;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(m),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function c(){const m=new D;for(let M=0;M<s.length;M+=3){m.x=s[M+0],m.y=s[M+1],m.z=s[M+2];const x=v(m)/2/Math.PI+.5,E=d(m)/Math.PI+.5;o.push(x,1-E)}g(),f()}function f(){for(let m=0;m<o.length;m+=6){const M=o[m+0],x=o[m+2],E=o[m+4],w=Math.max(M,x,E),y=Math.min(M,x,E);w>.9&&y<.1&&(M<.2&&(o[m+0]+=1),x<.2&&(o[m+2]+=1),E<.2&&(o[m+4]+=1))}}function h(m){s.push(m.x,m.y,m.z)}function p(m,M){const x=m*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function g(){const m=new D,M=new D,x=new D,E=new D,w=new Se,y=new Se,S=new Se;for(let P=0,b=0;P<s.length;P+=9,b+=6){m.set(s[P+0],s[P+1],s[P+2]),M.set(s[P+3],s[P+4],s[P+5]),x.set(s[P+6],s[P+7],s[P+8]),w.set(o[b+0],o[b+1]),y.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),E.copy(m).add(M).add(x).divideScalar(3);const U=v(E);_(w,b+0,m,U),_(y,b+2,M,U),_(S,b+4,x,U)}}function _(m,M,x,E){E<0&&m.x===1&&(o[M]=m.x-1),x.x===0&&x.z===0&&(o[M]=E/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new e0(e.vertices,e.indices,e.radius,e.detail)}}class ir{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],h=i[r+1]-c,p=(o-c)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Se:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new D,r=[],s=[],o=[],a=new D,l=new ot;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),h<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ht(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ht(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class t0 extends ir{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=u-this.aY;l=h*c-p*f+this.aX,u=h*f+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class fE extends t0{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function n0(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,f){let h=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+f)+(l-a)/f;h*=c,p*=c,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const sv=new D,ov=new D,Ef=new n0,Tf=new n0,Af=new n0;class V1 extends ir{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(ov.subVectors(r[0],r[1]).add(r[0]),u=ov);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(sv.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=sv),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(c),p);_<1e-4&&(_=1),g<1e-4&&(g=_),v<1e-4&&(v=_),Ef.initNonuniformCatmullRom(u.x,f.x,h.x,c.x,g,_,v),Tf.initNonuniformCatmullRom(u.y,f.y,h.y,c.y,g,_,v),Af.initNonuniformCatmullRom(u.z,f.z,h.z,c.z,g,_,v)}else this.curveType==="catmullrom"&&(Ef.initCatmullRom(u.x,f.x,h.x,c.x,this.tension),Tf.initCatmullRom(u.y,f.y,h.y,c.y,this.tension),Af.initCatmullRom(u.z,f.z,h.z,c.z,this.tension));return i.set(Ef.calc(l),Tf.calc(l),Af.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function av(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function dE(n,e){const t=1-n;return t*t*e}function pE(n,e){return 2*(1-n)*n*e}function mE(n,e){return n*n*e}function $a(n,e,t,i){return dE(n,e)+pE(n,t)+mE(n,i)}function gE(n,e){const t=1-n;return t*t*t*e}function vE(n,e){const t=1-n;return 3*t*t*n*e}function xE(n,e){return 3*(1-n)*n*n*e}function _E(n,e){return n*n*n*e}function Ka(n,e,t,i,r){return gE(n,e)+vE(n,t)+xE(n,i)+_E(n,r)}class W1 extends ir{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ka(e,r.x,s.x,o.x,a.x),Ka(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yE extends ir{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ka(e,r.x,s.x,o.x,a.x),Ka(e,r.y,s.y,o.y,a.y),Ka(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class X1 extends ir{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ME extends ir{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Y1 extends ir{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set($a(e,r.x,s.x,o.x),$a(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class q1 extends ir{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set($a(e,r.x,s.x,o.x),$a(e,r.y,s.y,o.y),$a(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $1 extends ir{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(av(a,l.x,u.x,c.x,f.x),av(a,l.y,u.y,c.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Se().fromArray(r))}return this}}var Sp=Object.freeze({__proto__:null,ArcCurve:fE,CatmullRomCurve3:V1,CubicBezierCurve:W1,CubicBezierCurve3:yE,EllipseCurve:t0,LineCurve:X1,LineCurve3:ME,QuadraticBezierCurve:Y1,QuadraticBezierCurve3:q1,SplineCurve:$1});class SE extends ir{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sp[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Sp[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class lv extends SE{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new X1(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Y1(this.currentPoint.clone(),new Se(e,t),new Se(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new W1(this.currentPoint.clone(),new Se(e,t),new Se(i,r),new Se(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new $1(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new t0(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class K1 extends lv{constructor(e){super(e),this.uuid=jo(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new lv().fromJSON(r))}return this}}function wE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Z1(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=RE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,f=l;for(let h=t;h<r;h+=t){const p=n[h],g=n[h+1];p<a&&(a=p),g<l&&(l=g),p>c&&(c=p),g>f&&(f=g)}u=Math.max(c-a,f-l),u=u!==0?32767/u:0}return Sl(s,o,t,a,l,u,0),o}function Z1(n,e,t,i,r){let s;if(r===kE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=uv(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=uv(o/i|0,n[o],n[o+1],s);return s&&Yo(s,s.next)&&(El(s),s=s.next),s}function Vs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Yo(t,t.next)||Wt(t.prev,t,t.next)===0)){if(El(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Sl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&DE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?TE(n,i,r,s):EE(n)){e.push(l.i,n.i,u.i),El(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=AE(Vs(n),e),Sl(n,e,t,i,r,s,2)):o===2&&bE(n,e,t,i,r,s):Sl(Vs(n),e,t,i,r,s,1);break}}}function EE(n){const e=n.prev,t=n,i=n.next;if(Wt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),f=Math.min(a,l,u),h=Math.max(r,s,o),p=Math.max(a,l,u);let g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=h&&g.y>=f&&g.y<=p&&Ia(r,a,s,l,o,u,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function TE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Wt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,f=s.y,h=o.y,p=Math.min(a,l,u),g=Math.min(c,f,h),_=Math.max(a,l,u),v=Math.max(c,f,h),d=wp(p,g,e,t,i),m=wp(_,v,e,t,i);let M=n.prevZ,x=n.nextZ;for(;M&&M.z>=d&&x&&x.z<=m;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=v&&M!==r&&M!==o&&Ia(a,c,l,f,u,h,M.x,M.y)&&Wt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&Ia(a,c,l,f,u,h,x.x,x.y)&&Wt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=v&&M!==r&&M!==o&&Ia(a,c,l,f,u,h,M.x,M.y)&&Wt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=m;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&Ia(a,c,l,f,u,h,x.x,x.y)&&Wt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function AE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Yo(i,r)&&Q1(i,t,t.next,r)&&wl(i,r)&&wl(r,i)&&(e.push(i.i,t.i,r.i),El(t),El(t.next),t=n=r),t=t.next}while(t!==n);return Vs(t)}function bE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&FE(o,a)){let l=j1(o,a);o=Vs(o,o.next),l=Vs(l,l.next),Sl(o,e,t,i,r,s,0),Sl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function RE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=Z1(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(UE(u))}r.sort(CE);for(let s=0;s<r.length;s++)t=PE(r[s],t);return t}function CE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function PE(n,e){const t=LE(n,e);if(!t)return e;const i=j1(t,n);return Vs(i,i.next),Vs(t,t.next)}function LE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Yo(n,t))return t;do{if(Yo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&J1(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);wl(t,n)&&(f<c||f===c&&(t.x>o.x||t.x===o.x&&NE(o,t)))&&(o=t,c=f)}t=t.next}while(t!==a);return o}function NE(n,e){return Wt(n.prev,n,e.prev)<0&&Wt(e.next,n,n.next)<0}function DE(n,e,t,i){let r=n;do r.z===0&&(r.z=wp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,IE(r)}function IE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function wp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function UE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function J1(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ia(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&J1(n,e,t,i,r,s,o,a)}function FE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!OE(n,e)&&(wl(n,e)&&wl(e,n)&&zE(n,e)&&(Wt(n.prev,n,e.prev)||Wt(n,e.prev,e))||Yo(n,e)&&Wt(n.prev,n,n.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Yo(n,e){return n.x===e.x&&n.y===e.y}function Q1(n,e,t,i){const r=Ru(Wt(n,e,t)),s=Ru(Wt(n,e,i)),o=Ru(Wt(t,i,n)),a=Ru(Wt(t,i,e));return!!(r!==s&&o!==a||r===0&&bu(n,t,e)||s===0&&bu(n,i,e)||o===0&&bu(t,n,i)||a===0&&bu(t,e,i))}function bu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ru(n){return n>0?1:n<0?-1:0}function OE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Q1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function wl(n,e){return Wt(n.prev,n,n.next)<0?Wt(n,e,n.next)>=0&&Wt(n,n.prev,e)>=0:Wt(n,e,n.prev)<0||Wt(n,n.next,e)<0}function zE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function j1(n,e){const t=Ep(n.i,n.x,n.y),i=Ep(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function uv(n,e,t,i){const r=Ep(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function El(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ep(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class BE{static triangulate(e,t,i=2){return wE(e,t,i)}}class Za{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Za.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];cv(e),hv(i,e);let o=e.length;t.forEach(cv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,hv(i,t[l]);const a=BE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function cv(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function hv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class i0 extends e0{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i0(e.radius,e.detail)}}class Il extends Lt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,f=new D,h=new Se,p=new D,g=new D,_=new D;let v=0,d=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-v,p.z=d*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:v=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-v,p.z=d*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let m=0;m<=t;m++){const M=i+m*c*r,x=Math.sin(M),E=Math.cos(M);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*x,f.y=e[w].y,f.z=e[w].x*E,o.push(f.x,f.y,f.z),h.x=m/t,h.y=w/(e.length-1),a.push(h.x,h.y);const y=l[3*w+0]*x,S=l[3*w+1],P=l[3*w+0]*E;u.push(y,S,P)}}for(let m=0;m<t;m++)for(let M=0;M<e.length-1;M++){const x=M+m*e.length,E=x,w=x+e.length,y=x+e.length+1,S=x+1;s.push(E,w,S),s.push(y,S,w)}this.setIndex(s),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Il(e.points,e.segments,e.phiStart,e.phiLength)}}class Ul extends Lt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,f=e/a,h=t/l,p=[],g=[],_=[],v=[];for(let d=0;d<c;d++){const m=d*h-o;for(let M=0;M<u;M++){const x=M*f-s;g.push(x,-m,0),_.push(0,0,1),v.push(M/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<a;m++){const M=m+u*d,x=m+u*(d+1),E=m+1+u*(d+1),w=m+1+u*d;p.push(M,x,w),p.push(x,E,w)}this.setIndex(p),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.width,e.height,e.widthSegments,e.heightSegments)}}class r0 extends Lt{constructor(e=new K1([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(s,3)),this.setAttribute("uv",new qe(o,2));function u(c){const f=r.length/3,h=c.extractPoints(t);let p=h.shape;const g=h.holes;Za.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,d=g.length;v<d;v++){const m=g[v];Za.isClockWise(m)===!0&&(g[v]=m.reverse())}const _=Za.triangulateShape(p,g);for(let v=0,d=g.length;v<d;v++){const m=g[v];p=p.concat(m)}for(let v=0,d=p.length;v<d;v++){const m=p[v];r.push(m.x,m.y,0),s.push(0,0,1),o.push(m.x,m.y)}for(let v=0,d=_.length;v<d;v++){const m=_[v],M=m[0]+f,x=m[1]+f,E=m[2]+f;i.push(M,x,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return HE(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new r0(i,e.curveSegments)}}function HE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class $t extends Lt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],f=new D,h=new D,p=[],g=[],_=[],v=[];for(let d=0;d<=i;d++){const m=[],M=d/i,x=o+M*a,E=e*Math.cos(x),w=Math.sqrt(e*e-E*E);let y=0;d===0&&o===0?y=.5/t:d===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){const P=S/t,b=r+P*s;f.x=-w*Math.cos(b),f.y=E,f.z=w*Math.sin(b),g.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),v.push(P+y,1-M),m.push(u++)}c.push(m)}for(let d=0;d<i;d++)for(let m=0;m<t;m++){const M=c[d][m+1],x=c[d][m],E=c[d+1][m],w=c[d+1][m+1];(d!==0||o>0)&&p.push(M,x,w),(d!==i-1||l<Math.PI)&&p.push(x,E,w)}this.setIndex(p),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gr extends Lt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],f=[],h=new D,p=new D,g=new D;for(let _=0;_<=i;_++){const v=o+_/i*a;for(let d=0;d<=r;d++){const m=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(m),p.y=(e+t*Math.cos(v))*Math.sin(m),p.z=t*Math.sin(v),u.push(p.x,p.y,p.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),g.subVectors(p,h).normalize(),c.push(g.x,g.y,g.z),f.push(d/r),f.push(_/i)}}for(let _=1;_<=i;_++)for(let v=1;v<=r;v++){const d=(r+1)*_+v-1,m=(r+1)*(_-1)+v-1,M=(r+1)*(_-1)+v,x=(r+1)*_+v;l.push(d,m,x),l.push(m,M,x)}this.setIndex(l),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class s0 extends Lt{constructor(e=new q1(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,u=new Se;let c=new D;const f=[],h=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new qe(f,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(p,2));function _(){for(let M=0;M<t;M++)v(M);v(s===!1?t:0),m(),d()}function v(M){c=e.getPointAt(M/t,c);const x=o.normals[M],E=o.binormals[M];for(let w=0;w<=r;w++){const y=w/r*Math.PI*2,S=Math.sin(y),P=-Math.cos(y);l.x=P*x.x+S*E.x,l.y=P*x.y+S*E.y,l.z=P*x.z+S*E.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=t;M++)for(let x=1;x<=r;x++){const E=(r+1)*(M-1)+(x-1),w=(r+1)*M+(x-1),y=(r+1)*M+x,S=(r+1)*(M-1)+x;g.push(E,w,S),g.push(w,y,S)}}function m(){for(let M=0;M<=t;M++)for(let x=0;x<=r;x++)u.x=M/t,u.y=x/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s0(new Sp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function qo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(fv(r))r.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(fv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Gn(n){const e={};for(let t=0;t<n.length;t++){const i=qo(n[t]);for(const r in i)e[r]=i[r]}return e}function fv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function GE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ey(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Tl={clone:qo,merge:Gn};var VE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,WE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends nr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=VE,this.fragmentShader=WE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qo(e.uniforms),this.uniformsGroups=GE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Se().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ot().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ty extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jc extends nr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class XE extends nr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=gh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dv extends nr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class YE extends nr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=gh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qE extends nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $E extends nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class _h extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ny extends _h{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const bf=new ot,pv=new D,mv=new D;class iy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ml,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;pv.setFromMatrixPosition(e.matrixWorld),t.position.copy(pv),mv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){bf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(bf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===yl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(bf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Cu=new D,Pu=new xi,Xi=new D;class ry extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cu,Pu,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cu,Pu,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Cu,Pu,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cu,Pu,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Or=new D,gv=new Se,vv=new Se;class jn extends ry{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ef*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yp*2*Math.atan(Math.tan(ef*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Or.x,Or.y).multiplyScalar(-e/Or.z),Or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Or.x,Or.y).multiplyScalar(-e/Or.z)}getViewSize(e,t){return this.getViewBounds(e,gv,vv),t.subVectors(vv,gv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ef*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class KE extends iy{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class dc extends _h{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new KE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class o0 extends ry{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ZE extends iy{constructor(){super(new o0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tp extends _h{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new ZE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const uo=-90,co=1;class Ap extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new jn(uo,co,e,t);r.layers=this.layers,this.add(r);const s=new jn(uo,co,e,t);s.layers=this.layers,this.add(s);const o=new jn(uo,co,e,t);o.layers=this.layers,this.add(o);const a=new jn(uo,co,e,t);a.layers=this.layers,this.add(a);const l=new jn(uo,co,e,t);l.layers=this.layers,this.add(l);const u=new jn(uo,co,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(f,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class JE extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class QE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=jE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function jE(){this._document.hidden===!1&&this.reset()}function xv(n,e,t,i){const r=e2(i);switch(t){case C1:return n*e;case Vm:return n*e/r.components*r.byteLength;case Wm:return n*e/r.components*r.byteLength;case Gs:return n*e*2/r.components*r.byteLength;case Xm:return n*e*2/r.components*r.byteLength;case P1:return n*e*3/r.components*r.byteLength;case Ti:return n*e*4/r.components*r.byteLength;case Ym:return n*e*4/r.components*r.byteLength;case lc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cc:case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xd:case qd:return Math.max(n,16)*Math.max(e,8)/4;case Wd:case Yd:return Math.max(n,8)*Math.max(e,8)/2;case $d:case Kd:case Jd:case Qd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zd:case Wc:case jd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ep:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case np:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ip:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case op:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ap:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case up:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case dp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pp:case mp:case gp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vp:case xp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xc:case _p:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e2(n){switch(n){case fi:case T1:return{byteLength:1,components:1};case _l:case A1:case Fn:return{byteLength:2,components:1};case Hm:case Gm:return{byteLength:2,components:4};case er:case Bm:case ki:return{byteLength:4,components:1};case b1:case R1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dm}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function t2(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,f=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){const c=l.array,f=l.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,c);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){const g=f[h],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,f[h]=_)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){const _=f[p];n.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var n2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i2=`#ifdef USE_ALPHAHASH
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
#endif`,r2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l2=`#ifdef USE_AOMAP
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
#endif`,u2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c2=`#ifdef USE_BATCHING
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
#endif`,h2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m2=`#ifdef USE_IRIDESCENCE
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
#endif`,g2=`#ifdef USE_BUMPMAP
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
#endif`,v2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T2=`#define PI 3.141592653589793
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
} // validated`,A2=`vec3 transformedNormal = objectNormal;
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
#endif`,b2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L2="gl_FragColor = linearToOutputTexel( gl_FragColor );",N2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D2=`#ifdef USE_ENVMAP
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
#endif`,I2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U2=`#ifdef USE_ENVMAP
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
#endif`,F2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O2=`#ifdef USE_ENVMAP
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
#endif`,z2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G2=`#ifdef USE_GRADIENTMAP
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
}`,V2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,q2=`#ifdef USE_ENVMAP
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
#endif`,$2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q2=`PhysicalMaterial material;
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
#endif`,j2=`uniform sampler2D dfgLUT;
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
}`,eT=`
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
#endif`,tT=`#if defined( RE_IndirectDiffuse )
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
#endif`,nT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hT=`#if defined( USE_POINTS_UV )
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
#endif`,fT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mT=`#if defined( USE_MORPHCOLORS )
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
#endif`,gT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vT=`#ifdef USE_MORPHTARGETS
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
#endif`,xT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_T=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,MT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ST=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ET=`#ifdef USE_NORMALMAP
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
#endif`,TT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,RT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,LT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,NT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,DT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,IT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,BT=`float getShadowMask() {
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
}`,HT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GT=`#ifdef USE_SKINNING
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
#endif`,VT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WT=`#ifdef USE_SKINNING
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
#endif`,XT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$T=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,KT=`#ifdef USE_TRANSMISSION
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
#endif`,ZT=`#ifdef USE_TRANSMISSION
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
#endif`,JT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nA=`uniform sampler2D t2D;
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
}`,iA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rA=`uniform float backgroundBlurriness;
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
}`,sA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aA=`#include <common>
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
}`,lA=`#if DEPTH_PACKING == 3200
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
}`,uA=`#define DISTANCE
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
}`,cA=`#define DISTANCE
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
}`,hA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dA=`uniform float scale;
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
}`,pA=`uniform vec3 diffuse;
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
}`,mA=`#include <common>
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
}`,gA=`uniform vec3 diffuse;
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
}`,vA=`#define LAMBERT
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
}`,xA=`#define LAMBERT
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
}`,_A=`#define MATCAP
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
}`,yA=`#define MATCAP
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
}`,MA=`#define NORMAL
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
}`,SA=`#define NORMAL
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
}`,wA=`#define PHONG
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
}`,EA=`#define PHONG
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
}`,TA=`#define STANDARD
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
}`,AA=`#define STANDARD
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
}`,bA=`#define TOON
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
}`,RA=`#define TOON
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
}`,CA=`uniform float size;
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
}`,PA=`uniform vec3 diffuse;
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
}`,LA=`#include <common>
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
}`,NA=`uniform vec3 color;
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
}`,DA=`uniform float rotation;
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
}`,IA=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:n2,alphahash_pars_fragment:i2,alphamap_fragment:r2,alphamap_pars_fragment:s2,alphatest_fragment:o2,alphatest_pars_fragment:a2,aomap_fragment:l2,aomap_pars_fragment:u2,batching_pars_vertex:c2,batching_vertex:h2,begin_vertex:f2,beginnormal_vertex:d2,bsdfs:p2,iridescence_fragment:m2,bumpmap_pars_fragment:g2,clipping_planes_fragment:v2,clipping_planes_pars_fragment:x2,clipping_planes_pars_vertex:_2,clipping_planes_vertex:y2,color_fragment:M2,color_pars_fragment:S2,color_pars_vertex:w2,color_vertex:E2,common:T2,defaultnormal_vertex:A2,displacementmap_pars_vertex:b2,displacementmap_vertex:R2,emissivemap_fragment:C2,emissivemap_pars_fragment:P2,colorspace_fragment:L2,colorspace_pars_fragment:N2,envmap_fragment:D2,envmap_common_pars_fragment:I2,envmap_pars_fragment:U2,envmap_pars_vertex:F2,envmap_physical_pars_fragment:q2,envmap_vertex:O2,fog_vertex:z2,fog_pars_vertex:k2,fog_fragment:B2,fog_pars_fragment:H2,gradientmap_pars_fragment:G2,lightmap_pars_fragment:V2,lights_lambert_fragment:W2,lights_lambert_pars_fragment:X2,lights_pars_begin:Y2,lights_toon_fragment:$2,lights_toon_pars_fragment:K2,lights_phong_fragment:Z2,lights_phong_pars_fragment:J2,lights_physical_fragment:Q2,lights_physical_pars_fragment:j2,lights_fragment_begin:eT,lights_fragment_maps:tT,lights_fragment_end:nT,lightprobes_pars_fragment:iT,logdepthbuf_fragment:rT,logdepthbuf_pars_fragment:sT,logdepthbuf_pars_vertex:oT,logdepthbuf_vertex:aT,map_fragment:lT,map_pars_fragment:uT,map_particle_fragment:cT,map_particle_pars_fragment:hT,metalnessmap_fragment:fT,metalnessmap_pars_fragment:dT,morphinstance_vertex:pT,morphcolor_vertex:mT,morphnormal_vertex:gT,morphtarget_pars_vertex:vT,morphtarget_vertex:xT,normal_fragment_begin:_T,normal_fragment_maps:yT,normal_pars_fragment:MT,normal_pars_vertex:ST,normal_vertex:wT,normalmap_pars_fragment:ET,clearcoat_normal_fragment_begin:TT,clearcoat_normal_fragment_maps:AT,clearcoat_pars_fragment:bT,iridescence_pars_fragment:RT,opaque_fragment:CT,packing:PT,premultiplied_alpha_fragment:LT,project_vertex:NT,dithering_fragment:DT,dithering_pars_fragment:IT,roughnessmap_fragment:UT,roughnessmap_pars_fragment:FT,shadowmap_pars_fragment:OT,shadowmap_pars_vertex:zT,shadowmap_vertex:kT,shadowmask_pars_fragment:BT,skinbase_vertex:HT,skinning_pars_vertex:GT,skinning_vertex:VT,skinnormal_vertex:WT,specularmap_fragment:XT,specularmap_pars_fragment:YT,tonemapping_fragment:qT,tonemapping_pars_fragment:$T,transmission_fragment:KT,transmission_pars_fragment:ZT,uv_pars_fragment:JT,uv_pars_vertex:QT,uv_vertex:jT,worldpos_vertex:eA,background_vert:tA,background_frag:nA,backgroundCube_vert:iA,backgroundCube_frag:rA,cube_vert:sA,cube_frag:oA,depth_vert:aA,depth_frag:lA,distance_vert:uA,distance_frag:cA,equirect_vert:hA,equirect_frag:fA,linedashed_vert:dA,linedashed_frag:pA,meshbasic_vert:mA,meshbasic_frag:gA,meshlambert_vert:vA,meshlambert_frag:xA,meshmatcap_vert:_A,meshmatcap_frag:yA,meshnormal_vert:MA,meshnormal_frag:SA,meshphong_vert:wA,meshphong_frag:EA,meshphysical_vert:TA,meshphysical_frag:AA,meshtoon_vert:bA,meshtoon_frag:RA,points_vert:CA,points_frag:PA,shadow_vert:LA,shadow_frag:NA,sprite_vert:DA,sprite_frag:IA},Ne={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ki={basic:{uniforms:Gn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Gn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Gn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Gn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Gn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Pe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Gn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Gn([Ne.points,Ne.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Gn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Gn([Ne.common,Ne.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Gn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Gn([Ne.sprite,Ne.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Gn([Ne.common,Ne.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Gn([Ne.lights,Ne.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Ki.physical={uniforms:Gn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Lu={r:0,b:0,g:0},UA=new ot,oy=new je;oy.set(-1,0,0,0,1,0,0,0,1);function FA(n,e,t,i,r,s){const o=new Pe(0);let a=r===!0?0:1,l,u,c=null,f=0,h=null;function p(m){let M=m.isScene===!0?m.background:null;if(M&&M.isTexture){const x=m.backgroundBlurriness>0;M=e.get(M,x)}return M}function g(m){let M=!1;const x=p(m);x===null?v(o,a):x&&x.isColor&&(v(x,1),M=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(m,M){const x=p(M);x&&x.isCubeTexture?(u===void 0&&(u=new xn(new ea(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:qo(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(UA.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(oy),u.material.toneMapped=mt.getTransfer(x.colorSpace)!==Et,(c!==x||f!==x.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,c=x,f=x.version,h=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new xn(new Ul(2,2),new an({name:"BackgroundMaterial",uniforms:qo(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=mt.getTransfer(x.colorSpace)!==Et,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||f!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=x,f=x.version,h=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,M){m.getRGB(Lu,ey(n)),t.buffers.color.setClear(Lu.r,Lu.g,Lu.b,M,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,M=1){o.set(m),a=M,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:g,addToRenderList:_,dispose:d}}function OA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(U,X,O,L,Y){let se=!1;const q=f(U,L,O,X);s!==q&&(s=q,u(s.object)),se=p(U,L,O,Y),se&&g(U,L,O,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(se||o)&&(o=!1,x(U,X,O,L),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function u(U){return n.bindVertexArray(U)}function c(U){return n.deleteVertexArray(U)}function f(U,X,O,L){const Y=L.wireframe===!0;let se=i[X.id];se===void 0&&(se={},i[X.id]=se);const q=U.isInstancedMesh===!0?U.id:0;let G=se[q];G===void 0&&(G={},se[q]=G);let z=G[O.id];z===void 0&&(z={},G[O.id]=z);let $=z[Y];return $===void 0&&($=h(l()),z[Y]=$),$}function h(U){const X=[],O=[],L=[];for(let Y=0;Y<t;Y++)X[Y]=0,O[Y]=0,L[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:O,attributeDivisors:L,object:U,attributes:{},index:null}}function p(U,X,O,L){const Y=s.attributes,se=X.attributes;let q=0;const G=O.getAttributes();for(const z in G)if(G[z].location>=0){const re=Y[z];let fe=se[z];if(fe===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(fe=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(fe=U.instanceColor)),re===void 0||re.attribute!==fe||fe&&re.data!==fe.data)return!0;q++}return s.attributesNum!==q||s.index!==L}function g(U,X,O,L){const Y={},se=X.attributes;let q=0;const G=O.getAttributes();for(const z in G)if(G[z].location>=0){let re=se[z];re===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(re=U.instanceColor));const fe={};fe.attribute=re,re&&re.data&&(fe.data=re.data),Y[z]=fe,q++}s.attributes=Y,s.attributesNum=q,s.index=L}function _(){const U=s.newAttributes;for(let X=0,O=U.length;X<O;X++)U[X]=0}function v(U){d(U,0)}function d(U,X){const O=s.newAttributes,L=s.enabledAttributes,Y=s.attributeDivisors;O[U]=1,L[U]===0&&(n.enableVertexAttribArray(U),L[U]=1),Y[U]!==X&&(n.vertexAttribDivisor(U,X),Y[U]=X)}function m(){const U=s.newAttributes,X=s.enabledAttributes;for(let O=0,L=X.length;O<L;O++)X[O]!==U[O]&&(n.disableVertexAttribArray(O),X[O]=0)}function M(U,X,O,L,Y,se,q){q===!0?n.vertexAttribIPointer(U,X,O,Y,se):n.vertexAttribPointer(U,X,O,L,Y,se)}function x(U,X,O,L){_();const Y=L.attributes,se=O.getAttributes(),q=X.defaultAttributeValues;for(const G in se){const z=se[G];if(z.location>=0){let $=Y[G];if($===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&($=U.instanceColor)),$!==void 0){const re=$.normalized,fe=$.itemSize,Ie=e.get($);if(Ie===void 0)continue;const ae=Ie.buffer,ve=Ie.type,Ae=Ie.bytesPerElement,be=ve===n.INT||ve===n.UNSIGNED_INT||$.gpuType===Bm;if($.isInterleavedBufferAttribute){const _e=$.data,Fe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,ut=$.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ve=0;Ve<z.locationSize;Ve++)d(z.location+Ve,_e.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ve=0;Ve<z.locationSize;Ve++)v(z.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Ve=0;Ve<z.locationSize;Ve++)M(z.location+Ve,fe/z.locationSize,ve,re,Fe*Ae,(ut+fe/z.locationSize*Ve)*Ae,be)}else{if($.isInstancedBufferAttribute){for(let _e=0;_e<z.locationSize;_e++)d(z.location+_e,$.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let _e=0;_e<z.locationSize;_e++)v(z.location+_e);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let _e=0;_e<z.locationSize;_e++)M(z.location+_e,fe/z.locationSize,ve,re,fe*Ae,fe/z.locationSize*_e*Ae,be)}}else if(q!==void 0){const re=q[G];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(z.location,re);break;case 3:n.vertexAttrib3fv(z.location,re);break;case 4:n.vertexAttrib4fv(z.location,re);break;default:n.vertexAttrib1fv(z.location,re)}}}}m()}function E(){P();for(const U in i){const X=i[U];for(const O in X){const L=X[O];for(const Y in L){const se=L[Y];for(const q in se)c(se[q].object),delete se[q];delete L[Y]}}delete i[U]}}function w(U){if(i[U.id]===void 0)return;const X=i[U.id];for(const O in X){const L=X[O];for(const Y in L){const se=L[Y];for(const q in se)c(se[q].object),delete se[q];delete L[Y]}}delete i[U.id]}function y(U){for(const X in i){const O=i[X];for(const L in O){const Y=O[L];if(Y[U.id]===void 0)continue;const se=Y[U.id];for(const q in se)c(se[q].object),delete se[q];delete Y[U.id]}}}function S(U){for(const X in i){const O=i[X],L=U.isInstancedMesh===!0?U.id:0,Y=O[L];if(Y!==void 0){for(const se in Y){const q=Y[se];for(const G in q)c(q[G].object),delete q[G];delete Y[se]}delete O[L],Object.keys(O).length===0&&delete i[X]}}}function P(){b(),o=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:v,disableUnusedAttributes:m}}function zA(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let h=0;for(let p=0;p<c;p++)h+=u[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function kA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==Ti&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const S=y===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==fi&&y!==ki&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Ke("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:m,maxVaryings:M,maxFragmentUniforms:x,maxSamples:E,samples:w}}function BA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new mr,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=c(f,h,0)},this.setState=function(f,h,p){const g=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,d=n.get(f);if(!r||g===null||g.length===0||s&&!v)s?c(null):u();else{const m=s?0:i,M=m*4;let x=d.clippingState||null;l.value=x,x=c(g,h,M,p);for(let E=0;E!==M;++E)x[E]=t[E];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,h,p,g){const _=f!==null?f.length:0;let v=null;if(_!==0){if(v=l.value,g!==!0||v===null){const d=p+_*4,m=h.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<d)&&(v=new Float32Array(d));for(let M=0,x=p;M!==_;++M,x+=4)o.copy(f[M]).applyMatrix4(m,a),o.normal.toArray(v,x),v[x+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}class a0 extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new B1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ea(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:qo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:Ds});s.uniforms.tEquirect.value=t;const o=new xn(r,s),a=t.minFilter;return t.minFilter===yr&&(t.minFilter=Sn),new Ap(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const _v=256,HA=3,GA=20,ay=256,ly=16,VA=3,WA=new D,XA=new Pe;class Al{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ap(1,10,null),this._boxMesh=new xn(new ea(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=WA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(XA));const v=new Ap(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=g,e.background=_,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_v,Uw(e))}_fromTexture(e,t){e.mapping===Go||e.mapping===xl?this._setSize(e.image.length===0?_v:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=yv(e,!1,!1),i=Math.log2(e)-HA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Go||e.mapping===xl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=YA(),this._integrationMaterial=qA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ly);for(let o=0;o<=i;o++){const a=Al.lodToRoughness(o,i);if(o>i-VA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(ay*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$A());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function yv(n,e,t){return new a0(n,{minFilter:yr,generateMipmaps:e,type:Fn,colorSpace:Yc,depthBuffer:t})}function Fl(n,e,t){return new an({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:qn,blending:Ds,depthTest:!1,depthWrite:!1})}function YA(){return Fl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ay}u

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
	`)}function qA(){return Fl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ly}},`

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
	`)}function $A(){return Fl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${GA}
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
	`)}function Mv(){return Fl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sv(){return Fl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function KA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===Zh||p===Jh)if(e.has(h)){const g=e.get(h).texture;return a(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const _=new a0(g.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",u),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,g=p===Zh||p===Jh,_=p===Go||p===xl;if(g||_){let v=t.get(h);const d=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new Al(n)),v=g?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const m=h.image;return g&&m&&m.height>0||_&&m&&l(m)?(i===null&&(i=new Al(n)),v=g?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function a(h,p){return p===Zh?h.mapping=Go:p===Jh&&(h.mapping=xl),h}function l(h){let p=0;const g=6;for(let _=0;_<g;_++)h[_]!==void 0&&p++;return p===g}function u(h){const p=h.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function c(h){const p=h.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function ZA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&fc("WebGLRenderer: "+i+" extension not supported."),r}}}function JA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const _=s.get(g);_&&(e.remove(_),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function c(g){const _=g.attributes;for(const v in _)e.update(_[v],n.ARRAY_BUFFER)}function f(g){const _=g.index,v=g.attributes.position;let d=0;if(v===void 0)return;const m=_!==null?_.array.length:v.array.length/3-1,M=v.count>=65535?k1:z1,x=new M(Math.ceil(m/3)*6,1),E=x.array;if(_!==null){const y=_.array;d=_.version;for(let S=0,P=0;S<m;S+=3){const b=y[S+0],U=y[S+1],X=y[S+2];E[P++]=b,E[P++]=U,E[P++]=U,E[P++]=X,E[P++]=X,E[P++]=b}}else{d=v.version;for(let y=0,S=0;y<m;y+=3){const P=y+0,b=y+1,U=y+2;E[S++]=P,E[S++]=b,E[S++]=b,E[S++]=U,E[S++]=U,E[S++]=P}}x.version=d;const w=s.get(g);w&&e.remove(w),s.set(g,x)}function h(g){const _=s.get(g);if(_){const v=g.index;v!==null&&_.version<v.version&&f(g)}else f(g);return s.get(g)}function p(){for(const g in r){const _=r[g].deref();_!==void 0&&l(_)}}return{get:u,update:c,getWireframeAttribute:h,dispose:p}}function QA(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*o),t.update(h,i,1)}function u(f,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,f*o,p),t.update(h,i,p))}function c(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,p);let _=0;for(let v=0;v<p;v++)_+=h[v];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function jA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:wt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function e3(n,e,t){const i=new WeakMap,r=new Pt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),v===!0&&(x=3);let E=a.attributes.position.count*x,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const y=new Float32Array(E*w*4*f),S=new U1(y,E,w,f);S.type=ki,S.needsUpdate=!0;const P=x*4;for(let U=0;U<f;U++){const X=d[U],O=m[U],L=M[U],Y=E*w*4*U;for(let se=0;se<X.count;se++){const q=se*P;g===!0&&(r.fromBufferAttribute(X,se),y[Y+q+0]=r.x,y[Y+q+1]=r.y,y[Y+q+2]=r.z,y[Y+q+3]=0),_===!0&&(r.fromBufferAttribute(O,se),y[Y+q+4]=r.x,y[Y+q+5]=r.y,y[Y+q+6]=r.z,y[Y+q+7]=0),v===!0&&(r.fromBufferAttribute(L,se),y[Y+q+8]=r.x,y[Y+q+9]=r.y,y[Y+q+10]=r.z,y[Y+q+11]=L.itemSize===4?r.w:1)}}h={count:f,texture:S,size:new Se(E,w)},i.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<u.length;v++)g+=u[v];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function t3(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,f=u.geometry,h=e.get(u,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const n3={[Im]:"LINEAR_TONE_MAPPING",[Um]:"REINHARD_TONE_MAPPING",[Fm]:"CINEON_TONE_MAPPING",[vh]:"ACES_FILMIC_TONE_MAPPING",[zm]:"AGX_TONE_MAPPING",[km]:"NEUTRAL_TONE_MAPPING",[Om]:"CUSTOM_TONE_MAPPING"};function i3(n,e,t,i,r,s){const o=new zn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Lt;c.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new qe([0,2,0,0,2,0],2));const f=new ty({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new xn(c,f),p=new o0(-1,1,1,-1,0,1);let g=null,_=null,v=!1,d,m=null,M=[],x=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let y=0;y<M.length;y++){const S=M[y];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){M=E,x=M.length>0&&M[0].isRenderPass===!0;const w=o.width,y=o.height;M.length>0&&a===null&&(a=new zn(w,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new zn(w,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&M.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new Xo(w,y),s===!0&&(u.format=Zr,u.type=Vo)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<M.length;P++){const b=M[P];b.setSize&&b.setSize(w,y),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(E,w){if(v||E.toneMapping===Sr&&M.length===0)return!1;if(m=w,w!==null){const y=w.width,S=w.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return x===!1&&E.setRenderTarget(o),d=E.toneMapping,E.toneMapping=Sr,!0},this.hasRenderPass=function(){return x},this.end=function(E,w){E.toneMapping=d,v=!0;let y=o,S=a;for(let P=0;P<M.length;P++){const b=M[P];b.enabled!==!1&&(b.render(E,S,y,w),b.needsSwap!==!1&&(y=S,S=S===a?l:a))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,f.defines={},mt.getTransfer(g)===Et&&(f.defines.SRGB_TRANSFER="");const P=n3[_];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(m),E.render(h,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}const uy=new On,cy=new Xo(1,1),hy=new H1(1),fy=new U1,dy=new Vw,py=new B1,wv=[],Ev=[],Tv=new Float32Array(16),Av=new Float32Array(9),bv=new Float32Array(4);function ta(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=wv[r];if(s===void 0&&(s=new Float32Array(r),wv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yh(n,e){let t=Ev[e];t===void 0&&(t=new Int32Array(e),Ev[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function r3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function s3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function o3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function a3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function l3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(un(t,i))return;bv.set(i),n.uniformMatrix2fv(this.addr,!1,bv),cn(t,i)}}function u3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(un(t,i))return;Av.set(i),n.uniformMatrix3fv(this.addr,!1,Av),cn(t,i)}}function c3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(un(t,i))return;Tv.set(i),n.uniformMatrix4fv(this.addr,!1,Tv),cn(t,i)}}function h3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function f3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function d3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function p3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function m3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function g3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function v3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function x3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function Mh(n){return n.version===0&&(n.compareFunction=D1,n.needsUpdate=!0),n}function _3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Mh(cy):s=uy,t.setTexture2D(e||s,r)}function y3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||dy,r)}function M3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Mh(hy):s=py,t.setTextureCube(e||s,r)}function S3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||fy,r)}function w3(n){switch(n){case 5126:return r3;case 35664:return s3;case 35665:return o3;case 35666:return a3;case 35674:return l3;case 35675:return u3;case 35676:return c3;case 5124:case 35670:return h3;case 35667:case 35671:return f3;case 35668:case 35672:return d3;case 35669:case 35673:return p3;case 5125:return m3;case 36294:return g3;case 36295:return v3;case 36296:return x3;case 35678:case 36198:case 36298:case 36306:case 35682:return _3;case 35679:case 36299:case 36307:return y3;case 35680:case 36300:case 36308:case 36293:return M3;case 36289:case 36303:case 36311:case 36292:return S3}}function E3(n,e){n.uniform1fv(this.addr,e)}function T3(n,e){const t=ta(e,this.size,2);n.uniform2fv(this.addr,t)}function A3(n,e){const t=ta(e,this.size,3);n.uniform3fv(this.addr,t)}function b3(n,e){const t=ta(e,this.size,4);n.uniform4fv(this.addr,t)}function R3(n,e){const t=ta(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function C3(n,e){const t=ta(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function P3(n,e){const t=ta(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function L3(n,e){n.uniform1iv(this.addr,e)}function N3(n,e){n.uniform2iv(this.addr,e)}function D3(n,e){n.uniform3iv(this.addr,e)}function I3(n,e){n.uniform4iv(this.addr,e)}function U3(n,e){n.uniform1uiv(this.addr,e)}function F3(n,e){n.uniform2uiv(this.addr,e)}function O3(n,e){n.uniform3uiv(this.addr,e)}function z3(n,e){n.uniform4uiv(this.addr,e)}function k3(n,e,t){const i=this.cache,r=e.length,s=yh(t,r);un(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Mh(cy):o=uy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function B3(n,e,t){const i=this.cache,r=e.length,s=yh(t,r);un(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||dy,s[o])}function H3(n,e,t){const i=this.cache,r=e.length,s=yh(t,r);un(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Mh(hy):o=py;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function G3(n,e,t){const i=this.cache,r=e.length,s=yh(t,r);un(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||fy,s[o])}function V3(n){switch(n){case 5126:return E3;case 35664:return T3;case 35665:return A3;case 35666:return b3;case 35674:return R3;case 35675:return C3;case 35676:return P3;case 5124:case 35670:return L3;case 35667:case 35671:return N3;case 35668:case 35672:return D3;case 35669:case 35673:return I3;case 5125:return U3;case 36294:return F3;case 36295:return O3;case 36296:return z3;case 35678:case 36198:case 36298:case 36306:case 35682:return k3;case 35679:case 36299:case 36307:return B3;case 35680:case 36300:case 36308:case 36293:return H3;case 36289:case 36303:case 36311:case 36292:return G3}}class W3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=w3(t.type)}}class X3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V3(t.type)}}class Y3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Rf=/(\w+)(\])?(\[|\.)?/g;function Rv(n,e){n.seq.push(e),n.map[e.id]=e}function q3(n,e,t){const i=n.name,r=i.length;for(Rf.lastIndex=0;;){const s=Rf.exec(i),o=Rf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Rv(t,u===void 0?new W3(a,n,e):new X3(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Y3(a),Rv(t,f)),t=f}}}class pc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);q3(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Cv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $3=37297;let K3=0;function Z3(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Pv=new je;function J3(n){mt._getMatrix(Pv,mt.workingColorSpace,n);const e=`mat3( ${Pv.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case qc:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Lv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Z3(n.getShaderSource(e),a)}else return s}function Q3(n,e){const t=J3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const j3={[Im]:"Linear",[Um]:"Reinhard",[Fm]:"Cineon",[vh]:"ACESFilmic",[zm]:"AgX",[km]:"Neutral",[Om]:"Custom"};function eb(n,e){const t=j3[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Nu=new D;function tb(){mt.getLuminanceCoefficients(Nu);const n=Nu.x.toFixed(4),e=Nu.y.toFixed(4),t=Nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function ib(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ua(n){return n!==""}function Nv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function bp(n){return n.replace(sb,ob)}function ob(n,e){const t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bp(t)}const ab=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iv(n){return n.replace(ab,lb)}function lb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Uv(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const ub={[ac]:"SHADOWMAP_TYPE_PCF",[Da]:"SHADOWMAP_TYPE_VSM"};function cb(n){return ub[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const hb={[xl]:"ENVMAP_MODE_REFRACTION"};function fb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const db={[gh]:"ENVMAP_BLENDING_MULTIPLY",[xw]:"ENVMAP_BLENDING_MIX",[_w]:"ENVMAP_BLENDING_ADD"};function pb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":db[n.combine]||"ENVMAP_BLENDING_NONE"}function mb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=cb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=fb(t),f=pb(t),h=nb(t),p=ib(s),g=r.createProgram();let _,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ua).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ua).join(`
`),v.length>0&&(v+=`
`)):(_=[Uv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),v=[Uv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sr?"#define TONE_MAPPING":"",t.toneMapping!==Sr?rt.tonemapping_pars_fragment:"",t.toneMapping!==Sr?eb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Q3("linearToOutputTexel",t.outputColorSpace),tb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ua).join(`
`)),o=bp(o),o=Nv(o,t),o=Dv(o,t),a=bp(a),a=Nv(a,t),a=Dv(a,t),o=Iv(o),a=Iv(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===Dg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=d+_+o,M=d+v+a,x=Cv(r,r.VERTEX_SHADER,m),E=Cv(r,r.FRAGMENT_SHADER,M);r.attachShader(g,x),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(b){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(g)||"",X=r.getShaderInfoLog(x)||"",O=r.getShaderInfoLog(E)||"",L=U.trim(),Y=X.trim(),se=O.trim();let q=!0,G=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,x,E);else{const z=Lv(r,x,"vertex"),$=Lv(r,E,"fragment");wt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+z+`
`+$)}else L!==""?Ke("WebGLProgram: Program Info Log:",L):(Y===""||se==="")&&(G=!1);G&&(b.diagnostics={runnable:q,programLog:L,vertexShader:{log:Y,prefix:_},fragmentShader:{log:se,prefix:v}})}r.deleteShader(x),r.deleteShader(E),y=new pc(r,g),S=rb(r,g)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(g,$3)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=K3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=E,this}let gb=0;class vb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new xb(e),t.set(e,i)),i}}class xb{constructor(e){this.id=gb++,this.code=e,this.usedTimes=0}}function _b(n){return n===Gs||n===Wc||n===Xc}function yb(n,e,t,i,r,s){const o=new F1,a=new vb,l=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,S,P,b,U,X){const O=b.fog,L=U.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?b.environment:null,se=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,q=e.get(y.envMap||Y,se),G=h[y.type];let z=i.precision;y.precision!==null&&(z=i.getMaxPrecision(y.precision),z!==y.precision&&Ke("WebGLProgram.getParameters:",y.precision,"not supported, using",z,"instead."));const $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,re=$!==void 0?$.length:0;let fe=0;L.morphAttributes.position!==void 0&&(fe=1),L.morphAttributes.normal!==void 0&&(fe=2),L.morphAttributes.color!==void 0&&(fe=3);let Ie,ae,ve,Ae;if(G){const Me=Ki[G];Ie=Me.vertexShader,ae=Me.fragmentShader}else{Ie=y.vertexShader,ae=y.fragmentShader;const Me=a.getVertexShaderStage(y),Xe=a.getFragmentShaderStage(y);a.update(y,Me,Xe),ve=Me.id,Ae=Xe.id}const be=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Fe=U.isInstancedMesh===!0,ut=U.isBatchedMesh===!0,Ve=!!y.map,nt=!!y.matcap,Qe=!!q,$e=Qe&&q.isPMREMTexture===!0,St=!!y.aoMap,vt=!!y.lightMap,Ze=!!y.bumpMap&&y.wireframe===!1,dt=!!y.normalMap,Zt=!!y.displacementMap,Rt=!!y.emissiveMap,Nt=!!y.metalnessMap,Dt=!!y.roughnessMap,It=y.anisotropy>0,W=y.clearcoat>0,At=y.diffuseRoughness>0,et=y.dispersion>0,gt=y.retroreflectivity>0,Ee=y.iridescence>0,Je=y.sheen>0,De=y.transmission>0,He=It&&!!y.anisotropyMap,R=W&&!!y.clearcoatMap,T=W&&!!y.clearcoatNormalMap,j=W&&!!y.clearcoatRoughnessMap,N=At&&!!y.diffuseRoughnessMap,k=Ee&&!!y.iridescenceMap,ee=Ee&&!!y.iridescenceThicknessMap,le=Je&&!!y.sheenColorMap,B=Je&&!!y.sheenRoughnessMap,V=!!y.specularMap,ue=!!y.specularColorMap,C=!!y.specularIntensityMap,te=De&&!!y.transmissionMap,Z=De&&!!y.thicknessMap,pe=!!y.gradientMap,xe=!!y.alphaMap,F=y.alphaTest>0,J=!!y.alphaHash,ce=!!y.extensions;let K=Sr;y.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(K=n.toneMapping);const de=$e?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Te={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:Ie,fragmentShader:ae,defines:y.defines,customVertexShaderID:ve,customFragmentShaderID:Ae,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:z,batching:ut,batchingColor:ut&&U._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&U.instanceColor!==null,instancingMorph:Fe&&U.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ve,matcap:nt,envMap:Qe,envMapMode:Qe&&q.mapping,envMapPMREM:$e,envMapMaxLod:$e?de.length-1:null,envMapSize:$e?de[0].width:null,aoMap:St,lightMap:vt,bumpMap:Ze,normalMap:dt,displacementMap:Zt,emissiveMap:Rt,normalMapObjectSpace:dt&&y.normalMapType===Sw,normalMapTangentSpace:dt&&y.normalMapType===Wo,packedNormalMap:dt&&y.normalMapType===Wo&&_b(y.normalMap.format),metalnessMap:Nt,roughnessMap:Dt,anisotropy:It,anisotropyMap:He,clearcoat:W,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:At,diffuseRoughnessMap:N,dispersion:et,retroreflection:gt,iridescence:Ee,iridescenceMap:k,iridescenceThicknessMap:ee,sheen:Je,sheenColorMap:le,sheenRoughnessMap:B,specularMap:V,specularColorMap:ue,specularIntensityMap:C,transmission:De,transmissionMap:te,thicknessMap:Z,gradientMap:pe,opaque:y.transparent===!1&&y.blending===qa&&y.alphaToCoverage===!1,alphaMap:xe,alphaTest:F,alphaHash:J,combine:y.combine,mapUv:Ve&&p(y.map.channel),aoMapUv:St&&p(y.aoMap.channel),lightMapUv:vt&&p(y.lightMap.channel),bumpMapUv:Ze&&p(y.bumpMap.channel),normalMapUv:dt&&p(y.normalMap.channel),displacementMapUv:Zt&&p(y.displacementMap.channel),emissiveMapUv:Rt&&p(y.emissiveMap.channel),metalnessMapUv:Nt&&p(y.metalnessMap.channel),roughnessMapUv:Dt&&p(y.roughnessMap.channel),anisotropyMapUv:He&&p(y.anisotropyMap.channel),clearcoatMapUv:R&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:N&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:k&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:le&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:B&&p(y.sheenRoughnessMap.channel),specularMapUv:V&&p(y.specularMap.channel),specularColorMapUv:ue&&p(y.specularColorMap.channel),specularIntensityMapUv:C&&p(y.specularIntensityMap.channel),transmissionMapUv:te&&p(y.transmissionMap.channel),thicknessMapUv:Z&&p(y.thicknessMap.channel),alphaMapUv:xe&&p(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(dt||It),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(Ve||xe),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&dt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:fe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:X.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:Ve&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:Rt&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ei,flipSided:y.side===qn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ce&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&y.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function _(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(v(S,y),d(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function d(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function m(y){const S=h[y.type];let P;if(S){const b=Ki[S];P=Tl.clone(b.uniforms)}else P=y.uniforms;return P}function M(y,S){let P=c.get(S);return P!==void 0?++P.usedTimes:(P=new mb(n,S,y,r),u.push(P),c.set(S,P)),P}function x(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),c.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:m,acquireProgram:M,releaseProgram:x,releaseShaderCache:E,programs:u,dispose:w}}function Mb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Sb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Fv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ov(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,g,_,v,d){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:p,material:g,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:v,group:d},n[e]=m):(m.id=h.id,m.object=h,m.geometry=p,m.material=g,m.materialVariant=o(h),m.groupOrder=_,m.renderOrder=h.renderOrder,m.z=v,m.group=d),e++,m}function l(h,p,g,_,v,d,m){m.reversedDepth===!0&&(v=-v);const M=a(h,p,g,_,v,d);g.transmission>0?i.push(M):g.transparent===!0?r.push(M):t.push(M)}function u(h,p,g,_,v,d){const m=a(h,p,g,_,v,d);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,p){t.length>1&&t.sort(h||Sb),i.length>1&&i.sort(p||Fv),r.length>1&&r.sort(p||Fv)}function f(){for(let h=e,p=n.length;h<p;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:f,sort:c}}function wb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Ov,n.set(i,[o])):r>=s.length?(o=new Ov,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Eb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Pe};break;case"SpotLight":t={position:new D,direction:new D,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Tb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ab=0;function bb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Rb(n){const e=new Eb,t=Tb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new D);const r=new D,s=new ot,o=new ot;function a(u){let c=0,f=0,h=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let p=0,g=0,_=0,v=0,d=0,m=0,M=0,x=0,E=0,w=0,y=0,S=0,P=0,b=0;u.sort(bb);for(let X=0,O=u.length;X<O;X++){const L=u[X],Y=L.color,se=L.intensity,q=L.distance;let G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Gs?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=Y.r*se,f+=Y.g*se,h+=Y.b*se;else if(L.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(L.sh.coefficients[z],se);b++}else if(L.isSunLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=re,i.sunShadowMap[g]=G;const fe=$.getViewportCount();for(let Ie=0;Ie<fe;Ie++)i.sunShadowMatrix[_+Ie]=$.getMatrix(Ie),i.sunShadowCascade[_+Ie]=$._cascadeData[Ie];_+=fe,g++}i.sun[p]=z,p++}else if(L.isDirectionalLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,i.directionalShadow[v]=re,i.directionalShadowMap[v]=G,i.directionalShadowMatrix[v]=L.shadow.matrix,E++}i.directional[v]=z,v++}else if(L.isSpotLight){const z=e.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(Y).multiplyScalar(se),z.distance=q,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,i.spot[m]=z;const $=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,$.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[m]=$.matrix,L.castShadow){const re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,i.spotShadow[m]=re,i.spotShadowMap[m]=G,y++}m++}else if(L.isRectAreaLight){const z=e.get(L);z.color.copy(Y).multiplyScalar(se),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=z,M++}else if(L.isPointLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){const $=L.shadow,re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,re.shadowCameraNear=$.camera.near,re.shadowCameraFar=$.camera.far,i.pointShadow[d]=re,i.pointShadowMap[d]=G,i.pointShadowMatrix[d]=L.shadow.matrix,w++}i.point[d]=z,d++}else if(L.isHemisphereLight){const z=e.get(L);z.skyColor.copy(L.color).multiplyScalar(se),z.groundColor.copy(L.groundColor).multiplyScalar(se),i.hemi[x]=z,x++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=h;const U=i.hash;(U.sunLength!==p||U.directionalLength!==v||U.pointLength!==d||U.spotLength!==m||U.rectAreaLength!==M||U.hemiLength!==x||U.numSunShadows!==g||U.numDirectionalShadows!==E||U.numPointShadows!==w||U.numSpotShadows!==y||U.numSpotMaps!==S||U.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=v,i.spot.length=m,i.rectArea.length=M,i.point.length=d,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=b,U.sunLength=p,U.directionalLength=v,U.pointLength=d,U.spotLength=m,U.rectAreaLength=M,U.hemiLength=x,U.numSunShadows=g,U.numDirectionalShadows=E,U.numPointShadows=w,U.numSpotShadows=y,U.numSpotMaps=S,U.numLightProbes=b,i.version=Ab++)}function l(u,c){let f=0,h=0,p=0,g=0,_=0,v=0;const d=c.matrixWorldInverse;for(let m=0,M=u.length;m<M;m++){const x=u[m];if(x.isSunLight){const E=i.sun[f];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(d),f++}else if(x.isDirectionalLight){const E=i.directional[h];E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),h++}else if(x.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),g++}else if(x.isRectAreaLight){const E=i.rectArea[_];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(d),o.identity(),s.copy(x.matrixWorld),s.premultiply(d),o.extractRotation(s),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function zv(n){const e=new Rb(n),t=[],i=[],r=[];function s(f){c.camera=f,t.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function u(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Cb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new zv(n),e.set(r,[a])):s>=o.length?(a=new zv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lb=`uniform sampler2D shadow_pass;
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
}`,Nb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Db=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],kv=new ot,Ma=new D,Cf=new D;function Ib(n,e,t){let i=new Ml;const r=new Se,s=new Se,o=new Pt,a=new qE,l=new $E,u={},c=t.maxTextureSize,f={[us]:qn,[qn]:us,[ei]:ei},h=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Pb,fragmentShader:Lb}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Lt;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new xn(g,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ac;let d=this.type;this.render=function(w,y,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===M1&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ac);const P=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Ds),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const O=d!==this.type;O&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(Y=>Y.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,Y=w.length;L<Y;L++){const se=w[L],q=se.shadow;if(q===void 0){Ke("WebGLShadowMap:",se,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);const G=q.getFrameExtents();r.multiply(G),s.copy(q.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/G.x),r.x=s.x*G.x,q.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/G.y),r.y=s.y*G.y,q.mapSize.y=s.y));const z=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=z,q.map===null||O===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Da){if(se.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new zn(r.x,r.y,{format:Gs,type:Fn,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),q.map.texture.name=se.name+".shadowMap",q.map.depthTexture=new Xo(r.x,r.y,ki),q.map.depthTexture.name=se.name+".shadowMapDepth",q.map.depthTexture.format=cs,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Mn,q.map.depthTexture.magFilter=Mn}else se.isPointLight?(q.map=new a0(r.x),q.map.depthTexture=new H1(r.x,er)):(q.map=new zn(r.x,r.y),q.map.depthTexture=new Xo(r.x,r.y,er)),q.map.depthTexture.name=se.name+".shadowMap",q.map.depthTexture.format=cs,this.type===ac?(q.map.depthTexture.compareFunction=z?N1:L1,q.map.depthTexture.minFilter=Sn,q.map.depthTexture.magFilter=Sn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Mn,q.map.depthTexture.magFilter=Mn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);const $=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();se.isPointLight!==!0&&q.updateMatrices(se,S);const re=q.camera.layers.mask&4294967294?q.camera.layers:S.layers;for(let fe=0;fe<$;fe++){const Ie=q.getCamera(fe);if(se.isPointLight){const ae=q.camera,ve=q.matrix,Ae=se.distance||ae.far;Ae!==ae.far&&(ae.far=Ae,ae.updateProjectionMatrix()),Ma.setFromMatrixPosition(se.matrixWorld),ae.position.copy(Ma),Cf.copy(ae.position),Cf.add(Nb[fe]),ae.up.copy(Db[fe]),ae.lookAt(Cf),ae.updateMatrixWorld(),ve.makeTranslation(-Ma.x,-Ma.y,-Ma.z),kv.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),q._frustum.setFromProjectionMatrix(kv,ae.coordinateSystem,ae.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,fe),n.clear();else{fe===0&&(n.setRenderTarget(q.map),n.clear());const ae=q.getViewport(fe);o.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),X.viewport(o)}i=q.getFrustum(fe),x(y,S,Ie,se,re,this.type)}q.isPointLightShadow!==!0&&this.type===Da&&m(q,S),q.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(P,b,U)};function m(w,y){const S=e.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new zn(r.x,r.y,{format:Gs,type:Fn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,S,h,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,S,p,_,null)}function M(w,y,S,P){let b=null;const U=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)b=U;else if(b=S.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const X=b.uuid,O=y.uuid;let L=u[X];L===void 0&&(L={},u[X]=L);let Y=L[O];Y===void 0&&(Y=b.clone(),L[O]=Y,y.addEventListener("dispose",E)),b=Y}if(b.visible=y.visible,b.wireframe=y.wireframe,P===Da?b.side=y.shadowSide!==null?y.shadowSide:y.side:b.side=y.shadowSide!==null?y.shadowSide:f[y.side],b.alphaMap=y.alphaMap,b.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,b.map=y.map,b.clipShadows=y.clipShadows,b.clippingPlanes=y.clippingPlanes,b.clipIntersection=y.clipIntersection,b.displacementMap=y.displacementMap,b.displacementScale=y.displacementScale,b.displacementBias=y.displacementBias,b.wireframeLinewidth=y.wireframeLinewidth,b.linewidth=y.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const X=n.properties.get(b);X.light=S}return b}function x(w,y,S,P,b,U){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Da)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const L=e.update(w),Y=w.material;if(Array.isArray(Y)){const se=L.groups;for(let q=0,G=se.length;q<G;q++){const z=se[q],$=Y[z.materialIndex];if($&&$.visible){const re=M(w,$,P,U);w.onBeforeShadow(n,w,y,S,L,re,z),n.renderBufferDirect(S,null,L,re,w,z),w.onAfterShadow(n,w,y,S,L,re,z)}}}else if(Y.visible){const se=M(w,Y,P,U);w.onBeforeShadow(n,w,y,S,L,se,null),n.renderBufferDirect(S,null,L,se,w,null),w.onAfterShadow(n,w,y,S,L,se,null)}}const O=w.children;for(let L=0,Y=O.length;L<Y;L++)x(O[L],y,S,P,b,U)}function E(w){w.target.removeEventListener("dispose",E);for(const S in u){const P=u[S],b=w.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}function Ub(n,e){function t(){let C=!1;const te=new Pt;let Z=null;const pe=new Pt(0,0,0,0);return{setMask:function(xe){Z!==xe&&!C&&(n.colorMask(xe,xe,xe,xe),Z=xe)},setLocked:function(xe){C=xe},setClear:function(xe,F,J,ce,K){K===!0&&(xe*=ce,F*=ce,J*=ce),te.set(xe,F,J,ce),pe.equals(te)===!1&&(n.clearColor(xe,F,J,ce),pe.copy(te))},reset:function(){C=!1,Z=null,pe.set(-1,0,0,0)}}}function i(){let C=!1,te=!1,Z=null,pe=null,xe=null;return{setReversed:function(F){if(te!==F){const J=e.get("EXT_clip_control");F?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),te=F;const ce=xe;xe=null,this.setClear(ce)}},getReversed:function(){return te},setTest:function(F){F?_e(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(F){Z!==F&&!C&&(n.depthMask(F),Z=F)},setFunc:function(F){if(te&&(F=Dw[F]),pe!==F){switch(F){case Fd:n.depthFunc(n.NEVER);break;case Od:n.depthFunc(n.ALWAYS);break;case zd:n.depthFunc(n.LESS);break;case vl:n.depthFunc(n.LEQUAL);break;case kd:n.depthFunc(n.EQUAL);break;case Bd:n.depthFunc(n.GEQUAL);break;case Hd:n.depthFunc(n.GREATER);break;case Gd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=F}},setLocked:function(F){C=F},setClear:function(F){xe!==F&&(xe=F,te&&(F=1-F),n.clearDepth(F))},reset:function(){C=!1,Z=null,pe=null,xe=null,te=!1}}}function r(){let C=!1,te=null,Z=null,pe=null,xe=null,F=null,J=null,ce=null,K=null;return{setTest:function(de){C||(de?_e(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(de){te!==de&&!C&&(n.stencilMask(de),te=de)},setFunc:function(de,Te,Me){(Z!==de||pe!==Te||xe!==Me)&&(n.stencilFunc(de,Te,Me),Z=de,pe=Te,xe=Me)},setOp:function(de,Te,Me){(F!==de||J!==Te||ce!==Me)&&(n.stencilOp(de,Te,Me),F=de,J=Te,ce=Me)},setLocked:function(de){C=de},setClear:function(de){K!==de&&(n.clearStencil(de),K=de)},reset:function(){C=!1,te=null,Z=null,pe=null,xe=null,F=null,J=null,ce=null,K=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},f={},h={},p=new WeakMap,g=[],_=null,v=!1,d=null,m=null,M=null,x=null,E=null,w=null,y=null,S=new Pe(0,0,0),P=0,b=!1,U=null,X=null,O=null,L=null,Y=null;const se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,G=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),q=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),q=G>=2);let $=null,re={};const fe=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),ae=new Pt().fromArray(fe),ve=new Pt().fromArray(Ie);function Ae(C,te,Z,pe){const xe=new Uint8Array(4),F=n.createTexture();n.bindTexture(C,F),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<Z;J++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(te+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return F}const be={};be[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(n.DEPTH_TEST),o.setFunc(vl),Ze(!1),dt(Pg),_e(n.CULL_FACE),St(Ds);function _e(C){c[C]!==!0&&(n.enable(C),c[C]=!0)}function Fe(C){c[C]!==!1&&(n.disable(C),c[C]=!1)}function ut(C,te){return h[C]!==te?(n.bindFramebuffer(C,te),h[C]=te,C===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=te),C===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Ve(C,te){let Z=g,pe=!1;if(C){Z=p.get(te),Z===void 0&&(Z=[],p.set(te,Z));const xe=C.textures;if(Z.length!==xe.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let F=0,J=xe.length;F<J;F++)Z[F]=n.COLOR_ATTACHMENT0+F;Z.length=xe.length,pe=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,pe=!0);pe&&n.drawBuffers(Z)}function nt(C){return _!==C?(n.useProgram(C),_=C,!0):!1}const Qe={[mo]:n.FUNC_ADD,[tw]:n.FUNC_SUBTRACT,[nw]:n.FUNC_REVERSE_SUBTRACT};Qe[iw]=n.MIN,Qe[rw]=n.MAX;const $e={[sw]:n.ZERO,[ow]:n.ONE,[aw]:n.SRC_COLOR,[S1]:n.SRC_ALPHA,[dw]:n.SRC_ALPHA_SATURATE,[hw]:n.DST_COLOR,[uw]:n.DST_ALPHA,[lw]:n.ONE_MINUS_SRC_COLOR,[w1]:n.ONE_MINUS_SRC_ALPHA,[fw]:n.ONE_MINUS_DST_COLOR,[cw]:n.ONE_MINUS_DST_ALPHA,[pw]:n.CONSTANT_COLOR,[mw]:n.ONE_MINUS_CONSTANT_COLOR,[gw]:n.CONSTANT_ALPHA,[vw]:n.ONE_MINUS_CONSTANT_ALPHA};function St(C,te,Z,pe,xe,F,J,ce,K,de){if(C===Ds){v===!0&&(Fe(n.BLEND),v=!1);return}if(v===!1&&(_e(n.BLEND),v=!0),C!==ew){if(C!==d||de!==b){if((m!==mo||E!==mo)&&(n.blendEquation(n.FUNC_ADD),m=mo,E=mo),de)switch(C){case qa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gl:n.blendFunc(n.ONE,n.ONE);break;case Lg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ng:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:wt("WebGLState: Invalid blending: ",C);break}else switch(C){case qa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Lg:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ng:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",C);break}M=null,x=null,w=null,y=null,S.set(0,0,0),P=0,d=C,b=de}return}xe=xe||te,F=F||Z,J=J||pe,(te!==m||xe!==E)&&(n.blendEquationSeparate(Qe[te],Qe[xe]),m=te,E=xe),(Z!==M||pe!==x||F!==w||J!==y)&&(n.blendFuncSeparate($e[Z],$e[pe],$e[F],$e[J]),M=Z,x=pe,w=F,y=J),(ce.equals(S)===!1||K!==P)&&(n.blendColor(ce.r,ce.g,ce.b,K),S.copy(ce),P=K),d=C,b=!1}function vt(C,te){C.side===ei?Fe(n.CULL_FACE):_e(n.CULL_FACE);let Z=C.side===qn;te&&(Z=!Z),Ze(Z),C.blending===qa&&C.transparent===!1?St(Ds):St(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),s.setMask(C.colorWrite);const pe=C.stencilWrite;a.setTest(pe),pe&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Rt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(C){U!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),U=C)}function dt(C){C!==QS?(_e(n.CULL_FACE),C!==X&&(C===Pg?n.cullFace(n.BACK):C===jS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),X=C}function Zt(C){C!==O&&(q&&n.lineWidth(C),O=C)}function Rt(C,te,Z){C?(_e(n.POLYGON_OFFSET_FILL),(L!==te||Y!==Z)&&(L=te,Y=Z,o.getReversed()&&(te=-te,Z=-Z),n.polygonOffset(te,Z))):Fe(n.POLYGON_OFFSET_FILL)}function Nt(C){C?_e(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function Dt(C){C===void 0&&(C=n.TEXTURE0+se-1),$!==C&&(n.activeTexture(C),$=C)}function It(C,te,Z){Z===void 0&&($===null?Z=n.TEXTURE0+se-1:Z=$);let pe=re[Z];pe===void 0&&(pe={type:void 0,texture:void 0},re[Z]=pe),(pe.type!==C||pe.texture!==te)&&($!==Z&&(n.activeTexture(Z),$=Z),n.bindTexture(C,te||be[C]),pe.type=C,pe.texture=te)}function W(){const C=re[$];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function At(){try{n.compressedTexImage2D(...arguments)}catch(C){wt("WebGLState:",C)}}function et(){try{n.compressedTexImage3D(...arguments)}catch(C){wt("WebGLState:",C)}}function gt(){try{n.texSubImage2D(...arguments)}catch(C){wt("WebGLState:",C)}}function Ee(){try{n.texSubImage3D(...arguments)}catch(C){wt("WebGLState:",C)}}function Je(){try{n.compressedTexSubImage2D(...arguments)}catch(C){wt("WebGLState:",C)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(C){wt("WebGLState:",C)}}function He(){try{n.texStorage2D(...arguments)}catch(C){wt("WebGLState:",C)}}function R(){try{n.texStorage3D(...arguments)}catch(C){wt("WebGLState:",C)}}function T(){try{n.texImage2D(...arguments)}catch(C){wt("WebGLState:",C)}}function j(){try{n.texImage3D(...arguments)}catch(C){wt("WebGLState:",C)}}function N(C){return f[C]!==void 0?f[C]:n.getParameter(C)}function k(C,te){f[C]!==te&&(n.pixelStorei(C,te),f[C]=te)}function ee(C){ae.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),ae.copy(C))}function le(C){ve.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ve.copy(C))}function B(C,te){let Z=u.get(te);Z===void 0&&(Z=new WeakMap,u.set(te,Z));let pe=Z.get(C);pe===void 0&&(pe=n.getUniformBlockIndex(te,C.name),n.uniformBlockBinding(te,pe,pe),Z.set(C,pe))}function V(C,te,Z){const xe=u.get(te).get(C);l[xe]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,Z),l[xe]=Z)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},$=null,re={},h={},l={},p=new WeakMap,g=[],_=null,v=!1,d=null,m=null,M=null,x=null,E=null,w=null,y=null,S=new Pe(0,0,0),P=0,b=!1,U=null,X=null,O=null,L=null,Y=null,ae.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:_e,disable:Fe,bindFramebuffer:ut,drawBuffers:Ve,useProgram:nt,setBlending:St,setMaterial:vt,setFlipSided:Ze,setCullFace:dt,setLineWidth:Zt,setPolygonOffset:Rt,setScissorTest:Nt,activeTexture:Dt,bindTexture:It,unbindTexture:W,compressedTexImage2D:At,compressedTexImage3D:et,texImage2D:T,texImage3D:j,pixelStorei:k,getParameter:N,updateUBOMapping:B,uniformBlockBinding:V,texStorage2D:He,texStorage3D:R,texSubImage2D:gt,texSubImage3D:Ee,compressedTexSubImage2D:Je,compressedTexSubImage3D:De,scissor:ee,viewport:le,reset:ue}}function Fb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Se,c=new WeakMap,f=new Set;let h;const p=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,T){return v?new OffscreenCanvas(R,T):$c("canvas")}function m(R,T,j){let N=1;const k=He(R);if((k.width>j||k.height>j)&&(N=j/Math.max(k.width,k.height)),N<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ee=Math.floor(N*k.width),le=Math.floor(N*k.height);h===void 0&&(h=d(ee,le));const B=T?d(ee,le):h;return B.width=ee,B.height=le,B.getContext("2d").drawImage(R,0,0,ee,le),Ke("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+ee+"x"+le+")."),B}else return"data"in R&&Ke("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),R;return R}function M(R){return R.generateMipmaps}function x(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,T,j,N,k,ee=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let le;N&&(le=e.get("EXT_texture_norm16"),le||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=T;if(T===n.RED&&(j===n.FLOAT&&(B=n.R32F),j===n.HALF_FLOAT&&(B=n.R16F),j===n.UNSIGNED_BYTE&&(B=n.R8),j===n.UNSIGNED_SHORT&&le&&(B=le.R16_EXT),j===n.SHORT&&le&&(B=le.R16_SNORM_EXT)),T===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(B=n.R8UI),j===n.UNSIGNED_SHORT&&(B=n.R16UI),j===n.UNSIGNED_INT&&(B=n.R32UI),j===n.BYTE&&(B=n.R8I),j===n.SHORT&&(B=n.R16I),j===n.INT&&(B=n.R32I)),T===n.RG&&(j===n.FLOAT&&(B=n.RG32F),j===n.HALF_FLOAT&&(B=n.RG16F),j===n.UNSIGNED_BYTE&&(B=n.RG8),j===n.UNSIGNED_SHORT&&le&&(B=le.RG16_EXT),j===n.SHORT&&le&&(B=le.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(B=n.RG8UI),j===n.UNSIGNED_SHORT&&(B=n.RG16UI),j===n.UNSIGNED_INT&&(B=n.RG32UI),j===n.BYTE&&(B=n.RG8I),j===n.SHORT&&(B=n.RG16I),j===n.INT&&(B=n.RG32I)),T===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(B=n.RGB8UI),j===n.UNSIGNED_SHORT&&(B=n.RGB16UI),j===n.UNSIGNED_INT&&(B=n.RGB32UI),j===n.BYTE&&(B=n.RGB8I),j===n.SHORT&&(B=n.RGB16I),j===n.INT&&(B=n.RGB32I)),T===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(B=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(B=n.RGBA16UI),j===n.UNSIGNED_INT&&(B=n.RGBA32UI),j===n.BYTE&&(B=n.RGBA8I),j===n.SHORT&&(B=n.RGBA16I),j===n.INT&&(B=n.RGBA32I)),T===n.RGB&&(j===n.UNSIGNED_SHORT&&le&&(B=le.RGB16_EXT),j===n.SHORT&&le&&(B=le.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(B=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(B=n.R11F_G11F_B10F)),T===n.RGBA){const V=ee?qc:mt.getTransfer(k);j===n.FLOAT&&(B=n.RGBA32F),j===n.HALF_FLOAT&&(B=n.RGBA16F),j===n.UNSIGNED_BYTE&&(B=V===Et?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&le&&(B=le.RGBA16_EXT),j===n.SHORT&&le&&(B=le.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(B=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(B=n.RGB5_A1)}return(B===n.R16F||B===n.R32F||B===n.RG16F||B===n.RG32F||B===n.RGBA16F||B===n.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function y(R,T){let j;return R?T===null||T===er||T===Vo?j=n.DEPTH24_STENCIL8:T===ki?j=n.DEPTH32F_STENCIL8:T===_l&&(j=n.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===er||T===Vo?j=n.DEPTH_COMPONENT24:T===ki?j=n.DEPTH_COMPONENT32F:T===_l&&(j=n.DEPTH_COMPONENT16),j}function S(R,T){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Mn&&R.minFilter!==Sn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function P(R){const T=new WeakRef(R);i.get(R).__ref=T,g.add(T),_.register(R,T,T)}function b(R){const T=i.get(R).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function U(R){O(R.target)}function X(R){L(R.target)}function O(R){R.removeEventListener("dispose",U),b(R),se(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&f.delete(R)}function L(R){R.removeEventListener("dispose",X),b(R),G(R)}function Y(){for(const R of g){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):O(T))}g.clear(),f.clear()}function se(R){const T=i.get(R);if(T.__webglInit===void 0)return;const j=R.source,N=p.get(j);if(N){const k=N[T.__cacheKey];k.usedTimes--,k.usedTimes===0&&q(R),Object.keys(N).length===0&&p.delete(j)}i.remove(R)}function q(R){const T=i.get(R);n.deleteTexture(T.__webglTexture);const j=R.source,N=p.get(j);delete N[T.__cacheKey],o.memory.textures--}function G(R){const T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const j=R.depthTexture;if(j&&j.renderTarget===R&&O(j),R.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(T.__webglFramebuffer[k]))for(let ee=0;ee<T.__webglFramebuffer[k].length;ee++)n.deleteFramebuffer(T.__webglFramebuffer[k][ee]);else n.deleteFramebuffer(T.__webglFramebuffer[k]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[k])}else{if(Array.isArray(T.__webglFramebuffer))for(let k=0;k<T.__webglFramebuffer.length;k++)n.deleteFramebuffer(T.__webglFramebuffer[k]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let k=0;k<T.__webglColorRenderbuffer.length;k++)T.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[k]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const N=R.textures;for(let k=0,ee=N.length;k<ee;k++){const le=i.get(N[k]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),o.memory.textures--),i.remove(N[k])}i.remove(R)}let z=0;function $(){z=0}function re(){return z}function fe(R){z=R}function Ie(){const R=z;return R>=r.maxTextures&&Ke("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,R}function ae(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ve(R,T){const j=i.get(R);if(R.isVideoTexture&&Je(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&j.__version!==R.version){const N=R.image;if(N===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(j,R,T);return}}else R.isExternalTexture&&(j.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+T)}function Ae(R,T){const j=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){vt(j,R,T);return}else R.isExternalTexture&&(j.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+T)}function be(R,T){const j=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){vt(j,R,T);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+T)}function _e(R,T){const j=i.get(R);if(R.version>0&&j.__version!==R.version){Ze(j,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+T)}const Fe={[Hs]:n.REPEAT,[_r]:n.CLAMP_TO_EDGE,[Vd]:n.MIRRORED_REPEAT},ut={[Mn]:n.NEAREST,[yw]:n.NEAREST_MIPMAP_NEAREST,[ru]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[Qh]:n.LINEAR_MIPMAP_NEAREST,[yr]:n.LINEAR_MIPMAP_LINEAR},Ve={[Ew]:n.NEVER,[D1]:n.ALWAYS,[Tw]:n.LESS,[L1]:n.LEQUAL,[Aw]:n.EQUAL,[N1]:n.GEQUAL,[bw]:n.GREATER,[Rw]:n.NOTEQUAL};function nt(R,T){if(T.type===ki&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Sn||T.magFilter===Qh||T.magFilter===ru||T.magFilter===yr||T.minFilter===Sn||T.minFilter===Qh||T.minFilter===ru||T.minFilter===yr)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Fe[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Fe[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Fe[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ut[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ut[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ve[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Mn||T.minFilter!==ru&&T.minFilter!==yr||T.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Qe(R,T){let j=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",U),P(T));const N=T.source;let k=p.get(N);k===void 0&&(k={},p.set(N,k));const ee=ae(T);if(ee!==R.__cacheKey){k[ee]===void 0&&(k[ee]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),k[ee].usedTimes++;const le=k[R.__cacheKey];le!==void 0&&(k[R.__cacheKey].usedTimes--,le.usedTimes===0&&q(T)),R.__cacheKey=ee,R.__webglTexture=k[ee].texture}return j}function $e(R,T,j){return Math.floor(Math.floor(R/j)/T)}function St(R,T,j,N){const ee=R.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,j,N,T.data);else{ee.sort((C,te)=>C.start-te.start);let le=0;for(let C=1;C<ee.length;C++){const te=ee[le],Z=ee[C],pe=te.start+te.count,xe=$e(Z.start,T.width,4),F=$e(te.start,T.width,4);Z.start<=pe+1&&xe===F&&$e(Z.start+Z.count-1,T.width,4)===xe?te.count=Math.max(te.count,Z.start+Z.count-te.start):(++le,ee[le]=Z)}ee.length=le+1;const B=t.getParameter(n.UNPACK_ROW_LENGTH),V=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let C=0,te=ee.length;C<te;C++){const Z=ee[C],pe=Math.floor(Z.start/4),xe=Math.ceil(Z.count/4),F=pe%T.width,J=Math.floor(pe/T.width),ce=xe,K=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,F),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,F,J,ce,K,j,N,T.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,B),t.pixelStorei(n.UNPACK_SKIP_PIXELS,V),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function vt(R,T,j){let N=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(N=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(N=n.TEXTURE_3D);const k=Qe(R,T),ee=T.source;t.bindTexture(N,R.__webglTexture,n.TEXTURE0+j);const le=i.get(ee);if(ee.version!==le.__version||k===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const K=mt.getPrimaries(mt.workingColorSpace),de=T.colorSpace===Xr?null:mt.getPrimaries(T.colorSpace),Te=T.colorSpace===Xr||K===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let V=m(T.image,!1,r.maxTextureSize);V=De(T,V);const ue=s.convert(T.format,T.colorSpace),C=s.convert(T.type);let te=w(T.internalFormat,ue,C,T.normalized,T.colorSpace,T.isVideoTexture);nt(N,T);let Z;const pe=T.mipmaps,xe=T.isVideoTexture!==!0,F=le.__version===void 0||k===!0,J=ee.dataReady,ce=S(T,V);if(T.isDepthTexture)te=y(T.format===Zr,T.type),F&&(xe?t.texStorage2D(n.TEXTURE_2D,1,te,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,te,V.width,V.height,0,ue,C,null));else if(T.isDataTexture)if(pe.length>0){xe&&F&&t.texStorage2D(n.TEXTURE_2D,ce,te,pe[0].width,pe[0].height);for(let K=0,de=pe.length;K<de;K++)Z=pe[K],xe?J&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Z.width,Z.height,ue,C,Z.data):t.texImage2D(n.TEXTURE_2D,K,te,Z.width,Z.height,0,ue,C,Z.data);T.generateMipmaps=!1}else xe?(F&&t.texStorage2D(n.TEXTURE_2D,ce,te,V.width,V.height),J&&St(T,V,ue,C)):t.texImage2D(n.TEXTURE_2D,0,te,V.width,V.height,0,ue,C,V.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xe&&F&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,te,pe[0].width,pe[0].height,V.depth);for(let K=0,de=pe.length;K<de;K++)if(Z=pe[K],T.format!==Ti)if(ue!==null)if(xe){if(J)if(T.layerUpdates.size>0){const Te=xv(Z.width,Z.height,T.format,T.type);for(const Me of T.layerUpdates){const Xe=Z.data.subarray(Me*Te/Z.data.BYTES_PER_ELEMENT,(Me+1)*Te/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Me,Z.width,Z.height,1,ue,Xe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Z.width,Z.height,V.depth,ue,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,te,Z.width,Z.height,V.depth,0,Z.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Z.width,Z.height,V.depth,ue,C,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,te,Z.width,Z.height,V.depth,0,ue,C,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{xe&&F&&t.texStorage2D(n.TEXTURE_2D,ce,te,pe[0].width,pe[0].height);for(let K=0,de=pe.length;K<de;K++)Z=pe[K],T.format!==Ti?ue!==null?xe?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,Z.width,Z.height,ue,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,K,te,Z.width,Z.height,0,Z.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?J&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Z.width,Z.height,ue,C,Z.data):t.texImage2D(n.TEXTURE_2D,K,te,Z.width,Z.height,0,ue,C,Z.data)}else if(T.isDataArrayTexture)if(xe){if(F&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,te,V.width,V.height,V.depth),J)if(T.layerUpdates.size>0){const K=xv(V.width,V.height,T.format,T.type);for(const de of T.layerUpdates){const Te=V.data.subarray(de*K/V.data.BYTES_PER_ELEMENT,(de+1)*K/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,V.width,V.height,1,ue,C,Te)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ue,C,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,V.width,V.height,V.depth,0,ue,C,V.data);else if(T.isData3DTexture)xe?(F&&t.texStorage3D(n.TEXTURE_3D,ce,te,V.width,V.height,V.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ue,C,V.data)):t.texImage3D(n.TEXTURE_3D,0,te,V.width,V.height,V.depth,0,ue,C,V.data);else if(T.isFramebufferTexture){if(F)if(xe)t.texStorage2D(n.TEXTURE_2D,ce,te,V.width,V.height);else{let K=V.width,de=V.height;for(let Te=0;Te<ce;Te++)t.texImage2D(n.TEXTURE_2D,Te,te,K,de,0,ue,C,null),K>>=1,de>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const K=n.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),V.parentNode!==K){K.appendChild(V),f.add(T),K.onpaint=de=>{const Te=de.changedElements;for(const Me of f)Te.includes(Me.image)&&(Me.needsUpdate=!0)},K.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,V);else{const Te=n.RGBA,Me=n.RGBA,Xe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Te,Me,Xe,V)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(xe&&F){const K=He(pe[0]);t.texStorage2D(n.TEXTURE_2D,ce,te,K.width,K.height)}for(let K=0,de=pe.length;K<de;K++)Z=pe[K],xe?J&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ue,C,Z):t.texImage2D(n.TEXTURE_2D,K,te,ue,C,Z);T.generateMipmaps=!1}else if(xe){if(F){const K=He(V);t.texStorage2D(n.TEXTURE_2D,ce,te,K.width,K.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,C,V)}else t.texImage2D(n.TEXTURE_2D,0,te,ue,C,V);M(T)&&T.mipmapsAutoUpdate===!0&&x(N),le.__version=ee.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Ze(R,T,j){if(T.image.length!==6)return;const N=Qe(R,T),k=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+j);const ee=i.get(k);if(k.version!==ee.__version||N===!0){t.activeTexture(n.TEXTURE0+j);const le=mt.getPrimaries(mt.workingColorSpace),B=T.colorSpace===Xr?null:mt.getPrimaries(T.colorSpace),V=T.colorSpace===Xr||le===B?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const ue=T.isCompressedTexture||T.image[0].isCompressedTexture,C=T.image[0]&&T.image[0].isDataTexture,te=[];for(let Me=0;Me<6;Me++)!ue&&!C?te[Me]=m(T.image[Me],!0,r.maxCubemapSize):te[Me]=C?T.image[Me].image:T.image[Me],te[Me]=De(T,te[Me]);const Z=te[0],pe=s.convert(T.format,T.colorSpace),xe=s.convert(T.type);let F=w(T.internalFormat,pe,xe,T.normalized,T.colorSpace);const J=T.isVideoTexture!==!0,ce=ee.__version===void 0||N===!0,K=k.dataReady;let de=S(T,Z);nt(n.TEXTURE_CUBE_MAP,T);let Te;if(T.isDepthTexture){if(F=y(T.format===Zr,T.type),ce)if(J)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,F,Z.width,Z.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,F,Z.width,Z.height,0,pe,xe,null)}else if(ue){J&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,de,F,Z.width,Z.height);for(let Me=0;Me<6;Me++){Te=te[Me].mipmaps;for(let Xe=0;Xe<Te.length;Xe++){const it=Te[Xe];T.format!==Ti?pe!==null?J?K&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe,0,0,it.width,it.height,pe,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe,F,it.width,it.height,0,it.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe,0,0,it.width,it.height,pe,xe,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe,F,it.width,it.height,0,pe,xe,it.data)}}}else{if(Te=T.mipmaps,J&&ce){Te.length>0&&de++;const Me=He(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,de,F,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(C){J?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,te[Me].width,te[Me].height,pe,xe,te[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,F,te[Me].width,te[Me].height,0,pe,xe,te[Me].data);for(let Xe=0;Xe<Te.length;Xe++){const tt=Te[Xe].image[Me].image;J?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe+1,0,0,tt.width,tt.height,pe,xe,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe+1,F,tt.width,tt.height,0,pe,xe,tt.data)}}else{J?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,pe,xe,te[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,F,pe,xe,te[Me]);for(let Xe=0;Xe<Te.length;Xe++){const it=Te[Xe];J?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe+1,0,0,pe,xe,it.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe+1,F,pe,xe,it.image[Me])}}}M(T)&&T.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),ee.__version=k.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function dt(R,T,j,N,k,ee){const le=s.convert(j.format,j.colorSpace),B=s.convert(j.type),V=w(j.internalFormat,le,B,j.normalized,j.colorSpace),ue=i.get(T),C=i.get(j);if(C.__renderTarget=T,!ue.__hasExternalTextures){const te=Math.max(1,T.width>>ee),Z=Math.max(1,T.height>>ee);k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?t.texImage3D(k,ee,V,te,Z,T.depth,0,le,B,null):t.texImage2D(k,ee,V,te,Z,0,le,B,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ee(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,N,k,C.__webglTexture,0,gt(T)):(k===n.TEXTURE_2D||k>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,N,k,C.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(R,T,j){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){const N=T.depthTexture,k=N&&N.isDepthTexture?N.type:null,ee=y(T.stencilBuffer,k),le=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ee(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(T),ee,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(T),ee,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ee,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,R)}else{const N=T.textures;for(let k=0;k<N.length;k++){const ee=N[k],le=s.convert(ee.format,ee.colorSpace),B=s.convert(ee.type),V=w(ee.internalFormat,le,B,ee.normalized,ee.colorSpace);Ee(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(T),V,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(T),V,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,V,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(R,T,j){const N=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const k=i.get(T.depthTexture);k.__renderTarget=T;const ee=N?T.depthTexture.image[0]:T.depthTexture.image;(!k.__webglTexture||ee.width!==T.width||ee.height!==T.height)&&(ee.width=T.width,ee.height=T.height,T.depthTexture.needsUpdate=!0),N?_e(T.depthTexture,0):ve(T.depthTexture,0);const le=k.__webglTexture,B=gt(T),V=N?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,ue=T.depthTexture.format===Zr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===cs)Ee(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,V,le,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,ue,V,le,0);else if(T.depthTexture.format===Zr)Ee(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,V,le,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,ue,V,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nt(R){const T=i.get(R),j=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const N=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),N){const k=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,N.removeEventListener("dispose",k)};N.addEventListener("dispose",k),T.__depthDisposeCallback=k}T.__boundDepthTexture=N}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let N=0;N<6;N++)Rt(T.__webglFramebuffer[N],R,N);else R.texture.mipmaps.length>0?Rt(T.__webglFramebuffer[0],R,0):Rt(T.__webglFramebuffer,R,0);else if(j){T.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[N]),T.__webglDepthbuffer[N]===void 0)T.__webglDepthbuffer[N]=n.createRenderbuffer(),Zt(T.__webglDepthbuffer[N],R,!1);else{const k=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[N];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,ee)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Zt(T.__webglDepthbuffer,R,!1);else{const k=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(R,T,j){const N=i.get(R);T!==void 0&&dt(N.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Nt(R)}function It(R){const T=R.texture,j=i.get(R),N=i.get(T);R.addEventListener("dispose",X),P(R);const k=R.textures,ee=R.isWebGLCubeRenderTarget===!0,le=k.length>1;if(le||(N.__webglTexture===void 0&&(N.__webglTexture=n.createTexture()),N.__version=T.version,o.memory.textures++),ee){j.__webglFramebuffer=[];for(let B=0;B<6;B++)if(T.mipmaps.length>0){j.__webglFramebuffer[B]=[];for(let V=0;V<T.mipmaps.length;V++)j.__webglFramebuffer[B][V]=n.createFramebuffer()}else j.__webglFramebuffer[B]=n.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let B=0;B<T.mipmaps.length;B++)j.__webglFramebuffer[B]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(le)for(let B=0,V=k.length;B<V;B++){const ue=i.get(k[B]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Ee(R)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let B=0;B<k.length;B++){const V=k[B];j.__webglColorRenderbuffer[B]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[B]);const ue=s.convert(V.format,V.colorSpace),C=s.convert(V.type),te=w(V.internalFormat,ue,C,V.normalized,V.colorSpace,R.isXRRenderTarget===!0),Z=gt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,te,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,j.__webglColorRenderbuffer[B])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Zt(j.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture),nt(n.TEXTURE_CUBE_MAP,T);for(let B=0;B<6;B++)if(T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)dt(j.__webglFramebuffer[B][V],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,V);else dt(j.__webglFramebuffer[B],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);M(T)?x(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(le){for(let B=0,V=k.length;B<V;B++){const ue=k[B],C=i.get(ue);let te=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,C.__webglTexture),nt(te,ue),dt(j.__webglFramebuffer,R,ue,n.COLOR_ATTACHMENT0+B,te,0),M(ue)&&x(te)}t.unbindTexture()}else{let B=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(B=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,N.__webglTexture),nt(B,T),T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)dt(j.__webglFramebuffer[V],R,T,n.COLOR_ATTACHMENT0,B,V);else dt(j.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,B,0);M(T)?x(B):T.mipmaps.length>0&&n.texParameteri(B,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Nt(R)}function W(R){const T=R.textures;for(let j=0,N=T.length;j<N;j++){const k=T[j];if(M(k)&&k.mipmapsAutoUpdate===!0){const ee=E(R),le=i.get(k).__webglTexture;t.bindTexture(ee,le),x(ee),t.unbindTexture()}}}const At=[];function et(R){if(R.samples>0){if(Ee(R)===!1){const T=R.textures,j=R.width,N=R.height;let k=n.COLOR_BUFFER_BIT;const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=i.get(R),B=T.length>1;if(B)for(let ue=0;ue<T.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ue=0;ue<T.length;ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(k|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(k|=n.STENCIL_BUFFER_BIT)),B){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,le.__webglColorRenderbuffer[ue]);const C=i.get(T[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,j,N,0,0,j,N,k,n.NEAREST),l===!0&&(At.length=0,At.push(n.COLOR_ATTACHMENT0+ue),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&At.push(ee),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),B)for(let ue=0;ue<T.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,le.__webglColorRenderbuffer[ue]);const C=i.get(T[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function gt(R){return Math.min(r.maxSamples,R.samples)}function Ee(R){const T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Je(R){const T=o.render.frame;c.get(R)!==T&&(c.set(R,T),R.update())}function De(R,T){const j=R.colorSpace,N=R.format,k=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||j!==Yc&&j!==Xr&&(mt.getTransfer(j)===Et?(N!==Ti||k!==fi)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",j)),T}function He(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=Ie,this.resetTextureUnits=$,this.getTextureUnits=re,this.setTextureUnits=fe,this.setTexture2D=ve,this.setTexture2DArray=Ae,this.setTexture3D=be,this.setTextureCube=_e,this.rebindTextures=Dt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Ee,this.dispose=Y}function Ob(n,e){function t(i,r=Xr){let s;const o=mt.getTransfer(r);if(i===fi)return n.UNSIGNED_BYTE;if(i===Hm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===b1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===R1)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===T1)return n.BYTE;if(i===A1)return n.SHORT;if(i===_l)return n.UNSIGNED_SHORT;if(i===Bm)return n.INT;if(i===er)return n.UNSIGNED_INT;if(i===ki)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===C1)return n.ALPHA;if(i===P1)return n.RGB;if(i===Ti)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===Zr)return n.DEPTH_STENCIL;if(i===Vm)return n.RED;if(i===Wm)return n.RED_INTEGER;if(i===Gs)return n.RG;if(i===Xm)return n.RG_INTEGER;if(i===Ym)return n.RGBA_INTEGER;if(i===lc||i===uc||i===cc||i===hc)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===lc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===lc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wd||i===Xd||i===Yd||i===qd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Wd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$d||i===Kd||i===Zd||i===Jd||i===Qd||i===Wc||i===jd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===$d||i===Kd)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Zd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jd)return s.COMPRESSED_R11_EAC;if(i===Qd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Wc)return s.COMPRESSED_RG11_EAC;if(i===jd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ep||i===tp||i===np||i===ip||i===rp||i===sp||i===op||i===ap||i===lp||i===up||i===cp||i===hp||i===fp||i===dp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ep)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tp)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===np)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ip)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rp)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sp)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===op)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ap)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lp)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===up)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cp)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hp)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fp)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dp)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pp||i===mp||i===gp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===pp)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vp||i===xp||i===Xc||i===_p)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===vp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===xp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_p)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kb=`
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

}`;class Bb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new G1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new an({vertexShader:zb,fragmentShader:kb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xn(new Ul(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hb extends $s{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,f=null,h=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",v=new Bb,d={},m=t.getContextAttributes();let M=null,x=null;const E=[],w=[],y=new Se;let S=null,P=null;const b=new jn;b.viewport=new Pt;const U=new jn;U.viewport=new Pt;const X=[b,U],O=new JE;let L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ve=E[ae];return ve===void 0&&(ve=new lf,E[ae]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ae){let ve=E[ae];return ve===void 0&&(ve=new lf,E[ae]=ve),ve.getGripSpace()},this.getHand=function(ae){let ve=E[ae];return ve===void 0&&(ve=new lf,E[ae]=ve),ve.getHandSpace()};function se(ae){const ve=w.indexOf(ae.inputSource);if(ve===-1)return;const Ae=E[ve];Ae!==void 0&&(Ae.update(ae.inputSource,ae.frame,u||o),Ae.dispatchEvent({type:ae.type,data:ae.inputSource}))}function q(){r.removeEventListener("select",se),r.removeEventListener("selectstart",se),r.removeEventListener("selectend",se),r.removeEventListener("squeeze",se),r.removeEventListener("squeezestart",se),r.removeEventListener("squeezeend",se),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",G);for(let ae=0;ae<E.length;ae++){const ve=w[ae];ve!==null&&(w[ae]=null,E[ae].disconnect(ve))}L=null,Y=null,v.reset();for(const ae in d)delete d[ae];if(e.setRenderTarget(M),p=null,h=null,f=null,r=null,x=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),P!==null){const ae=P.camera;ae.fov=P.fov,ae.zoom=P.zoom,ae.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){s=ae,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ae){u=ae},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",se),r.addEventListener("selectstart",se),r.addEventListener("selectend",se),r.addEventListener("squeeze",se),r.addEventListener("squeezestart",se),r.addEventListener("squeezeend",se),r.addEventListener("end",q),r.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,be=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=m.stencil?Zr:cs,be=m.stencil?Vo:er);const Fe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Fe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new zn(h.textureWidth,h.textureHeight,{format:Ti,type:fi,depthTexture:new Xo(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Ae),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new zn(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(ae){for(let ve=0;ve<ae.removed.length;ve++){const Ae=ae.removed[ve],be=w.indexOf(Ae);be>=0&&(w[be]=null,E[be].disconnect(Ae))}for(let ve=0;ve<ae.added.length;ve++){const Ae=ae.added[ve];let be=w.indexOf(Ae);if(be===-1){for(let Fe=0;Fe<E.length;Fe++)if(Fe>=w.length){w.push(Ae),be=Fe;break}else if(w[Fe]===null){w[Fe]=Ae,be=Fe;break}if(be===-1)break}const _e=E[be];_e&&_e.connect(Ae)}}function z(ae,ve){ve===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ve.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let ve=ae.near,Ae=ae.far;v.texture!==null&&(v.depthNear>0&&(ve=v.depthNear),v.depthFar>0&&(Ae=v.depthFar)),O.near=U.near=b.near=ve,O.far=U.far=b.far=Ae,(L!==O.near||Y!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,Y=O.far),O.layers.mask=ae.layers.mask|6,b.layers.mask=O.layers.mask&-5,U.layers.mask=O.layers.mask&-3;const be=ae.parent,_e=O.cameras;z(O,be);for(let Fe=0;Fe<_e.length;Fe++)z(_e[Fe],be);O.projectionMatrix.copy(b.projectionMatrix),O.projectionMatrixInverse.copy(b.projectionMatrixInverse),P===null&&ae.isPerspectiveCamera&&(P={camera:ae,fov:ae.fov,zoom:ae.zoom}),$(ae,O,be)};function $(ae,ve,Ae){Ae===null?ae.matrix.copy(ve.matrixWorld):(ae.matrix.copy(Ae.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(ve.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(ve.projectionMatrix),ae.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=yp*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(ae){l=ae,h!==null&&(h.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(O)},this.getCameraTexture=function(ae){return d[ae]};let re=null;function fe(ae,ve){if(c=ve.getViewerPose(u||o),g=ve,c!==null){const Ae=c.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let be=!1;Ae.length!==O.cameras.length&&(O.cameras.length=0,be=!0);for(let Ve=0;Ve<Ae.length;Ve++){const nt=Ae[Ve];let Qe=null;if(p!==null)Qe=p.getViewport(nt);else{const St=f.getViewSubImage(h,nt);Qe=St.viewport,Ve===0&&(e.setRenderTargetTextures(x,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(x))}let $e=X[Ve];$e===void 0&&($e=new jn,$e.layers.enable(Ve),$e.viewport=new Pt,X[Ve]=$e),$e.matrix.fromArray(nt.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(nt.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Ve===0&&(O.matrix.copy($e.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),be===!0&&O.cameras.push($e)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const Ve=f.getDepthInformation(Ae[0]);Ve&&Ve.isValid&&Ve.texture&&v.init(Ve,r.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let Ve=0;Ve<Ae.length;Ve++){const nt=Ae[Ve].camera;if(nt){let Qe=d[nt];Qe||(Qe=new G1,d[nt]=Qe);const $e=f.getCameraImage(nt);Qe.sourceTexture=$e}}}}for(let Ae=0;Ae<E.length;Ae++){const be=w[Ae],_e=E[Ae];be!==null&&_e!==void 0&&_e.update(be,ve,u||o)}re&&re(ae,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),g=null}const Ie=new sy;Ie.setAnimationLoop(fe),this.setAnimationLoop=function(ae){re=ae},this.dispose=function(){}}}const Gb=new ot,my=new je;my.set(-1,0,0,0,1,0,0,0,1);function Vb(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,ey(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,m,M,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),f(v,d)):d.isMeshPhongMaterial?(s(v,d),c(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),h(v,d),d.isMeshPhysicalMaterial&&p(v,d,x)):d.isMeshMatcapMaterial?(s(v,d),g(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),_(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,m,M):d.isSpriteMaterial?u(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===qn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===qn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const m=e.get(d),M=m.envMap,x=m.envMapRotation;M&&(v.envMap.value=M,v.envMapRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(my),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,m,M){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*m,v.scale.value=M*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function f(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function h(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,m){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,d){d.matcap&&(v.matcap.value=d.matcap)}function _(v,d){const m=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Wb(n,e,t,i){let r={},s={};function o(m,M){const x=M.program;i.uniformBlockBinding(m,x,r[m.id])}function a(m,M){let x=r[m.id];x===void 0&&(g(m),x=l(m),r[m.id]=x,m.addEventListener("dispose",v));const E=M.program;i.updateUBOMapping(m,E);const w=e.render.frame;s[m.id]!==w&&(u(m),s[m.id]=w)}function l(m){const M=n.createBuffer(),x=m.__size,E=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,x,E),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function u(m){const M=r[m.id],x=m.uniforms,E=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,y=x.length;w<y;w++){const S=x[w];if(Array.isArray(S))for(let P=0,b=S.length;P<b;P++)c(S[P],w,P,E);else c(S,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(m,M,x,E){if(h(m,M,x,E)===!0){const w=m.__offset,y=m.value;if(Array.isArray(y)){let S=0;for(let P=0;P<y.length;P++){const b=y[P],U=_(b,!0);f(b,m.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,m.__data)}}function f(m,M,x){typeof m=="number"||typeof m=="boolean"?M[x]=m:m.isMatrix3?(M[x]=m.elements[0],M[x+1]=m.elements[1],M[x+2]=m.elements[2],M[x+3]=0,M[x+4]=m.elements[3],M[x+5]=m.elements[4],M[x+6]=m.elements[5],M[x+7]=0,M[x+8]=m.elements[6],M[x+9]=m.elements[7],M[x+10]=m.elements[8],M[x+11]=0):ArrayBuffer.isView(m)?M.set(m.subarray(0,M.length-x),x):m.toArray(M,x)}function h(m,M,x,E){const w=m.value,y=M+"_"+x;if(Array.isArray(w)){E[y]===void 0&&(E[y]=[]);const S=E[y];let P=!1;for(let b=0;b<w.length;b++)p(w[b],S,b)===!0&&(P=!0);return P}return p(w,E,y)}function p(m,M,x){if(M[x]===void 0)return typeof m=="number"||typeof m=="boolean"?M[x]=m:ArrayBuffer.isView(m)?M[x]=m.slice():M[x]=m.clone(),!0;{const E=M[x];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return M[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function g(m){const M=m.uniforms;let x=0;const E=16;for(let y=0,S=M.length;y<S;y++){const P=Array.isArray(M[y])?M[y]:[M[y]];for(let b=0,U=P.length;b<U;b++){const X=P[b],O=Array.isArray(X.value)?X.value:[X.value],L=Array.isArray(M[y])||Array.isArray(X.value);let Y=x;for(let q=0,G=O.length;q<G;q++){const z=O[q],$=_(z,L),re=x%E,fe=re%$.boundary,Ie=re+fe;x+=fe,Ie!==0&&E-Ie<$.storage&&(x+=E-Ie),q===0&&(Y=x),x+=$.storage}const se=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new se((x-Y)/Float32Array.BYTES_PER_ELEMENT),X.__offset=Y}}const w=x%E;return w>0&&(x+=E-w),m.__size=x,m.__cache={},this}function _(m,M){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",m),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(m){const M=m.target;M.removeEventListener("dispose",v),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:d}}const Xb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Yi=null;function Yb(){return Yi===null&&(Yi=new xh(Xb,16,16,Gs,Fn),Yi.name="DFG_LUT",Yi.minFilter=Sn,Yi.magFilter=Sn,Yi.wrapS=_r,Yi.wrapT=_r,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}class qb{constructor(e={}){const{canvas:t=Lw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=fi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const _=p,v=new Set([Ym,Xm,Wm]),d=new Set([fi,er,_l,Vo,Hm,Gm]),m=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const y=[],S=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let U=!1,X=null,O=null,L=null,Y=null;this._outputColorSpace=hi;let se=0,q=0,G=null,z=-1,$=null;const re=new Pt,fe=new Pt;let Ie=null;const ae=new Pe(0);let ve=0,Ae=t.width,be=t.height,_e=1,Fe=null,ut=null;const Ve=new Pt(0,0,Ae,be),nt=new Pt(0,0,Ae,be);let Qe=!1;const $e=new Ml,St=new jm;let vt=!1,Ze=!1;const dt=new ot,Zt=new D,Rt=new Pt,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function It(){return G===null?_e:1}let W=i;function At(A,H){return t.getContext(A,H)}let et,gt,Ee,Je,De,He,R,T,j,N,k,ee,le,B,V,ue,C,te,Z,pe,xe,F,J;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Dm}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Me,!1),W===null){const H="webgl2";if(W=At(H,A),W===null)throw At(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(A){throw t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),wt("WebGLRenderer: "+A.message),A}function ce(){et=new ZA(W),et.init(),xe=new Ob(W,et),gt=new kA(W,et,e,xe),Ee=new Ub(W,et),gt.reversedDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),O=W.createFramebuffer(),L=W.createFramebuffer(),Y=W.createFramebuffer(),Je=new jA(W),De=new Mb,He=new Fb(W,et,Ee,De,gt,xe,Je),R=new KA(b),T=new t2(W),F=new OA(W,T),j=new JA(W,T,Je,F),N=new t3(W,j,T,F,Je),te=new e3(W,gt,He),V=new BA(De),k=new yb(b,R,et,gt,F,V),ee=new Vb(b,De),le=new wb,B=new Cb(et),C=new FA(b,R,Ee,N,g,l),ue=new Ib(b,N,gt),J=new Wb(W,Je,gt,Ee),Z=new zA(W,et,Je),pe=new QA(W,et,Je),Je.programs=k.programs,b.capabilities=gt,b.extensions=et,b.properties=De,b.renderLists=le,b.shadowMap=ue,b.state=Ee,b.info=Je}_!==fi&&(P=new i3(_,t.width,t.height,a,r,s));const K=new Hb(b,W);this.xr=K,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A!==void 0&&(_e=A,this.setSize(Ae,be,!1))},this.getSize=function(A){return A.set(Ae,be)},this.setSize=function(A,H,oe=!0){if(K.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=A,be=H,t.width=Math.floor(A*_e),t.height=Math.floor(H*_e),oe===!0&&(t.style.width=A+"px",t.style.height=H+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Ae*_e,be*_e).floor()},this.setDrawingBufferSize=function(A,H,oe){Ae=A,be=H,_e=oe,t.width=Math.floor(A*oe),t.height=Math.floor(H*oe),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(_===fi){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(re)},this.getViewport=function(A){return A.copy(Ve)},this.setViewport=function(A,H,oe,ne){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,H,oe,ne),Ee.viewport(re.copy(Ve).multiplyScalar(It()).round())},this.getScissor=function(A){return A.copy(nt)},this.setScissor=function(A,H,oe,ne){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,H,oe,ne),Ee.scissor(fe.copy(nt).multiplyScalar(It()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(A){Ee.setScissorTest(Qe=A)},this.setOpaqueSort=function(A){Fe=A},this.setTransparentSort=function(A){ut=A},this.getClearColor=function(A){return A.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,oe=!0){let ne=0;if(A){let ie=!1;if(G!==null){const Ce=G.texture.format;ie=v.has(Ce)}if(ie){const Ce=G.texture.type,ze=d.has(Ce),Re=C.getClearColor(),I=C.getClearAlpha(),Q=Re.r,he=Re.g,ge=Re.b;ze?(m[0]=Q,m[1]=he,m[2]=ge,m[3]=I,W.clearBufferuiv(W.COLOR,0,m)):(M[0]=Q,M[1]=he,M[2]=ge,M[3]=I,W.clearBufferiv(W.COLOR,0,M))}else ne|=W.COLOR_BUFFER_BIT}H&&(ne|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ne|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&W.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),X=A},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),C.dispose(),le.dispose(),B.dispose(),He.dispose(),De.dispose(),R.dispose(),N.dispose(),j.dispose(),F.dispose(),J.dispose(),k.dispose(),K.dispose(),K.removeEventListener("sessionstart",An),K.removeEventListener("sessionend",bn),zt.stop()};function de(A){A.preventDefault(),Ug("WebGLRenderer: Context Lost."),U=!0}function Te(){Ug("WebGLRenderer: Context Restored."),U=!1;const A=Je.autoReset,H=ue.enabled,oe=ue.autoUpdate,ne=ue.needsUpdate,ie=ue.type;ce(),Je.autoReset=A,ue.enabled=H,ue.autoUpdate=oe,ue.needsUpdate=ne,ue.type=ie}function Me(A){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xe(A){const H=A.target;H.removeEventListener("dispose",Xe),it(H)}function it(A){tt(A),De.remove(A)}function tt(A){const H=De.get(A).programs;H!==void 0&&(H.forEach(function(oe){k.releaseProgram(oe)}),A.isShaderMaterial&&k.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,oe,ne,ie,Ce){H===null&&(H=Nt);const ze=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Re=wh(A,H,oe,ne,ie);Ee.setMaterial(ne,ze);let I=oe.index,Q=1;if(ne.wireframe===!0){if(I=j.getWireframeAttribute(oe),I===void 0)return;Q=2}const he=oe.drawRange,ge=oe.attributes.position;let me=he.start*Q,Oe=(he.start+he.count)*Q;Ce!==null&&(me=Math.max(me,Ce.start*Q),Oe=Math.min(Oe,(Ce.start+Ce.count)*Q)),I!==null?(me=Math.max(me,0),Oe=Math.min(Oe,I.count)):ge!=null&&(me=Math.max(me,0),Oe=Math.min(Oe,ge.count));const We=Oe-me;if(We<0||We===1/0)return;F.setup(ie,ne,Re,oe,I);let Ye,Ue=Z;if(I!==null&&(Ye=T.get(I),Ue=pe,Ue.setIndex(Ye)),ie.isMesh)ne.wireframe===!0?(Ee.setLineWidth(ne.wireframeLinewidth*It()),Ue.setMode(W.LINES)):Ue.setMode(W.TRIANGLES);else if(ie.isLine){let pt=ne.linewidth;pt===void 0&&(pt=1),Ee.setLineWidth(pt*It()),ie.isLineSegments?Ue.setMode(W.LINES):ie.isLineLoop?Ue.setMode(W.LINE_LOOP):Ue.setMode(W.LINE_STRIP)}else ie.isPoints?Ue.setMode(W.POINTS):ie.isSprite&&Ue.setMode(W.TRIANGLES);if(ie.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Ue.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const pt=ie._multiDrawStarts,ye=ie._multiDrawCounts,bt=ie._multiDrawCount,at=I?T.get(I).bytesPerElement:1,_i=De.get(ne).currentProgram.getUniforms();for(let rn=0;rn<bt;rn++)_i.setValue(W,"_gl_DrawID",rn),Ue.render(pt[rn]/at,ye[rn])}else if(ie.isInstancedMesh)Ue.renderInstances(me,We,ie.count);else if(oe.isInstancedBufferGeometry){const pt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,ye=Math.min(oe.instanceCount,pt);Ue.renderInstances(me,We,ye)}else Ue.render(me,We)};function ct(A,H,oe,ne){X!==null&&A.isNodeMaterial&&X.setObject(ne,A),vt===!0&&V.setState(A,oe,!1),A.transparent===!0&&A.side===ei&&A.forceSinglePass===!1?(A.side=qn,A.needsUpdate=!0,rr(A,H,ne),A.side=us,A.needsUpdate=!0,rr(A,H,ne),A.side=ei):rr(A,H,ne)}this.compile=function(A,H,oe=null){oe===null&&(oe=A),X!==null&&X.renderStart(A,H,oe),w=B.get(oe),w.init(H),S.push(w),oe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(H.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),A!==oe&&A.traverseVisible(function(ie){ie.isLight&&ie.layers.test(H.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),w.setupLights(),X!==null&&X.updateLights(w.state.lightsArray),Ze=this.localClippingEnabled,vt=V.init(this.clippingPlanes,Ze),vt===!0&&V.setGlobalState(this.clippingPlanes,H),X!==null&&ue.render(w.state.shadowsArray,oe,H);const ne=new Set;return A.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const Ce=ie.material;if(Ce)if(Array.isArray(Ce))for(let ze=0;ze<Ce.length;ze++){const Re=Ce[ze];ct(Re,oe,H,ie),ne.add(Re)}else ct(Ce,oe,H,ie),ne.add(Ce)}),w=S.pop(),X!==null&&X.renderEnd(),ne},this.compileAsync=function(A,H,oe=null){const ne=this.compile(A,H,oe);return new Promise(ie=>{function Ce(){if(ne.forEach(function(ze){const I=De.get(ze).currentProgram;(I===void 0||I.isReady())&&ne.delete(ze)}),ne.size===0){ie(A);return}setTimeout(Ce,10)}et.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let jt=null;function hn(A){jt&&jt(A)}function An(){zt.stop()}function bn(){zt.start()}const zt=new sy;zt.setAnimationLoop(hn),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(A){jt=A,K.setAnimationLoop(A),A===null?zt.stop():zt.start()},K.addEventListener("sessionstart",An),K.addEventListener("sessionend",bn),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;X!==null&&X.renderStart(A,H);const oe=K.enabled===!0&&K.isPresenting===!0,ne=P!==null&&(G===null||oe)&&P.begin(b,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(H),H=K.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,H,G),w=B.get(A,S.length),w.init(H),w.state.textureUnits=He.getTextureUnits(),S.push(w),dt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?St.setFromArrayCamera(H):$e.setFromProjectionMatrix(dt,Bi,H.reversedDepth),Ze=this.localClippingEnabled,vt=V.init(this.clippingPlanes,Ze),E=le.get(A,y.length),E.init(),y.push(E),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){const ze=b.xr.getDepthSensingMesh();ze!==null&&fn(ze,H,-1/0,b.sortObjects)}fn(A,H,0,b.sortObjects),E.finish(),X!==null&&X.updateLights(w.state.lightsArray),b.sortObjects===!0&&E.sort(Fe,ut),Dt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Dt&&C.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),vt===!0&&V.beginShadows();const ie=w.state.shadowsArray;if(ue.render(ie,A,H),vt===!0&&V.endShadows(),(ne&&P.hasRenderPass())===!1){const ze=E.opaque,Re=E.transmissive;if(w.setupLights(),H.isArrayCamera){const I=H.cameras;if(Re.length>0)for(let Q=0,he=I.length;Q<he;Q++){const ge=I[Q];Bn(ze,Re,A,ge)}Dt&&C.render(A);for(let Q=0,he=I.length;Q<he;Q++){const ge=I[Q];Rn(E,A,ge,ge.viewport)}}else Re.length>0&&Bn(ze,Re,A,H),Dt&&C.render(A),Rn(E,A,H)}G!==null&&q===0&&(He.updateMultisampleRenderTarget(G),He.updateRenderTargetMipmap(G)),ne&&P.end(b),A.isScene===!0&&A.onAfterRender(b,A,H),F.resetDefaultState(),z=-1,$=null,S.pop(),S.length>0?(w=S[S.length-1],He.setTextureUnits(w.state.textureUnits),vt===!0&&V.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,X!==null&&X.renderEnd()};function fn(A,H,oe,ne){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const ze=H.isArrayCamera?St:$e;if(!A.frustumCulled||A.intersectsFrustum(ze)){ne&&Rt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(dt);const Re=N.update(A),I=A.material;I.visible&&E.push(A,Re,I,oe,Rt.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){const ze=H.isArrayCamera?St:$e;if(!A.frustumCulled||A.intersectsFrustum(ze)){const Re=N.update(A),I=A.material;if(ne&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Rt.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Rt.copy(Re.boundingSphere.center)),Rt.applyMatrix4(A.matrixWorld).applyMatrix4(dt)),Array.isArray(I)){const Q=Re.groups;for(let he=0,ge=Q.length;he<ge;he++){const me=Q[he],Oe=I[me.materialIndex];Oe&&Oe.visible&&E.push(A,Re,Oe,oe,Rt.z,me,H)}}else I.visible&&E.push(A,Re,I,oe,Rt.z,null,H)}}}const Ce=A.children;for(let ze=0,Re=Ce.length;ze<Re;ze++)fn(Ce[ze],H,oe,ne)}function Rn(A,H,oe,ne){const{opaque:ie,transmissive:Ce,transparent:ze}=A;w.setupLightsView(oe),vt===!0&&V.setGlobalState(b.clippingPlanes,oe),ne&&Ee.viewport(re.copy(ne)),ie.length>0&&Cn(ie,H,oe),Ce.length>0&&Cn(Ce,H,oe),ze.length>0&&Cn(ze,H,oe),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Bn(A,H,oe,ne){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ne.id]===void 0){const me=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ne.id]=new zn(1,1,{generateMipmaps:!0,type:me?Fn:fi,minFilter:yr,samples:Math.max(4,gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const Ce=w.state.transmissionRenderTarget[ne.id],ze=ne.viewport||re;Ce.setSize(ze.z*b.transmissionResolutionScale,ze.w*b.transmissionResolutionScale);const Re=b.getRenderTarget(),I=b.getActiveCubeFace(),Q=b.getActiveMipmapLevel();b.setRenderTarget(Ce),b.getClearColor(ae),ve=b.getClearAlpha(),ve<1&&b.setClearColor(16777215,.5),b.clear(),Dt&&C.render(oe);const he=b.toneMapping;b.toneMapping=Sr;const ge=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),w.setupLightsView(ne),vt===!0&&V.setGlobalState(b.clippingPlanes,ne),Cn(A,oe,ne),He.updateMultisampleRenderTarget(Ce),He.updateRenderTargetMipmap(Ce),et.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Oe=0,We=H.length;Oe<We;Oe++){const Ye=H[Oe],{object:Ue,geometry:pt,material:ye,group:bt}=Ye;if(ye.side===ei&&Ue.layers.test(ne.layers)){const at=ye.side;ye.side=qn,ye.needsUpdate=!0,ra(Ue,oe,ne,pt,ye,bt),ye.side=at,ye.needsUpdate=!0,me=!0}}me===!0&&(He.updateMultisampleRenderTarget(Ce),He.updateRenderTargetMipmap(Ce))}b.setRenderTarget(Re,I,Q),b.setClearColor(ae,ve),ge!==void 0&&(ne.viewport=ge),b.toneMapping=he}function Cn(A,H,oe){const ne=H.isScene===!0?H.overrideMaterial:null;for(let ie=0,Ce=A.length;ie<Ce;ie++){const ze=A[ie],{object:Re,geometry:I,group:Q}=ze;let he=ze.material;he.allowOverride===!0&&ne!==null&&(he=ne),Re.layers.test(oe.layers)&&ra(Re,H,oe,I,he,Q)}}function ra(A,H,oe,ne,ie,Ce){X!==null&&ie.isNodeMaterial&&X.setObject(A,ie),A.onBeforeRender(b,H,oe,ne,ie,Ce),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ie.onBeforeRender(b,H,oe,ne,A,Ce),ie.transparent===!0&&ie.side===ei&&ie.forceSinglePass===!1?(ie.side=qn,ie.needsUpdate=!0,b.renderBufferDirect(oe,H,ne,ie,A,Ce),ie.side=us,ie.needsUpdate=!0,b.renderBufferDirect(oe,H,ne,ie,A,Ce),ie.side=ei):b.renderBufferDirect(oe,H,ne,ie,A,Ce),A.onAfterRender(b,H,oe,ne,ie,Ce)}function Zs(A){let H=0;for(const oe of A)oe.texture!==null&&H++;return H}function rr(A,H,oe){H.isScene!==!0&&(H=Nt);const ne=De.get(A),ie=w.state.lights,Ce=w.state.shadowsArray,ze=ie.state.version,Re=k.getParameters(A,ie.state,Ce,H,oe,w.state.lightProbeGridArray),I=k.getProgramCacheKey(Re);let Q=ne.programs;ne.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,ne.fog=H.fog;const he=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ne.envMap=R.get(A.envMap||ne.environment,he),ne.envMapRotation=ne.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Q===void 0&&(A.addEventListener("dispose",Xe),Q=new Map,ne.programs=Q,ne.programVariants=new Map);let ge=Q.get(I);if(ge!==void 0){if(ne.currentProgram===ge&&ne.lightsStateVersion===ze)return zl(A,Re),ge}else Re.uniforms=k.getUniforms(A),X!==null&&A.isNodeMaterial&&X.build(A,oe,Re),A.onBeforeCompile(Re,b),ge=k.acquireProgram(Re,I),Q.set(I,ge),ne.uniforms=Re.uniforms;const me=ne.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(me.clippingPlanes=V.uniform),zl(A,Re),ne.needsLights=kl(A),ne.lightsStateVersion=ze,ne.needsLights&&(me.ambientLightColor.value=ie.state.ambient,me.lightProbe.value=ie.state.probe,me.sunLights.value=ie.state.sun,me.sunLightShadows.value=ie.state.sunShadow,me.directionalLights.value=ie.state.directional,me.directionalLightShadows.value=ie.state.directionalShadow,me.spotLights.value=ie.state.spot,me.spotLightShadows.value=ie.state.spotShadow,me.rectAreaLights.value=ie.state.rectArea,me.ltc_1.value=ie.state.rectAreaLTC1,me.ltc_2.value=ie.state.rectAreaLTC2,me.pointLights.value=ie.state.point,me.pointLightShadows.value=ie.state.pointShadow,me.hemisphereLights.value=ie.state.hemi,me.sunShadowMatrix.value=ie.state.sunShadowMatrix,me.sunShadowCascade.value=ie.state.sunShadowCascade,me.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,me.spotLightMatrix.value=ie.state.spotLightMatrix,me.spotLightMap.value=ie.state.spotLightMap,me.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.numLightProbeGrids=Zs(w.state.lightProbeGridArray),ne.currentProgram=ge,ne.uniformsList=null,ge}function Sh(A,H,oe,ne,ie){const Ce=De.get(A),ze=Ce.currentProgram.id+","+ne+","+ie;let Re=Ce.programVariants.get(ze);return Re===void 0?(Re=rr(A,H,oe),Ce.programVariants.set(ze,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=ne,Ce.toneMapping=ie),Re}function Ol(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=pc.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function zl(A,H){const oe=De.get(A);oe.outputColorSpace=H.outputColorSpace,oe.batching=H.batching,oe.batchingColor=H.batchingColor,oe.instancing=H.instancing,oe.instancingColor=H.instancingColor,oe.instancingMorph=H.instancingMorph,oe.skinning=H.skinning,oe.morphTargets=H.morphTargets,oe.morphNormals=H.morphNormals,oe.morphColors=H.morphColors,oe.morphTargetsCount=H.morphTargetsCount,oe.numClippingPlanes=H.numClippingPlanes,oe.numIntersection=H.numClipIntersection,oe.vertexAlphas=H.vertexAlphas,oe.vertexTangents=H.vertexTangents,oe.toneMapping=H.toneMapping}function wh(A,H,oe,ne,ie){H.isScene!==!0&&(H=Nt),He.resetTextureUnits();const Ce=H.fog,ze=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?H.environment:null,Re=G===null?b.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:mt.workingColorSpace,I=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Q=R.get(ne.envMap||ze,I),he=ne.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ge=!!oe.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),me=!!oe.morphAttributes.position,Oe=!!oe.morphAttributes.normal,We=!!oe.morphAttributes.color;let Ye=Sr;ne.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ye=b.toneMapping);const Ue=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,pt=Ue!==void 0?Ue.length:0,ye=De.get(ne),bt=w.state.lights;if(vt===!0&&(Ze===!0||A!==$)){const Bt=A===$&&ne.id===z;V.setState(ne,A,Bt)}let at=!1,_i=!1;ne.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==bt.state.version||ie.isBatchedMesh&&ye.batching===!1||!ie.isBatchedMesh&&ye.batching===!0||ie.isBatchedMesh&&ye.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&ye.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&ye.instancing===!1||!ie.isInstancedMesh&&ye.instancing===!0||ie.isSkinnedMesh&&ye.skinning===!1||!ie.isSkinnedMesh&&ye.skinning===!0||ie.isInstancedMesh&&ye.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&ye.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&ye.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&ye.instancingMorph===!1&&ie.morphTexture!==null||ye.envMap!==Q||ne.fog===!0&&ye.fog!==Ce||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==V.numPlanes||ye.numIntersection!==V.numIntersection)||ye.vertexAlphas!==he||ye.vertexTangents!==ge||ye.morphTargets!==me||ye.morphNormals!==Oe||ye.morphColors!==We||ye.morphTargetsCount!==pt||ye.numLightProbeGrids!==Zs(w.state.lightProbeGridArray)?at=!0:(ye.outputColorSpace!==Re||ye.toneMapping!==Ye)&&(_i=!0):(at=!0,ye.__version=ne.version);let rn=ye.currentProgram;(at===!0||_i===!0)&&(rn=_i===!0?Sh(ne,H,ie,Re,Ye):rr(ne,H,ie),X&&ne.isNodeMaterial&&X.onUpdateProgram(ne,rn,ye));let gs=!1,Lr=!1,vs=!1;const xt=rn.getUniforms(),_n=ye.uniforms;if(Ee.useProgram(rn.program)&&(gs=!0,Lr=!0,vs=!0),ne.id!==z&&(z=ne.id,Lr=!0),gs||$!==A){Ee.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(W,"projectionMatrix",A.projectionMatrix),xt.setValue(W,"viewMatrix",A.matrixWorldInverse);const dn=xt.map.cameraPosition;dn!==void 0&&dn.setValue(W,Zt.setFromMatrixPosition(A.matrixWorld)),gt.logarithmicDepthBuffer&&xt.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&xt.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Lr=!0,vs=!0)}if(ye.needsLights&&(bt.state.sunShadowMap.length>0&&xt.setValue(W,"sunShadowMap",bt.state.sunShadowMap,He),bt.state.directionalShadowMap.length>0&&xt.setValue(W,"directionalShadowMap",bt.state.directionalShadowMap,He),bt.state.spotShadowMap.length>0&&xt.setValue(W,"spotShadowMap",bt.state.spotShadowMap,He),bt.state.pointShadowMap.length>0&&xt.setValue(W,"pointShadowMap",bt.state.pointShadowMap,He)),ie.isSkinnedMesh){xt.setOptional(W,ie,"bindMatrix"),xt.setOptional(W,ie,"bindMatrixInverse");const Bt=ie.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),xt.setValue(W,"boneTexture",Bt.boneTexture,He))}ie.isBatchedMesh&&(xt.setOptional(W,ie,"batchingTexture"),xt.setValue(W,"batchingTexture",ie._matricesTexture,He),xt.setOptional(W,ie,"batchingIdTexture"),xt.setValue(W,"batchingIdTexture",ie._indirectTexture,He),xt.setOptional(W,ie,"batchingColorTexture"),ie._colorsTexture!==null&&xt.setValue(W,"batchingColorTexture",ie._colorsTexture,He));const Ci=oe.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&te.update(ie,oe,rn),(Lr||ye.receiveShadow!==ie.receiveShadow)&&(ye.receiveShadow=ie.receiveShadow,xt.setValue(W,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&H.environment!==null&&(_n.envMapIntensity.value=H.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=Yb()),Lr){if(xt.setValue(W,"toneMappingExposure",b.toneMappingExposure),ye.needsLights&&sa(_n,vs),Ce&&ne.fog===!0&&ee.refreshFogUniforms(_n,Ce),ee.refreshMaterialUniforms(_n,ne,_e,be,w.state.transmissionRenderTarget[A.id]),ye.needsLights&&ye.numLightProbeGrids>0){const Bt=x;let dn=0;for(const sr of w.state.lightProbeGridArray)sr.texture!==null&&(Bt.textures[dn]=sr.texture,Bt.min[dn]=sr.boundingBox.min,Bt.max[dn]=sr.boundingBox.max,Bt.resolution[dn]=sr.resolution,dn++);for(const sr in Bt)Bt[sr].length=dn;_n.probesSH.value=Bt.textures,_n.probesMin.value=Bt.min,_n.probesMax.value=Bt.max,_n.probesResolution.value=Bt.resolution}pc.upload(W,Ol(ye),_n,He)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(pc.upload(W,Ol(ye),_n,He),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&xt.setValue(W,"center",ie.center),xt.setValue(W,"modelViewMatrix",ie.modelViewMatrix),xt.setValue(W,"normalMatrix",ie.normalMatrix),xt.setValue(W,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){const Bt=ne.uniformsGroups;for(let dn=0,sr=Bt.length;dn<sr;dn++){const _0=Bt[dn];J.update(_0,rn),J.bind(_0,rn)}}return rn}function sa(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function kl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,H,oe){const ne=De.get(A);ne.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),De.get(A.texture).__webglTexture=H,De.get(A.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:oe,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const oe=De.get(A);oe.__webglFramebuffer=H,oe.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,oe=0){G=A,se=H,q=oe;let ne=null,ie=!1,Ce=!1;if(A){const Re=De.get(A);if(Re.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(W.FRAMEBUFFER,Re.__webglFramebuffer),re.copy(A.viewport),fe.copy(A.scissor),Ie=A.scissorTest,Ee.viewport(re),Ee.scissor(fe),Ee.setScissorTest(Ie),z=-1;return}else if(Re.__webglFramebuffer===void 0)He.setupRenderTarget(A);else if(Re.__hasExternalTextures)He.rebindTextures(A,De.get(A.texture).__webglTexture,De.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const he=A.depthTexture;if(Re.__boundDepthTexture!==he){if(he!==null&&De.has(he)&&(A.width!==he.image.width||A.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(A)}}const I=A.texture;(I.isData3DTexture||I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Ce=!0);const Q=De.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Q[H])?ne=Q[H][oe]:ne=Q[H],ie=!0):A.samples>0&&He.useMultisampledRTT(A)===!1?ne=De.get(A).__webglMultisampledFramebuffer:Array.isArray(Q)?ne=Q[oe]:ne=Q,re.copy(A.viewport),fe.copy(A.scissor),Ie=A.scissorTest}else re.copy(Ve).multiplyScalar(_e).floor(),fe.copy(nt).multiplyScalar(_e).floor(),Ie=Qe;if(oe!==0&&(ne=O),Ee.bindFramebuffer(W.FRAMEBUFFER,ne)&&Ee.drawBuffers(A,ne),Ee.viewport(re),Ee.scissor(fe),Ee.setScissorTest(Ie),ie){const Re=De.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,Re.__webglTexture,oe)}else if(Ce){const Re=H;for(let I=0;I<A.textures.length;I++){const Q=De.get(A.textures[I]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+I,Q.__webglTexture,oe,Re)}}else if(A!==null&&oe!==0){const Re=De.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Re.__webglTexture,oe)}z=-1};function Bl(A){const H=De.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=gt.textureFormatReadable(A.format),H.__typeReadable=gt.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,oe,ne,ie,Ce,ze,Re=0){if(!(A&&A.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let I=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(I=I[ze],Array.isArray(I)&&(I=I[0])),I){Ee.bindFramebuffer(W.FRAMEBUFFER,I);try{const Q=A.textures[Re],he=Q.format,ge=Q.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Re);const me=Bl(Q);if(me.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-ne&&oe>=0&&oe<=A.height-ie&&W.readPixels(H,oe,ne,ie,xe.convert(he),xe.convert(ge),Ce)}finally{const Q=G!==null?De.get(G).__webglFramebuffer:null;Ee.bindFramebuffer(W.FRAMEBUFFER,Q)}}},this.readRenderTargetPixelsAsync=async function(A,H,oe,ne,ie,Ce,ze,Re=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let I=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(I=I[ze],Array.isArray(I)&&(I=I[0])),I)if(H>=0&&H<=A.width-ne&&oe>=0&&oe<=A.height-ie){Ee.bindFramebuffer(W.FRAMEBUFFER,I);const Q=A.textures[Re],he=Q.format,ge=Q.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Re);const me=Bl(Q);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Oe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Oe),W.bufferData(W.PIXEL_PACK_BUFFER,Ce.byteLength,W.STREAM_READ),W.readPixels(H,oe,ne,ie,xe.convert(he),xe.convert(ge),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const We=G!==null?De.get(G).__webglFramebuffer:null;Ee.bindFramebuffer(W.FRAMEBUFFER,We);const Ye=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Nw(W,Ye,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Oe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ce),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Oe),W.deleteSync(Ye),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,oe=0){const ne=Math.pow(2,-oe),ie=Math.floor(A.image.width*ne),Ce=Math.floor(A.image.height*ne),ze=H!==null?H.x:0,Re=H!==null?H.y:0;He.setTexture2D(A,0),W.copyTexSubImage2D(W.TEXTURE_2D,oe,0,0,ze,Re,ie,Ce),Ee.unbindTexture()},this.copyTextureToTexture=function(A,H,oe=null,ne=null,ie=0,Ce=0){let ze,Re,I,Q,he,ge,me,Oe,We;const Ye=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if(oe!==null)ze=oe.max.x-oe.min.x,Re=oe.max.y-oe.min.y,I=oe.isBox3?oe.max.z-oe.min.z:1,Q=oe.min.x,he=oe.min.y,ge=oe.isBox3?oe.min.z:0;else{const xt=Math.pow(2,-ie);ze=Math.floor(Ye.width*xt),Re=Math.floor(Ye.height*xt),A.isDataArrayTexture?I=Ye.depth:A.isData3DTexture?I=Math.floor(Ye.depth*xt):I=1,Q=0,he=0,ge=0}ne!==null?(me=ne.x,Oe=ne.y,We=ne.z):(me=0,Oe=0,We=0);const Ue=xe.convert(H.format),pt=xe.convert(H.type);let ye;H.isData3DTexture?(He.setTexture3D(H,0),ye=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(He.setTexture2DArray(H,0),ye=W.TEXTURE_2D_ARRAY):(He.setTexture2D(H,0),ye=W.TEXTURE_2D),Ee.activeTexture(W.TEXTURE0),Ee.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),Ee.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ee.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);const bt=Ee.getParameter(W.UNPACK_ROW_LENGTH),at=Ee.getParameter(W.UNPACK_IMAGE_HEIGHT),_i=Ee.getParameter(W.UNPACK_SKIP_PIXELS),rn=Ee.getParameter(W.UNPACK_SKIP_ROWS),gs=Ee.getParameter(W.UNPACK_SKIP_IMAGES);Ee.pixelStorei(W.UNPACK_ROW_LENGTH,Ye.width),Ee.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ye.height),Ee.pixelStorei(W.UNPACK_SKIP_PIXELS,Q),Ee.pixelStorei(W.UNPACK_SKIP_ROWS,he),Ee.pixelStorei(W.UNPACK_SKIP_IMAGES,ge);const Lr=A.isDataArrayTexture||A.isData3DTexture,vs=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const xt=De.get(A),_n=De.get(H),Ci=De.get(xt.__renderTarget),Bt=De.get(_n.__renderTarget);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,Ci.__webglFramebuffer),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let dn=0;dn<I;dn++)Lr&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,De.get(A).__webglTexture,ie,ge+dn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,De.get(H).__webglTexture,Ce,We+dn)),W.blitFramebuffer(Q,he,Q+ze,he+Re,me,Oe,me+ze,Oe+Re,W.DEPTH_BUFFER_BIT,W.NEAREST);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ie!==0||A.isRenderTargetTexture||De.has(A)){const xt=De.get(A),_n=De.get(H);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,L),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,Y);for(let Ci=0;Ci<I;Ci++)Lr?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xt.__webglTexture,ie,ge+Ci):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xt.__webglTexture,ie),vs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_n.__webglTexture,Ce,We+Ci):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,_n.__webglTexture,Ce),ie!==0?W.blitFramebuffer(Q,he,Q+ze,he+Re,me,Oe,me+ze,Oe+Re,W.COLOR_BUFFER_BIT,W.NEAREST):vs?W.copyTexSubImage3D(ye,Ce,me,Oe,We+Ci,Q,he,ze,Re):W.copyTexSubImage2D(ye,Ce,me,Oe,Q,he,ze,Re);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else vs?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(ye,Ce,me,Oe,We,ze,Re,I,Ue,pt,Ye.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(ye,Ce,me,Oe,We,ze,Re,I,Ue,Ye.data):W.texSubImage3D(ye,Ce,me,Oe,We,ze,Re,I,Ue,pt,Ye):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ce,me,Oe,ze,Re,Ue,pt,Ye.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ce,me,Oe,Ye.width,Ye.height,Ue,Ye.data):W.texSubImage2D(W.TEXTURE_2D,Ce,me,Oe,ze,Re,Ue,pt,Ye);Ee.pixelStorei(W.UNPACK_ROW_LENGTH,bt),Ee.pixelStorei(W.UNPACK_IMAGE_HEIGHT,at),Ee.pixelStorei(W.UNPACK_SKIP_PIXELS,_i),Ee.pixelStorei(W.UNPACK_SKIP_ROWS,rn),Ee.pixelStorei(W.UNPACK_SKIP_IMAGES,gs),Ce===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(ye),Ee.unbindTexture()},this.initRenderTarget=function(A){De.get(A).__webglFramebuffer===void 0&&He.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?He.setTextureCube(A,0):A.isData3DTexture?He.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?He.setTexture2DArray(A,0):He.setTexture2D(A,0),Ee.unbindTexture()},this.resetState=function(){se=0,q=0,G=null,Ee.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const Sa=(n,e,t,i,r,s=!1)=>({id:n,label:e,done:t,glyph:i,need:r,timed:s,have:0,since:99});class $b{constructor(){this.list=[Sa("carry","Carry five people","five people carried","wave",5),Sa("oranges","Oranges to the Teahouse","the oranges are delivered","crate",1),Sa("lilies","Plant four lily lights","four lily lights on the water","lily",4),Sa("keeper","Ring for the keeper","the keeper has answered","bell",1),Sa("watch","Watch the fireworks","you stopped for the fireworks","watch",15,!0)]}get met(){return this.list.filter(e=>e.have>=e.need).length}reset(){for(const e of this.list)e.have=0,e.since=99}update(e){for(const t of this.list)t.since+=e}reach(e,t){const i=this.list.find(s=>s.id===e);if(!i)return null;const r=Math.min(i.need,Math.floor(t));return r<=i.have?null:(i.have=r,i.since=0,r>=i.need?i:null)}}const Kb=174.61,ho=n=>Kb*Math.pow(2,n/12),Bv=[[-12,-5,4,7],[-15,-8,0,4],[-19,-7,0,5],[-17,-5,2,7]],Du=[0,2,4,7,9,12,14,16,19,21];function Zb(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9,i.connect(t);const r=e.createBuffer(2,Math.floor(e.sampleRate*3),e.sampleRate);for(let O=0;O<2;O+=1){const L=r.getChannelData(O);for(let Y=0;Y<L.length;Y+=1)L[Y]=(Math.random()*2-1)*Math.pow(1-Y/L.length,3)}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.34,s.connect(o).connect(t);const a=e.createBuffer(1,e.sampleRate*3,e.sampleRate),l=a.getChannelData(0);for(let O=0;O<l.length;O+=1)l[O]=Math.random()*2-1;const u=(O,L,Y,se)=>{const q=e.createBufferSource();q.buffer=a,q.loop=!0,q.start(0,Math.random()*2);const G=e.createBiquadFilter();G.type=O,G.frequency.value=L,G.Q.value=Y;const z=e.createGain();return z.gain.value=se,q.connect(G).connect(z).connect(i),{filter:G,gain:z}},c=u("lowpass",190,.4,.16),f=u("bandpass",620,.6,.03),h=u("bandpass",950,.5,0),p=u("bandpass",2600,.4,.006),g=u("highpass",2300,.3,0),_=u("bandpass",1100,.5,0),v=(O,L,Y,se,q,G=0,z=.5,$=0)=>{const re=e.currentTime+G,fe=e.createOscillator();fe.type=O,fe.frequency.value=L,fe.detune.value=$;const Ie=e.createGain();if(Ie.gain.setValueAtTime(1e-4,re),Ie.gain.linearRampToValueAtTime(Y,re+se),Ie.gain.exponentialRampToValueAtTime(1e-4,re+se+q),fe.connect(Ie),Ie.connect(i),z>0){const ae=e.createGain();ae.gain.value=z,Ie.connect(ae).connect(s)}return fe.start(re),fe.stop(re+se+q+.05),fe},d=(O,L,Y,se,q,G,z=0,$=L,re=.4)=>{const fe=e.currentTime+z,Ie=e.createBufferSource();Ie.buffer=a;const ae=e.createBiquadFilter();ae.type=O,ae.Q.value=Y,ae.frequency.setValueAtTime(L,fe),ae.frequency.exponentialRampToValueAtTime(Math.max(20,$),fe+q+G);const ve=e.createGain();ve.gain.setValueAtTime(1e-4,fe),ve.gain.linearRampToValueAtTime(se,fe+q),ve.gain.exponentialRampToValueAtTime(1e-4,fe+q+G),Ie.connect(ae).connect(ve),ve.connect(i);const Ae=e.createGain();Ae.gain.value=re,ve.connect(Ae).connect(s),Ie.start(fe,Math.random()*2),Ie.stop(fe+q+G+.05)},m=(O,L,Y=0)=>{v("triangle",ho(O),L,.006,1.5,Y,.8),v("sine",ho(O)*3.01,L*.22,.004,.28,Y,.4)},M=(O,L,Y)=>{const se=[[.5,.5,5.2],[1,1,4.2],[1.19,.5,3.1],[1.5,.35,2.4],[2,.5,2.2],[2.74,.26,1.2],[3.76,.14,.7]];for(const[q,G,z]of se)v("sine",O*q,L*G,.003,z,Y,.9,(Math.random()-.5)*6);d("highpass",3200,.5,L*.25,.002,.05,Y)};let x=0,E=0,w=1,y=3,S=5,P=2,b=2,U=0,X=0;return{update(O,L){if(e.state!=="running")return;x+=O;const Y=e.currentTime,se=.5+.5*Math.sin(x*.62)*Math.sin(x*.27+1);f.gain.gain.setTargetAtTime(.018+se*.034,Y,.3),c.gain.gain.setTargetAtTime(.12+se*.05+L.speed*.06,Y,.4),h.gain.gain.setTargetAtTime(L.speed*.052,Y,.35),h.filter.frequency.setTargetAtTime(620+L.speed*700,Y,.4),g.gain.gain.setTargetAtTime(L.rain*.026,Y,.6),_.gain.gain.setTargetAtTime(L.rain*.034,Y,.6),L.rain>.2&&Math.random()<O*9*L.rain&&v("sine",900+Math.random()*1500,.006,.002,.05,0,.5),p.gain.gain.setTargetAtTime(.007*(1-L.night*.6),Y,1);const q=U;if(U+=O*2.6/Math.PI,L.effort>.25&&Math.floor(U)!==Math.floor(q)&&(d("bandpass",480+Math.random()*160,.8,.05*L.effort,.12,.42,0,260,.2),b<=0&&(b=2.2+Math.random()*3,v("sawtooth",150+Math.random()*40,.007,.05,.16,.05,.3).frequency.linearRampToValueAtTime(230,Y+.25))),b-=O,w-=O,w<=0){w=7.4,E=(E+1)%Bv.length;const G=.021+L.warmth*.017;Bv[E].forEach((z,$)=>{v("sine",ho(z),G*1.25,2.4,6.6,$*.12,.6,-4),v("triangle",ho(z),G*.5,2.8,6,$*.12,.7,5)})}if(y-=O,y<=0){y=(.62+Math.floor(Math.random()*4)*.62)*(2-L.warmth);const G=Du[Math.floor(Math.random()*(5+L.warmth*5))];m(G,.034+Math.random()*.018),Math.random()<.3&&m(G+(Math.random()<.5?7:12),.02,.31)}if(S-=O,S<=0&&(S=7+Math.random()*11,L.night<.35&&L.rain<.3))for(let G=0;G<2+Math.floor(Math.random()*2);G+=1){const z=v("sawtooth",1150,.007,.04,.26,G*.34,.9);z.frequency.setValueAtTime(980,Y+G*.34),z.frequency.linearRampToValueAtTime(1420,Y+G*.34+.09),z.frequency.linearRampToValueAtTime(860,Y+G*.34+.3)}if(P-=O,P<=0&&(P=.7+Math.random()*1.3,L.night>.3))for(let G=0;G<4;G+=1)v("sine",4150+Math.random()*90,.0045*L.night,.012,.035,G*.06,.4)},play(O){if(O==="bell")M(587.33,.15,0),M(587.33,.08,.42);else if(O==="answer")M(293.66,.14,.7),M(293.66,.12,2);else if(O==="board")m(4,.09),m(9,.08,.13),d("lowpass",210,.8,.22,.01,.12,0,90);else if(O==="land")m(7,.09),m(12,.09,.14),m(16,.08,.28);else if(O==="kindle"){const L=Du[X%Du.length];X+=1,m(12+L,.08),m(19+L%12,.05,.16),d("bandpass",1400,.7,.06,.06,.5,0,500)}else if(O==="crate")d("lowpass",260,1,.34,.005,.16,0,90),d("lowpass",320,1,.16,.005,.1,.13,120),m(9,.06,.1);else if(O==="cast")d("bandpass",400,.7,.1,.15,.6,0,240);else if(O==="bump")d("lowpass",170,1.2,.26,.005,.2,0,70,.3);else if(O==="rise")d("bandpass",700,3,.02,.5,.9,0,2300,.8);else if(O==="gull")S=0;else if(O==="net")d("bandpass",900,.6,.11,.05,.3,.12,380,.3),d("highpass",2400,.4,.03,.02,.22,.2,1800,.3);else if(O==="catch")m(16,.07),m(21,.06,.09),d("lowpass",420,1,.12,.004,.08,0,160);else if(O==="plant")d("lowpass",500,.9,.16,.01,.2,0,160),[0,7,14].forEach((L,Y)=>m(L+4,.07,.08+Y*.12));else if(O==="open")[4,9,16,21].forEach((L,Y)=>v("sine",ho(L),.035,.5,2.6,Y*.16,.9));else if(O==="aim")[7,12,16,19].forEach((L,Y)=>m(L,.085,Y*.11)),M(698.46,.03,.44);else if(O==="call")[12,16].forEach((L,Y)=>v("triangle",ho(L),.03,.05,.4,.9+Y*.28,.9));else if(O==="tap")m(-5,.05);else if(O==="hold")d("bandpass",520,.7,.12,.08,.7,0,220,.3);else if(O==="release"){const L=Du[Math.floor(Math.random()*5)];m(L+12,.04),d("bandpass",900,.8,.02,.2,.7,0,1500,.8)}else O==="last"&&([0,4,7,12,16,19,24].forEach((L,Y)=>m(L,.1,Y*.19)),M(349.23,.09,1.5))},burst(O){d("lowpass",240,.9,.34*O,.004,1,.3,45,.9);for(let L=0;L<9;L+=1)d("highpass",2600,.6,.012*O,.002,.04,.7+Math.random()*1.3,2600,.7)}}}function l0(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Lt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const f=n[c];let h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(f.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in f.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,c),u+=g}}if(t){let c=0;const f=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+c);c+=n[h].attributes.position.count}l.setIndex(f)}for(const c in s){const f=Hv(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(const c in o){const f=o[c][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<f;++h){const p=[];for(let _=0;_<o[c].length;++_)p.push(o[c][_][h]);const g=Hv(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function Hv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new nn(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const f=l/t;for(let h=0,p=c.count;h<p;h++)for(let g=0;g<t;g++){const _=c.getComponent(h,g);a.setComponent(h+f,g,_)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function na(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function oi(n,e,t,i){const r=new Float32Array(n*n),s=na(i);let o=.5,a=0,l=e;for(let u=0;u<t;u+=1){const c=new Float32Array(l*l);for(let h=0;h<c.length;h+=1)c[h]=s();const f=n/l;for(let h=0;h<n;h+=1){const p=h/f,g=Math.floor(p)%l,_=(g+1)%l;let v=p-Math.floor(p);v=v*v*(3-2*v);for(let d=0;d<n;d+=1){const m=d/f,M=Math.floor(m)%l,x=(M+1)%l;let E=m-Math.floor(m);E=E*E*(3-2*E);const w=c[g*l+M],y=c[g*l+x],S=c[_*l+M],P=c[_*l+x];r[h*n+d]+=o*(w+(y-w)*E+(S-w)*v+(w-y-S+P)*E*v)}}a+=o,o*=.5,l*=2}for(let u=0;u<r.length;u+=1)r[u]/=a;return r}function ms(n,e,t,i){const r=n.canvas2d(e,e),s=n.canvas2d(e,e),o=r.getContext("2d"),a=s.getContext("2d");if(o&&a){const u=o.createImageData(e,e),c=a.createImageData(e,e),f=[1,.5];for(let h=0;h<e;h+=1)for(let p=0;p<e;p+=1){const g=h*e+p;i(p,h,g,f);const _=Math.max(0,Math.min(1,f[0]))*255,v=(1-f[0])*t*255;u.data[g*4]=Math.min(255,_+v),u.data[g*4+1]=_,u.data[g*4+2]=Math.max(0,_-v),u.data[g*4+3]=255;const d=Math.max(0,Math.min(1,f[1]))*255;c.data[g*4]=d,c.data[g*4+1]=d,c.data[g*4+2]=d,c.data[g*4+3]=255}o.putImageData(u,0,0),a.putImageData(c,0,0)}const l=(u,c)=>{const f=new hE(u);return f.wrapS=Hs,f.wrapT=Hs,f.anisotropy=4,c&&(f.colorSpace=hi),f};return{map:l(r,!0),bump:l(s,!1)}}const yt=256;function Jb(n){const e=oi(yt,4,5,11),t=oi(yt,32,3,12),i=na(5),r=[];for(let o=0;o<8;o+=1)r.push(i());const s=yt/8;return ms(n,yt,.16,(o,a,l,u)=>{const c=Math.floor(a/s),f=a%s/s,h=((o>>3)+c*37)%yt,p=e[(a*3+c*61)%yt*yt+h],g=Math.min(1,Math.min(f,1-f)*11),_=Math.abs((o+c*97)%yt-128)<1.2?.78:1,v=.5+.5*Math.sin((p*9+f*2)*6.28);u[0]=(.56+r[c]*.2+v*.1+t[l]*.16)*(.4+.6*g)*_,u[1]=(.55+v*.14+t[l]*.2)*g*_})}function Rp(n){const e=oi(yt,3,6,21),t=oi(yt,40,2,22);return ms(n,yt,.1,(i,r,s,o)=>{o[0]=.7+e[s]*.34+(t[s]-.5)*.08,o[1]=e[s]*.6+t[s]*.4})}function Qb(n){const e=oi(yt,8,5,31),t=na(9),i=[];for(let r=0;r<128;r+=1)i.push(t());return ms(n,yt,.12,(r,s,o,a)=>{const l=Math.floor(s/32),u=r/32+l%2*.5,c=Math.floor(u)%8,f=u-Math.floor(u)-.5,h=s%32/32,p=Math.sqrt(Math.max(0,1-f*f*3.6));a[0]=(.5+i[l*8+c]*.26+e[o]*.2)*(.45+.55*p)*(.5+.5*Math.min(1,h*5)),a[1]=p*(.35+h*.55)+e[o]*.08})}function jb(n){const e=oi(yt,5,6,41),t=oi(yt,48,2,42),i=na(13),r=[];for(let s=0;s<64;s+=1)r.push(i());return ms(n,yt,.07,(s,o,a,l)=>{const u=(e[a]-.5)*9,c=Math.floor(((o+u)%yt+yt)%yt/42.667),f=((o+u)%yt+yt)%42.667/42.667,h=((s+u+c*29)%yt+yt)%yt/64,p=h-Math.floor(h),g=Math.min(1,Math.min(Math.min(p,1-p)*14,Math.min(f,1-f)*10));l[0]=(.5+r[(c*7+Math.floor(h))%64]*.22+e[a]*.3+(t[a]-.5)*.2)*(.5+.5*g),l[1]=(.4+e[a]*.45+t[a]*.15)*(.25+.75*g)})}function eR(n){const t=oi(512,6,7,51),i=oi(512,96,2,52);return ms(n,512,.08,(r,s,o,a)=>{const l=Math.pow(i[o],1.6);a[0]=.42+t[o]*.42+l*.42,a[1]=t[o]*.45+l*.75})}function tR(n){const e=oi(yt,12,3,61),t=oi(yt,40,2,62);return ms(n,yt,-.06,(i,r,s,o)=>{const a=Math.min(1,Math.max(0,(e[s]-.3)*2.4));o[0]=.34+a*.42+t[s]*.3,o[1]=a*.7+t[s]*.3})}function nR(n){const e=oi(yt,4,4,71);return ms(n,yt,.05,(t,i,r,s)=>{const o=.5+.25*Math.sin(t*.785)+.25*Math.sin(i*.785+(t&8?3.14:0));s[0]=.72+e[r]*.24+o*.08,s[1]=e[r]*.65+o*.35})}function u0(n){const e=oi(yt,24,3,81);return ms(n,yt,.08,(t,i,r,s)=>{const o=Math.pow(Math.abs(Math.sin(i/yt*Math.PI*9)),.5);s[0]=.66+o*.24+e[r]*.16,s[1]=o*.8+e[r]*.2})}function iR(){const e=oi(256,5,5,91),t=new Uint8Array(256*256*4);for(let r=0;r<256;r+=1)for(let s=0;s<256;s+=1){const o=r*256+s,a=e[r*256+(s+1)%256]-e[r*256+(s+256-1)%256],l=e[(r+1)%256*256+s]-e[(r+256-1)%256*256+s];t[o*4]=Math.max(0,Math.min(255,128+a*1500)),t[o*4+1]=Math.max(0,Math.min(255,128+l*1500)),t[o*4+2]=e[o]*255,t[o*4+3]=255}const i=new xh(t,256,256,Ti);return i.wrapS=Hs,i.wrapT=Hs,i.magFilter=Sn,i.minFilter=yr,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}const rR={wood:1.7,plaster:4,tile:2.6,stone:3.2,leaf:2.6,cloth:.7,brass:1},gy=n=>n.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (any(isnan(normal)) || any(isinf(normal))) normal = nonPerturbedNormal;
if (any(isnan(normal)) || any(isinf(normal))) normal = vec3(0.0, 0.0, 1.0);`);function vy(n){const e=new Jc(n);return e.onBeforeCompile=t=>{t.fragmentShader=gy(t.fragmentShader)},e}function sR(n){const e=(r,s,o,a=us)=>vy({map:r.map,bumpMap:r.bump,bumpScale:o,roughness:s,vertexColors:!0,side:a}),t=Jb(n),i=e(Rp(n),.32,.4);return i.metalness=.85,{wood:e(t,.78,2.4,ei),plaster:e(Rp(n),.92,1.2),tile:e(Qb(n),.82,4),stone:e(jb(n),.95,4),leaf:e(tR(n),.9,3),cloth:e(nR(n),.96,1.2,ei),brass:i}}const Pf=new ot,oR=new $n,aR=new xi,lR=new D,Cp=new D,Iu=new Pe;function ke(n,e,t,i=0,r=1,s=r,o=r,a=0,l=0){return new ot().compose(lR.set(n,e,t),aR.setFromEuler(oR.set(a,i,l,"YXZ")),Cp.set(r,s,o))}class Wn{constructor(){this.frame=new ot,this.bins=new Map}add(e,t,i,r){const s=t.index?t.toNonIndexed():t.clone();s.attributes.normal||s.computeVertexNormals();const o=s.attributes.position,a=s.attributes.normal,l=o.count,u=new Float32Array(l*2),c=new Float32Array(l*3);Iu.setHex(i);const f=r?Cp.setFromMatrixScale(r):Cp.set(1,1,1),h=rR[e];for(let g=0;g<l;g+=1){const _=Math.abs(a.getX(g)),v=Math.abs(a.getY(g)),d=Math.abs(a.getZ(g)),m=o.getX(g)*f.x,M=o.getY(g)*f.y,x=o.getZ(g)*f.z,E=v>_&&v>d?m:_>d?x:m,w=v>_&&v>d?x:M;u[g*2]=E/h,u[g*2+1]=w/h,c[g*3]=Iu.r,c[g*3+1]=Iu.g,c[g*3+2]=Iu.b}for(const g of["uv1","uv2","tangent"])s.getAttribute(g)&&s.deleteAttribute(g);s.setAttribute("uv",new nn(u,2)),s.setAttribute("color",new nn(c,3)),Pf.copy(this.frame),r&&Pf.multiply(r),s.applyMatrix4(Pf);const p=this.bins.get(e);p?p.push(s):this.bins.set(e,[s])}box(e,t,i,r,s,o,a,l,u=0,c=0,f=0){this.add(e,new ea(t,i,r),l,ke(s,o,a,u,1,1,1,c,f))}post(e,t,i,r,s,o,a,l,u=8){this.add(e,new En(t,i,r,u),l,ke(s,o,a))}bar(e,t,i,r,s,o=5){const a=t.distanceTo(i),l=t.clone().add(i).multiplyScalar(.5),u=new xi().setFromUnitVectors(new D(0,1,0),i.clone().sub(t).normalize());this.add(e,new En(r,r,a,o),s,new ot().compose(l,u,new D(1,1,1)))}build(e,t,i=!0){for(const[r,s]of this.bins){const o=l0(s,!1);for(const l of s)l.dispose();const a=new xn(o,e[r]);a.castShadow=i,a.receiveShadow=!0,t.add(a)}this.bins.clear()}}function wa(n,e,t){const i=n/2,r=t/2,s=new Lt;return s.setAttribute("position",new qe([-i,0,r,i,0,r,i,e,0,-i,0,r,i,e,0,-i,e,0,i,0,-r,-i,0,-r,-i,e,0,i,0,-r,-i,e,0,i,e,0,i,0,r,i,0,-r,i,e,0,-i,0,-r,-i,0,r,-i,e,0,-i,0,-r,i,0,-r,i,0,r,-i,0,-r,i,0,r,-i,0,r],3)),s.computeVertexNormals(),s}function Uu(n,e,t,i){const r=new i0(1,n),s=r.attributes.position;for(let o=0;o<s.count;o+=1){const a=s.getX(o),l=s.getY(o),u=s.getZ(o),c=1+e*(Math.sin(a*4.1+t)*Math.sin(l*3.7+t*2.3)+Math.sin(u*5.3+t*1.7)*.6);s.setXYZ(o,a*c,l*c,u*c),i||r.attributes.normal.setXYZ(o,a,l,u)}return i&&r.computeVertexNormals(),r}const $i=Math.PI*2,Qt=(n,e,t)=>Math.max(e,Math.min(t,n)),Mt=(n,e,t)=>n+(e-n)*t,Ct=(n,e,t)=>{const i=Qt((t-n)/(e-n),0,1);return i*i*(3-2*i)},Xn=(n,e)=>{let t=(n-e)%$i;return t>Math.PI&&(t-=$i),t<-Math.PI&&(t+=$i),t},Fu=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function Yr(n,e){const t=Math.floor(n),i=Math.floor(e),r=n-t,s=e-i,o=r*r*(3-2*r),a=s*s*(3-2*s);return Mt(Mt(Fu(t,i),Fu(t+1,i),o),Mt(Fu(t,i+1),Fu(t+1,i+1),o),a)}function Ws(n){return 74+4.5*Math.sin(2*n+.7)+2.6*Math.sin(3*n+2.1)+.9*Math.sin(7*n+.4)}function mc(n){const e=Math.abs(Xn(n,.92));return 1-Ct(1.02,1.14,e)}const ui=1.1;function xy(n,e,t,i){const r=Math.abs(Xn(n,Math.PI)),s=Math.max(-7,e*.35-.35);let o=s;if(e>0){const l=Ct(12,105,e)*(13+30*Yr(t/62+9,i/62+4))+(Yr(t/13,i/13)-.3)*1.5*Ct(5,18,e),u=-.35+Math.min(e,14)*.17+l,c=Math.min(ui,-.35+e*3)+Math.max(0,e-12.5)*.2+l*.7*Ct(38,80,e);o=Mt(u,c,mc(n))}const a=1-Ct(.62,1,r);if(a>0){const l=e<=0?s:-.35+Math.sin(Math.PI*Qt(e/26,0,1))*(4.4+Yr(t/7,i/7)*1.6)-Math.max(0,e-24)*.4;o=Mt(o,Math.max(-7,l),a)}return Mt(o,-7,1-Ct(.24,.34,r))}function ti(n,e){const t=Math.atan2(e,n);return xy(t,Math.hypot(n,e)-Ws(t),n,e)}const Gt=1.18,uR={halfWidth:3.6,halfDepth:1.7};function Ou(n,e,t){const i=Ws(e)-13,r=-Math.cos(e),s=-Math.sin(e),o=-r*i,a=-s*i;return{name:n,called:n.endsWith("Quay")?n:`the ${n}`,angle:e,x:o,z:a,ox:r,oz:s,turn:Math.atan2(r,s),bx:o+r*3.25,bz:a+s*3.25,walk:t}}const Jn=0,zr=1,Hr=2,Pp=3,st=[Ou("Ferry Steps",.28,14.2),Ou("Market Quay",1.42,14.2),Ou("Teahouse",-.74,20),Ou("Boatyard",-1.8,20)];function os(n,e,t){return{x:n.x+n.oz*e+n.ox*t,z:n.z-n.ox*e+n.oz*t}}const fr=(n,e)=>({x:Math.cos(n)*e,z:Math.sin(n)*e}),Us=[fr(.86,45),fr(1.98,47),fr(2.62,34),fr(-2.62,42),fr(-1.26,47),fr(-.2,43),fr(2.02,22),fr(-.95,23)],Gv=Math.PI-.5,Ht={...fr(Gv,Ws(Gv)+11),hears:42},Ea={x:-4,z:0,radius:20},$o={x:-104,z:-4};function cR(n,e){const t=n.x,i=n.z;for(const s of st)Lf(n,s.x,s.z,s.x-s.ox*s.walk,s.z-s.oz*s.walk,1.2+e),Lf(n,s.x+s.oz*2,s.z-s.ox*2,s.x-s.oz*2,s.z+s.ox*2,1.65+e);for(const s of Us)Lf(n,s.x,s.z,s.x,s.z,.5+e);const r=ti(n.x,n.z);if(r>-1){const o=ti(n.x+.6,n.z)-ti(n.x-.6,n.z),a=ti(n.x,n.z+.6)-ti(n.x,n.z-.6),l=Math.hypot(o,a)||1,u=Math.min(.6,(r+1)*1.2);n.x-=o/l*u,n.z-=a/l*u}return Math.hypot(n.x-t,n.z-i)}function Lf(n,e,t,i,r,s){const o=i-e,a=r-t,l=o*o+a*a,u=l>0?Qt(((n.x-e)*o+(n.z-t)*a)/l,0,1):0,c=n.x-(e+o*u),f=n.z-(t+a*u),h=Math.hypot(c,f);if(!(h>=s)){if(h<.001){n.x+=s;return}n.x+=c/h*(s-h),n.z+=f/h*(s-h)}}function Ji(n,e,t){return Math.sin(n*.23+t*.9)*.055+Math.sin(e*.31-t*.72+1.3)*.045+Math.sin((n+e)*.11+t*.45)*.05}const lt={oranges:46,shower:104,showerEnds:158,bowEnds:208,keeper:198,lastBoarding:286,show:300,showEnds:342,farewell:345,last:366,ends:430,epilogue:6},Ta=[[0,-60],[95,30],[190,125],[290,205],[430,330]];function Vv(n){for(let e=1;e<Ta.length;e+=1){const[t,i]=Ta[e-1],[r,s]=Ta[e];if(n<=r)return Mt(i,s,Qt((n-t)/(r-t),0,1))}return Ta[Ta.length-1][1]}function hR(n){const e=Math.floor((990+n*.7)/5)*5;return`${Math.floor(e/60)-12}:${String(e%60).padStart(2,"0")} pm`}function Wv(n,e){return e.cloud=Ct(lt.shower-16,lt.shower+8,n)*(1-Ct(lt.showerEnds-14,lt.showerEnds+14,n)),e.rain=Ct(lt.shower,lt.shower+14,n)*(1-Ct(lt.showerEnds-12,lt.showerEnds,n)),e.bow=Ct(lt.showerEnds-10,lt.showerEnds+8,n)*(1-Ct(lt.bowEnds-24,lt.bowEnds,n)),e.mist=Ct(212,246,n)*(1-Ct(276,306,n)),e}const fR=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = clamp(aSize * uScale / max(0.1, -mv.z), 1.5, uScale * 0.05);
  gl_Position = projectionMatrix * mv;
}`,dR=`
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Aa=15;class pR{constructor(e){this.capacity=e,this.count=0,this.geometry=new Lt,this.uniforms={uScale:{value:600}},this.data=new Float32Array(e*Aa),this.positions=new nn(new Float32Array(e*3),3).setUsage(Is),this.colours=new nn(new Float32Array(e*4),4).setUsage(Is),this.sizes=new nn(new Float32Array(e),1).setUsage(Is),this.geometry.setAttribute("position",this.positions),this.geometry.setAttribute("aColor",this.colours),this.geometry.setAttribute("aSize",this.sizes),this.points=new cE(this.geometry,new an({uniforms:this.uniforms,vertexShader:fR,fragmentShader:dR,blending:gl,depthWrite:!1,transparent:!0})),this.points.frustumCulled=!1,this.points.renderOrder=5}emit(e){if(this.count>=this.capacity)return;const t=this.count*Aa,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,i[t+14]=e.trail??0,this.count+=1}kindle(e,t,i,r=16){for(let s=0;s<r;s+=1){const o=Math.random()*6.28,a=.3+Math.random()*1.1;this.emit({x:e,y:t,z:i,vx:Math.cos(o)*a,vy:.3+Math.random()*1.3,vz:Math.sin(o)*a,life:.8+Math.random()*1.1,size:.09+Math.random()*.07,r:2.2,g:1.1,b:.35,lift:-.4,drag:1.1})}}clear(){this.count=0}update(e,t,i){const r=this.data,s=this.count;let o=0;for(;o<this.count;){const a=o*Aa;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const c=this.count*Aa;c!==a&&r.copyWithin(a,c,c+Aa);continue}const l=Math.exp(-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const u=r[a+6]/r[a+7];r[a+14]>0&&u>.25&&o<s&&Math.random()<e*14&&this.emit({x:r[a],y:r[a+1],z:r[a+2],vx:0,vy:0,vz:0,life:.5,size:r[a+8]*.6,r:r[a+9]*.4,g:r[a+10]*.4,b:r[a+11]*.4,lift:-1}),this.positions.setXYZ(o,r[a],Math.max(.05,r[a+1]),r[a+2]),this.colours.setXYZW(o,r[a+9],r[a+10],r[a+11],Math.min(1,u*2.2)*Math.min(1,(1-u)*12)),this.sizes.setX(o,r[a+8]*(.5+.5*u)),o+=1}this.geometry.setDrawRange(0,this.count),this.positions.needsUpdate=!0,this.colours.needsUpdate=!0,this.sizes.needsUpdate=!0,this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}}const zu=[[2.6,1.15,.35],[2.4,.5,.42],[.7,1.5,2.6],[2.3,1.9,1.1],[.8,2.2,1.2],[2,.7,2.3]];class mR{constructor(e,t,i,r){this.sparks=e,this.amount=t,this.burstSound=i,this.riseSound=r,this.light=0,this.colour=new Pe,this.shells=[]}launch(){this.shells.push({x:$o.x+(Math.random()-.5)*8,y:1,z:$o.z+(Math.random()-.5)*66,rise:27,top:32+Math.random()*20,kind:Math.floor(Math.random()*zu.length)}),this.riseSound()}clear(){this.shells=[],this.light=0}update(e){this.light*=Math.exp(-e*2.6);for(let t=this.shells.length-1;t>=0;t-=1){const i=this.shells[t];i.rise=Math.max(7,i.rise-e*7),i.y+=i.rise*e,this.sparks.emit({x:i.x,y:i.y,z:i.z,vx:(Math.random()-.5)*.6,vy:-1.5,vz:(Math.random()-.5)*.6,life:.8,size:.9,r:1.6,g:1,b:.5,lift:-2}),!(i.y<i.top)&&(this.shells.splice(t,1),this.burst(i.x,i.y,i.z,i.kind))}}burst(e,t,i,r){const[s,o,a]=zu[r],[l,u,c]=zu[(r+2)%zu.length],f=23+Math.random()*13,h=r%3===0,p=r%3===1;for(let g=0;g<this.amount;g+=1){const _=1-2*(g+.5)/this.amount,v=g*2.39996,d=Math.sqrt(1-_*_),m=p&&g%3===0,M=f*(m?.55:.94+Math.random()*.12);this.sparks.emit({x:e,y:t,z:i,vx:Math.cos(v)*d*M,vy:_*M,vz:Math.sin(v)*d*M,life:(h?3.4:2.4)*(.8+Math.random()*.4),size:h?1.5:1.8,r:m?l:s,g:m?u:o,b:m?c:a,lift:h?-4.6:-3,drag:h?1.05:1.25,trail:h||g%4===0?1:0})}this.light=1,this.colour.setRGB(s/2.6,o/2.6,a/2.6),this.burstSound(f/36)}}class gR{constructor(e,t){this.birds=[],this.startle=0,this.matrix=new ot,this.turn=new xi,this.lean=new $n,this.at=new D,this.size=new D;const i=new Lt;i.setAttribute("position",new qe([0,0,.18,0,0,-.14,-.62,0,-.06,-.62,0,-.06,0,0,-.14,-.6,0,-.14,0,0,.18,.62,0,-.06,0,0,-.14,.62,0,-.06,.6,0,-.14,0,0,-.14,0,.05,.3,-.07,0,-.05,.07,0,-.05,-.07,0,-.05,0,.02,-.42,.07,0,-.05],3));const r=i.attributes.position.count;i.setAttribute("normal",new qe(new Array(r*3).fill(0).map((s,o)=>o%3===1?1:0),3)),i.setAttribute("uv",new qe(new Array(r*2).fill(.4),2)),i.setAttribute("color",new qe(new Array(r*3).fill(.94),3)),this.mesh=new Er(i,t,9),this.mesh.frustumCulled=!1;for(let s=0;s<9;s+=1)this.birds.push({radius:8+s*3.4,height:9+s*5%11,speed:(.32+s%4*.06)*(s%2?1:-1),from:s*1.9,x:s%3===0?-48:s%3===1?14:26,z:s%3===0?30:s%3===1?42:-34});e.add(this.mesh)}scatter(){this.startle=1}update(e,t,i){if(this.mesh.visible=i<.6,!this.mesh.visible)return;this.startle=Math.max(0,this.startle-e*.25);const r=this.mesh.geometry.attributes.position,s=Math.sin(t*7.5)*(.12+this.startle*.2)+.1;for(let o=0;o<12;o+=1)Math.abs(r.getX(o))>.5&&r.setY(o,s);r.needsUpdate=!0,this.birds.forEach((o,a)=>{const l=o.from+t*o.speed,u=o.radius+this.startle*6,c=i*60;this.at.set(o.x+Math.cos(l)*u-c,o.height+Math.sin(t*.4+a)*1.4+this.startle*4+i*20,o.z+Math.sin(l)*u),this.turn.setFromEuler(this.lean.set(0,o.speed>0?-l:-l+Math.PI,o.speed>0?.3:-.3,"YXZ")),this.mesh.setMatrixAt(a,this.matrix.compose(this.at,this.turn,this.size.setScalar(1.25)))}),this.mesh.instanceMatrix.needsUpdate=!0}}const Xv=[16753226,16742970,16762995,15881274,16757084,16355197];function Xs(n){const e=new Jc(n);return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aGlow;
attribute float aPaper;
varying vec3 vLamp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLamp = aGlow * aPaper;`),t.fragmentShader=gy(t.fragmentShader).replace("#include <common>",`#include <common>
varying vec3 vLamp;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec3 facing = normalize(vViewPosition);
totalEmissiveRadiance += vLamp * (0.42 + 0.58 * pow(abs(dot(normal, facing)), 1.4)) * diffuseColor.g;`)},e}function qr(n,e,t){const i=n.index?n.toNonIndexed():n,r=i.attributes.position.count,s=new Pe(e),o=new Float32Array(r*3);for(let a=0;a<r;a+=1)o[a*3]=s.r,o[a*3+1]=s.g,o[a*3+2]=s.b;return i.setAttribute("color",new nn(o,3)),i.setAttribute("aPaper",new nn(new Float32Array(r).fill(t),1)),i}function c0(){const n=[[.12,-.72],[.22,-.66],[.29,-.54],[.31,-.42],[.29,-.3],[.22,-.18],[.12,-.12]].map(([o,a])=>new Se(o,a)),e=qr(new Il(n,12),16777215,1),t=qr(new En(.12,.13,.05,10).translate(0,-.1,0),3809302,0),i=qr(new En(.13,.11,.05,10).translate(0,-.74,0),3809302,0),r=qr(new En(.012,.012,.12,4).translate(0,-.03,0),3809302,0),s=qr(new Cr(.045,.2,6).translate(0,-.86,0),11024170,.25);return l0([e,t,i,r,s],!1)}const Gr=class Gr{constructor(){this.hung=[],this.counts=new Map,this.litAt=new Map,this.level=new Float32Array(0),this.glow=new tr(new Float32Array(3),3),this.mesh=null,this.rand=na(77),this.tints=[]}hang(e,t,i,r,s,o=Xv[Math.floor(this.rand()*Xv.length)]){const a=this.counts.get(s)??0;this.counts.set(s,a+1),this.hung.push({x:e,y:t,z:i,size:r,colour:o,group:s,order:a,sway:this.rand()*6.28})}string(e,t,i,r,s,o,a=.8){const l=c=>new D().lerpVectors(t,i,c).add(new D(0,-s*4*c*(1-c),0)),u=Math.max(4,r+1);for(let c=0;c<u;c+=1)e.bar("wood",l(c/u),l((c+1)/u),.018,3877666,3);for(let c=1;c<=r;c+=1){const f=l(c/(r+1));this.hang(f.x,f.y,f.z,a,o)}}build(e,t){const i=u0(e),r=c0(),s=this.hung.length;this.level=new Float32Array(s),this.glow=new tr(new Float32Array(s*3),3),this.glow.setUsage(Is),r.setAttribute("aGlow",this.glow);const o=new Er(r,Xs({map:i.map,bumpMap:i.bump,bumpScale:1.4,roughness:.8,vertexColors:!0}),s);this.tints=this.hung.map(a=>new Pe(a.colour)),this.hung.forEach((a,l)=>o.setColorAt(l,new Pe(a.colour).lerp(new Pe(16777215),.25))),o.frustumCulled=!1,this.mesh=o,t.add(o),this.update(0,0,0)}isLit(e){return this.litAt.has(e)}light(e,t){this.litAt.has(e)||this.litAt.set(e,t)}dark(){this.litAt.clear(),this.level.fill(0)}update(e,t,i){const r=this.mesh;if(!r)return;const{matrix:s,turn:o,lean:a,at:l,size:u}=Gr,c=1.05+i*1.15,f=this.glow.array;for(let h=0;h<this.hung.length;h+=1){const p=this.hung[h],g=this.litAt.get(p.group),_=g!==void 0&&t>=g+p.order*.09?1:0;this.level[h]+=(_-this.level[h])*Math.min(1,e*2.4);const v=this.level[h]*c*(.94+.06*Math.sin(t*5.3+p.sway*7)),d=this.tints[h];f[h*3]=d.r*v,f[h*3+1]=d.g*v,f[h*3+2]=d.b*v;const m=Math.sin(t*1.1+p.sway)*.07;s.compose(l.set(p.x,p.y,p.z),o.setFromEuler(a.set(m,p.sway,m*.7)),u.setScalar(p.size)),r.setMatrixAt(h,s)}this.glow.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0}};Gr.matrix=new ot,Gr.turn=new xi,Gr.lean=new $n,Gr.at=new D,Gr.size=new D;let Lp=Gr;const Yv=[14724230,13077090,9263676,15779234,11038795];class h0{constructor(e,t,i){this.group=new Kt,this.arm=new Kt,this.other=new Kt,this.body=new Kt,this.lifted=0,this.brolly=new Kt,this.sheltered=0;const r=Yv[i%Yv.length],s=new Wn,o=[[.02,0],[.27,.02],[.25,.3],[.2,.62],[.22,.9],[.17,1.06],[.07,1.13]].map(([l,u])=>new Se(l,u));s.add("cloth",new Il(o,12),t.coat,ke(0,.12,0,0,1,1,.82)),s.add("cloth",new gr(.12,.05,6,12),t.hat,ke(0,1.24,0,0,1,1,1,Math.PI/2)),s.box("wood",.12,.14,.24,-.11,.07,.03,3811872),s.box("wood",.12,.14,.24,.11,.07,.03,3811872),s.add("plaster",new $t(.155,14,10),r,ke(0,1.4,0,0,1,1.12,1)),s.add("plaster",new $t(.03,6,5),r,ke(0,1.39,.155)),s.add("wood",new $t(.02,6,5),1905938,ke(-.055,1.43,.14)),s.add("wood",new $t(.02,6,5),1905938,ke(.055,1.43,.14)),t.hatKind==="straw"?s.add("wood",new Cr(.36,.2,16),14267756,ke(0,1.6,0)):t.hatKind==="cap"?(s.add("cloth",new $t(.17,12,8,0,6.29,0,1.6),t.hat,ke(0,1.45,0)),s.box("cloth",.2,.025,.14,0,1.47,.19,t.hat)):s.add("cloth",new $t(.18,12,8,0,6.29,0,2),t.hat,ke(0,1.42,-.025)),s.build(e,this.body);for(const[l,u]of[[this.arm,1],[this.other,-1]]){const c=new Wn;c.add("cloth",new En(.055,.075,.46,7),t.coat,ke(0,-.21,0)),c.add("plaster",new $t(.06,8,6),r,ke(0,-.47,0)),c.build(e,l),l.position.set(u*.2,1.08,0),this.body.add(l)}const a=new Wn;a.add("cloth",new Cr(.78,.34,9,1,!0),t.hatKind==="straw"?11882556:t.hat,ke(0,.95,0)),a.add("cloth",new En(.02,.02,1.15,5),3811872,ke(0,.5,0)),a.build(e,this.brolly),this.brolly.position.set(-.24,1.02,.14),this.brolly.visible=!1,this.body.add(this.brolly),this.group.add(this.body),this.group.scale.setScalar(t.size)}shelter(e,t){this.sheltered+=((t?1:0)-this.sheltered)*Math.min(1,e*4),this.brolly.visible=this.sheltered>.03,this.brolly.visible&&(this.brolly.scale.set(this.sheltered,1,this.sheltered),this.other.rotation.set(-1.5*this.sheltered,0,-.1))}pose(e,t,i,r,s){this.lifted+=((i?1:0)-this.lifted)*Math.min(1,e*6);const o=Math.sin(t*8)*.6*r;this.arm.rotation.set(o,0,.16+this.lifted*(2.5+Math.sin(t*7.5)*.34)),this.other.rotation.set(-o,0,-.16),this.body.position.y=(s?-.3:0)+Math.abs(Math.sin(t*8))*.05*r+Math.sin(t*1.7)*.006,this.body.rotation.z=Math.sin(t*1.3)*.02+this.lifted*Math.sin(t*3.7)*.03}hold(e,t){const i=Math.sin(e*2.6)*.35*t;this.arm.rotation.set(-1.1+i,0,.1),this.other.rotation.set(-1+i,0,-.1),this.body.rotation.x=i*.22}}const Np=(n,e)=>e*(n<0?1-Math.pow(-n,2.6)*.38:Math.pow(1-Math.pow(n,2.3),.72)),_y=n=>.52+Math.pow(Math.abs(n),2.4)*(n>0?.62:.34);function vR(n,e){const r=[],s=[];for(let l=0;l<=22;l+=1){const u=l/22*2-1,c=Math.max(.02,Np(u,e)),f=_y(u),h=-.42+Math.pow(Math.abs(u),4)*.34;for(let p=0;p<=14;p+=1){const g=p/14*2-1,_=Math.abs(g),v=Math.sign(g)*c*Math.pow(Math.sin(_*Math.PI/2),.62),d=_*5%1*.018;r.push(v+Math.sign(g)*d,h+(f-h)*Math.pow(_,1.9),u*n/2+(u>.9?(_-.5)*.3:0))}}for(let l=0;l<22;l+=1)for(let u=0;u<14;u+=1){const c=l*15+u;s.push(c,c+14+1,c+1,c+1,c+14+1,c+14+2)}const o=r.length/3;r.push(0,.3,-n/2);for(let l=0;l<14;l+=1)s.push(o,l,l+1);const a=new Lt;return a.setAttribute("position",new qe(r,3)),a.setIndex(s),a.computeVertexNormals(),a}function Ja(n,e,t,i,r,s=new ot){n.add("wood",vR(e,t),i,s);const o=new K1,a=[];for(let l=0;l<=16;l+=1){const u=l/16*1.9-.95;a.push(new Se(Np(u,t)*.93,-u*e/2))}for(let l=16;l>=0;l-=1)a.push(new Se(-a[l].x,a[l].y));o.setFromPoints(a),n.add("wood",new r0(o).rotateX(-Math.PI/2).translate(0,.16,0),12159576,s);for(const l of[-1,1]){const u=[];for(let c=0;c<=14;c+=1){const f=c/14*2-1;u.push(new D(l*(Np(f,t)+.03),_y(f)+.02,f*e/2+(f>.9?.15:0)))}n.add("wood",new s0(new V1(u),26,.055,6),r,s)}}const xR=7.4,_R=1.22,qv=[{x:-.62,z:.75,turn:Math.PI/2},{x:.62,z:.75,turn:-Math.PI/2},{x:-.62,z:-.35,turn:Math.PI/2},{x:.62,z:-.35,turn:-Math.PI/2}],yy=.2,$v=new D(0,.36,1.85),yR=new D(0,.5,-.9),MR=new D(0,.72,.5),SR=1.2,Dp=8.4;class wR{constructor(e){this.group=new Kt,this.lampAt=new D,this.x=0,this.z=0,this.heading=0,this.speed=0,this.berth=null,this.settled=!1,this.turning=0,this.roll=0,this.pitch=0,this.effort=0,this.tilt=new Kt,this.oar=new Kt,this.bell=new Kt,this.bellSwing=0,this.bellSpeed=0,this.lampLevel=0,this.net=new Kt,this.swing=0,this.netSide=1,this.resting=0,this.flare=0,this.cargo=[],this.aboard={pods:0,candles:0,tea:!1};const t=new Wn;Ja(t,xR,_R,9065008,14266480);for(const h of[-2.2,-1.2,-.2,.8,1.8])t.box("wood",2,.07,.09,0,.19,h,8014892);for(const h of[-1,1]){t.box("wood",.42,.07,2.5,h*.72,.5,.2,13212259);for(const p of[-.9,.2,1.3])t.box("wood",.3,.3,.08,h*.74,.32,p,9133111)}t.box("wood",1.3,.34,.5,0,.36,-1.75,7292202),t.box("brass",.16,.12,.03,0,.42,-1.49,14726234),t.post("wood",.045,.07,3.1,0,1.7,1.25,1012e4),t.box("wood",.9,.06,.06,0,2.95,1.25,1012e4),t.post("wood",.04,.05,1.25,0,1.55,3.42,1012e4),t.post("wood",.04,.05,2.2,.5,1.5,-3.2,1012e4),t.box("wood",.07,.9,.07,-.3,.6,2.62,8014892),t.box("wood",.07,.9,.07,.3,.6,2.62,8014892),t.box("wood",.78,.08,.1,0,1.08,2.62,8014892),t.add("cloth",new gr(.2,.045,6,14),14205850,ke(-.55,.23,-2.35,0,1,1,1,Math.PI/2)),t.add("cloth",new gr(.16,.045,6,14),14205850,ke(-.55,.3,-2.35,0,1,1,1,Math.PI/2)),t.box("plaster",1.1,.2,.04,0,.55,-3.74,3103338);const i=(h,p,g)=>{const _=[];for(let v=0;v<=8;v+=1){const d=v/8;_.push(new D().lerpVectors(h,p,d).add(new D(0,-g*4*d*(1-d),0)))}for(let v=0;v<8;v+=1)t.bar("wood",_[v],_[v+1],.012,3877666,3);return _},r=i(new D(0,3.2,1.25),new D(0,2.15,3.42),.14),s=i(new D(0,3.2,1.25),new D(.5,2.55,-3.2),.32);t.build(e,this.tilt);const o=[r[3],r[6],s[2],s[4],s[6]],a=c0();this.glow=new tr(new Float32Array((o.length+1)*3),3),a.setAttribute("aGlow",this.glow);const l=new Er(a,Xs({roughness:.8,vertexColors:!0}),o.length+1);o.forEach((h,p)=>l.setMatrixAt(p,ke(h.x,h.y,h.z,p,.5))),l.setMatrixAt(o.length,ke(.42,2.92,1.25,0,.85));for(let h=0;h<=o.length;h+=1)l.setColorAt(h,new Pe(h%2?16761466:16751189));l.frustumCulled=!1,this.tilt.add(l);const u=new Wn,c=[[0,0],[.07,-.01],[.1,-.06],[.12,-.18],[.17,-.27],[.19,-.3],[.16,-.3]].map(([h,p])=>new Se(h,p));u.add("brass",new Il(c,18),15776078),u.add("brass",new $t(.045,8,6),12092974,ke(0,-.32,0)),u.build(e,this.bell),this.bell.position.set(0,1.03,2.62),this.tilt.add(this.bell);const f=new Wn;f.bar("wood",new D(0,.75,1),new D(0,-.75,-1.9),.04,13212259,6),f.box("wood",.24,.05,1,0,-.78,-1.95,11040319,0,-.48),f.build(e,this.oar),this.oar.position.set(-.25,.92,-3.35),this.tilt.add(this.oar),this.stow(e),this.pilot=new h0(e,{coat:3103338,hat:14205850,hatKind:"straw",size:1},1),this.pilot.group.position.set(-.2,yy,-2.75),this.tilt.add(this.pilot.group),this.group.add(this.tilt)}stow(e){const t=new Wn;t.bar("wood",new D(0,-.4,0),new D(0,2.3,0),.028,13212259,6),t.add("wood",new gr(.3,.022,6,18),9133111,ke(0,2.6,0)),t.add("cloth",new Cr(.29,.5,12,3,!0),15327174,ke(0,2.6,-.24,0,1,1,1,-Math.PI/2)),t.build(e,this.net),this.net.position.set(.78,.62,-2.35),this.tilt.add(this.net);const i=new Wn;i.add("wood",new En(.36,.28,.24,14,1,!0),11897436,ke(0,.32,-.9)),i.add("wood",new gr(.36,.03,6,16),9133111,ke(0,.44,-.9,0,1,1,1,Math.PI/2)),i.build(e,this.tilt);const r=(s,o,a,l,u,c)=>{const f=new Wn;c(f);const h=new Kt;f.build(e,h,!1),h.position.set(a,l,u),h.visible=!1,this.tilt.add(h),this.cargo.push({group:h,kind:s,place:o,size:0,speed:0})};for(let s=0;s<5;s+=1){const o=s*1.257;r("pod",s,s===4?0:Math.cos(o)*.19,s===4?.52:.42,-.9+(s===4?0:Math.sin(o)*.19),a=>{a.add("leaf",new $t(.1,10,8),8367714,ke(0,0,0,0,1,.8,1)),a.add("leaf",new Cr(.075,.2,8),16763343,ke(0,.12,0))})}for(let s=0;s<6;s+=1)r("candle",s,-.5+s*.2,.54,-1.75,o=>{o.post("plaster",.045,.05,.2,0,.1,0,16181970,9),o.post("plaster",.08,.08,.025,0,.012,0,14264650,10)});r("tea",0,0,.22,.35,s=>{s.box("wood",.5,.12,.4,0,.06,0,9133111),s.add("stone",new $t(.15,14,10),4612202,ke(0,.26,0,0,1,.85,1)),s.add("stone",new gr(.11,.016,5,12,Math.PI),3820114,ke(0,.34,0)),s.add("stone",new En(.02,.035,.16,7),4612202,ke(0,.29,.17,0,1,1,1,.9));for(const o of[-1,1])s.post("plaster",.045,.035,.06,o*.19,.15,.1,16050905,9)})}carry(e,t,i){this.aboard={pods:e,candles:t,tea:i}}ring(){this.bellSpeed=9,this.flare=1}dip(e,t){const i=(e-this.x)*Math.cos(this.heading)-(t-this.z)*Math.sin(this.heading);this.netSide=i>=0?1:-1,this.swing=1}get dipping(){return this.swing>.3}rest(){this.resting=1.3}tug(){this.roll+=.09}putAt(e,t,i){this.x=e,this.z=t,this.heading=i,this.speed=0,this.turning=0,this.roll=0,this.pitch=0,this.effort=0,this.berth=null,this.settled=!1}bringIn(e,t,i){const r=i+Math.PI;this.berth={x:e,z:t,heading:Math.abs(Xn(i,this.heading))<Math.abs(Xn(r,this.heading))?i:r},this.settled=!1}steer(e,t,i){if(this.berth){const l=1-Math.exp(-e*1.7),u=this.berth.x-this.x,c=this.berth.z-this.z;return this.x+=u*l,this.z+=c*l,this.heading+=Xn(this.berth.heading,this.heading)*l,this.speed*=Math.exp(-e*2.4),this.turning*=Math.exp(-e*3),this.effort*=Math.exp(-e*3),this.settled=Math.hypot(u,c)<.45,0}this.resting=Math.max(0,this.resting-e),Math.abs(t)>.3&&this.resting<.8&&(this.resting=0);const r=this.resting>0?0:t>0?t*Dp:t*3.2,s=this.resting>0?2.6:Math.abs(t)>.05?1.05:.34;this.speed+=(r-this.speed)*(1-Math.exp(-e*s));const o=.55+.45*Qt(Math.abs(this.speed)/4,0,1);this.turning+=(-i*1.08*o-this.turning)*(1-Math.exp(-e*3.2)),this.heading+=this.turning*e,this.effort+=(Math.max(Math.abs(t),Math.abs(i)*.6)-this.effort)*Math.min(1,e*4),this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e;let a=0;for(const l of[1.7,-1.7]){const u={x:this.x+Math.sin(this.heading)*l,z:this.z+Math.cos(this.heading)*l},c=u.x,f=u.z,h=cR(u,SR);h>0&&(this.x+=u.x-c,this.z+=u.z-f,a=Math.max(a,h))}return a>0&&(this.speed*=Math.exp(-e*3.5)),a}animate(e,t,i,r){const s=r?.35:1,o=Math.sin(this.heading),a=Math.cos(this.heading),l=Ji(this.x+o*3,this.z+a*3,t),u=Ji(this.x-o*3,this.z-a*3,t),c=Ji(this.x+a,this.z-o,t),f=Ji(this.x-a,this.z+o,t),h=((u-l)*.3-Qt(this.speed,-3,8)*.005)*s,p=((c-f)*.55-this.turning*this.speed*.014+Math.sin(t*2.6)*.018*this.effort)*s;this.pitch+=(h-this.pitch)*Math.min(1,e*3),this.roll+=(p-this.roll)*Math.min(1,e*3),this.group.position.set(this.x,(l+u)*.5*s,this.z),this.group.rotation.y=this.heading,this.tilt.rotation.set(this.pitch,0,this.roll),this.oar.rotation.set(Math.cos(t*5.2)*.05*this.effort,Math.sin(t*2.6)*.42*this.effort+this.turning*.5,Math.cos(t*2.6)*.4*this.effort),this.pilot.pose(e,t,!1,0,!1),this.pilot.hold(t,this.effort),this.bellSpeed+=(-this.bellSwing*46-this.bellSpeed*1.5)*e,this.bellSwing+=this.bellSpeed*e,this.bell.rotation.x=Qt(this.bellSwing,-.8,.8),this.swing=Math.max(0,this.swing-e/.85);const g=Math.sin(Math.PI*Math.min(1,1-this.swing))*(this.swing>0?1:0);this.net.position.x+=(this.netSide*.78-this.net.position.x)*Math.min(1,e*16),this.net.rotation.set(-.34+g*.5,0,-this.netSide*(.06+g*1.85));for(const _ of this.cargo){const v=_.kind==="tea"?this.aboard.tea:_.place<(_.kind==="pod"?this.aboard.pods:this.aboard.candles);_.speed+=((v?1:0)-_.size)*190*e-_.speed*Math.min(1,13*e),_.size=Qt(_.size+_.speed*e,0,1.5),_.group.visible=v||_.size>.04,_.group.scale.setScalar(Math.max(.02,_.size))}this.flare=Math.max(0,this.flare-e*.8),this.lampLevel+=(i-this.lampLevel)*Math.min(1,e*1.5);for(let _=0;_<this.glow.count;_+=1){const v=(this.lampLevel*1.7+this.flare*(r?.3:1.1))*(.93+.07*Math.sin(t*6+_*2));this.glow.setXYZ(_,v,v*.5,v*.17)}this.glow.needsUpdate=!0,this.group.updateMatrixWorld(!0),this.lampAt.set(.42,2.95,1).applyMatrix4(this.tilt.matrixWorld)}toWorld(e){return e.applyMatrix4(this.tilt.matrixWorld)}}const mn={stalls:4,beacon:5,town:6,last:7,buoys:10},ku=[15984335,15323048,14672863,15251866,15785144,13622240,14854538,16050905],Bu=[11032122,9194040,6055792,11887679,7427658],Ss=6965812,hr=8215100;function ER(n,e,t){const i=na(2024),r=new Wn,s=new Lp,o=[],a=(N,k,ee)=>new D(N,k,ee),l=[-18,-11,-7,-4,-2.4,-1.2,-.3,.12,.5,1.1,2,3.4,5,7.5,10,12.6,15.5,19,23,28,34,41,49,58,69,83,100,122,150,190,250],u=256,c=[],f=[],h=[],p=[],g=new Pe(8362574),_=new Pe(12035678),v=new Pe(14467985),d=new Pe(10130569),m=new Pe(11905167),M=new Pe(5205309),x=new Pe;for(let N=0;N<=u;N+=1){const k=N/u*$i-Math.PI;for(const ee of l){const le=Ws(k)+ee,B=Math.cos(k)*le,V=Math.sin(k)*le,ue=xy(k,ee,B,V);c.push(B,ue,V),f.push(B/9,V/9);const C=mc(k),te=1-Ct(.62,.95,Math.abs(Xn(k,Math.PI)));x.copy(g).lerp(_,Qt(Yr(B/11+40,V/11)*1.5-.35,0,1)),x.lerp(M,Ct(22,70,ee)*Qt(Yr(B/24,V/24+8)*1.6-.2,0,1)),x.lerp(v,1-Ct(4,8.5,ee+Yr(B/4,V/4)*3)),x.lerp(m,C*(1-Ct(13,17,ee))),x.lerp(d,te*Qt(Yr(B/6,V/6)*1.7-.25,0,.95)),h.push(x.r,x.g,x.b)}}const E=l.length;for(let N=0;N<u;N+=1)for(let k=0;k<E-1;k+=1){const ee=N*E+k;p.push(ee,ee+E,ee+1,ee+1,ee+E,ee+E+1)}const w=new Lt;w.setAttribute("position",new qe(c,3)),w.setAttribute("uv",new qe(f,2)),w.setAttribute("color",new qe(h,3)),w.setIndex(p),w.computeVertexNormals();const y=eR(n),S=new xn(w,vy({map:y.map,bumpMap:y.bump,bumpScale:2.5,roughness:.97,vertexColors:!0,side:ei}));S.receiveShadow=!0,e.add(S);const P=(N,k)=>{const ee=Ws(N)+k,le=Math.cos(N)*ee,B=Math.sin(N)*ee;return{x:le,z:B,y:ti(le,B)}},b=(N,k)=>st.every(ee=>Math.abs(Xn(N,ee.angle))*78>k),U=[];for(let N=0;N<60;N+=1){const k=-.14+N/59*2.12,ee=P(k,.3),le=P(k+.018,.3),B=Math.atan2(-(le.z-ee.z),le.x-ee.x);if(r.box("stone",3.1,2.3,.9,ee.x,ui-1.12,ee.z,10985361,B),r.box("stone",3.1,.16,1.15,ee.x,ui+.06,ee.z,12892838,B),N%3===1&&b(k,4)){const V=P(k,1.5);r.post("wood",.06,.09,3.5,V.x,ui+1.7,V.z,hr,6),U.push(a(V.x,ui+3.35,V.z))}else if(N%3===0&&b(k,4)){const V=P(k,.75);r.post("stone",.17,.2,.5,V.x,ui+.38,V.z,5526095),r.post("stone",.23,.2,.1,V.x,ui+.64,V.z,5526095)}}for(let N=0;N<U.length-1;N+=1)U[N].distanceTo(U[N+1])<13&&s.string(r,U[N],U[N+1],4,.55,mn.town,.85);const X=(N,k,ee,le,B,V,ue,C,te,Z)=>{const pe=ue*2.65;r.frame.copy(ke(N,k,ee,le)),r.box("stone",B+.25,4,V+.25,0,-1.65,0,9406588),r.box("plaster",B,pe,V,0,pe/2+.3,0,C),r.add("tile",wa(B+.9,V*.42,V+1.1),te,ke(0,pe+.28,0)),r.add("plaster",wa(B-.02,V*.36,V-.02),C,ke(0,pe+.3,0));for(const J of[-1,1])for(const ce of[-1,1])r.box("wood",.2,pe,.2,J*(B/2-.04),pe/2+.3,ce*(V/2-.04),Ss);for(let J=0;J<=ue;J+=1)r.box("wood",B+.12,.17,.12,0,J*2.65+.3,V/2+.03,Ss);i()<.7&&(r.box("stone",.6,1.7,.6,B*.28,pe+V*.36,-V*.12,10123880),r.box("stone",.75,.14,.75,B*.28,pe+V*.36+.86,-V*.12,8086102));const xe=Math.max(2,Math.floor(B/1.75)),F=Math.floor(i()*xe);for(let J=0;J<ue;J+=1)for(let ce=0;ce<xe;ce+=1){const K=(ce-(xe-1)/2)*(B/xe),de=J*2.65+1.72;if(J===0&&ce===F){r.box("wood",1,2,.1,K,1.3,V/2+.04,[4156266,9191220,5069625,3559534][Math.floor(i()*4)]),r.box("stone",1.3,.2,.7,K,.26,V/2+.3,10985361);continue}if(r.box("wood",1.02,1.3,.1,K,de,V/2+.02,15721677),r.box("wood",1.2,.09,.26,K,de-.68,V/2+.1,Ss),J>0&&i()<.5)for(const Te of[-1,1])r.box("wood",.36,1.25,.06,K+Te*.7,de,V/2+.06,5141361);J>0&&i()<.35&&r.add("leaf",Uu(1,.2,ce+J,!1),i()<.5?13201258:8231509,ke(K,de-.52,V/2+.26,0,.5,.2,.18)),o.push({matrix:r.frame.clone().multiply(ke(K,de,V/2+.09)),from:88+i()*120,warm:i(),big:!1})}for(const J of[-1,1])if(i()<.75){const ce=(ue-1)*2.65+1.72;r.box("wood",.1,1.3,1.02,J*(B/2+.02),ce,0,15721677),o.push({matrix:r.frame.clone().multiply(ke(J*(B/2+.09),ce,0,J*Math.PI/2)),from:95+i()*120,warm:i(),big:!1})}if(Z!==null)for(let J=0;J<8;J+=1)r.box("cloth",(B-.4)/8,.05,1.7,(J-3.5)*((B-.4)/8),2.72,V/2+.85,J%2?15984850:Z,0,.3);r.frame.identity()},O=[11882556,null,4161402,null,14129726,null];[[8.6,8.4,0],[19,9.4,.05],[30.5,10.6,0],[43,13,.07]].forEach(([N,k,ee],le)=>{let B=-.05999999999999994+ee,V=le;for(;B<.92+1;){const ue=P(B,N),C=le===0?2+(V%3===0?1:0):1+Math.floor(i()*2.4);(le>0||b(B,6.2))&&X(ue.x,ue.y,ue.z,Math.atan2(-Math.cos(B),-Math.sin(B))+(i()-.5)*.12*le,5.4+i()*1.7,5.2+i()*.9,C,ku[Math.floor(i()*ku.length)],Bu[Math.floor(i()*Bu.length)],le===0?O[V%O.length]:null),B+=k/(78+N),V+=1}});for(let N=0;N<11;N+=1){const k=-2.25+N*.19+i()*.08,ee=P(k,26+i()*38);b(k,7)&&X(ee.x,ee.y,ee.z,Math.atan2(-Math.cos(k),-Math.sin(k))+(i()-.5)*.7,5.5+i()*1.5,5,1+N%2,ku[N%ku.length],Bu[(N+1)%Bu.length],null)}const Y=(N,k)=>{r.frame.copy(ke(N.x,0,N.z,N.turn));const{halfWidth:ee,halfDepth:le}=uR;for(let Z=0;Z<12;Z+=1)r.box("wood",ee*2,.12,.27,0,Gt-.06,-le+.15+Z*.283,Z%3?11897436:10910543);const B=Math.round(N.walk/.46);for(let Z=0;Z<B;Z+=1)r.box("wood",2.3+Z*7%3*.04,.11,.42,0,Gt-.06,-le-.24-Z*.46,Z%4?11897436:10318921);for(const Z of[-1,1]){r.box("wood",.16,.26,N.walk,Z*.95,Gt-.24,-le-N.walk/2,8018494),r.box("wood",ee*2,.26,.16,0,Gt-.24,Z*(le-.2),8018494);for(const pe of[le-.2,-le+.2])r.post("wood",.15,.17,5,Z*(ee-.25),Gt-2,pe,7032632)}const V=Math.floor(N.walk/4.4),ue=[],C=[],te=Gt+2.75;for(let Z=0;Z<=V;Z+=1){const pe=Z===0?-le+.12:-le-.3-Z*4.2,xe=Z===0?ee-.15:1.22;for(const F of[-1,1])r.post("wood",.055,.085,5,F*xe,te-2.5,pe,hr,6),(F<0?ue:C).push(se(N,F*xe,te-.05,pe));Z>0&&Z%2===0&&r.box("wood",2.6,.08,.08,0,te-.02,pe,hr)}for(const Z of[-1,1])r.box("wood",.07,.07,V*4.2,Z*1.22,Gt+.95,-le-.3-V*4.2/2,10122576);r.frame.identity(),k!==Jn&&s.string(r,ue[0],C[0],5,.4,k,.9);for(let Z=0;Z<V;Z+=1)s.string(r,ue[Z],ue[Z+1],3,.36,k,.8),s.string(r,C[Z],C[Z+1],3,.36,k,.8)},se=(N,k,ee,le)=>{const B=os(N,k,le);return a(B.x,ee,B.z)};st.forEach(Y);const q=st[Jn];r.frame.copy(ke(q.x,0,q.z,q.turn));for(const N of[-1,1])r.post("wood",.12,.17,5.6,N*2.1,Gt+2.4,-1.25,9256750,10);r.box("wood",5.6,.22,.3,0,Gt+5.05,-1.25,9256750),r.box("wood",6.2,.12,.44,0,Gt+5.24,-1.25,4864564),r.box("wood",4.4,.16,.2,0,Gt+4.4,-1.25,9256750),r.box("wood",1.3,.34,.12,0,Gt+4.72,-1.12,14861450),r.frame.identity();const G=se(q,0,Gt+4.3,-1.25);s.hang(G.x,G.y,G.z,2.5,mn.last,16751182);const z=st[zr];for(let N=0;N<6;N+=1){const k=N<3?-1:1,ee=z.angle+k*(.075+N%3*.058),le=P(ee,4.2);r.frame.copy(ke(le.x,ui,le.z,Math.atan2(-Math.cos(ee),-Math.sin(ee))));const B=[13130300,4161402,14129726][N%3];for(const ue of[-1,1])r.post("wood",.05,.06,2.5,ue*1.55,1.25,.75,hr,6),r.post("wood",.05,.06,2.9,ue*1.55,1.45,-.75,hr,6);for(let ue=0;ue<8;ue+=1)r.box("cloth",.44,.04,2.1,(ue-3.5)*.44,2.72,0,ue%2?15984850:B,0,.2);r.box("wood",3,.1,1,0,.92,.35,11897436),r.box("wood",2.9,.86,.08,0,.45,.8,10318921);for(let ue=0;ue<14;ue+=1){const C=[15764520,14239802,10465354,15906354][(N+Math.floor(ue/7))%4];r.add("leaf",new $t(.11,7,5),C,ke(-1.25+ue%7*.4+i()*.08,1.06,.2+Math.floor(ue/7)*.32))}r.frame.identity();const V=(ue,C,te)=>{const Z=Math.atan2(-Math.cos(ee),-Math.sin(ee));return a(le.x+Math.cos(Z)*ue+Math.sin(Z)*te,ui+C,le.z-Math.sin(Z)*ue+Math.cos(Z)*te)};s.string(r,V(-1.55,2.5,.95),V(1.55,2.5,.95),3,.12,mn.stalls,.75)}for(let N=0;N<9;N+=1){const k=P(z.angle+(N%2?1:-1)*(.045+i()*.02),2.2+N*.8);N%3===0?(r.post("wood",.3,.3,.85,k.x,ui+.42,k.z,9133111,12),r.post("stone",.315,.315,.06,k.x,ui+.6,k.z,4868682,12)):r.box("wood",.8,.55,.6,k.x,ui+.28,k.z,12620376,i()*3)}const $=st[Hr],re=P($.angle+.15,9),fe=Math.atan2(-Math.cos($.angle+.15),-Math.sin($.angle+.15));r.frame.copy(ke(re.x,re.y+.4,re.z,fe)),r.box("stone",13.4,5,9.4,0,-2.45,0,9406588),r.box("wood",13,.2,9,0,.1,0,10910543),r.box("plaster",10,3,6,0,1.6,-.9,16050905),r.add("tile",wa(14.6,2.7,11.2),4612202,ke(0,3.1,0)),r.box("plaster",5.4,1.9,3.2,0,5.4,0,16050905),r.add("tile",wa(7.6,1.7,5.4),4612202,ke(0,6.3,0));for(let N=0;N<7;N+=1)if(r.post("wood",.1,.12,3.1,-6+N*2,1.65,4.1,9256750),N<6&&(r.box("wood",2,.07,.07,-5+N*2,.95,4.1,9256750),N>0&&N<5)){r.box("wood",1.66,2.2,.08,-5+N*2,1.5,2.1,Ss);for(const k of[-.4,.4])o.push({matrix:r.frame.clone().multiply(ke(-5+N*2+k,1.5,2.17,0,1,1.7,1)),from:60+N*9,warm:.7,big:!0})}for(const N of[-1.4,0,1.4])o.push({matrix:r.frame.clone().multiply(ke(N,5.35,1.63)),from:110+N*8,warm:.6,big:!1});r.frame.identity();const Ie=(N,k,ee)=>a(re.x+Math.cos(fe)*N+Math.sin(fe)*ee,re.y+.4+k,re.z-Math.sin(fe)*N+Math.cos(fe)*ee);s.string(r,Ie(-6.4,3,4.6),Ie(6.4,3,4.6),11,.12,Hr,.95);const ae=st[Pp],ve=P(ae.angle-.15,9),Ae=Math.atan2(-Math.cos(ae.angle-.15),-Math.sin(ae.angle-.15));r.frame.copy(ke(ve.x,ve.y,ve.z,Ae)),r.box("stone",10,4,9,0,-1.8,0,9406588);for(const N of[-1,1])for(const k of[-3.8,0,3.8])r.box("wood",.28,4.4,.28,N*4.4,2.2,k,Ss);r.box("wood",9,4.2,.14,0,2.2,-3.9,10318921);for(const N of[-3.8,0,3.8])r.box("wood",9.2,.26,.26,0,4.4,N,Ss);r.add("tile",wa(9.6,2.3,10.4),7427658,ke(0,4.5,0)),Ja(r,6,1.15,13212259,9133111,ke(0,.95,.4));for(const N of[-1.4,1.6])r.box("wood",2.3,.3,.3,0,.4,N,Ss);for(let N=0;N<9;N+=1)r.box("wood",3.6,.13,.3,-7,.1+Math.floor(N/3)*.14,-1+N%3*.34,N%2?13805680:12620376,.06*(N%3));r.frame.identity();const be=(N,k,ee)=>a(ve.x+Math.cos(Ae)*N+Math.sin(Ae)*ee,ve.y+k,ve.z-Math.sin(Ae)*N+Math.cos(Ae)*ee);s.string(r,be(-4.4,4.2,4.5),be(4.4,4.2,4.5),7,.3,Pp,.95);const _e=ti(Ht.x,Ht.z)-.4,Fe=Math.atan2(-Ht.x,-Ht.z);r.frame.copy(ke(Ht.x,_e,Ht.z,Fe)),r.post("stone",3.3,3.8,2.4,0,.6,0,10130569,14),r.add("plaster",new En(1.5,2.35,10.5,24),16183266,ke(0,6.9,0)),r.add("plaster",new En(1.79,2,2.4,24),11817533,ke(0,8,0)),r.post("stone",2.25,1.7,.5,0,12.3,0,6972765,20);for(let N=0;N<14;N+=1)r.post("brass",.03,.03,.9,Math.cos(N/14*$i)*2.1,13,Math.sin(N/14*$i)*2.1,4868682,5);r.add("brass",new gr(2.1,.04,6,32),4868682,ke(0,13.45,0,0,1,1,1,Math.PI/2));for(let N=0;N<8;N+=1)r.box("brass",.08,1.9,.08,Math.cos(N/8*$i)*1.12,13.5,Math.sin(N/8*$i)*1.12,3815994);r.add("tile",new Cr(1.65,1.3,20),11817533,ke(0,15.1,0)),r.add("brass",new $t(.16,8,6),15776078,ke(0,15.85,0)),r.box("wood",1.1,2.1,.2,0,2.9,2.28,4156266);for(const N of[5.4,8,10.4])o.push({matrix:r.frame.clone().multiply(ke(0,N,2.36-(N-1.65)*.081+.06,0,.62)),from:120+N*4,warm:.8,big:!1});r.frame.identity(),X(Ht.x+5.4,ti(Ht.x+5.4,Ht.z+3.4)-.2,Ht.z+3.4,Fe+.3,4.6,4,1,16183266,11817533,null);const ut=a(Ht.x,_e+13.5,Ht.z);for(let N=0;N<130;N+=1){const k=N<74,ee=k?Math.PI+(N%2?1:-1)*(.3+i()*.62):i()*$i;if(!k&&(mc(ee)>.1||!b(ee,5)))continue;const le=P(ee,k?-2.5+i()*25:-2+i()*5);if(Math.hypot(le.x-Ht.x,le.z-Ht.z)<9)continue;const B=k?.6+i()*2.1:.3+i()*.8;r.add("stone",Uu(B>1.2?2:1,.13,i()*90,!0),[9143674,10327690,8025967][N%3],ke(le.x,le.y+B*.15,le.z,i()*6,B*(1+i()*.5),B*.75,B,i()*.4))}const Ve=[7179077,8821066,5732159,12618302,5008197,12019772];let nt=0;for(let N=0;N<900&&nt<(n.quality==="low"?110:190);N+=1){const k=i()*$i,le=mc(k)>.5?36+i()*60:8+Math.pow(i(),1.4)*85;if(Math.abs(Xn(k,Math.PI))<.85||!b(k,le<20?14:3))continue;const B=P(k,le);if(Yr(B.x/17+3,B.z/17)<.42)continue;nt+=1;const V=.8+i()*.7;if(nt%4===0){r.post("wood",.12,.17,1.4,B.x,B.y+.5,B.z,5914672,6),r.add("leaf",Uu(2,.1,N,!1),4612676,ke(B.x,B.y+3.7*V,B.z,i()*6,.85*V,3.4*V,.85*V));continue}const ue=Ve[Math.floor(i()*Ve.length)];r.post("wood",.13*V,.22*V,2.6*V,B.x,B.y+1.1*V,B.z,6243892,6);for(let C=0;C<3;C+=1){const te=C*2.1+N,Z=C===0?0:.95*V;r.add("leaf",Uu(C===0?2:1,.12,N+C*7,!1),ue,ke(B.x+Math.cos(te)*Z,B.y+(3.3-C*.5)*V,B.z+Math.sin(te)*Z,te,(1.65-C*.3)*V,(1.35-C*.2)*V,(1.65-C*.3)*V))}}Ja(r,11,2.6,5061168,7032632,ke($o.x,0,$o.z,.2)),r.build(t,e);const Qe=new Ul(.78,1.06,1,1);Qe.setAttribute("aPaper",new nn(new Float32Array(4).fill(1),1));const $e=new tr(new Float32Array(o.length*3),3);Qe.setAttribute("aGlow",$e);const St=Rp(n),vt=new Er(Qe,Xs({color:5530475,map:St.map,bumpMap:St.bump,bumpScale:.3,roughness:.22,metalness:.1}),o.length);o.forEach((N,k)=>vt.setMatrixAt(k,N.matrix)),vt.frustumCulled=!1,e.add(vt);let Ze=-99;const dt=[],Zt=[];Us.forEach((N,k)=>{const ee=new Wn;ee.post("wood",.5,.42,.42,0,.08,0,k%2?13130300:4161402,14),ee.post("stone",.52,.52,.08,0,.2,0,4868682,14),ee.post("wood",.045,.06,1.9,0,1.2,0,hr,6),ee.box("wood",.5,.05,.05,.22,2.1,0,hr);const le=new Kt;ee.build(t,le),le.position.set(N.x,0,N.z),e.add(le),dt.push({group:le,x:N.x,z:N.z,turn:0}),Zt.push(a(N.x+.4,1.7,N.z)),s.hang(N.x+.4,2.12,N.z,1.15,mn.buoys+k,k%2?16757596:16744261)}),[[.62,-7,.5,11882556],[.86,-6,1.1,4161402],[1.1,-8,.2,14861450],[1.72,-6,2,5074831],[-1.45,-8,.4,10318921],[-2.05,-7,2.4,11882556],[-.4,-9,1.2,15984850]].forEach(([N,k,ee,le],B)=>{const V=P(N,k),ue=new Wn;Ja(ue,B%3===2?6.4:4.4,B%3===2?1.05:.8,le,14861450),B%3===2?(ue.post("wood",.05,.08,6,0,3,.5,hr,7),ue.bar("cloth",a(0,1.35,.4),a(0,1.45,-2.7),.15,15786694,8),ue.bar("wood",a(0,1.2,.5),a(0,1.3,-2.9),.045,hr)):(ue.box("wood",1.2,.07,.3,0,.42,.2,13212259),ue.bar("wood",a(-.3,.45,-1.4),a(-.25,.5,1.4),.03,13805680));const C=new Kt;ue.build(t,C),C.position.set(V.x,0,V.z),C.rotation.y=ee,e.add(C),dt.push({group:C,x:V.x,z:V.z,turn:ee})}),s.build(n,e);const Nt=new $t(.62,18,12);Nt.setAttribute("aPaper",new nn(new Float32Array(Nt.attributes.position.count).fill(1),1));const Dt=new tr(new Float32Array(3),3);Nt.setAttribute("aGlow",Dt);const It=new Er(Nt,Xs({color:16182486,map:St.map,bumpMap:St.bump,bumpScale:.2,roughness:.2}),1);It.setMatrixAt(0,ke(ut.x,ut.y,ut.z)),It.frustumCulled=!1,e.add(It);const W={uPower:{value:0},uColor:{value:new Pe(1,.82,.5)}},At=new xn(new En(.5,7,90,24,1,!0).translate(0,-45,0).rotateX(-Math.PI/2),new an({uniforms:W,transparent:!0,depthWrite:!1,side:ei,blending:gl,vertexShader:"varying float vFar; varying vec3 vN; varying vec3 vV; void main() { vFar = position.z / 90.0; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -vec3(mv); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uPower; uniform vec3 uColor; varying float vFar; varying vec3 vN; varying vec3 vV; void main() { float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.2); float near = 1.0 - vFar; gl_FragColor = vec4(uColor * edge * near * near * uPower * 0.42, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));At.position.copy(ut),At.rotation.order="YXZ",At.frustumCulled=!1,e.add(At);const et=new h0(t,{coat:3559534,hat:2502975,hatKind:"cap",size:1.05},3),gt={x:Ht.x+Math.sin(Fe+1.15)*1.85,z:Ht.z+Math.cos(Fe+1.15)*1.85};et.group.position.set(gt.x,_e+12.55,gt.z),et.group.rotation.y=Fe,e.add(et.group);const Ee=st.map((N,k)=>{const ee=new dc(16756848,0,24,1.6),le=os(N,0,-2);return ee.position.set(le.x,Gt+2.6,le.z),e.add(ee),{light:ee,group:k}}),Je=P(z.angle,4),De=new dc(16756848,0,26,1.6);De.position.set(Je.x,ui+3.4,Je.z),e.add(De),Ee.push({light:De,group:mn.stalls});const He=new dc(16756842,0,32,1.4);He.position.set(G.x+q.ox*1.7,G.y-1.5,G.z+q.oz*1.7),e.add(He),Ee.push({light:He,group:mn.last});const R={lit:!1,blinking:!1};let T=0;const j=os(z,2.5,-.5);return{materials:t,lanterns:s,lastAt:G,lampAt:ut,buoyAt:Zt,beacon:R,crateAt:a(j.x,Gt+.02,j.z),reset(){s.dark(),R.lit=!1,R.blinking=!1,T=0,Ze=-99;for(const N of Ee)N.light.intensity=0},update(N,k,ee,le){s.update(N,k,le);for(const C of Ee){const te=s.isLit(C.group)?Mt(6,C.group===mn.last?30:24,le):0;C.light.intensity+=(te-C.light.intensity)*Math.min(1,N*1.2)}Math.abs(ee-Ze)>.5&&(Ze=ee,o.forEach((C,te)=>{const Z=Ct(C.from,C.from+5,ee)*(C.big?1:C.warm<.14?0:1)*Mt(.55,1.25,le)*(C.big?.85:.65+C.warm*.5);$e.setXYZ(te,Z*3,Z*(1.55+C.warm*.3),Z*(.55+C.warm*.3))}),$e.needsUpdate=!0);for(const C of dt){const te=Ji(C.x,C.z,k);C.group.position.y=te,C.group.rotation.set((Ji(C.x,C.z+1.5,k)-te)*.5,C.turn+Math.sin(k*.13+C.x)*.06,(Ji(C.x+1.5,C.z,k)-te)*.5)}const B=Math.max(0,Math.sin(k*3.4))*(Math.sin(k*.85)>-.3?1:0),V=R.lit?1:R.blinking?B*.75:0;T+=(V-T)*Math.min(1,N*(R.lit?1.6:9));const ue=T*3.4;Dt.setXYZ(0,ue,ue*.82,ue*.5),Dt.needsUpdate=!0,At.visible=R.lit,W.uPower.value=R.lit?T*Mt(.25,1,le):0,At.rotation.set(.03,k*.32,0),et.pose(N,k,R.blinking||R.lit&&Math.sin(k*.35)>.6,0,!1)}}}const Ip=7.5,TR=40,AR=22,Mi=42,gc=7,My=4,fo=gc+My,ws=4;function bR(){const e=[],t=[],i=[],r=[],s=new Pe(16774108),o=new Pe(15964838),a=new Pe;for(let u=0;u<=6;u+=1){const c=u/6,f=Math.sin(Math.PI*Math.pow(Mt(.09,1,c),.85))*.17;for(const h of[-1,0,1])e.push(h*f,c*.62,.05+.2*c*c-(h===0?0:.05*Math.sin(Math.PI*c))),t.push(.5+h*.3,c),a.copy(s).lerp(o,.12+c*c*.88),i.push(a.r,a.g,a.b)}for(let u=0;u<6;u+=1)for(let c=0;c<2;c+=1){const f=u*3+c;r.push(f,f+1,f+3,f+1,f+4,f+3)}const l=new Lt;return l.setAttribute("position",new qe(e,3)),l.setAttribute("uv",new qe(t,2)),l.setAttribute("color",new qe(i,3)),l.setAttribute("aPaper",new qe(new Array(e.length/3).fill(1),1)),l.setIndex(r),l.computeVertexNormals(),l}const Kv=[16777215,16769720,16763348,16046591];class RR{constructor(e,t,i,r,s,o){this.sparks=r,this.onCaught=s,this.onOpen=o,this.plants=[],this.seen=[0,0,0,0],this.planted=0,this.petalGlow=new tr(new Float32Array(Mi*fo*3),3),this.coreGlow=new tr(new Float32Array(Mi*3),3),this.wait=0,this.washed=!1,this.matrix=new ot,this.at=new D,this.turn=new xi,this.lean=new $n(0,0,0,"YXZ"),this.size=new D,this.tint=new Pe;const a=u0(e),l=bR();l.setAttribute("aGlow",this.petalGlow.setUsage(Is)),this.petals=new Er(l,Xs({map:a.map,bumpMap:a.bump,bumpScale:.6,roughness:.7,vertexColors:!0,side:ei}),Mi*fo);const u=qr(new Dl(1,20,.22,5.84).rotateX(-Math.PI/2),6131532,0);this.pads=new Er(u,i.leaf,Mi*ws);const c=l0([qr(new En(.06,.065,.2,8).translate(0,.14,0),16181970,.5),qr(new $t(.055,8,8).scale(1,2.1,1).translate(0,.36,0),16773312,1.6)],!1);c.setAttribute("aGlow",this.coreGlow.setUsage(Is)),this.cores=new Er(c,Xs({map:a.map,bumpMap:a.bump,bumpScale:.2,roughness:.7,vertexColors:!0}),Mi);for(const f of[this.petals,this.pads,this.cores])f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!0,t.add(f);this.wipe()}wipe(){this.matrix.makeScale(0,0,0);for(let e=0;e<Mi*fo;e+=1)this.petals.setMatrixAt(e,this.matrix),this.petals.setColorAt(e,this.tint.setHex(16777215));for(let e=0;e<Mi*ws;e+=1)this.pads.setMatrixAt(e,this.matrix);for(let e=0;e<Mi;e+=1)this.cores.setMatrixAt(e,this.matrix)}make(e,t,i){const r={lily:i,x:e,z:t,ox:0,oz:0,grown:0,shown:0,turn:Math.random()*6.28,tint:Math.floor(Math.random()*Kv.length),caught:-1,opened:!1,jetty:-1,flare:0};return this.plants.length<Mi&&this.plants.push(r),r}reset(){this.plants.length=0,this.seen.fill(0),this.planted=0,this.wait=0,this.washed=!1,this.wipe(),this.make(45,25,!1),this.make(22,41,!1);for(let e=0;e<5;e+=1)this.drop(!1)}get pods(){return this.plants.filter(e=>!e.lily&&e.caught<0)}get lights(){return this.plants.filter(e=>e.lily)}get full(){return this.plants.length>=Mi}nearest(e,t){let i=null;for(const r of this.plants){if(r.lily||r.caught>=0)continue;const s=Math.hypot(r.x-e,r.z-t);(!i||s<i.away)&&(i={pod:r,away:s})}return i}net(e,t){const i=this.nearest(e,t);return!i||i.away>Ip?null:(i.pod.caught=0,i.pod)}room(e,t){if(ti(e,t)>-1.1)return!1;for(const i of st)if(Math.hypot(e-i.bx,t-i.bz)<5)return!1;for(const i of Us)if(Math.hypot(e-i.x,t-i.z)<2.6)return!1;return this.plants.every(i=>!i.lily||Math.hypot(i.x-e,i.z-t)>4)}plant(e,t){if(this.full){const s=this.plants.findIndex(o=>!o.lily);s>=0&&this.plants.splice(s,1)}const i=this.make(e,t,!0);i.shown=.35,i.flare=1;let r=TR;return st.forEach((s,o)=>{const a=Math.hypot(e-s.x,t-s.z);a<r&&(r=a,i.jetty=o)}),this.planted+=1,i}ring(e,t){for(const i of this.plants)Math.hypot(i.x-e,i.z-t)<50&&(i.flare=1)}drop(e){if(!(this.plants.length>=Mi-8))for(let t=0;t<24;t+=1){const i=e?-.35-Math.random()*2:Math.random()*6.28,r=e?42+Math.random()*14:14+Math.random()*40,s=Math.cos(i)*r,o=Math.sin(i)*r;if(!(!this.room(s,o)||this.pods.some(a=>Math.hypot(a.x-s,a.z-o)<9))){this.make(s,o,!1);return}}}update(e,t,i){i.rain>.6&&(this.washed=!0),this.wait-=e,i.more&&this.wait<=0&&(this.wait=this.washed?2.5:4,this.pods.length<(this.washed?13:7)&&this.drop(this.washed&&Math.random()<.75)),this.seen.fill(0);for(let r=this.plants.length-1;r>=0;r-=1){const s=this.plants[r];if(s.shown+=(1-s.shown)*Math.min(1,e*(s.lily?5:1.2)),s.flare=Math.max(0,s.flare-e*.55),s.lily)s.grown=Math.min(1,s.grown+e/AR*(1+i.rain)),s.grown>=1&&!s.opened&&(s.opened=!0,s.flare=1,this.onOpen(s)),s.opened&&s.jetty>=0&&(this.seen[s.jetty]+=1);else if(s.caught>=0){if(s.caught+=e/.6,s.caught>=1){this.plants.splice(r,1),this.onCaught();continue}}else{const o=Math.hypot(s.x,s.z);s.x+=(Math.sin(t*.07+s.turn)*.22-(o>50?s.x/o:0)*.3)*e,s.z+=(Math.cos(t*.06+s.turn*1.7)*.22-(o>50?s.z/o:0)*.3)*e}if(s.caught<0){const o=s.x+s.ox-i.x,a=s.z+s.oz-i.z,l=Math.hypot(o,a),u=s.lily?3:2.1;l<u&&l>.01?(s.ox+=o/l*(u-l)*Math.min(1,e*6),s.oz+=a/l*(u-l)*Math.min(1,e*6)):(s.ox*=Math.exp(-e*.25),s.oz*=Math.exp(-e*.25))}s.opened&&i.night>.35&&Math.random()<e*.9&&this.sparks.emit({x:s.x+(Math.random()-.5)*2.4,y:.4+Math.random()*1.1,z:s.z+(Math.random()-.5)*2.4,vx:(Math.random()-.5)*.5,vy:.16,vz:(Math.random()-.5)*.5,life:3,size:.14,r:1.2,g:1.5,b:.45})}this.draw(t,i)}draw(e,t){const{matrix:i,at:r,turn:s,lean:o,size:a}=this;for(let l=0;l<Mi;l+=1){const u=this.plants[l],c=l*fo;if(!u){i.makeScale(0,0,0);for(let w=0;w<fo;w+=1)this.petals.setMatrixAt(c+w,i);for(let w=0;w<ws;w+=1)this.pads.setMatrixAt(l*ws+w,i);this.cores.setMatrixAt(l,i);continue}let f=u.x+u.ox,h=u.z+u.oz,p=.05+Math.max(0,Ji(f,h,e))*.35,g=u.shown;if(u.caught>=0){const w=u.caught;f=Mt(f,t.basket.x,w),h=Mt(h,t.basket.z,w),p=Mt(p,t.basket.y,w)+Math.sin(Math.PI*w)*1.9,g*=Mt(1,.4,w)}const _=Ct(0,1,u.grown),v=Math.sin(e*.8+u.turn)*.03,d=u.lily?Mt(.14,Mt(.72,1,t.dusk),_)+v:.03,m=u.lily?Mt(.8,1.75,_):.95,M=u.lily?Mt(.35,1.05,_)*Mt(.3,1,t.dusk)*Mt(.9,1.25,t.night)*(.93+.07*Math.sin(e*5.7+u.turn*3))+u.flare*.6:(t.shine?.62:.12)*(.25+.75*t.dusk)*(.8+.2*Math.sin(e*1.6+u.turn));this.tint.setHex(Kv[u.tint]);for(let w=0;w<fo;w+=1){const y=w<gc,S=y?w/gc*6.283:(w-gc)/My*6.283+.5;o.set((y?1.22:.7)*d,u.turn+S,0),a.setScalar(g*m*(y?1:.78)),this.petals.setMatrixAt(c+w,i.compose(r.set(f,p,h),s.setFromEuler(o),a)),this.petals.setColorAt(c+w,this.tint);const P=M*(y?.85:1.15);this.petalGlow.setXYZ(c+w,P*1.35,P*.66,P*.38)}const x=u.lily?ws:1;for(let w=0;w<ws;w+=1){const y=u.turn+w*1.9,S=u.lily?Ct(w*.16,.4+w*.2,u.grown+.12):1,P=u.lily?1.15*S:.15;a.setScalar(w<x&&u.caught<0?g*(u.lily?.75+w%2*.35:.5)*S:0),this.pads.setMatrixAt(l*ws+w,i.compose(r.set(f+Math.cos(y)*P,.035+w*.008+p*.3,h+Math.sin(y)*P),s.setFromEuler(o.set(0,y*2.3,0)),a))}a.setScalar(u.lily?g*1.35:0),this.cores.setMatrixAt(l,i.compose(r.set(f,p+.02,h),s.identity(),a));const E=Qt(.8+u.flare,0,2)*(.9+.1*Math.sin(e*9+u.turn));this.coreGlow.setXYZ(l,2.6*E,1.35*E,.45*E)}for(const l of[this.petals,this.pads,this.cores])l.instanceMatrix.needsUpdate=!0;this.petals.instanceColor&&(this.petals.instanceColor.needsUpdate=!0),this.petalGlow.needsUpdate=!0,this.coreGlow.needsUpdate=!0}}const Ps="#f6ead2",CR="#1a1626",bl="#ffb35c",vc="rgba(16, 20, 38, 0.8)",Zv="rgba(16, 20, 38, 0.7)",Qc={land:bl,wave:Ps,crate:"#ff9a3c",bell:"#f0c25a",lantern:"#ff8f52",watch:"#b9c8ff",pod:"#c4e39a",lily:"#ffb9c0"},f0='ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',xc=`600 13px ${f0}`,PR=`400 13px ${f0}`,LR=`600 15px ${f0}`,po=new D,Jr=[];function NR(n){var e;(e=n.getContext("2d"))==null||e.clearRect(0,0,n.width,n.height)}function Up(n,e,t,i){if(n.fillStyle=Qc[e],n.strokeStyle=Qc[e],n.lineWidth=2,n.lineCap="round",n.beginPath(),e==="wave")n.arc(t-1,i-4.5,2.4,0,6.3),n.fill(),n.beginPath(),n.moveTo(t-1,i-.5),n.lineTo(t-1,i+6),n.moveTo(t-1,i+.6),n.lineTo(t+4.6,i-5),n.moveTo(t-1,i+.6),n.lineTo(t-5,i+3),n.stroke();else if(e==="crate")n.arc(t,i+1,4.8,0,6.3),n.fill(),n.beginPath(),n.moveTo(t,i-4),n.quadraticCurveTo(t+1,i-7,t+4,i-6.4),n.stroke();else if(e==="bell")n.moveTo(t-5.5,i+3.5),n.quadraticCurveTo(t-3.2,i+1,t-3.2,i-2),n.quadraticCurveTo(t,i-9,t+3.2,i-2),n.quadraticCurveTo(t+3.2,i+1,t+5.5,i+3.5),n.closePath(),n.fill(),n.beginPath(),n.arc(t,i+5.4,1.6,0,6.3),n.fill();else if(e==="watch"){for(let r=0;r<8;r+=1){const s=r/8*6.283;n.moveTo(t+Math.cos(s)*2.6,i+Math.sin(s)*2.6),n.lineTo(t+Math.cos(s)*6.4,i+Math.sin(s)*6.4)}n.stroke()}else if(e==="pod")n.moveTo(t,i-7),n.quadraticCurveTo(t+6,i-1,t,i+3.4),n.quadraticCurveTo(t-6,i-1,t,i-7),n.fill(),n.beginPath(),n.moveTo(t-6,i+5.6),n.lineTo(t+6,i+5.6),n.stroke();else if(e==="lily"){for(const r of[-1,0,1])n.moveTo(t,i+5),n.quadraticCurveTo(t+r*6-3,i-1,t+r*6.4,i-5.4+Math.abs(r)*2.6),n.quadraticCurveTo(t+r*6+3,i,t,i+5);n.fill()}else e==="lantern"?(n.ellipse(t,i,4.6,5.4,0,0,6.3),n.fill(),n.fillRect(t-2.4,i-7.4,4.8,1.8),n.fillRect(t-2.4,i+5.6,4.8,1.8)):(n.moveTo(t,i-6),n.lineTo(t,i+2.4),n.moveTo(t-3.6,i-1),n.lineTo(t,i+2.6),n.lineTo(t+3.6,i-1),n.moveTo(t-5.4,i+6),n.lineTo(t+5.4,i+6),n.stroke())}const Nf=(n,e,t,i)=>Jr.every(r=>t<r.l||n>r.r||i<r.t||e>r.b);function Jv(n,e,t){n.strokeStyle=bl,n.lineWidth=2.25,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(e-5,t+.5),n.lineTo(e-1.6,t+4),n.lineTo(e+5,t-4),n.stroke()}const Qv=n=>n.need===1?"":`${n.have} / ${n.need}${n.timed?" s":""}`;function DR(n,e,t){var g;const{free:i}=e,r=e.shape==="wide"&&i.bottom-i.top>250,s=Math.max(i.left+(e.shape==="wide"?20:12),((g=e.objective)==null?void 0:g.left)??0),o=i.top+8;n.textAlign="left";const a=t.filter(_=>_.have>=_.need).length;if(r){const v=38+t.length*23;return n.fillStyle=Zv,n.beginPath(),n.roundRect(s,o,238,v,12),n.fill(),n.font=xc,n.fillStyle=Ps,n.fillText("Small aims for today",s+14,o+18),n.textAlign="right",n.fillText(`${a} / ${t.length}`,s+238-14,o+18),t.forEach((d,m)=>{const M=o+41+m*23,x=Math.max(0,1-d.since/3);x>0&&(n.globalAlpha=x*.4,n.fillStyle=bl,n.beginPath(),n.roundRect(s+5,M-11,228,22,8),n.fill(),n.globalAlpha=1),Up(n,d.glyph,s+22,M),n.font=PR,n.fillStyle=Ps,n.textAlign="left",n.fillText(d.label,s+38,M+.5),d.have>=d.need?Jv(n,s+238-20,M):(n.textAlign="right",n.fillText(Qv(d),s+238-14,M+.5))}),Jr.push({l:s-4,t:o-4,r:s+238+4,b:o+v+4}),i.top}n.font=xc;const l=i.right-s-12,u=t.map(_=>24+(_.have>=_.need?14:_.need===1?0:n.measureText(Qv(_).replace(" s","").replace(/ /g,"")).width+2)),c=Math.max(4,Math.min(14,(l-16-u.reduce((_,v)=>_+v,0))/t.length)),f=Math.min(l,u.reduce((_,v)=>_+v,0)+c*(t.length-1)+16);n.fillStyle=Zv,n.beginPath(),n.roundRect(s,o,f,28,14),n.fill();let h=s+8;t.forEach((_,v)=>{const d=Math.max(0,1-_.since/3);d>0&&(n.globalAlpha=d*.4,n.fillStyle=bl,n.beginPath(),n.roundRect(h-3,o+3,u[v]+4,22,11),n.fill(),n.globalAlpha=1),Up(n,_.glyph,h+9,o+14),n.font=xc,n.textAlign="left",n.fillStyle=Ps,_.have>=_.need?Jv(n,h+27,o+14):_.need>1&&n.fillText(`${_.have}/${_.need}`,h+22,o+14.5),h+=u[v]+c}),Jr.push({l:s-4,t:o-4,r:s+f+4,b:o+32});const p=t.reduce((_,v)=>v.since<_.since?v:_);if(p.since<4){const _=`${p.label}${p.have>=p.need?": done":`: ${p.have} of ${p.need}${p.timed?" s":""}`}`,v=Math.min(l,n.measureText(_).width+20);n.globalAlpha=Math.min(1,(4-p.since)*2),n.fillStyle=vc,n.beginPath(),n.roundRect(s,o+33,v,24,12),n.fill(),n.fillStyle=Ps,n.fillText(_,s+10,o+45.5,v-20),n.globalAlpha=1,Jr.push({l:s-4,t:o+30,r:s+v+4,b:o+60})}return o+26}function IR(n,e,t,i,r,s,o){const a=n.getContext("2d");if(!a)return;a.clearRect(0,0,n.width,n.height);const{width:l,height:u,free:c}=e,f=e.shape==="wide"?34:28,h=c.left+f,p=c.right-f;Jr.length=0,a.textBaseline="middle";const g=DR(a,e,o)+22,_=c.bottom-24;if(!(p-h<60||_-g<30)){if(r){a.font=LR;const v=a.measureText(r).width,d=s?Math.max(26,a.measureText(s).width+16):0,m=Math.min(c.right-c.left-16,v+(s?d+32:32)),M=(c.left+c.right)/2,x=_-2,E=M-m/2;a.fillStyle=vc,a.beginPath(),a.roundRect(E,x-19,m,38,19),a.fill(),s&&(a.fillStyle=bl,a.beginPath(),a.roundRect(E+7,x-12,d,24,12),a.fill(),a.fillStyle=CR,a.textAlign="center",a.fillText(s,E+7+d/2,x+1)),a.fillStyle=Ps,a.textAlign="left",a.fillText(r,E+16+(s?d:0),x+1,m-d-28),Jr.push({l:E-6,t:x-25,r:E+m+6,b:x+25})}for(const v of[...i].sort((d,m)=>Number(m.main)-Number(d.main))){po.set(v.x,v.y,v.z).applyMatrix4(t.matrixWorldInverse);const d=Math.hypot(v.x-t.position.x,v.z-t.position.z);let m=po.x>=0?p+99:h-99,M=(g+_)/2;po.z<-.1&&(po.applyMatrix4(t.projectionMatrix),m=(po.x*.5+.5)*l,M=(-po.y*.5+.5)*u);const x=m<h||m>p,E=Math.max(h,Math.min(p,m));let w=Math.max(g,Math.min(_,M));const y=w<(g+_)/2?34:-34;for(let S=0;S<6&&!Nf(E-16,w-16,E+16,w+16);S+=1)w+=y;if(!(w<g||w>_||!Nf(E-16,w-16,E+16,w+16))){if(Jr.push({l:E-16,t:w-16,r:E+16,b:w+16}),a.globalAlpha=v.main?1:.88,a.fillStyle=vc,a.beginPath(),a.arc(E,w,14,0,6.3),a.fill(),a.strokeStyle=Qc[v.kind],a.lineWidth=v.main?2.5:1.25,a.stroke(),Up(a,v.kind,E,w),x){const S=m<h?-1:1;a.fillStyle=Qc[v.kind],a.beginPath(),a.moveTo(E+S*24,w),a.lineTo(E+S*17.5,w-5.5),a.lineTo(E+S*17.5,w+5.5),a.closePath(),a.fill()}if(v.main||!x&&d<75){a.font=xc;const S=a.measureText(v.label).width+18;let P=x?m<h?E+21:E-21-S:E-S/2,b=x?w-12:w-43;b<c.top+4&&(b=w+19),P=Math.max(c.left+8,Math.min(c.right-8-S,P)),Nf(P,b,P+S,b+24)&&(Jr.push({l:P,t:b,r:P+S,b:b+24}),a.fillStyle=vc,a.beginPath(),a.roundRect(P,b,S,24,12),a.fill(),a.fillStyle=Ps,a.textAlign="center",a.fillText(v.label,P+S/2,b+12.5))}a.globalAlpha=1}}}}const UR=[{name:"Ines",looks:{coat:13129279,hat:15785144,hatKind:"scarf",size:1},hello:"No hurry. I like the long way round.",thanks:"Smoothest crossing all week."},{name:"Old Tomas",looks:{coat:5069674,hat:2896960,hatKind:"cap",size:1.04},hello:"I fished this bay for forty years.",thanks:"Mind the swell, pilot. Good evening."},{name:"Wren",looks:{coat:14853690,hat:11882556,hatKind:"cap",size:.76},hello:"Will you ring the bell? Please?",thanks:"I counted nine gulls!"},{name:"Mrs. Okafor",looks:{coat:6127446,hat:14129726,hatKind:"scarf",size:.98},hello:"I have a lantern to hang before dark.",thanks:"There. Now the jetty looks awake."},{name:"Bashir",looks:{coat:4156298,hat:14267756,hatKind:"straw",size:1.06},hello:"My sister is saving me a cup of tea.",thanks:"I needed that. The water, I mean."},{name:"Lotte",looks:{coat:10115971,hat:15984850,hatKind:"cap",size:.94},hello:"Look at the colour of the water.",thanks:"I will draw this when I am home."},{name:"Captain Reyes",looks:{coat:2502975,hat:15984850,hatKind:"cap",size:1.08},hello:"Retired. I only ride now.",thanks:"Fine handling. I would have hired you."},{name:"June",looks:{coat:7316384,hat:13129279,hatKind:"scarf",size:.8},hello:"The fireworks are tonight, you know.",thanks:"See you at the fireworks!"},{name:"Piet",looks:{coat:9071176,hat:14267756,hatKind:"straw",size:1.1},hello:"I can hear your bell from my bench.",thanks:"That was the best part of my day."}],Df=new D(0,1,0);class FR{constructor(e,t,i,r,s){this.onBoard=i,this.onLand=r,this.onDrawn=s,this.next=0,this.wait=0,this.lastTo=-1,this.spot=new D,this.seat=new D,this.turn=new xi,this.gap=0,this.riders=UR.map((o,a)=>{const l=new h0(t,o.looks,a*2+1);return l.group.visible=!1,e.add(l.group),{trait:o,person:l,where:"away",from:0,to:0,seat:-1,t:0,stand:0,start:new D,drawn:!1}})}reset(){for(const e of this.riders)e.where="away",e.person.group.visible=!1,e.seat=-1;this.next=0,this.wait=14,this.gap=0,this.bring(0,1,!0)}call(e){if(this.riders.some(i=>i.from===e&&(i.where==="waiting"||i.where==="arriving"))||this.waiting.length>3)return!1;const t=[0,1,2,3].filter(i=>i!==e&&i!==this.lastTo);return this.wait=Math.max(this.wait,7),this.bring(e,t[Math.floor(Math.random()*t.length)],!1)!==null}get aboard(){return this.riders.filter(e=>e.where==="aboard"||e.where==="boarding")}get waiting(){return this.riders.filter(e=>e.where==="waiting"||e.where==="arriving")}get crossing(){return this.riders.some(e=>e.where==="boarding"||e.where==="landing")}hasBusiness(e){return this.riders.some(t=>t.where==="waiting"&&t.from===e&&this.freeSeat()>=0||t.where==="aboard"&&t.to===e)}freeSeat(){for(let e=0;e<qv.length;e+=1)if(!this.riders.some(t=>t.seat===e))return e;return-1}bring(e,t,i){for(let r=0;r<this.riders.length;r+=1){const s=this.riders[(this.next+r)%this.riders.length];if(s.where==="away")return this.next=(this.next+r+1)%this.riders.length,s.from=e,s.to=t,this.lastTo=t,s.where=i?"waiting":"arriving",s.t=i?0:-(st[e].walk+1),s.stand=(Math.random()-.5)*3.4,s.person.group.visible=!0,s.drawn=!1,s}return null}update(e,t,i,r,s){const{more:o,near:a,lights:l}=s,u=[0,1,2,3].filter(c=>l[c]>0);if(this.wait-=e,this.gap-=e,o&&this.wait<=0&&this.waiting.length<(u.length>0?3:2)){this.wait=u.length>0?5:9;const c=[0,1,2,3].filter(f=>f!==a&&!this.riders.some(h=>h.from===f&&(h.where==="waiting"||h.where==="arriving")||h.to===f&&h.where==="leaving"));if(c.length>0){const f=c.filter(v=>u.includes(v)),h=f.length>0&&Math.random()<.75,p=h?f[Math.floor(Math.random()*f.length)]:c[Math.floor(Math.random()*c.length)],g=[0,1,2,3].filter(v=>v!==p&&v!==this.lastTo),_=this.bring(p,g[Math.floor(Math.random()*g.length)],!1);_&&h&&(_.drawn=!0,this.onDrawn(_))}}for(const c of this.riders)this.step(c,e,t,i,r),c.where!=="away"&&c.person.shelter(e,s.rain>.3)}step(e,t,i,r,s){const o=e.person.group;if(e.where==="away")return;if(e.where==="arriving"||e.where==="leaving"){const c=e.where==="arriving",f=st[c?e.from:e.to];e.t+=t*1.9*(c?1:-1);const h=Math.min(.6,e.t),p=os(f,e.stand*Math.max(0,Math.min(1,(h+1.6)/2.2)),h);o.position.set(p.x,Gt,p.z),o.quaternion.setFromAxisAngle(Df,f.turn+(c?0:Math.PI)),e.person.pose(t,i+e.stand,!1,1,!1),c&&e.t>=.6&&(e.where="waiting",e.t=0),!c&&e.t<-(f.walk+1)&&(e.where="away",o.visible=!1);return}if(e.where==="waiting"){const c=st[e.from];e.t+=t;const f=os(c,e.stand,.6);o.position.set(f.x,Gt,f.z);const h=Math.atan2(r.x-f.x,r.z-f.z);o.quaternion.setFromAxisAngle(Df,c.turn+Math.max(-1.1,Math.min(1.1,Xn(h,c.turn))));const p=Math.hypot(r.x-f.x,r.z-f.z);e.person.pose(t,i+e.stand,s!==e.from&&(p<46||Math.sin(i*.7+e.stand*3)>-.1),0,!1);const g=this.freeSeat();s===e.from&&g>=0&&this.gap<=0&&e.t>1.4&&(this.gap=.8,e.seat=g,e.where="boarding",e.t=0,e.start.copy(o.position));return}const a=qv[Math.max(0,e.seat)];if(r.toWorld(this.seat.set(a.x,yy,a.z)),this.turn.setFromAxisAngle(Df,r.heading+a.turn),e.where==="boarding"){e.t+=t/1.1;const c=Math.min(1,e.t);o.position.lerpVectors(e.start,this.seat,c),o.position.y=Mt(e.start.y,this.seat.y,c*c)+Math.sin(Math.PI*c)*.4,o.quaternion.slerp(this.turn,Math.min(1,t*4)),e.person.pose(t,i,!1,1-c,!1),c>=1&&(e.where="aboard",e.t=0,this.onBoard(e));return}if(e.where==="aboard"){e.t+=t,o.position.copy(this.seat),o.quaternion.copy(this.turn),e.person.pose(t,i+e.seat,Math.sin(i*.31+e.seat*2)>.985,0,!0),s===e.to&&this.gap<=0&&e.t>.6&&(this.gap=.8,e.where="landing",e.t=0);return}e.t+=t/1.1;const l=Math.min(1,e.t),u=os(st[e.to],e.stand,.6);this.spot.set(u.x,Gt,u.z),o.position.lerpVectors(this.seat,this.spot,l),o.position.y=Mt(this.seat.y,Gt,Math.min(1,l*1.6))+Math.sin(Math.PI*l)*.35,e.person.pose(t,i,!1,1-l,!1),l>=1&&(e.where="leaving",e.seat=-1,e.t=.6,this.onLand(e))}}const _c={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ia{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const OR=new o0(-1,1,1,-1,0,1);class zR extends Lt{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}}const kR=new zR;class d0{constructor(e){this._mesh=new xn(kR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,OR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Sy extends ia{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Tl.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new d0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class jv extends ia{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class BR extends ia{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class HR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Se);this._width=i.width,this._height=i.height,t=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sy(_c),this.copyPass.material.blending=Ds,this.timer=new QE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}jv!==void 0&&(o instanceof jv?i=!0:o instanceof BR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Hu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class GR extends ia{constructor(){super(),this.isOutputPass=!0,this.uniforms=Tl.clone(Hu.uniforms),this.material=new ty({name:Hu.name,uniforms:this.uniforms,vertexShader:Hu.vertexShader,fragmentShader:Hu.fragmentShader}),this._fsQuad=new d0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===Et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Im?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Um?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===km?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Om&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class VR extends ia{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Pe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const WR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ko extends ia{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new Pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(s,o,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new zn(s,o,{type:Fn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new zn(s,o,{type:Fn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=WR;this.highPassUniforms=Tl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Se(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Tl.clone(_c.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:_c.vertexShader,fragmentShader:_c.fragmentShader,premultipliedAlpha:!0,blending:gl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pe,this._oldClearAlpha=1,this._basic=new Qm,this._fsQuad=new d0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Se(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ko.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ko.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new an({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ko.BlurDirectionX=new Se(1,0);Ko.BlurDirectionY=new Se(0,1);const XR=()=>new Sy(new an({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; float safe(float v) { return isnan(v) ? 0.0 : clamp(v, 0.0, 24.0); } void main() { vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = vec4(safe(c.r), safe(c.g), safe(c.b), 1.0); }"}));function YR(n,e,t,i){let r=null,s="",o="";const a=new Se;return l=>{if(i.mirror(l,t),n.quality==="low"){l.render(e,t);return}l.getDrawingBufferSize(a),(!r||s!==n.quality)&&(r==null||r.dispose(),s=n.quality,o="",r=new HR(l,new zn(a.x,a.y,{type:Fn,samples:n.quality==="high"?4:0})),r.addPass(new VR(e,t)),r.addPass(XR()),r.addPass(new Ko(new Se(a.x/2,a.y/2),.42,.65,1)),r.addPass(new GR));const u=`${a.x}x${a.y}`;u!==o&&(o=u,r.setSize(a.x,a.y)),r.render()}}const qR=`
attribute float aEnd;
uniform float uTime; uniform vec3 uEye;
varying float vFade;
void main() {
  vec3 box = vec3(40.0, 18.0, 40.0);
  vec3 p = position * box;
  p.y -= uTime * (15.0 + fract(position.x * 37.0) * 5.0);
  p.x += uTime * 1.3;
  p = mod(p - uEye, box) - box * vec3(0.5, 0.4, 0.5) + uEye;
  p += vec3(-0.035, 0.46, 0.0) * aEnd;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vFade = smoothstep(1.5, 5.0, -mv.z) * (1.0 - 0.5 * aEnd);
  gl_Position = projectionMatrix * mv;
}`,$R=`
uniform float uRain; uniform vec3 uTint;
varying float vFade;
void main() {
  gl_FragColor = vec4(uTint, uRain * 0.34 * vFade);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function KR(n,e){const i=new Float32Array(9e3),r=new Float32Array(1500*2);for(let l=0;l<1500;l+=1){for(let u=0;u<3;u+=1){const c=Math.random();i[l*6+u]=c,i[l*6+3+u]=c}r[l*2+1]=1}const s=new Lt;s.setAttribute("position",new nn(i,3)),s.setAttribute("aEnd",new nn(r,1));const o={uTime:{value:0},uEye:{value:new D},uRain:{value:0},uTint:{value:new Pe}},a=new lE(s,new an({uniforms:o,vertexShader:qR,fragmentShader:$R,transparent:!0,depthWrite:!1}));return a.frustumCulled=!1,a.renderOrder=6,e.add(a),{update(l,u,c,f){if(a.visible=u>.01,!a.visible)return;const h=(n.quality==="low"?.35:n.quality==="medium"?.7:1)*(n.reducedMotion?.4:1);s.setDrawRange(0,Math.floor(1500*h)*2),o.uTime.value=l,o.uEye.value.copy(c),o.uRain.value=u,o.uTint.value.copy(f).lerp(ZR,.55)}}}const ZR=new Pe(1,1,1),Ii=125,Fp=205,Ge=n=>new Pe(n),Gu=[{at:-60,zenith:Ge(4165584),horizon:Ge(14280420),glow:Ge(16769704),sun:Ge(16773328),haze:Ge(13622488),above:Ge(12770544),below:Ge(10129512),deep:Ge(1534584),shallow:Ge(7652528),sunPower:3.5,ambient:1.2},{at:0,zenith:Ge(5080765),horizon:Ge(15913892),glow:Ge(16760430),sun:Ge(16766880),haze:Ge(14862758),above:Ge(11848672),below:Ge(10125150),deep:Ge(1858150),shallow:Ge(6794140),sunPower:3.3,ambient:1.15},{at:80,zenith:Ge(4680095),horizon:Ge(16100978),glow:Ge(16749376),sun:Ge(16756840),haze:Ge(14263420),above:Ge(10726857),below:Ge(9528912),deep:Ge(1919582),shallow:Ge(5934988),sunPower:2.7,ambient:1},{at:Ii,zenith:Ge(3490428),horizon:Ge(15041640),glow:Ge(16740154),sun:Ge(16743490),haze:Ge(11564910),above:Ge(8751284),below:Ge(7162956),deep:Ge(1782867),shallow:Ge(4548218),sunPower:.9,ambient:.85},{at:162,zenith:Ge(1911390),horizon:Ge(8348559),glow:Ge(12017506),sun:Ge(10335487),haze:Ge(5197174),above:Ge(5859492),below:Ge(3814472),deep:Ge(1188159),shallow:Ge(2835808),sunPower:.35,ambient:.75},{at:Fp,zenith:Ge(726328),horizon:Ge(2964844),glow:Ge(3424366),sun:Ge(10796031),haze:Ge(2042704),above:Ge(4215951),below:Ge(2105903),deep:Ge(661040),shallow:Ge(1781833),sunPower:.95,ambient:.62},{at:330,zenith:Ge(528171),horizon:Ge(2306396),glow:Ge(2832226),sun:Ge(11124991),haze:Ge(1647684),above:Ge(3820936),below:Ge(1842988),deep:Ge(528937),shallow:Ge(1583940),sunPower:1,ambient:.6}],JR=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,QR=`
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGlow;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uMoonDir;
uniform float uNight; uniform float uTime; uniform float uDisc; uniform float uCover; uniform float uBow;
uniform sampler2D uNoise;
varying vec3 vDir;
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
void main() {
  vec3 d = normalize(vDir);
  float up = max(d.y, 0.0);
  vec3 col = mix(uHorizon, uZenith, 1.0 - exp(-up * 4.2));
  float s = max(dot(d, uSunDir), 0.0);
  float low = exp(-up * 5.0);
  col += uGlow * (pow(s, 5.0) * 0.34 * low + pow(s, 48.0) * 0.5);
  // Thin cloud, lit from the side the sun is on.
  vec2 plane = d.xz / (d.y + 0.16);
  float n = texture2D(uNoise, plane * 0.045 + vec2(uTime * 0.0006, 0.0)).b * 0.6
          + texture2D(uNoise, plane * vec2(0.13, 0.17) + vec2(uTime * 0.0011, 0.3)).b * 0.4;
  float cloud = smoothstep(0.5 - uCover * 0.42, 0.78 - uCover * 0.36, n) * smoothstep(0.015, 0.16 - uCover * 0.1, d.y);
  vec3 lit = mix(uHorizon, uGlow, 0.35 + 0.5 * pow(s, 3.0)) * mix(1.0, 0.75, uNight);
  lit = mix(lit, dot(lit, vec3(0.3, 0.5, 0.2)) * vec3(0.62, 0.68, 0.76) * (0.75 + 0.5 * n), uCover * 0.75);
  col = mix(col, lit, cloud * mix(mix(0.62, 0.35, uNight), 0.9, uCover));
  // The rainbow stands opposite the sun, red on the outside.
  if (uBow > 0.001) {
    float from = acos(clamp(dot(d, -uSunDir), -1.0, 1.0));
    vec3 band = (vec3(from) - vec3(0.752, 0.728, 0.704)) / 0.0145;
    col += exp(-band * band) * vec3(1.0, 0.8, 1.05) * uBow * 0.3 * smoothstep(-0.02, 0.05, d.y);
  }
  // Stars, none of them behind the cloud.
  vec3 cell = floor(d * 190.0);
  float star = step(0.9962, hash(cell)) * smoothstep(0.03, 0.3, d.y) * smoothstep(0.5, 0.08, length(fract(d * 190.0) - 0.5));
  float wink = 0.65 + 0.35 * sin(uTime * (1.0 + hash(cell + 3.0) * 2.0) + hash(cell + 7.0) * 6.28);
  col += vec3(0.8, 0.88, 1.0) * star * wink * smoothstep(0.35, 1.0, uNight) * (1.0 - cloud) * (0.6 + 1.5 * hash(cell + 1.0));
  // The sun and the moon.
  float disc = smoothstep(0.99925, 0.99955, dot(d, uSunDir)) * uDisc * smoothstep(-0.02, 0.01, d.y);
  col += uSunColor * disc * 5.0 * (1.0 - uCover * 0.95);
  float m = max(dot(d, uMoonDir), 0.0);
  vec3 seen = d - uMoonDir * dot(d, uMoonDir);
  float marks = 0.82 + 0.3 * texture2D(uNoise, seen.xz * 3.0 + 0.2).b;
  col += vec3(0.86, 0.92, 1.0) * (smoothstep(0.99955, 0.9997, m) * 1.5 * marks * uDisc + pow(m, 220.0) * 0.16) * smoothstep(0.25, 0.75, uNight);
  if (d.y < 0.0) col = mix(uHorizon, uHorizon * 0.35, smoothstep(0.0, -0.35, d.y));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,If=new Pe,Uf=.0033;function jR(n,e){const t=iR(),i={uZenith:{value:new Pe},uHorizon:{value:new Pe},uGlow:{value:new Pe},uSunDir:{value:new D(-1,.2,0)},uSunColor:{value:new Pe},uMoonDir:{value:new D(1,.4,0)},uNight:{value:0},uTime:{value:0},uDisc:{value:1},uCover:{value:0},uBow:{value:0},uNoise:{value:t}},r=new an({uniforms:i,vertexShader:JR,fragmentShader:QR,side:qn,depthWrite:!1,fog:!1}),s=new xn(new $t(900,48,24),r);s.frustumCulled=!1,s.renderOrder=-10,e.add(s);const o=new Km(16777215,Uf);e.fog=o;const a=new ny(16777215,16777215,1);e.add(a);const l=new Tp(16777215,3);l.castShadow=!0;const u=n.quality==="high"?2048:1024;l.shadow.mapSize.set(u,u),l.shadow.camera.left=-46,l.shadow.camera.right=46,l.shadow.camera.top=46,l.shadow.camera.bottom=-46,l.shadow.camera.near=10,l.shadow.camera.far=260,l.shadow.bias=-6e-4,l.shadow.normalBias=.06,e.add(l,l.target);const c={sunDir:i.uSunDir.value,sunColor:i.uSunColor.value,glitter:1,keyDir:new D,keyColor:new Pe,haze:o.color,deep:new Pe,shallow:new Pe,horizon:i.uHorizon.value,zenith:i.uZenith.value,night:0,thick:Uf,rain:0},f=_=>{let v=0;for(;v<Gu.length-2&&_>Gu[v+1].at;)v+=1;const d=Gu[v],m=Gu[v+1],M=Qt((_-d.at)/(m.at-d.at),0,1);i.uZenith.value.lerpColors(d.zenith,m.zenith,M),i.uHorizon.value.lerpColors(d.horizon,m.horizon,M),i.uGlow.value.lerpColors(d.glow,m.glow,M),o.color.lerpColors(d.haze,m.haze,M),a.color.lerpColors(d.above,m.above,M),a.groundColor.lerpColors(d.below,m.below,M),c.deep.lerpColors(d.deep,m.deep,M),c.shallow.lerpColors(d.shallow,m.shallow,M),c.keyColor.lerpColors(d.sun,m.sun,M),a.intensity=Mt(d.ambient,m.ambient,M)*1.5,c.night=Ct(Ii-20,Fp,_),i.uNight.value=c.night;const x=Mt(.31,-.015,Qt(_/Ii,-.5,1))-Math.max(0,_-Ii)*.004,E=Math.PI+Mt(.34,.02,Qt(_/Ii,-.5,1.4));i.uSunDir.value.set(Math.cos(E)*Math.cos(x),Math.sin(x),Math.sin(E)*Math.cos(x)).normalize(),i.uSunColor.value.copy(c.keyColor);const w=.1+Qt((_-135)/195,0,1)*.62,y=-.5+Qt((_-135)/195,0,1)*-.7;i.uMoonDir.value.set(Math.cos(y)*Math.cos(w),Math.sin(w),Math.sin(y)*Math.cos(w)).normalize();const S=_<Ii+14,P=S?1-Ct(Ii-12,Ii+13,_):Ct(Ii+15,Fp-10,_);l.intensity=Mt(d.sunPower,m.sunPower,M)*P,c.glitter=S?1-Ct(Ii-4,Ii+13,_):P*.4,c.keyDir.copy(S?i.uSunDir.value:i.uMoonDir.value),c.keyDir.y=Math.max(.13,c.keyDir.y),c.keyDir.normalize(),l.color.copy(c.keyColor)},h=[],p=new Zm;p.add(new xn(s.geometry,r));const g=new Al(n.renderer);i.uDisc.value=0;for(const _ of[-50,0,80,118,145,175,240])f(_),h.push({at:_,texture:g.fromScene(p,.04,1,2e3).texture});return g.dispose(),i.uDisc.value=1,e.environmentIntensity=.42,{light:c,noise:t,set(_,v,d,m,M,x){f(_),i.uCover.value=x.cloud,i.uBow.value=x.bow,l.intensity*=1-x.cloud*.62,c.glitter*=1-x.cloud*.85,c.rain=x.rain,c.thick=Uf+x.mist*.0034+x.rain*.0016,o.density=c.thick,If.setRGB(.33,.38,.42).multiplyScalar(.5+o.color.g*.9),o.color.lerp(If,x.cloud*.45),i.uHorizon.value.lerp(If,x.cloud*.35),i.uTime.value=m,s.position.set(v,0,d);let E=h[0];for(const P of h)Math.abs(P.at-_)<Math.abs(E.at-_)&&(E=P);e.environment!==E.texture&&(e.environment=E.texture),a.color.add(M);const w=92/u*8,y=Math.round(v/w)*w,S=Math.round(d/w)*w;l.target.position.set(y,0,S),l.position.set(y+c.keyDir.x*120,c.keyDir.y*120,S+c.keyDir.z*120)}}}const Ff=36,ex=[[2.5,1.2,.42],[2.5,.85,.36],[2.4,1.5,.75]];class eC{constructor(e,t){this.glow=new tr(new Float32Array(Ff*3),3),this.up=[],this.matrix=new ot,this.at=new D,this.turn=new xi,this.lean=new $n,this.size=new D;const i=u0(e),r=c0();r.setAttribute("aGlow",this.glow.setUsage(Is)),this.mesh=new Er(r,Xs({map:i.map,bumpMap:i.bump,bumpScale:1,roughness:.8,vertexColors:!0}),Ff),this.mesh.count=0,this.mesh.frustumCulled=!1,t.add(this.mesh)}clear(){this.up=[],this.mesh.count=0}release(e,t,i){this.up.length<Ff&&this.up.push({x:e,y:t,z:i,age:0,sway:Math.random()*6.28})}update(e,t){this.mesh.count=this.up.length,this.up.length!==0&&(this.up.forEach((i,r)=>{i.age+=e;const s=Math.min(1,i.age/4);i.y+=e*1.55*s,i.x+=e*(Math.sin(t*.3+i.sway)*.3-.35)*s,i.z+=e*Math.cos(t*.27+i.sway)*.3*s;const[o,a,l]=ex[r%ex.length],u=Math.min(1,i.age*.8)*(.9+.1*Math.sin(t*6+i.sway))*(1-Math.max(0,Math.min(1,(i.y-70)/40)));this.glow.setXYZ(r,o*u,a*u,l*u),this.mesh.setMatrixAt(r,this.matrix.compose(this.at.set(i.x,i.y,i.z),this.turn.setFromEuler(this.lean.set(Math.sin(t*.8+i.sway)*.08,i.sway,0)),this.size.setScalar(1.7*Math.min(1,.4+i.age))))}),this.mesh.instanceMatrix.needsUpdate=!0,this.glow.needsUpdate=!0)}}const Qa=130,tC=`
uniform mat4 uMirror;
varying vec4 vMirror;
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = vec3(world);
  vMirror = uMirror * world;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,Op=5,nC=`
#define RINGS ${Op}
uniform sampler2D uWaves; uniform sampler2D uDepth; uniform sampler2D uScene;
uniform float uTime; uniform float uHasScene; uniform float uGlitter; uniform float uNight; uniform float uHaze;
uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uHorizon; uniform vec3 uZenith; uniform vec3 uHazeColor;
uniform vec3 uKeyDir; uniform vec3 uKeyColor; uniform vec4 uFerry; uniform vec2 uWake;
uniform float uRain; uniform vec4 uRings[RINGS];
varying vec4 vMirror;
varying vec3 vWorld;
// One raindrop's ring in each square of a grid, each in its own time.
vec2 drops(vec2 p, float t) {
  vec2 cell = floor(p);
  float h = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
  float k = fract(t + h);
  vec2 f = fract(p) - 0.5 + 0.3 * (vec2(h, fract(h * 17.0)) - 0.5);
  float d = length(f) + 0.0001;
  float edge = d - k * 0.42;
  return f / d * sin(edge * 46.0) * exp(-abs(edge) * 24.0) * (1.0 - k);
}
void main() {
  vec2 p = vWorld.xz;
  vec3 toEye = cameraPosition - vWorld;
  float away = length(toEye);
  vec3 v = toEye / away;
  vec3 a = texture2D(uWaves, p * 0.055 + vec2(uTime * 0.011, uTime * 0.007)).rgb;
  vec3 b = texture2D(uWaves, p.yx * 0.021 + vec2(-uTime * 0.006, uTime * 0.0045)).rgb;
  vec3 c = texture2D(uWaves, p * 0.19 + vec2(-uTime * 0.02, uTime * 0.026)).rgb;
  vec2 tilt = (a.xy + b.xy * 1.3 + c.xy * 0.7 - 1.5) * 0.36;

  // Rings running out from the ferry, stronger the faster it goes.
  vec2 off = p - uFerry.xy;
  float ringAt = length(off);
  vec2 dir = off / max(ringAt, 0.01);
  float ring = sin(ringAt * 2.6 - uTime * 5.0) * exp(-ringAt * 0.34) * (0.05 + uFerry.z * 0.16);
  tilt += dir * ring;
  // The wake: two arms opening behind the stern.
  vec2 fwd = uWake;
  float behind = -dot(off, fwd) - 1.6;
  float side = dot(off, vec2(-fwd.y, fwd.x));
  float arm = abs(abs(side) - behind * 0.3 - 0.7);
  float wake = step(0.0, behind) * smoothstep(0.75, 0.0, arm) * exp(-behind * 0.085) * uFerry.z;
  float trail = step(0.0, behind) * smoothstep(0.9, 0.0, abs(side)) * exp(-behind * 0.2) * uFerry.z;
  tilt += vec2(-fwd.y, fwd.x) * sign(side) * wake * 0.24;

  // Rings from the bell, the net, and whatever is set down on the water. Loud ones carry light.
  vec3 carried = vec3(0.0);
  for (int i = 0; i < RINGS; i += 1) {
    vec4 one = uRings[i];
    if (one.w <= 0.0 || one.z < 0.0) continue;
    vec2 to = p - one.xy;
    float d = length(to) + 0.001;
    float at = d - one.z * (3.0 + one.w * 9.0);
    float width = 1.0 + one.w * 1.2;
    float band = exp(-at * at / (width * width)) * exp(-one.z * 0.85) * one.w;
    tilt += to / d * sin(at * 3.4) * band * 0.9;
    carried += vec3(1.0, 0.62, 0.26) * band * smoothstep(0.55, 1.0, one.w);
  }
  if (uRain > 0.01) tilt += (drops(p * 0.9, uTime * 1.1) + drops(p * 1.5 + 7.3, uTime * 1.4 + 0.4)) * uRain * 0.8 * smoothstep(55.0, 8.0, away);

  float calm = 1.0 / (1.0 + away * 0.012);
  vec3 n = normalize(vec3(-tilt.x * calm, 1.0, -tilt.y * calm));
  float face = clamp(dot(n, v), 0.0, 1.0);
  float fresnel = 0.035 + 0.965 * pow(1.0 - face, 4.2);

  // What is mirrored. Stretched downwards, the way lights smear on moving water.
  vec3 r = reflect(-v, n);
  r.y = abs(r.y);
  vec3 sky = mix(uHorizon, uZenith, 1.0 - exp(-r.y * 4.2));
  vec3 mirrored = sky;
  if (uHasScene > 0.5) {
    vec2 uv = vMirror.xy / vMirror.w;
    vec2 push = tilt * vec2(0.05, 0.13) * (0.35 + 0.65 * calm);
    vec3 sum = texture2D(uScene, clamp(uv + push * 0.4, 0.002, 0.998)).rgb * 0.34;
    sum += texture2D(uScene, clamp(uv + push + vec2(0.0, 0.010), 0.002, 0.998)).rgb * 0.26;
    sum += texture2D(uScene, clamp(uv + push * 1.5 - vec2(0.0, 0.014), 0.002, 0.998)).rgb * 0.22;
    sum += texture2D(uScene, clamp(uv + push * 2.1 + vec2(0.0, 0.028), 0.002, 0.998)).rgb * 0.18;
    if (!any(isnan(sum))) mirrored = min(sum, vec3(12.0));
  }

  float depth = texture2D(uDepth, p / ${(Qa*2).toFixed(1)} + 0.5).r;
  if (abs(p.x) > ${Qa.toFixed(1)} || abs(p.y) > ${Qa.toFixed(1)}) depth = 1.0;
  float ripple = a.b * 0.6 + c.b * 0.4;
  vec3 body = mix(uShallow, uDeep, smoothstep(0.02, 0.5, depth));
  body *= 0.72 + 0.4 * ripple + 0.35 * max(0.0, dot(n.xz, uKeyDir.xz)) * uGlitter;
  vec3 col = mix(body, mirrored, clamp(fresnel * 1.12 + 0.05 * uNight, 0.0, 0.94));

  // Glitter towards the sun or the moon.
  vec3 sharp = normalize(vec3(-tilt.x * 1.5, 1.0, -tilt.y * 1.5));
  float spark = pow(max(dot(reflect(-v, sharp), uKeyDir), 0.0), 190.0);
  float sheen = pow(max(dot(reflect(-v, sharp), uKeyDir), 0.0), 22.0);
  col += uKeyColor * uGlitter * (spark * 1.9 + sheen * 0.075);

  // Foam where the bay laps the shore, and along the wake.
  float lap = sin(depth * 120.0 - uTime * 0.9 + a.b * 5.0) * 0.5 + 0.5;
  float foam = smoothstep(0.085, 0.0, depth) * smoothstep(0.35, 0.9, lap * 0.6 + c.b * 0.6);
  foam += (wake * 0.6 + trail * 0.45) * smoothstep(0.38, 0.66, c.b * 0.7 + a.b * 0.35);
  col = mix(col, mix(uHorizon, vec3(1.0), 0.45) * mix(0.95, 0.24, uNight), clamp(foam, 0.0, 0.75));

  col += carried * (0.35 + 0.4 * uNight) * (0.6 + 0.8 * c.b);

  float haze = 1.0 - exp(-uHaze * uHaze * away * away);
  col = mix(col, mix(uHazeColor, uHorizon, smoothstep(300.0, 800.0, away)), haze);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function iC(){const e=new Uint8Array(262144);for(let i=0;i<256;i+=1)for(let r=0;r<256;r+=1){const s=ti(((r+.5)/256*2-1)*Qa,((i+.5)/256*2-1)*Qa),o=(i*256+r)*4;e[o]=Math.max(0,Math.min(255,-s/7*255)),e[o+3]=255}const t=new xh(e,256,256,Ti);return t.magFilter=Sn,t.minFilter=Sn,t.needsUpdate=!0,t}function rC(n,e,t){const i=t.light,r=new zn(16,16,{type:Fn}),s=[];for(let x=0;x<Op;x+=1)s.push(new Pt(0,0,-1,0));let o=0,a=0;const l={uWaves:{value:t.noise},uDepth:{value:iC()},uScene:{value:r.texture},uMirror:{value:new ot},uTime:{value:0},uHasScene:{value:0},uGlitter:{value:1},uNight:{value:0},uHaze:{value:.0033},uDeep:{value:i.deep},uShallow:{value:i.shallow},uHorizon:{value:i.horizon},uZenith:{value:i.zenith},uHazeColor:{value:i.haze},uKeyDir:{value:i.keyDir},uKeyColor:{value:i.keyColor},uFerry:{value:new Pt},uWake:{value:new Se(0,1)},uRain:{value:0},uRings:{value:s}},u=new an({uniforms:l,vertexShader:tC,fragmentShader:nC}),c=new xn(new Dl(880,72).rotateX(-Math.PI/2),u);c.frustumCulled=!1,e.add(c);const f=new jn,h=new D,p=new mr,g=new D(0,1,0),_=new Pt,v=new Pt,d=new Se;let m=!1;const M=new ot().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);return{update(x,E,w,y,S){l.uTime.value=x;const P=Qt(x-a,0,.1);a=x;for(const b of s)b.w>0&&(b.z+=P,b.z>7&&(b.w=0));l.uRain.value=i.rain,l.uHaze.value=i.thick,l.uGlitter.value=i.glitter,l.uNight.value=i.night,l.uFerry.value.set(E,w,S,0),l.uWake.value.set(Math.sin(y),Math.cos(y))},ripple(x,E,w){s[o].set(x,E,0,w),o=(o+1)%Op},mirror(x,E){const w=m&&n.quality!=="low";if(m=n.quality!=="low",l.uHasScene.value=w?1:0,!w)return;x.getDrawingBufferSize(d);const y=n.quality==="high"?.5:.34,S=Math.max(16,Math.round(d.x*y)),P=Math.max(16,Math.round(d.y*y));(r.width!==S||r.height!==P)&&r.setSize(S,P),E.updateMatrixWorld(),E.getWorldDirection(h),f.position.set(E.position.x,-E.position.y,E.position.z),f.up.set(0,-1,0),f.lookAt(E.position.x+h.x,-(E.position.y+h.y),E.position.z+h.z),f.far=E.far,f.updateMatrixWorld(),f.projectionMatrix.copy(E.projectionMatrix),l.uMirror.value.copy(M).multiply(f.projectionMatrix).multiply(f.matrixWorldInverse),p.setComponents(g.x,g.y,g.z,.02).applyMatrix4(f.matrixWorldInverse),_.set(p.normal.x,p.normal.y,p.normal.z,p.constant);const b=f.projectionMatrix.elements;v.set((Math.sign(_.x)+b[8])/b[0],(Math.sign(_.y)+b[9])/b[5],-1,(1+b[10])/b[14]),_.multiplyScalar(2/_.dot(v)),b[2]=_.x,b[6]=_.y,b[10]=_.z+1,b[14]=_.w,f.projectionMatrixInverse.copy(f.projectionMatrix).invert();const U=x.shadowMap.autoUpdate;x.shadowMap.autoUpdate=!1,c.visible=!1,x.setRenderTarget(r),x.clear(),x.render(e,f),x.setRenderTarget(null),c.visible=!0,x.shadowMap.autoUpdate=U}}}const sC={x:45,z:-23};class oC{constructor(e,t){this.birds=[],this.goal={x:10,z:-10},this.until=0,this.startled=0;for(let i=0;i<5;i+=1){const r=new Wn,s=i===0?10123864:15255130,o=i===0?7164216:13213758;r.add("plaster",new $t(1,14,10),s,ke(0,.13,0,0,.19,.16,.33)),r.add("plaster",new $t(1,10,8),o,ke(0,.19,-.06,0,.17,.12,.25)),r.add("plaster",new Cr(.09,.2,7),o,ke(0,.22,-.34,0,1,1,.6,-1)),r.add("plaster",new En(.06,.09,.22,8),s,ke(0,.29,.22,0,1,1,1,.2)),r.add("plaster",new $t(.1,10,8),i===0?5204806:s,ke(0,.43,.26,0,.92,1,1.1)),r.box("plaster",.08,.03,.13,0,.41,.41,14715445);for(const l of[-1,1])r.add("plaster",new $t(.018,5,4),1511950,ke(l*.08,.46,.32));const a=new Kt;r.build(t,a,!1),a.scale.setScalar(i===0?1.7:.85+i%2*.08),e.add(a),this.birds.push({group:a,x:0,z:0,heading:0,pace:0})}this.reset()}reset(){this.birds.forEach((e,t)=>{e.x=30-t*1.2,e.z=6,e.heading=Math.PI/2,e.pace=0}),this.goal={x:38,z:14},this.until=20,this.startled=0}startle(){this.startled=1}update(e,t,i,r,s,o){this.until-=e,this.startled=Math.max(0,this.startled-e*.5);const a=this.birds[0];if(i>238)this.goal=sC;else if(this.until<=0||Math.hypot(this.goal.x-a.x,this.goal.z-a.z)<1.8){this.until=16+Math.random()*12;const u=Math.random()*6.28,c=o.length>0&&Math.random()<.7?o[Math.floor(Math.random()*o.length)]:null,f=c?2.7:10+Math.random()*32;this.goal={x:(c?c.x:0)+Math.cos(u)*f,z:(c?c.z:0)+Math.sin(u)*f}}this.birds.forEach((u,c)=>{const f=c===0?this.goal:this.birds[c-1];let h=f.x-u.x,p=f.z-u.z;const g=Math.hypot(h,p);let _=c===0?g>1?.85:0:g>1?Math.min(2.6,.5+(g-.8)*.9):0;const v=u.x-r,d=u.z-s,m=Math.hypot(v,d);if(m<6.5){const E=(6.5-m)*1.6;h=h/(g||1)+v/(m||1)*E,p=p/(g||1)+d/(m||1)*E,_=Math.max(_,2.4)}_+=this.startled*1.2,_>.05&&(u.heading+=Xn(Math.atan2(h,p),u.heading)*Math.min(1,e*2.6)),u.pace+=(_-u.pace)*Math.min(1,e*2.5);const M=u.x+Math.sin(u.heading)*u.pace*e,x=u.z+Math.cos(u.heading)*u.pace*e;ti(M,x)<-.35?(u.x=M,u.z=x):c===0&&(this.until=0),u.group.position.set(u.x,Math.max(-.02,Ji(u.x,u.z,t)*.5),u.z),u.group.rotation.set(Math.sin(t*1.9+c)*.03-this.startled*.2,u.heading,Math.sin(t*4+c*2)*.05*Math.min(1,u.pace))})}}class aC{constructor(e,t){this.boats=[],[[-138,-150,1.5,15983556],[-165,-235,1.35,11884607],[-150,170,-1.4,15323040],[-190,60,-.9,14276296]].forEach(([i,r,s,o],a)=>{const l=new Wn;Ja(l,9,1.5,a%2?3559534:7028522,14266480),l.post("wood",.07,.11,9.6,0,4.8,.6,8215100,7);const u=new Lt;u.setAttribute("position",new qe([0,1.3,.4,.6,1.4,-3.9,.7,5.2,-1.6,0,1.3,.4,.7,5.2,-1.6,0,9.3,.5,0,1.2,4.2,.4,1.5,1,.4,5,1.7,0,1.2,4.2,.4,5,1.7,0,8.2,.8],3)),u.computeVertexNormals(),l.add("cloth",u,o);const c=new Kt;l.build(t,c,!1),c.rotation.y=s>0?0:Math.PI,e.add(c),this.boats.push({group:c,x:i,from:r,speed:s})})}update(e,t){const i=Ct(262,290,t);for(const r of this.boats){if(r.group.visible=i<1,!r.group.visible)continue;const s=r.from+t*r.speed;r.group.position.set(r.x-i*70,Ji(r.x,s,e)*1.5,s),r.group.rotation.z=-.09+Math.sin(e*.6+r.x)*.03}}}const Vu=Us.length+st.length+3,lC=9.5,uC=66;function cC(n){const e=new Zm,t=new jn(50,16/9,.3,1100);n.renderer.toneMappingExposure=1.12;const i=jR(n,e),r=sR(n),s=ER(n,e,r),o=rC(n,e,i),a=new wR(r);e.add(a.group);const l=new dc(16758904,0,18,1.4);e.add(l);const u=new pR(n.quality==="low"?1100:4200);e.add(u.points);const c=new gR(e,r.cloth),f=new oC(e,r),h=new aC(e,r),p=KR(n,e),g=new eC(n,e),_=Zb(n),v=new mR(u,n.quality==="low"?80:210,I=>_.burst(I),()=>_.play("rise")),d=YR(n,e,t,o),m=new Kt,M=new Wn;for(const I of[.08,.26])for(const Q of[-1,1])M.box("wood",.86,.15,.04,0,I,Q*.29,13805680),M.box("wood",.04,.15,.6,Q*.42,I,0,12620376);M.box("wood",.84,.04,.58,0,.02,0,11897436);for(let I=0;I<23;I+=1)M.add("leaf",new $t(.105,9,7),I%4?16747807:16753210,ke(-.31+I%5*.155+(I>14?.08:0),I>14?.44:.3,-.17+Math.floor(I/5)%3*.17,I));M.build(r,m),e.add(m);let x=178,E=112;const w={cloud:0,rain:0,bow:0,mist:0},y=new $b;let S=0,P=!1,b=!1,U=-1,X=0,O=0,L=0,Y=0,se=0,q=0,G=0,z=0,$="none",re=0,fe=!1,Ie=!1,ae=!1,ve=!1,Ae=!1,be=!1,_e=0,Fe=0,ut=!1,Ve=-1,nt=0,Qe=0,$e=99,St=99,vt=0,Ze=!1,dt=!1,Zt=!1,Rt=-99,Nt=!1,Dt=!1;const It=[];let W=0,At=0,et=0,gt=0,Ee=6,Je=-1,De=0,He=-1,R=0,T=!1,j=0,N=0;const k=new Set,ee=new D,le=new D,B=[];let V=0;const ue=(I,Q,he)=>{if(U>=0)return;B.length>=3&&B.splice(Math.max(0,B.findIndex(me=>!me.news)),1);const ge=B.findIndex(me=>!me.news);he&&ge>=0?B.splice(ge,0,{text:I,seconds:Q,news:he}):B.push({text:I,seconds:Q,news:he})},C=(I,Q=4.2)=>ue(I,Q,!1),te=(I,Q=5)=>ue(I,Q,!0),Z=I=>{if(V-=I,V>(B.length>0?1.4:0))return;const Q=B.shift();Q&&(V=Q.seconds,n.hud.say(Q.text,Q.seconds))},pe=(I,Q,he,ge,me)=>s.lanterns.isLit(I)?!1:(s.lanterns.light(I,S),L+=1,u.kindle(Q,he,ge,20),me&&(Y+=1,X+=20,_.play("kindle")),!0),xe=(I,Q)=>{const he=os(st[I],0,0);return pe(I,he.x,Gt+2.4,he.z,Q)},F=I=>{const Q=st[zr];return pe(mn.stalls,Q.x-Q.ox*17,3.4,Q.z-Q.oz*17,I)},J=I=>(s.beacon.blinking=!1,s.beacon.lit=!0,pe(mn.beacon,s.lampAt.x,s.lampAt.y,s.lampAt.z,I)),ce=(I,Q)=>{const he=y.reach(I,Q);he&&(X+=50,_.play("aim"),vt=Math.max(vt,.7),u.kindle(a.lampAt.x,a.lampAt.y,a.lampAt.z,30),o.ripple(a.x,a.z,.7),te(`A small aim met: ${he.done}.`,3.4))},K=I=>{St<7||(St=0,!(U>=0)&&(B.unshift({text:I,seconds:4.4,news:!0}),V=0))},de=new D,Te=new RR(n,e,r,u,()=>{_e+=1,nt+=1,X+=5,_.play("catch"),u.kindle(de.x,de.y,de.z,10),nt===1&&C(Fe>0?"A lily pod. Set it down with a candle and it makes a lily light.":"A lily pod, dripping. With a candle it will make a lily light.",4.6)},I=>{_.play("open"),u.kindle(I.x,.6,I.z,22),o.ripple(I.x,I.z,.5),!Dt&&(Dt=!0,C(I.jetty>=0?`Your lily light has opened. They can see it from ${st[I.jetty].called}.`:"Your lily light has opened, far out where only the ferry sees it.",4.8))}),Me=(I,Q,he)=>{const ge=Mt(.75,.2,i.light.night);for(let me=0;me<he;me+=1)u.emit({x:I,y:.1,z:Q,vx:(Math.random()-.5)*1.8,vy:1+Math.random()*1.7,vz:(Math.random()-.5)*1.8,life:.7,size:.13,r:ge,g:ge,b:ge*1.05,lift:-5})},Xe=new FR(e,r,I=>{_.play("board"),C(`${I.trait.name}, for ${st[I.to].called}: "${I.trait.hello}"`,5),xe(I.from,!0)},I=>{se+=1,X+=50,It.push(I.to);const Q=ut?2:1;Fe+=Q,_.play("land"),u.kindle(a.x-Math.sin(a.heading)*1.75,.9,a.z-Math.cos(a.heading)*1.75,12),C(`${I.trait.name}: "${I.trait.thanks}" ${Q===2?"Two candles, for the tea.":se===1?"A candle is left on the chest for you.":"A candle for you."}`,4.6),xe(I.to,!0),ce("carry",se)},I=>{x-Rt<50||(Rt=x,C(`${I.trait.name} saw your lily lights and is coming down to ${st[I.from].called}.`,4.6))}),it=new D;let tt=0,ct=.24,jt=11.5,hn=0,An=9,bn=11.5,zt=4.5;const fn=(I,Q,he,ge,me=0)=>{const Oe=Q?1:1-Math.exp(-I*6);it.x+=(a.x+Math.sin(a.heading)*.9-it.x)*Oe,it.z+=(a.z+Math.cos(a.heading)*.9-it.z)*Oe,it.y=1.75;let We=he;for(let bt=0;bt<9;bt+=1){const at=it.x-Math.sin(tt)*Math.cos(ct)*We,_i=it.z-Math.cos(tt)*Math.cos(ct)*We;if(Math.hypot(at,_i)-Ws(Math.atan2(_i,at))<3.2)break;We*=.87}jt+=(We-jt)*(Q?1:1-Math.exp(-I*3.5));const Ye=Math.cos(ct)*jt,Ue=it.x-Math.sin(tt)*Ye,pt=it.z-Math.cos(tt)*Ye,ye=Math.max(1.5,ti(Ue,pt)+1.5,it.y+Math.sin(ct)*jt);hn+=(Math.max(ge,Math.max(0,.1-ct)*24)-hn)*(Q?1:1-Math.exp(-I*1.8)),t.position.set(Ue,ye,pt),t.lookAt(it.x+Math.cos(tt)*me,it.y+.5+hn,it.z-Math.sin(tt)*me),t.updateMatrixWorld()},Rn=new Pe,Bn=new Se,Cn=new D,ra=I=>{S+=I,v.update(I),Rn.copy(v.colour).multiplyScalar(n.reducedMotion?0:v.light*.5),i.set(E,a.x,a.z,S,Rn,w);const Q=i.light.night;s.update(I,S,E,Q);const he=Ct(84,128,E);if(a.animate(I,S,he,n.reducedMotion),l.position.copy(a.lampAt),vt=Math.max(0,vt-I*.9),l.intensity=he*Mt(4.5,9,Q)*(.96+.04*Math.sin(S*7))+vt*(n.reducedMotion?2:9),o.update(S,a.x,a.z,a.heading,Qt(Math.abs(a.speed)/Dp,0,1)),c.update(I,S,Math.max(Q,w.rain*.4)),a.carry(_e,Fe,ut),a.toWorld(de.copy(yR)),Te.update(I,S,{rain:w.rain,night:Q,dusk:he,x:a.x,z:a.z,basket:de,shine:s.beacon.lit,more:P&&x<lt.show}),f.update(I,S,x,a.x,a.z,Te.lights),h.update(S,x),g.update(I,S),p.update(S,w.rain,t.position,i.light.haze),ut&&Math.random()<I*5){a.toWorld(Cn.copy(MR));const ge=Mt(.3,.12,Q);u.emit({x:Cn.x,y:Cn.y,z:Cn.z,vx:(Math.random()-.5)*.12,vy:.42,vz:(Math.random()-.5)*.12,life:1.5,size:.22,r:ge,g:ge,b:ge})}if(m.visible=$!=="none",$==="waiting")m.position.copy(s.crateAt),m.rotation.set(0,st[zr].turn+.2,0);else if($==="aboard")a.toWorld(m.position.copy($v)),m.rotation.set(0,a.heading,0);else if($==="loading"||$==="landing"){re=Math.min(1,re+I/1.2);const ge=a.toWorld(le.copy($v));$==="loading"?m.position.lerpVectors(s.crateAt,ge,re):m.position.lerpVectors(ge,ee,re),m.position.y+=Math.sin(Math.PI*re)*1.1}if(Q>.35&&Math.random()<I*9){const ge=Math.random()*6.28;if(Math.abs(Xn(ge,Math.PI))>.5){const me=Ws(ge)+1+Math.random()*9,Oe=Math.cos(ge)*me,We=Math.sin(ge)*me;u.emit({x:Oe,y:ti(Oe,We)+.5+Math.random()*2,z:We,vx:Math.random()-.5,vy:.12,vz:Math.random()-.5,life:3.5,size:.2,r:1.1,g:1.5,b:.4})}}if(Math.random()<I*1.4*he&&u.emit({x:a.lampAt.x,y:a.lampAt.y,z:a.lampAt.z,vx:(Math.random()-.5)*.3,vy:.4,vz:(Math.random()-.5)*.3,life:1.6,size:.07,r:1.8,g:.8,b:.25,lift:.1}),a.speed>3&&Math.random()<I*a.speed*3.2){const ge=Math.random()<.5?-1:1,me=Math.sin(a.heading),Oe=Math.cos(a.heading),We=Mt(.55,.12,Q);u.emit({x:a.x+me*2.8+Oe*ge*.7,y:.1,z:a.z+Oe*2.8-me*ge*.7,vx:Oe*ge*1.2+me*1.4,vy:.9+Math.random()*.5,vz:-me*ge*1.2+Oe*1.4,life:.6,size:.2,r:We,g:We,b:We*1.05,lift:-3.4})}if(Ee-=I,Ee<=0){Ee=5+Math.random()*9;const ge=Math.random()*6.28,me=a.x+Math.cos(ge)*13,Oe=a.z+Math.sin(ge)*13,We=Mt(.8,.22,Q);if(ti(me,Oe)<-2)for(let Ye=0;Ye<12;Ye+=1)u.emit({x:me,y:.1,z:Oe,vx:(Math.random()-.5)*1.6,vy:1.4+Math.random()*1.7,vz:(Math.random()-.5)*1.6,life:.8,size:.13,r:We,g:We,b:We,lift:-5})}n.renderer.getDrawingBufferSize(Bn),u.update(I,Bn.y,t.fov)},Zs=()=>Math.hypot(a.x-Ht.x,a.z-Ht.z),rr=(I=0)=>Math.hypot(a.x-Ea.x,a.z-Ea.z)<Ea.radius+I,Sh=()=>{if(G+=1,a.ring(),_.play("bell"),c.scatter(),f.startle(),vt=1,o.ripple(a.x,a.z,1),Te.ring(a.x,a.z),s.beacon.blinking&&Zs()<=Ht.hears){fe=!0,X+=80,J(!0),_.play("answer"),te("The keeper answers your bell. The great lamp shows up every lily pod in the bay.",5),ce("keeper",1);return}if(x<lt.lastBoarding&&$e>5){const Q=st.map((he,ge)=>({i:ge,d:Math.hypot(he.x-a.x,he.z-a.z)})).filter(he=>he.d<uC).sort((he,ge)=>he.d-ge.d).find(he=>Xe.call(he.i));if(Q){$e=0,Qe+=1,_.play("call"),C(`Someone has heard your bell and is coming down to ${st[Q.i].called}.`,4.2);return}}s.beacon.blinking&&K("The keeper is listening, but you are too far off. Go closer to the lighthouse.")},Ol=()=>{if(a.dipping)return;const I=Te.net(a.x,a.z),Q=Math.random()<.5?1:-1,he=I?I.x+I.ox:a.x+Math.cos(a.heading)*Q*2.6,ge=I?I.z+I.oz:a.z-Math.sin(a.heading)*Q*2.6;if(a.dip(he,ge),_.play("net"),o.ripple(he,ge,.4),Me(he,ge,12),!I){const me=Te.nearest(a.x,a.z);K(me&&me.away<Ip*2.2?"The pod is just out of reach. A little closer.":"Only water in the net. Lily pods drift about the bay: row up beside one.")}},zl=()=>{if(_e<1||Fe<1){_.play("tap"),a.tug(),K(_e<1&&Fe<1?"A lily light needs a pod from the bay and a candle from a passenger.":_e<1?"You have a candle. Net a lily pod to go with it.":"You have a pod. Carry someone across and they will leave you a candle.");return}const I=Math.sin(a.heading),Q=Math.cos(a.heading),ge=[[Q,-I],[-Q,I],[-I*1.7,-Q*1.7],[Q*1.8,-I*1.8],[-Q*1.8,I*1.8]].map(([Oe,We])=>({x:a.x+Oe*3.1,z:a.z+We*3.1})).find(Oe=>Te.room(Oe.x,Oe.z));if(!ge){_.play("tap"),a.tug(),K("No room for a lily light just here. Try open water, a little way off.");return}_e-=1,Fe-=1,X+=30;const me=Te.plant(ge.x,ge.z);_.play("plant"),o.ripple(ge.x,ge.z,.55),Me(ge.x,ge.z,8),u.kindle(ge.x,.5,ge.z,18),Te.planted===1&&C(me.jetty>=0?`Lit and afloat. When it opens, people will come down to ${st[me.jetty].called} to see it.`:"Lit and afloat. Nearer a jetty, one of these brings people down to the water.",5),ce("lilies",Te.planted)},wh=()=>{a.rest(),_.play("hold");for(const I of[-1,1])Me(a.x-Math.sin(a.heading)*3+Math.cos(a.heading)*I*.6,a.z-Math.cos(a.heading)*3-Math.sin(a.heading)*I*.6,7);o.ripple(a.x,a.z,.3),Nt||(Nt=!0,C("No jetty in reach, so you hold the oar still and drift.",3.6))},sa=I=>Xe.hasBusiness(I)||I===zr&&$==="waiting"||I===Hr&&$==="aboard"||I===Jn&&x>=lt.last,kl=I=>{I&&(X+=30),pe(mn.last,s.lastAt.x,s.lastAt.y-1.2,s.lastAt.z,I),_.play("last"),u.kindle(s.lastAt.x,s.lastAt.y-1,s.lastAt.z,60),B.length=0,V=0,te(I?"You hold up the taper, and the last lantern takes the flame.":"On the Ferry Steps a neighbour lights the last lantern, and waves to you.",lt.epilogue),U=0},Bl=(I,Q)=>{if(k.add(I),I===zr&&$==="waiting"&&($="loading",re=0,_.play("crate"),te("Oranges for the Teahouse. The stallholders light the market behind you.",4.5),F(!0)),I===Hr&&$==="aboard"){$="landing",re=0;const he=os(st[Hr],-2.4,-.3);ee.set(he.x,Gt+.02,he.z),X+=100,_.play("crate"),_.play("land"),te("The Teahouse has its oranges. You can smell the cake from here.",4),xe(Hr,!0),Ve=3.4,ce("oranges",1)}I===Jn&&x>=lt.last&&U<0&&(De>=lt.last||Q)&&kl(!0)},A=()=>{const I=L;x>262&&F(!1),st.forEach((Q,he)=>{x>268+he*8&&xe(he,!1)}),x>296&&!s.beacon.lit&&J(!1),s.buoyAt.forEach((Q,he)=>{x>304+he*5&&pe(mn.buoys+he,Q.x,Q.y,Q.z,!1)}),L>I&&!Ae&&(Ae=!0,te("Along the shore, neighbours are lighting the lanterns you have not reached.",5))},H=()=>{b=!0,P=!1,O=1,NR(n.hud.canvas);const I=$==="done"||$==="landing",Q=Te.planted;n.end({won:!0,title:"The last lantern is lit",reason:se===0?Q>0?"You had the bay to yourself, and left it brighter than you found it.":"You let the evening go by from the water, and the harbour lit itself around you.":`${se===1?"One person is":`${se} people are`} where they meant to be, and ${se===1?"a sky lantern":"a sky lantern for each"} is going up over the bay.`,results:[{label:"Aims met",value:`${y.met} of ${y.list.length}`},{label:"People carried",value:String(se)},{label:"Lily lights",value:String(Q)},{label:"Lanterns you lit",value:`${Y} of ${Vu}`},{label:"Errands",value:I&&fe?"Both done":I?"Oranges":fe?"Keeper":"Tomorrow"},{label:"Fireworks",value:z>=3?`${Math.round(z)} s`:"In passing"}]})},oe=[],ne=()=>{if(oe.length=0,U>=0)return"The last lantern is lit";let I="";const Q=(Ue,pt,ye,bt,at,_i)=>{const rn=I==="";oe.some(gs=>gs.x===Ue&&gs.z===ye)||oe.push({x:Ue,y:pt,z:ye,label:at,kind:bt,main:rn}),rn&&(I=_i)},he=(Ue,pt,ye,bt)=>Q(st[Ue].x,Gt+4.6,st[Ue].z,pt,ye,bt),ge=Ue=>{const pt=s.beacon.lit?999:Ue?70:34;Te.pods.map(ye=>({p:ye,d:Math.hypot(ye.x-a.x,ye.z-a.z)})).filter(ye=>ye.d<pt).sort((ye,bt)=>ye.d-bt.d).slice(0,2).forEach(({p:ye},bt)=>{Ue&&bt===0?Q(ye.x+ye.ox,1.7,ye.z+ye.oz,"pod","Lily pod",Ue):oe.some(at=>at.kind==="pod"&&at.x===ye.x+ye.ox)||oe.push({x:ye.x+ye.ox,y:1.7,z:ye.z+ye.oz,label:"Lily pod",kind:"pod",main:!1})})};x>=lt.last?he(Jn,"lantern","Last lantern","Light the last lantern at the Ferry Steps"):x>=lt.show&&x<lt.showEnds+3&&(rr()?I="Drift and watch the fireworks":Q(Ea.x,2.4,Ea.z,"watch","Middle of the bay","Watch the fireworks from the middle of the bay"));const me=s.beacon.blinking&&Zs()<Ht.hears,Oe=(Ue,pt)=>Q(Ht.x,s.lampAt.y+3,Ht.z,"bell",Ue,pt);me&&Oe("Keeper","Ring the bell for the lighthouse keeper"),s.beacon.blinking&&Oe("Lighthouse","Ring the bell near the lighthouse"),!I&&x<110&&Te.planted===0&&_e>0&&Fe>0&&(I="Plant your first lily light on open water");for(const Ue of Xe.aboard)he(Ue.to,"land",st[Ue.to].name,`Take ${Ue.trait.name} to ${st[Ue.to].called}`);($==="aboard"||$==="loading")&&he(Hr,"crate","Teahouse","Take the oranges to the Teahouse"),!I&&Te.planted===0&&Fe>0&&ge("Net a lily pod for your candle"),$==="waiting"&&he(zr,"crate","Oranges","Collect the oranges at Market Quay");for(const Ue of Xe.waiting)he(Ue.from,"wave",st[Ue.from].name,`${Ue.trait.name} is waving at ${st[Ue.from].called}`);!I&&_e>0&&Fe>0&&(I="Plant a lily light near a jetty"),ge(I===""?"Net a drifting lily pod":"");let We=34,Ye=-1;return Us.forEach((Ue,pt)=>{const ye=Math.hypot(Ue.x-a.x,Ue.z-a.z);!s.lanterns.isLit(mn.buoys+pt)&&ye<We&&(We=ye,Ye=pt)}),Ye>=0&&oe.push({x:Us[Ye].x,y:3.4,z:Us[Ye].z,label:"Pass close to light",kind:"lantern",main:!1}),I||"Drift, or pass close to a buoy to light it"},ie=I=>{const Q=n.hud;Q.objective(ne()),Q.meter("day","Evening",O),Q.counter("time","Time",hR(x)),Q.counter("lit","Lanterns",`${L} / ${Vu}`),Q.counter("pods","Pods",String(_e)),Q.counter("candles","Candles",String(Fe));const he=I.device==="touch",ge=I.device==="gamepad";let me="",Oe="";const We=(Ue,pt,ye,bt)=>{me=he?Ue:pt,Oe=he?"":ge?bt:ye},Ye=Te.nearest(a.x,a.z);U<0&&(x<40&&q<6&&!Xe.crossing&&Je===Jn?We("Drag on the left to row","Row out and steer","W A S D","Left stick"):He>=0&&Je<0&&!a.berth?We(`Tap Moor for ${st[He].called}`,`Moor at ${st[He].called}`,"E","X"):s.beacon.blinking&&Zs()<Ht.hears?We("Tap Bell for the keeper","Ring the bell for the keeper","Space","A"):Je===Jn&&x>=lt.last?We("Tap Moor to light the last lantern","Light the last lantern","E","X"):Ye&&Ye.away<Ip?We("Tap Net for the lily pod","Net the lily pod","F","RT"):Je<0&&_e>0&&Fe>0&&(Te.planted<2||Math.abs(a.speed)<2.5)?We("Tap Plant for a lily light","Plant a lily light","G","LT"):Je>=0&&!sa(Je)&&!Xe.crossing&&(me="Steer to cast off")),IR(Q.canvas,Q.layout(),t,oe,me,Oe,y.list)},Ce=(I,Q)=>{const he=Math.hypot(Q.move.x,Q.move.y);a.berth&&(he<.15&&(T=!0),j=he>.3&&Je>=0&&!sa(Je)&&!Xe.crossing?j+I:0,j>1&&(T=!0),T&&he>.3&&(R=4,Je=-1,a.berth=null,a.settled=!1,_.play("cast")));const ge=a.x,me=a.z,Oe=a.steer(I,Q.move.y,Q.move.x);q+=Math.hypot(a.x-ge,a.z-me),N-=I,Oe>.03&&N<=0&&(N=1.4,_.play("bump"));const We=Math.hypot(a.x,a.z);if(!a.berth){const Ue=(he<.1&&We>8?.16:0)+Math.max(0,We-92)*.55;a.x-=a.x/Math.max(1,We)*Ue*I,a.z-=a.z/Math.max(1,We)*Ue*I,We>92&&!be&&(be=!0,C("Open sea ahead. The current turns you gently back towards the lanterns.",4.5))}R=Math.max(0,R-I),He=-1;let Ye=lC;if(st.forEach((Ue,pt)=>{const ye=Math.hypot(a.x-Ue.bx,a.z-Ue.bz);ye<Ye&&(Ye=ye,He=pt)}),He>=0&&!a.berth){const Ue=st[He],pt=Ye<5.6&&Math.abs(a.speed)<3.4&&R<=0&&sa(He);(Q.pressed("use")||pt)&&(a.bringIn(Ue.bx,Ue.bz,Ue.turn+Math.PI/2),T=he<.15,o.ripple(Ue.bx,Ue.bz,.35))}else Q.pressed("use")&&!a.berth?wh():Q.pressed("use")&&Je>=0&&!(Je===Jn&&x>=lt.last)&&(a.tug(),_.play("bump"),K("The ferry is tied up. Steer away to cast off."));a.berth&&a.settled&&He>=0&&(Je<0&&(Je=He,De=x,_.play("bump")),Bl(Je,Q.pressed("use")))},ze=(I,Q)=>{const he=x<.4||Math.abs(Q.look.x)>.6||Math.abs(Q.look.y)>.4,ge=he?0:Q.look.x,me=he?0:Q.look.y;An=Math.abs(ge)+Math.abs(me)>4e-4?0:An+I,tt-=ge,ct=Qt(ct-me,-.24,1.05);const Oe=Math.abs(a.speed)>1.2&&!a.berth;let We=0;if(U>=0&&An>.8){const Ye=st[Jn],Ue=1-Math.exp(-I*1.1);tt+=Xn(Math.atan2(Ye.x-a.x,Ye.z-a.z),tt)*Ue,ct+=(.16-ct)*Ue}else if(An>2.2&&Oe){const Ye=1-Math.exp(-I*(n.reducedMotion?.7:1.15));tt+=Xn(a.heading,tt)*Ye,ct+=(.24-ct)*Ye*.7}else if(An>2.2&&x>=lt.show&&x<lt.showEnds+3&&rr(6)){const Ye=1-Math.exp(-I*.8);tt+=Xn(Math.atan2($o.x-a.x,$o.z-a.z),tt)*Ye,ct+=(.1-ct)*Ye,We=2.3}fn(I,!1,bn,We)},Re={scene:e,camera:t,render:d,start(I){s.reset(),u.clear(),v.clear(),k.clear(),B.length=0,V=0,x=0,E=Vv(0),Wv(0,w),y.reset(),Te.reset(),f.reset(),g.clear(),It.length=0,_e=0,Fe=0,ut=!1,Ve=-1,nt=0,Qe=0,$e=99,St=99,vt=0,W=0,At=0,et=0,Ze=!1,dt=!1,Zt=!1,Rt=-99,Nt=!1,Dt=!1,X=0,O=0,L=0,Y=0,se=0,q=0,G=0,z=0,$="none",re=0,fe=!1,Ie=!1,ae=!1,ve=!1,Ae=!1,be=!1,gt=0,Ee=6,He=-1,R=0,T=!1,j=0,N=0,U=-1,b=!1,P=!0;const Q=st[Jn];a.putAt(Q.bx,Q.bz,Q.turn-Math.PI/2),a.bringIn(Q.bx,Q.bz,Q.turn+Math.PI/2),Je=Jn,De=0,a.settled=!0,tt=Q.turn-Math.PI/2+.95,ct=.2,hn=0,An=0,Xe.reset(),i.set(E,a.x,a.z,S,Rn.setRGB(0,0,0),w),fn(0,!0,bn,0),C("Late afternoon at the Ferry Steps. There is no hurry today.",4)},update(I,Q){if(P){if(x+=I,E=Vv(x),Wv(x,w),y.update(I),$e+=I,St+=I,Ce(I,Q),Q.pressed("jump")&&Sh(),Q.pressed("primary")&&Ol(),Q.pressed("secondary")&&zl(),Xe.update(I,S,a,a.settled?Je:-1,{more:x<lt.lastBoarding,near:He,rain:w.rain,lights:Te.seen}),$==="none"&&x>lt.oranges&&($="waiting",te("A crate of oranges is waiting at Market Quay, for the Teahouse.",4.5)),$==="loading"&&re>=1&&($="aboard"),$==="landing"&&re>=1&&($="done"),Ve>0&&(Ve-=I,Ve<=0&&(ut=!0,_.play("board"),te("In return, a pot of tea for the ferry. Warm passengers leave two candles.",5))),w.rain>.35&&!Ze&&(Ze=!0,te("A light shower. The streams are washing more lily pods down from the hills.",5)),w.bow>.4&&!dt&&(dt=!0,te("The rain has gone over. There is a rainbow above the town.",4.6)),s.buoyAt.forEach((he,ge)=>{Math.hypot(he.x-a.x,he.z-a.z)<6.2&&pe(mn.buoys+ge,he.x,he.y,he.z,!0)}),x>182&&s.lanterns.light(mn.town,S),x>lt.keeper&&!Ie&&(Ie=!0,s.beacon.blinking=!0,te("The lighthouse keeper is blinking the lamp. Ring your bell when you are close.",5)),A(),x>lt.show-14&&!ae&&(ae=!0,te("Fireworks at eight. The best place to see them is the middle of the bay.",5)),x>lt.show&&x<lt.showEnds&&(gt-=I,gt<=0&&(v.launch(),gt=x>lt.showEnds-7?.55:1.3+Math.random()*1.1)),x>lt.show&&x<lt.showEnds+2.5&&Math.abs(a.speed)<2&&rr()){const he=Math.floor(z);z+=I,z<25&&Math.floor(z)>he&&(X+=5),ce("watch",z)}if(x>lt.farewell&&(Zt||(Zt=!0,te(se>0?"Sky lanterns are going up: one from everyone you carried today.":"The town is sending up a few paper sky lanterns.",5)),et-=I,et<=0&&W<It.length+4)){et=1.3;const he=W-At,ge=At<4&&(At*2<he||he>=It.length);ge&&(At+=1);const me=st[ge?W%2?zr:Jn:It[he]],Oe=ge?24+Math.random()*14:1;g.release(me.x-me.ox*Oe+(Math.random()-.5)*(ge?26:5),ge?9:Gt+1.6,me.z-me.oz*Oe+(Math.random()-.5)*(ge?26:3)),W+=1,_.play("release")}x>lt.last&&!ve&&(ve=!0,te("One lantern is left, over the Ferry Steps. It is yours to light.",5)),x>lt.ends&&U<0&&kl(!1),O=Math.max(O,Math.min(.98,x/lt.ends*.98)),ra(I),ze(I,Q),_.update(I,{warmth:L/Vu,speed:Qt(Math.abs(a.speed)/Dp,0,1),effort:a.berth?0:Math.min(1,Math.hypot(Q.move.x,Q.move.y)),night:i.light.night,rain:w.rain}),Z(I),ie(Q),U>=0&&(U+=I,U>lt.epilogue&&H())}},idle(I){a.speed*=Math.exp(-I),ra(I),Xe.update(I,S,a,-1,{more:!1,near:-1,rain:w.rain,lights:Te.seen});const Q=n.reducedMotion?0:1;if(b){const he=st[Jn],ge=Math.atan2(he.x-a.x,he.z-a.z)+Math.sin(S*.09)*.45*Q;tt+=Xn(ge,tt)*(1-Math.exp(-I*.4))}else tt+=I*.035*Q;ct+=(.17-ct)*Math.min(1,I*.5),fn(I,!1,bn+5,1.6,zt),_.update(I,{warmth:L/Vu,speed:0,effort:0,night:i.light.night,rain:w.rain})},snapshot(){return{score:Math.max(0,Math.floor(X)),progress:O,health:1,stats:{carried:se,aboard:Xe.aboard.length,waiting:Xe.waiting.length,lanternsLit:L,lanternsByYou:Y,orangesDelivered:$==="done"||$==="landing"?1:0,bellRings:G,keeperAnswered:fe?1:0,fireworksSeconds:Math.floor(z),jettiesVisited:k.size,moored:Je>=0?1:0,distance:Math.round(q),x:Math.round(a.x*10)/10,z:Math.round(a.z*10)/10,heading:Math.round(a.heading*100)/100,hour:Math.round(x),pods:_e,candles:Fe,podsNetted:nt,podsAdrift:Te.pods.length,liliesPlanted:Te.planted,liliesOpen:Te.lights.filter(I=>I.opened).length,tea:ut?1:0,bellCalls:Qe,aimsMet:y.met,skyLanterns:W,rain:Math.round(w.rain*100)/100}}},resize(I,Q){t.fov=Q>I?62:50,bn=Q>I?13:11.5,zt=Q>I?0:4.5,t.updateProjectionMatrix()}};a.putAt(-6,4,-Math.PI/2+.25),tt=-2.3,ct=.17;for(const I of[Jn,zr,Hr,Pp,mn.town,mn.stalls,mn.buoys+2,mn.buoys+6])s.lanterns.light(I,-30);for(const[I,Q]of[[-10.5,.5],[-13,8],[-3,10.5],[-18,2],[2,-3]]){const he=Te.plant(I,Q);he.grown=1,he.opened=!0}return i.set(E,a.x,a.z,0,Rn.setRGB(0,0,0),w),fn(0,!0,bn+5,1.6,zt),Re}const hC={title:"Night Ferry",tagline:"One slow evening on a harbour of paper lanterns",briefing:"Row a small wooden ferry from late afternoon to night. Carry whoever waves, and plant lily lights with the candles they leave. You cannot be late, and nothing is lost by drifting.",theme:{accent:"#ffb35c",ink:"#f6ead2",surface:"#141a33"},actions:{primary:"Net",secondary:"Plant",jump:"Bell",use:"Moor"},setup:cC},fC=["primary","secondary","jump","dash","use"],tx=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],nx={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Wu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},dC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Of=56,pC=.16;class mC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Of);this.stickVector={x:s/a*(l/Of),y:-o/a*(l/Of)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)Wu[g]&&a.add(Wu[g]);for(const g of this.tapped)Wu[g]&&a.add(Wu[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const _=E=>Math.abs(g.axes[E]??0)>pC?g.axes[E]:0,v=_(0),d=_(1),m=_(2),M=_(3);let x=v!==0||d!==0||m!==0||M!==0;i+=v,r-=d,s+=m*2.6*e,o-=M*1.8*e;for(const[E,w]of Object.entries(dC))(h=g.buttons[Number(E)])!=null&&h.pressed&&(a.add(w),x=!0);(p=g.buttons[9])!=null&&p.pressed&&(u=!0),x&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:o*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const gC=[],zf={items:gC},ix=zf==null?void 0:zf.items,p0=(Array.isArray(ix)?ix:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),vC=new Set(p0.map(n=>n.id)),rx=p0.some(n=>n.kind==="coin"),Xu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},xC={low:1,medium:1.5,high:2},_C={low:1e6,medium:16e5,high:16e5},zp=new Set,Hn=n=>(n&&zp.size<4e3&&zp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...zp],writable:!1,configurable:!1});function Le(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function yC(n,e){var xe;await Yy();let t={...Xu},i={},r=0;try{const F=JSON.parse(Pn.loadSaved()||"{}");if(F&&typeof F=="object"){const J=F.settings||{};t={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):Xu.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):Xu.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:Xu.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},F.store&&typeof F.store=="object"&&(i=F.store),typeof F.best=="number"&&Number.isFinite(F.best)&&(r=Math.max(0,Math.floor(F.best)))}}catch{}const s=()=>Pn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Le("canvas",{id:"toki-view",tabindex:0}),c=Le("canvas",{id:"toki-hud-canvas"}),f=Le("div",{class:"toki-objective"}),h=Le("div",{class:"toki-meters"}),p=Le("div",{class:"toki-counters"}),g=Le("div",{class:"toki-say",role:"status"}),_=Le("div",{class:"toki-crosshair",hidden:!0}),v=Le("div",{class:"toki-say-room"},[g]),d=Le("div",{id:"toki-hud"},[f,h,p,v,_]),m=Le("div",{class:"toki-safe"}),M=Le("div",{class:"toki-stick",hidden:!0},[Le("div",{class:"toki-knob"})]),x=Le("div",{class:"toki-touch-buttons",hidden:!0}),E=Le("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Dt()}),w=Le("div",{id:"toki-screen",hidden:!0}),y=Le("div",{id:"toki-shell"},[u,c,d,M,x,E,w,m]);y.style.setProperty("--accent",n.theme.accent),y.style.setProperty("--ink",n.theme.ink),y.style.setProperty("--surface",n.theme.surface),e.replaceChildren(y),document.title=n.title;const S=new qb({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=M1,S.toneMapping=vh,S.info.autoReset=!1;let P=1,b=0,U=!1;const X=()=>{const F=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(_C[t.quality]/F),ce=Math.min(window.devicePixelRatio||1,xC[t.quality],J)*P;Math.abs(ce-S.getPixelRatio())>.01&&S.setPixelRatio(ce)};X();const O=new AudioContext,L=O.createGain(),Y=O.createAnalyser();Y.fftSize=512,L.gain.value=t.volume,L.connect(Y),Y.connect(O.destination);const se=new Float32Array(Y.fftSize);let q=0;const G=new Map,z=new Map;let $=0,re=null,fe=!1;const Ie=[],ae=()=>{const F=y.getBoundingClientRect(),J=e.clientWidth||1,ce=e.clientHeight||1,K=Bn=>{const Cn=Bn.getBoundingClientRect();return Cn.width<1||Cn.height<1?null:Object.freeze({left:Math.floor(Cn.left-F.left),top:Math.floor(Cn.top-F.top),right:Math.ceil(Cn.right-F.left),bottom:Math.ceil(Cn.bottom-F.top)})},de=window.getComputedStyle(m),Te=Bn=>Math.max(0,Math.round(parseFloat(Bn)||0)),Me=Object.freeze({top:Te(de.paddingTop),right:Te(de.paddingRight),bottom:Te(de.paddingBottom),left:Te(de.paddingLeft)}),Xe=window.getComputedStyle(y).getPropertyValue("--toki-shape").trim(),it=K(f),tt=K(h),ct=K(p),jt=K(v),hn=K(x),An=K(E);let bn=Me.left,zt=Me.top,fn=J-Me.right,Rn=ce-Me.bottom;for(const Bn of[it,An,ct,tt,jt])Bn&&(Bn.top+Bn.bottom<ce?zt=Math.max(zt,Bn.bottom):Rn=Math.min(Rn,Bn.top));return hn&&hn.top<Rn&&hn.bottom>zt&&((hn.left-bn)*(Rn-zt)>=(fn-bn)*(hn.top-zt)?fn=Math.min(fn,hn.left):Rn=hn.top),fn=Math.max(bn,fn),Rn=Math.max(zt,Rn),Object.freeze({width:J,height:ce,shape:Xe==="upright"||Xe==="short"?Xe:"wide",touch:!E.hidden,inset:Me,objective:it,meters:tt,counters:ct,say:jt,actions:hn,pause:An,free:Object.freeze({left:bn,top:zt,right:fn,bottom:Rn})})},ve={layout(){return re??(re=ae())},onLayout(F){typeof F=="function"&&Ie.length<8&&Ie.push(F)},objective(F){f.textContent!==F&&(re=null),f.textContent=Hn(F),f.hidden=!F},meter(F,J,ce){let K=G.get(F);if(ce===null){K==null||K.row.remove(),G.delete(F),re=null;return}if(!K){re=null;const de=Le("div",{class:"toki-meter-fill"}),Te=Le("div",{class:"toki-meter"},[Le("span",{text:Hn(J)}),Le("div",{class:"toki-meter-track"},[de])]);h.append(Te),K={row:Te,fill:de},G.set(F,K)}K.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ce))*100)}%`},counter(F,J,ce){let K=z.get(F);if(ce===null){K==null||K.row.remove(),z.delete(F),re=null;return}if(!K){re=null;const de=Le("strong"),Te=Le("div",{class:"toki-counter"},[Le("span",{text:Hn(J)}),de]);p.append(Te),K={row:Te,value:de},z.set(F,K)}K.value.textContent!==ce&&((K.value.textContent||"").length!==ce.length&&(re=null),K.value.textContent=Hn(ce))},say(F,J=4){g.textContent=Hn(F),g.hidden=!F,re=null,window.clearTimeout($),F&&($=window.setTimeout(()=>{g.hidden=!0,re=null},J*1e3))},crosshair(F){_.hidden=!F},canvas:c},Ae=()=>{var F;ve.objective("");for(const J of[...G.keys()])ve.meter(J,"",null);for(const J of[...z.keys()])ve.counter(J,"",null);ve.say(""),ve.crosshair(!1),(F=c.getContext("2d"))==null||F.clearRect(0,0,c.width,c.height)};let be=a?"preview":"title",_e=!1,Fe={title:"",reason:"",results:[],newBest:!1};const ut=(F,J)=>typeof F=="string"||typeof F=="number"?String(F).replace(/\s+/g," ").trim().slice(0,J):"",Ve={renderer:S,audio:{ctx:O,out:L},hud:ve,owns:F=>vC.has(F)&&Pn.owns(F),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(F,J){const ce=document.createElement("canvas");return ce.width=Math.max(1,Math.min(4096,Math.floor(F))),ce.height=Math.max(1,Math.min(4096,Math.floor(J))),ce},end(F){if(be!=="playing")return;be="ended",_e=!!(F!=null&&F.won),Qe.releaseAll(),vt();const J=Math.max(0,Math.floor(Ze.snapshot().score||0)),ce=(Array.isArray(F==null?void 0:F.results)?F.results:[]).slice(0,6).map(de=>({label:ut(de==null?void 0:de.label,24),value:ut(de==null?void 0:de.value,24)})).filter(de=>de.label&&de.value),K=J>r;K&&(r=J,s()),Fe={title:ut(F==null?void 0:F.title,40),reason:ut(F==null?void 0:F.reason,160),results:ce,newBest:K},Pn.gameOver(J,_e),N("ended")},store:{get:F=>i[F],set(F,J){F.length>32||Object.keys(i).length>=16&&!(F in i)||(i[F]=typeof J=="string"?J.slice(0,120):J,s())}}};if(a){const F=(o.get("preview")||"").split(",").filter(Boolean);Pn.setOwnedForPreview(F),d.hidden=!0;const J=new Zm;J.background=new Pe(1645345),J.add(new ny(14673663,2105898,1.1));const ce=new Tp(16777215,2.4);ce.position.set(3,5,4),ce.castShadow=!0,J.add(ce);const K=new Tp(10467327,1.2);K.position.set(-4,2,-3),J.add(K);const de=new xn(new Dl(1.6,48),new Jc({color:2369070,roughness:.9}));de.rotation.x=-Math.PI/2,de.receiveShadow=!0,J.add(de);const Te=n.preview?n.preview(Ve,F):new Kt,Me=new ps().setFromObject(Te),Xe=Me.getSize(new D),it=Me.getCenter(new D),tt=1.5/Math.max(Xe.x,Xe.y,Xe.z,.001),ct=new Kt;Te.position.sub(it),ct.add(Te),ct.scale.setScalar(tt),ct.position.y=Xe.y*tt/2+.02,J.add(ct);const jt=new jn(38,1,.1,50);jt.position.set(2.1,1.5,2.6),jt.lookAt(0,.7,0);const hn=()=>{const zt=e.clientWidth||1,fn=e.clientHeight||1;S.setSize(zt,fn,!1),jt.aspect=zt/fn,jt.updateProjectionMatrix()};new ResizeObserver(hn).observe(e),hn();let An=0;const bn=zt=>{l||(ct.rotation.y=zt*6e-4),S.info.reset(),S.render(J,jt),An+=1,Pn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:An,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:$u,audioPeak:0,camera:[jt.position.x,jt.position.y,jt.position.z],yaw:0,pitch:0,device:"keyboard"}),An===3&&Pn.ready(),window.requestAnimationFrame(bn)};window.requestAnimationFrame(bn);return}const nt=fC.filter(F=>typeof n.actions[F]=="string"),Qe=new mC({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{be==="playing"?Dt():be==="paused"&&et==="pause"&&It()},onTouch:()=>{gt=!0,Ee()},onStick:F=>{M.hidden=!F,F&&(M.style.left=`${F.x}px`,M.style.top=`${F.y}px`,M.firstElementChild.style.transform=`translate(${F.dx}px, ${F.dy}px)`)}});for(const F of nt){const J=Le("button",{type:"button",class:`toki-touch toki-touch-${F}`,text:Hn(n.actions[F])}),ce=K=>de=>{de.preventDefault(),Qe.setTouchAction(F,K)};J.addEventListener("pointerdown",ce(!0));for(const K of["pointerup","pointercancel","pointerleave"])J.addEventListener(K,ce(!1));x.append(J)}let $e=!1;const St=()=>{var F;if(Qe.device==="keyboard")try{const J=u.requestPointerLock();(F=J==null?void 0:J.catch)==null||F.call(J,()=>{})}catch{}},vt=()=>{document.pointerLockElement&&document.exitPointerLock(),$e=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?$e=!0:$e&&be==="playing"&&($e=!1,Dt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&be==="playing"&&Dt()}),u.addEventListener("pointerdown",F=>{window.focus(),be==="playing"&&F.pointerType==="mouse"&&St()});const Ze=n.setup(Ve),dt={};for(const F of n.options||[])dt[F.id]=((xe=F.choices[0])==null?void 0:xe.id)??"";let Zt=0,Rt=0;const Nt=()=>{Ae(),Qe.releaseAll(),Ze.start({...dt}),Zt=0,Rt=0,q=0,be="playing",N(null),O.resume(),Pn.gameplayStart(),St(),U=!1,b=0},Dt=()=>{be==="playing"&&(be="paused",Qe.releaseAll(),vt(),O.suspend(),N("pause"))},It=()=>{be==="paused"&&(be="playing",N(null),O.resume(),St())},W=()=>{Ae(),be="title",O.resume(),N("title")};Pn.onPause(()=>Dt()),Pn.onContinue(()=>{be!=="ended"||_e||!rx||!Ze.resume||(Qe.releaseAll(),Ze.resume(),be="playing",N(null),O.resume())}),window.addEventListener("keydown",F=>{F.code!=="Enter"||F.repeat||et!=="title"&&et!=="ended"&&et!=="pause"||(F.preventDefault(),et==="pause"?It():Nt())});const At=F=>{var J;F&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&F.focus({preventScroll:!0})};let et=null,gt=!1;function Ee(){const F=gt&&et===null;x.hidden===F&&(re=null,fe=!0),x.hidden=!F,E.hidden=!F}let Je="title";const De=(F,J,ce,K=!1)=>Le("button",{id:F,type:"button",class:K?"toki-button toki-primary":"toki-button",text:J,onclick:ce}),He=(F,J,ce,K)=>Le("div",{class:"toki-field"},[Le("span",{class:"toki-label",text:F}),Le("div",{class:"toki-segmented",role:"group","aria-label":F},J.map(de=>Le("button",{type:"button",class:"toki-segment","aria-pressed":String(ce()===de.id),text:de.label,onclick:()=>{K(de.id),N(et)}})))]),R=(F,J,ce,K,de,Te)=>{const Me=Le("input",{type:"range",min:J,max:ce,step:K,value:de,"aria-label":F,oninput:()=>{Te(Number(Me.value)),s()}});return Le("label",{class:"toki-field"},[Le("span",{class:"toki-label",text:F}),Me])},T=(F,J,ce)=>{const K=Le("input",{type:"checkbox","aria-label":F,oninput:()=>{ce(K.checked),s()}});return K.checked=J,Le("label",{class:"toki-field toki-toggle"},[Le("span",{class:"toki-label",text:F}),K])},j=()=>p0.length>0&&Pn.hasStore()?De("toki-store","Store",()=>Pn.openStore()):null;function N(F){if(et=F,Ee(),w.hidden=F===null,w.dataset.screen=F??"",d.hidden=be!=="playing"&&be!=="paused",re=null,F===null){w.replaceChildren(),At(u);return}let J;if(F==="title")J=Le("div",{class:"toki-panel toki-title"},[Le("h1",{text:Hn(n.title)}),Le("p",{class:"toki-tagline",text:Hn(n.tagline)}),Le("p",{class:"toki-briefing",text:Hn(n.briefing)}),...(n.options||[]).map(ce=>He(Hn(ce.label),ce.choices.map(K=>({id:K.id,label:Hn(K.label)})),()=>dt[ce.id],K=>{dt[ce.id]=K})),Le("div",{class:"toki-row"},[De("toki-play","Play",Nt,!0),j(),De("toki-settings","Settings",()=>{Je="title",N("settings")}),De("toki-controls","Controls",()=>{Je="title",N("controls")})])]);else if(F==="pause")J=Le("div",{class:"toki-panel"},[Le("h2",{text:"Paused"}),Le("div",{class:"toki-column"},[De("toki-resume","Resume",It,!0),j(),De("toki-settings","Settings",()=>{Je="pause",N("settings")}),De("toki-controls","Controls",()=>{Je="pause",N("controls")}),De("toki-restart","Restart",Nt),De("toki-title","Quit to title",W)])]);else if(F==="ended"){const ce=Math.max(0,Math.floor(Ze.snapshot().score||0)),K=de=>de.toLocaleString("en-US");J=Le("div",{class:`toki-panel toki-ended ${_e?"toki-won":"toki-lost"}`},[Le("p",{class:"toki-tagline",text:_e?"Run complete":"Run over"}),Le("h2",{text:Hn(Fe.title)||(_e?"You made it":"Not this time")}),Fe.reason?Le("p",{class:"toki-briefing",text:Hn(Fe.reason)}):null,Le("div",{class:"toki-scoreline"},[Le("div",{class:"toki-score"},[Le("span",{class:"toki-label",text:"Score"}),Le("strong",{text:K(ce)})]),Le("div",{class:"toki-score toki-best"},[Le("span",{class:"toki-label",text:Fe.newBest?"New best":"Best"}),Le("strong",{text:K(Math.max(r,ce))})])]),Fe.results.length?Le("dl",{class:"toki-results"},Fe.results.flatMap(de=>[Le("dt",{text:Hn(de.label)}),Le("dd",{text:Hn(de.value)})])):null,Le("div",{class:"toki-row"},[De("toki-again","Play again",Nt,!0),!_e&&rx&&Ze.resume&&Pn.hasContinue()?De("toki-continue","Continue",()=>Pn.offerContinue()):null,j(),De("toki-title","Title",W)])])}else if(F==="settings")J=Le("div",{class:"toki-panel"},[Le("h2",{text:"Settings"}),R("Volume",0,1,.05,t.volume,ce=>{t.volume=ce,L.gain.value=ce}),R("Look sensitivity",.2,3,.1,t.sensitivity,ce=>{t.sensitivity=ce}),T("Invert look up and down",t.invertY,ce=>{t.invertY=ce}),He("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ce=>{t.quality=ce,S.shadowMap.enabled=ce!=="low",P=1,U=!1,b=0,X(),s()}),T("Reduce motion",t.reducedMotion,ce=>{t.reducedMotion=ce}),Le("div",{class:"toki-row"},[De("toki-back","Back",()=>N(Je),!0)])]);else{const ce=[["Move",tx[0][1],"Left stick"],["Look",tx[1][1],"Right stick"],...nt.map(K=>[n.actions[K],nx[K].keyboard,nx[K].controller]),["Pause","Esc or P","Start"]];J=Le("div",{class:"toki-panel"},[Le("h2",{text:"Controls"}),Le("table",{class:"toki-table"},[Le("thead",{},[Le("tr",{},[Le("th",{text:""}),Le("th",{text:"Keyboard and mouse"}),Le("th",{text:"Controller"})])]),Le("tbody",{},ce.map(([K,de,Te])=>Le("tr",{},[Le("th",{text:K}),Le("td",{text:de}),Le("td",{text:Te})])))]),Le("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Le("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Le("div",{class:"toki-row"},[De("toki-back","Back",()=>N(Je),!0)])])}w.replaceChildren(J),w.scrollTop=0,At(J.querySelector(".toki-primary"))}const k=()=>{var ce;const F=e.clientWidth||1,J=e.clientHeight||1;X(),S.setSize(F,J,!1),Ze.camera.aspect=F/J,Ze.camera.updateProjectionMatrix(),c.width=F,c.height=J,re=null,fe=!0,(ce=Ze.resize)==null||ce.call(Ze,F,J)};new ResizeObserver(k).observe(e),k();const ee=new D,le=new D;let B=$u;const V=()=>{const F=Ze.scene,J={...$u,environment:F.environment!==null,fog:F.fog!==null,post:typeof Ze.render=="function"};return F.traverseVisible(ce=>{if(ce instanceof _h){J.lights+=1,ce.castShadow&&(J.shadowLights+=1);return}if(!(ce instanceof xn))return;J.meshes+=1,ce.castShadow&&(J.casters+=1);const K=Array.isArray(ce.material)?ce.material[0]:ce.material;K&&(K instanceof Jc?(J.lit+=1,(K.map||K.bumpMap||K.normalMap||K.roughnessMap)&&(J.textured+=1),(K.bumpMap||K.normalMap)&&(J.relief+=1),(J.environment||K.envMap)&&(J.reflecting+=1)):K instanceof YE||K instanceof XE||K instanceof dv?(J.lit+=1,(K.map||K.bumpMap||K.normalMap)&&(J.textured+=1),(K.bumpMap||K.normalMap)&&(J.relief+=1),!(K instanceof dv)&&K.envMap&&(J.reflecting+=1)):K instanceof Qm?J.unlit+=1:J.custom+=1)}),J},ue=[];let C=performance.now(),te=0,Z=0;const pe=F=>{var it;const J=(F-C)/1e3;C=F;const ce=Math.min(Math.max(J,0),1/20);if(Z+=1,fe){fe=!1;const tt=ve.layout();for(const ct of Ie)ct(tt)}be==="playing"?(Qe.beginFrame(ce),Ze.update(ce,Qe),Zt+=1,Rt+=ce):(be==="title"||be==="ended")&&((it=Ze.idle)==null||it.call(Ze,ce)),S.info.reset(),Ze.render?Ze.render(S):S.render(Ze.scene,Ze.camera);const K=J>.25;be!=="paused"&&!K&&(ue.push(J),ue.length>90&&ue.shift());const de=ue.reduce((tt,ct)=>tt+ct,0)/Math.max(1,ue.length),Te=de>0?1/de:0;if(Z%6===0&&O.state==="running"){Y.getFloatTimeDomainData(se);let tt=0;for(let ct=0;ct<se.length;ct+=1)tt+=se[ct]*se[ct];q=Math.max(q,Math.sqrt(tt/se.length))}if(K)te=0;else if(be!=="paused"&&ue.length>=45&&!U){if(b>0)Te<b*1.1&&(U=!0,P=1,X(),ue.length=0),b=0,te=0;else if(te=Te<50?te+J:0,te>1.5&&P>.5){const tt=P===1;tt&&(b=Te),P=Math.max(.5,P*(tt?.7:.85)),X(),te=0,ue.length=0}}(Z===2||Z%60===0)&&(B=V());const Me=Ze.snapshot();Ze.camera.getWorldPosition(le),Ze.camera.getWorldDirection(ee);const Xe={phase:be,score:Math.max(0,Math.floor(Me.score||0)),progress:Math.min(1,Math.max(0,Me.progress||0)),health:Math.min(1,Math.max(0,Me.health??1)),stats:Me.stats||{},tick:Zt,runSeconds:Rt,fps:Te,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:B,audioPeak:q,camera:[le.x,le.y,le.z],yaw:Math.atan2(ee.x,ee.z),pitch:Math.asin(Math.max(-1,Math.min(1,ee.y))),device:Qe.device};Pn.report(Xe),Z===2&&Pn.ready(),window.requestAnimationFrame(pe)};N("title"),window.requestAnimationFrame(pe)}function MC(){const n=Fa.useRef(null),e=Fa.useRef(!1);return Fa.useEffect(()=>{e.current||!n.current||(e.current=!0,yC(hC,n.current))},[]),gx.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}y1(document.getElementById("root")).render(gx.jsx(MC,{}));
