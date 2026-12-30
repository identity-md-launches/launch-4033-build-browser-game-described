(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var gx={exports:{}},th={},vx={exports:{}},gt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Il=Symbol.for("react.element"),Uy=Symbol.for("react.portal"),Fy=Symbol.for("react.fragment"),Oy=Symbol.for("react.strict_mode"),zy=Symbol.for("react.profiler"),ky=Symbol.for("react.provider"),By=Symbol.for("react.context"),Hy=Symbol.for("react.forward_ref"),Gy=Symbol.for("react.suspense"),Vy=Symbol.for("react.memo"),Wy=Symbol.for("react.lazy"),Lm=Symbol.iterator;function Xy(n){return n===null||typeof n!="object"?null:(n=Lm&&n[Lm]||n["@@iterator"],typeof n=="function"?n:null)}var xx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_x=Object.assign,yx={};function ta(n,e,t){this.props=n,this.context=e,this.refs=yx,this.updater=t||xx}ta.prototype.isReactComponent={};ta.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ta.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Mx(){}Mx.prototype=ta.prototype;function Kp(n,e,t){this.props=n,this.context=e,this.refs=yx,this.updater=t||xx}var Zp=Kp.prototype=new Mx;Zp.constructor=Kp;_x(Zp,ta.prototype);Zp.isPureReactComponent=!0;var Nm=Array.isArray,Sx=Object.prototype.hasOwnProperty,Jp={current:null},wx={key:!0,ref:!0,__self:!0,__source:!0};function Ex(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Sx.call(e,i)&&!wx.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Il,type:n,key:s,ref:o,props:r,_owner:Jp.current}}function Yy(n,e){return{$$typeof:Il,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Qp(n){return typeof n=="object"&&n!==null&&n.$$typeof===Il}function qy(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Dm=/\/+/g;function Ah(n,e){return typeof n=="object"&&n!==null&&n.key!=null?qy(""+n.key):e.toString(36)}function Ku(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Il:case Uy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Ah(o,0):i,Nm(r)?(t="",n!=null&&(t=n.replace(Dm,"$&/")+"/"),Ku(r,e,t,"",function(u){return u})):r!=null&&(Qp(r)&&(r=Yy(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Dm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Nm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Ah(s,a);o+=Ku(s,e,t,l,r)}else if(l=Xy(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Ah(s,a++),o+=Ku(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Vl(n,e,t){if(n==null)return n;var i=[],r=0;return Ku(n,i,"","",function(s){return e.call(t,s,r++)}),i}function $y(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var ti={current:null},Zu={transition:null},Ky={ReactCurrentDispatcher:ti,ReactCurrentBatchConfig:Zu,ReactCurrentOwner:Jp};function Tx(){throw Error("act(...) is not supported in production builds of React.")}gt.Children={map:Vl,forEach:function(n,e,t){Vl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Vl(n,function(){e++}),e},toArray:function(n){return Vl(n,function(e){return e})||[]},only:function(n){if(!Qp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};gt.Component=ta;gt.Fragment=Fy;gt.Profiler=zy;gt.PureComponent=Kp;gt.StrictMode=Oy;gt.Suspense=Gy;gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ky;gt.act=Tx;gt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=_x({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Jp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Sx.call(e,l)&&!wx.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Il,type:n.type,key:r,ref:s,props:i,_owner:o}};gt.createContext=function(n){return n={$$typeof:By,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:ky,_context:n},n.Consumer=n};gt.createElement=Ex;gt.createFactory=function(n){var e=Ex.bind(null,n);return e.type=n,e};gt.createRef=function(){return{current:null}};gt.forwardRef=function(n){return{$$typeof:Hy,render:n}};gt.isValidElement=Qp;gt.lazy=function(n){return{$$typeof:Wy,_payload:{_status:-1,_result:n},_init:$y}};gt.memo=function(n,e){return{$$typeof:Vy,type:n,compare:e===void 0?null:e}};gt.startTransition=function(n){var e=Zu.transition;Zu.transition={};try{n()}finally{Zu.transition=e}};gt.unstable_act=Tx;gt.useCallback=function(n,e){return ti.current.useCallback(n,e)};gt.useContext=function(n){return ti.current.useContext(n)};gt.useDebugValue=function(){};gt.useDeferredValue=function(n){return ti.current.useDeferredValue(n)};gt.useEffect=function(n,e){return ti.current.useEffect(n,e)};gt.useId=function(){return ti.current.useId()};gt.useImperativeHandle=function(n,e,t){return ti.current.useImperativeHandle(n,e,t)};gt.useInsertionEffect=function(n,e){return ti.current.useInsertionEffect(n,e)};gt.useLayoutEffect=function(n,e){return ti.current.useLayoutEffect(n,e)};gt.useMemo=function(n,e){return ti.current.useMemo(n,e)};gt.useReducer=function(n,e,t){return ti.current.useReducer(n,e,t)};gt.useRef=function(n){return ti.current.useRef(n)};gt.useState=function(n){return ti.current.useState(n)};gt.useSyncExternalStore=function(n,e,t){return ti.current.useSyncExternalStore(n,e,t)};gt.useTransition=function(){return ti.current.useTransition()};gt.version="18.3.1";vx.exports=gt;var Ha=vx.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zy=Ha,Jy=Symbol.for("react.element"),Qy=Symbol.for("react.fragment"),jy=Object.prototype.hasOwnProperty,eM=Zy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,tM={key:!0,ref:!0,__self:!0,__source:!0};function Ax(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)jy.call(e,i)&&!tM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Jy,type:n,key:s,ref:o,props:r,_owner:eM.current}}th.Fragment=Qy;th.jsx=Ax;th.jsxs=Ax;gx.exports=th;var bx=gx.exports;const Ju={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},nM="arcade-sdk",iM="arcade-host",Cx=2,Yf=/^[a-z][a-z0-9-]{1,23}$/,Rx=4096;let Qu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Ju,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Im=!1,qf=new Set,$f="",Kf=null,Ga=!1,Zf=null,Na=!1,ju="",Da=null;function Ps(n){window.parent!==window&&window.parent.postMessage({ns:nM,v:Cx,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==iM||e.v!==Cx||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(qf=new Set(e.owned.filter(t=>typeof t=="string"&&Yf.test(t))),typeof e.saved=="string"&&e.saved.length<=Rx&&($f=e.saved),Na=e.store===!0,ju=typeof e.coin=="string"&&Yf.test(e.coin)?e.coin:"",Da==null||Da(),Da=null):e.type==="continue"&&Ga&&Kf?(Ga=!1,Kf()):e.type==="pause"&&Zf&&Zf())});function rM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Da=()=>{window.clearTimeout(t),e()},Ps({type:"hello"})})}const Dn={ready(){Im||(Im=!0,Ps({type:"ready"}))},gameplayStart(){Ga=!1,Ps({type:"gameplayStart"})},gameOver(n,e){Ga=!e,Ps({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Qu=n},owns(n){return qf.has(n)},setOwnedForPreview(n){qf=new Set(n.filter(e=>Yf.test(e)))},onContinue(n){Kf=n},onPause(n){Zf=n},hasStore(){return Na},hasContinue(){return Na&&ju!==""},openStore(){Na&&Ps({type:"store"})},offerContinue(){Na&&ju&&Ga&&Ps({type:"store",item:ju})},loadSaved(){return $f},save(n){n.length>Rx||($f=n,Ps({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Qu,stats:{...Qu.stats},camera:[...Qu.camera]}),writable:!1,configurable:!1});var Px={exports:{}},wi={},Lx={exports:{}},Nx={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(K,N){var F=K.length;K.push(N);e:for(;0<F;){var B=F-1>>>1,se=K[B];if(0<r(se,N))K[B]=N,K[F]=se,F=B;else break e}}function t(K){return K.length===0?null:K[0]}function i(K){if(K.length===0)return null;var N=K[0],F=K.pop();if(F!==N){K[0]=F;e:for(var B=0,se=K.length,xe=se>>>1;B<xe;){var J=2*(B+1)-1,de=K[J],ge=J+1,Me=K[ge];if(0>r(de,F))ge<se&&0>r(Me,de)?(K[B]=Me,K[ge]=F,B=ge):(K[B]=de,K[J]=F,B=J);else if(ge<se&&0>r(Me,F))K[B]=Me,K[ge]=F,B=ge;else break e}}return N}function r(K,N){var F=K.sortIndex-N.sortIndex;return F!==0?F:K.id-N.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,d=null,h=3,p=!1,g=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(K){for(var N=t(u);N!==null;){if(N.callback===null)i(u);else if(N.startTime<=K)i(u),N.sortIndex=N.expirationTime,e(l,N);else break;N=t(u)}}function y(K){if(M=!1,_(K),!g)if(t(l)!==null)g=!0,le(E);else{var N=t(u);N!==null&&j(y,N.startTime-K)}}function E(K,N){g=!1,M&&(M=!1,f(w),w=-1),p=!0;var F=h;try{for(_(N),d=t(l);d!==null&&(!(d.expirationTime>N)||K&&!U());){var B=d.callback;if(typeof B=="function"){d.callback=null,h=d.priorityLevel;var se=B(d.expirationTime<=N);N=n.unstable_now(),typeof se=="function"?d.callback=se:d===t(l)&&i(l),_(N)}else i(l);d=t(l)}if(d!==null)var xe=!0;else{var J=t(u);J!==null&&j(y,J.startTime-N),xe=!1}return xe}finally{d=null,h=F,p=!1}}var S=!1,x=null,w=-1,P=5,C=-1;function U(){return!(n.unstable_now()-C<P)}function H(){if(x!==null){var K=n.unstable_now();C=K;var N=!0;try{N=x(!0,K)}finally{N?Z():(S=!1,x=null)}}else S=!1}var Z;if(typeof m=="function")Z=function(){m(H)};else if(typeof MessageChannel<"u"){var O=new MessageChannel,ee=O.port2;O.port1.onmessage=H,Z=function(){ee.postMessage(null)}}else Z=function(){v(H,0)};function le(K){x=K,S||(S=!0,Z())}function j(K,N){w=v(function(){K(n.unstable_now())},N)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(K){K.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,le(E))},n.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<K?Math.floor(1e3/K):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(K){switch(h){case 1:case 2:case 3:var N=3;break;default:N=h}var F=h;h=N;try{return K()}finally{h=F}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(K,N){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var F=h;h=K;try{return N()}finally{h=F}},n.unstable_scheduleCallback=function(K,N,F){var B=n.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?B+F:B):F=B,K){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=F+se,K={id:c++,callback:N,priorityLevel:K,startTime:F,expirationTime:se,sortIndex:-1},F>B?(K.sortIndex=F,e(u,K),t(l)===null&&K===t(u)&&(M?(f(w),w=-1):M=!0,j(y,F-B))):(K.sortIndex=se,e(l,K),g||p||(g=!0,le(E))),K},n.unstable_shouldYield=U,n.unstable_wrapCallback=function(K){var N=h;return function(){var F=h;h=N;try{return K.apply(this,arguments)}finally{h=F}}}})(Nx);Lx.exports=Nx;var sM=Lx.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oM=Ha,Si=sM;function be(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Dx=new Set,sl={};function Js(n,e){Ho(n,e),Ho(n+"Capture",e)}function Ho(n,e){for(sl[n]=e,n=0;n<e.length;n++)Dx.add(e[n])}var Nr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Jf=Object.prototype.hasOwnProperty,aM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Um={},Fm={};function lM(n){return Jf.call(Fm,n)?!0:Jf.call(Um,n)?!1:aM.test(n)?Fm[n]=!0:(Um[n]=!0,!1)}function uM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function cM(n,e,t,i){if(e===null||typeof e>"u"||uM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function ni(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Ln={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Ln[n]=new ni(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Ln[e]=new ni(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Ln[n]=new ni(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Ln[n]=new ni(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Ln[n]=new ni(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Ln[n]=new ni(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Ln[n]=new ni(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Ln[n]=new ni(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Ln[n]=new ni(n,5,!1,n.toLowerCase(),null,!1,!1)});var jp=/[\-:]([a-z])/g;function e0(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(jp,e0);Ln[e]=new ni(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(jp,e0);Ln[e]=new ni(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(jp,e0);Ln[e]=new ni(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Ln[n]=new ni(n,1,!1,n.toLowerCase(),null,!1,!1)});Ln.xlinkHref=new ni("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Ln[n]=new ni(n,1,!1,n.toLowerCase(),null,!0,!0)});function t0(n,e,t,i){var r=Ln.hasOwnProperty(e)?Ln[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(cM(e,t,r,i)&&(t=null),i||r===null?lM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Or=oM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Wl=Symbol.for("react.element"),Mo=Symbol.for("react.portal"),So=Symbol.for("react.fragment"),n0=Symbol.for("react.strict_mode"),Qf=Symbol.for("react.profiler"),Ix=Symbol.for("react.provider"),Ux=Symbol.for("react.context"),i0=Symbol.for("react.forward_ref"),jf=Symbol.for("react.suspense"),ed=Symbol.for("react.suspense_list"),r0=Symbol.for("react.memo"),qr=Symbol.for("react.lazy"),Fx=Symbol.for("react.offscreen"),Om=Symbol.iterator;function ha(n){return n===null||typeof n!="object"?null:(n=Om&&n[Om]||n["@@iterator"],typeof n=="function"?n:null)}var Qt=Object.assign,bh;function Ia(n){if(bh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);bh=e&&e[1]||""}return`
`+bh+n}var Ch=!1;function Rh(n,e){if(!n||Ch)return"";Ch=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Ch=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Ia(n):""}function hM(n){switch(n.tag){case 5:return Ia(n.type);case 16:return Ia("Lazy");case 13:return Ia("Suspense");case 19:return Ia("SuspenseList");case 0:case 2:case 15:return n=Rh(n.type,!1),n;case 11:return n=Rh(n.type.render,!1),n;case 1:return n=Rh(n.type,!0),n;default:return""}}function td(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case So:return"Fragment";case Mo:return"Portal";case Qf:return"Profiler";case n0:return"StrictMode";case jf:return"Suspense";case ed:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Ux:return(n.displayName||"Context")+".Consumer";case Ix:return(n._context.displayName||"Context")+".Provider";case i0:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case r0:return e=n.displayName||null,e!==null?e:td(n.type)||"Memo";case qr:e=n._payload,n=n._init;try{return td(n(e))}catch{}}return null}function fM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return td(e);case 8:return e===n0?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function fs(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ox(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function dM(n){var e=Ox(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Xl(n){n._valueTracker||(n._valueTracker=dM(n))}function zx(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Ox(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Mc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function nd(n,e){var t=e.checked;return Qt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function zm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=fs(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function kx(n,e){e=e.checked,e!=null&&t0(n,"checked",e,!1)}function id(n,e){kx(n,e);var t=fs(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?rd(n,e.type,t):e.hasOwnProperty("defaultValue")&&rd(n,e.type,fs(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function km(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function rd(n,e,t){(e!=="number"||Mc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Ua=Array.isArray;function Do(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+fs(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function sd(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(be(91));return Qt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Bm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(be(92));if(Ua(t)){if(1<t.length)throw Error(be(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:fs(t)}}function Bx(n,e){var t=fs(e.value),i=fs(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Hm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Hx(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function od(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Hx(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Yl,Gx=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Yl=Yl||document.createElement("div"),Yl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Yl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function ol(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Va={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},pM=["Webkit","ms","Moz","O"];Object.keys(Va).forEach(function(n){pM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Va[e]=Va[n]})});function Vx(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Va.hasOwnProperty(n)&&Va[n]?(""+e).trim():e+"px"}function Wx(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Vx(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var mM=Qt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ad(n,e){if(e){if(mM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(be(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(be(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(be(61))}if(e.style!=null&&typeof e.style!="object")throw Error(be(62))}}function ld(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ud=null;function s0(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var cd=null,Io=null,Uo=null;function Gm(n){if(n=Ol(n)){if(typeof cd!="function")throw Error(be(280));var e=n.stateNode;e&&(e=oh(e),cd(n.stateNode,n.type,e))}}function Xx(n){Io?Uo?Uo.push(n):Uo=[n]:Io=n}function Yx(){if(Io){var n=Io,e=Uo;if(Uo=Io=null,Gm(n),e)for(n=0;n<e.length;n++)Gm(e[n])}}function qx(n,e){return n(e)}function $x(){}var Ph=!1;function Kx(n,e,t){if(Ph)return n(e,t);Ph=!0;try{return qx(n,e,t)}finally{Ph=!1,(Io!==null||Uo!==null)&&($x(),Yx())}}function al(n,e){var t=n.stateNode;if(t===null)return null;var i=oh(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(be(231,e,typeof t));return t}var hd=!1;if(Nr)try{var fa={};Object.defineProperty(fa,"passive",{get:function(){hd=!0}}),window.addEventListener("test",fa,fa),window.removeEventListener("test",fa,fa)}catch{hd=!1}function gM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Wa=!1,Sc=null,wc=!1,fd=null,vM={onError:function(n){Wa=!0,Sc=n}};function xM(n,e,t,i,r,s,o,a,l){Wa=!1,Sc=null,gM.apply(vM,arguments)}function _M(n,e,t,i,r,s,o,a,l){if(xM.apply(this,arguments),Wa){if(Wa){var u=Sc;Wa=!1,Sc=null}else throw Error(be(198));wc||(wc=!0,fd=u)}}function Qs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Zx(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Vm(n){if(Qs(n)!==n)throw Error(be(188))}function yM(n){var e=n.alternate;if(!e){if(e=Qs(n),e===null)throw Error(be(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Vm(r),n;if(s===i)return Vm(r),e;s=s.sibling}throw Error(be(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(be(189))}}if(t.alternate!==i)throw Error(be(190))}if(t.tag!==3)throw Error(be(188));return t.stateNode.current===t?n:e}function Jx(n){return n=yM(n),n!==null?Qx(n):null}function Qx(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Qx(n);if(e!==null)return e;n=n.sibling}return null}var jx=Si.unstable_scheduleCallback,Wm=Si.unstable_cancelCallback,MM=Si.unstable_shouldYield,SM=Si.unstable_requestPaint,sn=Si.unstable_now,wM=Si.unstable_getCurrentPriorityLevel,o0=Si.unstable_ImmediatePriority,e1=Si.unstable_UserBlockingPriority,Ec=Si.unstable_NormalPriority,EM=Si.unstable_LowPriority,t1=Si.unstable_IdlePriority,nh=null,ar=null;function TM(n){if(ar&&typeof ar.onCommitFiberRoot=="function")try{ar.onCommitFiberRoot(nh,n,void 0,(n.current.flags&128)===128)}catch{}}var Yi=Math.clz32?Math.clz32:CM,AM=Math.log,bM=Math.LN2;function CM(n){return n>>>=0,n===0?32:31-(AM(n)/bM|0)|0}var ql=64,$l=4194304;function Fa(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Tc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Fa(a):(s&=o,s!==0&&(i=Fa(s)))}else o=t&~r,o!==0?i=Fa(o):s!==0&&(i=Fa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Yi(e),r=1<<t,i|=n[t],e&=~r;return i}function RM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function PM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Yi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=RM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function dd(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function n1(){var n=ql;return ql<<=1,!(ql&4194240)&&(ql=64),n}function Lh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Ul(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Yi(e),n[e]=t}function LM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Yi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function a0(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Yi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var It=0;function i1(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var r1,l0,s1,o1,a1,pd=!1,Kl=[],rs=null,ss=null,os=null,ll=new Map,ul=new Map,Jr=[],NM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xm(n,e){switch(n){case"focusin":case"focusout":rs=null;break;case"dragenter":case"dragleave":ss=null;break;case"mouseover":case"mouseout":os=null;break;case"pointerover":case"pointerout":ll.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ul.delete(e.pointerId)}}function da(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ol(e),e!==null&&l0(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function DM(n,e,t,i,r){switch(e){case"focusin":return rs=da(rs,n,e,t,i,r),!0;case"dragenter":return ss=da(ss,n,e,t,i,r),!0;case"mouseover":return os=da(os,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ll.set(s,da(ll.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ul.set(s,da(ul.get(s)||null,n,e,t,i,r)),!0}return!1}function l1(n){var e=Ds(n.target);if(e!==null){var t=Qs(e);if(t!==null){if(e=t.tag,e===13){if(e=Zx(t),e!==null){n.blockedOn=e,a1(n.priority,function(){s1(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ec(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=md(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);ud=i,t.target.dispatchEvent(i),ud=null}else return e=Ol(t),e!==null&&l0(e),n.blockedOn=t,!1;e.shift()}return!0}function Ym(n,e,t){ec(n)&&t.delete(e)}function IM(){pd=!1,rs!==null&&ec(rs)&&(rs=null),ss!==null&&ec(ss)&&(ss=null),os!==null&&ec(os)&&(os=null),ll.forEach(Ym),ul.forEach(Ym)}function pa(n,e){n.blockedOn===e&&(n.blockedOn=null,pd||(pd=!0,Si.unstable_scheduleCallback(Si.unstable_NormalPriority,IM)))}function cl(n){function e(r){return pa(r,n)}if(0<Kl.length){pa(Kl[0],n);for(var t=1;t<Kl.length;t++){var i=Kl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(rs!==null&&pa(rs,n),ss!==null&&pa(ss,n),os!==null&&pa(os,n),ll.forEach(e),ul.forEach(e),t=0;t<Jr.length;t++)i=Jr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Jr.length&&(t=Jr[0],t.blockedOn===null);)l1(t),t.blockedOn===null&&Jr.shift()}var Fo=Or.ReactCurrentBatchConfig,Ac=!0;function UM(n,e,t,i){var r=It,s=Fo.transition;Fo.transition=null;try{It=1,u0(n,e,t,i)}finally{It=r,Fo.transition=s}}function FM(n,e,t,i){var r=It,s=Fo.transition;Fo.transition=null;try{It=4,u0(n,e,t,i)}finally{It=r,Fo.transition=s}}function u0(n,e,t,i){if(Ac){var r=md(n,e,t,i);if(r===null)Hh(n,e,i,bc,t),Xm(n,i);else if(DM(r,n,e,t,i))i.stopPropagation();else if(Xm(n,i),e&4&&-1<NM.indexOf(n)){for(;r!==null;){var s=Ol(r);if(s!==null&&r1(s),s=md(n,e,t,i),s===null&&Hh(n,e,i,bc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Hh(n,e,i,null,t)}}var bc=null;function md(n,e,t,i){if(bc=null,n=s0(i),n=Ds(n),n!==null)if(e=Qs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Zx(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return bc=n,null}function u1(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(wM()){case o0:return 1;case e1:return 4;case Ec:case EM:return 16;case t1:return 536870912;default:return 16}default:return 16}}var ts=null,c0=null,tc=null;function c1(){if(tc)return tc;var n,e=c0,t=e.length,i,r="value"in ts?ts.value:ts.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return tc=r.slice(n,1<i?1-i:void 0)}function nc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Zl(){return!0}function qm(){return!1}function Ei(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Zl:qm,this.isPropagationStopped=qm,this}return Qt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Zl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Zl)},persist:function(){},isPersistent:Zl}),e}var na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},h0=Ei(na),Fl=Qt({},na,{view:0,detail:0}),OM=Ei(Fl),Nh,Dh,ma,ih=Qt({},Fl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:f0,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ma&&(ma&&n.type==="mousemove"?(Nh=n.screenX-ma.screenX,Dh=n.screenY-ma.screenY):Dh=Nh=0,ma=n),Nh)},movementY:function(n){return"movementY"in n?n.movementY:Dh}}),$m=Ei(ih),zM=Qt({},ih,{dataTransfer:0}),kM=Ei(zM),BM=Qt({},Fl,{relatedTarget:0}),Ih=Ei(BM),HM=Qt({},na,{animationName:0,elapsedTime:0,pseudoElement:0}),GM=Ei(HM),VM=Qt({},na,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),WM=Ei(VM),XM=Qt({},na,{data:0}),Km=Ei(XM),YM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$M={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function KM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=$M[n])?!!e[n]:!1}function f0(){return KM}var ZM=Qt({},Fl,{key:function(n){if(n.key){var e=YM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=nc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?qM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:f0,charCode:function(n){return n.type==="keypress"?nc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?nc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),JM=Ei(ZM),QM=Qt({},ih,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zm=Ei(QM),jM=Qt({},Fl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:f0}),eS=Ei(jM),tS=Qt({},na,{propertyName:0,elapsedTime:0,pseudoElement:0}),nS=Ei(tS),iS=Qt({},ih,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),rS=Ei(iS),sS=[9,13,27,32],d0=Nr&&"CompositionEvent"in window,Xa=null;Nr&&"documentMode"in document&&(Xa=document.documentMode);var oS=Nr&&"TextEvent"in window&&!Xa,h1=Nr&&(!d0||Xa&&8<Xa&&11>=Xa),Jm=" ",Qm=!1;function f1(n,e){switch(n){case"keyup":return sS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function d1(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var wo=!1;function aS(n,e){switch(n){case"compositionend":return d1(e);case"keypress":return e.which!==32?null:(Qm=!0,Jm);case"textInput":return n=e.data,n===Jm&&Qm?null:n;default:return null}}function lS(n,e){if(wo)return n==="compositionend"||!d0&&f1(n,e)?(n=c1(),tc=c0=ts=null,wo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return h1&&e.locale!=="ko"?null:e.data;default:return null}}var uS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!uS[n.type]:e==="textarea"}function p1(n,e,t,i){Xx(i),e=Cc(e,"onChange"),0<e.length&&(t=new h0("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ya=null,hl=null;function cS(n){T1(n,0)}function rh(n){var e=Ao(n);if(zx(e))return n}function hS(n,e){if(n==="change")return e}var m1=!1;if(Nr){var Uh;if(Nr){var Fh="oninput"in document;if(!Fh){var eg=document.createElement("div");eg.setAttribute("oninput","return;"),Fh=typeof eg.oninput=="function"}Uh=Fh}else Uh=!1;m1=Uh&&(!document.documentMode||9<document.documentMode)}function tg(){Ya&&(Ya.detachEvent("onpropertychange",g1),hl=Ya=null)}function g1(n){if(n.propertyName==="value"&&rh(hl)){var e=[];p1(e,hl,n,s0(n)),Kx(cS,e)}}function fS(n,e,t){n==="focusin"?(tg(),Ya=e,hl=t,Ya.attachEvent("onpropertychange",g1)):n==="focusout"&&tg()}function dS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return rh(hl)}function pS(n,e){if(n==="click")return rh(e)}function mS(n,e){if(n==="input"||n==="change")return rh(e)}function gS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ki=typeof Object.is=="function"?Object.is:gS;function fl(n,e){if(Ki(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Jf.call(e,r)||!Ki(n[r],e[r]))return!1}return!0}function ng(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function ig(n,e){var t=ng(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=ng(t)}}function v1(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?v1(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function x1(){for(var n=window,e=Mc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Mc(n.document)}return e}function p0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function vS(n){var e=x1(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&v1(t.ownerDocument.documentElement,t)){if(i!==null&&p0(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=ig(t,s);var o=ig(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var xS=Nr&&"documentMode"in document&&11>=document.documentMode,Eo=null,gd=null,qa=null,vd=!1;function rg(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;vd||Eo==null||Eo!==Mc(i)||(i=Eo,"selectionStart"in i&&p0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),qa&&fl(qa,i)||(qa=i,i=Cc(gd,"onSelect"),0<i.length&&(e=new h0("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Eo)))}function Jl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var To={animationend:Jl("Animation","AnimationEnd"),animationiteration:Jl("Animation","AnimationIteration"),animationstart:Jl("Animation","AnimationStart"),transitionend:Jl("Transition","TransitionEnd")},Oh={},_1={};Nr&&(_1=document.createElement("div").style,"AnimationEvent"in window||(delete To.animationend.animation,delete To.animationiteration.animation,delete To.animationstart.animation),"TransitionEvent"in window||delete To.transitionend.transition);function sh(n){if(Oh[n])return Oh[n];if(!To[n])return n;var e=To[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in _1)return Oh[n]=e[t];return n}var y1=sh("animationend"),M1=sh("animationiteration"),S1=sh("animationstart"),w1=sh("transitionend"),E1=new Map,sg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function vs(n,e){E1.set(n,e),Js(e,[n])}for(var zh=0;zh<sg.length;zh++){var kh=sg[zh],_S=kh.toLowerCase(),yS=kh[0].toUpperCase()+kh.slice(1);vs(_S,"on"+yS)}vs(y1,"onAnimationEnd");vs(M1,"onAnimationIteration");vs(S1,"onAnimationStart");vs("dblclick","onDoubleClick");vs("focusin","onFocus");vs("focusout","onBlur");vs(w1,"onTransitionEnd");Ho("onMouseEnter",["mouseout","mouseover"]);Ho("onMouseLeave",["mouseout","mouseover"]);Ho("onPointerEnter",["pointerout","pointerover"]);Ho("onPointerLeave",["pointerout","pointerover"]);Js("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Js("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Js("onBeforeInput",["compositionend","keypress","textInput","paste"]);Js("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Js("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Js("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),MS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Oa));function og(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,_M(i,e,void 0,n),n.currentTarget=null}function T1(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;og(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;og(r,a,u),s=l}}}if(wc)throw n=fd,wc=!1,fd=null,n}function Gt(n,e){var t=e[Sd];t===void 0&&(t=e[Sd]=new Set);var i=n+"__bubble";t.has(i)||(A1(e,n,2,!1),t.add(i))}function Bh(n,e,t){var i=0;e&&(i|=4),A1(t,n,i,e)}var Ql="_reactListening"+Math.random().toString(36).slice(2);function dl(n){if(!n[Ql]){n[Ql]=!0,Dx.forEach(function(t){t!=="selectionchange"&&(MS.has(t)||Bh(t,!1,n),Bh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Ql]||(e[Ql]=!0,Bh("selectionchange",!1,e))}}function A1(n,e,t,i){switch(u1(e)){case 1:var r=UM;break;case 4:r=FM;break;default:r=u0}t=r.bind(null,e,t,n),r=void 0,!hd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Hh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Ds(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Kx(function(){var u=s,c=s0(t),d=[];e:{var h=E1.get(n);if(h!==void 0){var p=h0,g=n;switch(n){case"keypress":if(nc(t)===0)break e;case"keydown":case"keyup":p=JM;break;case"focusin":g="focus",p=Ih;break;case"focusout":g="blur",p=Ih;break;case"beforeblur":case"afterblur":p=Ih;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=$m;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=kM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=eS;break;case y1:case M1:case S1:p=GM;break;case w1:p=nS;break;case"scroll":p=OM;break;case"wheel":p=rS;break;case"copy":case"cut":case"paste":p=WM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Zm}var M=(e&4)!==0,v=!M&&n==="scroll",f=M?h!==null?h+"Capture":null:h;M=[];for(var m=u,_;m!==null;){_=m;var y=_.stateNode;if(_.tag===5&&y!==null&&(_=y,f!==null&&(y=al(m,f),y!=null&&M.push(pl(m,y,_)))),v)break;m=m.return}0<M.length&&(h=new p(h,g,null,t,c),d.push({event:h,listeners:M}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",h&&t!==ud&&(g=t.relatedTarget||t.fromElement)&&(Ds(g)||g[Dr]))break e;if((p||h)&&(h=c.window===c?c:(h=c.ownerDocument)?h.defaultView||h.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=u,g=g?Ds(g):null,g!==null&&(v=Qs(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=u),p!==g)){if(M=$m,y="onMouseLeave",f="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(M=Zm,y="onPointerLeave",f="onPointerEnter",m="pointer"),v=p==null?h:Ao(p),_=g==null?h:Ao(g),h=new M(y,m+"leave",p,t,c),h.target=v,h.relatedTarget=_,y=null,Ds(c)===u&&(M=new M(f,m+"enter",g,t,c),M.target=_,M.relatedTarget=v,y=M),v=y,p&&g)t:{for(M=p,f=g,m=0,_=M;_;_=io(_))m++;for(_=0,y=f;y;y=io(y))_++;for(;0<m-_;)M=io(M),m--;for(;0<_-m;)f=io(f),_--;for(;m--;){if(M===f||f!==null&&M===f.alternate)break t;M=io(M),f=io(f)}M=null}else M=null;p!==null&&ag(d,h,p,M,!1),g!==null&&v!==null&&ag(d,v,g,M,!0)}}e:{if(h=u?Ao(u):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var E=hS;else if(jm(h))if(m1)E=mS;else{E=dS;var S=fS}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(E=pS);if(E&&(E=E(n,u))){p1(d,E,t,c);break e}S&&S(n,h,u),n==="focusout"&&(S=h._wrapperState)&&S.controlled&&h.type==="number"&&rd(h,"number",h.value)}switch(S=u?Ao(u):window,n){case"focusin":(jm(S)||S.contentEditable==="true")&&(Eo=S,gd=u,qa=null);break;case"focusout":qa=gd=Eo=null;break;case"mousedown":vd=!0;break;case"contextmenu":case"mouseup":case"dragend":vd=!1,rg(d,t,c);break;case"selectionchange":if(xS)break;case"keydown":case"keyup":rg(d,t,c)}var x;if(d0)e:{switch(n){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else wo?f1(n,t)&&(w="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(w="onCompositionStart");w&&(h1&&t.locale!=="ko"&&(wo||w!=="onCompositionStart"?w==="onCompositionEnd"&&wo&&(x=c1()):(ts=c,c0="value"in ts?ts.value:ts.textContent,wo=!0)),S=Cc(u,w),0<S.length&&(w=new Km(w,n,null,t,c),d.push({event:w,listeners:S}),x?w.data=x:(x=d1(t),x!==null&&(w.data=x)))),(x=oS?aS(n,t):lS(n,t))&&(u=Cc(u,"onBeforeInput"),0<u.length&&(c=new Km("onBeforeInput","beforeinput",null,t,c),d.push({event:c,listeners:u}),c.data=x))}T1(d,e)})}function pl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Cc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=al(n,t),s!=null&&i.unshift(pl(n,s,r)),s=al(n,e),s!=null&&i.push(pl(n,s,r))),n=n.return}return i}function io(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function ag(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=al(t,s),l!=null&&o.unshift(pl(t,l,a))):r||(l=al(t,s),l!=null&&o.push(pl(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var SS=/\r\n?/g,wS=/\u0000|\uFFFD/g;function lg(n){return(typeof n=="string"?n:""+n).replace(SS,`
`).replace(wS,"")}function jl(n,e,t){if(e=lg(e),lg(n)!==e&&t)throw Error(be(425))}function Rc(){}var xd=null,_d=null;function yd(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Md=typeof setTimeout=="function"?setTimeout:void 0,ES=typeof clearTimeout=="function"?clearTimeout:void 0,ug=typeof Promise=="function"?Promise:void 0,TS=typeof queueMicrotask=="function"?queueMicrotask:typeof ug<"u"?function(n){return ug.resolve(null).then(n).catch(AS)}:Md;function AS(n){setTimeout(function(){throw n})}function Gh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),cl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);cl(e)}function as(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function cg(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var ia=Math.random().toString(36).slice(2),ir="__reactFiber$"+ia,ml="__reactProps$"+ia,Dr="__reactContainer$"+ia,Sd="__reactEvents$"+ia,bS="__reactListeners$"+ia,CS="__reactHandles$"+ia;function Ds(n){var e=n[ir];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Dr]||t[ir]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=cg(n);n!==null;){if(t=n[ir])return t;n=cg(n)}return e}n=t,t=n.parentNode}return null}function Ol(n){return n=n[ir]||n[Dr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ao(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(be(33))}function oh(n){return n[ml]||null}var wd=[],bo=-1;function xs(n){return{current:n}}function Xt(n){0>bo||(n.current=wd[bo],wd[bo]=null,bo--)}function zt(n,e){bo++,wd[bo]=n.current,n.current=e}var ds={},Vn=xs(ds),ui=xs(!1),Gs=ds;function Go(n,e){var t=n.type.contextTypes;if(!t)return ds;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function ci(n){return n=n.childContextTypes,n!=null}function Pc(){Xt(ui),Xt(Vn)}function hg(n,e,t){if(Vn.current!==ds)throw Error(be(168));zt(Vn,e),zt(ui,t)}function b1(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(be(108,fM(n)||"Unknown",r));return Qt({},t,i)}function Lc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ds,Gs=Vn.current,zt(Vn,n),zt(ui,ui.current),!0}function fg(n,e,t){var i=n.stateNode;if(!i)throw Error(be(169));t?(n=b1(n,e,Gs),i.__reactInternalMemoizedMergedChildContext=n,Xt(ui),Xt(Vn),zt(Vn,n)):Xt(ui),zt(ui,t)}var Mr=null,ah=!1,Vh=!1;function C1(n){Mr===null?Mr=[n]:Mr.push(n)}function RS(n){ah=!0,C1(n)}function _s(){if(!Vh&&Mr!==null){Vh=!0;var n=0,e=It;try{var t=Mr;for(It=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Mr=null,ah=!1}catch(r){throw Mr!==null&&(Mr=Mr.slice(n+1)),jx(o0,_s),r}finally{It=e,Vh=!1}}return null}var Co=[],Ro=0,Nc=null,Dc=0,Ci=[],Ri=0,Vs=null,Er=1,Tr="";function Ls(n,e){Co[Ro++]=Dc,Co[Ro++]=Nc,Nc=n,Dc=e}function R1(n,e,t){Ci[Ri++]=Er,Ci[Ri++]=Tr,Ci[Ri++]=Vs,Vs=n;var i=Er;n=Tr;var r=32-Yi(i)-1;i&=~(1<<r),t+=1;var s=32-Yi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Er=1<<32-Yi(e)+r|t<<r|i,Tr=s+n}else Er=1<<s|t<<r|i,Tr=n}function m0(n){n.return!==null&&(Ls(n,1),R1(n,1,0))}function g0(n){for(;n===Nc;)Nc=Co[--Ro],Co[Ro]=null,Dc=Co[--Ro],Co[Ro]=null;for(;n===Vs;)Vs=Ci[--Ri],Ci[Ri]=null,Tr=Ci[--Ri],Ci[Ri]=null,Er=Ci[--Ri],Ci[Ri]=null}var Mi=null,yi=null,Yt=!1,Gi=null;function P1(n,e){var t=Pi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function dg(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Mi=n,yi=as(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Mi=n,yi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Vs!==null?{id:Er,overflow:Tr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Pi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Mi=n,yi=null,!0):!1;default:return!1}}function Ed(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Td(n){if(Yt){var e=yi;if(e){var t=e;if(!dg(n,e)){if(Ed(n))throw Error(be(418));e=as(t.nextSibling);var i=Mi;e&&dg(n,e)?P1(i,t):(n.flags=n.flags&-4097|2,Yt=!1,Mi=n)}}else{if(Ed(n))throw Error(be(418));n.flags=n.flags&-4097|2,Yt=!1,Mi=n}}}function pg(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Mi=n}function eu(n){if(n!==Mi)return!1;if(!Yt)return pg(n),Yt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!yd(n.type,n.memoizedProps)),e&&(e=yi)){if(Ed(n))throw L1(),Error(be(418));for(;e;)P1(n,e),e=as(e.nextSibling)}if(pg(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(be(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){yi=as(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}yi=null}}else yi=Mi?as(n.stateNode.nextSibling):null;return!0}function L1(){for(var n=yi;n;)n=as(n.nextSibling)}function Vo(){yi=Mi=null,Yt=!1}function v0(n){Gi===null?Gi=[n]:Gi.push(n)}var PS=Or.ReactCurrentBatchConfig;function ga(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(be(309));var i=t.stateNode}if(!i)throw Error(be(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(be(284));if(!t._owner)throw Error(be(290,n))}return n}function tu(n,e){throw n=Object.prototype.toString.call(e),Error(be(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function mg(n){var e=n._init;return e(n._payload)}function N1(n){function e(f,m){if(n){var _=f.deletions;_===null?(f.deletions=[m],f.flags|=16):_.push(m)}}function t(f,m){if(!n)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=hs(f,m),f.index=0,f.sibling=null,f}function s(f,m,_){return f.index=_,n?(_=f.alternate,_!==null?(_=_.index,_<m?(f.flags|=2,m):_):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return n&&f.alternate===null&&(f.flags|=2),f}function a(f,m,_,y){return m===null||m.tag!==6?(m=Zh(_,f.mode,y),m.return=f,m):(m=r(m,_),m.return=f,m)}function l(f,m,_,y){var E=_.type;return E===So?c(f,m,_.props.children,y,_.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===qr&&mg(E)===m.type)?(y=r(m,_.props),y.ref=ga(f,m,_),y.return=f,y):(y=uc(_.type,_.key,_.props,null,f.mode,y),y.ref=ga(f,m,_),y.return=f,y)}function u(f,m,_,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation?(m=Jh(_,f.mode,y),m.return=f,m):(m=r(m,_.children||[]),m.return=f,m)}function c(f,m,_,y,E){return m===null||m.tag!==7?(m=zs(_,f.mode,y,E),m.return=f,m):(m=r(m,_),m.return=f,m)}function d(f,m,_){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Zh(""+m,f.mode,_),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Wl:return _=uc(m.type,m.key,m.props,null,f.mode,_),_.ref=ga(f,null,m),_.return=f,_;case Mo:return m=Jh(m,f.mode,_),m.return=f,m;case qr:var y=m._init;return d(f,y(m._payload),_)}if(Ua(m)||ha(m))return m=zs(m,f.mode,_,null),m.return=f,m;tu(f,m)}return null}function h(f,m,_,y){var E=m!==null?m.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return E!==null?null:a(f,m,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Wl:return _.key===E?l(f,m,_,y):null;case Mo:return _.key===E?u(f,m,_,y):null;case qr:return E=_._init,h(f,m,E(_._payload),y)}if(Ua(_)||ha(_))return E!==null?null:c(f,m,_,y,null);tu(f,_)}return null}function p(f,m,_,y,E){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(_)||null,a(m,f,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Wl:return f=f.get(y.key===null?_:y.key)||null,l(m,f,y,E);case Mo:return f=f.get(y.key===null?_:y.key)||null,u(m,f,y,E);case qr:var S=y._init;return p(f,m,_,S(y._payload),E)}if(Ua(y)||ha(y))return f=f.get(_)||null,c(m,f,y,E,null);tu(m,y)}return null}function g(f,m,_,y){for(var E=null,S=null,x=m,w=m=0,P=null;x!==null&&w<_.length;w++){x.index>w?(P=x,x=null):P=x.sibling;var C=h(f,x,_[w],y);if(C===null){x===null&&(x=P);break}n&&x&&C.alternate===null&&e(f,x),m=s(C,m,w),S===null?E=C:S.sibling=C,S=C,x=P}if(w===_.length)return t(f,x),Yt&&Ls(f,w),E;if(x===null){for(;w<_.length;w++)x=d(f,_[w],y),x!==null&&(m=s(x,m,w),S===null?E=x:S.sibling=x,S=x);return Yt&&Ls(f,w),E}for(x=i(f,x);w<_.length;w++)P=p(x,f,w,_[w],y),P!==null&&(n&&P.alternate!==null&&x.delete(P.key===null?w:P.key),m=s(P,m,w),S===null?E=P:S.sibling=P,S=P);return n&&x.forEach(function(U){return e(f,U)}),Yt&&Ls(f,w),E}function M(f,m,_,y){var E=ha(_);if(typeof E!="function")throw Error(be(150));if(_=E.call(_),_==null)throw Error(be(151));for(var S=E=null,x=m,w=m=0,P=null,C=_.next();x!==null&&!C.done;w++,C=_.next()){x.index>w?(P=x,x=null):P=x.sibling;var U=h(f,x,C.value,y);if(U===null){x===null&&(x=P);break}n&&x&&U.alternate===null&&e(f,x),m=s(U,m,w),S===null?E=U:S.sibling=U,S=U,x=P}if(C.done)return t(f,x),Yt&&Ls(f,w),E;if(x===null){for(;!C.done;w++,C=_.next())C=d(f,C.value,y),C!==null&&(m=s(C,m,w),S===null?E=C:S.sibling=C,S=C);return Yt&&Ls(f,w),E}for(x=i(f,x);!C.done;w++,C=_.next())C=p(x,f,w,C.value,y),C!==null&&(n&&C.alternate!==null&&x.delete(C.key===null?w:C.key),m=s(C,m,w),S===null?E=C:S.sibling=C,S=C);return n&&x.forEach(function(H){return e(f,H)}),Yt&&Ls(f,w),E}function v(f,m,_,y){if(typeof _=="object"&&_!==null&&_.type===So&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Wl:e:{for(var E=_.key,S=m;S!==null;){if(S.key===E){if(E=_.type,E===So){if(S.tag===7){t(f,S.sibling),m=r(S,_.props.children),m.return=f,f=m;break e}}else if(S.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===qr&&mg(E)===S.type){t(f,S.sibling),m=r(S,_.props),m.ref=ga(f,S,_),m.return=f,f=m;break e}t(f,S);break}else e(f,S);S=S.sibling}_.type===So?(m=zs(_.props.children,f.mode,y,_.key),m.return=f,f=m):(y=uc(_.type,_.key,_.props,null,f.mode,y),y.ref=ga(f,m,_),y.return=f,f=y)}return o(f);case Mo:e:{for(S=_.key;m!==null;){if(m.key===S)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){t(f,m.sibling),m=r(m,_.children||[]),m.return=f,f=m;break e}else{t(f,m);break}else e(f,m);m=m.sibling}m=Jh(_,f.mode,y),m.return=f,f=m}return o(f);case qr:return S=_._init,v(f,m,S(_._payload),y)}if(Ua(_))return g(f,m,_,y);if(ha(_))return M(f,m,_,y);tu(f,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,m!==null&&m.tag===6?(t(f,m.sibling),m=r(m,_),m.return=f,f=m):(t(f,m),m=Zh(_,f.mode,y),m.return=f,f=m),o(f)):t(f,m)}return v}var Wo=N1(!0),D1=N1(!1),Ic=xs(null),Uc=null,Po=null,x0=null;function _0(){x0=Po=Uc=null}function y0(n){var e=Ic.current;Xt(Ic),n._currentValue=e}function Ad(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Oo(n,e){Uc=n,x0=Po=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(li=!0),n.firstContext=null)}function Di(n){var e=n._currentValue;if(x0!==n)if(n={context:n,memoizedValue:e,next:null},Po===null){if(Uc===null)throw Error(be(308));Po=n,Uc.dependencies={lanes:0,firstContext:n}}else Po=Po.next=n;return e}var Is=null;function M0(n){Is===null?Is=[n]:Is.push(n)}function I1(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,M0(e)):(t.next=r.next,r.next=t),e.interleaved=t,Ir(n,i)}function Ir(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var $r=!1;function S0(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function U1(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Rr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function ls(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,Tt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ir(n,t)}return r=i.interleaved,r===null?(e.next=e,M0(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ir(n,t)}function ic(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,a0(n,t)}}function gg(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Fc(n,e,t,i){var r=n.updateQueue;$r=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,c=u=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,M=a;switch(h=e,p=t,M.tag){case 1:if(g=M.payload,typeof g=="function"){d=g.call(p,d,h);break e}d=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=M.payload,h=typeof g=="function"?g.call(p,d,h):g,h==null)break e;d=Qt({},d,h);break e;case 2:$r=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=d):c=c.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(c===null&&(l=d),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Xs|=o,n.lanes=o,n.memoizedState=d}}function vg(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(be(191,r));r.call(i)}}}var zl={},lr=xs(zl),gl=xs(zl),vl=xs(zl);function Us(n){if(n===zl)throw Error(be(174));return n}function w0(n,e){switch(zt(vl,e),zt(gl,n),zt(lr,zl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:od(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=od(e,n)}Xt(lr),zt(lr,e)}function Xo(){Xt(lr),Xt(gl),Xt(vl)}function F1(n){Us(vl.current);var e=Us(lr.current),t=od(e,n.type);e!==t&&(zt(gl,n),zt(lr,t))}function E0(n){gl.current===n&&(Xt(lr),Xt(gl))}var Kt=xs(0);function Oc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Wh=[];function T0(){for(var n=0;n<Wh.length;n++)Wh[n]._workInProgressVersionPrimary=null;Wh.length=0}var rc=Or.ReactCurrentDispatcher,Xh=Or.ReactCurrentBatchConfig,Ws=0,Jt=null,fn=null,Sn=null,zc=!1,$a=!1,xl=0,LS=0;function In(){throw Error(be(321))}function A0(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ki(n[t],e[t]))return!1;return!0}function b0(n,e,t,i,r,s){if(Ws=s,Jt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,rc.current=n===null||n.memoizedState===null?US:FS,n=t(i,r),$a){s=0;do{if($a=!1,xl=0,25<=s)throw Error(be(301));s+=1,Sn=fn=null,e.updateQueue=null,rc.current=OS,n=t(i,r)}while($a)}if(rc.current=kc,e=fn!==null&&fn.next!==null,Ws=0,Sn=fn=Jt=null,zc=!1,e)throw Error(be(300));return n}function C0(){var n=xl!==0;return xl=0,n}function tr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?Jt.memoizedState=Sn=n:Sn=Sn.next=n,Sn}function Ii(){if(fn===null){var n=Jt.alternate;n=n!==null?n.memoizedState:null}else n=fn.next;var e=Sn===null?Jt.memoizedState:Sn.next;if(e!==null)Sn=e,fn=n;else{if(n===null)throw Error(be(310));fn=n,n={memoizedState:fn.memoizedState,baseState:fn.baseState,baseQueue:fn.baseQueue,queue:fn.queue,next:null},Sn===null?Jt.memoizedState=Sn=n:Sn=Sn.next=n}return Sn}function _l(n,e){return typeof e=="function"?e(n):e}function Yh(n){var e=Ii(),t=e.queue;if(t===null)throw Error(be(311));t.lastRenderedReducer=n;var i=fn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Ws&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var d={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,Jt.lanes|=c,Xs|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ki(i,e.memoizedState)||(li=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Jt.lanes|=s,Xs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function qh(n){var e=Ii(),t=e.queue;if(t===null)throw Error(be(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ki(s,e.memoizedState)||(li=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function O1(){}function z1(n,e){var t=Jt,i=Ii(),r=e(),s=!Ki(i.memoizedState,r);if(s&&(i.memoizedState=r,li=!0),i=i.queue,R0(H1.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||Sn!==null&&Sn.memoizedState.tag&1){if(t.flags|=2048,yl(9,B1.bind(null,t,i,r,e),void 0,null),wn===null)throw Error(be(349));Ws&30||k1(t,e,r)}return r}function k1(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Jt.updateQueue,e===null?(e={lastEffect:null,stores:null},Jt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function B1(n,e,t,i){e.value=t,e.getSnapshot=i,G1(e)&&V1(n)}function H1(n,e,t){return t(function(){G1(e)&&V1(n)})}function G1(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ki(n,t)}catch{return!0}}function V1(n){var e=Ir(n,1);e!==null&&qi(e,n,1,-1)}function xg(n){var e=tr();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_l,lastRenderedState:n},e.queue=n,n=n.dispatch=IS.bind(null,Jt,n),[e.memoizedState,n]}function yl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Jt.updateQueue,e===null?(e={lastEffect:null,stores:null},Jt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function W1(){return Ii().memoizedState}function sc(n,e,t,i){var r=tr();Jt.flags|=n,r.memoizedState=yl(1|e,t,void 0,i===void 0?null:i)}function lh(n,e,t,i){var r=Ii();i=i===void 0?null:i;var s=void 0;if(fn!==null){var o=fn.memoizedState;if(s=o.destroy,i!==null&&A0(i,o.deps)){r.memoizedState=yl(e,t,s,i);return}}Jt.flags|=n,r.memoizedState=yl(1|e,t,s,i)}function _g(n,e){return sc(8390656,8,n,e)}function R0(n,e){return lh(2048,8,n,e)}function X1(n,e){return lh(4,2,n,e)}function Y1(n,e){return lh(4,4,n,e)}function q1(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function $1(n,e,t){return t=t!=null?t.concat([n]):null,lh(4,4,q1.bind(null,e,n),t)}function P0(){}function K1(n,e){var t=Ii();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&A0(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Z1(n,e){var t=Ii();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&A0(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function J1(n,e,t){return Ws&21?(Ki(t,e)||(t=n1(),Jt.lanes|=t,Xs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,li=!0),n.memoizedState=t)}function NS(n,e){var t=It;It=t!==0&&4>t?t:4,n(!0);var i=Xh.transition;Xh.transition={};try{n(!1),e()}finally{It=t,Xh.transition=i}}function Q1(){return Ii().memoizedState}function DS(n,e,t){var i=cs(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},j1(n))e_(e,t);else if(t=I1(n,e,t,i),t!==null){var r=Qn();qi(t,n,i,r),t_(t,e,i)}}function IS(n,e,t){var i=cs(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(j1(n))e_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ki(a,o)){var l=e.interleaved;l===null?(r.next=r,M0(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=I1(n,e,r,i),t!==null&&(r=Qn(),qi(t,n,i,r),t_(t,e,i))}}function j1(n){var e=n.alternate;return n===Jt||e!==null&&e===Jt}function e_(n,e){$a=zc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function t_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,a0(n,t)}}var kc={readContext:Di,useCallback:In,useContext:In,useEffect:In,useImperativeHandle:In,useInsertionEffect:In,useLayoutEffect:In,useMemo:In,useReducer:In,useRef:In,useState:In,useDebugValue:In,useDeferredValue:In,useTransition:In,useMutableSource:In,useSyncExternalStore:In,useId:In,unstable_isNewReconciler:!1},US={readContext:Di,useCallback:function(n,e){return tr().memoizedState=[n,e===void 0?null:e],n},useContext:Di,useEffect:_g,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,sc(4194308,4,q1.bind(null,e,n),t)},useLayoutEffect:function(n,e){return sc(4194308,4,n,e)},useInsertionEffect:function(n,e){return sc(4,2,n,e)},useMemo:function(n,e){var t=tr();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=tr();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=DS.bind(null,Jt,n),[i.memoizedState,n]},useRef:function(n){var e=tr();return n={current:n},e.memoizedState=n},useState:xg,useDebugValue:P0,useDeferredValue:function(n){return tr().memoizedState=n},useTransition:function(){var n=xg(!1),e=n[0];return n=NS.bind(null,n[1]),tr().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Jt,r=tr();if(Yt){if(t===void 0)throw Error(be(407));t=t()}else{if(t=e(),wn===null)throw Error(be(349));Ws&30||k1(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,_g(H1.bind(null,i,s,n),[n]),i.flags|=2048,yl(9,B1.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=tr(),e=wn.identifierPrefix;if(Yt){var t=Tr,i=Er;t=(i&~(1<<32-Yi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=xl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=LS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},FS={readContext:Di,useCallback:K1,useContext:Di,useEffect:R0,useImperativeHandle:$1,useInsertionEffect:X1,useLayoutEffect:Y1,useMemo:Z1,useReducer:Yh,useRef:W1,useState:function(){return Yh(_l)},useDebugValue:P0,useDeferredValue:function(n){var e=Ii();return J1(e,fn.memoizedState,n)},useTransition:function(){var n=Yh(_l)[0],e=Ii().memoizedState;return[n,e]},useMutableSource:O1,useSyncExternalStore:z1,useId:Q1,unstable_isNewReconciler:!1},OS={readContext:Di,useCallback:K1,useContext:Di,useEffect:R0,useImperativeHandle:$1,useInsertionEffect:X1,useLayoutEffect:Y1,useMemo:Z1,useReducer:qh,useRef:W1,useState:function(){return qh(_l)},useDebugValue:P0,useDeferredValue:function(n){var e=Ii();return fn===null?e.memoizedState=n:J1(e,fn.memoizedState,n)},useTransition:function(){var n=qh(_l)[0],e=Ii().memoizedState;return[n,e]},useMutableSource:O1,useSyncExternalStore:z1,useId:Q1,unstable_isNewReconciler:!1};function Bi(n,e){if(n&&n.defaultProps){e=Qt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function bd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Qt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var uh={isMounted:function(n){return(n=n._reactInternals)?Qs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Qn(),r=cs(n),s=Rr(i,r);s.payload=e,t!=null&&(s.callback=t),e=ls(n,s,r),e!==null&&(qi(e,n,r,i),ic(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Qn(),r=cs(n),s=Rr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=ls(n,s,r),e!==null&&(qi(e,n,r,i),ic(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Qn(),i=cs(n),r=Rr(t,i);r.tag=2,e!=null&&(r.callback=e),e=ls(n,r,i),e!==null&&(qi(e,n,i,t),ic(e,n,i))}};function yg(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!fl(t,i)||!fl(r,s):!0}function n_(n,e,t){var i=!1,r=ds,s=e.contextType;return typeof s=="object"&&s!==null?s=Di(s):(r=ci(e)?Gs:Vn.current,i=e.contextTypes,s=(i=i!=null)?Go(n,r):ds),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=uh,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Mg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&uh.enqueueReplaceState(e,e.state,null)}function Cd(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},S0(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Di(s):(s=ci(e)?Gs:Vn.current,r.context=Go(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(bd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&uh.enqueueReplaceState(r,r.state,null),Fc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Yo(n,e){try{var t="",i=e;do t+=hM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function $h(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Rd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var zS=typeof WeakMap=="function"?WeakMap:Map;function i_(n,e,t){t=Rr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Hc||(Hc=!0,kd=i),Rd(n,e)},t}function r_(n,e,t){t=Rr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Rd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Rd(n,e),typeof i!="function"&&(us===null?us=new Set([this]):us.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function Sg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new zS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=QS.bind(null,n,e,t),e.then(n,n))}function wg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Eg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Rr(-1,1),e.tag=2,ls(t,e,1))),t.lanes|=1),n)}var kS=Or.ReactCurrentOwner,li=!1;function Kn(n,e,t,i){e.child=n===null?D1(e,null,t,i):Wo(e,n.child,t,i)}function Tg(n,e,t,i,r){t=t.render;var s=e.ref;return Oo(e,r),i=b0(n,e,t,i,s,r),t=C0(),n!==null&&!li?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Ur(n,e,r)):(Yt&&t&&m0(e),e.flags|=1,Kn(n,e,i,r),e.child)}function Ag(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!z0(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,s_(n,e,s,i,r)):(n=uc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:fl,t(o,i)&&n.ref===e.ref)return Ur(n,e,r)}return e.flags|=1,n=hs(s,i),n.ref=e.ref,n.return=e,e.child=n}function s_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(fl(s,i)&&n.ref===e.ref)if(li=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(li=!0);else return e.lanes=n.lanes,Ur(n,e,r)}return Pd(n,e,t,i,r)}function o_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},zt(No,gi),gi|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,zt(No,gi),gi|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,zt(No,gi),gi|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,zt(No,gi),gi|=i;return Kn(n,e,r,t),e.child}function a_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Pd(n,e,t,i,r){var s=ci(t)?Gs:Vn.current;return s=Go(e,s),Oo(e,r),t=b0(n,e,t,i,s,r),i=C0(),n!==null&&!li?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Ur(n,e,r)):(Yt&&i&&m0(e),e.flags|=1,Kn(n,e,t,r),e.child)}function bg(n,e,t,i,r){if(ci(t)){var s=!0;Lc(e)}else s=!1;if(Oo(e,r),e.stateNode===null)oc(n,e),n_(e,t,i),Cd(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=Di(u):(u=ci(t)?Gs:Vn.current,u=Go(e,u));var c=t.getDerivedStateFromProps,d=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&Mg(e,o,i,u),$r=!1;var h=e.memoizedState;o.state=h,Fc(e,i,o,r),l=e.memoizedState,a!==i||h!==l||ui.current||$r?(typeof c=="function"&&(bd(e,t,c,i),l=e.memoizedState),(a=$r||yg(e,t,a,i,h,l,u))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,U1(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Bi(e.type,a),o.props=u,d=e.pendingProps,h=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Di(l):(l=ci(t)?Gs:Vn.current,l=Go(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||h!==l)&&Mg(e,o,i,l),$r=!1,h=e.memoizedState,o.state=h,Fc(e,i,o,r);var g=e.memoizedState;a!==d||h!==g||ui.current||$r?(typeof p=="function"&&(bd(e,t,p,i),g=e.memoizedState),(u=$r||yg(e,t,u,i,h,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return Ld(n,e,t,i,s,r)}function Ld(n,e,t,i,r,s){a_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&fg(e,t,!1),Ur(n,e,s);i=e.stateNode,kS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Wo(e,n.child,null,s),e.child=Wo(e,null,a,s)):Kn(n,e,a,s),e.memoizedState=i.state,r&&fg(e,t,!0),e.child}function l_(n){var e=n.stateNode;e.pendingContext?hg(n,e.pendingContext,e.pendingContext!==e.context):e.context&&hg(n,e.context,!1),w0(n,e.containerInfo)}function Cg(n,e,t,i,r){return Vo(),v0(r),e.flags|=256,Kn(n,e,t,i),e.child}var Nd={dehydrated:null,treeContext:null,retryLane:0};function Dd(n){return{baseLanes:n,cachePool:null,transitions:null}}function u_(n,e,t){var i=e.pendingProps,r=Kt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),zt(Kt,r&1),n===null)return Td(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=fh(o,i,0,null),n=zs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Dd(t),e.memoizedState=Nd,n):L0(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return BS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=hs(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=hs(a,s):(s=zs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Dd(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Nd,i}return s=n.child,n=s.sibling,i=hs(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function L0(n,e){return e=fh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function nu(n,e,t,i){return i!==null&&v0(i),Wo(e,n.child,null,t),n=L0(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function BS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=$h(Error(be(422))),nu(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=fh({mode:"visible",children:i.children},r,0,null),s=zs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Wo(e,n.child,null,o),e.child.memoizedState=Dd(o),e.memoizedState=Nd,s);if(!(e.mode&1))return nu(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(be(419)),i=$h(s,i,void 0),nu(n,e,o,i)}if(a=(o&n.childLanes)!==0,li||a){if(i=wn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ir(n,r),qi(i,n,r,-1))}return O0(),i=$h(Error(be(421))),nu(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=jS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,yi=as(r.nextSibling),Mi=e,Yt=!0,Gi=null,n!==null&&(Ci[Ri++]=Er,Ci[Ri++]=Tr,Ci[Ri++]=Vs,Er=n.id,Tr=n.overflow,Vs=e),e=L0(e,i.children),e.flags|=4096,e)}function Rg(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Ad(n.return,e,t)}function Kh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function c_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Kn(n,e,i.children,t),i=Kt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Rg(n,t,e);else if(n.tag===19)Rg(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(zt(Kt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Oc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Kh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Oc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Kh(e,!0,t,null,s);break;case"together":Kh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function oc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Ur(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Xs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(be(153));if(e.child!==null){for(n=e.child,t=hs(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=hs(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function HS(n,e,t){switch(e.tag){case 3:l_(e),Vo();break;case 5:F1(e);break;case 1:ci(e.type)&&Lc(e);break;case 4:w0(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;zt(Ic,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(zt(Kt,Kt.current&1),e.flags|=128,null):t&e.child.childLanes?u_(n,e,t):(zt(Kt,Kt.current&1),n=Ur(n,e,t),n!==null?n.sibling:null);zt(Kt,Kt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return c_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),zt(Kt,Kt.current),i)break;return null;case 22:case 23:return e.lanes=0,o_(n,e,t)}return Ur(n,e,t)}var h_,Id,f_,d_;h_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Id=function(){};f_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Us(lr.current);var s=null;switch(t){case"input":r=nd(n,r),i=nd(n,i),s=[];break;case"select":r=Qt({},r,{value:void 0}),i=Qt({},i,{value:void 0}),s=[];break;case"textarea":r=sd(n,r),i=sd(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Rc)}ad(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(sl.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(sl.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Gt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};d_=function(n,e,t,i){t!==i&&(e.flags|=4)};function va(n,e){if(!Yt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Un(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function GS(n,e,t){var i=e.pendingProps;switch(g0(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Un(e),null;case 1:return ci(e.type)&&Pc(),Un(e),null;case 3:return i=e.stateNode,Xo(),Xt(ui),Xt(Vn),T0(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(eu(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Gi!==null&&(Gd(Gi),Gi=null))),Id(n,e),Un(e),null;case 5:E0(e);var r=Us(vl.current);if(t=e.type,n!==null&&e.stateNode!=null)f_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(be(166));return Un(e),null}if(n=Us(lr.current),eu(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[ir]=e,i[ml]=s,n=(e.mode&1)!==0,t){case"dialog":Gt("cancel",i),Gt("close",i);break;case"iframe":case"object":case"embed":Gt("load",i);break;case"video":case"audio":for(r=0;r<Oa.length;r++)Gt(Oa[r],i);break;case"source":Gt("error",i);break;case"img":case"image":case"link":Gt("error",i),Gt("load",i);break;case"details":Gt("toggle",i);break;case"input":zm(i,s),Gt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Gt("invalid",i);break;case"textarea":Bm(i,s),Gt("invalid",i)}ad(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&jl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&jl(i.textContent,a,n),r=["children",""+a]):sl.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Gt("scroll",i)}switch(t){case"input":Xl(i),km(i,s,!0);break;case"textarea":Xl(i),Hm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Rc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Hx(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[ir]=e,n[ml]=i,h_(n,e,!1,!1),e.stateNode=n;e:{switch(o=ld(t,i),t){case"dialog":Gt("cancel",n),Gt("close",n),r=i;break;case"iframe":case"object":case"embed":Gt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Oa.length;r++)Gt(Oa[r],n);r=i;break;case"source":Gt("error",n),r=i;break;case"img":case"image":case"link":Gt("error",n),Gt("load",n),r=i;break;case"details":Gt("toggle",n),r=i;break;case"input":zm(n,i),r=nd(n,i),Gt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Qt({},i,{value:void 0}),Gt("invalid",n);break;case"textarea":Bm(n,i),r=sd(n,i),Gt("invalid",n);break;default:r=i}ad(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Wx(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Gx(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&ol(n,l):typeof l=="number"&&ol(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(sl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Gt("scroll",n):l!=null&&t0(n,s,l,o))}switch(t){case"input":Xl(n),km(n,i,!1);break;case"textarea":Xl(n),Hm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+fs(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Do(n,!!i.multiple,s,!1):i.defaultValue!=null&&Do(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Rc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Un(e),null;case 6:if(n&&e.stateNode!=null)d_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(be(166));if(t=Us(vl.current),Us(lr.current),eu(e)){if(i=e.stateNode,t=e.memoizedProps,i[ir]=e,(s=i.nodeValue!==t)&&(n=Mi,n!==null))switch(n.tag){case 3:jl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&jl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[ir]=e,e.stateNode=i}return Un(e),null;case 13:if(Xt(Kt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Yt&&yi!==null&&e.mode&1&&!(e.flags&128))L1(),Vo(),e.flags|=98560,s=!1;else if(s=eu(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(be(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(be(317));s[ir]=e}else Vo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Un(e),s=!1}else Gi!==null&&(Gd(Gi),Gi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Kt.current&1?dn===0&&(dn=3):O0())),e.updateQueue!==null&&(e.flags|=4),Un(e),null);case 4:return Xo(),Id(n,e),n===null&&dl(e.stateNode.containerInfo),Un(e),null;case 10:return y0(e.type._context),Un(e),null;case 17:return ci(e.type)&&Pc(),Un(e),null;case 19:if(Xt(Kt),s=e.memoizedState,s===null)return Un(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)va(s,!1);else{if(dn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Oc(n),o!==null){for(e.flags|=128,va(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return zt(Kt,Kt.current&1|2),e.child}n=n.sibling}s.tail!==null&&sn()>qo&&(e.flags|=128,i=!0,va(s,!1),e.lanes=4194304)}else{if(!i)if(n=Oc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),va(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Yt)return Un(e),null}else 2*sn()-s.renderingStartTime>qo&&t!==1073741824&&(e.flags|=128,i=!0,va(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=sn(),e.sibling=null,t=Kt.current,zt(Kt,i?t&1|2:t&1),e):(Un(e),null);case 22:case 23:return F0(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?gi&1073741824&&(Un(e),e.subtreeFlags&6&&(e.flags|=8192)):Un(e),null;case 24:return null;case 25:return null}throw Error(be(156,e.tag))}function VS(n,e){switch(g0(e),e.tag){case 1:return ci(e.type)&&Pc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Xo(),Xt(ui),Xt(Vn),T0(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return E0(e),null;case 13:if(Xt(Kt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(be(340));Vo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Xt(Kt),null;case 4:return Xo(),null;case 10:return y0(e.type._context),null;case 22:case 23:return F0(),null;case 24:return null;default:return null}}var iu=!1,zn=!1,WS=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function Lo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){en(n,e,i)}else t.current=null}function Ud(n,e,t){try{t()}catch(i){en(n,e,i)}}var Pg=!1;function XS(n,e){if(xd=Ac,n=x1(),p0(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,d=n,h=null;t:for(;;){for(var p;d!==t||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(p=d.firstChild)!==null;)h=d,d=p;for(;;){if(d===n)break t;if(h===t&&++u===r&&(a=o),h===s&&++c===i&&(l=o),(p=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(_d={focusedElem:n,selectionRange:t},Ac=!1,Ve=e;Ve!==null;)if(e=Ve,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ve=n;else for(;Ve!==null;){e=Ve;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var M=g.memoizedProps,v=g.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?M:Bi(e.type,M),v);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(be(163))}}catch(y){en(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,Ve=n;break}Ve=e.return}return g=Pg,Pg=!1,g}function Ka(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Ud(e,t,s)}r=r.next}while(r!==i)}}function ch(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Fd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function p_(n){var e=n.alternate;e!==null&&(n.alternate=null,p_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[ir],delete e[ml],delete e[Sd],delete e[bS],delete e[CS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function m_(n){return n.tag===5||n.tag===3||n.tag===4}function Lg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||m_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Od(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Rc));else if(i!==4&&(n=n.child,n!==null))for(Od(n,e,t),n=n.sibling;n!==null;)Od(n,e,t),n=n.sibling}function zd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(zd(n,e,t),n=n.sibling;n!==null;)zd(n,e,t),n=n.sibling}var En=null,Hi=!1;function Br(n,e,t){for(t=t.child;t!==null;)g_(n,e,t),t=t.sibling}function g_(n,e,t){if(ar&&typeof ar.onCommitFiberUnmount=="function")try{ar.onCommitFiberUnmount(nh,t)}catch{}switch(t.tag){case 5:zn||Lo(t,e);case 6:var i=En,r=Hi;En=null,Br(n,e,t),En=i,Hi=r,En!==null&&(Hi?(n=En,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):En.removeChild(t.stateNode));break;case 18:En!==null&&(Hi?(n=En,t=t.stateNode,n.nodeType===8?Gh(n.parentNode,t):n.nodeType===1&&Gh(n,t),cl(n)):Gh(En,t.stateNode));break;case 4:i=En,r=Hi,En=t.stateNode.containerInfo,Hi=!0,Br(n,e,t),En=i,Hi=r;break;case 0:case 11:case 14:case 15:if(!zn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Ud(t,e,o),r=r.next}while(r!==i)}Br(n,e,t);break;case 1:if(!zn&&(Lo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){en(t,e,a)}Br(n,e,t);break;case 21:Br(n,e,t);break;case 22:t.mode&1?(zn=(i=zn)||t.memoizedState!==null,Br(n,e,t),zn=i):Br(n,e,t);break;default:Br(n,e,t)}}function Ng(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new WS),e.forEach(function(i){var r=ew.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Fi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:En=a.stateNode,Hi=!1;break e;case 3:En=a.stateNode.containerInfo,Hi=!0;break e;case 4:En=a.stateNode.containerInfo,Hi=!0;break e}a=a.return}if(En===null)throw Error(be(160));g_(s,o,r),En=null,Hi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){en(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)v_(e,n),e=e.sibling}function v_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Fi(e,n),Ji(n),i&4){try{Ka(3,n,n.return),ch(3,n)}catch(M){en(n,n.return,M)}try{Ka(5,n,n.return)}catch(M){en(n,n.return,M)}}break;case 1:Fi(e,n),Ji(n),i&512&&t!==null&&Lo(t,t.return);break;case 5:if(Fi(e,n),Ji(n),i&512&&t!==null&&Lo(t,t.return),n.flags&32){var r=n.stateNode;try{ol(r,"")}catch(M){en(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&kx(r,s),ld(a,o);var u=ld(a,s);for(o=0;o<l.length;o+=2){var c=l[o],d=l[o+1];c==="style"?Wx(r,d):c==="dangerouslySetInnerHTML"?Gx(r,d):c==="children"?ol(r,d):t0(r,c,d,u)}switch(a){case"input":id(r,s);break;case"textarea":Bx(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Do(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?Do(r,!!s.multiple,s.defaultValue,!0):Do(r,!!s.multiple,s.multiple?[]:"",!1))}r[ml]=s}catch(M){en(n,n.return,M)}}break;case 6:if(Fi(e,n),Ji(n),i&4){if(n.stateNode===null)throw Error(be(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){en(n,n.return,M)}}break;case 3:if(Fi(e,n),Ji(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{cl(e.containerInfo)}catch(M){en(n,n.return,M)}break;case 4:Fi(e,n),Ji(n);break;case 13:Fi(e,n),Ji(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(I0=sn())),i&4&&Ng(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(zn=(u=zn)||c,Fi(e,n),zn=u):Fi(e,n),Ji(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Ve=n,c=n.child;c!==null;){for(d=Ve=c;Ve!==null;){switch(h=Ve,p=h.child,h.tag){case 0:case 11:case 14:case 15:Ka(4,h,h.return);break;case 1:Lo(h,h.return);var g=h.stateNode;if(typeof g.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(M){en(i,t,M)}}break;case 5:Lo(h,h.return);break;case 22:if(h.memoizedState!==null){Ig(d);continue}}p!==null?(p.return=h,Ve=p):Ig(d)}c=c.sibling}e:for(c=null,d=n;;){if(d.tag===5){if(c===null){c=d;try{r=d.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Vx("display",o))}catch(M){en(n,n.return,M)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(M){en(n,n.return,M)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:Fi(e,n),Ji(n),i&4&&Ng(n);break;case 21:break;default:Fi(e,n),Ji(n)}}function Ji(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(m_(t)){var i=t;break e}t=t.return}throw Error(be(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ol(r,""),i.flags&=-33);var s=Lg(n);zd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Lg(n);Od(n,a,o);break;default:throw Error(be(161))}}catch(l){en(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function YS(n,e,t){Ve=n,x_(n)}function x_(n,e,t){for(var i=(n.mode&1)!==0;Ve!==null;){var r=Ve,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||iu;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||zn;a=iu;var u=zn;if(iu=o,(zn=l)&&!u)for(Ve=r;Ve!==null;)o=Ve,l=o.child,o.tag===22&&o.memoizedState!==null?Ug(r):l!==null?(l.return=o,Ve=l):Ug(r);for(;s!==null;)Ve=s,x_(s),s=s.sibling;Ve=r,iu=a,zn=u}Dg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ve=s):Dg(n)}}function Dg(n){for(;Ve!==null;){var e=Ve;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:zn||ch(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!zn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Bi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&vg(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}vg(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&cl(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(be(163))}zn||e.flags&512&&Fd(e)}catch(h){en(e,e.return,h)}}if(e===n){Ve=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ve=t;break}Ve=e.return}}function Ig(n){for(;Ve!==null;){var e=Ve;if(e===n){Ve=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ve=t;break}Ve=e.return}}function Ug(n){for(;Ve!==null;){var e=Ve;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{ch(4,e)}catch(l){en(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){en(e,r,l)}}var s=e.return;try{Fd(e)}catch(l){en(e,s,l)}break;case 5:var o=e.return;try{Fd(e)}catch(l){en(e,o,l)}}}catch(l){en(e,e.return,l)}if(e===n){Ve=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ve=a;break}Ve=e.return}}var qS=Math.ceil,Bc=Or.ReactCurrentDispatcher,N0=Or.ReactCurrentOwner,Ni=Or.ReactCurrentBatchConfig,Tt=0,wn=null,ln=null,Cn=0,gi=0,No=xs(0),dn=0,Ml=null,Xs=0,hh=0,D0=0,Za=null,oi=null,I0=0,qo=1/0,yr=null,Hc=!1,kd=null,us=null,ru=!1,ns=null,Gc=0,Ja=0,Bd=null,ac=-1,lc=0;function Qn(){return Tt&6?sn():ac!==-1?ac:ac=sn()}function cs(n){return n.mode&1?Tt&2&&Cn!==0?Cn&-Cn:PS.transition!==null?(lc===0&&(lc=n1()),lc):(n=It,n!==0||(n=window.event,n=n===void 0?16:u1(n.type)),n):1}function qi(n,e,t,i){if(50<Ja)throw Ja=0,Bd=null,Error(be(185));Ul(n,t,i),(!(Tt&2)||n!==wn)&&(n===wn&&(!(Tt&2)&&(hh|=t),dn===4&&Qr(n,Cn)),hi(n,i),t===1&&Tt===0&&!(e.mode&1)&&(qo=sn()+500,ah&&_s()))}function hi(n,e){var t=n.callbackNode;PM(n,e);var i=Tc(n,n===wn?Cn:0);if(i===0)t!==null&&Wm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Wm(t),e===1)n.tag===0?RS(Fg.bind(null,n)):C1(Fg.bind(null,n)),TS(function(){!(Tt&6)&&_s()}),t=null;else{switch(i1(i)){case 1:t=o0;break;case 4:t=e1;break;case 16:t=Ec;break;case 536870912:t=t1;break;default:t=Ec}t=A_(t,__.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function __(n,e){if(ac=-1,lc=0,Tt&6)throw Error(be(327));var t=n.callbackNode;if(zo()&&n.callbackNode!==t)return null;var i=Tc(n,n===wn?Cn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Vc(n,i);else{e=i;var r=Tt;Tt|=2;var s=M_();(wn!==n||Cn!==e)&&(yr=null,qo=sn()+500,Os(n,e));do try{ZS();break}catch(a){y_(n,a)}while(!0);_0(),Bc.current=s,Tt=r,ln!==null?e=0:(wn=null,Cn=0,e=dn)}if(e!==0){if(e===2&&(r=dd(n),r!==0&&(i=r,e=Hd(n,r))),e===1)throw t=Ml,Os(n,0),Qr(n,i),hi(n,sn()),t;if(e===6)Qr(n,i);else{if(r=n.current.alternate,!(i&30)&&!$S(r)&&(e=Vc(n,i),e===2&&(s=dd(n),s!==0&&(i=s,e=Hd(n,s))),e===1))throw t=Ml,Os(n,0),Qr(n,i),hi(n,sn()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(be(345));case 2:Ns(n,oi,yr);break;case 3:if(Qr(n,i),(i&130023424)===i&&(e=I0+500-sn(),10<e)){if(Tc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Qn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Md(Ns.bind(null,n,oi,yr),e);break}Ns(n,oi,yr);break;case 4:if(Qr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Yi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=sn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*qS(i/1960))-i,10<i){n.timeoutHandle=Md(Ns.bind(null,n,oi,yr),i);break}Ns(n,oi,yr);break;case 5:Ns(n,oi,yr);break;default:throw Error(be(329))}}}return hi(n,sn()),n.callbackNode===t?__.bind(null,n):null}function Hd(n,e){var t=Za;return n.current.memoizedState.isDehydrated&&(Os(n,e).flags|=256),n=Vc(n,e),n!==2&&(e=oi,oi=t,e!==null&&Gd(e)),n}function Gd(n){oi===null?oi=n:oi.push.apply(oi,n)}function $S(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ki(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Qr(n,e){for(e&=~D0,e&=~hh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Yi(e),i=1<<t;n[t]=-1,e&=~i}}function Fg(n){if(Tt&6)throw Error(be(327));zo();var e=Tc(n,0);if(!(e&1))return hi(n,sn()),null;var t=Vc(n,e);if(n.tag!==0&&t===2){var i=dd(n);i!==0&&(e=i,t=Hd(n,i))}if(t===1)throw t=Ml,Os(n,0),Qr(n,e),hi(n,sn()),t;if(t===6)throw Error(be(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Ns(n,oi,yr),hi(n,sn()),null}function U0(n,e){var t=Tt;Tt|=1;try{return n(e)}finally{Tt=t,Tt===0&&(qo=sn()+500,ah&&_s())}}function Ys(n){ns!==null&&ns.tag===0&&!(Tt&6)&&zo();var e=Tt;Tt|=1;var t=Ni.transition,i=It;try{if(Ni.transition=null,It=1,n)return n()}finally{It=i,Ni.transition=t,Tt=e,!(Tt&6)&&_s()}}function F0(){gi=No.current,Xt(No)}function Os(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,ES(t)),ln!==null)for(t=ln.return;t!==null;){var i=t;switch(g0(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Pc();break;case 3:Xo(),Xt(ui),Xt(Vn),T0();break;case 5:E0(i);break;case 4:Xo();break;case 13:Xt(Kt);break;case 19:Xt(Kt);break;case 10:y0(i.type._context);break;case 22:case 23:F0()}t=t.return}if(wn=n,ln=n=hs(n.current,null),Cn=gi=e,dn=0,Ml=null,D0=hh=Xs=0,oi=Za=null,Is!==null){for(e=0;e<Is.length;e++)if(t=Is[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Is=null}return n}function y_(n,e){do{var t=ln;try{if(_0(),rc.current=kc,zc){for(var i=Jt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}zc=!1}if(Ws=0,Sn=fn=Jt=null,$a=!1,xl=0,N0.current=null,t===null||t.return===null){dn=1,Ml=e,ln=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=Cn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,d=c.tag;if(!(c.mode&1)&&(d===0||d===11||d===15)){var h=c.alternate;h?(c.updateQueue=h.updateQueue,c.memoizedState=h.memoizedState,c.lanes=h.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=wg(o);if(p!==null){p.flags&=-257,Eg(p,o,a,s,e),p.mode&1&&Sg(s,u,e),e=p,l=u;var g=e.updateQueue;if(g===null){var M=new Set;M.add(l),e.updateQueue=M}else g.add(l);break e}else{if(!(e&1)){Sg(s,u,e),O0();break e}l=Error(be(426))}}else if(Yt&&a.mode&1){var v=wg(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Eg(v,o,a,s,e),v0(Yo(l,a));break e}}s=l=Yo(l,a),dn!==4&&(dn=2),Za===null?Za=[s]:Za.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=i_(s,l,e);gg(s,f);break e;case 1:a=l;var m=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(us===null||!us.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=r_(s,a,e);gg(s,y);break e}}s=s.return}while(s!==null)}w_(t)}catch(E){e=E,ln===t&&t!==null&&(ln=t=t.return);continue}break}while(!0)}function M_(){var n=Bc.current;return Bc.current=kc,n===null?kc:n}function O0(){(dn===0||dn===3||dn===2)&&(dn=4),wn===null||!(Xs&268435455)&&!(hh&268435455)||Qr(wn,Cn)}function Vc(n,e){var t=Tt;Tt|=2;var i=M_();(wn!==n||Cn!==e)&&(yr=null,Os(n,e));do try{KS();break}catch(r){y_(n,r)}while(!0);if(_0(),Tt=t,Bc.current=i,ln!==null)throw Error(be(261));return wn=null,Cn=0,dn}function KS(){for(;ln!==null;)S_(ln)}function ZS(){for(;ln!==null&&!MM();)S_(ln)}function S_(n){var e=T_(n.alternate,n,gi);n.memoizedProps=n.pendingProps,e===null?w_(n):ln=e,N0.current=null}function w_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=VS(t,e),t!==null){t.flags&=32767,ln=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{dn=6,ln=null;return}}else if(t=GS(t,e,gi),t!==null){ln=t;return}if(e=e.sibling,e!==null){ln=e;return}ln=e=n}while(e!==null);dn===0&&(dn=5)}function Ns(n,e,t){var i=It,r=Ni.transition;try{Ni.transition=null,It=1,JS(n,e,t,i)}finally{Ni.transition=r,It=i}return null}function JS(n,e,t,i){do zo();while(ns!==null);if(Tt&6)throw Error(be(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(be(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(LM(n,s),n===wn&&(ln=wn=null,Cn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||ru||(ru=!0,A_(Ec,function(){return zo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Ni.transition,Ni.transition=null;var o=It;It=1;var a=Tt;Tt|=4,N0.current=null,XS(n,t),v_(t,n),vS(_d),Ac=!!xd,_d=xd=null,n.current=t,YS(t),SM(),Tt=a,It=o,Ni.transition=s}else n.current=t;if(ru&&(ru=!1,ns=n,Gc=r),s=n.pendingLanes,s===0&&(us=null),TM(t.stateNode),hi(n,sn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Hc)throw Hc=!1,n=kd,kd=null,n;return Gc&1&&n.tag!==0&&zo(),s=n.pendingLanes,s&1?n===Bd?Ja++:(Ja=0,Bd=n):Ja=0,_s(),null}function zo(){if(ns!==null){var n=i1(Gc),e=Ni.transition,t=It;try{if(Ni.transition=null,It=16>n?16:n,ns===null)var i=!1;else{if(n=ns,ns=null,Gc=0,Tt&6)throw Error(be(331));var r=Tt;for(Tt|=4,Ve=n.current;Ve!==null;){var s=Ve,o=s.child;if(Ve.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Ve=u;Ve!==null;){var c=Ve;switch(c.tag){case 0:case 11:case 15:Ka(8,c,s)}var d=c.child;if(d!==null)d.return=c,Ve=d;else for(;Ve!==null;){c=Ve;var h=c.sibling,p=c.return;if(p_(c),c===u){Ve=null;break}if(h!==null){h.return=p,Ve=h;break}Ve=p}}}var g=s.alternate;if(g!==null){var M=g.child;if(M!==null){g.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}Ve=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ve=o;else e:for(;Ve!==null;){if(s=Ve,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ka(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Ve=f;break e}Ve=s.return}}var m=n.current;for(Ve=m;Ve!==null;){o=Ve;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,Ve=_;else e:for(o=m;Ve!==null;){if(a=Ve,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:ch(9,a)}}catch(E){en(a,a.return,E)}if(a===o){Ve=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Ve=y;break e}Ve=a.return}}if(Tt=r,_s(),ar&&typeof ar.onPostCommitFiberRoot=="function")try{ar.onPostCommitFiberRoot(nh,n)}catch{}i=!0}return i}finally{It=t,Ni.transition=e}}return!1}function Og(n,e,t){e=Yo(t,e),e=i_(n,e,1),n=ls(n,e,1),e=Qn(),n!==null&&(Ul(n,1,e),hi(n,e))}function en(n,e,t){if(n.tag===3)Og(n,n,t);else for(;e!==null;){if(e.tag===3){Og(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(us===null||!us.has(i))){n=Yo(t,n),n=r_(e,n,1),e=ls(e,n,1),n=Qn(),e!==null&&(Ul(e,1,n),hi(e,n));break}}e=e.return}}function QS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Qn(),n.pingedLanes|=n.suspendedLanes&t,wn===n&&(Cn&t)===t&&(dn===4||dn===3&&(Cn&130023424)===Cn&&500>sn()-I0?Os(n,0):D0|=t),hi(n,e)}function E_(n,e){e===0&&(n.mode&1?(e=$l,$l<<=1,!($l&130023424)&&($l=4194304)):e=1);var t=Qn();n=Ir(n,e),n!==null&&(Ul(n,e,t),hi(n,t))}function jS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),E_(n,t)}function ew(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(be(314))}i!==null&&i.delete(e),E_(n,t)}var T_;T_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||ui.current)li=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return li=!1,HS(n,e,t);li=!!(n.flags&131072)}else li=!1,Yt&&e.flags&1048576&&R1(e,Dc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;oc(n,e),n=e.pendingProps;var r=Go(e,Vn.current);Oo(e,t),r=b0(null,e,i,n,r,t);var s=C0();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ci(i)?(s=!0,Lc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,S0(e),r.updater=uh,e.stateNode=r,r._reactInternals=e,Cd(e,i,n,t),e=Ld(null,e,i,!0,s,t)):(e.tag=0,Yt&&s&&m0(e),Kn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(oc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=nw(i),n=Bi(i,n),r){case 0:e=Pd(null,e,i,n,t);break e;case 1:e=bg(null,e,i,n,t);break e;case 11:e=Tg(null,e,i,n,t);break e;case 14:e=Ag(null,e,i,Bi(i.type,n),t);break e}throw Error(be(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Bi(i,r),Pd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Bi(i,r),bg(n,e,i,r,t);case 3:e:{if(l_(e),n===null)throw Error(be(387));i=e.pendingProps,s=e.memoizedState,r=s.element,U1(n,e),Fc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Yo(Error(be(423)),e),e=Cg(n,e,i,t,r);break e}else if(i!==r){r=Yo(Error(be(424)),e),e=Cg(n,e,i,t,r);break e}else for(yi=as(e.stateNode.containerInfo.firstChild),Mi=e,Yt=!0,Gi=null,t=D1(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Vo(),i===r){e=Ur(n,e,t);break e}Kn(n,e,i,t)}e=e.child}return e;case 5:return F1(e),n===null&&Td(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,yd(i,r)?o=null:s!==null&&yd(i,s)&&(e.flags|=32),a_(n,e),Kn(n,e,o,t),e.child;case 6:return n===null&&Td(e),null;case 13:return u_(n,e,t);case 4:return w0(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Wo(e,null,i,t):Kn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Bi(i,r),Tg(n,e,i,r,t);case 7:return Kn(n,e,e.pendingProps,t),e.child;case 8:return Kn(n,e,e.pendingProps.children,t),e.child;case 12:return Kn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,zt(Ic,i._currentValue),i._currentValue=o,s!==null)if(Ki(s.value,o)){if(s.children===r.children&&!ui.current){e=Ur(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Rr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Ad(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(be(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Ad(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Kn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Oo(e,t),r=Di(r),i=i(r),e.flags|=1,Kn(n,e,i,t),e.child;case 14:return i=e.type,r=Bi(i,e.pendingProps),r=Bi(i.type,r),Ag(n,e,i,r,t);case 15:return s_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Bi(i,r),oc(n,e),e.tag=1,ci(i)?(n=!0,Lc(e)):n=!1,Oo(e,t),n_(e,i,r),Cd(e,i,r,t),Ld(null,e,i,!0,n,t);case 19:return c_(n,e,t);case 22:return o_(n,e,t)}throw Error(be(156,e.tag))};function A_(n,e){return jx(n,e)}function tw(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pi(n,e,t,i){return new tw(n,e,t,i)}function z0(n){return n=n.prototype,!(!n||!n.isReactComponent)}function nw(n){if(typeof n=="function")return z0(n)?1:0;if(n!=null){if(n=n.$$typeof,n===i0)return 11;if(n===r0)return 14}return 2}function hs(n,e){var t=n.alternate;return t===null?(t=Pi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function uc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")z0(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case So:return zs(t.children,r,s,e);case n0:o=8,r|=8;break;case Qf:return n=Pi(12,t,e,r|2),n.elementType=Qf,n.lanes=s,n;case jf:return n=Pi(13,t,e,r),n.elementType=jf,n.lanes=s,n;case ed:return n=Pi(19,t,e,r),n.elementType=ed,n.lanes=s,n;case Fx:return fh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Ix:o=10;break e;case Ux:o=9;break e;case i0:o=11;break e;case r0:o=14;break e;case qr:o=16,i=null;break e}throw Error(be(130,n==null?n:typeof n,""))}return e=Pi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function zs(n,e,t,i){return n=Pi(7,n,i,e),n.lanes=t,n}function fh(n,e,t,i){return n=Pi(22,n,i,e),n.elementType=Fx,n.lanes=t,n.stateNode={isHidden:!1},n}function Zh(n,e,t){return n=Pi(6,n,null,e),n.lanes=t,n}function Jh(n,e,t){return e=Pi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function iw(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Lh(0),this.expirationTimes=Lh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function k0(n,e,t,i,r,s,o,a,l){return n=new iw(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Pi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},S0(s),n}function rw(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Mo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function b_(n){if(!n)return ds;n=n._reactInternals;e:{if(Qs(n)!==n||n.tag!==1)throw Error(be(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ci(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(be(171))}if(n.tag===1){var t=n.type;if(ci(t))return b1(n,t,e)}return e}function C_(n,e,t,i,r,s,o,a,l){return n=k0(t,i,!0,n,r,s,o,a,l),n.context=b_(null),t=n.current,i=Qn(),r=cs(t),s=Rr(i,r),s.callback=e??null,ls(t,s,r),n.current.lanes=r,Ul(n,r,i),hi(n,i),n}function dh(n,e,t,i){var r=e.current,s=Qn(),o=cs(r);return t=b_(t),e.context===null?e.context=t:e.pendingContext=t,e=Rr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=ls(r,e,o),n!==null&&(qi(n,r,o,s),ic(n,r,o)),o}function Wc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function zg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function B0(n,e){zg(n,e),(n=n.alternate)&&zg(n,e)}function sw(){return null}var R_=typeof reportError=="function"?reportError:function(n){console.error(n)};function H0(n){this._internalRoot=n}ph.prototype.render=H0.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(be(409));dh(n,e,null,null)};ph.prototype.unmount=H0.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Ys(function(){dh(null,n,null,null)}),e[Dr]=null}};function ph(n){this._internalRoot=n}ph.prototype.unstable_scheduleHydration=function(n){if(n){var e=o1();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Jr.length&&e!==0&&e<Jr[t].priority;t++);Jr.splice(t,0,n),t===0&&l1(n)}};function G0(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function mh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function kg(){}function ow(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Wc(o);s.call(u)}}var o=C_(e,i,n,0,null,!1,!1,"",kg);return n._reactRootContainer=o,n[Dr]=o.current,dl(n.nodeType===8?n.parentNode:n),Ys(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Wc(l);a.call(u)}}var l=k0(n,0,!1,null,null,!1,!1,"",kg);return n._reactRootContainer=l,n[Dr]=l.current,dl(n.nodeType===8?n.parentNode:n),Ys(function(){dh(e,l,t,i)}),l}function gh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Wc(o);a.call(l)}}dh(e,o,n,r)}else o=ow(t,e,n,r,i);return Wc(o)}r1=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Fa(e.pendingLanes);t!==0&&(a0(e,t|1),hi(e,sn()),!(Tt&6)&&(qo=sn()+500,_s()))}break;case 13:Ys(function(){var i=Ir(n,1);if(i!==null){var r=Qn();qi(i,n,1,r)}}),B0(n,1)}};l0=function(n){if(n.tag===13){var e=Ir(n,134217728);if(e!==null){var t=Qn();qi(e,n,134217728,t)}B0(n,134217728)}};s1=function(n){if(n.tag===13){var e=cs(n),t=Ir(n,e);if(t!==null){var i=Qn();qi(t,n,e,i)}B0(n,e)}};o1=function(){return It};a1=function(n,e){var t=It;try{return It=n,e()}finally{It=t}};cd=function(n,e,t){switch(e){case"input":if(id(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=oh(i);if(!r)throw Error(be(90));zx(i),id(i,r)}}}break;case"textarea":Bx(n,t);break;case"select":e=t.value,e!=null&&Do(n,!!t.multiple,e,!1)}};qx=U0;$x=Ys;var aw={usingClientEntryPoint:!1,Events:[Ol,Ao,oh,Xx,Yx,U0]},xa={findFiberByHostInstance:Ds,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},lw={bundleType:xa.bundleType,version:xa.version,rendererPackageName:xa.rendererPackageName,rendererConfig:xa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Or.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Jx(n),n===null?null:n.stateNode},findFiberByHostInstance:xa.findFiberByHostInstance||sw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var su=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!su.isDisabled&&su.supportsFiber)try{nh=su.inject(lw),ar=su}catch{}}wi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=aw;wi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!G0(e))throw Error(be(200));return rw(n,e,null,t)};wi.createRoot=function(n,e){if(!G0(n))throw Error(be(299));var t=!1,i="",r=R_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=k0(n,1,!1,null,null,t,!1,i,r),n[Dr]=e.current,dl(n.nodeType===8?n.parentNode:n),new H0(e)};wi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(be(188)):(n=Object.keys(n).join(","),Error(be(268,n)));return n=Jx(e),n=n===null?null:n.stateNode,n};wi.flushSync=function(n){return Ys(n)};wi.hydrate=function(n,e,t){if(!mh(e))throw Error(be(200));return gh(null,n,e,!0,t)};wi.hydrateRoot=function(n,e,t){if(!G0(n))throw Error(be(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=R_;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=C_(e,null,n,1,t??null,r,!1,s,o),n[Dr]=e.current,dl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new ph(e)};wi.render=function(n,e,t){if(!mh(e))throw Error(be(200));return gh(null,n,e,!1,t)};wi.unmountComponentAtNode=function(n){if(!mh(n))throw Error(be(40));return n._reactRootContainer?(Ys(function(){gh(null,null,n,!1,function(){n._reactRootContainer=null,n[Dr]=null})}),!0):!1};wi.unstable_batchedUpdates=U0;wi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!mh(t))throw Error(be(200));if(n==null||n._reactInternals===void 0)throw Error(be(38));return gh(n,e,t,!1,i)};wi.version="18.3.1-next-f1338f8080-20240426";function P_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(P_)}catch(n){console.error(n)}}P_(),Px.exports=wi;var uw=Px.exports,L_,Bg=uw;L_=Bg.createRoot,Bg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const V0="187",cw=0,Hg=1,hw=2,cc=1,N_=2,za=3,ps=0,jn=1,Jn=2,ks=0,Qa=1,Sl=2,Gg=3,Vg=4,fw=5,yo=100,dw=101,pw=102,mw=103,gw=104,vw=200,xw=201,_w=202,yw=203,D_=204,I_=205,Mw=206,Sw=207,ww=208,Ew=209,Tw=210,Aw=211,bw=212,Cw=213,Rw=214,Vd=0,Wd=1,Xd=2,wl=3,Yd=4,qd=5,$d=6,Kd=7,vh=0,Pw=1,Lw=2,Pr=0,W0=1,X0=2,Y0=3,xh=4,q0=5,$0=6,K0=7,U_=300,$o=301,El=302,Qh=303,jh=304,qs=1e3,Ar=1001,Zd=1002,An=1003,Nw=1004,ou=1005,bn=1006,ef=1007,br=1008,_i=1009,F_=1010,O_=1011,Tl=1012,Z0=1013,ur=1014,Wi=1015,Bn=1016,J0=1017,Q0=1018,Ko=1020,z_=35902,k_=35899,B_=1021,H_=1022,Li=1023,ms=1026,is=1027,j0=1028,em=1029,$s=1030,tm=1031,nm=1033,hc=33776,fc=33777,dc=33778,pc=33779,Jd=35840,Qd=35841,jd=35842,ep=35843,tp=36196,np=37492,ip=37496,rp=37488,sp=37489,Xc=37490,op=37491,ap=37808,lp=37809,up=37810,cp=37811,hp=37812,fp=37813,dp=37814,pp=37815,mp=37816,gp=37817,vp=37818,xp=37819,_p=37820,yp=37821,Mp=36492,Sp=36494,wp=36495,Ep=36283,Tp=36284,Yc=36285,Ap=36286,Dw=3200,Zo=0,Iw=1,jr="",vi="srgb",qc="srgb-linear",$c="linear",Lt="srgb",tf=7680,Uw=519,Fw=512,Ow=513,zw=514,G_=515,kw=516,Bw=517,V_=518,W_=519,Hw=35044,Bs=35048,Wg="300 es",Xi=2e3,Al=2001;function Gw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Kc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vw(){const n=Kc("canvas");return n.style.display="block",n}const Xg={};function Yg(...n){const e="THREE."+n.shift();console.log(e,...n)}function X_(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=X_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ct(...n){n=X_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function mc(...n){const e=n.join(" ");e in Xg||(Xg[e]=!0,et(...n))}function Ww(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Xw={[Vd]:Vd,[Xd]:$d,[Yd]:Yd,[wl]:qd,[Wd]:Wd,[$d]:Xd,[Kd]:Kd,[qd]:wl};class js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nf=Math.PI/180,bp=180/Math.PI;function ra(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function Yw(n,e){return(n%e+e)%e}function rf(n,e,t){return(1-t)*n+t*e}function qw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function im(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $w(n,e){if(e.constructor===Float32Array)return n;const t=im(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Kw(n,e){if(e.constructor===Float32Array)return n;const t=im(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Am=class Am{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Am.prototype.isVector2=!0;let Ee=Am;class fi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3],h=s[o+0],p=s[o+1],g=s[o+2],M=s[o+3];if(d!==M||l!==h||u!==p||c!==g){let v=l*h+u*p+c*g+d*M;v<0&&(h=-h,p=-p,g=-g,M=-M,v=-v);let f=1-a;if(v<.9995){const m=Math.acos(v),_=Math.sin(m);f=Math.sin(f*m)/_,a=Math.sin(a*m)/_,l=l*f+h*a,u=u*f+p*a,c=c*f+g*a,d=d*f+M*a}else{l=l*f+h*a,u=u*f+p*a,c=c*f+g*a,d=d*f+M*a;const m=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=m,u*=m,c*=m,d*=m}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],d=s[o],h=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+c*d+l*p-u*h,e[t+1]=l*g+c*h+u*d-a*p,e[t+2]=u*g+c*p+a*h-l*d,e[t+3]=c*g-a*d-l*h-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),d=a(s/2),h=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*c*d+u*p*g,this._y=u*p*d-h*c*g,this._z=u*c*g+h*p*d,this._w=u*c*d-h*p*g;break;case"YXZ":this._x=h*c*d+u*p*g,this._y=u*p*d-h*c*g,this._z=u*c*g-h*p*d,this._w=u*c*d+h*p*g;break;case"ZXY":this._x=h*c*d-u*p*g,this._y=u*p*d+h*c*g,this._z=u*c*g+h*p*d,this._w=u*c*d-h*p*g;break;case"ZYX":this._x=h*c*d-u*p*g,this._y=u*p*d+h*c*g,this._z=u*c*g-h*p*d,this._w=u*c*d+h*p*g;break;case"YZX":this._x=h*c*d+u*p*g,this._y=u*p*d+h*c*g,this._z=u*c*g-h*p*d,this._w=u*c*d-h*p*g;break;case"XZY":this._x=h*c*d-u*p*g,this._y=u*p*d-h*c*g,this._z=u*c*g+h*p*d,this._w=u*c*d+h*p*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],d=t[10],h=i+a+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const bm=class bm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*u+o*d-a*c,this.y=i+l*c+a*u-s*d,this.z=r+l*d+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sf.copy(this).projectOnVector(e),this.sub(sf)}reflect(e){return this.sub(sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bm.prototype.isVector3=!0;let L=bm;const sf=new L,qg=new fi,Cm=class Cm{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],d=i[7],h=i[2],p=i[5],g=i[8],M=r[0],v=r[3],f=r[6],m=r[1],_=r[4],y=r[7],E=r[2],S=r[5],x=r[8];return s[0]=o*M+a*m+l*E,s[3]=o*v+a*_+l*S,s[6]=o*f+a*y+l*x,s[1]=u*M+c*m+d*E,s[4]=u*v+c*_+d*S,s[7]=u*f+c*y+d*x,s[2]=h*M+p*m+g*E,s[5]=h*v+p*_+g*S,s[8]=h*f+p*y+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],d=c*o-a*u,h=a*l-c*s,p=u*s-o*l,g=t*d+i*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=d*M,e[1]=(r*u-c*i)*M,e[2]=(a*i-r*o)*M,e[3]=h*M,e[4]=(c*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=p*M,e[7]=(i*l-u*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return mc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(of.makeScale(e,t)),this}rotate(e){return mc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(of.makeRotation(-e)),this}translate(e,t){return mc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(of.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cm.prototype.isMatrix3=!0;let st=Cm;const of=new st,$g=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kg=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zw(){const n={enabled:!0,workingColorSpace:qc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Lt&&(r.r=Lr(r.r),r.g=Lr(r.g),r.b=Lr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(r.r=ko(r.r),r.g=ko(r.g),r.b=ko(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===jr?$c:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qc]:{primaries:e,whitePoint:i,transfer:$c,toXYZ:$g,fromXYZ:Kg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:$g,fromXYZ:Kg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),n}const yt=Zw();function Lr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ro;class Jw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ro===void 0&&(ro=Kc("canvas")),ro.width=e.width,ro.height=e.height;const r=ro.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ro}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Kc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Lr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Lr(t[i]/255)*255):t[i]=Lr(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qw=0;class rm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qw++}),this.uuid=ra(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(af(r[o].image)):s.push(af(r[o]))}else s=af(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function af(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let jw=0;const lf=new L;class Hn extends js{constructor(e=Hn.DEFAULT_IMAGE,t=Hn.DEFAULT_MAPPING,i=Ar,r=Ar,s=bn,o=br,a=Li,l=_i,u=Hn.DEFAULT_ANISOTROPY,c=jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jw++}),this.uuid=ra(),this.name="",this.source=new rm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lf).x}get height(){return this.source.getSize(lf).y}get depth(){return this.source.getSize(lf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==U_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case Ar:e.x=e.x<0?0:1;break;case Zd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case Ar:e.y=e.y<0?0:1;break;case Zd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=U_;Hn.DEFAULT_ANISOTROPY=1;const Rm=class Rm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],d=l[8],h=l[1],p=l[5],g=l[9],M=l[2],v=l[6],f=l[10];if(Math.abs(c-h)<.01&&Math.abs(d-M)<.01&&Math.abs(g-v)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+M)<.1&&Math.abs(g+v)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(u+1)/2,y=(p+1)/2,E=(f+1)/2,S=(c+h)/4,x=(d+M)/4,w=(g+v)/4;return _>y&&_>E?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=S/i,s=x/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=w/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=x/s,r=w/s),this.set(i,r,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(d-M)*(d-M)+(h-c)*(h-c));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(d-M)/m,this.z=(h-c)/m,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rm.prototype.isVector4=!0;let Ot=Rm;class e2 extends js{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Hn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new rm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends e2{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Y_ extends Hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class t2 extends Hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const eh=class eh{constructor(e,t,i,r,s,o,a,l,u,c,d,h,p,g,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,d,h,p,g,M,v)}set(e,t,i,r,s,o,a,l,u,c,d,h,p,g,M,v){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=M,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eh().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/so.setFromMatrixColumn(e,0).length(),s=1/so.setFromMatrixColumn(e,1).length(),o=1/so.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=o*c,p=o*d,g=a*c,M=a*d;t[0]=l*c,t[4]=-l*d,t[8]=u,t[1]=p+g*u,t[5]=h-M*u,t[9]=-a*l,t[2]=M-h*u,t[6]=g+p*u,t[10]=o*l}else if(e.order==="YXZ"){const h=l*c,p=l*d,g=u*c,M=u*d;t[0]=h+M*a,t[4]=g*a-p,t[8]=o*u,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=p*a-g,t[6]=M+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*c,p=l*d,g=u*c,M=u*d;t[0]=h-M*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*c,t[9]=M-h*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*c,p=o*d,g=a*c,M=a*d;t[0]=l*c,t[4]=g*u-p,t[8]=h*u+M,t[1]=l*d,t[5]=M*u+h,t[9]=p*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*u,g=a*l,M=a*u;t[0]=l*c,t[4]=M-h*d,t[8]=g*d+p,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*d+g,t[10]=h-M*d}else if(e.order==="XZY"){const h=o*l,p=o*u,g=a*l,M=a*u;t[0]=l*c,t[4]=-d,t[8]=u*c,t[1]=h*d+M,t[5]=o*c,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*c,t[10]=M*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n2,e,i2)}lookAt(e,t,i){const r=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Hr.crossVectors(i,di),Hr.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Hr.crossVectors(i,di)),Hr.normalize(),au.crossVectors(di,Hr),r[0]=Hr.x,r[4]=au.x,r[8]=di.x,r[1]=Hr.y,r[5]=au.y,r[9]=di.y,r[2]=Hr.z,r[6]=au.z,r[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],d=i[5],h=i[9],p=i[13],g=i[2],M=i[6],v=i[10],f=i[14],m=i[3],_=i[7],y=i[11],E=i[15],S=r[0],x=r[4],w=r[8],P=r[12],C=r[1],U=r[5],H=r[9],Z=r[13],O=r[2],ee=r[6],le=r[10],j=r[14],K=r[3],N=r[7],F=r[11],B=r[15];return s[0]=o*S+a*C+l*O+u*K,s[4]=o*x+a*U+l*ee+u*N,s[8]=o*w+a*H+l*le+u*F,s[12]=o*P+a*Z+l*j+u*B,s[1]=c*S+d*C+h*O+p*K,s[5]=c*x+d*U+h*ee+p*N,s[9]=c*w+d*H+h*le+p*F,s[13]=c*P+d*Z+h*j+p*B,s[2]=g*S+M*C+v*O+f*K,s[6]=g*x+M*U+v*ee+f*N,s[10]=g*w+M*H+v*le+f*F,s[14]=g*P+M*Z+v*j+f*B,s[3]=m*S+_*C+y*O+E*K,s[7]=m*x+_*U+y*ee+E*N,s[11]=m*w+_*H+y*le+E*F,s[15]=m*P+_*Z+y*j+E*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],d=e[6],h=e[10],p=e[14],g=e[3],M=e[7],v=e[11],f=e[15],m=l*p-u*h,_=a*p-u*d,y=a*h-l*d,E=o*p-u*c,S=o*h-l*c,x=o*d-a*c;return t*(M*m-v*_+f*y)-i*(g*m-v*E+f*S)+r*(g*_-M*E+f*x)-s*(g*y-M*S+v*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],d=e[9],h=e[10],p=e[11],g=e[12],M=e[13],v=e[14],f=e[15],m=t*a-i*o,_=t*l-r*o,y=t*u-s*o,E=i*l-r*a,S=i*u-s*a,x=r*u-s*l,w=c*M-d*g,P=c*v-h*g,C=c*f-p*g,U=d*v-h*M,H=d*f-p*M,Z=h*f-p*v,O=m*Z-_*H+y*U+E*C-S*P+x*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ee=1/O;return e[0]=(a*Z-l*H+u*U)*ee,e[1]=(r*H-i*Z-s*U)*ee,e[2]=(M*x-v*S+f*E)*ee,e[3]=(h*S-d*x-p*E)*ee,e[4]=(l*C-o*Z-u*P)*ee,e[5]=(t*Z-r*C+s*P)*ee,e[6]=(v*y-g*x-f*_)*ee,e[7]=(c*x-h*y+p*_)*ee,e[8]=(o*H-a*C+u*w)*ee,e[9]=(i*C-t*H-s*w)*ee,e[10]=(g*S-M*y+f*m)*ee,e[11]=(d*y-c*S-p*m)*ee,e[12]=(a*P-o*U-l*w)*ee,e[13]=(t*U-i*P+r*w)*ee,e[14]=(M*_-g*E-v*m)*ee,e[15]=(c*E-d*_+h*m)*ee,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,d=a+a,h=s*u,p=s*c,g=s*d,M=o*c,v=o*d,f=a*d,m=l*u,_=l*c,y=l*d,E=i.x,S=i.y,x=i.z;return r[0]=(1-(M+f))*E,r[1]=(p+y)*E,r[2]=(g-_)*E,r[3]=0,r[4]=(p-y)*S,r[5]=(1-(h+f))*S,r[6]=(v+m)*S,r[7]=0,r[8]=(g+_)*x,r[9]=(v-m)*x,r[10]=(1-(h+M))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=so.set(r[0],r[1],r[2]).length();const a=so.set(r[4],r[5],r[6]).length(),l=so.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Oi.copy(this);const u=1/o,c=1/a,d=1/l;return Oi.elements[0]*=u,Oi.elements[1]*=u,Oi.elements[2]*=u,Oi.elements[4]*=c,Oi.elements[5]*=c,Oi.elements[6]*=c,Oi.elements[8]*=d,Oi.elements[9]*=d,Oi.elements[10]*=d,t.setFromRotationMatrix(Oi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Xi,l=!1){const u=this.elements,c=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let g,M;if(l)g=s/(o-s),M=o*s/(o-s);else if(a===Xi)g=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===Al)g=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Xi,l=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,M;if(l)g=1/(o-s),M=o/(o-s);else if(a===Xi)g=-2/(o-s),M=-(o+s)/(o-s);else if(a===Al)g=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};eh.prototype.isMatrix4=!0;let ut=eh;const so=new L,Oi=new ut,n2=new L(0,0,0),i2=new L(1,1,1),Hr=new L,au=new L,di=new L,Zg=new ut,Jg=new fi;class ei{constructor(e=0,t=0,i=0,r=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jg.setFromEuler(this),this.setFromQuaternion(Jg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class q_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let r2=0;const Qg=new L,oo=new fi,dr=new ut,lu=new L,_a=new L,s2=new L,o2=new fi,jg=new L(1,0,0),ev=new L(0,1,0),tv=new L(0,0,1),nv={type:"added"},a2={type:"removed"},ao={type:"childadded",child:null},uf={type:"childremoved",child:null};class pn extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new L,t=new ei,i=new fi,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new st}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new q_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(jg,e)}rotateY(e){return this.rotateOnAxis(ev,e)}rotateZ(e){return this.rotateOnAxis(tv,e)}translateOnAxis(e,t){return Qg.copy(e).applyQuaternion(this.quaternion),this.position.add(Qg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jg,e)}translateY(e){return this.translateOnAxis(ev,e)}translateZ(e){return this.translateOnAxis(tv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?lu.copy(e):lu.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(_a,lu,this.up):dr.lookAt(lu,_a,this.up),this.quaternion.setFromRotationMatrix(dr),r&&(dr.extractRotation(r.matrixWorld),oo.setFromRotationMatrix(dr),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nv),ao.child=e,this.dispatchEvent(ao),ao.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a2),uf.child=e,this.dispatchEvent(uf),uf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nv),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,s2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,o2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}pn.DEFAULT_UP=new L(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class tn extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const l2={type:"move"};class cf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const v=t.getJointPose(M,i),f=this._getHandJoint(u,M);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),p=.02,g=.005;u.inputState.pinching&&h>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const $_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gr={h:0,s:0,l:0},uu={h:0,s:0,l:0};function hf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Le{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=yt.workingColorSpace){if(e=Yw(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=hf(o,s,e+1/3),this.g=hf(o,s,e),this.b=hf(o,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,t=vi){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){const i=$_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}copyLinearToSRGB(e){return this.r=ko(e.r),this.g=ko(e.g),this.b=ko(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return yt.workingToColorSpace(On.copy(this),e),Math.round(pt(On.r*255,0,255))*65536+Math.round(pt(On.g*255,0,255))*256+Math.round(pt(On.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(On.copy(this),t);const i=On.r,r=On.g,s=On.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const d=o-a;switch(u=c<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=vi){yt.workingToColorSpace(On.copy(this),e);const t=On.r,i=On.g,r=On.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Gr),this.setHSL(Gr.h+e,Gr.s+t,Gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gr),e.getHSL(uu);const i=rf(Gr.h,uu.h,t),r=rf(Gr.s,uu.s,t),s=rf(Gr.l,uu.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Le;Le.NAMES=$_;class sm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new sm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class om extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const zi=new L,pr=new L,ff=new L,mr=new L,lo=new L,uo=new L,iv=new L,df=new L,pf=new L,mf=new L,gf=new Ot,vf=new Ot,xf=new Ot;class Vi{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),zi.subVectors(e,t),r.cross(zi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){zi.subVectors(r,t),pr.subVectors(i,t),ff.subVectors(e,t);const o=zi.dot(zi),a=zi.dot(pr),l=zi.dot(ff),u=pr.dot(pr),c=pr.dot(ff),d=o*u-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,p=(u*l-a*c)*h,g=(o*c-a*l)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,mr)===null?!1:mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mr.x),l.addScaledVector(o,mr.y),l.addScaledVector(a,mr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return gf.setScalar(0),vf.setScalar(0),xf.setScalar(0),gf.fromBufferAttribute(e,t),vf.fromBufferAttribute(e,i),xf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(gf,s.x),o.addScaledVector(vf,s.y),o.addScaledVector(xf,s.z),o}static isFrontFacing(e,t,i,r){return zi.subVectors(i,t),pr.subVectors(e,t),zi.cross(pr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),pr.subVectors(this.a,this.b),zi.cross(pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Vi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;lo.subVectors(r,i),uo.subVectors(s,i),df.subVectors(e,i);const l=lo.dot(df),u=uo.dot(df);if(l<=0&&u<=0)return t.copy(i);pf.subVectors(e,r);const c=lo.dot(pf),d=uo.dot(pf);if(c>=0&&d<=c)return t.copy(r);const h=l*d-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(lo,o);mf.subVectors(e,s);const p=lo.dot(mf),g=uo.dot(mf);if(g>=0&&p<=g)return t.copy(s);const M=p*u-l*g;if(M<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(uo,a);const v=c*g-p*d;if(v<=0&&d-c>=0&&p-g>=0)return iv.subVectors(s,r),a=(d-c)/(d-c+(p-g)),t.copy(r).addScaledVector(iv,a);const f=1/(v+M+h);return o=M*f,a=h*f,t.copy(i).addScaledVector(lo,o).addScaledVector(uo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ys{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ki):ki.fromBufferAttribute(s,o),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cu.copy(i.boundingBox)),cu.applyMatrix4(e.matrixWorld),this.union(cu)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),hu.subVectors(this.max,ya),co.subVectors(e.a,ya),ho.subVectors(e.b,ya),fo.subVectors(e.c,ya),Vr.subVectors(ho,co),Wr.subVectors(fo,ho),Es.subVectors(co,fo);let t=[0,-Vr.z,Vr.y,0,-Wr.z,Wr.y,0,-Es.z,Es.y,Vr.z,0,-Vr.x,Wr.z,0,-Wr.x,Es.z,0,-Es.x,-Vr.y,Vr.x,0,-Wr.y,Wr.x,0,-Es.y,Es.x,0];return!_f(t,co,ho,fo,hu)||(t=[1,0,0,0,1,0,0,0,1],!_f(t,co,ho,fo,hu))?!1:(fu.crossVectors(Vr,Wr),t=[fu.x,fu.y,fu.z],_f(t,co,ho,fo,hu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gr=[new L,new L,new L,new L,new L,new L,new L,new L],ki=new L,cu=new ys,co=new L,ho=new L,fo=new L,Vr=new L,Wr=new L,Es=new L,ya=new L,hu=new L,fu=new L,Ts=new L;function _f(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ts.fromArray(n,s);const a=r.x*Math.abs(Ts.x)+r.y*Math.abs(Ts.y)+r.z*Math.abs(Ts.z),l=e.dot(Ts),u=t.dot(Ts),c=i.dot(Ts);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const an=new L,du=new Ee;let u2=0;class cn extends js{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hw,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=e!==void 0?im(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)du.fromBufferAttribute(this,t),du.applyMatrix3(e),this.setXY(t,du.x,du.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$w(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kw(e,this.array)}}class K_ extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Z_ extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ke extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const c2=new ys,Ma=new L,yf=new L;class eo{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):c2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);const t=Ma.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ma,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(yf)),this.expandByPoint(Ma.copy(e.center).sub(yf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let h2=0;const Ti=new ut,Mf=new pn,po=new L,pi=new ys,Sa=new ys,yn=new L;class Ut extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h2++}),this.uuid=ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gw(e)?Z_:K_)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new st().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,i){return Ti.makeTranslation(e,t,i),this.applyMatrix4(Ti),this}scale(e,t,i){return Ti.makeScale(e,t,i),this.applyMatrix4(Ti),this}lookAt(e){return Mf.lookAt(e),Mf.updateMatrix(),this.applyMatrix4(Mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];pi.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new eo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(pi.min,Sa.min),pi.expandByPoint(yn),yn.addVectors(pi.max,Sa.max),pi.expandByPoint(yn)):(pi.expandByPoint(Sa.min),pi.expandByPoint(Sa.max))}pi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)yn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(yn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)yn.fromBufferAttribute(a,u),l&&(po.fromBufferAttribute(e,u),yn.add(po)),r=Math.max(r,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new L,l[P]=new L;const c=new L,d=new L,h=new L,p=new Ee,g=new Ee,M=new Ee,v=new L,f=new L;function m(P,C,U){u[P]=u[C]=u[U]=1,c.fromBufferAttribute(i,P),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,U),p.fromBufferAttribute(s,P),g.fromBufferAttribute(s,C),M.fromBufferAttribute(s,U),d.sub(c),h.sub(c),g.sub(p),M.sub(p);const H=1/(g.x*M.y-M.x*g.y);isFinite(H)&&(v.copy(d).multiplyScalar(M.y).addScaledVector(h,-g.y).multiplyScalar(H),f.copy(h).multiplyScalar(g.x).addScaledVector(d,-M.x).multiplyScalar(H),a[P].add(v),a[C].add(v),a[U].add(v),l[P].add(f),l[C].add(f),l[U].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,C=_.length;P<C;++P){const U=_[P],H=U.start,Z=U.count;for(let O=H,ee=H+Z;O<ee;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const y=new L,E=new L,S=new L,x=new L;function w(P){S.fromBufferAttribute(r,P),x.copy(S);const C=a[P];y.copy(C),y.sub(S.multiplyScalar(S.dot(C))).normalize(),E.crossVectors(x,C);const H=E.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,H)}for(let P=0,C=i.count;P<C;++P)u[P]&&w(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new L,s=new L,o=new L,a=new L,l=new L,u=new L,c=new L,d=new L;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),M=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,v),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,d=a.normalized,h=new u.constructor(l.length*c);let p=0,g=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*c;for(let f=0;f<c;f++)h[g++]=u[p++]}return new cn(h,c,d)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,d=u.length;c<d;c++){const h=u[c],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let d=0,h=u.length;d<h;d++){const p=u[d];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],d=s[u];for(let h=0,p=d.length;h<p;h++)c.push(d[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sf=new L,f2=new L,d2=new st;class Sr{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Sf.subVectors(i,t).cross(f2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Sf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||d2.getNormalMatrix(e),r=this.coplanarPoint(Sf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let p2=0;class cr extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p2++}),this.uuid=ra(),this.name="",this.type="Material",this.blending=Qa,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=D_,this.blendDst=I_,this.blendEquation=yo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=wl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tf,this.stencilZFail=tf,this.stencilZPass=tf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Sr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const vr=new L,wf=new L,pu=new L,mu=new L;class am{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){wf.copy(e).add(t).multiplyScalar(.5),pu.copy(t).sub(e).normalize(),mu.copy(this.origin).sub(wf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(pu),a=mu.dot(this.direction),l=-mu.dot(pu),u=mu.lengthSq(),c=Math.abs(1-o*o);let d,h,p,g;if(c>0)if(d=o*l-a,h=o*a-l,g=s*c,d>=0)if(h>=-g)if(h<=g){const M=1/c;d*=M,h*=M,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+u}else h=s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+u;else h=-s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+u;else h<=-g?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+u):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+u):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+u);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(wf).addScaledVector(pu,h),p}intersectSphere(e,t){if(e.radius<0)return null;vr.subVectors(e.center,this.origin);const i=vr.dot(this.direction),r=vr.dot(vr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(s=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,d=e.x-o.x,h=e.y-o.y,p=e.z-o.z,g=t.x-o.x,M=t.y-o.y,v=t.z-o.z,f=i.x-o.x,m=i.y-o.y,_=i.z-o.z,y=Math.abs(l),E=Math.abs(u),S=Math.abs(c);let x,w,P,C,U,H,Z,O,ee,le,j,K;if(y>=E&&y>=S?(P=l,H=d,ee=g,K=f,l>=0?(x=u,w=c,C=h,U=p,Z=M,O=v,le=m,j=_):(x=c,w=u,C=p,U=h,Z=v,O=M,le=_,j=m)):E>=S?(P=u,H=h,ee=M,K=m,u>=0?(x=c,w=l,C=p,U=d,Z=v,O=g,le=_,j=f):(x=l,w=c,C=d,U=p,Z=g,O=v,le=f,j=_)):(P=c,H=p,ee=v,K=_,c>=0?(x=l,w=u,C=d,U=h,Z=g,O=M,le=f,j=m):(x=u,w=l,C=h,U=d,Z=M,O=g,le=m,j=f)),P===0)return null;const N=x/P,F=w/P,B=1/P,se=C-N*H,xe=U-F*H,J=Z-N*ee,de=O-F*ee,ge=le-N*K,Me=j-F*K,ve=ge*de-Me*J,Ce=se*Me-xe*ge,Ze=J*xe-de*se;if(r){if(ve<0||Ce<0||Ze<0)return null}else if((ve<0||Ce<0||Ze<0)&&(ve>0||Ce>0||Ze>0))return null;const De=ve+Ce+Ze;if(De===0)return null;const Je=B*(ve*H+Ce*ee+Ze*K);return(De>0?Je<0:Je>0)?null:this.at(Je/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _h extends cr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rv=new ut,As=new am,gu=new eo,sv=new L,vu=new L,xu=new L,_u=new L,Ef=new L,yu=new L,ov=new L,Mu=new L;class mn extends pn{constructor(e=new Ut,t=new _h){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){yu.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],d=s[l];c!==0&&(Ef.fromBufferAttribute(d,e),o?yu.addScaledVector(Ef,c):yu.addScaledVector(Ef.sub(t),c))}t.add(yu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gu.copy(i.boundingSphere),gu.applyMatrix4(s),As.copy(e.ray).recast(e.near),!(gu.containsPoint(As.origin)===!1&&(As.intersectSphere(gu,sv)===null||As.origin.distanceToSquared(sv)>(e.far-e.near)**2))&&(rv.copy(s).invert(),As.copy(e.ray).applyMatrix4(rv),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=h.length;g<M;g++){const v=h[g],f=o[v.materialIndex],m=Math.max(v.start,p.start),_=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let y=m,E=_;y<E;y+=3){const S=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);r=Su(this,f,e,i,u,c,d,S,x,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let v=g,f=M;v<f;v+=3){const m=a.getX(v),_=a.getX(v+1),y=a.getX(v+2);r=Su(this,o,e,i,u,c,d,m,_,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=h.length;g<M;g++){const v=h[g],f=o[v.materialIndex],m=Math.max(v.start,p.start),_=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let y=m,E=_;y<E;y+=3){const S=y,x=y+1,w=y+2;r=Su(this,f,e,i,u,c,d,S,x,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let v=g,f=M;v<f;v+=3){const m=v,_=v+1,y=v+2;r=Su(this,o,e,i,u,c,d,m,_,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function m2(n,e,t,i,r,s,o,a){let l;if(e.side===jn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ps,a),l===null)return null;Mu.copy(a),Mu.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Mu);return u<t.near||u>t.far?null:{distance:u,point:Mu.clone(),object:n}}function Su(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,vu),n.getVertexPosition(l,xu),n.getVertexPosition(u,_u);const c=m2(n,e,t,i,vu,xu,_u,ov);if(c){const d=new L;Vi.getBarycoord(ov,vu,xu,_u,d),r&&(c.uv=Vi.getInterpolatedAttribute(r,a,l,u,d,new Ee)),s&&(c.uv1=Vi.getInterpolatedAttribute(s,a,l,u,d,new Ee)),o&&(c.normal=Vi.getInterpolatedAttribute(o,a,l,u,d,new L),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a,b:l,c:u,normal:new L,materialIndex:0};Vi.getNormal(vu,xu,_u,h.normal),c.face=h,c.barycoord=d}return c}class yh extends Hn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=An,c=An,d,h){super(null,o,a,l,u,c,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ui extends cn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mo=new ut,av=new ut,wu=[],lv=new ys,g2=new ut,wa=new mn,Ea=new eo;class $i extends mn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,g2)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ys),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),lv.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(lv)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new eo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Ea.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(i),e.ray.intersectsSphere(Ea)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,mo),av.multiplyMatrices(i,mo),wa.matrixWorld=av,wa.raycast(e,wu);for(let o=0,a=wu.length;o<a;o++){const l=wu[o];l.instanceId=s,l.object=this,t.push(l)}wu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new yh(new Float32Array(r*this.count),r,this.count,j0,Wi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const bs=new eo,v2=new Ee(.5,.5),Eu=new L;class bl{constructor(e=new Sr,t=new Sr,i=new Sr,r=new Sr,s=new Sr,o=new Sr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],d=s[5],h=s[6],p=s[7],g=s[8],M=s[9],v=s[10],f=s[11],m=s[12],_=s[13],y=s[14],E=s[15];if(r[0].setComponents(u-o,p-c,f-g,E-m).normalize(),r[1].setComponents(u+o,p+c,f+g,E+m).normalize(),r[2].setComponents(u+a,p+d,f+M,E+_).normalize(),r[3].setComponents(u-a,p-d,f-M,E-_).normalize(),i)r[4].setComponents(l,h,v,y).normalize(),r[5].setComponents(u-l,p-h,f-v,E-y).normalize();else if(r[4].setComponents(u-l,p-h,f-v,E-y).normalize(),t===Xi)r[5].setComponents(u+l,p+h,f+v,E+y).normalize();else if(t===Al)r[5].setComponents(l,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);const t=v2.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Eu.x=r.normal.x>0?e.max.x:e.min.x,Eu.y=r.normal.y>0?e.max.y:e.min.y,Eu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Eu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const uv=new ut;class lm{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];uv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new bl),i[r].setFromProjectionMatrix(uv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new lm().copy(this)}}class x2 extends cr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Zc=new L,Jc=new L,cv=new ut,Ta=new am,Tu=new eo,Tf=new L,hv=new L;class _2 extends pn{constructor(e=new Ut,t=new x2){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Zc.fromBufferAttribute(t,r-1),Jc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Zc.distanceTo(Jc);e.setAttribute("lineDistance",new Ke(i,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tu.copy(i.boundingSphere),Tu.applyMatrix4(r),Tu.radius+=s,e.ray.intersectsSphere(Tu)===!1)return;cv.copy(r).invert(),Ta.copy(e.ray).applyMatrix4(cv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){const p=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let M=p,v=g-1;M<v;M+=u){const f=c.getX(M),m=c.getX(M+1),_=Au(this,e,Ta,l,f,m,M);_&&t.push(_)}if(this.isLineLoop){const M=c.getX(g-1),v=c.getX(p),f=Au(this,e,Ta,l,M,v,g-1);f&&t.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let M=p,v=g-1;M<v;M+=u){const f=Au(this,e,Ta,l,M,M+1,M);f&&t.push(f)}if(this.isLineLoop){const M=Au(this,e,Ta,l,g-1,p,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Au(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Zc.fromBufferAttribute(a,r),Jc.fromBufferAttribute(a,s),t.distanceSqToSegment(Zc,Jc,Tf,hv)>i)return;Tf.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Tf);if(!(u<e.near||u>e.far))return{distance:u,point:hv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const fv=new L,dv=new L;class y2 extends _2{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)fv.fromBufferAttribute(t,r),dv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+fv.distanceTo(dv);e.setAttribute("lineDistance",new Ke(i,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class M2 extends cr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const pv=new ut,Cp=new am,bu=new eo,Cu=new L;class S2 extends pn{constructor(e=new Ut,t=new M2){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bu.copy(i.boundingSphere),bu.applyMatrix4(r),bu.radius+=s,e.ray.intersectsSphere(bu)===!1)return;pv.copy(r).invert(),Cp.copy(e.ray).applyMatrix4(pv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,d=i.attributes.position;if(u!==null){const h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=h,M=p;g<M;g++){const v=u.getX(g);Cu.fromBufferAttribute(d,v),mv(Cu,v,l,r,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=h,M=p;g<M;g++)Cu.fromBufferAttribute(d,g),mv(Cu,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function mv(n,e,t,i,r,s,o){const a=Cp.distanceSqToPoint(n);if(a<t){const l=new L;Cp.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class J_ extends Hn{constructor(e=[],t=$o,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Q_ extends Hn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jo extends Hn{constructor(e,t,i=ur,r,s,o,a=An,l=An,u,c=ms,d=1){if(c!==ms&&c!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class j_ extends Jo{constructor(e,t=ur,i=$o,r,s,o=An,a=An,l,u=ms){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ey extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class sa extends Ut{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(d,2));function g(M,v,f,m,_,y,E,S,x,w,P){const C=y/x,U=E/w,H=y/2,Z=E/2,O=S/2,ee=x+1,le=w+1;let j=0,K=0;const N=new L;for(let F=0;F<le;F++){const B=F*U-Z;for(let se=0;se<ee;se++){const xe=se*C-H;N[M]=xe*m,N[v]=B*_,N[f]=O,u.push(N.x,N.y,N.z),N[M]=0,N[v]=0,N[f]=S>0?1:-1,c.push(N.x,N.y,N.z),d.push(se/x),d.push(1-F/w),j+=1}}for(let F=0;F<w;F++)for(let B=0;B<x;B++){const se=h+B+ee*F,xe=h+B+ee*(F+1),J=h+(B+1)+ee*(F+1),de=h+(B+1)+ee*F;l.push(se,xe,de),l.push(xe,J,de),K+=6}a.addGroup(p,K,P),p+=K,h+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class kl extends Ut{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new L,c=new Ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const p=i+d/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[h]/e+1)/2,c.y=(o[h+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Rn extends Ut{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],d=[],h=[],p=[];let g=0;const M=[],v=i/2;let f=0;m(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(p,2));function m(){const y=new L,E=new L;let S=0;const x=(t-e)/i;for(let w=0;w<=s;w++){const P=[],C=w/s,U=C*(t-e)+e;for(let H=0;H<=r;H++){const Z=H/r,O=Z*l+a,ee=Math.sin(O),le=Math.cos(O);E.x=U*ee,E.y=-C*i+v,E.z=U*le,d.push(E.x,E.y,E.z),y.set(ee,x,le).normalize(),h.push(y.x,y.y,y.z),p.push(Z,1-C),P.push(g++)}M.push(P)}for(let w=0;w<r;w++)for(let P=0;P<s;P++){const C=M[P][w],U=M[P+1][w],H=M[P+1][w+1],Z=M[P][w+1];(e>0||P!==0)&&(c.push(C,U,Z),S+=3),(t>0||P!==s-1)&&(c.push(U,H,Z),S+=3)}u.addGroup(f,S,0),f+=S}function _(y){const E=g,S=new Ee,x=new L;let w=0;const P=y===!0?e:t,C=y===!0?1:-1;for(let H=1;H<=r;H++)d.push(0,v*C,0),h.push(0,C,0),p.push(.5,.5),g++;const U=g;for(let H=0;H<=r;H++){const O=H/r*l+a,ee=Math.cos(O),le=Math.sin(O);x.x=P*le,x.y=v*C,x.z=P*ee,d.push(x.x,x.y,x.z),h.push(0,C,0),S.x=ee*.5+.5,S.y=le*.5*C+.5,p.push(S.x,S.y),g++}for(let H=0;H<r;H++){const Z=E+H,O=U+H;y===!0?c.push(O,O+1,Z):c.push(O+1,O,Z),w+=3}u.addGroup(f,w,y===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fr extends Rn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Fr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class um extends Ut{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(s.slice(),3)),this.setAttribute("uv",new Ke(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const _=new L,y=new L,E=new L;for(let S=0;S<t.length;S+=3)p(t[S+0],_),p(t[S+1],y),p(t[S+2],E),l(_,y,E,m)}function l(m,_,y,E){const S=E+1,x=[];for(let w=0;w<=S;w++){x[w]=[];const P=m.clone().lerp(y,w/S),C=_.clone().lerp(y,w/S),U=S-w;for(let H=0;H<=U;H++)H===0&&w===S?x[w][H]=P:x[w][H]=P.clone().lerp(C,H/U)}for(let w=0;w<S;w++)for(let P=0;P<2*(S-w)-1;P++){const C=Math.floor(P/2);P%2===0?(h(x[w][C+1]),h(x[w+1][C]),h(x[w][C])):(h(x[w][C+1]),h(x[w+1][C+1]),h(x[w+1][C]))}}function u(m){const _=new L;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(m),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function c(){const m=new L;for(let _=0;_<s.length;_+=3){m.x=s[_+0],m.y=s[_+1],m.z=s[_+2];const y=v(m)/2/Math.PI+.5,E=f(m)/Math.PI+.5;o.push(y,1-E)}g(),d()}function d(){for(let m=0;m<o.length;m+=6){const _=o[m+0],y=o[m+2],E=o[m+4],S=Math.max(_,y,E),x=Math.min(_,y,E);S>.9&&x<.1&&(_<.2&&(o[m+0]+=1),y<.2&&(o[m+2]+=1),E<.2&&(o[m+4]+=1))}}function h(m){s.push(m.x,m.y,m.z)}function p(m,_){const y=m*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){const m=new L,_=new L,y=new L,E=new L,S=new Ee,x=new Ee,w=new Ee;for(let P=0,C=0;P<s.length;P+=9,C+=6){m.set(s[P+0],s[P+1],s[P+2]),_.set(s[P+3],s[P+4],s[P+5]),y.set(s[P+6],s[P+7],s[P+8]),S.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),w.set(o[C+4],o[C+5]),E.copy(m).add(_).add(y).divideScalar(3);const U=v(E);M(S,C+0,m,U),M(x,C+2,_,U),M(w,C+4,y,U)}}function M(m,_,y,E){E<0&&m.x===1&&(o[_]=m.x-1),y.x===0&&y.z===0&&(o[_]=E/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function f(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new um(e.vertices,e.indices,e.radius,e.detail)}}class hr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],h=i[r+1]-c,p=(o-c)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ee:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new L,r=[],s=[],o=[],a=new L,l=new ut;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new L)}s[0]=new L,o[0]=new L;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),d<=u&&(u=d,i.set(0,1,0)),h<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(pt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(pt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class cm extends hr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=u-this.aY;l=h*c-p*d+this.aX,u=h*d+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class w2 extends cm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,d){let h=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+d)+(l-a)/d;h*=c,p*=c,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const gv=new L,vv=new L,Af=new hm,bf=new hm,Cf=new hm;class ty extends hr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(vv.subVectors(r[0],r[1]).add(r[0]),u=vv);const d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(gv.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=gv),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(d),p),M=Math.pow(d.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(c),p);M<1e-4&&(M=1),g<1e-4&&(g=M),v<1e-4&&(v=M),Af.initNonuniformCatmullRom(u.x,d.x,h.x,c.x,g,M,v),bf.initNonuniformCatmullRom(u.y,d.y,h.y,c.y,g,M,v),Cf.initNonuniformCatmullRom(u.z,d.z,h.z,c.z,g,M,v)}else this.curveType==="catmullrom"&&(Af.initCatmullRom(u.x,d.x,h.x,c.x,this.tension),bf.initCatmullRom(u.y,d.y,h.y,c.y,this.tension),Cf.initCatmullRom(u.z,d.z,h.z,c.z,this.tension));return i.set(Af.calc(l),bf.calc(l),Cf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function xv(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function E2(n,e){const t=1-n;return t*t*e}function T2(n,e){return 2*(1-n)*n*e}function A2(n,e){return n*n*e}function ja(n,e,t,i){return E2(n,e)+T2(n,t)+A2(n,i)}function b2(n,e){const t=1-n;return t*t*t*e}function C2(n,e){const t=1-n;return 3*t*t*n*e}function R2(n,e){return 3*(1-n)*n*n*e}function P2(n,e){return n*n*n*e}function el(n,e,t,i,r){return b2(n,e)+C2(n,t)+R2(n,i)+P2(n,r)}class ny extends hr{constructor(e=new Ee,t=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ee){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(el(e,r.x,s.x,o.x,a.x),el(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class L2 extends hr{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(el(e,r.x,s.x,o.x,a.x),el(e,r.y,s.y,o.y,a.y),el(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class iy extends hr{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class N2 extends hr{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ry extends hr{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ja(e,r.x,s.x,o.x),ja(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sy extends hr{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ja(e,r.x,s.x,o.x),ja(e,r.y,s.y,o.y),ja(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class oy extends hr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(xv(a,l.x,u.x,c.x,d.x),xv(a,l.y,u.y,c.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}}var Rp=Object.freeze({__proto__:null,ArcCurve:w2,CatmullRomCurve3:ty,CubicBezierCurve:ny,CubicBezierCurve3:L2,EllipseCurve:cm,LineCurve:iy,LineCurve3:N2,QuadraticBezierCurve:ry,QuadraticBezierCurve3:sy,SplineCurve:oy});class D2 extends hr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rp[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Rp[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class _v extends D2{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new iy(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new ry(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new ny(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r),new Ee(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new oy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new cm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ay extends _v{constructor(e){super(e),this.uuid=ra(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new _v().fromJSON(r))}return this}}function I2(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=ly(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=k2(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,d=l;for(let h=t;h<r;h+=t){const p=n[h],g=n[h+1];p<a&&(a=p),g<l&&(l=g),p>c&&(c=p),g>d&&(d=g)}u=Math.max(c-a,d-l),u=u!==0?32767/u:0}return Cl(s,o,t,a,l,u,0),o}function ly(n,e,t,i,r){let s;if(r===Z2(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=yv(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=yv(o/i|0,n[o],n[o+1],s);return s&&Qo(s,s.next)&&(Pl(s),s=s.next),s}function Ks(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Qo(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Pl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Cl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&W2(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?F2(n,i,r,s):U2(n)){e.push(l.i,n.i,u.i),Pl(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=O2(Ks(n),e),Cl(n,e,t,i,r,s,2)):o===2&&z2(n,e,t,i,r,s):Cl(Ks(n),e,t,i,r,s,1);break}}}function U2(n){const e=n.prev,t=n,i=n.next;if(Zt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),d=Math.min(a,l,u),h=Math.max(r,s,o),p=Math.max(a,l,u);let g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=h&&g.y>=d&&g.y<=p&&ka(r,a,s,l,o,u,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function F2(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Zt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,d=s.y,h=o.y,p=Math.min(a,l,u),g=Math.min(c,d,h),M=Math.max(a,l,u),v=Math.max(c,d,h),f=Pp(p,g,e,t,i),m=Pp(M,v,e,t,i);let _=n.prevZ,y=n.nextZ;for(;_&&_.z>=f&&y&&y.z<=m;){if(_.x>=p&&_.x<=M&&_.y>=g&&_.y<=v&&_!==r&&_!==o&&ka(a,c,l,d,u,h,_.x,_.y)&&Zt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=M&&y.y>=g&&y.y<=v&&y!==r&&y!==o&&ka(a,c,l,d,u,h,y.x,y.y)&&Zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=M&&_.y>=g&&_.y<=v&&_!==r&&_!==o&&ka(a,c,l,d,u,h,_.x,_.y)&&Zt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=m;){if(y.x>=p&&y.x<=M&&y.y>=g&&y.y<=v&&y!==r&&y!==o&&ka(a,c,l,d,u,h,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function O2(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Qo(i,r)&&cy(i,t,t.next,r)&&Rl(i,r)&&Rl(r,i)&&(e.push(i.i,t.i,r.i),Pl(t),Pl(t.next),t=n=r),t=t.next}while(t!==n);return Ks(t)}function z2(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&q2(o,a)){let l=hy(o,a);o=Ks(o,o.next),l=Ks(l,l.next),Cl(o,e,t,i,r,s,0),Cl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function k2(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=ly(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(Y2(u))}r.sort(B2);for(let s=0;s<r.length;s++)t=H2(r[s],t);return t}function B2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function H2(n,e){const t=G2(n,e);if(!t)return e;const i=hy(t,n);return Ks(i,i.next),Ks(t,t.next)}function G2(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Qo(n,t))return t;do{if(Qo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&uy(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);Rl(t,n)&&(d<c||d===c&&(t.x>o.x||t.x===o.x&&V2(o,t)))&&(o=t,c=d)}t=t.next}while(t!==a);return o}function V2(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function W2(n,e,t,i){let r=n;do r.z===0&&(r.z=Pp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,X2(r)}function X2(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Pp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Y2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function uy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ka(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&uy(n,e,t,i,r,s,o,a)}function q2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!$2(n,e)&&(Rl(n,e)&&Rl(e,n)&&K2(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||Qo(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Qo(n,e){return n.x===e.x&&n.y===e.y}function cy(n,e,t,i){const r=Pu(Zt(n,e,t)),s=Pu(Zt(n,e,i)),o=Pu(Zt(t,i,n)),a=Pu(Zt(t,i,e));return!!(r!==s&&o!==a||r===0&&Ru(n,t,e)||s===0&&Ru(n,i,e)||o===0&&Ru(t,n,i)||a===0&&Ru(t,e,i))}function Ru(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Pu(n){return n>0?1:n<0?-1:0}function $2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&cy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Rl(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function K2(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function hy(n,e){const t=Lp(n.i,n.x,n.y),i=Lp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function yv(n,e,t,i){const r=Lp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Pl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Z2(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class J2{static triangulate(e,t,i=2){return I2(e,t,i)}}class tl{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return tl.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Mv(e),Sv(i,e);let o=e.length;t.forEach(Mv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Sv(i,t[l]);const a=J2.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Mv(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Sv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class fm extends um{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fm(e.radius,e.detail)}}class Bl extends Ut{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=pt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,d=new L,h=new Ee,p=new L,g=new L,M=new L;let v=0,f=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-v,p.z=f*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-v,p.z=f*0,g.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(g)}for(let m=0;m<=t;m++){const _=i+m*c*r,y=Math.sin(_),E=Math.cos(_);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*y,d.y=e[S].y,d.z=e[S].x*E,o.push(d.x,d.y,d.z),h.x=m/t,h.y=S/(e.length-1),a.push(h.x,h.y);const x=l[3*S+0]*y,w=l[3*S+1],P=l[3*S+0]*E;u.push(x,w,P)}}for(let m=0;m<t;m++)for(let _=0;_<e.length-1;_++){const y=_+m*e.length,E=y,S=y+e.length,x=y+e.length+1,w=y+1;s.push(E,S,w),s.push(x,w,S)}this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.points,e.segments,e.phiStart,e.phiLength)}}class oa extends Ut{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,d=e/a,h=t/l,p=[],g=[],M=[],v=[];for(let f=0;f<c;f++){const m=f*h-o;for(let _=0;_<u;_++){const y=_*d-s;g.push(y,-m,0),M.push(0,0,1),v.push(_/a),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<a;m++){const _=m+u*f,y=m+u*(f+1),E=m+1+u*(f+1),S=m+1+u*f;p.push(_,y,S),p.push(y,E,S)}this.setIndex(p),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(M,3)),this.setAttribute("uv",new Ke(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.width,e.height,e.widthSegments,e.heightSegments)}}class dm extends Ut{constructor(e=new ay([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(s,3)),this.setAttribute("uv",new Ke(o,2));function u(c){const d=r.length/3,h=c.extractPoints(t);let p=h.shape;const g=h.holes;tl.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,f=g.length;v<f;v++){const m=g[v];tl.isClockWise(m)===!0&&(g[v]=m.reverse())}const M=tl.triangulateShape(p,g);for(let v=0,f=g.length;v<f;v++){const m=g[v];p=p.concat(m)}for(let v=0,f=p.length;v<f;v++){const m=p[v];r.push(m.x,m.y,0),s.push(0,0,1),o.push(m.x,m.y)}for(let v=0,f=M.length;v<f;v++){const m=M[v],_=m[0]+d,y=m[1]+d,E=m[2]+d;i.push(_,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Q2(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new dm(i,e.curveSegments)}}function Q2(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Vt extends Ut{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],d=new L,h=new L,p=[],g=[],M=[],v=[];for(let f=0;f<=i;f++){const m=[],_=f/i,y=o+_*a,E=e*Math.cos(y),S=Math.sqrt(e*e-E*E);let x=0;f===0&&o===0?x=.5/t:f===i&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){const P=w/t,C=r+P*s;d.x=-S*Math.cos(C),d.y=E,d.z=S*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),M.push(h.x,h.y,h.z),v.push(P+x,1-_),m.push(u++)}c.push(m)}for(let f=0;f<i;f++)for(let m=0;m<t;m++){const _=c[f][m+1],y=c[f][m],E=c[f+1][m],S=c[f+1][m+1];(f!==0||o>0)&&p.push(_,y,S),(f!==i-1||l<Math.PI)&&p.push(y,E,S)}this.setIndex(p),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(M,3)),this.setAttribute("uv",new Ke(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class rr extends Ut{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],d=[],h=new L,p=new L,g=new L;for(let M=0;M<=i;M++){const v=o+M/i*a;for(let f=0;f<=r;f++){const m=f/r*s;p.x=(e+t*Math.cos(v))*Math.cos(m),p.y=(e+t*Math.cos(v))*Math.sin(m),p.z=t*Math.sin(v),u.push(p.x,p.y,p.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),g.subVectors(p,h).normalize(),c.push(g.x,g.y,g.z),d.push(f/r),d.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const f=(r+1)*M+v-1,m=(r+1)*(M-1)+v-1,_=(r+1)*(M-1)+v,y=(r+1)*M+v;l.push(f,m,y),l.push(m,_,y)}this.setIndex(l),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class pm extends Ut{constructor(e=new sy(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,u=new Ee;let c=new L;const d=[],h=[],p=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(p,2));function M(){for(let _=0;_<t;_++)v(_);v(s===!1?t:0),m(),f()}function v(_){c=e.getPointAt(_/t,c);const y=o.normals[_],E=o.binormals[_];for(let S=0;S<=r;S++){const x=S/r*Math.PI*2,w=Math.sin(x),P=-Math.cos(x);l.x=P*y.x+w*E.x,l.y=P*y.y+w*E.y,l.z=P*y.z+w*E.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=t;_++)for(let y=1;y<=r;y++){const E=(r+1)*(_-1)+(y-1),S=(r+1)*_+(y-1),x=(r+1)*_+y,w=(r+1)*(_-1)+y;g.push(E,S,w),g.push(S,x,w)}}function m(){for(let _=0;_<=t;_++)for(let y=0;y<=r;y++)u.x=_/t,u.y=y/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new pm(new Rp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function jo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(wv(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(wv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function $n(n){const e={};for(let t=0;t<n.length;t++){const i=jo(n[t]);for(const r in i)e[r]=i[r]}return e}function wv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function j2(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const Ll={clone:jo,merge:$n};var eE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends cr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eE,this.fragmentShader=tE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jo(e.uniforms),this.uniformsGroups=j2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Le().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(r.value);break;case"v3":this.uniforms[i].value=new L().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[i].value=new st().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class dy extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qc extends cr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nE extends cr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=vh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ev extends cr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class iE extends cr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=vh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rE extends cr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sE extends cr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mh extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class py extends Mh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Rf=new ut,Tv=new L,Av=new L;class my{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bl,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Tv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tv),Av.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Av),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Rf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Rf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Al||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Rf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lu=new L,Nu=new fi,Qi=new L;class gy extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lu,Nu,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lu,Nu,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Lu,Nu,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lu,Nu,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Xr=new L,bv=new Ee,Cv=new Ee;class ai extends gy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(nf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bp*2*Math.atan(Math.tan(nf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z)}getViewSize(e,t){return this.getViewBounds(e,bv,Cv),t.subVectors(Cv,bv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(nf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class oE extends my{constructor(){super(new ai(90,1,.5,500)),this.isPointLightShadow=!0}}class gc extends Mh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new oE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class mm extends gy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class aE extends my{constructor(){super(new mm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Np extends Mh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new aE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class lE extends Ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const go=-90,vo=1;class Dp extends pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ai(go,vo,e,t);r.layers=this.layers,this.add(r);const s=new ai(go,vo,e,t);s.layers=this.layers,this.add(s);const o=new ai(go,vo,e,t);o.layers=this.layers,this.add(o);const a=new ai(go,vo,e,t);a.layers=this.layers,this.add(a);const l=new ai(go,vo,e,t);l.layers=this.layers,this.add(l);const u=new ai(go,vo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Al)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class uE extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class cE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=hE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function hE(){this._document.hidden===!1&&this.reset()}function Rv(n,e,t,i){const r=fE(i);switch(t){case B_:return n*e;case j0:return n*e/r.components*r.byteLength;case em:return n*e/r.components*r.byteLength;case $s:return n*e*2/r.components*r.byteLength;case tm:return n*e*2/r.components*r.byteLength;case H_:return n*e*3/r.components*r.byteLength;case Li:return n*e*4/r.components*r.byteLength;case nm:return n*e*4/r.components*r.byteLength;case hc:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dc:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qd:case ep:return Math.max(n,16)*Math.max(e,8)/4;case Jd:case jd:return Math.max(n,8)*Math.max(e,8)/2;case tp:case np:case rp:case sp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ip:case Xc:case op:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ap:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case up:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case dp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _p:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mp:case Sp:case wp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ep:case Tp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yc:case Ap:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fE(n){switch(n){case _i:case F_:return{byteLength:1,components:1};case Tl:case O_:case Bn:return{byteLength:2,components:1};case J0:case Q0:return{byteLength:2,components:4};case ur:case Z0:case Wi:return{byteLength:4,components:1};case z_:case k_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:V0}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=V0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function dE(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,u){const c=l.array,d=l.updateRanges;if(n.bindBuffer(u,a),d.length===0)n.bufferSubData(u,0,c);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){const g=d[h],M=d[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++h,d[h]=M)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){const M=d[p];n.bufferSubData(u,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var pE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mE=`#ifdef USE_ALPHAHASH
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
#endif`,gE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_E=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yE=`#ifdef USE_AOMAP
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
#endif`,ME=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,SE=`#ifdef USE_BATCHING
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
#endif`,wE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,EE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,AE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bE=`#ifdef USE_IRIDESCENCE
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
#endif`,CE=`#ifdef USE_BUMPMAP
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
#endif`,RE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,PE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,DE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,IE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,UE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,FE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,OE=`#define PI 3.141592653589793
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
} // validated`,zE=`vec3 transformedNormal = objectNormal;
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
#endif`,kE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,BE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,HE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VE="gl_FragColor = linearToOutputTexel( gl_FragColor );",WE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,XE=`#ifdef USE_ENVMAP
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
#endif`,YE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qE=`#ifdef USE_ENVMAP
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
#endif`,$E=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,KE=`#ifdef USE_ENVMAP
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
#endif`,ZE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,JE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,QE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eT=`#ifdef USE_GRADIENTMAP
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
}`,tT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sT=`#ifdef USE_ENVMAP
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
#endif`,oT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cT=`PhysicalMaterial material;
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
#endif`,hT=`uniform sampler2D dfgLUT;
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
}`,fT=`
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
#endif`,dT=`#if defined( RE_IndirectDiffuse )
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
#endif`,pT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_T=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,MT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ST=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wT=`#if defined( USE_POINTS_UV )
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
#endif`,ET=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,TT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bT=`#if defined( USE_MORPHCOLORS )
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
#endif`,CT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RT=`#ifdef USE_MORPHTARGETS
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
#endif`,PT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,DT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,FT=`#ifdef USE_NORMALMAP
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
#endif`,OT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,BT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,VT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,WT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,XT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$T=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,QT=`float getShadowMask() {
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
}`,jT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e3=`#ifdef USE_SKINNING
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
#endif`,t3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n3=`#ifdef USE_SKINNING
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
#endif`,i3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a3=`#ifdef USE_TRANSMISSION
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
#endif`,l3=`#ifdef USE_TRANSMISSION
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
#endif`,u3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const d3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p3=`uniform sampler2D t2D;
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
}`,m3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g3=`uniform float backgroundBlurriness;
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
}`,v3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_3=`#include <common>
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
}`,y3=`#if DEPTH_PACKING == 3200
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
}`,M3=`#define DISTANCE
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
}`,S3=`#define DISTANCE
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
}`,w3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T3=`uniform float scale;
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
}`,A3=`uniform vec3 diffuse;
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
}`,b3=`#include <common>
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
}`,C3=`uniform vec3 diffuse;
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
}`,R3=`#define LAMBERT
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
}`,P3=`#define LAMBERT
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
}`,L3=`#define MATCAP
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
}`,N3=`#define MATCAP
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
}`,D3=`#define NORMAL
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
}`,I3=`#define NORMAL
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
}`,U3=`#define PHONG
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
}`,F3=`#define PHONG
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
}`,O3=`#define STANDARD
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
}`,z3=`#define STANDARD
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
}`,k3=`#define TOON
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
}`,B3=`#define TOON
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
}`,H3=`uniform float size;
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
}`,G3=`uniform vec3 diffuse;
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
}`,V3=`#include <common>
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
}`,W3=`uniform vec3 color;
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
}`,X3=`uniform float rotation;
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
}`,Y3=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:pE,alphahash_pars_fragment:mE,alphamap_fragment:gE,alphamap_pars_fragment:vE,alphatest_fragment:xE,alphatest_pars_fragment:_E,aomap_fragment:yE,aomap_pars_fragment:ME,batching_pars_vertex:SE,batching_vertex:wE,begin_vertex:EE,beginnormal_vertex:TE,bsdfs:AE,iridescence_fragment:bE,bumpmap_pars_fragment:CE,clipping_planes_fragment:RE,clipping_planes_pars_fragment:PE,clipping_planes_pars_vertex:LE,clipping_planes_vertex:NE,color_fragment:DE,color_pars_fragment:IE,color_pars_vertex:UE,color_vertex:FE,common:OE,defaultnormal_vertex:zE,displacementmap_pars_vertex:kE,displacementmap_vertex:BE,emissivemap_fragment:HE,emissivemap_pars_fragment:GE,colorspace_fragment:VE,colorspace_pars_fragment:WE,envmap_fragment:XE,envmap_common_pars_fragment:YE,envmap_pars_fragment:qE,envmap_pars_vertex:$E,envmap_physical_pars_fragment:sT,envmap_vertex:KE,fog_vertex:ZE,fog_pars_vertex:JE,fog_fragment:QE,fog_pars_fragment:jE,gradientmap_pars_fragment:eT,lightmap_pars_fragment:tT,lights_lambert_fragment:nT,lights_lambert_pars_fragment:iT,lights_pars_begin:rT,lights_toon_fragment:oT,lights_toon_pars_fragment:aT,lights_phong_fragment:lT,lights_phong_pars_fragment:uT,lights_physical_fragment:cT,lights_physical_pars_fragment:hT,lights_fragment_begin:fT,lights_fragment_maps:dT,lights_fragment_end:pT,lightprobes_pars_fragment:mT,logdepthbuf_fragment:gT,logdepthbuf_pars_fragment:vT,logdepthbuf_pars_vertex:xT,logdepthbuf_vertex:_T,map_fragment:yT,map_pars_fragment:MT,map_particle_fragment:ST,map_particle_pars_fragment:wT,metalnessmap_fragment:ET,metalnessmap_pars_fragment:TT,morphinstance_vertex:AT,morphcolor_vertex:bT,morphnormal_vertex:CT,morphtarget_pars_vertex:RT,morphtarget_vertex:PT,normal_fragment_begin:LT,normal_fragment_maps:NT,normal_pars_fragment:DT,normal_pars_vertex:IT,normal_vertex:UT,normalmap_pars_fragment:FT,clearcoat_normal_fragment_begin:OT,clearcoat_normal_fragment_maps:zT,clearcoat_pars_fragment:kT,iridescence_pars_fragment:BT,opaque_fragment:HT,packing:GT,premultiplied_alpha_fragment:VT,project_vertex:WT,dithering_fragment:XT,dithering_pars_fragment:YT,roughnessmap_fragment:qT,roughnessmap_pars_fragment:$T,shadowmap_pars_fragment:KT,shadowmap_pars_vertex:ZT,shadowmap_vertex:JT,shadowmask_pars_fragment:QT,skinbase_vertex:jT,skinning_pars_vertex:e3,skinning_vertex:t3,skinnormal_vertex:n3,specularmap_fragment:i3,specularmap_pars_fragment:r3,tonemapping_fragment:s3,tonemapping_pars_fragment:o3,transmission_fragment:a3,transmission_pars_fragment:l3,uv_pars_fragment:u3,uv_pars_vertex:c3,uv_vertex:h3,worldpos_vertex:f3,background_vert:d3,background_frag:p3,backgroundCube_vert:m3,backgroundCube_frag:g3,cube_vert:v3,cube_frag:x3,depth_vert:_3,depth_frag:y3,distance_vert:M3,distance_frag:S3,equirect_vert:w3,equirect_frag:E3,linedashed_vert:T3,linedashed_frag:A3,meshbasic_vert:b3,meshbasic_frag:C3,meshlambert_vert:R3,meshlambert_frag:P3,meshmatcap_vert:L3,meshmatcap_frag:N3,meshnormal_vert:D3,meshnormal_frag:I3,meshphong_vert:U3,meshphong_frag:F3,meshphysical_vert:O3,meshphysical_frag:z3,meshtoon_vert:k3,meshtoon_frag:B3,points_vert:H3,points_frag:G3,shadow_vert:V3,shadow_frag:W3,sprite_vert:X3,sprite_frag:Y3},Ue={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},nr={basic:{uniforms:$n([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:$n([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:$n([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:$n([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:$n([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Le(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:$n([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:$n([Ue.points,Ue.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:$n([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:$n([Ue.common,Ue.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:$n([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:$n([Ue.sprite,Ue.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:$n([Ue.common,Ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:$n([Ue.lights,Ue.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};nr.physical={uniforms:$n([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const Du={r:0,b:0,g:0},q3=new ut,xy=new st;xy.set(-1,0,0,0,1,0,0,0,1);function $3(n,e,t,i,r,s){const o=new Le(0);let a=r===!0?0:1,l,u,c=null,d=0,h=null;function p(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){const y=m.backgroundBlurriness>0;_=e.get(_,y)}return _}function g(m){let _=!1;const y=p(m);y===null?v(o,a):y&&y.isColor&&(v(y,1),_=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(m,_){const y=p(_);y&&y.isCubeTexture?(u===void 0&&(u=new mn(new sa(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:jo(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(q3.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(xy),u.material.toneMapped=yt.getTransfer(y.colorSpace)!==Lt,(c!==y||d!==y.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,c=y,d=y.version,h=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new mn(new oa(2,2),new un({name:"BackgroundMaterial",uniforms:jo(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=yt.getTransfer(y.colorSpace)!==Lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||d!==y.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,d=y.version,h=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,_){m.getRGB(Du,fy(n)),t.buffers.color.setClear(Du.r,Du.g,Du.b,_,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,_=1){o.set(m),a=_,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:g,addToRenderList:M,dispose:f}}function K3(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(U,H,Z,O,ee){let le=!1;const j=d(U,O,Z,H);s!==j&&(s=j,u(s.object)),le=p(U,O,Z,ee),le&&g(U,O,Z,ee),ee!==null&&e.update(ee,n.ELEMENT_ARRAY_BUFFER),(le||o)&&(o=!1,y(U,H,Z,O),ee!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function l(){return n.createVertexArray()}function u(U){return n.bindVertexArray(U)}function c(U){return n.deleteVertexArray(U)}function d(U,H,Z,O){const ee=O.wireframe===!0;let le=i[H.id];le===void 0&&(le={},i[H.id]=le);const j=U.isInstancedMesh===!0?U.id:0;let K=le[j];K===void 0&&(K={},le[j]=K);let N=K[Z.id];N===void 0&&(N={},K[Z.id]=N);let F=N[ee];return F===void 0&&(F=h(l()),N[ee]=F),F}function h(U){const H=[],Z=[],O=[];for(let ee=0;ee<t;ee++)H[ee]=0,Z[ee]=0,O[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Z,attributeDivisors:O,object:U,attributes:{},index:null}}function p(U,H,Z,O){const ee=s.attributes,le=H.attributes;let j=0;const K=Z.getAttributes();for(const N in K)if(K[N].location>=0){const B=ee[N];let se=le[N];if(se===void 0&&(N==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),N==="instanceColor"&&U.instanceColor&&(se=U.instanceColor)),B===void 0||B.attribute!==se||se&&B.data!==se.data)return!0;j++}return s.attributesNum!==j||s.index!==O}function g(U,H,Z,O){const ee={},le=H.attributes;let j=0;const K=Z.getAttributes();for(const N in K)if(K[N].location>=0){let B=le[N];B===void 0&&(N==="instanceMatrix"&&U.instanceMatrix&&(B=U.instanceMatrix),N==="instanceColor"&&U.instanceColor&&(B=U.instanceColor));const se={};se.attribute=B,B&&B.data&&(se.data=B.data),ee[N]=se,j++}s.attributes=ee,s.attributesNum=j,s.index=O}function M(){const U=s.newAttributes;for(let H=0,Z=U.length;H<Z;H++)U[H]=0}function v(U){f(U,0)}function f(U,H){const Z=s.newAttributes,O=s.enabledAttributes,ee=s.attributeDivisors;Z[U]=1,O[U]===0&&(n.enableVertexAttribArray(U),O[U]=1),ee[U]!==H&&(n.vertexAttribDivisor(U,H),ee[U]=H)}function m(){const U=s.newAttributes,H=s.enabledAttributes;for(let Z=0,O=H.length;Z<O;Z++)H[Z]!==U[Z]&&(n.disableVertexAttribArray(Z),H[Z]=0)}function _(U,H,Z,O,ee,le,j){j===!0?n.vertexAttribIPointer(U,H,Z,ee,le):n.vertexAttribPointer(U,H,Z,O,ee,le)}function y(U,H,Z,O){M();const ee=O.attributes,le=Z.getAttributes(),j=H.defaultAttributeValues;for(const K in le){const N=le[K];if(N.location>=0){let F=ee[K];if(F===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(F=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(F=U.instanceColor)),F!==void 0){const B=F.normalized,se=F.itemSize,xe=e.get(F);if(xe===void 0)continue;const J=xe.buffer,de=xe.type,ge=xe.bytesPerElement,Me=de===n.INT||de===n.UNSIGNED_INT||F.gpuType===Z0;if(F.isInterleavedBufferAttribute){const ve=F.data,Ce=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Ze=F.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let De=0;De<N.locationSize;De++)f(N.location+De,ve.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let De=0;De<N.locationSize;De++)v(N.location+De);n.bindBuffer(n.ARRAY_BUFFER,J);for(let De=0;De<N.locationSize;De++)_(N.location+De,se/N.locationSize,de,B,Ce*ge,(Ze+se/N.locationSize*De)*ge,Me)}else{if(F.isInstancedBufferAttribute){for(let ve=0;ve<N.locationSize;ve++)f(N.location+ve,F.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ve=0;ve<N.locationSize;ve++)v(N.location+ve);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ve=0;ve<N.locationSize;ve++)_(N.location+ve,se/N.locationSize,de,B,se*ge,se/N.locationSize*ve*ge,Me)}}else if(j!==void 0){const B=j[K];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(N.location,B);break;case 3:n.vertexAttrib3fv(N.location,B);break;case 4:n.vertexAttrib4fv(N.location,B);break;default:n.vertexAttrib1fv(N.location,B)}}}}m()}function E(){P();for(const U in i){const H=i[U];for(const Z in H){const O=H[Z];for(const ee in O){const le=O[ee];for(const j in le)c(le[j].object),delete le[j];delete O[ee]}}delete i[U]}}function S(U){if(i[U.id]===void 0)return;const H=i[U.id];for(const Z in H){const O=H[Z];for(const ee in O){const le=O[ee];for(const j in le)c(le[j].object),delete le[j];delete O[ee]}}delete i[U.id]}function x(U){for(const H in i){const Z=i[H];for(const O in Z){const ee=Z[O];if(ee[U.id]===void 0)continue;const le=ee[U.id];for(const j in le)c(le[j].object),delete le[j];delete ee[U.id]}}}function w(U){for(const H in i){const Z=i[H],O=U.isInstancedMesh===!0?U.id:0,ee=Z[O];if(ee!==void 0){for(const le in ee){const j=ee[le];for(const K in j)c(j[K].object),delete j[K];delete ee[le]}delete Z[O],Object.keys(Z).length===0&&delete i[H]}}}function P(){C(),o=!0,s!==r&&(s=r,u(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:v,disableUnusedAttributes:m}}function Z3(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let h=0;for(let p=0;p<c;p++)h+=u[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function J3(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Li&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const w=x===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==_i&&x!==Wi&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(et("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:y,maxSamples:E,samples:S}}function Q3(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Sr,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=c(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,M=d.clipIntersection,v=d.clipShadows,f=n.get(d);if(!r||g===null||g.length===0||s&&!v)s?c(null):u();else{const m=s?0:i,_=m*4;let y=f.clippingState||null;l.value=y,y=c(g,h,_,p);for(let E=0;E!==_;++E)y[E]=t[E];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,h,p,g){const M=d!==null?d.length:0;let v=null;if(M!==0){if(v=l.value,g!==!0||v===null){const f=p+M*4,m=h.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<f)&&(v=new Float32Array(f));for(let _=0,y=p;_!==M;++_,y+=4)o.copy(d[_]).applyMatrix4(m,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class gm extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new J_(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sa(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:jo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jn,blending:ks});s.uniforms.tEquirect.value=t;const o=new mn(r,s),a=t.minFilter;return t.minFilter===br&&(t.minFilter=bn),new Dp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Pv=256,j3=3,eA=20,_y=256,yy=16,tA=3,nA=new L,iA=new Le;class Nl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dp(1,10,null),this._boxMesh=new mn(new sa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=nA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(iA));const v=new Dp(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=g,e.background=M,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pv,qw(e))}_fromTexture(e,t){e.mapping===$o||e.mapping===El?this._setSize(e.image.length===0?Pv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Lv(e,!1,!1),i=Math.log2(e)-j3;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$o||e.mapping===El?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rA(),this._integrationMaterial=sA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/yy);for(let o=0;o<=i;o++){const a=Nl.lodToRoughness(o,i);if(o>i-tA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(_y*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=oA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Lv(n,e,t){return new gm(n,{minFilter:br,generateMipmaps:e,type:Bn,colorSpace:qc,depthBuffer:t})}function Hl(n,e,t){return new un({name:n,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:jn,blending:ks,depthTest:!1,depthWrite:!1})}function rA(){return Hl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_y}u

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
	`)}function sA(){return Hl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yy}},`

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
	`)}function oA(){return Hl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eA}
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
	`)}function Nv(){return Hl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dv(){return Hl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function aA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===Qh||p===jh)if(e.has(h)){const g=e.get(h).texture;return a(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const M=new gm(g.height);return M.fromEquirectangularTexture(n,h),e.set(h,M),h.addEventListener("dispose",u),a(M.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,g=p===Qh||p===jh,M=p===$o||p===El;if(g||M){let v=t.get(h);const f=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Nl(n)),v=g?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const m=h.image;return g&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new Nl(n)),v=g?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function a(h,p){return p===Qh?h.mapping=$o:p===jh&&(h.mapping=El),h}function l(h){let p=0;const g=6;for(let M=0;M<g;M++)h[M]!==void 0&&p++;return p===g}function u(h){const p=h.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function c(h){const p=h.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function lA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&mc("WebGLRenderer: "+i+" extension not supported."),r}}}function uA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const M=s.get(g);M&&(e.remove(M),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function c(g){const M=g.attributes;for(const v in M)e.update(M[v],n.ARRAY_BUFFER)}function d(g){const M=g.index,v=g.attributes.position;let f=0;if(v===void 0)return;const m=M!==null?M.array.length:v.array.length/3-1,_=v.count>=65535?Z_:K_,y=new _(Math.ceil(m/3)*6,1),E=y.array;if(M!==null){const x=M.array;f=M.version;for(let w=0,P=0;w<m;w+=3){const C=x[w+0],U=x[w+1],H=x[w+2];E[P++]=C,E[P++]=U,E[P++]=U,E[P++]=H,E[P++]=H,E[P++]=C}}else{f=v.version;for(let x=0,w=0;x<m;x+=3){const P=x+0,C=x+1,U=x+2;E[w++]=P,E[w++]=C,E[w++]=C,E[w++]=U,E[w++]=U,E[w++]=P}}y.version=f;const S=s.get(g);S&&e.remove(S),s.set(g,y)}function h(g){const M=s.get(g);if(M){const v=g.index;v!==null&&M.version<v.version&&d(g)}else d(g);return s.get(g)}function p(){for(const g in r){const M=r[g].deref();M!==void 0&&l(M)}}return{get:u,update:c,getWireframeAttribute:h,dispose:p}}function cA(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function u(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,d*o,p),t.update(h,i,p))}function c(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,p);let M=0;for(let v=0;v<p;v++)M+=h[v];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function hA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Ct("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function fA(n,e,t){const i=new WeakMap,r=new Ot;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let C=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",C)};var p=C;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),M===!0&&(y=2),v===!0&&(y=3);let E=a.attributes.position.count*y,S=1;E>e.maxTextureSize&&(S=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const x=new Float32Array(E*S*4*d),w=new Y_(x,E,S,d);w.type=Wi,w.needsUpdate=!0;const P=y*4;for(let U=0;U<d;U++){const H=f[U],Z=m[U],O=_[U],ee=E*S*4*U;for(let le=0;le<H.count;le++){const j=le*P;g===!0&&(r.fromBufferAttribute(H,le),x[ee+j+0]=r.x,x[ee+j+1]=r.y,x[ee+j+2]=r.z,x[ee+j+3]=0),M===!0&&(r.fromBufferAttribute(Z,le),x[ee+j+4]=r.x,x[ee+j+5]=r.y,x[ee+j+6]=r.z,x[ee+j+7]=0),v===!0&&(r.fromBufferAttribute(O,le),x[ee+j+8]=r.x,x[ee+j+9]=r.y,x[ee+j+10]=r.z,x[ee+j+11]=O.itemSize===4?r.w:1)}}h={count:d,texture:w,size:new Ee(E,S)},i.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<u.length;v++)g+=u[v];const M=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function dA(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,d=u.geometry,h=e.get(u,d);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const pA={[W0]:"LINEAR_TONE_MAPPING",[X0]:"REINHARD_TONE_MAPPING",[Y0]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[$0]:"AGX_TONE_MAPPING",[K0]:"NEUTRAL_TONE_MAPPING",[q0]:"CUSTOM_TONE_MAPPING"};function mA(n,e,t,i,r,s){const o=new Gn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Ut;c.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ke([0,2,0,0,2,0],2));const d=new dy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new mn(c,d),p=new mm(-1,1,1,-1,0,1);let g=null,M=null,v=!1,f,m=null,_=[],y=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),l!==null&&l.setSize(E,S);for(let x=0;x<_.length;x++){const w=_[x];w.setSize&&w.setSize(E,S)}},this.setEffects=function(E){_=E,y=_.length>0&&_[0].isRenderPass===!0;const S=o.width,x=o.height;_.length>0&&a===null&&(a=new Gn(S,x,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(S,x,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&_.some(P=>P.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&u===null&&(u=new Jo(S,x),s===!0&&(u.format=is,u.type=Ko)),o.dispose(),o.depthTexture=w?u:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let P=0;P<_.length;P++){const C=_[P];C.setSize&&C.setSize(S,x),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(E,S){if(v||E.toneMapping===Pr&&_.length===0)return!1;if(m=S,S!==null){const x=S.width,w=S.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return y===!1&&E.setRenderTarget(o),f=E.toneMapping,E.toneMapping=Pr,!0},this.hasRenderPass=function(){return y},this.end=function(E,S){E.toneMapping=f,v=!0;let x=o,w=a;for(let P=0;P<_.length;P++){const C=_[P];C.enabled!==!1&&(C.render(E,w,x,S),C.needsSwap!==!1&&(x=w,w=w===a?l:a))}if(g!==E.outputColorSpace||M!==E.toneMapping){g=E.outputColorSpace,M=E.toneMapping,d.defines={},yt.getTransfer(g)===Lt&&(d.defines.SRGB_TRANSFER="");const P=pA[M];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(m),E.render(h,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const My=new Hn,Sy=new Jo(1,1),wy=new j_(1),Ey=new Y_,Ty=new t2,Ay=new J_,Iv=[],Uv=[],Fv=new Float32Array(16),Ov=new Float32Array(9),zv=new Float32Array(4);function aa(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Iv[r];if(s===void 0&&(s=new Float32Array(r),Iv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function gn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sh(n,e){let t=Uv[e];t===void 0&&(t=new Int32Array(e),Uv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2fv(this.addr,e),vn(t,e)}}function xA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;n.uniform3fv(this.addr,e),vn(t,e)}}function _A(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4fv(this.addr,e),vn(t,e)}}function yA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;zv.set(i),n.uniformMatrix2fv(this.addr,!1,zv),vn(t,i)}}function MA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;Ov.set(i),n.uniformMatrix3fv(this.addr,!1,Ov),vn(t,i)}}function SA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;Fv.set(i),n.uniformMatrix4fv(this.addr,!1,Fv),vn(t,i)}}function wA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function EA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2iv(this.addr,e),vn(t,e)}}function TA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3iv(this.addr,e),vn(t,e)}}function AA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4iv(this.addr,e),vn(t,e)}}function bA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function CA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2uiv(this.addr,e),vn(t,e)}}function RA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3uiv(this.addr,e),vn(t,e)}}function PA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4uiv(this.addr,e),vn(t,e)}}function wh(n){return n.version===0&&(n.compareFunction=W_,n.needsUpdate=!0),n}function LA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=wh(Sy):s=My,t.setTexture2D(e||s,r)}function NA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ty,r)}function DA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=wh(wy):s=Ay,t.setTextureCube(e||s,r)}function IA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ey,r)}function UA(n){switch(n){case 5126:return gA;case 35664:return vA;case 35665:return xA;case 35666:return _A;case 35674:return yA;case 35675:return MA;case 35676:return SA;case 5124:case 35670:return wA;case 35667:case 35671:return EA;case 35668:case 35672:return TA;case 35669:case 35673:return AA;case 5125:return bA;case 36294:return CA;case 36295:return RA;case 36296:return PA;case 35678:case 36198:case 36298:case 36306:case 35682:return LA;case 35679:case 36299:case 36307:return NA;case 35680:case 36300:case 36308:case 36293:return DA;case 36289:case 36303:case 36311:case 36292:return IA}}function FA(n,e){n.uniform1fv(this.addr,e)}function OA(n,e){const t=aa(e,this.size,2);n.uniform2fv(this.addr,t)}function zA(n,e){const t=aa(e,this.size,3);n.uniform3fv(this.addr,t)}function kA(n,e){const t=aa(e,this.size,4);n.uniform4fv(this.addr,t)}function BA(n,e){const t=aa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function HA(n,e){const t=aa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function GA(n,e){const t=aa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function VA(n,e){n.uniform1iv(this.addr,e)}function WA(n,e){n.uniform2iv(this.addr,e)}function XA(n,e){n.uniform3iv(this.addr,e)}function YA(n,e){n.uniform4iv(this.addr,e)}function qA(n,e){n.uniform1uiv(this.addr,e)}function $A(n,e){n.uniform2uiv(this.addr,e)}function KA(n,e){n.uniform3uiv(this.addr,e)}function ZA(n,e){n.uniform4uiv(this.addr,e)}function JA(n,e,t){const i=this.cache,r=e.length,s=Sh(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=wh(Sy):o=My;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function QA(n,e,t){const i=this.cache,r=e.length,s=Sh(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ty,s[o])}function jA(n,e,t){const i=this.cache,r=e.length,s=Sh(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=wh(wy):o=Ay;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function eb(n,e,t){const i=this.cache,r=e.length,s=Sh(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ey,s[o])}function tb(n){switch(n){case 5126:return FA;case 35664:return OA;case 35665:return zA;case 35666:return kA;case 35674:return BA;case 35675:return HA;case 35676:return GA;case 5124:case 35670:return VA;case 35667:case 35671:return WA;case 35668:case 35672:return XA;case 35669:case 35673:return YA;case 5125:return qA;case 36294:return $A;case 36295:return KA;case 36296:return ZA;case 35678:case 36198:case 36298:case 36306:case 35682:return JA;case 35679:case 36299:case 36307:return QA;case 35680:case 36300:case 36308:case 36293:return jA;case 36289:case 36303:case 36311:case 36292:return eb}}class nb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=UA(t.type)}}class ib{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tb(t.type)}}class rb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Pf=/(\w+)(\])?(\[|\.)?/g;function kv(n,e){n.seq.push(e),n.map[e.id]=e}function sb(n,e,t){const i=n.name,r=i.length;for(Pf.lastIndex=0;;){const s=Pf.exec(i),o=Pf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){kv(t,u===void 0?new nb(a,n,e):new ib(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new rb(a),kv(t,d)),t=d}}}class vc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);sb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Bv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ob=37297;let ab=0;function lb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Hv=new st;function ub(n){yt._getMatrix(Hv,yt.workingColorSpace,n);const e=`mat3( ${Hv.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case $c:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+lb(n.getShaderSource(e),a)}else return s}function cb(n,e){const t=ub(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const hb={[W0]:"Linear",[X0]:"Reinhard",[Y0]:"Cineon",[xh]:"ACESFilmic",[$0]:"AgX",[K0]:"Neutral",[q0]:"Custom"};function fb(n,e){const t=hb[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Iu=new L;function db(){yt.getLuminanceCoefficients(Iu);const n=Iu.x.toFixed(4),e=Iu.y.toFixed(4),t=Iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function mb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ba(n){return n!==""}function Vv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ip(n){return n.replace(vb,xb)}function xb(n,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ip(t)}const _b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xv(n){return n.replace(_b,yb)}function yb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Mb={[cc]:"SHADOWMAP_TYPE_PCF",[za]:"SHADOWMAP_TYPE_VSM"};function Sb(n){return Mb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const wb={[El]:"ENVMAP_MODE_REFRACTION"};function Eb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":wb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Tb={[vh]:"ENVMAP_BLENDING_MULTIPLY",[Pw]:"ENVMAP_BLENDING_MIX",[Lw]:"ENVMAP_BLENDING_ADD"};function Ab(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Tb[n.combine]||"ENVMAP_BLENDING_NONE"}function bb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Sb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Eb(t),d=Ab(t),h=pb(t),p=mb(s),g=r.createProgram();let M,v,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ba).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ba).join(`
`),v.length>0&&(v+=`
`)):(M=[Yv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),v=[Yv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pr?"#define TONE_MAPPING":"",t.toneMapping!==Pr?ct.tonemapping_pars_fragment:"",t.toneMapping!==Pr?fb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,cb("linearToOutputTexel",t.outputColorSpace),db(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ba).join(`
`)),o=Ip(o),o=Vv(o,t),o=Wv(o,t),a=Ip(a),a=Vv(a,t),a=Wv(a,t),o=Xv(o),a=Xv(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===Wg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=f+M+o,_=f+v+a,y=Bv(r,r.VERTEX_SHADER,m),E=Bv(r,r.FRAGMENT_SHADER,_);r.attachShader(g,y),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function S(C){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(g)||"",H=r.getShaderInfoLog(y)||"",Z=r.getShaderInfoLog(E)||"",O=U.trim(),ee=H.trim(),le=Z.trim();let j=!0,K=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,y,E);else{const N=Gv(r,y,"vertex"),F=Gv(r,E,"fragment");Ct("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+N+`
`+F)}else O!==""?et("WebGLProgram: Program Info Log:",O):(ee===""||le==="")&&(K=!1);K&&(C.diagnostics={runnable:j,programLog:O,vertexShader:{log:ee,prefix:M},fragmentShader:{log:le,prefix:v}})}r.deleteShader(y),r.deleteShader(E),x=new vc(r,g),w=gb(r,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(g,ob)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ab++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}let Cb=0;class Rb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Pb(e),t.set(e,i)),i}}class Pb{constructor(e){this.id=Cb++,this.code=e,this.usedTimes=0}}function Lb(n){return n===$s||n===Xc||n===Yc}function Nb(n,e,t,i,r,s){const o=new q_,a=new Rb,l=new Set,u=[],c=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,P,C,U,H){const Z=C.fog,O=U.geometry,ee=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,le=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=e.get(x.envMap||ee,le),K=h[x.type];let N=i.precision;x.precision!==null&&(N=i.getMaxPrecision(x.precision),N!==x.precision&&et("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));const F=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,B=F!==void 0?F.length:0;let se=0;O.morphAttributes.position!==void 0&&(se=1),O.morphAttributes.normal!==void 0&&(se=2),O.morphAttributes.color!==void 0&&(se=3);let xe,J,de,ge;if(K){const _e=nr[K];xe=_e.vertexShader,J=_e.fragmentShader}else{xe=x.vertexShader,J=x.fragmentShader;const _e=a.getVertexShaderStage(x),Be=a.getFragmentShaderStage(x);a.update(x,_e,Be),de=_e.id,ge=Be.id}const Me=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ce=U.isInstancedMesh===!0,Ze=U.isBatchedMesh===!0,De=!!x.map,Je=!!x.matcap,Qe=!!j,je=Qe&&j.isPMREMTexture===!0,Rt=!!x.aoMap,At=!!x.lightMap,tt=!!x.bumpMap&&x.wireframe===!1,ot=!!x.normalMap,jt=!!x.displacementMap,Pt=!!x.emissiveMap,kt=!!x.metalnessMap,Bt=!!x.roughnessMap,nn=x.anisotropy>0,Y=x.clearcoat>0,Ht=x.diffuseRoughness>0,at=x.dispersion>0,vt=x.retroreflectivity>0,Te=x.iridescence>0,xt=x.sheen>0,Fe=x.transmission>0,ze=nn&&!!x.anisotropyMap,R=Y&&!!x.clearcoatMap,T=Y&&!!x.clearcoatNormalMap,Q=Y&&!!x.clearcoatRoughnessMap,fe=Ht&&!!x.diffuseRoughnessMap,ue=Te&&!!x.iridescenceMap,we=Te&&!!x.iridescenceThicknessMap,D=xt&&!!x.sheenColorMap,z=xt&&!!x.sheenRoughnessMap,W=!!x.specularMap,ne=!!x.specularColorMap,b=!!x.specularIntensityMap,V=Fe&&!!x.transmissionMap,q=Fe&&!!x.thicknessMap,re=!!x.gradientMap,pe=!!x.alphaMap,I=x.alphaTest>0,X=!!x.alphaHash,he=!!x.extensions;let $=Pr;x.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&($=n.toneMapping);const ce=je?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Re={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:J,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:ge,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:Ze,batchingColor:Ze&&U._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&U.instanceColor!==null,instancingMorph:Ce&&U.morphTexture!==null,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:De,matcap:Je,envMap:Qe,envMapMode:Qe&&j.mapping,envMapPMREM:je,envMapMaxLod:je?ce.length-1:null,envMapSize:je?ce[0].width:null,aoMap:Rt,lightMap:At,bumpMap:tt,normalMap:ot,displacementMap:jt,emissiveMap:Pt,normalMapObjectSpace:ot&&x.normalMapType===Iw,normalMapTangentSpace:ot&&x.normalMapType===Zo,packedNormalMap:ot&&x.normalMapType===Zo&&Lb(x.normalMap.format),metalnessMap:kt,roughnessMap:Bt,anisotropy:nn,anisotropyMap:ze,clearcoat:Y,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:Ht,diffuseRoughnessMap:fe,dispersion:at,retroreflection:vt,iridescence:Te,iridescenceMap:ue,iridescenceThicknessMap:we,sheen:xt,sheenColorMap:D,sheenRoughnessMap:z,specularMap:W,specularColorMap:ne,specularIntensityMap:b,transmission:Fe,transmissionMap:V,thicknessMap:q,gradientMap:re,opaque:x.transparent===!1&&x.blending===Qa&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:I,alphaHash:X,combine:x.combine,mapUv:De&&p(x.map.channel),aoMapUv:Rt&&p(x.aoMap.channel),lightMapUv:At&&p(x.lightMap.channel),bumpMapUv:tt&&p(x.bumpMap.channel),normalMapUv:ot&&p(x.normalMap.channel),displacementMapUv:jt&&p(x.displacementMap.channel),emissiveMapUv:Pt&&p(x.emissiveMap.channel),metalnessMapUv:kt&&p(x.metalnessMap.channel),roughnessMapUv:Bt&&p(x.roughnessMap.channel),anisotropyMapUv:ze&&p(x.anisotropyMap.channel),clearcoatMapUv:R&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:D&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(x.sheenRoughnessMap.channel),specularMapUv:W&&p(x.specularMap.channel),specularColorMapUv:ne&&p(x.specularColorMap.channel),specularIntensityMapUv:b&&p(x.specularIntensityMap.channel),transmissionMapUv:V&&p(x.transmissionMap.channel),thicknessMapUv:q&&p(x.thicknessMap.channel),alphaMapUv:pe&&p(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ot||nn),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(De||pe),fog:!!Z,useFog:x.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&ot===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:se,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:H.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:$,decodeVideoTexture:De&&x.map.isVideoTexture===!0&&yt.getTransfer(x.map.colorSpace)===Lt,decodeVideoTextureEmissive:Pt&&x.emissiveMap.isVideoTexture===!0&&yt.getTransfer(x.emissiveMap.colorSpace)===Lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jn,flipSided:x.side===jn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:he&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&x.extensions.multiDraw===!0||Ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function M(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)w.push(P),w.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(v(w,x),f(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function v(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function f(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function m(x){const w=h[x.type];let P;if(w){const C=nr[w];P=Ll.clone(C.uniforms)}else P=x.uniforms;return P}function _(x,w){let P=c.get(w);return P!==void 0?++P.usedTimes:(P=new bb(n,w,x,r),u.push(P),c.set(w,P)),P}function y(x){if(--x.usedTimes===0){const w=u.indexOf(x);u[w]=u[u.length-1],u.pop(),c.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:m,acquireProgram:_,releaseProgram:y,releaseShaderCache:E,programs:u,dispose:S}}function Db(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Ib(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $v(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,g,M,v,f){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:p,material:g,materialVariant:o(h),groupOrder:M,renderOrder:h.renderOrder,z:v,group:f},n[e]=m):(m.id=h.id,m.object=h,m.geometry=p,m.material=g,m.materialVariant=o(h),m.groupOrder=M,m.renderOrder=h.renderOrder,m.z=v,m.group=f),e++,m}function l(h,p,g,M,v,f,m){m.reversedDepth===!0&&(v=-v);const _=a(h,p,g,M,v,f);g.transmission>0?i.push(_):g.transparent===!0?r.push(_):t.push(_)}function u(h,p,g,M,v,f){const m=a(h,p,g,M,v,f);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,p){t.length>1&&t.sort(h||Ib),i.length>1&&i.sort(p||qv),r.length>1&&r.sort(p||qv)}function d(){for(let h=e,p=n.length;h<p;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:d,sort:c}}function Ub(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new $v,n.set(i,[o])):r>=s.length?(o=new $v,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Fb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Le};break;case"SpotLight":t={position:new L,direction:new L,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function Ob(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let zb=0;function kb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Bb(n){const e=new Fb,t=Ob(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new L);const r=new L,s=new ut,o=new ut;function a(u){let c=0,d=0,h=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let p=0,g=0,M=0,v=0,f=0,m=0,_=0,y=0,E=0,S=0,x=0,w=0,P=0,C=0;u.sort(kb);for(let H=0,Z=u.length;H<Z;H++){const O=u[H],ee=O.color,le=O.intensity,j=O.distance;let K=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===$s?K=O.shadow.map.texture:K=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)c+=ee.r*le,d+=ee.g*le,h+=ee.b*le;else if(O.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(O.sh.coefficients[N],le);C++}else if(O.isSunLight){const N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const F=O.shadow,B=t.get(O);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[g]=B,i.sunShadowMap[g]=K;const se=F.getViewportCount();for(let xe=0;xe<se;xe++)i.sunShadowMatrix[M+xe]=F.getMatrix(xe),i.sunShadowCascade[M+xe]=F._cascadeData[xe];M+=se,g++}i.sun[p]=N,p++}else if(O.isDirectionalLight){const N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const F=O.shadow,B=t.get(O);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,i.directionalShadow[v]=B,i.directionalShadowMap[v]=K,i.directionalShadowMatrix[v]=O.shadow.matrix,E++}i.directional[v]=N,v++}else if(O.isSpotLight){const N=e.get(O);N.position.setFromMatrixPosition(O.matrixWorld),N.color.copy(ee).multiplyScalar(le),N.distance=j,N.coneCos=Math.cos(O.angle),N.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),N.decay=O.decay,i.spot[m]=N;const F=O.shadow;if(O.map&&(i.spotLightMap[w]=O.map,w++,F.updateMatrices(O),O.castShadow&&P++),i.spotLightMatrix[m]=F.matrix,O.castShadow){const B=t.get(O);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,i.spotShadow[m]=B,i.spotShadowMap[m]=K,x++}m++}else if(O.isRectAreaLight){const N=e.get(O);N.color.copy(ee).multiplyScalar(le),N.halfWidth.set(O.width*.5,0,0),N.halfHeight.set(0,O.height*.5,0),i.rectArea[_]=N,_++}else if(O.isPointLight){const N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),N.distance=O.distance,N.decay=O.decay,O.castShadow){const F=O.shadow,B=t.get(O);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,B.shadowCameraNear=F.camera.near,B.shadowCameraFar=F.camera.far,i.pointShadow[f]=B,i.pointShadowMap[f]=K,i.pointShadowMatrix[f]=O.shadow.matrix,S++}i.point[f]=N,f++}else if(O.isHemisphereLight){const N=e.get(O);N.skyColor.copy(O.color).multiplyScalar(le),N.groundColor.copy(O.groundColor).multiplyScalar(le),i.hemi[y]=N,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;const U=i.hash;(U.sunLength!==p||U.directionalLength!==v||U.pointLength!==f||U.spotLength!==m||U.rectAreaLength!==_||U.hemiLength!==y||U.numSunShadows!==g||U.numDirectionalShadows!==E||U.numPointShadows!==S||U.numSpotShadows!==x||U.numSpotMaps!==w||U.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=v,i.spot.length=m,i.rectArea.length=_,i.point.length=f,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,U.sunLength=p,U.directionalLength=v,U.pointLength=f,U.spotLength=m,U.rectAreaLength=_,U.hemiLength=y,U.numSunShadows=g,U.numDirectionalShadows=E,U.numPointShadows=S,U.numSpotShadows=x,U.numSpotMaps=w,U.numLightProbes=C,i.version=zb++)}function l(u,c){let d=0,h=0,p=0,g=0,M=0,v=0;const f=c.matrixWorldInverse;for(let m=0,_=u.length;m<_;m++){const y=u[m];if(y.isSunLight){const E=i.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),d++}else if(y.isDirectionalLight){const E=i.directional[h];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),h++}else if(y.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),g++}else if(y.isRectAreaLight){const E=i.rectArea[M];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),o.identity(),s.copy(y.matrixWorld),s.premultiply(f),o.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:i}}function Kv(n){const e=new Bb(n),t=[],i=[],r=[];function s(d){c.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Hb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Kv(n),e.set(r,[a])):s>=o.length?(a=new Kv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vb=`uniform sampler2D shadow_pass;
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
}`,Wb=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Xb=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Zv=new ut,Aa=new L,Lf=new L;function Yb(n,e,t){let i=new bl;const r=new Ee,s=new Ee,o=new Ot,a=new rE,l=new sE,u={},c=t.maxTextureSize,d={[ps]:jn,[jn]:ps,[Jn]:Jn},h=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Gb,fragmentShader:Vb}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ut;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new mn(g,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let f=this.type;this.render=function(S,x,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===N_&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cc);const P=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),H=n.state;H.setBlending(ks),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const Z=f!==this.type;Z&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(ee=>ee.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,ee=S.length;O<ee;O++){const le=S[O],j=le.shadow;if(j===void 0){et("WebGLShadowMap:",le,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);const K=j.getFrameExtents();r.multiply(K),s.copy(j.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/K.x),r.x=s.x*K.x,j.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/K.y),r.y=s.y*K.y,j.mapSize.y=s.y));const N=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=N,j.map===null||Z===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===za){if(le.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Gn(r.x,r.y,{format:$s,type:Bn,minFilter:bn,magFilter:bn,generateMipmaps:!1}),j.map.texture.name=le.name+".shadowMap",j.map.depthTexture=new Jo(r.x,r.y,Wi),j.map.depthTexture.name=le.name+".shadowMapDepth",j.map.depthTexture.format=ms,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=An,j.map.depthTexture.magFilter=An}else le.isPointLight?(j.map=new gm(r.x),j.map.depthTexture=new j_(r.x,ur)):(j.map=new Gn(r.x,r.y),j.map.depthTexture=new Jo(r.x,r.y,ur)),j.map.depthTexture.name=le.name+".shadowMap",j.map.depthTexture.format=ms,this.type===cc?(j.map.depthTexture.compareFunction=N?V_:G_,j.map.depthTexture.minFilter=bn,j.map.depthTexture.magFilter=bn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=An,j.map.depthTexture.magFilter=An);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==r.x||j.map.height!==r.y)&&j.map.setSize(r.x,r.y);const F=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();le.isPointLight!==!0&&j.updateMatrices(le,w);const B=j.camera.layers.mask&4294967294?j.camera.layers:w.layers;for(let se=0;se<F;se++){const xe=j.getCamera(se);if(le.isPointLight){const J=j.camera,de=j.matrix,ge=le.distance||J.far;ge!==J.far&&(J.far=ge,J.updateProjectionMatrix()),Aa.setFromMatrixPosition(le.matrixWorld),J.position.copy(Aa),Lf.copy(J.position),Lf.add(Wb[se]),J.up.copy(Xb[se]),J.lookAt(Lf),J.updateMatrixWorld(),de.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Zv.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Zv,J.coordinateSystem,J.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,se),n.clear();else{se===0&&(n.setRenderTarget(j.map),n.clear());const J=j.getViewport(se);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),H.viewport(o)}i=j.getFrustum(se),y(x,w,xe,le,B,this.type)}j.isPointLightShadow!==!0&&this.type===za&&m(j,w),j.needsUpdate=!1}f=this.type,v.needsUpdate=!1,n.setRenderTarget(P,C,U)};function m(S,x){const w=e.update(M);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Gn(r.x,r.y,{format:$s,type:Bn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(x,null,w,h,M,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(x,null,w,p,M,null)}function _(S,x,w,P){let C=null;const U=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)C=U;else if(C=w.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const H=C.uuid,Z=x.uuid;let O=u[H];O===void 0&&(O={},u[H]=O);let ee=O[Z];ee===void 0&&(ee=C.clone(),O[Z]=ee,x.addEventListener("dispose",E)),C=ee}if(C.visible=x.visible,C.wireframe=x.wireframe,P===za?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const H=n.properties.get(C);H.light=w}return C}function y(S,x,w,P,C,U){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===za)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const O=e.update(S),ee=S.material;if(Array.isArray(ee)){const le=O.groups;for(let j=0,K=le.length;j<K;j++){const N=le[j],F=ee[N.materialIndex];if(F&&F.visible){const B=_(S,F,P,U);S.onBeforeShadow(n,S,x,w,O,B,N),n.renderBufferDirect(w,null,O,B,S,N),S.onAfterShadow(n,S,x,w,O,B,N)}}}else if(ee.visible){const le=_(S,ee,P,U);S.onBeforeShadow(n,S,x,w,O,le,null),n.renderBufferDirect(w,null,O,le,S,null),S.onAfterShadow(n,S,x,w,O,le,null)}}const Z=S.children;for(let O=0,ee=Z.length;O<ee;O++)y(Z[O],x,w,P,C,U)}function E(S){S.target.removeEventListener("dispose",E);for(const w in u){const P=u[w],C=S.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function qb(n,e){function t(){let b=!1;const V=new Ot;let q=null;const re=new Ot(0,0,0,0);return{setMask:function(pe){q!==pe&&!b&&(n.colorMask(pe,pe,pe,pe),q=pe)},setLocked:function(pe){b=pe},setClear:function(pe,I,X,he,$){$===!0&&(pe*=he,I*=he,X*=he),V.set(pe,I,X,he),re.equals(V)===!1&&(n.clearColor(pe,I,X,he),re.copy(V))},reset:function(){b=!1,q=null,re.set(-1,0,0,0)}}}function i(){let b=!1,V=!1,q=null,re=null,pe=null;return{setReversed:function(I){if(V!==I){const X=e.get("EXT_clip_control");I?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),V=I;const he=pe;pe=null,this.setClear(he)}},getReversed:function(){return V},setTest:function(I){I?ve(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(I){q!==I&&!b&&(n.depthMask(I),q=I)},setFunc:function(I){if(V&&(I=Xw[I]),re!==I){switch(I){case Vd:n.depthFunc(n.NEVER);break;case Wd:n.depthFunc(n.ALWAYS);break;case Xd:n.depthFunc(n.LESS);break;case wl:n.depthFunc(n.LEQUAL);break;case Yd:n.depthFunc(n.EQUAL);break;case qd:n.depthFunc(n.GEQUAL);break;case $d:n.depthFunc(n.GREATER);break;case Kd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=I}},setLocked:function(I){b=I},setClear:function(I){pe!==I&&(pe=I,V&&(I=1-I),n.clearDepth(I))},reset:function(){b=!1,q=null,re=null,pe=null,V=!1}}}function r(){let b=!1,V=null,q=null,re=null,pe=null,I=null,X=null,he=null,$=null;return{setTest:function(ce){b||(ce?ve(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(ce){V!==ce&&!b&&(n.stencilMask(ce),V=ce)},setFunc:function(ce,Re,_e){(q!==ce||re!==Re||pe!==_e)&&(n.stencilFunc(ce,Re,_e),q=ce,re=Re,pe=_e)},setOp:function(ce,Re,_e){(I!==ce||X!==Re||he!==_e)&&(n.stencilOp(ce,Re,_e),I=ce,X=Re,he=_e)},setLocked:function(ce){b=ce},setClear:function(ce){$!==ce&&(n.clearStencil(ce),$=ce)},reset:function(){b=!1,V=null,q=null,re=null,pe=null,I=null,X=null,he=null,$=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},d={},h={},p=new WeakMap,g=[],M=null,v=!1,f=null,m=null,_=null,y=null,E=null,S=null,x=null,w=new Le(0,0,0),P=0,C=!1,U=null,H=null,Z=null,O=null,ee=null;const le=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,K=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=K>=1):N.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=K>=2);let F=null,B={};const se=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),J=new Ot().fromArray(se),de=new Ot().fromArray(xe);function ge(b,V,q,re){const pe=new Uint8Array(4),I=n.createTexture();n.bindTexture(b,I),n.texParameteri(b,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(b,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let X=0;X<q;X++)b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(V+X,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return I}const Me={};Me[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(n.DEPTH_TEST),o.setFunc(wl),tt(!1),ot(Hg),ve(n.CULL_FACE),Rt(ks);function ve(b){c[b]!==!0&&(n.enable(b),c[b]=!0)}function Ce(b){c[b]!==!1&&(n.disable(b),c[b]=!1)}function Ze(b,V){return h[b]!==V?(n.bindFramebuffer(b,V),h[b]=V,b===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=V),b===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=V),!0):!1}function De(b,V){let q=g,re=!1;if(b){q=p.get(V),q===void 0&&(q=[],p.set(V,q));const pe=b.textures;if(q.length!==pe.length||q[0]!==n.COLOR_ATTACHMENT0){for(let I=0,X=pe.length;I<X;I++)q[I]=n.COLOR_ATTACHMENT0+I;q.length=pe.length,re=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,re=!0);re&&n.drawBuffers(q)}function Je(b){return M!==b?(n.useProgram(b),M=b,!0):!1}const Qe={[yo]:n.FUNC_ADD,[dw]:n.FUNC_SUBTRACT,[pw]:n.FUNC_REVERSE_SUBTRACT};Qe[mw]=n.MIN,Qe[gw]=n.MAX;const je={[vw]:n.ZERO,[xw]:n.ONE,[_w]:n.SRC_COLOR,[D_]:n.SRC_ALPHA,[Tw]:n.SRC_ALPHA_SATURATE,[ww]:n.DST_COLOR,[Mw]:n.DST_ALPHA,[yw]:n.ONE_MINUS_SRC_COLOR,[I_]:n.ONE_MINUS_SRC_ALPHA,[Ew]:n.ONE_MINUS_DST_COLOR,[Sw]:n.ONE_MINUS_DST_ALPHA,[Aw]:n.CONSTANT_COLOR,[bw]:n.ONE_MINUS_CONSTANT_COLOR,[Cw]:n.CONSTANT_ALPHA,[Rw]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(b,V,q,re,pe,I,X,he,$,ce){if(b===ks){v===!0&&(Ce(n.BLEND),v=!1);return}if(v===!1&&(ve(n.BLEND),v=!0),b!==fw){if(b!==f||ce!==C){if((m!==yo||E!==yo)&&(n.blendEquation(n.FUNC_ADD),m=yo,E=yo),ce)switch(b){case Qa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sl:n.blendFunc(n.ONE,n.ONE);break;case Gg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ct("WebGLState: Invalid blending: ",b);break}else switch(b){case Qa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gg:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vg:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",b);break}_=null,y=null,S=null,x=null,w.set(0,0,0),P=0,f=b,C=ce}return}pe=pe||V,I=I||q,X=X||re,(V!==m||pe!==E)&&(n.blendEquationSeparate(Qe[V],Qe[pe]),m=V,E=pe),(q!==_||re!==y||I!==S||X!==x)&&(n.blendFuncSeparate(je[q],je[re],je[I],je[X]),_=q,y=re,S=I,x=X),(he.equals(w)===!1||$!==P)&&(n.blendColor(he.r,he.g,he.b,$),w.copy(he),P=$),f=b,C=!1}function At(b,V){b.side===Jn?Ce(n.CULL_FACE):ve(n.CULL_FACE);let q=b.side===jn;V&&(q=!q),tt(q),b.blending===Qa&&b.transparent===!1?Rt(ks):Rt(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),o.setFunc(b.depthFunc),o.setTest(b.depthTest),o.setMask(b.depthWrite),s.setMask(b.colorWrite);const re=b.stencilWrite;a.setTest(re),re&&(a.setMask(b.stencilWriteMask),a.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),a.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),Pt(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(b){U!==b&&(b?n.frontFace(n.CW):n.frontFace(n.CCW),U=b)}function ot(b){b!==cw?(ve(n.CULL_FACE),b!==H&&(b===Hg?n.cullFace(n.BACK):b===hw?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),H=b}function jt(b){b!==Z&&(j&&n.lineWidth(b),Z=b)}function Pt(b,V,q){b?(ve(n.POLYGON_OFFSET_FILL),(O!==V||ee!==q)&&(O=V,ee=q,o.getReversed()&&(V=-V,q=-q),n.polygonOffset(V,q))):Ce(n.POLYGON_OFFSET_FILL)}function kt(b){b?ve(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function Bt(b){b===void 0&&(b=n.TEXTURE0+le-1),F!==b&&(n.activeTexture(b),F=b)}function nn(b,V,q){q===void 0&&(F===null?q=n.TEXTURE0+le-1:q=F);let re=B[q];re===void 0&&(re={type:void 0,texture:void 0},B[q]=re),(re.type!==b||re.texture!==V)&&(F!==q&&(n.activeTexture(q),F=q),n.bindTexture(b,V||Me[b]),re.type=b,re.texture=V)}function Y(){const b=B[F];b!==void 0&&b.type!==void 0&&(n.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function Ht(){try{n.compressedTexImage2D(...arguments)}catch(b){Ct("WebGLState:",b)}}function at(){try{n.compressedTexImage3D(...arguments)}catch(b){Ct("WebGLState:",b)}}function vt(){try{n.texSubImage2D(...arguments)}catch(b){Ct("WebGLState:",b)}}function Te(){try{n.texSubImage3D(...arguments)}catch(b){Ct("WebGLState:",b)}}function xt(){try{n.compressedTexSubImage2D(...arguments)}catch(b){Ct("WebGLState:",b)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(b){Ct("WebGLState:",b)}}function ze(){try{n.texStorage2D(...arguments)}catch(b){Ct("WebGLState:",b)}}function R(){try{n.texStorage3D(...arguments)}catch(b){Ct("WebGLState:",b)}}function T(){try{n.texImage2D(...arguments)}catch(b){Ct("WebGLState:",b)}}function Q(){try{n.texImage3D(...arguments)}catch(b){Ct("WebGLState:",b)}}function fe(b){return d[b]!==void 0?d[b]:n.getParameter(b)}function ue(b,V){d[b]!==V&&(n.pixelStorei(b,V),d[b]=V)}function we(b){J.equals(b)===!1&&(n.scissor(b.x,b.y,b.z,b.w),J.copy(b))}function D(b){de.equals(b)===!1&&(n.viewport(b.x,b.y,b.z,b.w),de.copy(b))}function z(b,V){let q=u.get(V);q===void 0&&(q=new WeakMap,u.set(V,q));let re=q.get(b);re===void 0&&(re=n.getUniformBlockIndex(V,b.name),n.uniformBlockBinding(V,re,re),q.set(b,re))}function W(b,V,q){const pe=u.get(V).get(b);l[pe]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,q),l[pe]=q)}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},d={},F=null,B={},h={},l={},p=new WeakMap,g=[],M=null,v=!1,f=null,m=null,_=null,y=null,E=null,S=null,x=null,w=new Le(0,0,0),P=0,C=!1,U=null,H=null,Z=null,O=null,ee=null,J.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:Ce,bindFramebuffer:Ze,drawBuffers:De,useProgram:Je,setBlending:Rt,setMaterial:At,setFlipSided:tt,setCullFace:ot,setLineWidth:jt,setPolygonOffset:Pt,setScissorTest:kt,activeTexture:Bt,bindTexture:nn,unbindTexture:Y,compressedTexImage2D:Ht,compressedTexImage3D:at,texImage2D:T,texImage3D:Q,pixelStorei:ue,getParameter:fe,updateUBOMapping:z,uniformBlockBinding:W,texStorage2D:ze,texStorage3D:R,texSubImage2D:vt,texSubImage3D:Te,compressedTexSubImage2D:xt,compressedTexSubImage3D:Fe,scissor:we,viewport:D,reset:ne}}function $b(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ee,c=new WeakMap,d=new Set;let h;const p=new WeakMap,g=new Set,M=new FinalizationRegistry(R=>g.delete(R));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,T){return v?new OffscreenCanvas(R,T):Kc("canvas")}function m(R,T,Q){let fe=1;const ue=ze(R);if((ue.width>Q||ue.height>Q)&&(fe=Q/Math.max(ue.width,ue.height)),fe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const we=Math.floor(fe*ue.width),D=Math.floor(fe*ue.height);h===void 0&&(h=f(we,D));const z=T?f(we,D):h;return z.width=we,z.height=D,z.getContext("2d").drawImage(R,0,0,we,D),et("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+we+"x"+D+")."),z}else return"data"in R&&et("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),R;return R}function _(R){return R.generateMipmaps}function y(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,T,Q,fe,ue,we=!1){if(R!==null){if(n[R]!==void 0)return n[R];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let D;fe&&(D=e.get("EXT_texture_norm16"),D||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=T;if(T===n.RED&&(Q===n.FLOAT&&(z=n.R32F),Q===n.HALF_FLOAT&&(z=n.R16F),Q===n.UNSIGNED_BYTE&&(z=n.R8),Q===n.UNSIGNED_SHORT&&D&&(z=D.R16_EXT),Q===n.SHORT&&D&&(z=D.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(z=n.R8UI),Q===n.UNSIGNED_SHORT&&(z=n.R16UI),Q===n.UNSIGNED_INT&&(z=n.R32UI),Q===n.BYTE&&(z=n.R8I),Q===n.SHORT&&(z=n.R16I),Q===n.INT&&(z=n.R32I)),T===n.RG&&(Q===n.FLOAT&&(z=n.RG32F),Q===n.HALF_FLOAT&&(z=n.RG16F),Q===n.UNSIGNED_BYTE&&(z=n.RG8),Q===n.UNSIGNED_SHORT&&D&&(z=D.RG16_EXT),Q===n.SHORT&&D&&(z=D.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(z=n.RG8UI),Q===n.UNSIGNED_SHORT&&(z=n.RG16UI),Q===n.UNSIGNED_INT&&(z=n.RG32UI),Q===n.BYTE&&(z=n.RG8I),Q===n.SHORT&&(z=n.RG16I),Q===n.INT&&(z=n.RG32I)),T===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(z=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(z=n.RGB16UI),Q===n.UNSIGNED_INT&&(z=n.RGB32UI),Q===n.BYTE&&(z=n.RGB8I),Q===n.SHORT&&(z=n.RGB16I),Q===n.INT&&(z=n.RGB32I)),T===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),Q===n.UNSIGNED_INT&&(z=n.RGBA32UI),Q===n.BYTE&&(z=n.RGBA8I),Q===n.SHORT&&(z=n.RGBA16I),Q===n.INT&&(z=n.RGBA32I)),T===n.RGB&&(Q===n.UNSIGNED_SHORT&&D&&(z=D.RGB16_EXT),Q===n.SHORT&&D&&(z=D.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(z=n.R11F_G11F_B10F)),T===n.RGBA){const W=we?$c:yt.getTransfer(ue);Q===n.FLOAT&&(z=n.RGBA32F),Q===n.HALF_FLOAT&&(z=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(z=W===Lt?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&D&&(z=D.RGBA16_EXT),Q===n.SHORT&&D&&(z=D.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return(z===n.R16F||z===n.R32F||z===n.RG16F||z===n.RG32F||z===n.RGBA16F||z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function x(R,T){let Q;return R?T===null||T===ur||T===Ko?Q=n.DEPTH24_STENCIL8:T===Wi?Q=n.DEPTH32F_STENCIL8:T===Tl&&(Q=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ur||T===Ko?Q=n.DEPTH_COMPONENT24:T===Wi?Q=n.DEPTH_COMPONENT32F:T===Tl&&(Q=n.DEPTH_COMPONENT16),Q}function w(R,T){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==An&&R.minFilter!==bn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function P(R){const T=new WeakRef(R);i.get(R).__ref=T,g.add(T),M.register(R,T,T)}function C(R){const T=i.get(R).__ref;T!==void 0&&(g.delete(T),M.unregister(T))}function U(R){Z(R.target)}function H(R){O(R.target)}function Z(R){R.removeEventListener("dispose",U),C(R),le(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&d.delete(R)}function O(R){R.removeEventListener("dispose",H),C(R),K(R)}function ee(){for(const R of g){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):Z(T))}g.clear(),d.clear()}function le(R){const T=i.get(R);if(T.__webglInit===void 0)return;const Q=R.source,fe=p.get(Q);if(fe){const ue=fe[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&j(R),Object.keys(fe).length===0&&p.delete(Q)}i.remove(R)}function j(R){const T=i.get(R);n.deleteTexture(T.__webglTexture);const Q=R.source,fe=p.get(Q);delete fe[T.__cacheKey],o.memory.textures--}function K(R){const T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Q=R.depthTexture;if(Q&&Q.renderTarget===R&&Z(Q),R.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let we=0;we<T.__webglFramebuffer[ue].length;we++)n.deleteFramebuffer(T.__webglFramebuffer[ue][we]);else n.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)n.deleteFramebuffer(T.__webglFramebuffer[ue]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const fe=R.textures;for(let ue=0,we=fe.length;ue<we;ue++){const D=i.get(fe[ue]);D.__webglTexture&&(n.deleteTexture(D.__webglTexture),o.memory.textures--),i.remove(fe[ue])}i.remove(R)}let N=0;function F(){N=0}function B(){return N}function se(R){N=R}function xe(){const R=N;return R>=r.maxTextures&&et("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),N+=1,R}function J(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function de(R,T){const Q=i.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Q.__version!==R.version){const fe=R.image;if(fe===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{At(Q,R,T);return}}else R.isExternalTexture&&(Q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+T)}function ge(R,T){const Q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Q.__version!==R.version){At(Q,R,T);return}else R.isExternalTexture&&(Q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+T)}function Me(R,T){const Q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Q.__version!==R.version){At(Q,R,T);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+T)}function ve(R,T){const Q=i.get(R);if(R.version>0&&Q.__version!==R.version){tt(Q,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+T)}const Ce={[qs]:n.REPEAT,[Ar]:n.CLAMP_TO_EDGE,[Zd]:n.MIRRORED_REPEAT},Ze={[An]:n.NEAREST,[Nw]:n.NEAREST_MIPMAP_NEAREST,[ou]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[ef]:n.LINEAR_MIPMAP_NEAREST,[br]:n.LINEAR_MIPMAP_LINEAR},De={[Fw]:n.NEVER,[W_]:n.ALWAYS,[Ow]:n.LESS,[G_]:n.LEQUAL,[zw]:n.EQUAL,[V_]:n.GEQUAL,[kw]:n.GREATER,[Bw]:n.NOTEQUAL};function Je(R,T){if(T.type===Wi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===bn||T.magFilter===ef||T.magFilter===ou||T.magFilter===br||T.minFilter===bn||T.minFilter===ef||T.minFilter===ou||T.minFilter===br)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ce[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ce[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ce[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ze[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ze[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,De[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===An||T.minFilter!==ou&&T.minFilter!==br||T.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Qe(R,T){let Q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",U),P(T));const fe=T.source;let ue=p.get(fe);ue===void 0&&(ue={},p.set(fe,ue));const we=J(T);if(we!==R.__cacheKey){ue[we]===void 0&&(ue[we]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ue[we].usedTimes++;const D=ue[R.__cacheKey];D!==void 0&&(ue[R.__cacheKey].usedTimes--,D.usedTimes===0&&j(T)),R.__cacheKey=we,R.__webglTexture=ue[we].texture}return Q}function je(R,T,Q){return Math.floor(Math.floor(R/Q)/T)}function Rt(R,T,Q,fe){const we=R.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Q,fe,T.data);else{we.sort((b,V)=>b.start-V.start);let D=0;for(let b=1;b<we.length;b++){const V=we[D],q=we[b],re=V.start+V.count,pe=je(q.start,T.width,4),I=je(V.start,T.width,4);q.start<=re+1&&pe===I&&je(q.start+q.count-1,T.width,4)===pe?V.count=Math.max(V.count,q.start+q.count-V.start):(++D,we[D]=q)}we.length=D+1;const z=t.getParameter(n.UNPACK_ROW_LENGTH),W=t.getParameter(n.UNPACK_SKIP_PIXELS),ne=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let b=0,V=we.length;b<V;b++){const q=we[b],re=Math.floor(q.start/4),pe=Math.ceil(q.count/4),I=re%T.width,X=Math.floor(re/T.width),he=pe,$=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,I),t.pixelStorei(n.UNPACK_SKIP_ROWS,X),t.texSubImage2D(n.TEXTURE_2D,0,I,X,he,$,Q,fe,T.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,W),t.pixelStorei(n.UNPACK_SKIP_ROWS,ne)}}function At(R,T,Q){let fe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=n.TEXTURE_3D);const ue=Qe(R,T),we=T.source;t.bindTexture(fe,R.__webglTexture,n.TEXTURE0+Q);const D=i.get(we);if(we.version!==D.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const $=yt.getPrimaries(yt.workingColorSpace),ce=T.colorSpace===jr?null:yt.getPrimaries(T.colorSpace),Re=T.colorSpace===jr||$===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let W=m(T.image,!1,r.maxTextureSize);W=Fe(T,W);const ne=s.convert(T.format,T.colorSpace),b=s.convert(T.type);let V=S(T.internalFormat,ne,b,T.normalized,T.colorSpace,T.isVideoTexture);Je(fe,T);let q;const re=T.mipmaps,pe=T.isVideoTexture!==!0,I=D.__version===void 0||ue===!0,X=we.dataReady,he=w(T,W);if(T.isDepthTexture)V=x(T.format===is,T.type),I&&(pe?t.texStorage2D(n.TEXTURE_2D,1,V,W.width,W.height):t.texImage2D(n.TEXTURE_2D,0,V,W.width,W.height,0,ne,b,null));else if(T.isDataTexture)if(re.length>0){pe&&I&&t.texStorage2D(n.TEXTURE_2D,he,V,re[0].width,re[0].height);for(let $=0,ce=re.length;$<ce;$++)q=re[$],pe?X&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,q.width,q.height,ne,b,q.data):t.texImage2D(n.TEXTURE_2D,$,V,q.width,q.height,0,ne,b,q.data);T.generateMipmaps=!1}else pe?(I&&t.texStorage2D(n.TEXTURE_2D,he,V,W.width,W.height),X&&Rt(T,W,ne,b)):t.texImage2D(n.TEXTURE_2D,0,V,W.width,W.height,0,ne,b,W.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pe&&I&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,V,re[0].width,re[0].height,W.depth);for(let $=0,ce=re.length;$<ce;$++)if(q=re[$],T.format!==Li)if(ne!==null)if(pe){if(X)if(T.layerUpdates.size>0){const Re=Rv(q.width,q.height,T.format,T.type);for(const _e of T.layerUpdates){const Be=q.data.subarray(_e*Re/q.data.BYTES_PER_ELEMENT,(_e+1)*Re/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,_e,q.width,q.height,1,ne,Be)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,q.width,q.height,W.depth,ne,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,V,q.width,q.height,W.depth,0,q.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?X&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,q.width,q.height,W.depth,ne,b,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,V,q.width,q.height,W.depth,0,ne,b,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{pe&&I&&t.texStorage2D(n.TEXTURE_2D,he,V,re[0].width,re[0].height);for(let $=0,ce=re.length;$<ce;$++)q=re[$],T.format!==Li?ne!==null?pe?X&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,q.width,q.height,ne,q.data):t.compressedTexImage2D(n.TEXTURE_2D,$,V,q.width,q.height,0,q.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?X&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,q.width,q.height,ne,b,q.data):t.texImage2D(n.TEXTURE_2D,$,V,q.width,q.height,0,ne,b,q.data)}else if(T.isDataArrayTexture)if(pe){if(I&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,V,W.width,W.height,W.depth),X)if(T.layerUpdates.size>0){const $=Rv(W.width,W.height,T.format,T.type);for(const ce of T.layerUpdates){const Re=W.data.subarray(ce*$/W.data.BYTES_PER_ELEMENT,(ce+1)*$/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,W.width,W.height,1,ne,b,Re)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,ne,b,W.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,V,W.width,W.height,W.depth,0,ne,b,W.data);else if(T.isData3DTexture)pe?(I&&t.texStorage3D(n.TEXTURE_3D,he,V,W.width,W.height,W.depth),X&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,ne,b,W.data)):t.texImage3D(n.TEXTURE_3D,0,V,W.width,W.height,W.depth,0,ne,b,W.data);else if(T.isFramebufferTexture){if(I)if(pe)t.texStorage2D(n.TEXTURE_2D,he,V,W.width,W.height);else{let $=W.width,ce=W.height;for(let Re=0;Re<he;Re++)t.texImage2D(n.TEXTURE_2D,Re,V,$,ce,0,ne,b,null),$>>=1,ce>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const $=n.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),W.parentNode!==$){$.appendChild(W),d.add(T),$.onpaint=ce=>{const Re=ce.changedElements;for(const _e of d)Re.includes(_e.image)&&(_e.needsUpdate=!0)},$.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,W);else{const Re=n.RGBA,_e=n.RGBA,Be=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Re,_e,Be,W)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(pe&&I){const $=ze(re[0]);t.texStorage2D(n.TEXTURE_2D,he,V,$.width,$.height)}for(let $=0,ce=re.length;$<ce;$++)q=re[$],pe?X&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ne,b,q):t.texImage2D(n.TEXTURE_2D,$,V,ne,b,q);T.generateMipmaps=!1}else if(pe){if(I){const $=ze(W);t.texStorage2D(n.TEXTURE_2D,he,V,$.width,$.height)}X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,b,W)}else t.texImage2D(n.TEXTURE_2D,0,V,ne,b,W);_(T)&&T.mipmapsAutoUpdate===!0&&y(fe),D.__version=we.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function tt(R,T,Q){if(T.image.length!==6)return;const fe=Qe(R,T),ue=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Q);const we=i.get(ue);if(ue.version!==we.__version||fe===!0){t.activeTexture(n.TEXTURE0+Q);const D=yt.getPrimaries(yt.workingColorSpace),z=T.colorSpace===jr?null:yt.getPrimaries(T.colorSpace),W=T.colorSpace===jr||D===z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);const ne=T.isCompressedTexture||T.image[0].isCompressedTexture,b=T.image[0]&&T.image[0].isDataTexture,V=[];for(let _e=0;_e<6;_e++)!ne&&!b?V[_e]=m(T.image[_e],!0,r.maxCubemapSize):V[_e]=b?T.image[_e].image:T.image[_e],V[_e]=Fe(T,V[_e]);const q=V[0],re=s.convert(T.format,T.colorSpace),pe=s.convert(T.type);let I=S(T.internalFormat,re,pe,T.normalized,T.colorSpace);const X=T.isVideoTexture!==!0,he=we.__version===void 0||fe===!0,$=ue.dataReady;let ce=w(T,q);Je(n.TEXTURE_CUBE_MAP,T);let Re;if(T.isDepthTexture){if(I=x(T.format===is,T.type),he)if(X)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,I,q.width,q.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,I,q.width,q.height,0,re,pe,null)}else if(ne){X&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,I,q.width,q.height);for(let _e=0;_e<6;_e++){Re=V[_e].mipmaps;for(let Be=0;Be<Re.length;Be++){const wt=Re[Be];T.format!==Li?re!==null?X?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,0,0,wt.width,wt.height,re,wt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,I,wt.width,wt.height,0,wt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,0,0,wt.width,wt.height,re,pe,wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,I,wt.width,wt.height,0,re,pe,wt.data)}}}else{if(Re=T.mipmaps,X&&he){Re.length>0&&ce++;const _e=ze(V[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,I,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(b){X?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,V[_e].width,V[_e].height,re,pe,V[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,I,V[_e].width,V[_e].height,0,re,pe,V[_e].data);for(let Be=0;Be<Re.length;Be++){const lt=Re[Be].image[_e].image;X?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,0,0,lt.width,lt.height,re,pe,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,I,lt.width,lt.height,0,re,pe,lt.data)}}else{X?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,re,pe,V[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,I,re,pe,V[_e]);for(let Be=0;Be<Re.length;Be++){const wt=Re[Be];X?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,0,0,re,pe,wt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,I,re,pe,wt.image[_e])}}}_(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),we.__version=ue.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ot(R,T,Q,fe,ue,we){const D=s.convert(Q.format,Q.colorSpace),z=s.convert(Q.type),W=S(Q.internalFormat,D,z,Q.normalized,Q.colorSpace),ne=i.get(T),b=i.get(Q);if(b.__renderTarget=T,!ne.__hasExternalTextures){const V=Math.max(1,T.width>>we),q=Math.max(1,T.height>>we);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,we,W,V,q,T.depth,0,D,z,null):t.texImage2D(ue,we,W,V,q,0,D,z,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Te(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ue,b.__webglTexture,0,vt(T)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,ue,b.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(R,T,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){const fe=T.depthTexture,ue=fe&&fe.isDepthTexture?fe.type:null,we=x(T.stencilBuffer,ue),D=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(T),we,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(T),we,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,we,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,R)}else{const fe=T.textures;for(let ue=0;ue<fe.length;ue++){const we=fe[ue],D=s.convert(we.format,we.colorSpace),z=s.convert(we.type),W=S(we.internalFormat,D,z,we.normalized,we.colorSpace);Te(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(T),W,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(T),W,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,W,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(R,T,Q){const fe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(T.depthTexture);ue.__renderTarget=T;const we=fe?T.depthTexture.image[0]:T.depthTexture.image;(!ue.__webglTexture||we.width!==T.width||we.height!==T.height)&&(we.width=T.width,we.height=T.height,T.depthTexture.needsUpdate=!0),fe?ve(T.depthTexture,0):de(T.depthTexture,0);const D=ue.__webglTexture,z=vt(T),W=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,ne=T.depthTexture.format===is?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ms)Te(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,W,D,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,ne,W,D,0);else if(T.depthTexture.format===is)Te(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,W,D,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,ne,W,D,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(R){const T=i.get(R),Q=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const fe=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){const ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",ue)};fe.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=fe}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let fe=0;fe<6;fe++)Pt(T.__webglFramebuffer[fe],R,fe);else R.texture.mipmaps.length>0?Pt(T.__webglFramebuffer[0],R,0):Pt(T.__webglFramebuffer,R,0);else if(Q){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=n.createRenderbuffer(),jt(T.__webglDepthbuffer[fe],R,!1);else{const ue=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,we)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),jt(T.__webglDepthbuffer,R,!1);else{const ue=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(R,T,Q){const fe=i.get(R);T!==void 0&&ot(fe.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&kt(R)}function nn(R){const T=R.texture,Q=i.get(R),fe=i.get(T);R.addEventListener("dispose",H),P(R);const ue=R.textures,we=R.isWebGLCubeRenderTarget===!0,D=ue.length>1;if(D||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=T.version,o.memory.textures++),we){Q.__webglFramebuffer=[];for(let z=0;z<6;z++)if(T.mipmaps.length>0){Q.__webglFramebuffer[z]=[];for(let W=0;W<T.mipmaps.length;W++)Q.__webglFramebuffer[z][W]=n.createFramebuffer()}else Q.__webglFramebuffer[z]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let z=0;z<T.mipmaps.length;z++)Q.__webglFramebuffer[z]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(D)for(let z=0,W=ue.length;z<W;z++){const ne=i.get(ue[z]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Te(R)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let z=0;z<ue.length;z++){const W=ue[z];Q.__webglColorRenderbuffer[z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[z]);const ne=s.convert(W.format,W.colorSpace),b=s.convert(W.type),V=S(W.internalFormat,ne,b,W.normalized,W.colorSpace,R.isXRRenderTarget===!0),q=vt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,V,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,Q.__webglColorRenderbuffer[z])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),jt(Q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),Je(n.TEXTURE_CUBE_MAP,T);for(let z=0;z<6;z++)if(T.mipmaps.length>0)for(let W=0;W<T.mipmaps.length;W++)ot(Q.__webglFramebuffer[z][W],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,W);else ot(Q.__webglFramebuffer[z],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);_(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(D){for(let z=0,W=ue.length;z<W;z++){const ne=ue[z],b=i.get(ne);let V=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(V=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,b.__webglTexture),Je(V,ne),ot(Q.__webglFramebuffer,R,ne,n.COLOR_ATTACHMENT0+z,V,0),_(ne)&&y(V)}t.unbindTexture()}else{let z=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(z=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,fe.__webglTexture),Je(z,T),T.mipmaps.length>0)for(let W=0;W<T.mipmaps.length;W++)ot(Q.__webglFramebuffer[W],R,T,n.COLOR_ATTACHMENT0,z,W);else ot(Q.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,z,0);_(T)?y(z):T.mipmaps.length>0&&n.texParameteri(z,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&kt(R)}function Y(R){const T=R.textures;for(let Q=0,fe=T.length;Q<fe;Q++){const ue=T[Q];if(_(ue)&&ue.mipmapsAutoUpdate===!0){const we=E(R),D=i.get(ue).__webglTexture;t.bindTexture(we,D),y(we),t.unbindTexture()}}}const Ht=[];function at(R){if(R.samples>0){if(Te(R)===!1){const T=R.textures,Q=R.width,fe=R.height;let ue=n.COLOR_BUFFER_BIT;const we=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=i.get(R),z=T.length>1;if(z)for(let ne=0;ne<T.length;ne++)t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let ne=0;ne<T.length;ne++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,D.__webglColorRenderbuffer[ne]);const b=i.get(T[ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,b,0)}n.blitFramebuffer(0,0,Q,fe,0,0,Q,fe,ue,n.NEAREST),l===!0&&(Ht.length=0,Ht.push(n.COLOR_ATTACHMENT0+ne),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ht.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),z)for(let ne=0;ne<T.length;ne++){t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,D.__webglColorRenderbuffer[ne]);const b=i.get(T[ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,b,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function vt(R){return Math.min(r.maxSamples,R.samples)}function Te(R){const T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xt(R){const T=o.render.frame;c.get(R)!==T&&(c.set(R,T),R.update())}function Fe(R,T){const Q=R.colorSpace,fe=R.format,ue=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Q!==qc&&Q!==jr&&(yt.getTransfer(Q)===Lt?(fe!==Li||ue!==_i)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",Q)),T}function ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=xe,this.resetTextureUnits=F,this.getTextureUnits=B,this.setTextureUnits=se,this.setTexture2D=de,this.setTexture2DArray=ge,this.setTexture3D=Me,this.setTextureCube=ve,this.rebindTextures=Bt,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Te,this.dispose=ee}function Kb(n,e){function t(i,r=jr){let s;const o=yt.getTransfer(r);if(i===_i)return n.UNSIGNED_BYTE;if(i===J0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Q0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===z_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===k_)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===F_)return n.BYTE;if(i===O_)return n.SHORT;if(i===Tl)return n.UNSIGNED_SHORT;if(i===Z0)return n.INT;if(i===ur)return n.UNSIGNED_INT;if(i===Wi)return n.FLOAT;if(i===Bn)return n.HALF_FLOAT;if(i===B_)return n.ALPHA;if(i===H_)return n.RGB;if(i===Li)return n.RGBA;if(i===ms)return n.DEPTH_COMPONENT;if(i===is)return n.DEPTH_STENCIL;if(i===j0)return n.RED;if(i===em)return n.RED_INTEGER;if(i===$s)return n.RG;if(i===tm)return n.RG_INTEGER;if(i===nm)return n.RGBA_INTEGER;if(i===hc||i===fc||i===dc||i===pc)if(o===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===hc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===hc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jd||i===Qd||i===jd||i===ep)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Jd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ep)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tp||i===np||i===ip||i===rp||i===sp||i===Xc||i===op)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===tp||i===np)return o===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ip)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===rp)return s.COMPRESSED_R11_EAC;if(i===sp)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Xc)return s.COMPRESSED_RG11_EAC;if(i===op)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ap||i===lp||i===up||i===cp||i===hp||i===fp||i===dp||i===pp||i===mp||i===gp||i===vp||i===xp||i===_p||i===yp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ap)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===up)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_p)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mp||i===Sp||i===wp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Mp)return o===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ep||i===Tp||i===Yc||i===Ap)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ep)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Tp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ap)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ko?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jb=`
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

}`;class Qb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ey(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new un({vertexShader:Zb,fragmentShader:Jb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mn(new oa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jb extends js{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,d=null,h=null,p=null,g=null;const M=typeof XRWebGLBinding<"u",v=new Qb,f={},m=t.getContextAttributes();let _=null,y=null;const E=[],S=[],x=new Ee;let w=null,P=null;const C=new ai;C.viewport=new Ot;const U=new ai;U.viewport=new Ot;const H=[C,U],Z=new uE;let O=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=E[J];return de===void 0&&(de=new cf,E[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=E[J];return de===void 0&&(de=new cf,E[J]=de),de.getGripSpace()},this.getHand=function(J){let de=E[J];return de===void 0&&(de=new cf,E[J]=de),de.getHandSpace()};function le(J){const de=S.indexOf(J.inputSource);if(de===-1)return;const ge=E[de];ge!==void 0&&(ge.update(J.inputSource,J.frame,u||o),ge.dispatchEvent({type:J.type,data:J.inputSource}))}function j(){r.removeEventListener("select",le),r.removeEventListener("selectstart",le),r.removeEventListener("selectend",le),r.removeEventListener("squeeze",le),r.removeEventListener("squeezestart",le),r.removeEventListener("squeezeend",le),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",K);for(let J=0;J<E.length;J++){const de=S[J];de!==null&&(S[J]=null,E[J].disconnect(de))}O=null,ee=null,v.reset();for(const J in f)delete f[J];if(e.setRenderTarget(_),p=null,h=null,d=null,r=null,y=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),P!==null){const J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",le),r.addEventListener("selectstart",le),r.addEventListener("selectend",le),r.addEventListener("squeeze",le),r.addEventListener("squeezestart",le),r.addEventListener("squeezeend",le),r.addEventListener("end",j),r.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Me=null,ve=null;m.depth&&(ve=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?is:ms,Me=m.stencil?Ko:ur);const Ce={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Ce),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Gn(h.textureWidth,h.textureHeight,{format:Li,type:_i,depthTexture:new Jo(h.textureWidth,h.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Gn(p.framebufferWidth,p.framebufferHeight,{format:Li,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),xe.setContext(r),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(J){for(let de=0;de<J.removed.length;de++){const ge=J.removed[de],Me=S.indexOf(ge);Me>=0&&(S[Me]=null,E[Me].disconnect(ge))}for(let de=0;de<J.added.length;de++){const ge=J.added[de];let Me=S.indexOf(ge);if(Me===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=S.length){S.push(ge),Me=Ce;break}else if(S[Ce]===null){S[Ce]=ge,Me=Ce;break}if(Me===-1)break}const ve=E[Me];ve&&ve.connect(ge)}}function N(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let de=J.near,ge=J.far;v.texture!==null&&(v.depthNear>0&&(de=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),Z.near=U.near=C.near=de,Z.far=U.far=C.far=ge,(O!==Z.near||ee!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),O=Z.near,ee=Z.far),Z.layers.mask=J.layers.mask|6,C.layers.mask=Z.layers.mask&-5,U.layers.mask=Z.layers.mask&-3;const Me=J.parent,ve=Z.cameras;N(Z,Me);for(let Ce=0;Ce<ve.length;Ce++)N(ve[Ce],Me);Z.projectionMatrix.copy(C.projectionMatrix),Z.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),F(J,Z,Me)};function F(J,de,ge){ge===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(ge.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=bp*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(Z)},this.getCameraTexture=function(J){return f[J]};let B=null;function se(J,de){if(c=de.getViewerPose(u||o),g=de,c!==null){const ge=c.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Me=!1;ge.length!==Z.cameras.length&&(Z.cameras.length=0,Me=!0);for(let De=0;De<ge.length;De++){const Je=ge[De];let Qe=null;if(p!==null)Qe=p.getViewport(Je);else{const Rt=d.getViewSubImage(h,Je);Qe=Rt.viewport,De===0&&(e.setRenderTargetTextures(y,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(y))}let je=H[De];je===void 0&&(je=new ai,je.layers.enable(De),je.viewport=new Ot,H[De]=je),je.matrix.fromArray(Je.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Je.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),De===0&&(Z.matrix.copy(je.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Me===!0&&Z.cameras.push(je)}const ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=i.getBinding();const De=d.getDepthInformation(ge[0]);De&&De.isValid&&De.texture&&v.init(De,r.renderState)}if(ve&&ve.includes("camera-access")&&M){e.state.unbindTexture(),d=i.getBinding();for(let De=0;De<ge.length;De++){const Je=ge[De].camera;if(Je){let Qe=f[Je];Qe||(Qe=new ey,f[Je]=Qe);const je=d.getCameraImage(Je);Qe.sourceTexture=je}}}}for(let ge=0;ge<E.length;ge++){const Me=S[ge],ve=E[ge];Me!==null&&ve!==void 0&&ve.update(Me,de,u||o)}B&&B(J,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}const xe=new vy;xe.setAnimationLoop(se),this.setAnimationLoop=function(J){B=J},this.dispose=function(){}}}const eC=new ut,by=new st;by.set(-1,0,0,0,1,0,0,0,1);function tC(n,e){function t(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,fy(n)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,m,_,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(v,f):f.isMeshLambertMaterial?(s(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(v,f),d(v,f)):f.isMeshPhongMaterial?(s(v,f),c(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(v,f),h(v,f),f.isMeshPhysicalMaterial&&p(v,f,y)):f.isMeshMatcapMaterial?(s(v,f),g(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),M(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(o(v,f),f.isLineDashedMaterial&&a(v,f)):f.isPointsMaterial?l(v,f,m,_):f.isSpriteMaterial?u(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,t(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===jn&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,t(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===jn&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,t(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,t(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const m=e.get(f),_=m.envMap,y=m.envMapRotation;_&&(v.envMap.value=_,v.envMapRotation.value.setFromMatrix4(eC.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(by),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,v.aoMapTransform))}function o(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform))}function a(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,m,_){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*m,v.scale.value=_*.5,f.map&&(v.map.value=f.map,t(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function d(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function h(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function p(v,f,m){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===jn&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,f){f.matcap&&(v.matcap.value=f.matcap)}function M(v,f){const m=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function nC(n,e,t,i){let r={},s={};function o(m,_){const y=_.program;i.uniformBlockBinding(m,y,r[m.id])}function a(m,_){let y=r[m.id];y===void 0&&(g(m),y=l(m),r[m.id]=y,m.addEventListener("dispose",v));const E=_.program;i.updateUBOMapping(m,E);const S=e.render.frame;s[m.id]!==S&&(u(m),s[m.id]=S)}function l(m){const _=n.createBuffer(),y=m.__size,E=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function u(m){const _=r[m.id],y=m.uniforms,E=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,x=y.length;S<x;S++){const w=y[S];if(Array.isArray(w))for(let P=0,C=w.length;P<C;P++)c(w[P],S,P,E);else c(w,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(m,_,y,E){if(h(m,_,y,E)===!0){const S=m.__offset,x=m.value;if(Array.isArray(x)){let w=0;for(let P=0;P<x.length;P++){const C=x[P],U=M(C,!0);d(C,m.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,m.__data)}}function d(m,_,y){typeof m=="number"||typeof m=="boolean"?_[y]=m:m.isMatrix3?(_[y]=m.elements[0],_[y+1]=m.elements[1],_[y+2]=m.elements[2],_[y+3]=0,_[y+4]=m.elements[3],_[y+5]=m.elements[4],_[y+6]=m.elements[5],_[y+7]=0,_[y+8]=m.elements[6],_[y+9]=m.elements[7],_[y+10]=m.elements[8],_[y+11]=0):ArrayBuffer.isView(m)?_.set(m.subarray(0,_.length-y),y):m.toArray(_,y)}function h(m,_,y,E){const S=m.value,x=_+"_"+y;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);const w=E[x];let P=!1;for(let C=0;C<S.length;C++)p(S[C],w,C)===!0&&(P=!0);return P}return p(S,E,x)}function p(m,_,y){if(_[y]===void 0)return typeof m=="number"||typeof m=="boolean"?_[y]=m:ArrayBuffer.isView(m)?_[y]=m.slice():_[y]=m.clone(),!0;{const E=_[y];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return _[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function g(m){const _=m.uniforms;let y=0;const E=16;for(let x=0,w=_.length;x<w;x++){const P=Array.isArray(_[x])?_[x]:[_[x]];for(let C=0,U=P.length;C<U;C++){const H=P[C],Z=Array.isArray(H.value)?H.value:[H.value],O=Array.isArray(_[x])||Array.isArray(H.value);let ee=y;for(let j=0,K=Z.length;j<K;j++){const N=Z[j],F=M(N,O),B=y%E,se=B%F.boundary,xe=B+se;y+=se,xe!==0&&E-xe<F.storage&&(y+=E-xe),j===0&&(ee=y),y+=F.storage}const le=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new le((y-ee)/Float32Array.BYTES_PER_ELEMENT),H.__offset=ee}}const S=y%E;return S>0&&(y+=E-S),m.__size=y,m.__cache={},this}function M(m,_){const y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):et("WebGLRenderer: Unsupported uniform value type.",m),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(m){const _=m.target;_.removeEventListener("dispose",v),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function f(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:f}}const iC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ji=null;function rC(){return ji===null&&(ji=new yh(iC,16,16,$s,Bn),ji.name="DFG_LUT",ji.minFilter=bn,ji.magFilter=bn,ji.wrapS=Ar,ji.wrapT=Ar,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}class sC{constructor(e={}){const{canvas:t=Vw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=_i}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const M=p,v=new Set([nm,tm,em]),f=new Set([_i,ur,Tl,Ko,J0,Q0]),m=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,S=null;const x=[],w=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,H=null,Z=null,O=null,ee=null;this._outputColorSpace=vi;let le=0,j=0,K=null,N=-1,F=null;const B=new Ot,se=new Ot;let xe=null;const J=new Le(0);let de=0,ge=t.width,Me=t.height,ve=1,Ce=null,Ze=null;const De=new Ot(0,0,ge,Me),Je=new Ot(0,0,ge,Me);let Qe=!1;const je=new bl,Rt=new lm;let At=!1,tt=!1;const ot=new ut,jt=new L,Pt=new Ot,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function nn(){return K===null?ve:1}let Y=i;function Ht(A,G){return t.getContext(A,G)}let at,vt,Te,xt,Fe,ze,R,T,Q,fe,ue,we,D,z,W,ne,b,V,q,re,pe,I,X;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${V0}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",_e,!1),Y===null){const G="webgl2";if(Y=Ht(G,A),Y===null)throw Ht(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(A){throw t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ct("WebGLRenderer: "+A.message),A}function he(){at=new lA(Y),at.init(),pe=new Kb(Y,at),vt=new J3(Y,at,e,pe),Te=new qb(Y,at),vt.reversedDepthBuffer&&h&&Te.buffers.depth.setReversed(!0),Z=Y.createFramebuffer(),O=Y.createFramebuffer(),ee=Y.createFramebuffer(),xt=new hA(Y),Fe=new Db,ze=new $b(Y,at,Te,Fe,vt,pe,xt),R=new aA(C),T=new dE(Y),I=new K3(Y,T),Q=new uA(Y,T,xt,I),fe=new dA(Y,Q,T,I,xt),V=new fA(Y,vt,ze),W=new Q3(Fe),ue=new Nb(C,R,at,vt,I,W),we=new tC(C,Fe),D=new Ub,z=new Hb(at),b=new $3(C,R,Te,fe,g,l),ne=new Yb(C,fe,vt),X=new nC(Y,xt,vt,Te),q=new Z3(Y,at,xt),re=new cA(Y,at,xt),xt.programs=ue.programs,C.capabilities=vt,C.extensions=at,C.properties=Fe,C.renderLists=D,C.shadowMap=ne,C.state=Te,C.info=xt}M!==_i&&(P=new mA(M,t.width,t.height,a,r,s));const $=new jb(C,Y);this.xr=$,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const A=at.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=at.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A!==void 0&&(ve=A,this.setSize(ge,Me,!1))},this.getSize=function(A){return A.set(ge,Me)},this.setSize=function(A,G,ae=!0){if($.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=A,Me=G,t.width=Math.floor(A*ve),t.height=Math.floor(G*ve),ae===!0&&(t.style.width=A+"px",t.style.height=G+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(ge*ve,Me*ve).floor()},this.setDrawingBufferSize=function(A,G,ae){ge=A,Me=G,ve=ae,t.width=Math.floor(A*ae),t.height=Math.floor(G*ae),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(M===_i){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(B)},this.getViewport=function(A){return A.copy(De)},this.setViewport=function(A,G,ae,te){A.isVector4?De.set(A.x,A.y,A.z,A.w):De.set(A,G,ae,te),Te.viewport(B.copy(De).multiplyScalar(nn()).round())},this.getScissor=function(A){return A.copy(Je)},this.setScissor=function(A,G,ae,te){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,G,ae,te),Te.scissor(se.copy(Je).multiplyScalar(nn()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(A){Te.setScissorTest(Qe=A)},this.setOpaqueSort=function(A){Ce=A},this.setTransparentSort=function(A){Ze=A},this.getClearColor=function(A){return A.copy(b.getClearColor())},this.setClearColor=function(){b.setClearColor(...arguments)},this.getClearAlpha=function(){return b.getClearAlpha()},this.setClearAlpha=function(){b.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,ae=!0){let te=0;if(A){let ie=!1;if(K!==null){const Pe=K.texture.format;ie=v.has(Pe)}if(ie){const Pe=K.texture.type,Ge=f.has(Pe),Ae=b.getClearColor(),Ie=b.getClearAlpha(),qe=Ae.r,it=Ae.g,ht=Ae.b;Ge?(m[0]=qe,m[1]=it,m[2]=ht,m[3]=Ie,Y.clearBufferuiv(Y.COLOR,0,m)):(_[0]=qe,_[1]=it,_[2]=ht,_[3]=Ie,Y.clearBufferiv(Y.COLOR,0,_))}else te|=Y.COLOR_BUFFER_BIT}G&&(te|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(te|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&Y.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),H=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),b.dispose(),D.dispose(),z.dispose(),ze.dispose(),Fe.dispose(),R.dispose(),fe.dispose(),Q.dispose(),I.dispose(),X.dispose(),ue.dispose(),$.dispose(),$.removeEventListener("sessionstart",ii),$.removeEventListener("sessionend",Wn),Ft.stop()};function ce(A){A.preventDefault(),Yg("WebGLRenderer: Context Lost."),U=!0}function Re(){Yg("WebGLRenderer: Context Restored."),U=!1;const A=xt.autoReset,G=ne.enabled,ae=ne.autoUpdate,te=ne.needsUpdate,ie=ne.type;he(),xt.autoReset=A,ne.enabled=G,ne.autoUpdate=ae,ne.needsUpdate=te,ne.type=ie}function _e(A){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Be(A){const G=A.target;G.removeEventListener("dispose",Be),wt(G)}function wt(A){lt(A),Fe.remove(A)}function lt(A){const G=Fe.get(A).programs;G!==void 0&&(G.forEach(function(ae){ue.releaseProgram(ae)}),A.isShaderMaterial&&ue.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,ae,te,ie,Pe){G===null&&(G=kt);const Ge=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ae=to(A,G,ae,te,ie);Te.setMaterial(te,Ge);let Ie=ae.index,qe=1;if(te.wireframe===!0){if(Ie=Q.getWireframeAttribute(ae),Ie===void 0)return;qe=2}const it=ae.drawRange,ht=ae.attributes.position;let We=it.start*qe,k=(it.start+it.count)*qe;Pe!==null&&(We=Math.max(We,Pe.start*qe),k=Math.min(k,(Pe.start+Pe.count)*qe)),Ie!==null?(We=Math.max(We,0),k=Math.min(k,Ie.count)):ht!=null&&(We=Math.max(We,0),k=Math.min(k,ht.count));const oe=k-We;if(oe<0||oe===1/0)return;I.setup(ie,te,Ae,ae,Ie);let me,ye=q;if(Ie!==null&&(me=T.get(Ie),ye=re,ye.setIndex(me)),ie.isMesh)te.wireframe===!0?(Te.setLineWidth(te.wireframeLinewidth*nn()),ye.setMode(Y.LINES)):ye.setMode(Y.TRIANGLES);else if(ie.isLine){let ke=te.linewidth;ke===void 0&&(ke=1),Te.setLineWidth(ke*nn()),ie.isLineSegments?ye.setMode(Y.LINES):ie.isLineLoop?ye.setMode(Y.LINE_LOOP):ye.setMode(Y.LINE_STRIP)}else ie.isPoints?ye.setMode(Y.POINTS):ie.isSprite&&ye.setMode(Y.TRIANGLES);if(ie.isBatchedMesh)if(at.get("WEBGL_multi_draw"))ye.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const ke=ie._multiDrawStarts,Se=ie._multiDrawCounts,$e=ie._multiDrawCount,Xe=Ie?T.get(Ie).bytesPerElement:1,Oe=Fe.get(te).currentProgram.getUniforms();for(let _t=0;_t<$e;_t++)Oe.setValue(Y,"_gl_DrawID",_t),ye.render(ke[_t]/Xe,Se[_t])}else if(ie.isInstancedMesh)ye.renderInstances(We,oe,ie.count);else if(ae.isInstancedBufferGeometry){const ke=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Se=Math.min(ae.instanceCount,ke);ye.renderInstances(We,oe,Se)}else ye.render(We,oe)};function Mt(A,G,ae,te){H!==null&&A.isNodeMaterial&&H.setObject(te,A),At===!0&&W.setState(A,ae,!1),A.transparent===!0&&A.side===Jn&&A.forceSinglePass===!1?(A.side=jn,A.needsUpdate=!0,kr(A,G,te),A.side=ps,A.needsUpdate=!0,kr(A,G,te),A.side=Jn):kr(A,G,te)}this.compile=function(A,G,ae=null){ae===null&&(ae=A),H!==null&&H.renderStart(A,G,ae),S=z.get(ae),S.init(G),w.push(S),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test(G.layers)&&(S.pushLight(ie),ie.castShadow&&S.pushShadow(ie))}),A!==ae&&A.traverseVisible(function(ie){ie.isLight&&ie.layers.test(G.layers)&&(S.pushLight(ie),ie.castShadow&&S.pushShadow(ie))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),tt=this.localClippingEnabled,At=W.init(this.clippingPlanes,tt),At===!0&&W.setGlobalState(this.clippingPlanes,G),H!==null&&ne.render(S.state.shadowsArray,ae,G);const te=new Set;return A.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const Pe=ie.material;if(Pe)if(Array.isArray(Pe))for(let Ge=0;Ge<Pe.length;Ge++){const Ae=Pe[Ge];Mt(Ae,ae,G,ie),te.add(Ae)}else Mt(Pe,ae,G,ie),te.add(Pe)}),S=w.pop(),H!==null&&H.renderEnd(),te},this.compileAsync=function(A,G,ae=null){const te=this.compile(A,G,ae);return new Promise(ie=>{function Pe(){if(te.forEach(function(Ge){const Ie=Fe.get(Ge).currentProgram;(Ie===void 0||Ie.isReady())&&te.delete(Ge)}),te.size===0){ie(A);return}setTimeout(Pe,10)}at.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let St=null;function bt(A){St&&St(A)}function ii(){Ft.stop()}function Wn(){Ft.start()}const Ft=new vy;Ft.setAnimationLoop(bt),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(A){St=A,$.setAnimationLoop(A),A===null?Ft.stop():Ft.start()},$.addEventListener("sessionstart",ii),$.addEventListener("sessionend",Wn),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;H!==null&&H.renderStart(A,G);const ae=$.enabled===!0&&$.isPresenting===!0,te=P!==null&&(K===null||ae)&&P.begin(C,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(G),G=$.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,G,K),S=z.get(A,w.length),S.init(G),S.state.textureUnits=ze.getTextureUnits(),w.push(S),ot.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Rt.setFromArrayCamera(G):je.setFromProjectionMatrix(ot,Xi,G.reversedDepth),tt=this.localClippingEnabled,At=W.init(this.clippingPlanes,tt),E=D.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const Ge=C.xr.getDepthSensingMesh();Ge!==null&&hn(Ge,G,-1/0,C.sortObjects)}hn(A,G,0,C.sortObjects),E.finish(),H!==null&&H.updateLights(S.state.lightsArray),C.sortObjects===!0&&E.sort(Ce,Ze),Bt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Bt&&b.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),At===!0&&W.beginShadows();const ie=S.state.shadowsArray;if(ne.render(ie,A,G),At===!0&&W.endShadows(),(te&&P.hasRenderPass())===!1){const Ge=E.opaque,Ae=E.transmissive;if(S.setupLights(),G.isArrayCamera){const Ie=G.cameras;if(Ae.length>0)for(let qe=0,it=Ie.length;qe<it;qe++){const ht=Ie[qe];Nn(Ge,Ae,A,ht)}Bt&&b.render(A);for(let qe=0,it=Ie.length;qe<it;qe++){const ht=Ie[qe];Xn(E,A,ht,ht.viewport)}}else Ae.length>0&&Nn(Ge,Ae,A,G),Bt&&b.render(A),Xn(E,A,G)}K!==null&&j===0&&(ze.updateMultisampleRenderTarget(K),ze.updateRenderTargetMipmap(K)),te&&P.end(C),A.isScene===!0&&A.onAfterRender(C,A,G),I.resetDefaultState(),N=-1,F=null,w.pop(),w.length>0?(S=w[w.length-1],ze.setTextureUnits(S.state.textureUnits),At===!0&&W.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,H!==null&&H.renderEnd()};function hn(A,G,ae,te){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)ae=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){const Ge=G.isArrayCamera?Rt:je;if(!A.frustumCulled||A.intersectsFrustum(Ge)){te&&Pt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ot);const Ae=fe.update(A),Ie=A.material;Ie.visible&&E.push(A,Ae,Ie,ae,Pt.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){const Ge=G.isArrayCamera?Rt:je;if(!A.frustumCulled||A.intersectsFrustum(Ge)){const Ae=fe.update(A),Ie=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pt.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Pt.copy(Ae.boundingSphere.center)),Pt.applyMatrix4(A.matrixWorld).applyMatrix4(ot)),Array.isArray(Ie)){const qe=Ae.groups;for(let it=0,ht=qe.length;it<ht;it++){const We=qe[it],k=Ie[We.materialIndex];k&&k.visible&&E.push(A,Ae,k,ae,Pt.z,We,G)}}else Ie.visible&&E.push(A,Ae,Ie,ae,Pt.z,null,G)}}}const Pe=A.children;for(let Ge=0,Ae=Pe.length;Ge<Ae;Ge++)hn(Pe[Ge],G,ae,te)}function Xn(A,G,ae,te){const{opaque:ie,transmissive:Pe,transparent:Ge}=A;S.setupLightsView(ae),At===!0&&W.setGlobalState(C.clippingPlanes,ae),te&&Te.viewport(B.copy(te)),ie.length>0&&xn(ie,G,ae),Pe.length>0&&xn(Pe,G,ae),Ge.length>0&&xn(Ge,G,ae),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Nn(A,G,ae,te){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[te.id]===void 0){const We=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[te.id]=new Gn(1,1,{generateMipmaps:!0,type:We?Bn:_i,minFilter:br,samples:Math.max(4,vt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}const Pe=S.state.transmissionRenderTarget[te.id],Ge=te.viewport||B;Pe.setSize(Ge.z*C.transmissionResolutionScale,Ge.w*C.transmissionResolutionScale);const Ae=C.getRenderTarget(),Ie=C.getActiveCubeFace(),qe=C.getActiveMipmapLevel();C.setRenderTarget(Pe),C.getClearColor(J),de=C.getClearAlpha(),de<1&&C.setClearColor(16777215,.5),C.clear(),Bt&&b.render(ae);const it=C.toneMapping;C.toneMapping=Pr;const ht=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),S.setupLightsView(te),At===!0&&W.setGlobalState(C.clippingPlanes,te),xn(A,ae,te),ze.updateMultisampleRenderTarget(Pe),ze.updateRenderTargetMipmap(Pe),at.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let k=0,oe=G.length;k<oe;k++){const me=G[k],{object:ye,geometry:ke,material:Se,group:$e}=me;if(Se.side===Jn&&ye.layers.test(te.layers)){const Xe=Se.side;Se.side=jn,Se.needsUpdate=!0,Ss(ye,ae,te,ke,Se,$e),Se.side=Xe,Se.needsUpdate=!0,We=!0}}We===!0&&(ze.updateMultisampleRenderTarget(Pe),ze.updateRenderTargetMipmap(Pe))}C.setRenderTarget(Ae,Ie,qe),C.setClearColor(J,de),ht!==void 0&&(te.viewport=ht),C.toneMapping=it}function xn(A,G,ae){const te=G.isScene===!0?G.overrideMaterial:null;for(let ie=0,Pe=A.length;ie<Pe;ie++){const Ge=A[ie],{object:Ae,geometry:Ie,group:qe}=Ge;let it=Ge.material;it.allowOverride===!0&&te!==null&&(it=te),Ae.layers.test(ae.layers)&&Ss(Ae,G,ae,Ie,it,qe)}}function Ss(A,G,ae,te,ie,Pe){H!==null&&ie.isNodeMaterial&&H.setObject(A,ie),A.onBeforeRender(C,G,ae,te,ie,Pe),A.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ie.onBeforeRender(C,G,ae,te,A,Pe),ie.transparent===!0&&ie.side===Jn&&ie.forceSinglePass===!1?(ie.side=jn,ie.needsUpdate=!0,C.renderBufferDirect(ae,G,te,ie,A,Pe),ie.side=ps,ie.needsUpdate=!0,C.renderBufferDirect(ae,G,te,ie,A,Pe),ie.side=Jn):C.renderBufferDirect(ae,G,te,ie,A,Pe),A.onAfterRender(C,G,ae,te,ie,Pe)}function ws(A){let G=0;for(const ae of A)ae.texture!==null&&G++;return G}function kr(A,G,ae){G.isScene!==!0&&(G=kt);const te=Fe.get(A),ie=S.state.lights,Pe=S.state.shadowsArray,Ge=ie.state.version,Ae=ue.getParameters(A,ie.state,Pe,G,ae,S.state.lightProbeGridArray),Ie=ue.getProgramCacheKey(Ae);let qe=te.programs;te.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,te.fog=G.fog;const it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;te.envMap=R.get(A.envMap||te.environment,it),te.envMapRotation=te.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",Be),qe=new Map,te.programs=qe,te.programVariants=new Map);let ht=qe.get(Ie);if(ht!==void 0){if(te.currentProgram===ht&&te.lightsStateVersion===Ge)return ca(A,Ae),ht}else Ae.uniforms=ue.getUniforms(A),H!==null&&A.isNodeMaterial&&H.build(A,ae,Ae),A.onBeforeCompile(Ae,C),ht=ue.acquireProgram(Ae,Ie),qe.set(Ie,ht),te.uniforms=Ae.uniforms;const We=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(We.clippingPlanes=W.uniform),ca(A,Ae),te.needsLights=Th(A),te.lightsStateVersion=Ge,te.needsLights&&(We.ambientLightColor.value=ie.state.ambient,We.lightProbe.value=ie.state.probe,We.sunLights.value=ie.state.sun,We.sunLightShadows.value=ie.state.sunShadow,We.directionalLights.value=ie.state.directional,We.directionalLightShadows.value=ie.state.directionalShadow,We.spotLights.value=ie.state.spot,We.spotLightShadows.value=ie.state.spotShadow,We.rectAreaLights.value=ie.state.rectArea,We.ltc_1.value=ie.state.rectAreaLTC1,We.ltc_2.value=ie.state.rectAreaLTC2,We.pointLights.value=ie.state.point,We.pointLightShadows.value=ie.state.pointShadow,We.hemisphereLights.value=ie.state.hemi,We.sunShadowMatrix.value=ie.state.sunShadowMatrix,We.sunShadowCascade.value=ie.state.sunShadowCascade,We.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,We.spotLightMatrix.value=ie.state.spotLightMatrix,We.spotLightMap.value=ie.state.spotLightMap,We.pointShadowMatrix.value=ie.state.pointShadowMatrix),te.numLightProbeGrids=ws(S.state.lightProbeGridArray),te.currentProgram=ht,te.uniformsList=null,ht}function Zi(A,G,ae,te,ie){const Pe=Fe.get(A),Ge=Pe.currentProgram.id+","+te+","+ie;let Ae=Pe.programVariants.get(Ge);return Ae===void 0?(Ae=kr(A,G,ae),Pe.programVariants.set(Ge,Ae)):(Pe.currentProgram=Ae,Pe.uniformsList=null,Pe.outputColorSpace=te,Pe.toneMapping=ie),Ae}function ua(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=vc.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function ca(A,G){const ae=Fe.get(A);ae.outputColorSpace=G.outputColorSpace,ae.batching=G.batching,ae.batchingColor=G.batchingColor,ae.instancing=G.instancing,ae.instancingColor=G.instancingColor,ae.instancingMorph=G.instancingMorph,ae.skinning=G.skinning,ae.morphTargets=G.morphTargets,ae.morphNormals=G.morphNormals,ae.morphColors=G.morphColors,ae.morphTargetsCount=G.morphTargetsCount,ae.numClippingPlanes=G.numClippingPlanes,ae.numIntersection=G.numClipIntersection,ae.vertexAlphas=G.vertexAlphas,ae.vertexTangents=G.vertexTangents,ae.toneMapping=G.toneMapping}function to(A,G,ae,te,ie){G.isScene!==!0&&(G=kt),ze.resetTextureUnits();const Pe=G.fog,Ge=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?G.environment:null,Ae=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:yt.workingColorSpace,Ie=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,qe=R.get(te.envMap||Ge,Ie),it=te.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ht=!!ae.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),We=!!ae.morphAttributes.position,k=!!ae.morphAttributes.normal,oe=!!ae.morphAttributes.color;let me=Pr;te.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(me=C.toneMapping);const ye=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,ke=ye!==void 0?ye.length:0,Se=Fe.get(te),$e=S.state.lights;if(At===!0&&(tt===!0||A!==F)){const qt=A===F&&te.id===N;W.setState(te,A,qt)}let Xe=!1,Oe=!1;te.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==$e.state.version||ie.isBatchedMesh&&Se.batching===!1||!ie.isBatchedMesh&&Se.batching===!0||ie.isBatchedMesh&&Se.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Se.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Se.instancing===!1||!ie.isInstancedMesh&&Se.instancing===!0||ie.isSkinnedMesh&&Se.skinning===!1||!ie.isSkinnedMesh&&Se.skinning===!0||ie.isInstancedMesh&&Se.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Se.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Se.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Se.instancingMorph===!1&&ie.morphTexture!==null||Se.envMap!==qe||te.fog===!0&&Se.fog!==Pe||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==W.numPlanes||Se.numIntersection!==W.numIntersection)||Se.vertexAlphas!==it||Se.vertexTangents!==ht||Se.morphTargets!==We||Se.morphNormals!==k||Se.morphColors!==oe||Se.morphTargetsCount!==ke||Se.numLightProbeGrids!==ws(S.state.lightProbeGridArray)?Xe=!0:(Se.outputColorSpace!==Ae||Se.toneMapping!==me)&&(Oe=!0):(Xe=!0,Se.__version=te.version);let _t=Se.currentProgram;(Xe===!0||Oe===!0)&&(_t=Oe===!0?Zi(te,G,ie,Ae,me):kr(te,G,ie),H&&te.isNodeMaterial&&H.onUpdateProgram(te,_t,Se));let ft=!1,rn=!1,Yn=!1;const dt=_t.getUniforms(),on=Se.uniforms;if(Te.useProgram(_t.program)&&(ft=!0,rn=!0,Yn=!0),te.id!==N&&(N=te.id,rn=!0),ft||F!==A){Te.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(Y,"projectionMatrix",A.projectionMatrix),dt.setValue(Y,"viewMatrix",A.matrixWorldInverse);const _n=dt.map.cameraPosition;_n!==void 0&&_n.setValue(Y,jt.setFromMatrixPosition(A.matrixWorld)),vt.logarithmicDepthBuffer&&dt.setValue(Y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&dt.setValue(Y,"isOrthographic",A.isOrthographicCamera===!0),F!==A&&(F=A,rn=!0,Yn=!0)}if(Se.needsLights&&($e.state.sunShadowMap.length>0&&dt.setValue(Y,"sunShadowMap",$e.state.sunShadowMap,ze),$e.state.directionalShadowMap.length>0&&dt.setValue(Y,"directionalShadowMap",$e.state.directionalShadowMap,ze),$e.state.spotShadowMap.length>0&&dt.setValue(Y,"spotShadowMap",$e.state.spotShadowMap,ze),$e.state.pointShadowMap.length>0&&dt.setValue(Y,"pointShadowMap",$e.state.pointShadowMap,ze)),ie.isSkinnedMesh){dt.setOptional(Y,ie,"bindMatrix"),dt.setOptional(Y,ie,"bindMatrixInverse");const qt=ie.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),dt.setValue(Y,"boneTexture",qt.boneTexture,ze))}ie.isBatchedMesh&&(dt.setOptional(Y,ie,"batchingTexture"),dt.setValue(Y,"batchingTexture",ie._matricesTexture,ze),dt.setOptional(Y,ie,"batchingIdTexture"),dt.setValue(Y,"batchingIdTexture",ie._indirectTexture,ze),dt.setOptional(Y,ie,"batchingColorTexture"),ie._colorsTexture!==null&&dt.setValue(Y,"batchingColorTexture",ie._colorsTexture,ze));const ri=ae.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&V.update(ie,ae,_t),(rn||Se.receiveShadow!==ie.receiveShadow)&&(Se.receiveShadow=ie.receiveShadow,dt.setValue(Y,"receiveShadow",ie.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&G.environment!==null&&(on.envMapIntensity.value=G.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=rC()),rn){if(dt.setValue(Y,"toneMappingExposure",C.toneMappingExposure),Se.needsLights&&no(on,Yn),Pe&&te.fog===!0&&we.refreshFogUniforms(on,Pe),we.refreshMaterialUniforms(on,te,ve,Me,S.state.transmissionRenderTarget[A.id]),Se.needsLights&&Se.numLightProbeGrids>0){const qt=y;let _n=0;for(const fr of S.state.lightProbeGridArray)fr.texture!==null&&(qt.textures[_n]=fr.texture,qt.min[_n]=fr.boundingBox.min,qt.max[_n]=fr.boundingBox.max,qt.resolution[_n]=fr.resolution,_n++);for(const fr in qt)qt[fr].length=_n;on.probesSH.value=qt.textures,on.probesMin.value=qt.min,on.probesMax.value=qt.max,on.probesResolution.value=qt.resolution}vc.upload(Y,ua(Se),on,ze)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(vc.upload(Y,ua(Se),on,ze),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&dt.setValue(Y,"center",ie.center),dt.setValue(Y,"modelViewMatrix",ie.modelViewMatrix),dt.setValue(Y,"normalMatrix",ie.normalMatrix),dt.setValue(Y,"modelMatrix",ie.matrixWorld),te.uniformsGroups!==void 0){const qt=te.uniformsGroups;for(let _n=0,fr=qt.length;_n<fr;_n++){const Pm=qt[_n];X.update(Pm,_t),X.bind(Pm,_t)}}return _t}function no(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Th(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,G,ae){const te=Fe.get(A);te.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=G,Fe.get(A.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ae,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const ae=Fe.get(A);ae.__webglFramebuffer=G,ae.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,ae=0){K=A,le=G,j=ae;let te=null,ie=!1,Pe=!1;if(A){const Ae=Fe.get(A);if(Ae.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(Y.FRAMEBUFFER,Ae.__webglFramebuffer),B.copy(A.viewport),se.copy(A.scissor),xe=A.scissorTest,Te.viewport(B),Te.scissor(se),Te.setScissorTest(xe),N=-1;return}else if(Ae.__webglFramebuffer===void 0)ze.setupRenderTarget(A);else if(Ae.__hasExternalTextures)ze.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const it=A.depthTexture;if(Ae.__boundDepthTexture!==it){if(it!==null&&Fe.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(A)}}const Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Pe=!0);const qe=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[G])?te=qe[G][ae]:te=qe[G],ie=!0):A.samples>0&&ze.useMultisampledRTT(A)===!1?te=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?te=qe[ae]:te=qe,B.copy(A.viewport),se.copy(A.scissor),xe=A.scissorTest}else B.copy(De).multiplyScalar(ve).floor(),se.copy(Je).multiplyScalar(ve).floor(),xe=Qe;if(ae!==0&&(te=Z),Te.bindFramebuffer(Y.FRAMEBUFFER,te)&&Te.drawBuffers(A,te),Te.viewport(B),Te.scissor(se),Te.setScissorTest(xe),ie){const Ae=Fe.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ae.__webglTexture,ae)}else if(Pe){const Ae=G;for(let Ie=0;Ie<A.textures.length;Ie++){const qe=Fe.get(A.textures[Ie]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Ie,qe.__webglTexture,ae,Ae)}}else if(A!==null&&ae!==0){const Ae=Fe.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ae.__webglTexture,ae)}N=-1};function Gl(A){const G=Fe.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=vt.textureFormatReadable(A.format),G.__typeReadable=vt.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,ae,te,ie,Pe,Ge,Ae=0){if(!(A&&A.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ie=Ie[Ge],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){Te.bindFramebuffer(Y.FRAMEBUFFER,Ie);try{const qe=A.textures[Ae],it=qe.format,ht=qe.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ae);const We=Gl(qe);if(We.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-te&&ae>=0&&ae<=A.height-ie&&Y.readPixels(G,ae,te,ie,pe.convert(it),pe.convert(ht),Pe)}finally{const qe=K!==null?Fe.get(K).__webglFramebuffer:null;Te.bindFramebuffer(Y.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,G,ae,te,ie,Pe,Ge,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ie=Ie[Ge],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(G>=0&&G<=A.width-te&&ae>=0&&ae<=A.height-ie){Te.bindFramebuffer(Y.FRAMEBUFFER,Ie);const qe=A.textures[Ae],it=qe.format,ht=qe.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ae);const We=Gl(qe);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const k=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,k),Y.bufferData(Y.PIXEL_PACK_BUFFER,Pe.byteLength,Y.STREAM_READ),Y.readPixels(G,ae,te,ie,pe.convert(it),pe.convert(ht),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const oe=K!==null?Fe.get(K).__webglFramebuffer:null;Te.bindFramebuffer(Y.FRAMEBUFFER,oe);const me=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Ww(Y,me,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,k),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Pe),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(k),Y.deleteSync(me),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,ae=0){const te=Math.pow(2,-ae),ie=Math.floor(A.image.width*te),Pe=Math.floor(A.image.height*te),Ge=G!==null?G.x:0,Ae=G!==null?G.y:0;ze.setTexture2D(A,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ae,0,0,Ge,Ae,ie,Pe),Te.unbindTexture()},this.copyTextureToTexture=function(A,G,ae=null,te=null,ie=0,Pe=0){let Ge,Ae,Ie,qe,it,ht,We,k,oe;const me=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(ae!==null)Ge=ae.max.x-ae.min.x,Ae=ae.max.y-ae.min.y,Ie=ae.isBox3?ae.max.z-ae.min.z:1,qe=ae.min.x,it=ae.min.y,ht=ae.isBox3?ae.min.z:0;else{const dt=Math.pow(2,-ie);Ge=Math.floor(me.width*dt),Ae=Math.floor(me.height*dt),A.isDataArrayTexture?Ie=me.depth:A.isData3DTexture?Ie=Math.floor(me.depth*dt):Ie=1,qe=0,it=0,ht=0}te!==null?(We=te.x,k=te.y,oe=te.z):(We=0,k=0,oe=0);const ye=pe.convert(G.format),ke=pe.convert(G.type);let Se;G.isData3DTexture?(ze.setTexture3D(G,0),Se=Y.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ze.setTexture2DArray(G,0),Se=Y.TEXTURE_2D_ARRAY):(ze.setTexture2D(G,0),Se=Y.TEXTURE_2D),Te.activeTexture(Y.TEXTURE0),Te.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,G.flipY),Te.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Te.pixelStorei(Y.UNPACK_ALIGNMENT,G.unpackAlignment);const $e=Te.getParameter(Y.UNPACK_ROW_LENGTH),Xe=Te.getParameter(Y.UNPACK_IMAGE_HEIGHT),Oe=Te.getParameter(Y.UNPACK_SKIP_PIXELS),_t=Te.getParameter(Y.UNPACK_SKIP_ROWS),ft=Te.getParameter(Y.UNPACK_SKIP_IMAGES);Te.pixelStorei(Y.UNPACK_ROW_LENGTH,me.width),Te.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,me.height),Te.pixelStorei(Y.UNPACK_SKIP_PIXELS,qe),Te.pixelStorei(Y.UNPACK_SKIP_ROWS,it),Te.pixelStorei(Y.UNPACK_SKIP_IMAGES,ht);const rn=A.isDataArrayTexture||A.isData3DTexture,Yn=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const dt=Fe.get(A),on=Fe.get(G),ri=Fe.get(dt.__renderTarget),qt=Fe.get(on.__renderTarget);Te.bindFramebuffer(Y.READ_FRAMEBUFFER,ri.__webglFramebuffer),Te.bindFramebuffer(Y.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let _n=0;_n<Ie;_n++)rn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,ie,ht+_n),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Fe.get(G).__webglTexture,Pe,oe+_n)),Y.blitFramebuffer(qe,it,qe+Ge,it+Ae,We,k,We+Ge,k+Ae,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Te.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Te.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ie!==0||A.isRenderTargetTexture||Fe.has(A)){const dt=Fe.get(A),on=Fe.get(G);Te.bindFramebuffer(Y.READ_FRAMEBUFFER,O),Te.bindFramebuffer(Y.DRAW_FRAMEBUFFER,ee);for(let ri=0;ri<Ie;ri++)rn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,dt.__webglTexture,ie,ht+ri):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,dt.__webglTexture,ie),Yn?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,on.__webglTexture,Pe,oe+ri):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,on.__webglTexture,Pe),ie!==0?Y.blitFramebuffer(qe,it,qe+Ge,it+Ae,We,k,We+Ge,k+Ae,Y.COLOR_BUFFER_BIT,Y.NEAREST):Yn?Y.copyTexSubImage3D(Se,Pe,We,k,oe+ri,qe,it,Ge,Ae):Y.copyTexSubImage2D(Se,Pe,We,k,qe,it,Ge,Ae);Te.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Te.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Yn?A.isDataTexture||A.isData3DTexture?Y.texSubImage3D(Se,Pe,We,k,oe,Ge,Ae,Ie,ye,ke,me.data):G.isCompressedArrayTexture?Y.compressedTexSubImage3D(Se,Pe,We,k,oe,Ge,Ae,Ie,ye,me.data):Y.texSubImage3D(Se,Pe,We,k,oe,Ge,Ae,Ie,ye,ke,me):A.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Pe,We,k,Ge,Ae,ye,ke,me.data):A.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Pe,We,k,me.width,me.height,ye,me.data):Y.texSubImage2D(Y.TEXTURE_2D,Pe,We,k,Ge,Ae,ye,ke,me);Te.pixelStorei(Y.UNPACK_ROW_LENGTH,$e),Te.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Xe),Te.pixelStorei(Y.UNPACK_SKIP_PIXELS,Oe),Te.pixelStorei(Y.UNPACK_SKIP_ROWS,_t),Te.pixelStorei(Y.UNPACK_SKIP_IMAGES,ft),Pe===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&Y.generateMipmap(Se),Te.unbindTexture()},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&ze.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ze.setTextureCube(A,0):A.isData3DTexture?ze.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ze.setTexture2DArray(A,0):ze.setTexture2D(A,0),Te.unbindTexture()},this.resetState=function(){le=0,j=0,K=null,Te.reset(),I.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}const ba=(n,e,t,i,r,s=!1)=>({id:n,label:e,done:t,glyph:i,need:r,timed:s,have:0,closed:"",since:99});class oC{constructor(){this.list=[ba("carry","Carry five people","five people carried","wave",5),ba("oranges","Oranges to the Teahouse","the oranges are delivered","crate",1),ba("lilies","Plant four lily lights","four lily lights on the water","lily",4),ba("keeper","Ring for the keeper","the keeper has answered","bell",1),ba("watch","Watch the fireworks","you stopped for the fireworks","watch",15,!0)]}get met(){return this.list.filter(e=>e.have>=e.need).length}reset(){for(const e of this.list)e.have=0,e.closed="",e.since=99}update(e){for(const t of this.list)t.since+=e}close(e,t){const i=this.list.find(r=>r.id===e);i&&i.have<i.need&&(i.closed=t)}reach(e,t){const i=this.list.find(s=>s.id===e);if(!i)return null;const r=Math.min(i.need,Math.floor(t));return r<=i.have?null:(i.have=r,i.since=0,r>=i.need?i:null)}}const aC=174.61,er=n=>aC*Math.pow(2,n/12),Uu=[0,2,4,7,9,12,14,16,19,21],Fu=.78,lC=16,Jv=[[-24,-12,-5,2,4],[-15,-8,0,4],[-19,-7,0,5,9],[-17,-5,0,2],[-24,-12,-5,4,7],[-20,-8,-5,0,4],[-19,-7,2,5,9],[-17,-5,2,5]],uC=[[0,7,2],[2,9,1],[3,12,3],[6,9,2],[8,7,1],[9,4,3],[12,5,2],[14,7,1],[15,9,2],[17,4,1],[18,2,4],[24,7,2],[26,12,1],[27,14,2],[29,12,1],[30,16,3],[33,12,2],[35,9,1],[36,14,2],[38,12,1],[39,9,2],[41,7,1],[42,4,1.5],[43.5,2,.5],[44,4,1],[45,2,3]];function cC(n){const{ctx:e}=n.audio,t=e.createDynamicsCompressor();t.threshold.value=-14,t.knee.value=12,t.ratio.value=5,t.attack.value=.004,t.release.value=.3,t.connect(n.audio.out);const i=e.createGain();i.gain.value=1.75,i.connect(t);const r=e.createBuffer(2,Math.floor(e.sampleRate*3),e.sampleRate);for(let N=0;N<2;N+=1){const F=r.getChannelData(N);for(let B=0;B<F.length;B+=1)F[B]=(Math.random()*2-1)*Math.pow(1-B/F.length,3)}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.62,s.connect(o).connect(t);const a=e.createBuffer(1,e.sampleRate*3,e.sampleRate),l=a.getChannelData(0);for(let N=0;N<l.length;N+=1)l[N]=Math.random()*2-1;const u=(N,F,B,se)=>{const xe=e.createBufferSource();xe.buffer=a,xe.loop=!0,xe.start(0,Math.random()*2);const J=e.createBiquadFilter();J.type=N,J.frequency.value=F,J.Q.value=B;const de=e.createGain();return de.gain.value=se,xe.connect(J).connect(de).connect(i),{filter:J,gain:de}},c=u("lowpass",190,.4,.16),d=u("bandpass",620,.6,.03),h=u("bandpass",950,.5,0),p=u("bandpass",2600,.4,.006),g=u("highpass",2300,.3,0),M=u("bandpass",1100,.5,0),v=(N,F,B)=>{let se=N;if(Math.abs(B)>.02){const xe=e.createStereoPanner();xe.pan.value=Math.max(-1,Math.min(1,B)),N.connect(xe),se=xe}if(se.connect(i),F>0){const xe=e.createGain();xe.gain.value=F,se.connect(xe).connect(s)}},f=(N,F,B,se,xe,J=0,de=.5,ge=0,Me=0)=>{const ve=e.currentTime+J,Ce=e.createOscillator();Ce.type=N,Ce.frequency.value=F,Ce.detune.value=ge;const Ze=e.createGain();return Ze.gain.setValueAtTime(1e-4,ve),Ze.gain.linearRampToValueAtTime(B,ve+se),Ze.gain.exponentialRampToValueAtTime(1e-4,ve+se+xe),Ce.connect(Ze),v(Ze,de,Me),Ce.start(ve),Ce.stop(ve+se+xe+.05),Ce},m=(N,F,B,se,xe,J,de=0,ge=F,Me=.4,ve=0)=>{const Ce=e.currentTime+de,Ze=e.createBufferSource();Ze.buffer=a;const De=e.createBiquadFilter();De.type=N,De.Q.value=B,De.frequency.setValueAtTime(F,Ce),De.frequency.exponentialRampToValueAtTime(Math.max(20,ge),Ce+xe+J);const Je=e.createGain();Je.gain.setValueAtTime(1e-4,Ce),Je.gain.linearRampToValueAtTime(se,Ce+xe),Je.gain.exponentialRampToValueAtTime(1e-4,Ce+xe+J),Ze.connect(De).connect(Je),v(Je,Me,ve),Ze.start(Ce,Math.random()*2),Ze.stop(Ce+xe+J+.05)},_=(N,F,B=0,se=0,xe=1.5)=>{f("triangle",er(N),F,.006,xe,B,.8,0,se),f("sine",er(N)*3.01,F*.22,.004,.28,B,.4,0,se)},y=(N,F,B=0,se=0)=>{f("sine",er(N),F,.004,2.1,B,1,0,se),f("sine",er(N)*2.76,F*.25,.003,.5,B,.7,0,se)},E=(N,F,B,se=0)=>{const xe=[[.5,.5,5.2],[1,1,4.2],[1.19,.5,3.1],[1.5,.35,2.4],[2,.5,2.2],[2.74,.26,1.2],[3.76,.14,.7]];for(const[J,de,ge]of xe)f("sine",N*J,F*de,.003,ge,B,.9,(Math.random()-.5)*6,se);m("highpass",3200,.5,F*.25,.002,.05,B,3200,.4,se)};let S=0,x=0,w=0,P=0,C=1,U=9,H=0,Z=5,O=2,ee=2,le=0,j=0;const K=(N,F)=>{const B=Jv[Math.floor(x/6)%Jv.length],se=1-F.rain*.35,xe=F.warmth;if(x%6===0&&B.slice(1).forEach((ge,Me,ve)=>{const Ce=ve.length>1?(Me/(ve.length-1)-.5)*.9:0;f("sine",er(ge),(.024+xe*.013)*se,1.5,4.6,N+Me*.07,.6,-4,Ce),f("triangle",er(ge),(.0095+xe*.007)*se,1.9,4,N+Me*.07,.7,5,-Ce)}),xe>.12&&x%3===0){const ge=x%6===3;(!ge||xe>.5||F.show)&&f("sine",er(B[0]+(ge?7:0)),(ge?.045:.07)*se,.03,1.9,N,.25)}if((xe>.36||F.show)&&x%3!==0){const ge=B[1+(x*2+w)%(B.length-1)];_(ge+12,.017+xe*.012,N+Math.random()*.02,x%2?.4:-.4,1.1),xe>.6&&_(ge+12,.012,N+Fu/2,x%2?-.25:.25,.8)}const J=x<24;if(F.rain<.5&&(J?w%2===0||xe>.25:xe>.25||w%2===1))for(const[ge,Me,ve]of uC){if(ge<x||ge>=x+1)continue;const Ce=N+(ge-x)*Fu+Math.random()*.018;_(Me,.052+xe*.018,Ce,.12,.8+ve*.55),F.night>.4&&y(Me+24,.009+F.night*.006,Ce+.02,-.3),xe>.7&&f("sine",er(Me-12),.022,.12,ve*Fu+.4,Ce,.8,3,-.15)}x+=1,x>=lC*3&&(x=0,w+=1)};return{begin(){x=0,w=0,P=0,j=0},update(N,F){if(e.state!=="running")return;S+=N;const B=e.currentTime,se=.5+.5*Math.sin(S*.62)*Math.sin(S*.27+1);d.gain.gain.setTargetAtTime(.018+se*.034,B,.3),c.gain.gain.setTargetAtTime(.12+se*.05+F.speed*.06,B,.4),h.gain.gain.setTargetAtTime(F.speed*.052,B,.35),h.filter.frequency.setTargetAtTime(620+F.speed*700,B,.4),g.gain.gain.setTargetAtTime(F.rain*.026,B,.6),M.gain.gain.setTargetAtTime(F.rain*.034,B,.6),F.rain>.2&&Math.random()<N*9*F.rain&&f("sine",900+Math.random()*1500,.008,.002,.05,0,.5,0,Math.random()*1.6-.8),p.gain.gain.setTargetAtTime(.007*(1-F.night*.6),B,1);const xe=le;for(le+=N*2.6/Math.PI,F.effort>.25&&Math.floor(le)!==Math.floor(xe)&&(m("bandpass",480+Math.random()*160,.8,.062*F.effort,.12,.42,0,260,.2,Math.floor(le)%2?.25:-.25),ee<=0&&(ee=2.2+Math.random()*3,f("sawtooth",150+Math.random()*40,.007,.05,.16,.05,.3).frequency.linearRampToValueAtTime(230,B+.25))),ee-=N,(P===0||P<B-.6)&&(P=B+.35);P<B+.22;)K(Math.max(0,P-B),F),P+=Fu*(F.show?.94:1);if(C-=N,C<=0&&(C=.5+Math.random()*2.6,F.chimes>.05))for(let J=0;J<1+Math.floor(Math.random()*3);J+=1)y(Uu[4+Math.floor(Math.random()*6)]+24,.011*F.chimes*(.5+Math.random()*.5),J*(.09+Math.random()*.12),F.chimesPan);if(H-=N,H<=0&&F.steps>.05&&(H=.39,m("lowpass",300+Math.random()*90,1.6,.11*F.steps,.004,.07,0,130,.25,F.stepsPan)),U-=N,U<=0){U=17+Math.random()*16;const J=Math.random()<.5?-.7:.7;F.night>.55&&!F.show&&[[0,.22],[.42,.14],[.62,.55]].forEach(([de,ge])=>{const Me=f("sine",372,.014,.06,ge,de,1,0,J);Me.frequency.setValueAtTime(385,B+de),Me.frequency.linearRampToValueAtTime(348,B+de+ge)})}if(Z-=N,Z<=0){Z=7+Math.random()*11;const J=Math.random()*1.6-.8;if(F.night<.35&&F.rain<.3)for(let de=0;de<2+Math.floor(Math.random()*2);de+=1){const ge=f("sawtooth",1150,.008,.04,.26,de*.34,.9,0,J);ge.frequency.setValueAtTime(980,B+de*.34),ge.frequency.linearRampToValueAtTime(1420,B+de*.34+.09),ge.frequency.linearRampToValueAtTime(860,B+de*.34+.3)}}if(O-=N,O<=0){O=.7+Math.random()*1.3;const J=Math.random()*1.8-.9;if(F.night>.3)for(let de=0;de<4;de+=1)f("sine",4150+J*160+Math.random()*40,.0055*F.night,.012,.035,de*.06,.4,0,J)}},play(N,F=0){if(N==="bell")E(587.33,.1,0),E(587.33,.055,.42);else if(N==="answer")E(293.66,.095,.7,F),E(293.66,.08,2,F);else if(N==="board")_(4,.09,0,F),_(9,.08,.13,F),m("lowpass",210,.8,.24,.01,.12,0,90,.3,F);else if(N==="land")_(7,.09,0,F),_(12,.09,.14,F),_(16,.08,.28,F);else if(N==="kindle"){const B=Uu[j%Uu.length];j+=1,_(12+B,.08,0,F),_(19+B%12,.05,.16,F),m("bandpass",1400,.7,.07,.06,.5,0,500,.4,F)}else if(N==="crate")m("lowpass",260,1,.34,.005,.16,0,90),m("lowpass",320,1,.16,.005,.1,.13,120),_(9,.06,.1);else if(N==="cast")m("bandpass",400,.7,.1,.15,.6,0,240);else if(N==="bump")m("lowpass",170,1.2,.26,.005,.2,0,70,.3);else if(N==="rise")m("bandpass",700,3,.028,.5,.9,0,2300,.8,F);else if(N==="gull")Z=0;else if(N==="net")m("bandpass",900,.6,.11,.05,.3,.12,380,.3),m("highpass",2400,.4,.03,.02,.22,.2,1800,.3);else if(N==="catch")_(16,.07),_(21,.06,.09),m("lowpass",420,1,.12,.004,.08,0,160);else if(N==="plant")m("lowpass",500,.9,.16,.01,.2,0,160),[0,7,14].forEach((B,se)=>_(B+4,.07,.08+se*.12));else if(N==="open")[4,9,16,21].forEach((B,se)=>{f("sine",er(B),.035,.5,2.6,se*.16,.9,0,F),y(B+12,.012,.3+se*.16,F)});else if(N==="aim")[7,12,16,19].forEach((B,se)=>_(B,.085,se*.11)),E(698.46,.03,.44);else if(N==="call")[12,16].forEach((B,se)=>f("triangle",er(B),.034,.05,.4,.9+se*.28,.9,0,F));else if(N==="tap")_(-5,.05);else if(N==="hold")m("bandpass",520,.7,.12,.08,.7,0,220,.3);else if(N==="release"){const B=Uu[Math.floor(Math.random()*5)];_(B+12,.04,0,F),m("bandpass",900,.8,.026,.2,.7,0,1500,.8,F)}else if(N==="pour"){for(let B=0;B<9;B+=1)f("sine",620+B*46+Math.random()*90,.012,.01,.07,B*.075+Math.random()*.03,.4);_(9,.06,.7),_(12,.06,.86)}else N==="last"&&([0,4,7,12,16,19,24].forEach((B,se)=>_(B,.1,se*.19)),E(349.23,.09,1.5))},burst(N,F){m("lowpass",240,.9,.52*N,.004,1.1,.3,45,.9,F*.6);for(let B=0;B<9;B+=1)m("highpass",2600,.6,.016*N,.002,.04,.7+Math.random()*1.3,2600,.7,F+Math.random()*.5-.25)}}}function vm(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Ut;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const d=n[c];let h=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(d.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,c),u+=g}}if(t){let c=0;const d=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+c);c+=n[h].attributes.position.count}l.setIndex(d)}for(const c in s){const d=Qv(s[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(const c in o){const d=o[c][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<d;++h){const p=[];for(let M=0;M<o[c].length;++M)p.push(o[c][M][h]);const g=Qv(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function Qv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new cn(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const d=l/t;for(let h=0,p=c.count;h<p;h++)for(let g=0;g<t;g++){const M=c.getComponent(h,g);a.setComponent(h+d,g,M)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function Ms(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Pn(n,e,t,i){const r=new Float32Array(n*n),s=Ms(i);let o=.5,a=0,l=e;for(let u=0;u<t;u+=1){const c=new Float32Array(l*l);for(let h=0;h<c.length;h+=1)c[h]=s();const d=n/l;for(let h=0;h<n;h+=1){const p=h/d,g=Math.floor(p)%l,M=(g+1)%l;let v=p-Math.floor(p);v=v*v*(3-2*v);for(let f=0;f<n;f+=1){const m=f/d,_=Math.floor(m)%l,y=(_+1)%l;let E=m-Math.floor(m);E=E*E*(3-2*E);const S=c[g*l+_],x=c[g*l+y],w=c[M*l+_],P=c[M*l+y];r[h*n+f]+=o*(S+(x-S)*E+(w-S)*v+(S-x-w+P)*E*v)}}a+=o,o*=.5,l*=2}for(let u=0;u<r.length;u+=1)r[u]/=a;return r}function zr(n,e,t,i){const r=n.canvas2d(e,e),s=n.canvas2d(e,e),o=r.getContext("2d"),a=s.getContext("2d");if(o&&a){const u=o.createImageData(e,e),c=a.createImageData(e,e),d=[1,.5];for(let h=0;h<e;h+=1)for(let p=0;p<e;p+=1){const g=h*e+p;i(p,h,g,d);const M=Math.max(0,Math.min(1,d[0]))*255,v=(1-d[0])*t*255;u.data[g*4]=Math.min(255,M+v),u.data[g*4+1]=M,u.data[g*4+2]=Math.max(0,M-v),u.data[g*4+3]=255;const f=Math.max(0,Math.min(1,d[1]))*255;c.data[g*4]=f,c.data[g*4+1]=f,c.data[g*4+2]=f,c.data[g*4+3]=255}o.putImageData(u,0,0),a.putImageData(c,0,0)}const l=(u,c)=>{const d=new Q_(u);return d.wrapS=qs,d.wrapT=qs,d.anisotropy=4,c&&(d.colorSpace=vi),d};return{map:l(r,!0),bump:l(s,!1)}}const mt=256;function hC(n){const e=Pn(mt,4,5,11),t=Pn(mt,32,3,12),i=Ms(5),r=[];for(let o=0;o<8;o+=1)r.push(i());const s=mt/8;return zr(n,mt,.16,(o,a,l,u)=>{const c=Math.floor(a/s),d=a%s/s,h=((o>>3)+c*37)%mt,p=e[(a*3+c*61)%mt*mt+h],g=Math.min(1,Math.min(d,1-d)*11),M=Math.abs((o+c*97)%mt-128)<1.2?.78:1,v=.5+.5*Math.sin((p*9+d*2)*6.28);u[0]=(.56+r[c]*.2+v*.1+t[l]*.16)*(.4+.6*g)*M,u[1]=(.55+v*.14+t[l]*.2)*g*M})}function Up(n){const e=Pn(mt,3,6,21),t=Pn(mt,40,2,22);return zr(n,mt,.1,(i,r,s,o)=>{o[0]=.7+e[s]*.34+(t[s]-.5)*.08,o[1]=e[s]*.6+t[s]*.4})}function fC(n){const e=Pn(mt,8,5,31),t=Ms(9),i=[];for(let r=0;r<128;r+=1)i.push(t());return zr(n,mt,.12,(r,s,o,a)=>{const l=Math.floor(s/32),u=r/32+l%2*.5,c=Math.floor(u)%8,d=u-Math.floor(u)-.5,h=s%32/32,p=Math.sqrt(Math.max(0,1-d*d*3.6));a[0]=(.5+i[l*8+c]*.26+e[o]*.2)*(.45+.55*p)*(.5+.5*Math.min(1,h*5)),a[1]=p*(.35+h*.55)+e[o]*.08})}function dC(n){const e=Pn(mt,5,6,41),t=Pn(mt,48,2,42),i=Ms(13),r=[];for(let s=0;s<64;s+=1)r.push(i());return zr(n,mt,.07,(s,o,a,l)=>{const u=(e[a]-.5)*9,c=Math.floor(((o+u)%mt+mt)%mt/42.667),d=((o+u)%mt+mt)%42.667/42.667,h=((s+u+c*29)%mt+mt)%mt/64,p=h-Math.floor(h),g=Math.min(1,Math.min(Math.min(p,1-p)*14,Math.min(d,1-d)*10));l[0]=(.5+r[(c*7+Math.floor(h))%64]*.22+e[a]*.3+(t[a]-.5)*.2)*(.5+.5*g),l[1]=(.4+e[a]*.45+t[a]*.15)*(.25+.75*g)})}function pC(n){const e=Pn(mt,4,6,141),t=Pn(mt,3,4,142),i=Pn(mt,44,2,143);return zr(n,mt,.08,(r,s,o,a)=>{const l=Math.min(1,Math.abs(e[o]-.5)*15),u=.5+.5*Math.sin(s/mt*6.2832*5+t[o]*13);a[0]=(.5+t[o]*.32+u*.12+(i[o]-.5)*.26)*(.62+.38*l),a[1]=(.3+u*.22+e[o]*.35+i[o]*.2)*(.45+.55*l)})}function mC(n){const t=Pn(512,6,7,51),i=Pn(512,96,2,52);return zr(n,512,.08,(r,s,o,a)=>{const l=Math.pow(i[o],1.6);a[0]=.42+t[o]*.42+l*.42,a[1]=t[o]*.45+l*.75})}function Cy(n){const e=Pn(mt,12,3,61),t=Pn(mt,40,2,62);return zr(n,mt,-.06,(i,r,s,o)=>{const a=Math.min(1,Math.max(0,(e[s]-.3)*2.4));o[0]=.34+a*.42+t[s]*.3,o[1]=a*.7+t[s]*.3})}function gC(n){const e=Pn(mt,4,4,71);return zr(n,mt,.05,(t,i,r,s)=>{const o=.5+.25*Math.sin(t*.785)+.25*Math.sin(i*.785+(t&8?3.14:0));s[0]=.72+e[r]*.24+o*.08,s[1]=e[r]*.65+o*.35})}function xm(n){const e=Pn(mt,24,3,81);return zr(n,mt,.08,(t,i,r,s)=>{const o=Math.pow(Math.abs(Math.sin(i/mt*Math.PI*9)),.5);s[0]=.66+o*.24+e[r]*.16,s[1]=o*.8+e[r]*.2})}function vC(){const e=Pn(256,5,5,91),t=new Uint8Array(256*256*4);for(let r=0;r<256;r+=1)for(let s=0;s<256;s+=1){const o=r*256+s,a=e[r*256+(s+1)%256]-e[r*256+(s+256-1)%256],l=e[(r+1)%256*256+s]-e[(r+256-1)%256*256+s];t[o*4]=Math.max(0,Math.min(255,128+a*1500)),t[o*4+1]=Math.max(0,Math.min(255,128+l*1500)),t[o*4+2]=e[o]*255,t[o*4+3]=255}const i=new yh(t,256,256,Li);return i.wrapS=qs,i.wrapT=qs,i.magFilter=bn,i.minFilter=br,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}const xC={wood:1.7,plaster:4,tile:2.6,stone:3.2,rock:3.6,leaf:2.6,cloth:.7,brass:1},Eh=n=>n.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (any(isnan(normal)) || any(isinf(normal))) normal = nonPerturbedNormal;
if (any(isnan(normal)) || any(isinf(normal))) normal = vec3(0.0, 0.0, 1.0);`);function _m(n){const e=new Qc(n);return e.onBeforeCompile=t=>{t.fragmentShader=Eh(t.fragmentShader)},e}const Ry={uWind:{value:0}};function Fp(n,e,t,i){return n.onBeforeCompile=r=>{r.uniforms.uWind=Ry.uWind,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  {
    vec3 stood = vec3(modelMatrix * vec4(position, 1.0));
    #ifdef USE_INSTANCING
      stood = vec3(modelMatrix * instanceMatrix * vec4(position, 1.0));
    #endif
    float held = smoothstep(${e.toFixed(2)}, ${t.toFixed(2)}, position.y) * ${i.toFixed(3)};
    float gust = 0.6 + 0.4 * sin(uWind * 0.31 + stood.x * 0.03);
    transformed.x += held * gust * (sin(uWind * 1.25 + stood.x * 0.35 + stood.z * 0.21) - 0.45);
    transformed.z += held * gust * 0.6 * sin(uWind * 1.02 + stood.z * 0.4 + stood.x * 0.17);
  }`),r.fragmentShader=Eh(r.fragmentShader)},n.customProgramCacheKey=()=>`sway ${e} ${t} ${i}`,n}function _C(n){const e=(r,s,o,a=ps)=>_m({map:r.map,bumpMap:r.bump,bumpScale:o,roughness:s,vertexColors:!0,side:a}),t=hC(n),i=e(Up(n),.32,.4);return i.metalness=.85,{wood:e(t,.78,2.4,Jn),plaster:e(Up(n),.92,1.2),tile:e(fC(n),.82,4),stone:e(dC(n),.95,4),rock:e(pC(n),.93,4),leaf:Fp(e(Cy(n),.9,3),2.2,9,.2),cloth:Fp(e(gC(n),.96,1.2,Jn),2.3,6,.09),brass:i}}const Nf=new ut,yC=new ei,MC=new fi,Op=new L,zp=new L,Ou=new Le;function He(n,e,t,i=0,r=1,s=r,o=r,a=0,l=0){return new ut().compose(Op.set(n,e,t),MC.setFromEuler(yC.set(a,i,l,"YXZ")),zp.set(r,s,o))}class Zn{constructor(){this.frame=new ut,this.bins=new Map,this.pieces=0}add(e,t,i,r){const s=t.index?t.toNonIndexed():t.clone();s.attributes.normal||s.computeVertexNormals();const o=s.attributes.position,a=s.attributes.normal,l=o.count,u=new Float32Array(l*2),c=new Float32Array(l*3);Ou.setHex(i);const d=r?zp.setFromMatrixScale(r):zp.set(1,1,1),h=xC[e];s.computeBoundingBox();const p=s.boundingBox?s.boundingBox.getSize(Op).multiply(d):Op.set(1,0,0),g=e==="wood",M=g&&p.y>p.x&&p.y>p.z,v=g&&!M&&p.z>p.x;this.pieces+=1;const f=g?this.pieces*.381%1:0,m=g?this.pieces*3%8/8+.0625:0;for(let y=0;y<l;y+=1){const E=Math.abs(a.getX(y)),S=Math.abs(a.getY(y)),x=Math.abs(a.getZ(y)),w=o.getX(y)*d.x,P=o.getY(y)*d.y,C=o.getZ(y)*d.z,U=S>E&&S>x,H=M?U?w:P:U?v?C:w:E>x?C:w,Z=M?U||E>x?C:w:U?v?w:C:P;u[y*2]=H/h+f,u[y*2+1]=Z/h+m,c[y*3]=Ou.r,c[y*3+1]=Ou.g,c[y*3+2]=Ou.b}for(const y of["uv1","uv2","tangent"])s.getAttribute(y)&&s.deleteAttribute(y);s.setAttribute("uv",new cn(u,2)),s.setAttribute("color",new cn(c,3)),Nf.copy(this.frame),r&&Nf.multiply(r),s.applyMatrix4(Nf);const _=this.bins.get(e);_?_.push(s):this.bins.set(e,[s])}box(e,t,i,r,s,o,a,l,u=0,c=0,d=0){this.add(e,new sa(t,i,r),l,He(s,o,a,u,1,1,1,c,d))}post(e,t,i,r,s,o,a,l,u=8){this.add(e,new Rn(t,i,r,u),l,He(s,o,a))}bar(e,t,i,r,s,o=5){const a=t.distanceTo(i),l=t.clone().add(i).multiplyScalar(.5),u=new fi().setFromUnitVectors(new L(0,1,0),i.clone().sub(t).normalize());this.add(e,new Rn(r,r,a,o),s,new ut().compose(l,u,new L(1,1,1)))}build(e,t,i=!0){for(const[r,s]of this.bins){const o=vm(s,!1);for(const l of s)l.dispose();const a=new mn(o,e[r]);a.castShadow=i,a.receiveShadow=!0,t.add(a)}this.bins.clear()}}function Ca(n,e,t){const i=n/2,r=t/2,s=new Ut;return s.setAttribute("position",new Ke([-i,0,r,i,0,r,i,e,0,-i,0,r,i,e,0,-i,e,0,i,0,-r,-i,0,-r,-i,e,0,i,0,-r,-i,e,0,i,e,0,i,0,r,i,0,-r,i,e,0,-i,0,-r,-i,0,r,-i,e,0,-i,0,-r,i,0,-r,i,0,r,-i,0,-r,i,0,r,-i,0,r],3)),s.computeVertexNormals(),s}function zu(n,e,t,i){const r=new fm(1,n),s=r.attributes.position;for(let o=0;o<s.count;o+=1){const a=s.getX(o),l=s.getY(o),u=s.getZ(o),c=1+e*(Math.sin(a*4.1+t)*Math.sin(l*3.7+t*2.3)+Math.sin(u*5.3+t*1.7)*.6);s.setXYZ(o,a*c,l*c,u*c),i||r.attributes.normal.setXYZ(o,a,l,u)}return i&&r.computeVertexNormals(),r}const xi=Math.PI*2,Wt=(n,e,t)=>Math.max(e,Math.min(t,n)),Et=(n,e,t)=>n+(e-n)*t,Dt=(n,e,t)=>{const i=Wt((t-n)/(e-n),0,1);return i*i*(3-2*i)},Tn=(n,e)=>{let t=(n-e)%xi;return t>Math.PI&&(t-=xi),t<-Math.PI&&(t+=xi),t},ku=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function wr(n,e){const t=Math.floor(n),i=Math.floor(e),r=n-t,s=e-i,o=r*r*(3-2*r),a=s*s*(3-2*s);return Et(Et(ku(t,i),ku(t+1,i),o),Et(ku(t,i+1),ku(t+1,i+1),o),a)}function gs(n){return 74+4.5*Math.sin(2*n+.7)+2.6*Math.sin(3*n+2.1)+.9*Math.sin(7*n+.4)}function nl(n){const e=Math.abs(Tn(n,.92));return 1-Dt(1.02,1.14,e)}const mi=1.1;function Py(n,e,t,i){const r=Math.abs(Tn(n,Math.PI)),s=Math.max(-7,e*.35-.35);let o=s;if(e>0){const l=Dt(12,105,e)*(13+30*wr(t/62+9,i/62+4))+(wr(t/13,i/13)-.3)*1.5*Dt(5,18,e),u=-.35+Math.min(e,14)*.17+l,c=Math.min(mi,-.35+e*3)+Math.max(0,e-12.5)*.2+l*.7*Dt(38,80,e);o=Et(u,c,nl(n))}const a=1-Dt(.62,1,r);if(a>0){const l=e<=0?s:-.35+Math.sin(Math.PI*Wt(e/26,0,1))*(4.4+wr(t/7,i/7)*1.6)-Math.max(0,e-24)*.4;o=Et(o,Math.max(-7,l),a)}return Et(o,-7,1-Dt(.24,.34,r))}function kn(n,e){const t=Math.atan2(e,n);return Py(t,Math.hypot(n,e)-gs(t),n,e)}const $t=1.18,Df={halfWidth:3.6,halfDepth:1.7};function Bu(n,e,t){const i=gs(e)-13,r=-Math.cos(e),s=-Math.sin(e),o=-r*i,a=-s*i;return{name:n,called:n.endsWith("Quay")?n:`the ${n}`,angle:e,x:o,z:a,ox:r,oz:s,turn:Math.atan2(r,s),bx:o+r*3.25,bz:a+s*3.25,walk:t}}const si=0,Yr=1,Kr=2,kp=3,nt=[Bu("Ferry Steps",.28,14.2),Bu("Market Quay",1.42,14.2),Bu("Teahouse",-.74,20),Bu("Boatyard",-1.8,20)];function Cr(n,e,t){return{x:n.x+n.oz*e+n.ox*t,z:n.z-n.ox*e+n.oz*t}}const _r=(n,e)=>({x:Math.cos(n)*e,z:Math.sin(n)*e}),Hs=[_r(.86,45),_r(1.98,47),_r(2.62,34),_r(-2.62,42),_r(-1.26,47),_r(-.2,43),_r(2.02,22),_r(-.95,23)],jv=Math.PI-.5,Nt={..._r(jv,gs(jv)+11),hears:42},Ra={x:-4,z:0,radius:20},sr={x:-104,z:-4};function SC(n,e){const t=n.x,i=n.z;for(const s of nt)If(n,s.x,s.z,s.x-s.ox*s.walk,s.z-s.oz*s.walk,1.2+e),If(n,s.x+s.oz*2,s.z-s.ox*2,s.x-s.oz*2,s.z+s.ox*2,1.65+e);for(const s of Hs)If(n,s.x,s.z,s.x,s.z,.5+e);const r=kn(n.x,n.z);if(r>-1){const o=kn(n.x+.6,n.z)-kn(n.x-.6,n.z),a=kn(n.x,n.z+.6)-kn(n.x,n.z-.6),l=Math.hypot(o,a)||1,u=Math.min(.6,(r+1)*1.2);n.x-=o/l*u,n.z-=a/l*u}return Math.hypot(n.x-t,n.z-i)}function If(n,e,t,i,r,s){const o=i-e,a=r-t,l=o*o+a*a,u=l>0?Wt(((n.x-e)*o+(n.z-t)*a)/l,0,1):0,c=n.x-(e+o*u),d=n.z-(t+a*u),h=Math.hypot(c,d);if(!(h>=s)){if(h<.001){n.x+=s;return}n.x+=c/h*(s-h),n.z+=d/h*(s-h)}}function or(n,e,t){return Math.sin(n*.23+t*.9)*.055+Math.sin(e*.31-t*.72+1.3)*.045+Math.sin((n+e)*.11+t*.45)*.05}const rt={oranges:46,shower:104,showerEnds:158,bowEnds:208,keeper:198,lastBoarding:286,show:300,showEnds:342,keeperEnds:356,farewell:345,last:366,ends:430,epilogue:6},Pa=[[0,-60],[95,30],[190,125],[290,205],[430,330]];function ex(n){for(let e=1;e<Pa.length;e+=1){const[t,i]=Pa[e-1],[r,s]=Pa[e];if(n<=r)return Et(i,s,Wt((n-t)/(r-t),0,1))}return Pa[Pa.length-1][1]}function wC(n){const e=Math.floor((990+n*.7)/5)*5;return`${Math.floor(e/60)-12}:${String(e%60).padStart(2,"0")} pm`}function tx(n,e){return e.cloud=Dt(rt.shower-16,rt.shower+8,n)*(1-Dt(rt.showerEnds-14,rt.showerEnds+14,n)),e.rain=Dt(rt.shower,rt.shower+14,n)*(1-Dt(rt.showerEnds-12,rt.showerEnds,n)),e.bow=Dt(rt.showerEnds-10,rt.showerEnds+8,n)*(1-Dt(rt.bowEnds-24,rt.bowEnds,n)),e.mist=Dt(212,246,n)*(1-Dt(276,306,n)),e}const EC=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = clamp(aSize * uScale / max(0.1, -mv.z), 1.5, uScale * 0.05);
  gl_Position = projectionMatrix * mv;
}`,TC=`
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,La=15;class AC{constructor(e){this.capacity=e,this.count=0,this.geometry=new Ut,this.uniforms={uScale:{value:600}},this.data=new Float32Array(e*La),this.positions=new cn(new Float32Array(e*3),3).setUsage(Bs),this.colours=new cn(new Float32Array(e*4),4).setUsage(Bs),this.sizes=new cn(new Float32Array(e),1).setUsage(Bs),this.geometry.setAttribute("position",this.positions),this.geometry.setAttribute("aColor",this.colours),this.geometry.setAttribute("aSize",this.sizes),this.points=new S2(this.geometry,new un({uniforms:this.uniforms,vertexShader:EC,fragmentShader:TC,blending:Sl,depthWrite:!1,transparent:!0})),this.points.frustumCulled=!1,this.points.renderOrder=5}emit(e){if(this.count>=this.capacity)return;const t=this.count*La,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,i[t+14]=e.trail??0,this.count+=1}kindle(e,t,i,r=16){for(let s=0;s<r;s+=1){const o=Math.random()*6.28,a=.3+Math.random()*1.1;this.emit({x:e,y:t,z:i,vx:Math.cos(o)*a,vy:.3+Math.random()*1.3,vz:Math.sin(o)*a,life:.8+Math.random()*1.1,size:.09+Math.random()*.07,r:2.2,g:1.1,b:.35,lift:-.4,drag:1.1})}}clear(){this.count=0}update(e,t,i){const r=this.data,s=this.count;let o=0;for(;o<this.count;){const a=o*La;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const c=this.count*La;c!==a&&r.copyWithin(a,c,c+La);continue}const l=Math.exp(-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const u=r[a+6]/r[a+7];r[a+14]>0&&u>.25&&o<s&&Math.random()<e*14&&this.emit({x:r[a],y:r[a+1],z:r[a+2],vx:0,vy:0,vz:0,life:.5,size:r[a+8]*.6,r:r[a+9]*.4,g:r[a+10]*.4,b:r[a+11]*.4,lift:-1}),this.positions.setXYZ(o,r[a],Math.max(.05,r[a+1]),r[a+2]),this.colours.setXYZW(o,r[a+9],r[a+10],r[a+11],Math.min(1,u*2.2)*Math.min(1,(1-u)*12)),this.sizes.setX(o,r[a+8]*(.5+.5*u)),o+=1}this.geometry.setDrawRange(0,this.count),this.positions.needsUpdate=!0,this.colours.needsUpdate=!0,this.sizes.needsUpdate=!0,this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}}const Hu=[[2.6,1.15,.35],[2.4,.5,.42],[.7,1.5,2.6],[2.3,1.9,1.1],[.8,2.2,1.2],[2,.7,2.3]];class bC{constructor(e,t,i,r){this.sparks=e,this.amount=t,this.burstSound=i,this.riseSound=r,this.light=0,this.colour=new Le,this.shells=[]}launch(e){this.shells.push({x:sr.x+(Math.random()-.5)*8,y:1,z:sr.z+(Math.random()-.5)*e,rise:27,top:32+Math.random()*20,kind:Math.floor(Math.random()*Hu.length)});const t=this.shells[this.shells.length-1];this.riseSound(t.x,t.z)}clear(){this.shells=[],this.light=0}update(e){this.light*=Math.exp(-e*2.6);for(let t=this.shells.length-1;t>=0;t-=1){const i=this.shells[t];i.rise=Math.max(7,i.rise-e*7),i.y+=i.rise*e,this.sparks.emit({x:i.x,y:i.y,z:i.z,vx:(Math.random()-.5)*.6,vy:-1.5,vz:(Math.random()-.5)*.6,life:.8,size:.9,r:1.6,g:1,b:.5,lift:-2}),!(i.y<i.top)&&(this.shells.splice(t,1),this.burst(i.x,i.y,i.z,i.kind))}}burst(e,t,i,r){const[s,o,a]=Hu[r],[l,u,c]=Hu[(r+2)%Hu.length],d=23+Math.random()*13,h=r%3===0,p=r%3===1;for(let g=0;g<this.amount;g+=1){const M=1-2*(g+.5)/this.amount,v=g*2.39996,f=Math.sqrt(1-M*M),m=p&&g%3===0,_=d*(m?.55:.94+Math.random()*.12);this.sparks.emit({x:e,y:t,z:i,vx:Math.cos(v)*f*_,vy:M*_,vz:Math.sin(v)*f*_,life:(h?3.4:2.4)*(.8+Math.random()*.4),size:h?1.5:1.8,r:m?l:s,g:m?u:o,b:m?c:a,lift:h?-4.6:-3,drag:h?1.05:1.25,trail:h||g%4===0?1:0})}this.light=1,this.colour.setRGB(s/2.6,o/2.6,a/2.6);for(let g=0;g<5;g+=1)this.sparks.emit({x:e,y:t,z:i,vx:0,vy:0,vz:0,life:.22+g*.05,size:5+g*1.6,r:s+.6,g:o+.6,b:a+.6});this.burstSound(d/36,e,i)}}class CC{constructor(e,t){this.birds=[],this.startle=0,this.matrix=new ut,this.turn=new fi,this.lean=new ei,this.at=new L,this.size=new L;const i=new Ut;i.setAttribute("position",new Ke([0,0,.18,0,0,-.14,-.62,0,-.06,-.62,0,-.06,0,0,-.14,-.6,0,-.14,0,0,.18,.62,0,-.06,0,0,-.14,.62,0,-.06,.6,0,-.14,0,0,-.14,0,.05,.3,-.07,0,-.05,.07,0,-.05,-.07,0,-.05,0,.02,-.42,.07,0,-.05],3));const r=i.attributes.position.count;i.setAttribute("normal",new Ke(new Array(r*3).fill(0).map((s,o)=>o%3===1?1:0),3)),i.setAttribute("uv",new Ke(new Array(r*2).fill(.4),2)),i.setAttribute("color",new Ke(new Array(r*3).fill(.94),3)),this.mesh=new $i(i,t,9),this.mesh.frustumCulled=!1;for(let s=0;s<9;s+=1)this.birds.push({radius:8+s*3.4,height:9+s*5%11,speed:(.32+s%4*.06)*(s%2?1:-1),from:s*1.9,x:s%3===0?-48:s%3===1?14:26,z:s%3===0?30:s%3===1?42:-34});e.add(this.mesh)}scatter(){this.startle=1}update(e,t,i){if(this.mesh.visible=i<.6,!this.mesh.visible)return;this.startle=Math.max(0,this.startle-e*.25);const r=this.mesh.geometry.attributes.position,s=Math.sin(t*7.5)*(.12+this.startle*.2)+.1;for(let o=0;o<12;o+=1)Math.abs(r.getX(o))>.5&&r.setY(o,s);r.needsUpdate=!0,this.birds.forEach((o,a)=>{const l=o.from+t*o.speed,u=o.radius+this.startle*6,c=i*60;this.at.set(o.x+Math.cos(l)*u-c,o.height+Math.sin(t*.4+a)*1.4+this.startle*4+i*20,o.z+Math.sin(l)*u),this.turn.setFromEuler(this.lean.set(0,o.speed>0?-l:-l+Math.PI,o.speed>0?.3:-.3,"YXZ")),this.mesh.setMatrixAt(a,this.matrix.compose(this.at,this.turn,this.size.setScalar(1.25)))}),this.mesh.instanceMatrix.needsUpdate=!0}}const nx=[16753226,16742970,16762995,15881274,16757084,16355197];function Zs(n){const e=new Qc(n);return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aGlow;
attribute float aPaper;
varying vec3 vLamp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLamp = aGlow * aPaper;`),t.fragmentShader=Eh(t.fragmentShader).replace("#include <common>",`#include <common>
varying vec3 vLamp;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec3 facing = normalize(vViewPosition);
totalEmissiveRadiance += vLamp * (0.42 + 0.58 * pow(abs(dot(normal, facing)), 1.4)) * diffuseColor.g;`)},e}function es(n,e,t){const i=n.index?n.toNonIndexed():n,r=i.attributes.position.count,s=new Le(e),o=new Float32Array(r*3);for(let a=0;a<r;a+=1)o[a*3]=s.r,o[a*3+1]=s.g,o[a*3+2]=s.b;return i.setAttribute("color",new cn(o,3)),i.setAttribute("aPaper",new cn(new Float32Array(r).fill(t),1)),i}function ym(){const n=[[.12,-.72],[.22,-.66],[.29,-.54],[.31,-.42],[.29,-.3],[.22,-.18],[.12,-.12]].map(([o,a])=>new Ee(o,a)),e=es(new Bl(n,12),16777215,1),t=es(new Rn(.12,.13,.05,10).translate(0,-.1,0),3809302,0),i=es(new Rn(.13,.11,.05,10).translate(0,-.74,0),3809302,0),r=es(new Rn(.012,.012,.12,4).translate(0,-.03,0),3809302,0),s=es(new Fr(.045,.2,6).translate(0,-.86,0),11024170,.25);return vm([e,t,i,r,s],!1)}const Zr=class Zr{constructor(){this.hung=[],this.counts=new Map,this.litAt=new Map,this.level=new Float32Array(0),this.glow=new Ui(new Float32Array(3),3),this.mesh=null,this.rand=Ms(77),this.tints=[]}hang(e,t,i,r,s,o=nx[Math.floor(this.rand()*nx.length)]){const a=this.counts.get(s)??0;this.counts.set(s,a+1),this.hung.push({x:e,y:t,z:i,size:r,colour:o,group:s,order:a,sway:this.rand()*6.28})}string(e,t,i,r,s,o,a=.8){const l=c=>new L().lerpVectors(t,i,c).add(new L(0,-s*4*c*(1-c),0)),u=Math.max(4,r+1);for(let c=0;c<u;c+=1)e.bar("wood",l(c/u),l((c+1)/u),.018,3877666,3);for(let c=1;c<=r;c+=1){const d=l(c/(r+1));this.hang(d.x,d.y,d.z,a,o)}}build(e,t){const i=xm(e),r=ym(),s=this.hung.length;this.level=new Float32Array(s),this.glow=new Ui(new Float32Array(s*3),3),this.glow.setUsage(Bs),r.setAttribute("aGlow",this.glow);const o=new $i(r,Zs({map:i.map,bumpMap:i.bump,bumpScale:1.4,roughness:.8,vertexColors:!0}),s);this.tints=this.hung.map(a=>new Le(a.colour)),this.hung.forEach((a,l)=>o.setColorAt(l,new Le(a.colour).lerp(new Le(16777215),.25))),o.frustumCulled=!1,this.mesh=o,t.add(o),this.update(0,0,0)}isLit(e){return this.litAt.has(e)}light(e,t){this.litAt.has(e)||this.litAt.set(e,t)}dark(){this.litAt.clear(),this.level.fill(0)}update(e,t,i){const r=this.mesh;if(!r)return;const{matrix:s,turn:o,lean:a,at:l,size:u}=Zr,c=1.05+i*1.15,d=this.glow.array;for(let h=0;h<this.hung.length;h+=1){const p=this.hung[h],g=this.litAt.get(p.group),M=g!==void 0&&t>=g+p.order*.09?1:0;this.level[h]+=(M-this.level[h])*Math.min(1,e*2.4);const v=this.level[h]*c*(.94+.06*Math.sin(t*5.3+p.sway*7)),f=this.tints[h];d[h*3]=f.r*v,d[h*3+1]=f.g*v,d[h*3+2]=f.b*v;const m=Math.sin(t*1.1+p.sway)*.07;s.compose(l.set(p.x,p.y,p.z),o.setFromEuler(a.set(m,p.sway,m*.7)),u.setScalar(p.size)),r.setMatrixAt(h,s)}this.glow.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0}};Zr.matrix=new ut,Zr.turn=new fi,Zr.lean=new ei,Zr.at=new L,Zr.size=new L;let Bp=Zr;const ix=[14724230,13077090,9263676,15779234,11038795];class Mm{constructor(e,t,i){this.group=new tn,this.arm=new tn,this.other=new tn,this.body=new tn,this.lifted=0,this.brolly=new tn,this.sheltered=0;const r=ix[i%ix.length],s=new Zn,o=[[.02,0],[.27,.02],[.25,.3],[.2,.62],[.22,.9],[.17,1.06],[.07,1.13]].map(([u,c])=>new Ee(u,c));s.add("cloth",new Bl(o,12),t.coat,He(0,.12,0,0,1,1,.82)),s.add("cloth",new rr(.12,.05,6,12),t.hat,He(0,1.24,0,0,1,1,1,Math.PI/2)),s.box("wood",.12,.14,.24,-.11,.07,.03,3811872),s.box("wood",.12,.14,.24,.11,.07,.03,3811872),s.add("plaster",new Vt(.155,14,10),r,He(0,1.4,0,0,1,1.12,1)),s.add("plaster",new Vt(.03,6,5),r,He(0,1.39,.155)),s.add("wood",new Vt(.02,6,5),1905938,He(-.055,1.43,.14)),s.add("wood",new Vt(.02,6,5),1905938,He(.055,1.43,.14));const a=[2759958,7031346,12169894,3811872,9067060][(i*3+1)%5];t.hatKind!=="scarf"&&s.add("cloth",new Vt(.165,12,8,0,6.29,0,1.9),a,He(0,1.42,-.03,0,1,1,1,-.35)),s.box("cloth",.06,.012,.02,0,1.335,.142,9060148);for(const u of[.98,.84,.7])s.add("brass",new Vt(.017,6,5),14726234,He(0,u,.182));s.add("wood",new rr(.208,.02,5,14),4862756,He(0,.68,0,0,1,1,.84,Math.PI/2)),t.hatKind==="straw"?s.add("wood",new Fr(.36,.2,16),14267756,He(0,1.6,0)):t.hatKind==="cap"?(s.add("cloth",new Vt(.17,12,8,0,6.29,0,1.6),t.hat,He(0,1.45,0)),s.box("cloth",.2,.025,.14,0,1.47,.19,t.hat)):s.add("cloth",new Vt(.18,12,8,0,6.29,0,2),t.hat,He(0,1.42,-.025)),s.build(e,this.body);for(const[u,c]of[[this.arm,1],[this.other,-1]]){const d=new Zn;d.add("cloth",new Rn(.055,.075,.46,7),t.coat,He(0,-.21,0)),d.add("plaster",new Vt(.06,8,6),r,He(0,-.47,0)),d.build(e,u),u.position.set(c*.2,1.08,0),this.body.add(u)}const l=new Zn;l.add("cloth",new Fr(.78,.34,9,1,!0),t.hatKind==="straw"?11882556:t.hat,He(0,.95,0)),l.add("cloth",new Rn(.02,.02,1.15,5),3811872,He(0,.5,0)),l.build(e,this.brolly),this.brolly.position.set(-.24,1.02,.14),this.brolly.visible=!1,this.body.add(this.brolly),this.group.add(this.body),this.group.scale.setScalar(t.size)}shelter(e,t){this.sheltered+=((t?1:0)-this.sheltered)*Math.min(1,e*4),this.brolly.visible=this.sheltered>.03,this.brolly.visible&&(this.brolly.scale.set(this.sheltered,1,this.sheltered),this.other.rotation.set(-1.5*this.sheltered,0,-.1))}pose(e,t,i,r,s){this.lifted+=((i?1:0)-this.lifted)*Math.min(1,e*6);const o=Math.sin(t*8)*.6*r;this.arm.rotation.set(o,0,.16+this.lifted*(2.5+Math.sin(t*7.5)*.34)),this.other.rotation.set(-o,0,-.16),this.body.position.y=(s?-.3:0)+Math.abs(Math.sin(t*8))*.05*r+Math.sin(t*1.7)*.006,this.body.rotation.z=Math.sin(t*1.3)*.02+this.lifted*Math.sin(t*3.7)*.03}hold(e,t){const i=Math.sin(e*2.6)*.35*t;this.arm.rotation.set(-1.1+i,0,.1),this.other.rotation.set(-1+i,0,-.1),this.body.rotation.x=i*.22}}const Hp=(n,e)=>e*(n<0?1-Math.pow(-n,2.6)*.38:Math.pow(1-Math.pow(n,2.3),.72)),Ly=n=>.52+Math.pow(Math.abs(n),2.4)*(n>0?.62:.34);function RC(n,e){const r=[],s=[];for(let l=0;l<=22;l+=1){const u=l/22*2-1,c=Math.max(.02,Hp(u,e)),d=Ly(u),h=-.42+Math.pow(Math.abs(u),4)*.34;for(let p=0;p<=14;p+=1){const g=p/14*2-1,M=Math.abs(g),v=Math.sign(g)*c*Math.pow(Math.sin(M*Math.PI/2),.62),f=M*5%1*.018;r.push(v+Math.sign(g)*f,h+(d-h)*Math.pow(M,1.9),u*n/2+(u>.9?(M-.5)*.3:0))}}for(let l=0;l<22;l+=1)for(let u=0;u<14;u+=1){const c=l*15+u;s.push(c,c+14+1,c+1,c+1,c+14+1,c+14+2)}const o=r.length/3;r.push(0,.3,-n/2);for(let l=0;l<14;l+=1)s.push(o,l,l+1);const a=new Ut;return a.setAttribute("position",new Ke(r,3)),a.setIndex(s),a.computeVertexNormals(),a}function il(n,e,t,i,r,s=new ut){n.add("wood",RC(e,t),i,s);const o=new ay,a=[];for(let l=0;l<=16;l+=1){const u=l/16*1.9-.95;a.push(new Ee(Hp(u,t)*.93,-u*e/2))}for(let l=16;l>=0;l-=1)a.push(new Ee(-a[l].x,a[l].y));o.setFromPoints(a),n.add("wood",new dm(o).rotateX(-Math.PI/2).translate(0,.16,0),12159576,s);for(const l of[-1,1]){const u=[];for(let c=0;c<=14;c+=1){const d=c/14*2-1;u.push(new L(l*(Hp(d,t)+.03),Ly(d)+.02,d*e/2+(d>.9?.15:0)))}n.add("wood",new pm(new ty(u),26,.055,6),r,s)}}const PC=7.4,LC=1.22,rx=[{x:-.62,z:.75,turn:Math.PI/2},{x:.62,z:.75,turn:-Math.PI/2},{x:-.62,z:-.35,turn:Math.PI/2},{x:.62,z:-.35,turn:-Math.PI/2}],Ny=.2,sx=new L(0,.36,1.85),NC=new L(0,.5,-.9),ox=new L(0,.72,.5),Uf=1.2,Gp=8.4;class DC{constructor(e){this.group=new tn,this.lampAt=new L,this.touched=new L,this.x=0,this.z=0,this.heading=0,this.speed=0,this.berth=null,this.settled=!1,this.turning=0,this.roll=0,this.pitch=0,this.effort=0,this.tilt=new tn,this.oar=new tn,this.bell=new tn,this.bellSwing=0,this.bellSpeed=0,this.lampLevel=0,this.net=new tn,this.swing=0,this.netSide=1,this.resting=0,this.flare=0,this.cargo=[],this.aboard={pods:0,candles:0,tea:!1};const t=new Zn;il(t,PC,LC,9065008,14266480);for(const h of[-2.2,-1.2,-.2,.8,1.8])t.box("wood",2,.07,.09,0,.19,h,8014892);for(const h of[-1,1]){t.box("wood",.42,.07,2.5,h*.72,.5,.2,13212259);for(const p of[-.9,.2,1.3])t.box("wood",.3,.3,.08,h*.74,.32,p,9133111)}t.box("wood",1.3,.34,.5,0,.36,-1.75,7292202),t.box("brass",.16,.12,.03,0,.42,-1.49,14726234),t.post("wood",.045,.07,3.1,0,1.7,1.25,1012e4),t.box("wood",.9,.06,.06,0,2.95,1.25,1012e4),t.post("wood",.04,.05,1.25,0,1.55,3.42,1012e4),t.post("wood",.04,.05,2.2,.5,1.5,-3.2,1012e4),t.box("wood",.07,.9,.07,-.3,.6,2.62,8014892),t.box("wood",.07,.9,.07,.3,.6,2.62,8014892),t.box("wood",.78,.08,.1,0,1.08,2.62,8014892),t.add("cloth",new rr(.2,.045,6,14),14205850,He(-.55,.23,-2.35,0,1,1,1,Math.PI/2)),t.add("cloth",new rr(.16,.045,6,14),14205850,He(-.55,.3,-2.35,0,1,1,1,Math.PI/2)),t.box("plaster",1.1,.2,.04,0,.55,-3.74,3103338);const i=(h,p,g)=>{const M=[];for(let v=0;v<=8;v+=1){const f=v/8;M.push(new L().lerpVectors(h,p,f).add(new L(0,-g*4*f*(1-f),0)))}for(let v=0;v<8;v+=1)t.bar("wood",M[v],M[v+1],.012,3877666,3);return M},r=i(new L(0,3.2,1.25),new L(0,2.15,3.42),.14),s=i(new L(0,3.2,1.25),new L(.5,2.55,-3.2),.32);t.build(e,this.tilt);const o=[r[3],r[6],s[2],s[4],s[6]],a=ym();this.glow=new Ui(new Float32Array((o.length+1)*3),3),a.setAttribute("aGlow",this.glow);const l=new $i(a,Zs({roughness:.8,vertexColors:!0}),o.length+1);o.forEach((h,p)=>l.setMatrixAt(p,He(h.x,h.y,h.z,p,.5))),l.setMatrixAt(o.length,He(.42,2.92,1.25,0,.85));for(let h=0;h<=o.length;h+=1)l.setColorAt(h,new Le(h%2?16761466:16751189));l.frustumCulled=!1,this.tilt.add(l);const u=new Zn,c=[[0,0],[.07,-.01],[.1,-.06],[.12,-.18],[.17,-.27],[.19,-.3],[.16,-.3]].map(([h,p])=>new Ee(h,p));u.add("brass",new Bl(c,18),15776078),u.add("brass",new Vt(.045,8,6),12092974,He(0,-.32,0)),u.build(e,this.bell),this.bell.position.set(0,1.03,2.62),this.tilt.add(this.bell);const d=new Zn;d.bar("wood",new L(0,.75,1),new L(0,-.75,-1.9),.04,13212259,6),d.box("wood",.24,.05,1,0,-.78,-1.95,11040319,0,-.48),d.build(e,this.oar),this.oar.position.set(-.25,.92,-3.35),this.tilt.add(this.oar),this.stow(e),this.pilot=new Mm(e,{coat:3103338,hat:14205850,hatKind:"straw",size:1},1),this.pilot.group.position.set(-.2,Ny,-2.75),this.tilt.add(this.pilot.group),this.group.add(this.tilt)}stow(e){const t=new Zn;t.bar("wood",new L(0,-.4,0),new L(0,2.3,0),.028,13212259,6),t.add("wood",new rr(.3,.022,6,18),9133111,He(0,2.6,0)),t.add("cloth",new Fr(.29,.5,12,3,!0),15327174,He(0,2.6,-.24,0,1,1,1,-Math.PI/2)),t.build(e,this.net),this.net.position.set(.78,.62,-2.35),this.tilt.add(this.net);const i=new Zn;i.add("wood",new Rn(.36,.28,.24,14,1,!0),11897436,He(0,.32,-.9)),i.add("wood",new rr(.36,.03,6,16),9133111,He(0,.44,-.9,0,1,1,1,Math.PI/2)),i.build(e,this.tilt);const r=(s,o,a,l,u,c)=>{const d=new Zn;c(d);const h=new tn;d.build(e,h,!1),h.position.set(a,l,u),h.visible=!1,this.tilt.add(h),this.cargo.push({group:h,kind:s,place:o,size:0,speed:0})};for(let s=0;s<5;s+=1){const o=s*1.257;r("pod",s,s===4?0:Math.cos(o)*.19,s===4?.52:.42,-.9+(s===4?0:Math.sin(o)*.19),a=>{a.add("leaf",new Vt(.1,10,8),8367714,He(0,0,0,0,1,.8,1)),a.add("leaf",new Fr(.075,.2,8),16763343,He(0,.12,0))})}for(let s=0;s<6;s+=1)r("candle",s,-.5+s*.2,.54,-1.75,o=>{o.post("plaster",.045,.05,.2,0,.1,0,16181970,9),o.post("plaster",.08,.08,.025,0,.012,0,14264650,10)});r("tea",0,0,.22,.35,s=>{s.box("wood",.5,.12,.4,0,.06,0,9133111),s.add("stone",new Vt(.15,14,10),4612202,He(0,.26,0,0,1,.85,1)),s.add("stone",new rr(.11,.016,5,12,Math.PI),3820114,He(0,.34,0)),s.add("stone",new Rn(.02,.035,.16,7),4612202,He(0,.29,.17,0,1,1,1,.9));for(const o of[-1,1])s.post("plaster",.045,.035,.06,o*.19,.15,.1,16050905,9)})}carry(e,t,i){this.aboard={pods:e,candles:t,tea:i}}ring(){this.bellSpeed=9,this.flare=1}dip(e,t){const i=(e-this.x)*Math.cos(this.heading)-(t-this.z)*Math.sin(this.heading);this.netSide=i>=0?1:-1,this.swing=1}get dipping(){return this.swing>.3}rest(){this.resting=1.3}tug(){this.roll+=.09}putAt(e,t,i){this.x=e,this.z=t,this.heading=i,this.speed=0,this.turning=0,this.roll=0,this.pitch=0,this.effort=0,this.berth=null,this.settled=!1}bringIn(e,t,i){const r=i+Math.PI;this.berth={x:e,z:t,heading:Math.abs(Tn(i,this.heading))<Math.abs(Tn(r,this.heading))?i:r},this.settled=!1}steer(e,t,i){if(this.berth){const u=1-Math.exp(-e*1.7),c=this.berth.x-this.x,d=this.berth.z-this.z;return this.x+=c*u,this.z+=d*u,this.heading+=Tn(this.berth.heading,this.heading)*u,this.speed*=Math.exp(-e*2.4),this.turning*=Math.exp(-e*3),this.effort*=Math.exp(-e*3),this.settled=Math.hypot(c,d)<.45,0}this.resting=Math.max(0,this.resting-e),Math.abs(t)>.3&&this.resting<.8&&(this.resting=0);const r=this.resting>0?0:t>0?t*Gp:t*3.2,s=this.resting>0?2.6:Math.abs(t)>.05?1.05:.34;this.speed+=(r-this.speed)*(1-Math.exp(-e*s));const o=.55+.45*Wt(Math.abs(this.speed)/4,0,1);this.turning+=(-i*1.08*o-this.turning)*(1-Math.exp(-e*3.2)),this.heading+=this.turning*e,this.effort+=(Math.max(Math.abs(t),Math.abs(i)*.6)-this.effort)*Math.min(1,e*4),this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e;let a=0,l=0;for(const u of[1.7,-1.7]){const c={x:this.x+Math.sin(this.heading)*u,z:this.z+Math.cos(this.heading)*u},d=c.x,h=c.z,p=SC(c,Uf);if(p>0){this.x+=c.x-d,this.z+=c.z-h,a=Math.max(a,p);const g=Math.hypot(c.x-d,c.z-h);g>l&&(l=g,this.touched.set(d-(c.x-d)/g*Uf,0,h-(c.z-h)/g*Uf))}}return a>0&&(this.speed*=Math.exp(-e*3.5)),a}animate(e,t,i,r){const s=r?.35:1,o=Math.sin(this.heading),a=Math.cos(this.heading),l=or(this.x+o*3,this.z+a*3,t),u=or(this.x-o*3,this.z-a*3,t),c=or(this.x+a,this.z-o,t),d=or(this.x-a,this.z+o,t),h=((u-l)*.3-Wt(this.speed,-3,8)*.005)*s,p=((c-d)*.55-this.turning*this.speed*.014+Math.sin(t*2.6)*.018*this.effort)*s;this.pitch+=(h-this.pitch)*Math.min(1,e*3),this.roll+=(p-this.roll)*Math.min(1,e*3),this.group.position.set(this.x,(l+u)*.5*s,this.z),this.group.rotation.y=this.heading,this.tilt.rotation.set(this.pitch,0,this.roll),this.oar.rotation.set(Math.cos(t*5.2)*.05*this.effort,Math.sin(t*2.6)*.42*this.effort+this.turning*.5,Math.cos(t*2.6)*.4*this.effort),this.pilot.pose(e,t,!1,0,!1),this.pilot.hold(t,this.effort),this.bellSpeed+=(-this.bellSwing*46-this.bellSpeed*1.5)*e,this.bellSwing+=this.bellSpeed*e,this.bell.rotation.x=Wt(this.bellSwing,-.8,.8),this.swing=Math.max(0,this.swing-e/.85);const g=Math.sin(Math.PI*Math.min(1,1-this.swing))*(this.swing>0?1:0);this.net.position.x+=(this.netSide*.78-this.net.position.x)*Math.min(1,e*16),this.net.rotation.set(-.34+g*.5,0,-this.netSide*(.06+g*1.85));for(const M of this.cargo){const v=M.kind==="tea"?this.aboard.tea:M.place<(M.kind==="pod"?this.aboard.pods:this.aboard.candles);M.speed+=((v?1:0)-M.size)*190*e-M.speed*Math.min(1,13*e),M.size=Wt(M.size+M.speed*e,0,1.5),M.group.visible=v||M.size>.04,M.group.scale.setScalar(Math.max(.02,M.size))}this.flare=Math.max(0,this.flare-e*.8),this.lampLevel+=(i-this.lampLevel)*Math.min(1,e*1.5);for(let M=0;M<this.glow.count;M+=1){const v=(this.lampLevel*1.7+this.flare*(r?.3:1.1))*(.93+.07*Math.sin(t*6+M*2));this.glow.setXYZ(M,v,v*.5,v*.17)}this.glow.needsUpdate=!0,this.group.updateMatrixWorld(!0),this.lampAt.set(.42,2.95,1).applyMatrix4(this.tilt.matrixWorld)}toWorld(e){return e.applyMatrix4(this.tilt.matrixWorld)}}const Sm=180,ax=2048;class IC{constructor(e){const t=e.quality==="low"?ax/2:ax,i=e.canvas2d(t,t);if(this.ctx=i.getContext("2d"),this.ctx){this.ctx.fillStyle="#ffffff",this.ctx.fillRect(0,0,t,t);const r=t/(Sm*2);this.ctx.setTransform(r,0,0,r,t/2,t/2)}this.texture=new Q_(i),this.texture.flipY=!1,this.texture.anisotropy=4}disc(e,t,i,r){const s=this.ctx;if(!s)return;const o=s.createRadialGradient(e,t,i*.25,e,t,i);o.addColorStop(0,`rgba(0, 0, 0, ${r})`),o.addColorStop(.6,`rgba(0, 0, 0, ${r*.45})`),o.addColorStop(1,"rgba(0, 0, 0, 0)"),s.fillStyle=o,s.fillRect(e-i,t-i,i*2,i*2)}slab(e,t,i,r,s,o,a=1.3){const l=this.ctx;if(!l)return;l.save(),l.translate(e,t),l.rotate(-s);const u=7;l.fillStyle=`rgba(0, 0, 0, ${1-Math.pow(1-o,1/u)})`;for(let c=0;c<u;c+=1){const d=a*(1-2*c/(u-1))*.5+a*.35,h=Math.max(.1,i/2+d),p=Math.max(.1,r/2+d);l.beginPath(),l.roundRect(-h,-p,h*2,p*2,Math.min(h,p,a)),l.fill()}l.restore()}}const Mn={stalls:4,beacon:5,town:6,last:7,buoys:10},Gu=[15984335,15323048,14672863,15251866,15785144,13622240,14854538,16050905],Vu=[11032122,9194040,6055792,11887679,7427658],Cs=6965812,xr=8215100;function UC(n,e,t){const i=Ms(2024),r=new Zn,s=new Bp,o=[],a=(D,z,W)=>new L(D,z,W),l=new IC(n),u=[],c=[-18,-11,-7,-4,-2.4,-1.2,-.3,.12,.5,1.1,2,3.4,5,7.5,10,12.6,15.5,19,23,28,34,41,49,58,69,83,100,122,150,190,250],d=256,h=[],p=[],g=[],M=[],v=new Le(8362574),f=new Le(12035678),m=new Le(14467985),_=new Le(10130569),y=new Le(11905167),E=new Le(5205309),S=new Le;for(let D=0;D<=d;D+=1){const z=D/d*xi-Math.PI;for(const W of c){const ne=gs(z)+W,b=Math.cos(z)*ne,V=Math.sin(z)*ne,q=Py(z,W,b,V);h.push(b,q,V),p.push(b/9,V/9);const re=nl(z),pe=1-Dt(.62,.95,Math.abs(Tn(z,Math.PI)));S.copy(v).lerp(f,Wt(wr(b/11+40,V/11)*1.5-.35,0,1)),S.lerp(E,Dt(22,70,W)*Wt(wr(b/24,V/24+8)*1.6-.2,0,1)),S.lerp(m,1-Dt(4,8.5,W+wr(b/4,V/4)*3)),S.lerp(y,re*(1-Dt(13,17,W))),S.lerp(_,pe*Wt(wr(b/6,V/6)*1.7-.25,0,.95)),g.push(S.r,S.g,S.b)}}const x=c.length;for(let D=0;D<d;D+=1)for(let z=0;z<x-1;z+=1){const W=D*x+z;M.push(W,W+x,W+1,W+1,W+x,W+x+1)}const w=new Ut;w.setAttribute("position",new Ke(h,3)),w.setAttribute("uv",new Ke(p,2)),w.setAttribute("color",new Ke(g,3)),w.setIndex(M),w.computeVertexNormals();const P=mC(n),C=_m({map:P.map,bumpMap:P.bump,bumpScale:1.5,roughness:.97,vertexColors:!0,side:Jn});C.onBeforeCompile=D=>{D.uniforms.uShade={value:l.texture},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vStood;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStood = position.xz;`),D.fragmentShader=Eh(D.fragmentShader).replace("#include <common>",`#include <common>
uniform sampler2D uShade;
varying vec2 vStood;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= 0.72 + 0.56 * texture2D(map, vMapUv * 0.137 + 0.31).g;
diffuseColor.rgb *= texture2D(uShade, vStood / ${(Sm*2).toFixed(1)} + 0.5).r;`)},C.customProgramCacheKey=()=>"earth";const U=new mn(w,C);U.receiveShadow=!0,e.add(U);const H=(D,z)=>{const W=gs(D)+z,ne=Math.cos(D)*W,b=Math.sin(D)*W;return{x:ne,z:b,y:kn(ne,b)}},Z=(D,z)=>nt.every(W=>Math.abs(Tn(D,W.angle))*78>z),O=[];for(let D=0;D<60;D+=1){const z=-.14+D/59*2.12,W=H(z,.3),ne=H(z+.018,.3),b=Math.atan2(-(ne.z-W.z),ne.x-W.x);if(r.box("stone",3.1,2.3,.9,W.x,mi-1.12,W.z,10985361,b),r.box("stone",3.1,.16,1.15,W.x,mi+.06,W.z,12892838,b),D%3===1&&Z(z,4)){const V=H(z,1.5);r.post("wood",.06,.09,3.5,V.x,mi+1.7,V.z,xr,6),O.push(a(V.x,mi+3.35,V.z))}else if(D%3===0&&Z(z,4)){const V=H(z,.75);r.post("stone",.17,.2,.5,V.x,mi+.38,V.z,5526095),r.post("stone",.23,.2,.1,V.x,mi+.64,V.z,5526095)}}for(let D=0;D<O.length-1;D+=1)O[D].distanceTo(O[D+1])<13&&s.string(r,O[D],O[D+1],4,.55,Mn.town,.85);const ee=(D,z,W,ne,b,V,q,re,pe,I)=>{const X=q*2.65;r.frame.copy(He(D,z,W,ne)),r.box("stone",b+.25,4,V+.25,0,-1.65,0,9406588),r.box("plaster",b,X,V,0,X/2+.3,0,re),r.add("tile",Ca(b+.9,V*.42,V+1.1),pe,He(0,X+.28,0)),r.add("plaster",Ca(b-.02,V*.36,V-.02),re,He(0,X+.3,0));for(const ce of[-1,1])for(const Re of[-1,1])r.box("wood",.2,X,.2,ce*(b/2-.04),X/2+.3,Re*(V/2-.04),Cs);for(let ce=0;ce<=q;ce+=1)r.box("wood",b+.12,.17,.12,0,ce*2.65+.3,V/2+.03,Cs);l.slab(D,W,b+.5,V+.7,ne,.62,1.7),i()<.7&&(i()<.36&&u.push(a(b*.28,X+V*.36+1,-V*.12).applyMatrix4(r.frame)),r.box("stone",.6,1.7,.6,b*.28,X+V*.36,-V*.12,10123880),r.box("stone",.75,.14,.75,b*.28,X+V*.36+.86,-V*.12,8086102));const he=Math.max(2,Math.floor(b/1.75)),$=Math.floor(i()*he);for(let ce=0;ce<q;ce+=1)for(let Re=0;Re<he;Re+=1){const _e=(Re-(he-1)/2)*(b/he),Be=ce*2.65+1.72;if(ce===0&&Re===$){r.box("wood",1,2,.1,_e,1.3,V/2+.04,[4156266,9191220,5069625,3559534][Math.floor(i()*4)]),r.box("stone",1.3,.2,.7,_e,.26,V/2+.3,10985361);continue}if(r.box("wood",1.02,1.3,.1,_e,Be,V/2+.02,15721677),r.box("wood",1.2,.09,.26,_e,Be-.68,V/2+.1,Cs),ce>0&&i()<.5)for(const wt of[-1,1])r.box("wood",.36,1.25,.06,_e+wt*.7,Be,V/2+.06,5141361);ce>0&&i()<.35&&r.add("leaf",zu(1,.2,Re+ce,!1),i()<.5?13201258:8231509,He(_e,Be-.52,V/2+.26,0,.5,.2,.18)),o.push({matrix:r.frame.clone().multiply(He(_e,Be,V/2+.09)),from:88+i()*120,warm:i(),big:!1})}for(const ce of[-1,1])if(i()<.75){const Re=(q-1)*2.65+1.72;r.box("wood",.1,1.3,1.02,ce*(b/2+.02),Re,0,15721677),o.push({matrix:r.frame.clone().multiply(He(ce*(b/2+.09),Re,0,ce*Math.PI/2)),from:95+i()*120,warm:i(),big:!1})}if(I!==null)for(let ce=0;ce<8;ce+=1)r.box("cloth",(b-.4)/8,.05,1.7,(ce-3.5)*((b-.4)/8),2.72,V/2+.85,ce%2?15984850:I,0,.3);r.frame.identity()},le=[11882556,null,4161402,null,14129726,null];[[8.6,8.4,0],[19,9.4,.05],[30.5,10.6,0],[43,13,.07]].forEach(([D,z,W],ne)=>{let b=-.05999999999999994+W,V=ne;for(;b<.92+1;){const q=H(b,D),re=ne===0?2+(V%3===0?1:0):1+Math.floor(i()*2.4);(ne>0||Z(b,6.2))&&ee(q.x,q.y,q.z,Math.atan2(-Math.cos(b),-Math.sin(b))+(i()-.5)*.12*ne,5.4+i()*1.7,5.2+i()*.9,re,Gu[Math.floor(i()*Gu.length)],Vu[Math.floor(i()*Vu.length)],ne===0?le[V%le.length]:null),b+=z/(78+D),V+=1}});for(let D=0;D<11;D+=1){const z=-2.25+D*.19+i()*.08,W=H(z,26+i()*38);Z(z,7)&&ee(W.x,W.y,W.z,Math.atan2(-Math.cos(z),-Math.sin(z))+(i()-.5)*.7,5.5+i()*1.5,5,1+D%2,Gu[D%Gu.length],Vu[(D+1)%Vu.length],null)}const K=(D,z)=>{r.frame.copy(He(D.x,0,D.z,D.turn)),l.slab(D.x,D.z,Df.halfWidth*2,Df.halfDepth*2,D.turn,.5,.9);const W=Cr(D,0,-1.7-D.walk/2);l.slab(W.x,W.z,2.3,D.walk,D.turn,.45,.8);const{halfWidth:ne,halfDepth:b}=Df;for(let X=0;X<12;X+=1)r.box("wood",ne*2,.12,.27,0,$t-.06,-b+.15+X*.283,X%3?11897436:10910543);const V=Math.round(D.walk/.46);for(let X=0;X<V;X+=1)r.box("wood",2.3+X*7%3*.04,.11,.42,0,$t-.06,-b-.24-X*.46,X%4?11897436:10318921);for(const X of[-1,1]){r.box("wood",.16,.26,D.walk,X*.95,$t-.24,-b-D.walk/2,8018494),r.box("wood",ne*2,.26,.16,0,$t-.24,X*(b-.2),8018494);for(const he of[b-.2,-b+.2])r.post("wood",.15,.17,5,X*(ne-.25),$t-2,he,7032632)}const q=Math.floor(D.walk/4.4),re=[],pe=[],I=$t+2.75;for(let X=0;X<=q;X+=1){const he=X===0?-b+.12:-b-.3-X*4.2,$=X===0?ne-.15:1.22;for(const ce of[-1,1])r.post("wood",.055,.085,5,ce*$,I-2.5,he,xr,6),(ce<0?re:pe).push(N(D,ce*$,I-.05,he));X>0&&X%2===0&&r.box("wood",2.6,.08,.08,0,I-.02,he,xr)}for(const X of[-1,1])r.box("wood",.07,.07,q*4.2,X*1.22,$t+.95,-b-.3-q*4.2/2,10122576);r.frame.identity(),z!==si&&s.string(r,re[0],pe[0],5,.4,z,.9);for(let X=0;X<q;X+=1)s.string(r,re[X],re[X+1],3,.36,z,.8),s.string(r,pe[X],pe[X+1],3,.36,z,.8)},N=(D,z,W,ne)=>{const b=Cr(D,z,ne);return a(b.x,W,b.z)};nt.forEach(K);const F=nt[si];r.frame.copy(He(F.x,0,F.z,F.turn));for(const D of[-1,1])r.post("wood",.12,.17,5.6,D*2.1,$t+2.4,-1.25,9256750,10);r.box("wood",5.6,.22,.3,0,$t+5.05,-1.25,9256750),r.box("wood",6.2,.12,.44,0,$t+5.24,-1.25,4864564),r.box("wood",4.4,.16,.2,0,$t+4.4,-1.25,9256750),r.box("wood",1.3,.34,.12,0,$t+4.72,-1.12,14861450),r.frame.identity();const B=N(F,0,$t+4.3,-1.25);s.hang(B.x,B.y,B.z,2.5,Mn.last,16751182);const se=nt[Yr];for(let D=0;D<6;D+=1){const z=D<3?-1:1,W=se.angle+z*(.075+D%3*.058),ne=H(W,4.2);r.frame.copy(He(ne.x,mi,ne.z,Math.atan2(-Math.cos(W),-Math.sin(W)))),l.slab(ne.x,ne.z,3.4,2,Math.atan2(-Math.cos(W),-Math.sin(W)),.55);const b=[13130300,4161402,14129726][D%3];for(const q of[-1,1])r.post("wood",.05,.06,2.5,q*1.55,1.25,.75,xr,6),r.post("wood",.05,.06,2.9,q*1.55,1.45,-.75,xr,6);for(let q=0;q<8;q+=1)r.box("cloth",.44,.04,2.1,(q-3.5)*.44,2.72,0,q%2?15984850:b,0,.2);r.box("wood",3,.1,1,0,.92,.35,11897436),r.box("wood",2.9,.86,.08,0,.45,.8,10318921);for(let q=0;q<14;q+=1){const re=[15764520,14239802,10465354,15906354][(D+Math.floor(q/7))%4];r.add("leaf",new Vt(.11,7,5),re,He(-1.25+q%7*.4+i()*.08,1.06,.2+Math.floor(q/7)*.32))}r.frame.identity();const V=(q,re,pe)=>{const I=Math.atan2(-Math.cos(W),-Math.sin(W));return a(ne.x+Math.cos(I)*q+Math.sin(I)*pe,mi+re,ne.z-Math.sin(I)*q+Math.cos(I)*pe)};s.string(r,V(-1.55,2.5,.95),V(1.55,2.5,.95),3,.12,Mn.stalls,.75)}for(let D=0;D<9;D+=1){const z=H(se.angle+(D%2?1:-1)*(.045+i()*.02),2.2+D*.8);l.disc(z.x,z.z,.95,.6),D%3===0?(r.post("wood",.3,.3,.85,z.x,mi+.42,z.z,9133111,12),r.post("stone",.315,.315,.06,z.x,mi+.6,z.z,4868682,12)):r.box("wood",.8,.55,.6,z.x,mi+.28,z.z,12620376,i()*3)}const xe=nt[Kr],J=H(xe.angle+.15,9),de=Math.atan2(-Math.cos(xe.angle+.15),-Math.sin(xe.angle+.15));r.frame.copy(He(J.x,J.y+.4,J.z,de)),l.slab(J.x,J.z,13.6,9.8,de,.65,2),u.push(a(-1.2,8.2,0).applyMatrix4(r.frame),a(3.4,5.6,-1).applyMatrix4(r.frame)),r.box("stone",.7,1.6,.7,3.4,4.9,-1,9406588),r.box("stone",13.4,5,9.4,0,-2.45,0,9406588),r.box("wood",13,.2,9,0,.1,0,10910543),r.box("plaster",10,3,6,0,1.6,-.9,16050905),r.add("tile",Ca(14.6,2.7,11.2),4612202,He(0,3.1,0)),r.box("plaster",5.4,1.9,3.2,0,5.4,0,16050905),r.add("tile",Ca(7.6,1.7,5.4),4612202,He(0,6.3,0));for(let D=0;D<7;D+=1)if(r.post("wood",.1,.12,3.1,-6+D*2,1.65,4.1,9256750),D<6&&(r.box("wood",2,.07,.07,-5+D*2,.95,4.1,9256750),D>0&&D<5)){r.box("wood",1.66,2.2,.08,-5+D*2,1.5,2.1,Cs);for(const z of[-.4,.4])o.push({matrix:r.frame.clone().multiply(He(-5+D*2+z,1.5,2.17,0,1,1.7,1)),from:60+D*9,warm:.7,big:!0})}for(const D of[-1.4,0,1.4])o.push({matrix:r.frame.clone().multiply(He(D,5.35,1.63)),from:110+D*8,warm:.6,big:!1});r.frame.identity();const ge=(D,z,W)=>a(J.x+Math.cos(de)*D+Math.sin(de)*W,J.y+.4+z,J.z-Math.sin(de)*D+Math.cos(de)*W);s.string(r,ge(-6.4,3,4.6),ge(6.4,3,4.6),11,.12,Kr,.95);const Me=nt[kp],ve=H(Me.angle-.15,9),Ce=Math.atan2(-Math.cos(Me.angle-.15),-Math.sin(Me.angle-.15));r.frame.copy(He(ve.x,ve.y,ve.z,Ce)),l.slab(ve.x,ve.z,10.4,9.6,Ce,.6,2),r.box("stone",10,4,9,0,-1.8,0,9406588);for(const D of[-1,1])for(const z of[-3.8,0,3.8])r.box("wood",.28,4.4,.28,D*4.4,2.2,z,Cs);r.box("wood",9,4.2,.14,0,2.2,-3.9,10318921);for(const D of[-3.8,0,3.8])r.box("wood",9.2,.26,.26,0,4.4,D,Cs);r.add("tile",Ca(9.6,2.3,10.4),7427658,He(0,4.5,0)),il(r,6,1.15,13212259,9133111,He(0,.95,.4));for(const D of[-1.4,1.6])r.box("wood",2.3,.3,.3,0,.4,D,Cs);for(let D=0;D<9;D+=1)r.box("wood",3.6,.13,.3,-7,.1+Math.floor(D/3)*.14,-1+D%3*.34,D%2?13805680:12620376,.06*(D%3));r.frame.identity();const Ze=(D,z,W)=>a(ve.x+Math.cos(Ce)*D+Math.sin(Ce)*W,ve.y+z,ve.z-Math.sin(Ce)*D+Math.cos(Ce)*W);s.string(r,Ze(-4.4,4.2,4.5),Ze(4.4,4.2,4.5),7,.3,kp,.95);const De=kn(Nt.x,Nt.z)-.4,Je=Math.atan2(-Nt.x,-Nt.z);r.frame.copy(He(Nt.x,De,Nt.z,Je)),l.disc(Nt.x,Nt.z,6.6,.75),r.post("stone",3.3,3.8,2.4,0,.6,0,10130569,14),r.add("plaster",new Rn(1.5,2.35,10.5,24),16183266,He(0,6.9,0)),r.add("plaster",new Rn(1.79,2,2.4,24),11817533,He(0,8,0)),r.post("stone",2.25,1.7,.5,0,12.3,0,6972765,20);for(let D=0;D<14;D+=1)r.post("brass",.03,.03,.9,Math.cos(D/14*xi)*2.1,13,Math.sin(D/14*xi)*2.1,4868682,5);r.add("brass",new rr(2.1,.04,6,32),4868682,He(0,13.45,0,0,1,1,1,Math.PI/2));for(let D=0;D<8;D+=1)r.box("brass",.08,1.9,.08,Math.cos(D/8*xi)*1.12,13.5,Math.sin(D/8*xi)*1.12,3815994);r.add("tile",new Fr(1.65,1.3,20),11817533,He(0,15.1,0)),r.add("brass",new Vt(.16,8,6),15776078,He(0,15.85,0)),r.box("wood",1.1,2.1,.2,0,2.9,2.28,4156266);for(const D of[5.4,8,10.4])o.push({matrix:r.frame.clone().multiply(He(0,D,2.36-(D-1.65)*.081+.06,0,.62)),from:120+D*4,warm:.8,big:!1});r.frame.identity(),ee(Nt.x+5.4,kn(Nt.x+5.4,Nt.z+3.4)-.2,Nt.z+3.4,Je+.3,4.6,4,1,16183266,11817533,null);const Qe=a(Nt.x,De+13.5,Nt.z);for(let D=0;D<130;D+=1){const z=D<74,W=z?Math.PI+(D%2?1:-1)*(.3+i()*.62):i()*xi;if(!z&&(nl(W)>.1||!Z(W,5)))continue;const ne=H(W,z?-2.5+i()*25:-2+i()*5);if(Math.hypot(ne.x-Nt.x,ne.z-Nt.z)<9)continue;const b=z?.6+i()*2.1:.3+i()*.8;l.disc(ne.x,ne.z,b*1.75,.55),r.add("rock",zu(b>1.2?2:1,.13,i()*90,!0),[9143674,10327690,8025967][D%3],He(ne.x,ne.y+b*.15,ne.z,i()*6,b*(1+i()*.5),b*.75,b,i()*.4))}const je=[7179077,8821066,5732159,12618302,5008197,12019772];let Rt=0;for(let D=0;D<900&&Rt<(n.quality==="low"?110:190);D+=1){const z=i()*xi,ne=nl(z)>.5?36+i()*60:8+Math.pow(i(),1.4)*85;if(Math.abs(Tn(z,Math.PI))<.85||!Z(z,ne<20?14:3))continue;const b=H(z,ne);if(wr(b.x/17+3,b.z/17)<.42)continue;Rt+=1;const V=.8+i()*.7;if(l.disc(b.x,b.z,(Rt%4===0?1.9:3.3)*V,.55),Rt%4===0){r.post("wood",.12,.17,1.4,b.x,b.y+.5,b.z,5914672,6),r.add("leaf",zu(2,.1,D,!1),4612676,He(b.x,b.y+3.7*V,b.z,i()*6,.85*V,3.4*V,.85*V));continue}const q=je[Math.floor(i()*je.length)];r.post("wood",.13*V,.22*V,2.6*V,b.x,b.y+1.1*V,b.z,6243892,6);for(let re=0;re<3;re+=1){const pe=re*2.1+D,I=re===0?0:.95*V;r.add("leaf",zu(re===0?2:1,.12,D+re*7,!1),q,He(b.x+Math.cos(pe)*I,b.y+(3.3-re*.5)*V,b.z+Math.sin(pe)*I,pe,(1.65-re*.3)*V,(1.35-re*.2)*V,(1.65-re*.3)*V))}}il(r,11,2.6,5061168,7032632,He(sr.x,0,sr.z,.2)),l.slab(sr.x,sr.z,4.4,9.6,.2,.6),r.build(t,e);const At=new oa(.78,1.06,1,1);At.setAttribute("aPaper",new cn(new Float32Array(4).fill(1),1));const tt=new Ui(new Float32Array(o.length*3),3);At.setAttribute("aGlow",tt);const ot=Up(n),jt=new $i(At,Zs({color:5530475,map:ot.map,bumpMap:ot.bump,bumpScale:.3,roughness:.22,metalness:.1}),o.length);o.forEach((D,z)=>jt.setMatrixAt(z,D.matrix)),jt.frustumCulled=!1,e.add(jt);let Pt=-99;const kt=[],Bt=[];Hs.forEach((D,z)=>{const W=new Zn;W.post("wood",.5,.42,.42,0,.08,0,z%2?13130300:4161402,14),W.post("stone",.52,.52,.08,0,.2,0,4868682,14),W.post("wood",.045,.06,1.9,0,1.2,0,xr,6),W.box("wood",.5,.05,.05,.22,2.1,0,xr);const ne=new tn;W.build(t,ne),ne.position.set(D.x,0,D.z),l.disc(D.x,D.z,1.1,.6),e.add(ne),kt.push({group:ne,x:D.x,z:D.z,turn:0}),Bt.push(a(D.x+.4,1.7,D.z)),s.hang(D.x+.4,2.12,D.z,1.15,Mn.buoys+z,z%2?16757596:16744261)}),[[.62,-7,.5,11882556],[.86,-6,1.1,4161402],[1.1,-8,.2,14861450],[1.72,-6,2,5074831],[-1.45,-8,.4,10318921],[-2.05,-7,2.4,11882556],[-.4,-9,1.2,15984850]].forEach(([D,z,W,ne],b)=>{const V=H(D,z),q=new Zn;il(q,b%3===2?6.4:4.4,b%3===2?1.05:.8,ne,14861450),b%3===2?(q.post("wood",.05,.08,6,0,3,.5,xr,7),q.bar("cloth",a(0,1.35,.4),a(0,1.45,-2.7),.15,15786694,8),q.bar("wood",a(0,1.2,.5),a(0,1.3,-2.9),.045,xr)):(q.box("wood",1.2,.07,.3,0,.42,.2,13212259),q.bar("wood",a(-.3,.45,-1.4),a(-.25,.5,1.4),.03,13805680));const re=new tn;q.build(t,re),re.position.set(V.x,0,V.z),re.rotation.y=W,l.slab(V.x,V.z,b%3===2?1.8:1.3,b%3===2?5.6:3.8,W,.6,.8),e.add(re),kt.push({group:re,x:V.x,z:V.z,turn:W})}),s.build(n,e);const Y=new Vt(.62,18,12);Y.setAttribute("aPaper",new cn(new Float32Array(Y.attributes.position.count).fill(1),1));const Ht=new Ui(new Float32Array(3),3);Y.setAttribute("aGlow",Ht);const at=new $i(Y,Zs({color:16182486,map:ot.map,bumpMap:ot.bump,bumpScale:.2,roughness:.2}),1);at.setMatrixAt(0,He(Qe.x,Qe.y,Qe.z)),at.frustumCulled=!1,e.add(at);const vt={uPower:{value:0},uColor:{value:new Le(1,.82,.5)}},Te=new mn(new Rn(.5,7,90,24,1,!0).translate(0,-45,0).rotateX(-Math.PI/2),new un({uniforms:vt,transparent:!0,depthWrite:!1,side:Jn,blending:Sl,vertexShader:"varying float vFar; varying vec3 vN; varying vec3 vV; void main() { vFar = position.z / 90.0; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -vec3(mv); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uPower; uniform vec3 uColor; varying float vFar; varying vec3 vN; varying vec3 vV; void main() { float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.2); float near = 1.0 - vFar; gl_FragColor = vec4(uColor * edge * near * near * uPower * 0.42, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));Te.position.copy(Qe),Te.rotation.order="YXZ",Te.frustumCulled=!1,e.add(Te);const xt=new Mm(t,{coat:3559534,hat:2502975,hatKind:"cap",size:1.05},3),Fe={x:Nt.x+Math.sin(Je+1.15)*1.85,z:Nt.z+Math.cos(Je+1.15)*1.85};xt.group.position.set(Fe.x,De+12.55,Fe.z),xt.group.rotation.y=Je,e.add(xt.group);const ze=nt.map((D,z)=>{const W=new gc(16756848,0,24,1.6),ne=Cr(D,0,-2);return W.position.set(ne.x,$t+2.6,ne.z),e.add(W),{light:W,group:z}}),R=H(se.angle,4),T=new gc(16756848,0,26,1.6);T.position.set(R.x,mi+3.4,R.z),e.add(T),ze.push({light:T,group:Mn.stalls});const Q=new gc(16756842,0,32,1.4);Q.position.set(B.x+F.ox*1.7,B.y-1.5,B.z+F.oz*1.7),e.add(Q),ze.push({light:Q,group:Mn.last});const fe={lit:!1,blinking:!1};let ue=0;const we=Cr(se,2.5,-.5);return{materials:t,lanterns:s,lastAt:B,lampAt:Qe,buoyAt:Bt,beacon:fe,chimneys:u,shade:l.texture,crateAt:a(we.x,$t+.02,we.z),reset(){s.dark(),fe.lit=!1,fe.blinking=!1,ue=0,Pt=-99;for(const D of ze)D.light.intensity=0},update(D,z,W,ne){s.update(D,z,ne);for(const re of ze){const pe=s.isLit(re.group)?Et(6,re.group===Mn.last?30:24,ne):0;re.light.intensity+=(pe-re.light.intensity)*Math.min(1,D*1.2)}Math.abs(W-Pt)>.5&&(Pt=W,o.forEach((re,pe)=>{const I=Dt(re.from,re.from+5,W)*(re.big?1:re.warm<.14?0:1)*Et(.55,1.25,ne)*(re.big?.85:.65+re.warm*.5);tt.setXYZ(pe,I*3,I*(1.55+re.warm*.3),I*(.55+re.warm*.3))}),tt.needsUpdate=!0);for(const re of kt){const pe=or(re.x,re.z,z);re.group.position.y=pe,re.group.rotation.set((or(re.x,re.z+1.5,z)-pe)*.5,re.turn+Math.sin(z*.13+re.x)*.06,(or(re.x+1.5,re.z,z)-pe)*.5)}const b=Math.max(0,Math.sin(z*3.4))*(Math.sin(z*.85)>-.3?1:0),V=fe.lit?1:fe.blinking?b*.75:0;ue+=(V-ue)*Math.min(1,D*(fe.lit?1.6:9));const q=ue*3.4;Ht.setXYZ(0,q,q*.82,q*.5),Ht.needsUpdate=!0,Te.visible=fe.lit,vt.uPower.value=fe.lit?ue*Et(.25,1,ne):0,Te.rotation.set(.03,z*.32,0),xt.pose(D,z,fe.blinking||fe.lit&&Math.sin(z*.35)>.6,0,!1)}}}const Vp=7.5,FC=40,OC=22,Ai=42,xc=7,Dy=4,xo=xc+Dy,Rs=4;function zC(){const e=[],t=[],i=[],r=[],s=new Le(16774108),o=new Le(15964838),a=new Le;for(let u=0;u<=6;u+=1){const c=u/6,d=Math.sin(Math.PI*Math.pow(Et(.09,1,c),.85))*.17;for(const h of[-1,0,1])e.push(h*d,c*.62,.05+.2*c*c-(h===0?0:.05*Math.sin(Math.PI*c))),t.push(.5+h*.3,c),a.copy(s).lerp(o,.12+c*c*.88),i.push(a.r,a.g,a.b)}for(let u=0;u<6;u+=1)for(let c=0;c<2;c+=1){const d=u*3+c;r.push(d,d+1,d+3,d+1,d+4,d+3)}const l=new Ut;return l.setAttribute("position",new Ke(e,3)),l.setAttribute("uv",new Ke(t,2)),l.setAttribute("color",new Ke(i,3)),l.setAttribute("aPaper",new Ke(new Array(e.length/3).fill(1),1)),l.setIndex(r),l.computeVertexNormals(),l}const lx=[16777215,16769720,16763348,16046591];class kC{constructor(e,t,i,r,s,o){this.sparks=r,this.onCaught=s,this.onOpen=o,this.plants=[],this.seen=[0,0,0,0],this.planted=0,this.petalGlow=new Ui(new Float32Array(Ai*xo*3),3),this.coreGlow=new Ui(new Float32Array(Ai*3),3),this.wait=0,this.washed=!1,this.matrix=new ut,this.at=new L,this.turn=new fi,this.lean=new ei(0,0,0,"YXZ"),this.size=new L,this.tint=new Le;const a=xm(e),l=zC();l.setAttribute("aGlow",this.petalGlow.setUsage(Bs)),this.petals=new $i(l,Zs({map:a.map,bumpMap:a.bump,bumpScale:.6,roughness:.7,vertexColors:!0,side:Jn}),Ai*xo);const u=es(new kl(1,20,.22,5.84).rotateX(-Math.PI/2),6131532,0);this.pads=new $i(u,i.leaf,Ai*Rs);const c=vm([es(new Rn(.06,.065,.2,8).translate(0,.14,0),16181970,.5),es(new Vt(.055,8,8).scale(1,2.1,1).translate(0,.36,0),16773312,1.6)],!1);c.setAttribute("aGlow",this.coreGlow.setUsage(Bs)),this.cores=new $i(c,Zs({map:a.map,bumpMap:a.bump,bumpScale:.2,roughness:.7,vertexColors:!0}),Ai);for(const d of[this.petals,this.pads,this.cores])d.frustumCulled=!1,d.castShadow=!1,d.receiveShadow=!0,t.add(d);this.wipe()}wipe(){this.matrix.makeScale(0,0,0);for(let e=0;e<Ai*xo;e+=1)this.petals.setMatrixAt(e,this.matrix),this.petals.setColorAt(e,this.tint.setHex(16777215));for(let e=0;e<Ai*Rs;e+=1)this.pads.setMatrixAt(e,this.matrix);for(let e=0;e<Ai;e+=1)this.cores.setMatrixAt(e,this.matrix)}make(e,t,i){const r={lily:i,x:e,z:t,ox:0,oz:0,grown:0,shown:0,turn:Math.random()*6.28,tint:Math.floor(Math.random()*lx.length),caught:-1,opened:!1,jetty:-1,flare:0};return this.plants.length<Ai&&this.plants.push(r),r}reset(){this.plants.length=0,this.seen.fill(0),this.planted=0,this.wait=0,this.washed=!1,this.wipe(),this.make(45,25,!1),this.make(22,41,!1);for(let e=0;e<5;e+=1)this.drop(!1)}get pods(){return this.plants.filter(e=>!e.lily&&e.caught<0)}get lights(){return this.plants.filter(e=>e.lily)}get full(){return this.plants.length>=Ai}nearest(e,t){let i=null;for(const r of this.plants){if(r.lily||r.caught>=0)continue;const s=Math.hypot(r.x-e,r.z-t);(!i||s<i.away)&&(i={pod:r,away:s})}return i}net(e,t){const i=this.nearest(e,t);return!i||i.away>Vp?null:(i.pod.caught=0,i.pod)}room(e,t){if(kn(e,t)>-1.1)return!1;for(const i of nt)if(Math.hypot(e-i.bx,t-i.bz)<5)return!1;for(const i of Hs)if(Math.hypot(e-i.x,t-i.z)<2.6)return!1;return this.plants.every(i=>!i.lily||Math.hypot(i.x-e,i.z-t)>4)}plant(e,t){if(this.full){const s=this.plants.findIndex(o=>!o.lily);s>=0&&this.plants.splice(s,1)}const i=this.make(e,t,!0);i.shown=.35,i.flare=1;let r=FC;return nt.forEach((s,o)=>{const a=Math.hypot(e-s.x,t-s.z);a<r&&(r=a,i.jetty=o)}),this.planted+=1,i}ring(e,t){for(const i of this.plants)Math.hypot(i.x-e,i.z-t)<50&&(i.flare=1)}drop(e){if(!(this.plants.length>=Ai-8))for(let t=0;t<24;t+=1){const i=e?-.35-Math.random()*2:Math.random()*6.28,r=e?42+Math.random()*14:14+Math.random()*40,s=Math.cos(i)*r,o=Math.sin(i)*r;if(!(!this.room(s,o)||this.pods.some(a=>Math.hypot(a.x-s,a.z-o)<9))){this.make(s,o,!1);return}}}update(e,t,i){i.rain>.6&&(this.washed=!0),this.wait-=e,i.more&&this.wait<=0&&(this.wait=this.washed?2.5:4,this.pods.length<(this.washed?13:7)&&this.drop(this.washed&&Math.random()<.75)),this.seen.fill(0);for(let r=this.plants.length-1;r>=0;r-=1){const s=this.plants[r];if(s.shown+=(1-s.shown)*Math.min(1,e*(s.lily?5:1.2)),s.flare=Math.max(0,s.flare-e*.55),s.lily)s.grown=Math.min(1,s.grown+e/OC*(1+i.rain)),s.grown>=1&&!s.opened&&(s.opened=!0,s.flare=1,this.onOpen(s)),s.opened&&s.jetty>=0&&(this.seen[s.jetty]+=1);else if(s.caught>=0){if(s.caught+=e/.6,s.caught>=1){this.plants.splice(r,1),this.onCaught();continue}}else{const o=Math.hypot(s.x,s.z);s.x+=(Math.sin(t*.07+s.turn)*.22-(o>50?s.x/o:0)*.3)*e,s.z+=(Math.cos(t*.06+s.turn*1.7)*.22-(o>50?s.z/o:0)*.3)*e}if(s.caught<0){const o=s.x+s.ox-i.x,a=s.z+s.oz-i.z,l=Math.hypot(o,a),u=s.lily?3:2.1;l<u&&l>.01?(s.ox+=o/l*(u-l)*Math.min(1,e*6),s.oz+=a/l*(u-l)*Math.min(1,e*6)):(s.ox*=Math.exp(-e*.25),s.oz*=Math.exp(-e*.25))}s.opened&&i.night>.35&&Math.random()<e*.9&&this.sparks.emit({x:s.x+(Math.random()-.5)*2.4,y:.4+Math.random()*1.1,z:s.z+(Math.random()-.5)*2.4,vx:(Math.random()-.5)*.5,vy:.16,vz:(Math.random()-.5)*.5,life:3,size:.14,r:1.2,g:1.5,b:.45})}this.draw(t,i)}draw(e,t){const{matrix:i,at:r,turn:s,lean:o,size:a}=this;for(let l=0;l<Ai;l+=1){const u=this.plants[l],c=l*xo;if(!u){i.makeScale(0,0,0);for(let S=0;S<xo;S+=1)this.petals.setMatrixAt(c+S,i);for(let S=0;S<Rs;S+=1)this.pads.setMatrixAt(l*Rs+S,i);this.cores.setMatrixAt(l,i);continue}let d=u.x+u.ox,h=u.z+u.oz,p=.05+Math.max(0,or(d,h,e))*.35,g=u.shown;if(u.caught>=0){const S=u.caught;d=Et(d,t.basket.x,S),h=Et(h,t.basket.z,S),p=Et(p,t.basket.y,S)+Math.sin(Math.PI*S)*1.9,g*=Et(1,.4,S)}const M=Dt(0,1,u.grown),v=Math.sin(e*.8+u.turn)*.03,f=u.lily?Et(.14,Et(.72,1,t.dusk),M)+v:.03,m=u.lily?Et(.8,1.75,M):.95,_=u.lily?Et(.35,1.05,M)*Et(.3,1,t.dusk)*Et(.9,1.25,t.night)*(.93+.07*Math.sin(e*5.7+u.turn*3))+u.flare*.6:(t.shine?.62:.12)*(.25+.75*t.dusk)*(.8+.2*Math.sin(e*1.6+u.turn));this.tint.setHex(lx[u.tint]);for(let S=0;S<xo;S+=1){const x=S<xc,w=x?S/xc*6.283:(S-xc)/Dy*6.283+.5;o.set((x?1.22:.7)*f,u.turn+w,0),a.setScalar(g*m*(x?1:.78)),this.petals.setMatrixAt(c+S,i.compose(r.set(d,p,h),s.setFromEuler(o),a)),this.petals.setColorAt(c+S,this.tint);const P=_*(x?.85:1.15);this.petalGlow.setXYZ(c+S,P*1.35,P*.66,P*.38)}const y=u.lily?Rs:1;for(let S=0;S<Rs;S+=1){const x=u.turn+S*1.9,w=u.lily?Dt(S*.16,.4+S*.2,u.grown+.12):1,P=u.lily?1.15*w:.15;a.setScalar(S<y&&u.caught<0?g*(u.lily?.75+S%2*.35:.5)*w:0),this.pads.setMatrixAt(l*Rs+S,i.compose(r.set(d+Math.cos(x)*P,.035+S*.008+p*.3,h+Math.sin(x)*P),s.setFromEuler(o.set(0,x*2.3,0)),a))}a.setScalar(u.lily?g*1.35:0),this.cores.setMatrixAt(l,i.compose(r.set(d,p+.02,h),s.identity(),a));const E=Wt(.8+u.flare,0,2)*(.9+.1*Math.sin(e*9+u.turn));this.coreGlow.setXYZ(l,2.6*E,1.35*E,.45*E)}for(const l of[this.petals,this.pads,this.cores])l.instanceMatrix.needsUpdate=!0;this.petals.instanceColor&&(this.petals.instanceColor.needsUpdate=!0),this.petalGlow.needsUpdate=!0,this.coreGlow.needsUpdate=!0}}const BC=`
attribute vec3 aFrom; attribute vec4 aKind;
uniform float uTime; uniform float uMist; uniform float uFlow; uniform vec3 uFerry;
varying vec2 vUv; varying float vShow; varying float vSeed; varying float vLow;
void main() {
  vUv = uv; vSeed = aKind.y; vLow = aKind.x;
  vec3 at = aFrom;
  vec2 wide;
  float t = fract(uTime * aKind.z * uFlow + aKind.y);
  if (aKind.x < 0.5) {
    // A puff leaves the chimney, leans with the wind and spreads.
    at += vec3(-3.2 * t * t - 1.1 * t, 5.4 * t, sin(aKind.y * 40.0 + t * 4.0) * 0.55 * t);
    wide = vec2(0.4 + 2.5 * t) * aKind.w;
    vShow = smoothstep(0.0, 0.12, t) * (1.0 - t) * 0.5;
  } else {
    // A bank of mist crosses the water, thin where it starts and ends.
    at += vec3(-34.0 * (t - 0.5), 0.0, 9.0 * sin(t * 3.0 + aKind.y * 20.0));
    wide = vec2(17.0, 2.5) * aKind.w;
    vShow = sin(3.1416 * t) * uMist * 0.46;
  }
  vec4 mv = viewMatrix * vec4(at, 1.0);
  // Thins out round the ferry and before the eye, so it never covers the view.
  vShow *= smoothstep(5.0, 17.0, -mv.z) * mix(1.0, smoothstep(5.0, 13.0, distance(at.xz, uFerry.xz)), aKind.x);
  mv.xy += position.xy * wide;
  gl_Position = vShow < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`,HC=`
uniform sampler2D uNoise; uniform float uTime; uniform vec3 uTint;
varying vec2 vUv; varying float vShow; varying float vSeed; varying float vLow;
void main() {
  vec2 c = vUv * 2.0 - 1.0;
  float n = texture2D(uNoise, vUv * mix(vec2(0.55), vec2(0.9, 0.22), vLow) + vec2(vSeed * 7.0 + uTime * 0.012, vSeed * 3.0 - uTime * 0.01)).b;
  float body = smoothstep(1.0, 0.1, length(c) + (n - 0.5) * 0.9);
  gl_FragColor = vec4(uTint, clamp(body * vShow * (0.45 + n), 0.0, 0.7));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function GC(n,e,t,i){const r=n.quality==="low",s=[],o=[],a=r?4:7;i.forEach((p,g)=>{for(let M=0;M<a;M+=1)s.push(p.x,p.y,p.z),o.push(0,(M+g*.37%1)/a,.085+g%3*.012,.85+g%4*.12)});const l=r?16:34;for(let p=0;p<l;p+=1){const g=p*2.39996,M=12+Math.sqrt((p+.5)/l)*56,v=Math.cos(g)*M,f=Math.sin(g)*M;kn(v,f)>-.6||(s.push(v,.9+p%3*.35,f),o.push(1,p*.618%1,.012+p%5*.002,.7+p%4*.2))}const u=new oa(2,2),c=new lE;c.setIndex(u.index),c.setAttribute("position",u.attributes.position),c.setAttribute("uv",u.attributes.uv),c.setAttribute("aFrom",new Ui(new Float32Array(s),3)),c.setAttribute("aKind",new Ui(new Float32Array(o),4)),c.instanceCount=s.length/3;const d={uTime:{value:0},uMist:{value:0},uFlow:{value:1},uFerry:{value:new L},uNoise:{value:t},uTint:{value:new Le}},h=new mn(c,new un({uniforms:d,vertexShader:BC,fragmentShader:HC,transparent:!0,depthWrite:!1}));return h.frustumCulled=!1,h.renderOrder=4,e.add(h),{update(p,g,M,v,f){d.uTime.value=p,d.uMist.value=g,d.uFlow.value=n.reducedMotion?.5:1,d.uFerry.value.set(v,0,f),d.uTint.value.copy(M.haze).lerp(M.horizon,.35).multiplyScalar(1.12)}}}const Bo="#f6ead2",VC="#1a1626",Dl="#ffb35c",Ff="rgba(16, 20, 38, 0.8)",Wp="rgba(16, 20, 38, 0.7)",jc={land:Dl,wave:Bo,crate:"#ff9a3c",bell:"#f0c25a",lantern:"#ff8f52",watch:"#b9c8ff",pod:"#c4e39a",lily:"#ffb9c0"},wm='ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',_c=`600 13px ${wm}`,Of=`400 13px ${wm}`,WC=`600 15px ${wm}`,_o=new L,Fs=[];function XC(n){const e=n.width;n.width=e}function Xp(n,e,t,i){if(n.fillStyle=jc[e],n.strokeStyle=jc[e],n.lineWidth=2,n.lineCap="round",n.beginPath(),e==="wave")n.arc(t-1,i-4.5,2.4,0,6.3),n.fill(),n.beginPath(),n.moveTo(t-1,i-.5),n.lineTo(t-1,i+6),n.moveTo(t-1,i+.6),n.lineTo(t+4.6,i-5),n.moveTo(t-1,i+.6),n.lineTo(t-5,i+3),n.stroke();else if(e==="crate")n.arc(t,i+1,4.8,0,6.3),n.fill(),n.beginPath(),n.moveTo(t,i-4),n.quadraticCurveTo(t+1,i-7,t+4,i-6.4),n.stroke();else if(e==="bell")n.moveTo(t-5.5,i+3.5),n.quadraticCurveTo(t-3.2,i+1,t-3.2,i-2),n.quadraticCurveTo(t,i-9,t+3.2,i-2),n.quadraticCurveTo(t+3.2,i+1,t+5.5,i+3.5),n.closePath(),n.fill(),n.beginPath(),n.arc(t,i+5.4,1.6,0,6.3),n.fill();else if(e==="watch"){for(let r=0;r<8;r+=1){const s=r/8*6.283;n.moveTo(t+Math.cos(s)*2.6,i+Math.sin(s)*2.6),n.lineTo(t+Math.cos(s)*6.4,i+Math.sin(s)*6.4)}n.stroke()}else if(e==="pod")n.moveTo(t,i-7),n.quadraticCurveTo(t+6,i-1,t,i+3.4),n.quadraticCurveTo(t-6,i-1,t,i-7),n.fill(),n.beginPath(),n.moveTo(t-6,i+5.6),n.lineTo(t+6,i+5.6),n.stroke();else if(e==="lily"){for(const r of[-1,0,1])n.moveTo(t,i+5),n.quadraticCurveTo(t+r*6-3,i-1,t+r*6.4,i-5.4+Math.abs(r)*2.6),n.quadraticCurveTo(t+r*6+3,i,t,i+5);n.fill()}else e==="lantern"?(n.ellipse(t,i,4.6,5.4,0,0,6.3),n.fill(),n.fillRect(t-2.4,i-7.4,4.8,1.8),n.fillRect(t-2.4,i+5.6,4.8,1.8)):(n.moveTo(t,i-6),n.lineTo(t,i+2.4),n.moveTo(t-3.6,i-1),n.lineTo(t,i+2.6),n.lineTo(t+3.6,i-1),n.moveTo(t-5.4,i+6),n.lineTo(t+5.4,i+6),n.stroke())}const zf=(n,e,t,i)=>Fs.every(r=>t<r.l||n>r.r||i<r.t||e>r.b);function ux(n,e,t){n.strokeStyle=Dl,n.lineWidth=2.25,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(e-5,t+.5),n.lineTo(e-1.6,t+4),n.lineTo(e+5,t-4),n.stroke()}const Wu=n=>n.closed||(n.need===1?"":`${n.have} / ${n.need}${n.timed?" s":""}`);function YC(n,e){n.fillStyle=Wp;const t=(o,a,l,u,c)=>{n.beginPath(),n.roundRect(o,a,l-o,u-a,c),n.fill()},{objective:i,meters:r,counters:s}=e;if(i&&t(i.left-8,i.top-6,i.right+12,i.bottom+6,10),e.shape==="upright"){r&&s&&t(0,r.top-8,e.width,e.height,0);return}r&&t(r.left-10,r.top-7,r.right+10,r.bottom+9,10),s&&t(s.left-12,s.top-6,s.right+10,s.bottom+6,10)}function qC(n,e,t){var v;const{free:i}=e,r=e.shape==="wide"&&i.bottom-i.top>250,s=Math.max(i.left+6,(((v=e.objective)==null?void 0:v.left)??20)-8),o=i.top+14;n.textAlign="left";const a=t.filter(f=>f.have>=f.need).length;if(r){const m=38+t.length*23;return n.fillStyle=Wp,n.beginPath(),n.roundRect(s,o,238,m,12),n.fill(),n.font=_c,n.fillStyle=Bo,n.fillText("Small aims for today",s+14,o+18),n.textAlign="right",n.fillText(`${a} / ${t.length}`,s+238-14,o+18),t.forEach((_,y)=>{const E=o+41+y*23,S=Math.max(0,1-_.since/3);S>0&&(n.globalAlpha=S*.4,n.fillStyle=Dl,n.beginPath(),n.roundRect(s+5,E-11,228,22,8),n.fill(),n.globalAlpha=1),Xp(n,_.glyph,s+22,E),n.font=Of,n.fillStyle=Bo,n.textAlign="left",n.fillText(_.label,s+38,E+.5),_.have>=_.need?ux(n,s+238-20,E):(n.textAlign="right",n.fillText(Wu(_),s+238-14,E+.5))}),Fs.push({l:s-4,t:o-4,r:s+238+4,b:o+m+4}),i.top}const l=i.right-s-12,u=t.map(f=>{n.font=Of;const m=n.measureText(f.label).width;return n.font=_c,20+m+(f.have>=f.need?19:Wu(f)?n.measureText(Wu(f)).width+7:0)}),c=[];let d=0,h=0,p=0;for(const f of u)d>0&&d+f>l-18&&(d=0,h+=21),c.push({x:d,y:h}),p=Math.max(p,d+f),d+=f+13;const g=p+18,M=h+29;return n.fillStyle=Wp,n.beginPath(),n.roundRect(s,o,g,M,12),n.fill(),t.forEach((f,m)=>{const _=s+8+c[m].x,y=o+14.5+c[m].y,E=Math.max(0,1-f.since/3);E>0&&(n.globalAlpha=E*.4,n.fillStyle=Dl,n.beginPath(),n.roundRect(_-4,y-10.5,u[m]+8,21,8),n.fill(),n.globalAlpha=1),Xp(n,f.glyph,_+8,y-.5),n.fillStyle=Bo,n.textAlign="left",n.font=Of,n.fillText(f.label,_+20,y),n.textAlign="right",n.font=_c,f.have>=f.need?ux(n,_+u[m]-6,y-.5):n.fillText(Wu(f),_+u[m],y)}),Fs.push({l:s-4,t:o-4,r:s+g+4,b:o+M+4}),o+M-2}function $C(n,e,t,i,r,s,o){const a=n.getContext("2d");if(!a)return;a.clearRect(0,0,n.width,n.height);const{width:l,height:u,free:c}=e,d=e.shape==="wide"?34:28,h=c.left+d,p=c.right-d;Fs.length=0,a.textBaseline="middle",YC(a,e);const g=qC(a,e,o)+22,M=c.bottom-24;if(!(p-h<60||M-g<30)){if(r){a.font=WC;const v=a.measureText(r).width,f=s?Math.max(26,a.measureText(s).width+16):0,m=Math.min(c.right-c.left-16,v+(s?f+32:32)),_=(c.left+c.right)/2,y=M-2,E=_-m/2;a.fillStyle=Ff,a.beginPath(),a.roundRect(E,y-19,m,38,19),a.fill(),s&&(a.fillStyle=Dl,a.beginPath(),a.roundRect(E+7,y-12,f,24,12),a.fill(),a.fillStyle=VC,a.textAlign="center",a.fillText(s,E+7+f/2,y+1)),a.fillStyle=Bo,a.textAlign="left",a.fillText(r,E+16+(s?f:0),y+1,m-f-28),Fs.push({l:E-6,t:y-25,r:E+m+6,b:y+25})}for(const v of[...i].sort((f,m)=>Number(m.main)-Number(f.main))){_o.set(v.x,v.y,v.z).applyMatrix4(t.matrixWorldInverse);const f=Math.hypot(v.x-t.position.x,v.z-t.position.z);let m=_o.x>=0?p+99:h-99,_=(g+M)/2;_o.z<-.1&&(_o.applyMatrix4(t.projectionMatrix),m=(_o.x*.5+.5)*l,_=(-_o.y*.5+.5)*u);const y=m<h||m>p,E=Math.max(h,Math.min(p,m));let S=Math.max(g,Math.min(M,_));const x=S<(g+M)/2?34:-34;for(let w=0;w<6&&!zf(E-16,S-16,E+16,S+16);w+=1)S+=x;if(!(S<g||S>M||!zf(E-16,S-16,E+16,S+16))){if(Fs.push({l:E-16,t:S-16,r:E+16,b:S+16}),a.globalAlpha=v.main?1:.88,a.fillStyle=Ff,a.beginPath(),a.arc(E,S,14,0,6.3),a.fill(),a.strokeStyle=jc[v.kind],a.lineWidth=v.main?2.5:1.25,a.stroke(),Xp(a,v.kind,E,S),y){const w=m<h?-1:1;a.fillStyle=jc[v.kind],a.beginPath(),a.moveTo(E+w*24,S),a.lineTo(E+w*17.5,S-5.5),a.lineTo(E+w*17.5,S+5.5),a.closePath(),a.fill()}if(v.main||!y&&f<75){a.font=_c;const w=a.measureText(v.label).width+18;let P=y?m<h?E+21:E-21-w:E-w/2,C=y?S-12:S-43;C<c.top+4&&(C=S+19),P=Math.max(c.left+8,Math.min(c.right-8-w,P)),zf(P,C,P+w,C+24)&&(Fs.push({l:P,t:C,r:P+w,b:C+24}),a.fillStyle=Ff,a.beginPath(),a.roundRect(P,C,w,24,12),a.fill(),a.fillStyle=Bo,a.textAlign="center",a.fillText(v.label,P+w/2,C+12.5))}a.globalAlpha=1}}}}const KC=[{name:"Ines",looks:{coat:13129279,hat:15785144,hatKind:"scarf",size:1},hello:"No hurry. I like the long way round.",thanks:"Smoothest crossing all week."},{name:"Old Tomas",looks:{coat:5069674,hat:2896960,hatKind:"cap",size:1.04},hello:"I fished this bay for forty years.",thanks:"Mind the swell, pilot. Good evening."},{name:"Wren",looks:{coat:14853690,hat:11882556,hatKind:"cap",size:.76},hello:"Will you ring the bell? Please?",thanks:"I counted nine gulls!"},{name:"Mrs. Okafor",looks:{coat:6127446,hat:14129726,hatKind:"scarf",size:.98},hello:"I have a lantern to hang before dark.",thanks:"There. Now the jetty looks awake."},{name:"Bashir",looks:{coat:4156298,hat:14267756,hatKind:"straw",size:1.06},hello:"My sister is saving me a cup of tea.",thanks:"I needed that. The water, I mean."},{name:"Lotte",looks:{coat:10115971,hat:15984850,hatKind:"cap",size:.94},hello:"Look at the colour of the water.",thanks:"I will draw this when I am home."},{name:"Captain Reyes",looks:{coat:2502975,hat:15984850,hatKind:"cap",size:1.08},hello:"Retired. I only ride now.",thanks:"Fine handling. I would have hired you."},{name:"June",looks:{coat:7316384,hat:13129279,hatKind:"scarf",size:.8},hello:"The fireworks are tonight, you know.",thanks:"See you at the fireworks!"},{name:"Piet",looks:{coat:9071176,hat:14267756,hatKind:"straw",size:1.1},hello:"I can hear your bell from my bench.",thanks:"That was the best part of my day."}],kf=new L(0,1,0);class ZC{constructor(e,t,i,r,s){this.onBoard=i,this.onLand=r,this.onDrawn=s,this.first=null,this.next=0,this.wait=0,this.lastTo=-1,this.spot=new L,this.seat=new L,this.turn=new fi,this.gap=0,this.riders=KC.map((o,a)=>{const l=new Mm(t,o.looks,a*2+1);return l.group.visible=!1,e.add(l.group),{trait:o,person:l,where:"away",from:0,to:0,seat:-1,t:0,stand:0,start:new L,drawn:!1}})}reset(){for(const e of this.riders)e.where="away",e.person.group.visible=!1,e.seat=-1;this.next=0,this.wait=14,this.gap=0,this.first=this.bring(0,1,!0),this.first&&(this.first.t=.8)}call(e){if(this.riders.some(i=>i.from===e&&(i.where==="waiting"||i.where==="arriving"))||this.waiting.length>3)return!1;const t=[0,1,2,3].filter(i=>i!==e&&i!==this.lastTo);return this.wait=Math.max(this.wait,7),this.bring(e,t[Math.floor(Math.random()*t.length)],!1)!==null}get aboard(){return this.riders.filter(e=>e.where==="aboard"||e.where==="boarding")}get waiting(){return this.riders.filter(e=>e.where==="waiting"||e.where==="arriving")}get walking(){return this.riders.filter(e=>e.where==="arriving"||e.where==="leaving")}get crossing(){return this.riders.some(e=>e.where==="boarding"||e.where==="landing")}hasBusiness(e){return this.riders.some(t=>t.where==="waiting"&&t.from===e&&this.freeSeat()>=0||t.where==="aboard"&&t.to===e)}freeSeat(){for(let e=0;e<rx.length;e+=1)if(!this.riders.some(t=>t.seat===e))return e;return-1}bring(e,t,i){for(let r=0;r<this.riders.length;r+=1){const s=this.riders[(this.next+r)%this.riders.length];if(s.where==="away")return this.next=(this.next+r+1)%this.riders.length,s.from=e,s.to=t,this.lastTo=t,s.where=i?"waiting":"arriving",s.t=i?0:-(nt[e].walk+1),s.stand=(Math.random()-.5)*3.4,s.person.group.visible=!0,s.drawn=!1,s}return null}update(e,t,i,r,s){const{more:o,near:a,lights:l}=s,u=[0,1,2,3].filter(c=>l[c]>0);if(this.wait-=e,this.gap-=e,o&&this.wait<=0&&this.waiting.length<(u.length>0?3:2)){this.wait=u.length>0?5:9;const c=[0,1,2,3].filter(d=>d!==a&&!this.riders.some(h=>h.from===d&&(h.where==="waiting"||h.where==="arriving")||h.to===d&&h.where==="leaving"));if(c.length>0){const d=c.filter(v=>u.includes(v)),h=d.length>0&&Math.random()<.75,p=h?d[Math.floor(Math.random()*d.length)]:c[Math.floor(Math.random()*c.length)],g=[0,1,2,3].filter(v=>v!==p&&v!==this.lastTo),M=this.bring(p,g[Math.floor(Math.random()*g.length)],!1);M&&h&&(M.drawn=!0,this.onDrawn(M))}}for(const c of this.riders)this.step(c,e,t,i,r),c.where!=="away"&&c.person.shelter(e,s.rain>.3)}step(e,t,i,r,s){const o=e.person.group;if(e.where==="away")return;if(e.where==="arriving"||e.where==="leaving"){const c=e.where==="arriving",d=nt[c?e.from:e.to];e.t+=t*1.9*(c?1:-1);const h=Math.min(.6,e.t),p=Cr(d,e.stand*Math.max(0,Math.min(1,(h+1.6)/2.2)),h);o.position.set(p.x,$t,p.z),o.quaternion.setFromAxisAngle(kf,d.turn+(c?0:Math.PI)),e.person.pose(t,i+e.stand,!1,1,!1),c&&e.t>=.6&&(e.where="waiting",e.t=0),!c&&e.t<-(d.walk+1)&&(e.where="away",o.visible=!1);return}if(e.where==="waiting"){const c=nt[e.from];e.t+=t;const d=Cr(c,e.stand,.6);o.position.set(d.x,$t,d.z);const h=Math.atan2(r.x-d.x,r.z-d.z);o.quaternion.setFromAxisAngle(kf,c.turn+Math.max(-1.1,Math.min(1.1,Tn(h,c.turn))));const p=Math.hypot(r.x-d.x,r.z-d.z);e.person.pose(t,i+e.stand,s!==e.from&&(p<46||Math.sin(i*.7+e.stand*3)>-.1),0,!1);const g=this.freeSeat();s===e.from&&g>=0&&this.gap<=0&&e.t>1.4&&(this.gap=.8,e.seat=g,e.where="boarding",e.t=0,e.start.copy(o.position));return}const a=rx[Math.max(0,e.seat)];if(r.toWorld(this.seat.set(a.x,Ny,a.z)),this.turn.setFromAxisAngle(kf,r.heading+a.turn),e.where==="boarding"){e.t+=t/1.1;const c=Math.min(1,e.t);o.position.lerpVectors(e.start,this.seat,c),o.position.y=Et(e.start.y,this.seat.y,c*c)+Math.sin(Math.PI*c)*.4,o.quaternion.slerp(this.turn,Math.min(1,t*4)),e.person.pose(t,i,!1,1-c,!1),c>=1&&(e.where="aboard",e.t=0,this.onBoard(e));return}if(e.where==="aboard"){e.t+=t,o.position.copy(this.seat),o.quaternion.copy(this.turn),e.person.pose(t,i+e.seat,Math.sin(i*.31+e.seat*2)>.985,0,!0),s===e.to&&this.gap<=0&&e.t>.6&&(this.gap=.8,e.where="landing",e.t=0);return}e.t+=t/1.1;const l=Math.min(1,e.t),u=Cr(nt[e.to],e.stand,.6);this.spot.set(u.x,$t,u.z),o.position.lerpVectors(this.seat,this.spot,l),o.position.y=Et(this.seat.y,$t,Math.min(1,l*1.6))+Math.sin(Math.PI*l)*.35,e.person.pose(t,i,!1,1-l,!1),l>=1&&(e.where="leaving",e.seat=-1,e.t=.6,this.onLand(e))}}const yc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class la{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const JC=new mm(-1,1,1,-1,0,1);class QC extends Ut{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}}const jC=new QC;class Em{constructor(e){this._mesh=new mn(jC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,JC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Iy extends la{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof un?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ll.clone(e.uniforms),this.material=new un({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Em(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class cx extends la{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class eR extends la{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class tR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ee);this._width=i.width,this._height=i.height,t=new Gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Iy(yc),this.copyPass.material.blending=ks,this.timer=new cE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}cx!==void 0&&(o instanceof cx?i=!0:o instanceof eR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Xu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class nR extends la{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ll.clone(Xu.uniforms),this.material=new dy({name:Xu.name,uniforms:this.uniforms,vertexShader:Xu.vertexShader,fragmentShader:Xu.fragmentShader}),this._fsQuad=new Em(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},yt.getTransfer(this._outputColorSpace)===Lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===W0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===X0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Y0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===K0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===q0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class iR extends la{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Le}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const rR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ea extends la{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new Le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Gn(s,o,{type:Bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new Gn(s,o,{type:Bn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Gn(s,o,{type:Bn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=rR;this.highPassUniforms=Ll.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new un({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ee(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ll.clone(yc.uniforms),this.blendMaterial=new un({uniforms:this.copyUniforms,vertexShader:yc.vertexShader,fragmentShader:yc.fragmentShader,premultipliedAlpha:!0,blending:Sl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Le,this._oldClearAlpha=1,this._basic=new _h,this._fsQuad=new Em(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ee(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ea.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ea.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new un({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new un({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ea.BlurDirectionX=new Ee(1,0);ea.BlurDirectionY=new Ee(0,1);const sR=()=>new Iy(new un({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
uniform sampler2D tDiffuse;
varying vec2 vUv;
float safe(float v) { return isnan(v) ? 0.0 : clamp(v, 0.0, 24.0); }
void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  vec3 k = vec3(safe(c.r), safe(c.g), safe(c.b));
  vec2 q = vUv - 0.5;
  k *= 1.0 - 0.52 * smoothstep(0.16, 0.62, dot(q, q) * 1.25);
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  k += k * grain * 0.035 + grain * 0.0012;
  gl_FragColor = vec4(max(k, 0.0), 1.0);
}`}));function oR(n,e,t,i){let r=null,s=1,o="",a="";const l=new Ee,u=d=>{const h=d/s;return h*s<d?h*(1+Number.EPSILON):h},c=()=>{if(r){for(const d of r.passes)d.dispose();r.dispose(),r=null}};return d=>{if(i.mirror(d,t),n.quality==="low"){c(),d.render(e,t);return}d.getDrawingBufferSize(l),(!r||o!==n.quality)&&(c(),o=n.quality,s=d.getPixelRatio(),a="",r=new tR(d,new Gn(l.x,l.y,{type:Bn,samples:n.quality==="high"?4:0})),r.addPass(new iR(e,t)),r.addPass(sR()),r.addPass(new ea(new Ee(l.x/2,l.y/2),.42,.65,1)),r.addPass(new nR));const h=`${l.x}x${l.y}`;h!==a&&(a=h,r.setSize(u(l.x),u(l.y))),r.render()}}const aR=`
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
}`,lR=`
uniform float uRain; uniform vec3 uTint;
varying float vFade;
void main() {
  gl_FragColor = vec4(uTint, uRain * 0.34 * vFade);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function uR(n,e){const i=new Float32Array(9e3),r=new Float32Array(1500*2);for(let l=0;l<1500;l+=1){for(let u=0;u<3;u+=1){const c=Math.random();i[l*6+u]=c,i[l*6+3+u]=c}r[l*2+1]=1}const s=new Ut;s.setAttribute("position",new cn(i,3)),s.setAttribute("aEnd",new cn(r,1));const o={uTime:{value:0},uEye:{value:new L},uRain:{value:0},uTint:{value:new Le}},a=new y2(s,new un({uniforms:o,vertexShader:aR,fragmentShader:lR,transparent:!0,depthWrite:!1}));return a.frustumCulled=!1,a.renderOrder=6,e.add(a),{update(l,u,c,d){if(a.visible=u>.01,!a.visible)return;const h=(n.quality==="low"?.35:n.quality==="medium"?.7:1)*(n.reducedMotion?.4:1);s.setDrawRange(0,Math.floor(1500*h)*2),o.uTime.value=l,o.uEye.value.copy(c),o.uRain.value=u,o.uTint.value.copy(d).lerp(cR,.55)}}}const cR=new Le(1,1,1);function hR(n){const e=Ms(303),t=[],i=[],r=[],s=[];for(let a=0;a<n;a+=1){const l=a/n*xi+e(),u=.05+e()*.17,c=.6+e()*.4,d=.1+e()*.3,h=.028+e()*.02,p=Math.cos(l),g=Math.sin(l),M=(f,m)=>{const _=u+d*f*f,y=h*(1-f*.92)*m;return[p*_-g*y,c*f,g*_+p*y]},v=(f,m)=>{for(const[_,y]of[[f,-1],[f,1],[m,1],[f,-1],[m,1],[m,-1]]){t.push(...M(_,y)),i.push(p*.45,.9,g*.45),r.push(.3+y*.1+a*.13,_*.6);const E=.38+_*.62;s.push(E,E,E*.92)}};v(0,.5),v(.5,1)}const o=new Ut;return o.setAttribute("position",new Ke(t,3)),o.setAttribute("normal",new Ke(i,3)),o.setAttribute("uv",new Ke(r,2)),o.setAttribute("color",new Ke(s,3)),o}function fR(n,e){const t=Ms(808),i=n.quality==="low"?420:1300,r=Cy(n),s=Fp(_m({map:r.map,bumpMap:r.bump,bumpScale:.6,roughness:.86,vertexColors:!0,side:Jn}),0,1,.16),o=new $i(hR(9),s,i),a=new ut,l=new L,u=new fi,c=new L(0,1,0),d=new L,h=new Le,p=[9411658,8163142,11573845,7309898,10849356];let g=0;for(let M=0;M<9e3&&g<i;M+=1){const v=t()*xi;if(nl(v)>.05||Math.abs(Tn(v,Math.PI))<.42)continue;const f=M%5<2,m=f?-2.6+t()*3.4:3.5+Math.pow(t(),1.6)*17,_=gs(v)+m,y=Math.cos(v)*_,E=Math.sin(v)*_;if(wr(y/6+70,E/6)<(f?.56:.44)||nt.some(w=>Math.abs(Tn(v,w.angle))*78<(f?5:3.4))||Math.hypot(y-Nt.x,E-Nt.z)<8)continue;const S=f?1.35+t()*.95:.4+t()*.45,x=f?.95+t()*.5:.85+t()*.7;a.compose(l.set(y,kn(y,E)-.06,E),u.setFromAxisAngle(c,t()*xi),d.set(x,S,x)),o.setMatrixAt(g,a),o.setColorAt(g,h.setHex(p[Math.floor(t()*p.length)]).multiplyScalar(f?1.05:1.25)),g+=1}o.count=g,o.receiveShadow=!0,o.computeBoundingSphere(),e.add(o)}const bi=125,Yp=205,Ye=n=>new Le(n),Yu=[{at:-60,zenith:Ye(4165584),horizon:Ye(14280420),glow:Ye(16769704),sun:Ye(16773328),haze:Ye(13622488),above:Ye(12770544),below:Ye(10129512),deep:Ye(1534584),shallow:Ye(7652528),sunPower:3.5,ambient:1.2},{at:0,zenith:Ye(5080765),horizon:Ye(15913892),glow:Ye(16760430),sun:Ye(16766880),haze:Ye(14862758),above:Ye(11848672),below:Ye(10125150),deep:Ye(1858150),shallow:Ye(6794140),sunPower:3.3,ambient:1.15},{at:80,zenith:Ye(4680095),horizon:Ye(16100978),glow:Ye(16749376),sun:Ye(16756840),haze:Ye(14263420),above:Ye(10726857),below:Ye(9528912),deep:Ye(1919582),shallow:Ye(5934988),sunPower:2.7,ambient:1},{at:bi,zenith:Ye(3490428),horizon:Ye(15041640),glow:Ye(16740154),sun:Ye(16743490),haze:Ye(11564910),above:Ye(8751284),below:Ye(7162956),deep:Ye(1782867),shallow:Ye(4548218),sunPower:.9,ambient:.85},{at:162,zenith:Ye(1911390),horizon:Ye(8348559),glow:Ye(12017506),sun:Ye(10335487),haze:Ye(5197174),above:Ye(5859492),below:Ye(3814472),deep:Ye(1188159),shallow:Ye(2835808),sunPower:.35,ambient:.75},{at:Yp,zenith:Ye(726328),horizon:Ye(2964844),glow:Ye(3424366),sun:Ye(10796031),haze:Ye(2042704),above:Ye(4215951),below:Ye(2105903),deep:Ye(661040),shallow:Ye(1781833),sunPower:.95,ambient:.62},{at:330,zenith:Ye(528171),horizon:Ye(2306396),glow:Ye(2832226),sun:Ye(11124991),haze:Ye(1647684),above:Ye(3820936),below:Ye(1842988),deep:Ye(528937),shallow:Ye(1583940),sunPower:1,ambient:.6}],dR=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,pR=`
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
}`,Bf=new Le,Hf=.0033;function mR(n,e){const t=vC(),i={uZenith:{value:new Le},uHorizon:{value:new Le},uGlow:{value:new Le},uSunDir:{value:new L(-1,.2,0)},uSunColor:{value:new Le},uMoonDir:{value:new L(1,.4,0)},uNight:{value:0},uTime:{value:0},uDisc:{value:1},uCover:{value:0},uBow:{value:0},uNoise:{value:t}},r=new un({uniforms:i,vertexShader:dR,fragmentShader:pR,side:jn,depthWrite:!1,fog:!1}),s=new mn(new Vt(900,48,24),r);s.frustumCulled=!1,s.renderOrder=-10,e.add(s);const o=new sm(16777215,Hf);e.fog=o;const a=new py(16777215,16777215,1);e.add(a);const l=new Np(16777215,3);l.castShadow=!0;const u=n.quality==="high"?2048:1024;l.shadow.mapSize.set(u,u),l.shadow.camera.left=-46,l.shadow.camera.right=46,l.shadow.camera.top=46,l.shadow.camera.bottom=-46,l.shadow.camera.near=10,l.shadow.camera.far=260,l.shadow.bias=-6e-4,l.shadow.normalBias=.06,e.add(l,l.target);const c={sunDir:i.uSunDir.value,sunColor:i.uSunColor.value,glitter:1,keyDir:new L,keyColor:new Le,haze:o.color,deep:new Le,shallow:new Le,horizon:i.uHorizon.value,zenith:i.uZenith.value,night:0,thick:Hf,rain:0},d=f=>{let m=0;for(;m<Yu.length-2&&f>Yu[m+1].at;)m+=1;const _=Yu[m],y=Yu[m+1],E=Wt((f-_.at)/(y.at-_.at),0,1);i.uZenith.value.lerpColors(_.zenith,y.zenith,E),i.uHorizon.value.lerpColors(_.horizon,y.horizon,E),i.uGlow.value.lerpColors(_.glow,y.glow,E),o.color.lerpColors(_.haze,y.haze,E),a.color.lerpColors(_.above,y.above,E),a.groundColor.lerpColors(_.below,y.below,E),c.deep.lerpColors(_.deep,y.deep,E),c.shallow.lerpColors(_.shallow,y.shallow,E),c.keyColor.lerpColors(_.sun,y.sun,E),a.intensity=Et(_.ambient,y.ambient,E)*1.5,c.night=Dt(bi-20,Yp,f),i.uNight.value=c.night;const S=Et(.31,-.015,Wt(f/bi,-.5,1))-Math.max(0,f-bi)*.004,x=Math.PI+Et(.34,.02,Wt(f/bi,-.5,1.4));i.uSunDir.value.set(Math.cos(x)*Math.cos(S),Math.sin(S),Math.sin(x)*Math.cos(S)).normalize(),i.uSunColor.value.copy(c.keyColor);const w=.1+Wt((f-135)/195,0,1)*.62,P=-.5+Wt((f-135)/195,0,1)*-.7;i.uMoonDir.value.set(Math.cos(P)*Math.cos(w),Math.sin(w),Math.sin(P)*Math.cos(w)).normalize();const C=f<bi+14,U=C?1-Dt(bi-12,bi+13,f):Dt(bi+15,Yp-10,f);l.intensity=Et(_.sunPower,y.sunPower,E)*U,c.glitter=C?1-Dt(bi-4,bi+13,f):U*.4,c.keyDir.copy(C?i.uSunDir.value:i.uMoonDir.value),c.keyDir.y=Math.max(.13,c.keyDir.y),c.keyDir.normalize(),l.color.copy(c.keyColor)},h=[],p=()=>{const f=i.uHorizon.value,m=i.uZenith.value;return .05+(f.r+f.g+f.b)*.6+(m.r+m.g+m.b)*.4},g=new om;g.add(new mn(s.geometry,r));const M=new $i(new Vt(26,10,8),new _h({color:new Le(5,2.3,.8),fog:!1}),22);for(let f=0;f<22;f+=1){const m=-2.1+f*.2;M.setMatrixAt(f,new ut().makeTranslation(Math.cos(m)*700,24+f%4*22,Math.sin(m)*700))}g.add(M);const v=new Nl(n.renderer);i.uDisc.value=0;for(const f of[20,122,236])d(f),M.visible=f>bi,h.push({at:f,bright:p(),texture:v.fromScene(g,0,1,2e3).texture});return v.dispose(),i.uDisc.value=1,{light:c,noise:t,set(f,m,_,y,E,S){d(f),i.uCover.value=S.cloud,i.uBow.value=S.bow,l.intensity*=1-S.cloud*.62,c.glitter*=1-S.cloud*.85,c.rain=S.rain,c.thick=Hf+S.mist*.0034+S.rain*.0016,o.density=c.thick,Bf.setRGB(.33,.38,.42).multiplyScalar(.5+o.color.g*.9),o.color.lerp(Bf,S.cloud*.45),i.uHorizon.value.lerp(Bf,S.cloud*.35),i.uTime.value=y,s.position.set(m,0,_);let x=h[0];for(const U of h)Math.abs(U.at-f)<Math.abs(x.at-f)&&(x=U);e.environment!==x.texture&&(e.environment=x.texture),e.environmentIntensity=.46*Wt(p()/x.bright,.4,1.8),a.color.add(E);const w=92/u*8,P=Math.round(m/w)*w,C=Math.round(_/w)*w;l.target.position.set(P,0,C),l.position.set(P+c.keyDir.x*120,c.keyDir.y*120,C+c.keyDir.z*120)}}}const Gf=36,hx=[[2.5,1.2,.42],[2.5,.85,.36],[2.4,1.5,.75]];class gR{constructor(e,t){this.glow=new Ui(new Float32Array(Gf*3),3),this.up=[],this.matrix=new ut,this.at=new L,this.turn=new fi,this.lean=new ei,this.size=new L;const i=xm(e),r=ym();r.setAttribute("aGlow",this.glow.setUsage(Bs)),this.mesh=new $i(r,Zs({map:i.map,bumpMap:i.bump,bumpScale:1,roughness:.8,vertexColors:!0}),Gf),this.mesh.count=0,this.mesh.frustumCulled=!1,t.add(this.mesh)}clear(){this.up=[],this.mesh.count=0}release(e,t,i){this.up.length<Gf&&this.up.push({x:e,y:t,z:i,age:0,sway:Math.random()*6.28})}update(e,t){this.mesh.count=this.up.length,this.up.length!==0&&(this.up.forEach((i,r)=>{i.age+=e;const s=Math.min(1,i.age/4);i.y+=e*1.55*s,i.x+=e*(Math.sin(t*.3+i.sway)*.3-.35)*s,i.z+=e*Math.cos(t*.27+i.sway)*.3*s;const[o,a,l]=hx[r%hx.length],u=Math.min(1,i.age*.8)*(.9+.1*Math.sin(t*6+i.sway))*(1-Math.max(0,Math.min(1,(i.y-70)/40)));this.glow.setXYZ(r,o*u,a*u,l*u),this.mesh.setMatrixAt(r,this.matrix.compose(this.at.set(i.x,i.y,i.z),this.turn.setFromEuler(this.lean.set(Math.sin(t*.8+i.sway)*.08,i.sway,0)),this.size.setScalar(1.7*Math.min(1,.4+i.age))))}),this.mesh.instanceMatrix.needsUpdate=!0,this.glow.needsUpdate=!0)}}const rl=130,vR=`
uniform mat4 uMirror;
varying vec4 vMirror;
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = vec3(world);
  vMirror = uMirror * world;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,qp=5,xR=`
#define RINGS ${qp}
#define SHADE_WIDE ${(Sm*2).toFixed(1)}
uniform sampler2D uWaves; uniform sampler2D uDepth; uniform sampler2D uShade; uniform sampler2D uScene;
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
  // However often the bell is rung, the water only takes so much of it.
  carried = carried / (1.0 + 1.4 * carried.r);
  tilt /= max(1.0, length(tilt) / 0.42);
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

  float depth = texture2D(uDepth, p / ${(rl*2).toFixed(1)} + 0.5).r;
  if (abs(p.x) > ${rl.toFixed(1)} || abs(p.y) > ${rl.toFixed(1)}) depth = 1.0;
  float ripple = a.b * 0.6 + c.b * 0.4;
  vec3 body = mix(uShallow, uDeep, smoothstep(0.02, 0.5, depth));
  body *= 0.72 + 0.4 * ripple + 0.35 * max(0.0, dot(n.xz, uKeyDir.xz)) * uGlitter;
  // The hull darkens the water it lies on, and by day throws its shadow across it.
  vec2 lies = vec2(dot(off, vec2(-fwd.y, fwd.x)) / 1.35, dot(off, fwd) / 3.7);
  float under = smoothstep(1.35, 0.55, length(lies));
  vec2 thrown = off + uKeyDir.xz * min(1.3 / max(uKeyDir.y, 0.05), 4.5);
  vec2 fallen = vec2(dot(thrown, vec2(-fwd.y, fwd.x)) / 1.5, dot(thrown, fwd) / 3.8);
  float dark = max(under * 0.62, smoothstep(1.3, 0.75, length(fallen)) * 0.4 * uGlitter);
  dark = max(dark, 1.0 - texture2D(uShade, p / SHADE_WIDE + 0.5).r);
  body *= 1.0 - dark;
  mirrored *= 1.0 - dark * 0.45;
  vec3 col = mix(body, mirrored, clamp(fresnel * 1.12 + 0.05 * uNight, 0.0, 0.94));

  // The lantern at the mast lights the water round the ferry.
  col += vec3(1.0, 0.5, 0.17) * uFerry.w * exp(-ringAt * ringAt * 0.024) * (0.05 + 0.14 * ripple) * (1.0 - under * 0.8);

  // Glitter towards the sun or the moon.
  vec3 sharp = normalize(vec3(-tilt.x * 1.5, 1.0, -tilt.y * 1.5));
  float spark = pow(max(dot(reflect(-v, sharp), uKeyDir), 0.0), 190.0);
  float sheen = pow(max(dot(reflect(-v, sharp), uKeyDir), 0.0), 22.0);
  col += uKeyColor * uGlitter * (spark * 1.6 + sheen * 0.05);

  // Foam where the bay laps the shore, and along the wake.
  float lap = sin(depth * 120.0 - uTime * 0.9 + a.b * 5.0) * 0.5 + 0.5;
  float foam = smoothstep(0.085, 0.0, depth) * smoothstep(0.35, 0.9, lap * 0.6 + c.b * 0.6);
  // Broken up small, so the wake is lace and not smoke.
  float lace = texture2D(uWaves, p * 0.83 + vec2(uTime * 0.013, -uTime * 0.017)).b * 0.55 + texture2D(uWaves, p * 2.1 - uTime * 0.02).b * 0.45;
  foam += (wake * 0.6 + trail * 0.3) * smoothstep(0.5, 0.68, lace + (c.b - 0.5) * 0.12) * smoothstep(0.0, 1.6, behind + 0.4);
  col = mix(col, mix(uHorizon, vec3(1.0), 0.45) * mix(0.95, 0.24, uNight), clamp(foam, 0.0, 0.75));

  col += carried * (0.35 + 0.4 * uNight) * (0.6 + 0.8 * c.b);

  float haze = 1.0 - exp(-uHaze * uHaze * away * away);
  col = mix(col, mix(uHazeColor, uHorizon, smoothstep(300.0, 800.0, away)), haze);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function _R(){const e=new Uint8Array(262144);for(let i=0;i<256;i+=1)for(let r=0;r<256;r+=1){const s=kn(((r+.5)/256*2-1)*rl,((i+.5)/256*2-1)*rl),o=(i*256+r)*4;e[o]=Math.max(0,Math.min(255,-s/7*255)),e[o+3]=255}const t=new yh(e,256,256,Li);return t.magFilter=bn,t.minFilter=bn,t.needsUpdate=!0,t}function yR(n,e,t,i){const r=t.light,s=new Gn(16,16,{type:Bn}),o=[];for(let E=0;E<qp;E+=1)o.push(new Ot(0,0,-1,0));let a=0,l=0;const u={uWaves:{value:t.noise},uDepth:{value:_R()},uShade:{value:i},uScene:{value:s.texture},uMirror:{value:new ut},uTime:{value:0},uHasScene:{value:0},uGlitter:{value:1},uNight:{value:0},uHaze:{value:.0033},uDeep:{value:r.deep},uShallow:{value:r.shallow},uHorizon:{value:r.horizon},uZenith:{value:r.zenith},uHazeColor:{value:r.haze},uKeyDir:{value:r.keyDir},uKeyColor:{value:r.keyColor},uFerry:{value:new Ot},uWake:{value:new Ee(0,1)},uRain:{value:0},uRings:{value:o}},c=new un({uniforms:u,vertexShader:vR,fragmentShader:xR}),d=new mn(new kl(880,72).rotateX(-Math.PI/2),c);d.frustumCulled=!1,e.add(d);const h=new ai,p=new L,g=new Sr,M=new L(0,1,0),v=new Ot,f=new Ot,m=new Ee;let _=!1;const y=new ut().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);return{update(E,S,x,w,P,C){u.uTime.value=E;const U=Wt(E-l,0,.1);l=E;for(const H of o)H.w>0&&(H.z+=U,H.z>7&&(H.w=0));u.uRain.value=r.rain,u.uHaze.value=r.thick,u.uGlitter.value=r.glitter,u.uNight.value=r.night,u.uFerry.value.set(S,x,P,C),u.uWake.value.set(Math.sin(w),Math.cos(w))},ripple(E,S,x){o[a].set(E,S,0,x),a=(a+1)%qp},mirror(E,S){const x=_&&n.quality!=="low";if(_=n.quality!=="low",u.uHasScene.value=x?1:0,!x)return;E.getDrawingBufferSize(m);const w=n.quality==="high"?.5:.34,P=Math.max(16,Math.round(m.x*w)),C=Math.max(16,Math.round(m.y*w));(s.width!==P||s.height!==C)&&s.setSize(P,C),S.updateMatrixWorld(),S.getWorldDirection(p),h.position.set(S.position.x,-S.position.y,S.position.z),h.up.set(0,-1,0),h.lookAt(S.position.x+p.x,-(S.position.y+p.y),S.position.z+p.z),h.far=S.far,h.updateMatrixWorld(),h.projectionMatrix.copy(S.projectionMatrix),u.uMirror.value.copy(y).multiply(h.projectionMatrix).multiply(h.matrixWorldInverse),g.setComponents(M.x,M.y,M.z,.02).applyMatrix4(h.matrixWorldInverse),v.set(g.normal.x,g.normal.y,g.normal.z,g.constant);const U=h.projectionMatrix.elements;f.set((Math.sign(v.x)+U[8])/U[0],(Math.sign(v.y)+U[9])/U[5],-1,(1+U[10])/U[14]),v.multiplyScalar(2/v.dot(f)),U[2]=v.x,U[6]=v.y,U[10]=v.z+1,U[14]=v.w,h.projectionMatrixInverse.copy(h.projectionMatrix).invert();const H=E.shadowMap.autoUpdate;E.shadowMap.autoUpdate=!1,d.visible=!1,E.setRenderTarget(s),E.clear(),E.render(e,h),E.setRenderTarget(null),d.visible=!0,E.shadowMap.autoUpdate=H}}}const MR={x:45,z:-23};class SR{constructor(e,t){this.birds=[],this.goal={x:10,z:-10},this.until=0,this.startled=0;for(let i=0;i<5;i+=1){const r=new Zn,s=i===0?10123864:15255130,o=i===0?7164216:13213758;r.add("plaster",new Vt(1,14,10),s,He(0,.13,0,0,.19,.16,.33)),r.add("plaster",new Vt(1,10,8),o,He(0,.19,-.06,0,.17,.12,.25)),r.add("plaster",new Fr(.09,.2,7),o,He(0,.22,-.34,0,1,1,.6,-1)),r.add("plaster",new Rn(.06,.09,.22,8),s,He(0,.29,.22,0,1,1,1,.2)),r.add("plaster",new Vt(.1,10,8),i===0?5204806:s,He(0,.43,.26,0,.92,1,1.1)),r.box("plaster",.08,.03,.13,0,.41,.41,14715445);for(const l of[-1,1])r.add("plaster",new Vt(.018,5,4),1511950,He(l*.08,.46,.32));const a=new tn;r.build(t,a,!1),a.scale.setScalar(i===0?1.7:.85+i%2*.08),e.add(a),this.birds.push({group:a,x:0,z:0,heading:0,pace:0})}this.reset()}reset(){this.birds.forEach((e,t)=>{e.x=30-t*1.2,e.z=6,e.heading=Math.PI/2,e.pace=0}),this.goal={x:38,z:14},this.until=20,this.startled=0}startle(){this.startled=1}update(e,t,i,r,s,o){this.until-=e,this.startled=Math.max(0,this.startled-e*.5);const a=this.birds[0];if(i>238)this.goal=MR;else if(this.until<=0||Math.hypot(this.goal.x-a.x,this.goal.z-a.z)<1.8){this.until=16+Math.random()*12;const u=Math.random()*6.28,c=o.length>0&&Math.random()<.7?o[Math.floor(Math.random()*o.length)]:null,d=c?2.7:10+Math.random()*32;this.goal={x:(c?c.x:0)+Math.cos(u)*d,z:(c?c.z:0)+Math.sin(u)*d}}this.birds.forEach((u,c)=>{const d=c===0?this.goal:this.birds[c-1];let h=d.x-u.x,p=d.z-u.z;const g=Math.hypot(h,p);let M=c===0?g>1?.85:0:g>1?Math.min(2.6,.5+(g-.8)*.9):0;const v=u.x-r,f=u.z-s,m=Math.hypot(v,f);if(m<6.5){const E=(6.5-m)*1.6;h=h/(g||1)+v/(m||1)*E,p=p/(g||1)+f/(m||1)*E,M=Math.max(M,2.4)}M+=this.startled*1.2,M>.05&&(u.heading+=Tn(Math.atan2(h,p),u.heading)*Math.min(1,e*2.6)),u.pace+=(M-u.pace)*Math.min(1,e*2.5);const _=u.x+Math.sin(u.heading)*u.pace*e,y=u.z+Math.cos(u.heading)*u.pace*e;kn(_,y)<-.35?(u.x=_,u.z=y):c===0&&(this.until=0),u.group.position.set(u.x,Math.max(-.02,or(u.x,u.z,t)*.5),u.z),u.group.rotation.set(Math.sin(t*1.9+c)*.03-this.startled*.2,u.heading,Math.sin(t*4+c*2)*.05*Math.min(1,u.pace))})}}class wR{constructor(e,t){this.boats=[],[[-138,-150,1.5,15983556],[-165,-235,1.35,11884607],[-150,170,-1.4,15323040],[-190,60,-.9,14276296]].forEach(([i,r,s,o],a)=>{const l=new Zn;il(l,9,1.5,a%2?3559534:7028522,14266480),l.post("wood",.07,.11,9.6,0,4.8,.6,8215100,7);const u=new Ut;u.setAttribute("position",new Ke([0,1.3,.4,.6,1.4,-3.9,.7,5.2,-1.6,0,1.3,.4,.7,5.2,-1.6,0,9.3,.5,0,1.2,4.2,.4,1.5,1,.4,5,1.7,0,1.2,4.2,.4,5,1.7,0,8.2,.8],3)),u.computeVertexNormals(),l.add("cloth",u,o);const c=new tn;l.build(t,c,!1),c.rotation.y=s>0?0:Math.PI,e.add(c),this.boats.push({group:c,x:i,from:r,speed:s})})}update(e,t){const i=Dt(262,290,t);for(const r of this.boats){if(r.group.visible=i<1,!r.group.visible)continue;const s=r.from+t*r.speed;r.group.position.set(r.x-i*70,or(r.x,s,e)*1.5,s),r.group.rotation.z=-.09+Math.sin(e*.6+r.x)*.03}}}const Vf=Hs.length+nt.length+3,ER=9.5,TR=66;function AR(n){const e=new om,t=new ai(50,16/9,.3,1100);n.renderer.toneMappingExposure=1.12;const i=mR(n,e),r=_C(n),s=UC(n,e,r),o=yR(n,e,i,s.shade);fR(n,e);const a=GC(n,e,i.noise,s.chimneys),l=new DC(r);e.add(l.group);const u=new gc(16758904,0,18,1.4);e.add(u);const c=new AC(n.quality==="low"?1100:4200);e.add(c.points);const d=new CC(e,r.cloth),h=new SR(e,r),p=new wR(e,r),g=uR(n,e),M=new gR(n,e),v=cC(n),f=(k,oe)=>{const me=k-t.position.x,ye=oe-t.position.z,ke=t.matrixWorld.elements;return Wt((me*ke[0]+ye*ke[2])/Math.max(4,Math.hypot(me,ye))*.85,-.85,.85)},m=new bC(c,n.quality==="low"?80:210,(k,oe,me)=>v.burst(k,f(oe,me)),(k,oe)=>v.play("rise",f(k,oe))),_=oR(n,e,t,o),y=new tn,E=new Zn;for(const k of[.08,.26])for(const oe of[-1,1])E.box("wood",.86,.15,.04,0,k,oe*.29,13805680),E.box("wood",.04,.15,.6,oe*.42,k,0,12620376);E.box("wood",.84,.04,.58,0,.02,0,11897436);for(let k=0;k<23;k+=1)E.add("leaf",new Vt(.105,9,7),k%4?16747807:16753210,He(-.31+k%5*.155+(k>14?.08:0),k>14?.44:.3,-.17+Math.floor(k/5)%3*.17,k));E.build(r,y),e.add(y);let S=178,x=112;const w={cloud:0,rain:0,bow:0,mist:0},P=new oC;let C=0,U=!1,H=!1,Z=-1,O=0,ee=0,le=0,j=0,K=0,N=0,F=0,B=0,se="none",xe=0,J=!1,de=!1,ge=!1,Me=!1,ve=!1,Ce=!1,Ze=0,De=0,Je=!1,Qe=-1,je=0,Rt=0,At=99,tt=99,ot=0,jt=!1,Pt=!1,kt=!1,Bt=-99,nn=!1,Y=!1;const Ht=[];let at=0,vt=0,Te=0,xt=0,Fe=6,ze=-1,R=0,T=-1,Q=0,fe=!1,ue=0,we=0;const D=new Set,z=new L,W=new L,ne=[];let b=0;const V=(k,oe,me)=>{if(Z>=0)return;ne.length>=3&&ne.splice(Math.max(0,ne.findIndex(ke=>!ke.news)),1);const ye=ne.findIndex(ke=>!ke.news);me&&ye>=0?ne.splice(ye,0,{text:k,seconds:oe,news:me}):ne.push({text:k,seconds:oe,news:me})},q=(k,oe=4.2)=>V(k,oe,!1),re=(k,oe=5)=>V(k,oe,!0),pe=k=>{if(b-=k,b>(ne.length>0?1.4:0))return;const oe=ne.shift();oe&&(b=oe.seconds,n.hud.say(oe.text,oe.seconds))},I=(k,oe,me,ye,ke)=>s.lanterns.isLit(k)?!1:(s.lanterns.light(k,C),le+=1,c.kindle(oe,me,ye,20),ke&&(j+=1,O+=20,v.play("kindle",f(oe,ye))),!0),X=(k,oe)=>{const me=Cr(nt[k],0,0);return I(k,me.x,$t+2.4,me.z,oe)},he=k=>{const oe=nt[Yr];return I(Mn.stalls,oe.x-oe.ox*17,3.4,oe.z-oe.oz*17,k)},$=k=>(s.beacon.blinking=!1,s.beacon.lit=!0,I(Mn.beacon,s.lampAt.x,s.lampAt.y,s.lampAt.z,k)),ce=(k,oe)=>{const me=P.reach(k,oe);me&&(O+=50,v.play("aim"),ot=Math.max(ot,.7),c.kindle(l.lampAt.x,l.lampAt.y,l.lampAt.z,30),o.ripple(l.x,l.z,.7),re(`A small aim met: ${me.done}.`,3.4))},Re=k=>{tt<7||(tt=0,!(Z>=0)&&(ne.unshift({text:k,seconds:4.4,news:!0}),b=0))},_e=new L,Be=new kC(n,e,r,c,()=>{Ze+=1,je+=1,O+=5,v.play("catch"),c.kindle(_e.x,_e.y,_e.z,10),je===1&&q(De>0?"A lily pod. Set it down with a candle and it makes a lily light.":"A lily pod, dripping. With a candle it will make a lily light.",4.6)},k=>{v.play("open",f(k.x,k.z)),c.kindle(k.x,.6,k.z,22),o.ripple(k.x,k.z,.5),!Y&&(Y=!0,q(k.jetty>=0?`Your lily light has opened. They can see it from ${nt[k.jetty].called}.`:"Your lily light has opened, far out where only the ferry sees it.",4.8))}),wt=(k,oe,me)=>{const ye=Et(.75,.2,i.light.night);for(let ke=0;ke<me;ke+=1)c.emit({x:k,y:.1,z:oe,vx:(Math.random()-.5)*1.8,vy:1+Math.random()*1.7,vz:(Math.random()-.5)*1.8,life:.7,size:.13,r:ye,g:ye,b:ye*1.05,lift:-5})},lt=new ZC(e,r,k=>{v.play("board"),q(`${k.trait.name}, for ${nt[k.to].called}: "${k.trait.hello}"`,5),X(k.from,!0)},k=>{K+=1,O+=50,Ht.push(k.to);const oe=Je?2:1;De+=oe,v.play("land"),c.kindle(l.x-Math.sin(l.heading)*1.75,.9,l.z-Math.cos(l.heading)*1.75,12),q(`${k.trait.name}: "${k.trait.thanks}" ${oe===2?"Two candles, for the tea.":K===1?"A candle is left on the chest for you.":"A candle for you."}`,4.6),X(k.to,!0),ce("carry",K)},k=>{S-Bt<50||(Bt=S,q(`${k.trait.name} saw your lily lights and is coming down to ${nt[k.from].called}.`,4.6))}),Mt=new L;let St=0,bt=.24,ii=11.5,Wn=0,Ft=9,hn=11.5,Xn=4.5,Nn=1.6,xn=!1;const Ss=(k,oe,me,ye,ke=0)=>{const Se=oe?1:1-Math.exp(-k*6);Mt.x+=(l.x+Math.sin(l.heading)*.9-Mt.x)*Se,Mt.z+=(l.z+Math.cos(l.heading)*.9-Mt.z)*Se,Mt.y=1.75;let $e=me;for(let rn=0;rn<9;rn+=1){const Yn=Mt.x-Math.sin(St)*Math.cos(bt)*$e,dt=Mt.z-Math.cos(St)*Math.cos(bt)*$e;if(Math.hypot(Yn,dt)-gs(Math.atan2(dt,Yn))<3.2)break;$e*=.87}ii+=($e-ii)*(oe?1:1-Math.exp(-k*3.5));const Xe=Math.cos(bt)*ii,Oe=Mt.x-Math.sin(St)*Xe,_t=Mt.z-Math.cos(St)*Xe,ft=Math.max(1.5,kn(Oe,_t)+1.5,Mt.y+Math.sin(bt)*ii);Wn+=(Math.max(ye,Math.max(0,.1-bt)*24)-Wn)*(oe?1:1-Math.exp(-k*1.8)),t.position.set(Oe,ft,_t),t.lookAt(Mt.x+Math.cos(St)*ke,Mt.y+.5+Wn,Mt.z-Math.sin(St)*ke),t.updateMatrixWorld()},ws=new Le,kr=new Ee,Zi=new L,ua=k=>{C+=k,m.update(k),ws.copy(m.colour).multiplyScalar(n.reducedMotion?0:m.light*.5),i.set(x,l.x,l.z,C,ws,w);const oe=i.light.night;s.update(k,C,x,oe);const me=Dt(84,128,x);if(l.animate(k,C,me,n.reducedMotion),u.position.copy(l.lampAt),ot=Math.max(0,ot-k*.9),u.intensity=me*Et(4.5,9,oe)*(.96+.04*Math.sin(C*7))+ot*(n.reducedMotion?2:9),Ry.uWind.value=C*(n.reducedMotion?.5:1),a.update(C,Math.max(w.mist,.35*Dt(100,135,x)*(1-Dt(190,230,x))),i.light,l.x,l.z),o.update(C,l.x,l.z,l.heading,Wt(Math.abs(l.speed)/Gp,0,1),me*Et(.55,1,oe)+ot*.7),d.update(k,C,Math.max(oe,w.rain*.4)),l.carry(Ze,De,Je),l.toWorld(_e.copy(NC)),Be.update(k,C,{rain:w.rain,night:oe,dusk:me,x:l.x,z:l.z,basket:_e,shine:s.beacon.lit,more:U&&S<rt.show}),h.update(k,C,S,l.x,l.z,Be.lights),p.update(C,S),M.update(k,C),g.update(C,w.rain,t.position,i.light.haze),Je&&Math.random()<k*5){l.toWorld(Zi.copy(ox));const ye=Et(.3,.12,oe);c.emit({x:Zi.x,y:Zi.y,z:Zi.z,vx:(Math.random()-.5)*.12,vy:.42,vz:(Math.random()-.5)*.12,life:1.5,size:.22,r:ye,g:ye,b:ye})}if(y.visible=se!=="none",se==="waiting")y.position.copy(s.crateAt),y.rotation.set(0,nt[Yr].turn+.2,0);else if(se==="aboard")l.toWorld(y.position.copy(sx)),y.rotation.set(0,l.heading,0);else if(se==="loading"||se==="landing"){xe=Math.min(1,xe+k/1.2);const ye=l.toWorld(W.copy(sx));se==="loading"?y.position.lerpVectors(s.crateAt,ye,xe):y.position.lerpVectors(ye,z,xe),y.position.y+=Math.sin(Math.PI*xe)*1.1}if(oe>.35&&Math.random()<k*9){const ye=Math.random()*6.28;if(Math.abs(Tn(ye,Math.PI))>.5){const ke=gs(ye)+1+Math.random()*9,Se=Math.cos(ye)*ke,$e=Math.sin(ye)*ke;c.emit({x:Se,y:kn(Se,$e)+.5+Math.random()*2,z:$e,vx:Math.random()-.5,vy:.12,vz:Math.random()-.5,life:3.5,size:.2,r:1.1,g:1.5,b:.4})}}if(Math.random()<k*1.4*me&&c.emit({x:l.lampAt.x,y:l.lampAt.y,z:l.lampAt.z,vx:(Math.random()-.5)*.3,vy:.4,vz:(Math.random()-.5)*.3,life:1.6,size:.07,r:1.8,g:.8,b:.25,lift:.1}),l.speed>3&&Math.random()<k*l.speed*3.2){const ye=Math.random()<.5?-1:1,ke=Math.sin(l.heading),Se=Math.cos(l.heading),$e=Et(.55,.12,oe);c.emit({x:l.x+ke*2.8+Se*ye*.7,y:.1,z:l.z+Se*2.8-ke*ye*.7,vx:Se*ye*1.2+ke*1.4,vy:.9+Math.random()*.5,vz:-ke*ye*1.2+Se*1.4,life:.6,size:.2,r:$e,g:$e,b:$e*1.05,lift:-3.4})}if(Fe-=k,Fe<=0){Fe=5+Math.random()*9;const ye=Math.random()*6.28,ke=l.x+Math.cos(ye)*13,Se=l.z+Math.sin(ye)*13,$e=Et(.8,.22,oe);if(kn(ke,Se)<-2)for(let Xe=0;Xe<12;Xe+=1)c.emit({x:ke,y:.1,z:Se,vx:(Math.random()-.5)*1.6,vy:1.4+Math.random()*1.7,vz:(Math.random()-.5)*1.6,life:.8,size:.13,r:$e,g:$e,b:$e,lift:-5})}n.renderer.getDrawingBufferSize(kr),c.update(k,kr.y,t.fov)},ca=(k,oe)=>{let me=0,ye=0;nt.forEach(($e,Xe)=>{const Oe=Wt(1-(Math.hypot($e.x-l.x,$e.z-l.z)-6)/34,0,1);Oe>me&&s.lanterns.isLit(Xe)&&(me=Oe,ye=f($e.x,$e.z))});let ke=0,Se=0;for(const $e of lt.walking){const Xe=$e.person.group.position,Oe=Wt(1-Math.hypot(Xe.x-l.x,Xe.z-l.z)/30,0,1);Oe>ke&&(ke=Oe,Se=f(Xe.x,Xe.z))}v.update(k,{warmth:le/Vf,speed:Wt(Math.abs(l.speed)/Gp,0,1),effort:oe,night:i.light.night,rain:w.rain,chimes:me,chimesPan:ye,steps:ke,stepsPan:Se,show:U&&S>rt.show&&S<rt.showEnds+2})},to=()=>Math.hypot(l.x-Nt.x,l.z-Nt.z),no=(k=0)=>Math.hypot(l.x-Ra.x,l.z-Ra.z)<Ra.radius+k,Th=()=>{if(F+=1,l.ring(),v.play("bell"),d.scatter(),h.startle(),ot=1,o.ripple(l.x,l.z,1),Be.ring(l.x,l.z),s.beacon.blinking&&to()<=Nt.hears){J=!0,O+=80,$(!0),v.play("answer",f(Nt.x,Nt.z)),re("The keeper answers your bell. The great lamp shows up every lily pod in the bay.",5),ce("keeper",1);return}if(S<rt.lastBoarding&&At>5){const oe=nt.map((me,ye)=>({i:ye,d:Math.hypot(me.x-l.x,me.z-l.z)})).filter(me=>me.d<TR).sort((me,ye)=>me.d-ye.d).find(me=>lt.call(me.i));if(oe){At=0,Rt+=1,v.play("call",f(nt[oe.i].x,nt[oe.i].z)),q(`Someone has heard your bell and is coming down to ${nt[oe.i].called}.`,4.2);return}}s.beacon.blinking?Re("The keeper is listening, but you are too far off. Go closer to the lighthouse."):s.beacon.lit&&!J&&to()<=Nt.hears&&Re("The great lamp is already lit. The keeper waves down to you all the same.")},Gl=()=>{if(l.dipping)return;const k=Be.net(l.x,l.z),oe=Math.random()<.5?1:-1,me=k?k.x+k.ox:l.x+Math.cos(l.heading)*oe*2.6,ye=k?k.z+k.oz:l.z-Math.sin(l.heading)*oe*2.6;if(l.dip(me,ye),v.play("net"),o.ripple(me,ye,.4),wt(me,ye,12),!k){const ke=Be.nearest(l.x,l.z);Re(ke&&ke.away<Vp*2.2?"The pod is just out of reach. A little closer.":"Only water in the net. Lily pods drift about the bay: row up beside one.")}},A=()=>{if(Ze<1||De<1){v.play("tap"),l.tug(),Re(Ze<1&&De<1?"A lily light needs a pod from the bay and a candle from a passenger.":Ze<1?"You have a candle. Net a lily pod to go with it.":"You have a pod. Carry someone across and they will leave you a candle.");return}const k=Math.sin(l.heading),oe=Math.cos(l.heading),ye=[[oe,-k],[-oe,k],[-k*1.7,-oe*1.7],[oe*1.8,-k*1.8],[-oe*1.8,k*1.8]].map(([Se,$e])=>({x:l.x+Se*3.1,z:l.z+$e*3.1})).find(Se=>Be.room(Se.x,Se.z));if(!ye){v.play("tap"),l.tug(),Re("No room for a lily light just here. Try open water, a little way off.");return}Ze-=1,De-=1,O+=30;const ke=Be.plant(ye.x,ye.z);v.play("plant"),o.ripple(ye.x,ye.z,.55),wt(ye.x,ye.z,8),c.kindle(ye.x,.5,ye.z,18),Be.planted===1&&q(ke.jetty>=0?`Lit and afloat. When it opens, people will come down to ${nt[ke.jetty].called} to see it.`:"Lit and afloat. Nearer a jetty, one of these brings people down to the water.",5),ce("lilies",Be.planted)},G=()=>{l.rest(),v.play("hold");for(const k of[-1,1])wt(l.x-Math.sin(l.heading)*3+Math.cos(l.heading)*k*.6,l.z-Math.cos(l.heading)*3-Math.sin(l.heading)*k*.6,7);o.ripple(l.x,l.z,.3),nn||(nn=!0,q("No jetty in reach, so you hold the oar still and drift.",3.6))},ae=k=>lt.hasBusiness(k)||k===Yr&&se==="waiting"||k===Kr&&se==="aboard"||k===si&&S>=rt.last,te=k=>{k&&(O+=30),I(Mn.last,s.lastAt.x,s.lastAt.y-1.2,s.lastAt.z,k),v.play("last"),c.kindle(s.lastAt.x,s.lastAt.y-1,s.lastAt.z,60),ne.length=0,b=0,re(k?"You hold up the taper, and the last lantern takes the flame.":"On the Ferry Steps a neighbour lights the last lantern, and waves to you.",rt.epilogue),Z=0},ie=(k,oe)=>{if(D.add(k),k===Yr&&se==="waiting"&&(se="loading",xe=0,v.play("crate"),re("Oranges for the Teahouse. The stallholders light the market behind you.",4.5),he(!0)),k===Kr&&se==="aboard"){se="landing",xe=0;const me=Cr(nt[Kr],-2.4,-.3);z.set(me.x,$t+.02,me.z),O+=100,v.play("crate"),v.play("land"),re("The Teahouse has its oranges. You can smell the cake from here.",4),X(Kr,!0),Qe=3.4,ce("oranges",1)}k===si&&S>=rt.last&&Z<0&&(R>=rt.last||oe)&&te(!0)},Pe=()=>{const k=le;S>262&&he(!1),nt.forEach((oe,me)=>{S>268+me*8&&X(me,!1)}),s.buoyAt.forEach((oe,me)=>{S>304+me*5&&I(Mn.buoys+me,oe.x,oe.y,oe.z,!1)}),S>rt.keeperEnds&&!s.beacon.lit?($(!1),P.close("keeper","lamp lit"),re("The keeper has lit the great lamp alone tonight. It shines for you all the same.",5)):le>k&&!ve&&(ve=!0,re("Along the shore, neighbours are lighting the lanterns you have not reached.",5))},Ge=()=>{H=!0,U=!1,ee=1,XC(n.hud.canvas);const k=se==="done"||se==="landing",oe=Be.planted;n.end({won:!0,title:"The last lantern is lit",reason:K===0?oe>0?"You had the bay to yourself, and left it brighter than you found it.":"You let the evening go by from the water, and the harbour lit itself around you.":`${K===1?"One person is":`${K} people are`} where they meant to be, and ${K===1?"a sky lantern":"a sky lantern for each"} is going up over the bay.`,results:[{label:"Aims met",value:`${P.met} of ${P.list.length}`},{label:"People carried",value:String(K)},{label:"Lily lights",value:String(oe)},{label:"Lanterns you lit",value:`${j} of ${Vf}`},{label:"Errands",value:k&&J?"Both done":k?"Oranges":J?"Keeper":"Tomorrow"},{label:"Fireworks",value:B>=3?`${Math.round(B)} s`:"In passing"}]})},Ae=[],Ie=()=>{if(Ae.length=0,Z>=0)return n.reducedMotion&&Ae.push({x:s.lastAt.x,y:s.lastAt.y+1.6,z:s.lastAt.z,label:"Last lantern",kind:"lantern",main:!0}),"The last lantern is lit";let k="";const oe=(Oe,_t,ft,rn,Yn,dt)=>{const on=k==="";Ae.some(ri=>ri.x===Oe&&ri.z===ft)||Ae.push({x:Oe,y:_t,z:ft,label:Yn,kind:rn,main:on}),on&&(k=dt)},me=(Oe,_t,ft,rn)=>oe(nt[Oe].x,$t+4.6,nt[Oe].z,_t,ft,rn),ye=Oe=>{const _t=s.beacon.lit?999:Oe?70:34;Be.pods.map(ft=>({p:ft,d:Math.hypot(ft.x-l.x,ft.z-l.z)})).filter(ft=>ft.d<_t).sort((ft,rn)=>ft.d-rn.d).slice(0,2).forEach(({p:ft},rn)=>{Oe&&rn===0?oe(ft.x+ft.ox,1.7,ft.z+ft.oz,"pod","Lily pod",Oe):Ae.some(Yn=>Yn.kind==="pod"&&Yn.x===ft.x+ft.ox)||Ae.push({x:ft.x+ft.ox,y:1.7,z:ft.z+ft.oz,label:"Lily pod",kind:"pod",main:!1})})};if(S>=rt.last)me(si,"lantern","Last lantern","Light the last lantern at the Ferry Steps");else if(S>=rt.show&&S<rt.showEnds+3){if(no()){for(const Oe of lt.aboard)me(Oe.to,"land",nt[Oe.to].name,"");for(const Oe of Ae)Oe.main=!1;return n.reducedMotion&&Ae.push({x:sr.x,y:16,z:sr.z,label:"Fireworks",kind:"watch",main:!0}),"Drift and watch the fireworks"}oe(Ra.x,2.4,Ra.z,"watch","Middle of the bay","Watch the fireworks from the middle of the bay")}const ke=s.beacon.blinking&&to()<Nt.hears,Se=(Oe,_t)=>oe(Nt.x,s.lampAt.y+3,Nt.z,"bell",Oe,_t);ke&&Se("Keeper","Ring the bell for the lighthouse keeper"),s.beacon.blinking&&Se("Lighthouse","Ring the bell near the lighthouse"),!k&&S<110&&Be.planted===0&&Ze>0&&De>0&&(k="Plant your first lily light on open water");for(const Oe of lt.aboard)me(Oe.to,"land",nt[Oe.to].name,`Take ${Oe.trait.name} to ${nt[Oe.to].called}`);(se==="aboard"||se==="loading")&&me(Kr,"crate","Teahouse","Take the oranges to the Teahouse"),!k&&Be.planted===0&&De>0&&ye("Net a lily pod for your candle"),se==="waiting"&&me(Yr,"crate","Oranges","Collect the oranges at Market Quay");for(const Oe of lt.waiting)me(Oe.from,"wave",nt[Oe.from].name,Oe.where==="waiting"&&Oe.from===ze&&lt.hasBusiness(ze)?`${Oe.trait.name} is coming aboard`:`${Oe.trait.name} is waving at ${nt[Oe.from].called}`);!k&&Ze>0&&De>0&&(k="Plant a lily light near a jetty"),ye(k===""?"Net a drifting lily pod":"");let $e=34,Xe=-1;return Hs.forEach((Oe,_t)=>{const ft=Math.hypot(Oe.x-l.x,Oe.z-l.z);!s.lanterns.isLit(Mn.buoys+_t)&&ft<$e&&($e=ft,Xe=_t)}),Xe>=0&&Ae.push({x:Hs[Xe].x,y:3.4,z:Hs[Xe].z,label:"Pass close to light",kind:"lantern",main:!1}),k||"Drift, or pass close to a buoy to light it"},qe=k=>{const oe=n.hud;oe.objective(Ie()),oe.meter("day","Evening",ee),oe.counter("time","Time",wC(S)),oe.counter("lit","Lanterns",`${le} / ${Vf}`),oe.counter("pods","Pods",String(Ze)),oe.counter("candles","Candles",String(De));const me=k.device==="touch",ye=k.device==="gamepad";let ke="",Se="";const $e=(Oe,_t,ft,rn)=>{ke=me?Oe:_t,Se=me?"":ye?rn:ft},Xe=Be.nearest(l.x,l.z);if(Z<0){const Oe=S<40&&N<6?lt.first:null;Oe&&Oe.where!=="aboard"&&ze===si?ke=`Wait for ${Oe.trait.name} to step aboard`:Oe&&Oe.where==="aboard"?$e(`Drag on the left to row to ${nt[Oe.to].called}`,`Row to ${nt[Oe.to].called}`,"W A S D","Left stick"):T>=0&&ze<0&&!l.berth?$e(`Tap Moor for ${nt[T].called}`,`Moor at ${nt[T].called}`,"E","X"):s.beacon.blinking&&to()<Nt.hears?$e("Tap Bell for the keeper","Ring the bell for the keeper","Space","A"):ze===si&&S>=rt.last?$e("Tap Moor to light the last lantern","Light the last lantern","E","X"):Xe&&Xe.away<Vp?$e("Tap Net for the lily pod","Net the lily pod","F","RT"):no()&&S>rt.show&&S<rt.showEnds?ke="":ze<0&&Ze>0&&De>0&&(Be.planted<2||Math.abs(l.speed)<2.5)?$e("Tap Plant for a lily light","Plant a lily light","G","LT"):ze>=0&&!ae(ze)&&!lt.crossing&&(ke="Steer to cast off")}$C(oe.canvas,oe.layout(),t,Ae,ke,Se,P.list)},it=(k,oe)=>{const me=Math.hypot(oe.move.x,oe.move.y);l.berth&&(me<.15&&(fe=!0),ue=me>.3&&ze>=0&&!ae(ze)&&!lt.crossing?ue+k:0,ue>1&&(fe=!0),fe&&me>.3&&(Q=4,ze=-1,l.berth=null,l.settled=!1,v.play("cast")));const ye=l.x,ke=l.z,Se=l.steer(k,oe.move.y,oe.move.x);N+=Math.hypot(l.x-ye,l.z-ke),we-=k,Se>.03&&we<=0&&(we=1.4,v.play("bump",f(l.touched.x,l.touched.z)),o.ripple(l.touched.x,l.touched.z,.75),wt(l.touched.x,l.touched.z,9),ot=Math.max(ot,.35));const $e=Math.hypot(l.x,l.z);if(!l.berth){const Oe=(me<.1&&$e>8?.16:0)+Math.max(0,$e-92)*.55;l.x-=l.x/Math.max(1,$e)*Oe*k,l.z-=l.z/Math.max(1,$e)*Oe*k,$e>92&&!Ce&&(Ce=!0,q("Open sea ahead. The current turns you gently back towards the lanterns.",4.5))}Q=Math.max(0,Q-k),T=-1;let Xe=ER;if(nt.forEach((Oe,_t)=>{const ft=Math.hypot(l.x-Oe.bx,l.z-Oe.bz);ft<Xe&&(Xe=ft,T=_t)}),T>=0&&!l.berth){const Oe=nt[T],_t=Xe<5.6&&Math.abs(l.speed)<3.4&&Q<=0&&ae(T);(oe.pressed("use")||_t)&&(l.bringIn(Oe.bx,Oe.bz,Oe.turn+Math.PI/2),fe=me<.15,o.ripple(Oe.bx,Oe.bz,.35))}else oe.pressed("use")&&!l.berth?G():oe.pressed("use")&&ze>=0&&!(ze===si&&S>=rt.last)&&(l.tug(),v.play("bump"),Re("The ferry is tied up. Steer away to cast off."));l.berth&&l.settled&&T>=0&&(ze<0&&(ze=T,R=S,v.play("bump")),ie(ze,oe.pressed("use")))},ht=(k,oe)=>{const me=S<.4||Math.abs(oe.look.x)>.6||Math.abs(oe.look.y)>.4,ye=me?0:oe.look.x,ke=me?0:oe.look.y;Ft=Math.abs(ye)+Math.abs(ke)>4e-4?0:Ft+k,St-=ye,bt=Wt(bt-ke,-.24,1.05);const Se=Math.abs(l.speed)>1.2&&!l.berth;let $e=0;if(Z>=0&&Ft>.8&&!n.reducedMotion){const Xe=nt[si],Oe=1-Math.exp(-k*1.1);St+=Tn(Math.atan2(Xe.x-l.x,Xe.z-l.z),St)*Oe,bt+=(.16-bt)*Oe}else if(Ft>2.2&&Se){const Xe=1-Math.exp(-k*(n.reducedMotion?.7:1.15));St+=Tn(l.heading,St)*Xe,bt+=(.24-bt)*Xe*.7}else if(Ft>2.2&&S>=rt.show&&S<rt.showEnds+3&&no(6)&&!n.reducedMotion){const Xe=1-Math.exp(-k*.8);St+=Tn(Math.atan2(sr.x-l.x,sr.z-l.z),St)*Xe,bt+=(.1-bt)*Xe,$e=2.3}Ss(k,!1,hn,$e)},We={scene:e,camera:t,render:_,start(k){s.reset(),c.clear(),m.clear(),D.clear(),ne.length=0,b=0,S=0,x=ex(0),tx(0,w),P.reset(),Be.reset(),h.reset(),M.clear(),Ht.length=0,Ze=0,De=0,Je=!1,Qe=-1,je=0,Rt=0,At=99,tt=99,ot=0,at=0,vt=0,Te=0,jt=!1,Pt=!1,kt=!1,Bt=-99,nn=!1,Y=!1,O=0,ee=0,le=0,j=0,K=0,N=0,F=0,B=0,se="none",xe=0,J=!1,de=!1,ge=!1,Me=!1,ve=!1,Ce=!1,xt=0,Fe=6,T=-1,Q=0,fe=!1,ue=0,we=0,Z=-1,H=!1,U=!0;const oe=nt[si];l.putAt(oe.bx,oe.bz,oe.turn-Math.PI/2),l.bringIn(oe.bx,oe.bz,oe.turn+Math.PI/2),ze=si,R=0,l.settled=!0,St=oe.turn-Math.PI/2-.2,bt=.21,v.begin(),Wn=0,Ft=0,lt.reset(),i.set(x,l.x,l.z,C,ws.setRGB(0,0,0),w),Ss(0,!0,hn,0),q("Late afternoon at the Ferry Steps. There is no hurry today.",4)},update(k,oe){if(U){if(S+=k,x=ex(S),tx(S,w),P.update(k),At+=k,tt+=k,it(k,oe),oe.pressed("jump")&&Th(),oe.pressed("primary")&&Gl(),oe.pressed("secondary")&&A(),lt.update(k,C,l,l.settled?ze:-1,{more:S<rt.lastBoarding,near:T,rain:w.rain,lights:Be.seen}),se==="none"&&S>rt.oranges&&(se="waiting",re("A crate of oranges is waiting at Market Quay, for the Teahouse.",4.5)),se==="loading"&&xe>=1&&(se="aboard"),se==="landing"&&xe>=1&&(se="done"),Qe>0&&(Qe-=k,Qe<=0&&(Je=!0,v.play("pour"),l.toWorld(Zi.copy(ox)),c.kindle(Zi.x,Zi.y,Zi.z,14),re("In return, a pot of tea for the ferry. Warm passengers leave two candles.",5))),w.rain>.35&&!jt&&(jt=!0,re("A light shower. The streams are washing more lily pods down from the hills.",5)),w.bow>.4&&!Pt&&(Pt=!0,re("The rain has gone over. There is a rainbow above the town.",4.6)),s.buoyAt.forEach((me,ye)=>{Math.hypot(me.x-l.x,me.z-l.z)<6.2&&I(Mn.buoys+ye,me.x,me.y,me.z,!0)}),S>182&&s.lanterns.light(Mn.town,C),S>rt.keeper&&!de&&(de=!0,s.beacon.blinking=!0,re("The lighthouse keeper is blinking the lamp. Ring your bell close by, any time until the fireworks are over.",5.6)),Pe(),S>rt.show-14&&!ge&&(ge=!0,re("Fireworks at eight. The best place to see them is the middle of the bay.",5)),S>rt.show&&S<rt.showEnds&&(xt-=k,xt<=0&&(m.launch(xn?24:66),xt=S>rt.showEnds-7?.55:1.3+Math.random()*1.1)),S>rt.show&&S<rt.showEnds+2.5&&Math.abs(l.speed)<2&&no()){const me=Math.floor(B);B+=k,B<25&&Math.floor(B)>me&&(O+=5),ce("watch",B)}if(S>rt.showEnds+2.5&&P.close("watch","over"),S>rt.lastBoarding&&lt.aboard.length+lt.waiting.length===0&&P.close("carry","all home"),S>rt.farewell&&(kt||(kt=!0,re(K>0?"Sky lanterns are going up: one from everyone you carried today.":"The town is sending up a few paper sky lanterns.",5)),Te-=k,Te<=0&&at<Ht.length+4)){Te=1.3;const me=at-vt,ye=vt<4&&(vt*2<me||me>=Ht.length);ye&&(vt+=1);const ke=nt[ye?at%2?Yr:si:Ht[me]],Se=ye?24+Math.random()*14:1;M.release(ke.x-ke.ox*Se+(Math.random()-.5)*(ye?26:5),ye?9:$t+1.6,ke.z-ke.oz*Se+(Math.random()-.5)*(ye?26:3)),at+=1,v.play("release",f(ke.x,ke.z))}S>rt.last&&!Me&&(Me=!0,re("One lantern is left, over the Ferry Steps. It is yours to light.",5)),S>rt.ends&&Z<0&&te(!1),ee=Math.max(ee,Math.min(.98,S/rt.ends*.98)),ua(k),ht(k,oe),ca(k,l.berth?0:Math.min(1,Math.hypot(oe.move.x,oe.move.y))),pe(k),qe(oe),Z>=0&&(Z+=k,Z>rt.epilogue&&Ge())}},idle(k){l.speed*=Math.exp(-k),ua(k),lt.update(k,C,l,-1,{more:!1,near:-1,rain:w.rain,lights:Be.seen});const oe=n.reducedMotion?0:1;if(!(H&&n.reducedMotion))if(H){const me=nt[si],ye=Math.atan2(me.x-l.x,me.z-l.z)+Math.sin(C*.09)*.45*oe;St+=Tn(ye,St)*(1-Math.exp(-k*.4))}else St+=k*.035*oe;oe>0&&(bt+=(.17-bt)*Math.min(1,k*.5)),Ss(k,n.reducedMotion,hn+5,Nn,Xn),ca(k,0)},snapshot(){return{score:Math.max(0,Math.floor(O)),progress:ee,health:1,stats:{carried:K,aboard:lt.aboard.length,waiting:lt.waiting.length,lanternsLit:le,lanternsByYou:j,orangesDelivered:se==="done"||se==="landing"?1:0,bellRings:F,keeperAnswered:J?1:0,fireworksSeconds:Math.floor(B),jettiesVisited:D.size,moored:ze>=0?1:0,distance:Math.round(N),x:Math.round(l.x*10)/10,z:Math.round(l.z*10)/10,heading:Math.round(l.heading*100)/100,hour:Math.round(S),pods:Ze,candles:De,podsNetted:je,podsAdrift:Be.pods.length,liliesPlanted:Be.planted,liliesOpen:Be.lights.filter(k=>k.opened).length,tea:Je?1:0,bellCalls:Rt,aimsMet:P.met,skyLanterns:at,rain:Math.round(w.rain*100)/100}}},resize(k,oe){xn=oe>k,t.fov=xn?62:50,hn=xn?13:11.5,Xn=xn?0:4.5,Nn=xn?6.6:1.6,t.updateProjectionMatrix()}};l.putAt(-6,4,-Math.PI/2+.25),St=-2.3,bt=.17;for(const k of[si,Yr,Kr,kp,Mn.town,Mn.stalls,Mn.buoys+2,Mn.buoys+6])s.lanterns.light(k,-30);for(const[k,oe]of[[-10.5,.5],[-13,8],[-3,10.5],[-18,2],[2,-3]]){const me=Be.plant(k,oe);me.grown=1,me.opened=!0}return i.set(x,l.x,l.z,0,ws.setRGB(0,0,0),w),Ss(0,!0,hn+5,Nn,Xn),We}const bR={title:"Night Ferry",tagline:"One slow evening on a harbour of paper lanterns",briefing:"Row a small wooden ferry until the last lantern is lit. Carry whoever waves, plant lily lights with the candles they leave, and stop for the fireworks. Nothing is lost by drifting.",theme:{accent:"#ffb35c",ink:"#f6ead2",surface:"#141a33"},actions:{primary:"Net",secondary:"Plant",jump:"Bell",use:"Moor"},setup:AR},CR=["primary","secondary","jump","dash","use"],fx=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],dx={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},qu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},RR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Wf=56,PR=.16;class LR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Wf);this.stickVector={x:s/a*(l/Wf),y:-o/a*(l/Wf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)qu[g]&&a.add(qu[g]);for(const g of this.tapped)qu[g]&&a.add(qu[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const M=E=>Math.abs(g.axes[E]??0)>PR?g.axes[E]:0,v=M(0),f=M(1),m=M(2),_=M(3);let y=v!==0||f!==0||m!==0||_!==0;i+=v,r-=f,s+=m*2.6*e,o-=_*1.8*e;for(const[E,S]of Object.entries(RR))(h=g.buttons[Number(E)])!=null&&h.pressed&&(a.add(S),y=!0);(p=g.buttons[9])!=null&&p.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:o*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const NR=[],Xf={items:NR},px=Xf==null?void 0:Xf.items,Tm=(Array.isArray(px)?px:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),DR=new Set(Tm.map(n=>n.id)),mx=Tm.some(n=>n.kind==="coin"),$u={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},IR={low:1,medium:1.5,high:2},UR={low:1e6,medium:16e5,high:16e5},$p=new Set,qn=n=>(n&&$p.size<4e3&&$p.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...$p],writable:!1,configurable:!1});function Ne(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function FR(n,e){var pe;await rM();let t={...$u},i={},r=0;try{const I=JSON.parse(Dn.loadSaved()||"{}");if(I&&typeof I=="object"){const X=I.settings||{};t={volume:typeof X.volume=="number"?Math.min(1,Math.max(0,X.volume)):$u.volume,sensitivity:typeof X.sensitivity=="number"?Math.min(3,Math.max(.2,X.sensitivity)):$u.sensitivity,invertY:X.invertY===!0,quality:["low","medium","high"].includes(X.quality)?X.quality:$u.quality,reducedMotion:typeof X.reducedMotion=="boolean"?X.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},I.store&&typeof I.store=="object"&&(i=I.store),typeof I.best=="number"&&Number.isFinite(I.best)&&(r=Math.max(0,Math.floor(I.best)))}}catch{}const s=()=>Dn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ne("canvas",{id:"toki-view",tabindex:0}),c=Ne("canvas",{id:"toki-hud-canvas"}),d=Ne("div",{class:"toki-objective"}),h=Ne("div",{class:"toki-meters"}),p=Ne("div",{class:"toki-counters"}),g=Ne("div",{class:"toki-say",role:"status"}),M=Ne("div",{class:"toki-crosshair",hidden:!0}),v=Ne("div",{class:"toki-say-room"},[g]),f=Ne("div",{id:"toki-hud"},[d,h,p,v,M]),m=Ne("div",{class:"toki-safe"}),_=Ne("div",{class:"toki-stick",hidden:!0},[Ne("div",{class:"toki-knob"})]),y=Ne("div",{class:"toki-touch-buttons",hidden:!0}),E=Ne("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Bt()}),S=Ne("div",{id:"toki-screen",hidden:!0}),x=Ne("div",{id:"toki-shell"},[u,c,f,_,y,E,S,m]);x.style.setProperty("--accent",n.theme.accent),x.style.setProperty("--ink",n.theme.ink),x.style.setProperty("--surface",n.theme.surface),e.replaceChildren(x),document.title=n.title;const w=new sC({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=t.quality!=="low",w.shadowMap.type=N_,w.toneMapping=xh,w.info.autoReset=!1;let P=1,C=0,U=!1;const H=()=>{const I=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),X=Math.sqrt(UR[t.quality]/I),he=Math.min(window.devicePixelRatio||1,IR[t.quality],X)*P;Math.abs(he-w.getPixelRatio())>.01&&w.setPixelRatio(he)};H();const Z=new AudioContext,O=Z.createGain(),ee=Z.createAnalyser();ee.fftSize=512,O.gain.value=t.volume,O.connect(ee),ee.connect(Z.destination);const le=new Float32Array(ee.fftSize);let j=0;const K=new Map,N=new Map;let F=0,B=null,se=!1;const xe=[],J=()=>{const I=x.getBoundingClientRect(),X=e.clientWidth||1,he=e.clientHeight||1,$=Nn=>{const xn=Nn.getBoundingClientRect();return xn.width<1||xn.height<1?null:Object.freeze({left:Math.floor(xn.left-I.left),top:Math.floor(xn.top-I.top),right:Math.ceil(xn.right-I.left),bottom:Math.ceil(xn.bottom-I.top)})},ce=window.getComputedStyle(m),Re=Nn=>Math.max(0,Math.round(parseFloat(Nn)||0)),_e=Object.freeze({top:Re(ce.paddingTop),right:Re(ce.paddingRight),bottom:Re(ce.paddingBottom),left:Re(ce.paddingLeft)}),Be=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),wt=$(d),lt=$(h),Mt=$(p),St=$(v),bt=$(y),ii=$(E);let Wn=_e.left,Ft=_e.top,hn=X-_e.right,Xn=he-_e.bottom;for(const Nn of[wt,ii,Mt,lt,St])Nn&&(Nn.top+Nn.bottom<he?Ft=Math.max(Ft,Nn.bottom):Xn=Math.min(Xn,Nn.top));return bt&&bt.top<Xn&&bt.bottom>Ft&&((bt.left-Wn)*(Xn-Ft)>=(hn-Wn)*(bt.top-Ft)?hn=Math.min(hn,bt.left):Xn=bt.top),hn=Math.max(Wn,hn),Xn=Math.max(Ft,Xn),Object.freeze({width:X,height:he,shape:Be==="upright"||Be==="short"?Be:"wide",touch:!E.hidden,inset:_e,objective:wt,meters:lt,counters:Mt,say:St,actions:bt,pause:ii,free:Object.freeze({left:Wn,top:Ft,right:hn,bottom:Xn})})},de={layout(){return B??(B=J())},onLayout(I){typeof I=="function"&&xe.length<8&&xe.push(I)},objective(I){d.textContent!==I&&(B=null),d.textContent=qn(I),d.hidden=!I},meter(I,X,he){let $=K.get(I);if(he===null){$==null||$.row.remove(),K.delete(I),B=null;return}if(!$){B=null;const ce=Ne("div",{class:"toki-meter-fill"}),Re=Ne("div",{class:"toki-meter"},[Ne("span",{text:qn(X)}),Ne("div",{class:"toki-meter-track"},[ce])]);h.append(Re),$={row:Re,fill:ce},K.set(I,$)}$.fill.style.width=`${Math.round(Math.min(1,Math.max(0,he))*100)}%`},counter(I,X,he){let $=N.get(I);if(he===null){$==null||$.row.remove(),N.delete(I),B=null;return}if(!$){B=null;const ce=Ne("strong"),Re=Ne("div",{class:"toki-counter"},[Ne("span",{text:qn(X)}),ce]);p.append(Re),$={row:Re,value:ce},N.set(I,$)}$.value.textContent!==he&&(($.value.textContent||"").length!==he.length&&(B=null),$.value.textContent=qn(he))},say(I,X=4){g.textContent=qn(I),g.hidden=!I,B=null,window.clearTimeout(F),I&&(F=window.setTimeout(()=>{g.hidden=!0,B=null},X*1e3))},crosshair(I){M.hidden=!I},canvas:c},ge=()=>{var I;de.objective("");for(const X of[...K.keys()])de.meter(X,"",null);for(const X of[...N.keys()])de.counter(X,"",null);de.say(""),de.crosshair(!1),(I=c.getContext("2d"))==null||I.clearRect(0,0,c.width,c.height)};let Me=a?"preview":"title",ve=!1,Ce={title:"",reason:"",results:[],newBest:!1};const Ze=(I,X)=>typeof I=="string"||typeof I=="number"?String(I).replace(/\s+/g," ").trim().slice(0,X):"",De={renderer:w,audio:{ctx:Z,out:O},hud:de,owns:I=>DR.has(I)&&Dn.owns(I),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(I,X){const he=document.createElement("canvas");return he.width=Math.max(1,Math.min(4096,Math.floor(I))),he.height=Math.max(1,Math.min(4096,Math.floor(X))),he},end(I){if(Me!=="playing")return;Me="ended",ve=!!(I!=null&&I.won),Qe.releaseAll(),At();const X=Math.max(0,Math.floor(tt.snapshot().score||0)),he=(Array.isArray(I==null?void 0:I.results)?I.results:[]).slice(0,6).map(ce=>({label:Ze(ce==null?void 0:ce.label,24),value:Ze(ce==null?void 0:ce.value,24)})).filter(ce=>ce.label&&ce.value),$=X>r;$&&(r=X,s()),Ce={title:Ze(I==null?void 0:I.title,40),reason:Ze(I==null?void 0:I.reason,160),results:he,newBest:$},Dn.gameOver(X,ve),fe("ended")},store:{get:I=>i[I],set(I,X){I.length>32||Object.keys(i).length>=16&&!(I in i)||(i[I]=typeof X=="string"?X.slice(0,120):X,s())}}};if(a){const I=(o.get("preview")||"").split(",").filter(Boolean);Dn.setOwnedForPreview(I),f.hidden=!0;const X=new om;X.background=new Le(1645345),X.add(new py(14673663,2105898,1.1));const he=new Np(16777215,2.4);he.position.set(3,5,4),he.castShadow=!0,X.add(he);const $=new Np(10467327,1.2);$.position.set(-4,2,-3),X.add($);const ce=new mn(new kl(1.6,48),new Qc({color:2369070,roughness:.9}));ce.rotation.x=-Math.PI/2,ce.receiveShadow=!0,X.add(ce);const Re=n.preview?n.preview(De,I):new tn,_e=new ys().setFromObject(Re),Be=_e.getSize(new L),wt=_e.getCenter(new L),lt=1.5/Math.max(Be.x,Be.y,Be.z,.001),Mt=new tn;Re.position.sub(wt),Mt.add(Re),Mt.scale.setScalar(lt),Mt.position.y=Be.y*lt/2+.02,X.add(Mt);const St=new ai(38,1,.1,50);St.position.set(2.1,1.5,2.6),St.lookAt(0,.7,0);const bt=()=>{const Ft=e.clientWidth||1,hn=e.clientHeight||1;w.setSize(Ft,hn,!1),St.aspect=Ft/hn,St.updateProjectionMatrix()};new ResizeObserver(bt).observe(e),bt();let ii=0;const Wn=Ft=>{l||(Mt.rotation.y=Ft*6e-4),w.info.reset(),w.render(X,St),ii+=1,Dn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:ii,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,look:Ju,audioPeak:0,camera:[St.position.x,St.position.y,St.position.z],yaw:0,pitch:0,device:"keyboard"}),ii===3&&Dn.ready(),window.requestAnimationFrame(Wn)};window.requestAnimationFrame(Wn);return}const Je=CR.filter(I=>typeof n.actions[I]=="string"),Qe=new LR({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{Me==="playing"?Bt():Me==="paused"&&at==="pause"&&nn()},onTouch:()=>{vt=!0,Te()},onStick:I=>{_.hidden=!I,I&&(_.style.left=`${I.x}px`,_.style.top=`${I.y}px`,_.firstElementChild.style.transform=`translate(${I.dx}px, ${I.dy}px)`)}});for(const I of Je){const X=Ne("button",{type:"button",class:`toki-touch toki-touch-${I}`,text:qn(n.actions[I])}),he=$=>ce=>{ce.preventDefault(),Qe.setTouchAction(I,$)};X.addEventListener("pointerdown",he(!0));for(const $ of["pointerup","pointercancel","pointerleave"])X.addEventListener($,he(!1));y.append(X)}let je=!1;const Rt=()=>{var I;if(Qe.device==="keyboard")try{const X=u.requestPointerLock();(I=X==null?void 0:X.catch)==null||I.call(X,()=>{})}catch{}},At=()=>{document.pointerLockElement&&document.exitPointerLock(),je=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?je=!0:je&&Me==="playing"&&(je=!1,Bt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Me==="playing"&&Bt()}),u.addEventListener("pointerdown",I=>{window.focus(),Me==="playing"&&I.pointerType==="mouse"&&Rt()});const tt=n.setup(De),ot={};for(const I of n.options||[])ot[I.id]=((pe=I.choices[0])==null?void 0:pe.id)??"";let jt=0,Pt=0;const kt=()=>{ge(),Qe.releaseAll(),tt.start({...ot}),jt=0,Pt=0,j=0,Me="playing",fe(null),Z.resume(),Dn.gameplayStart(),Rt(),U=!1,C=0},Bt=()=>{Me==="playing"&&(Me="paused",Qe.releaseAll(),At(),Z.suspend(),fe("pause"))},nn=()=>{Me==="paused"&&(Me="playing",fe(null),Z.resume(),Rt())},Y=()=>{ge(),Me="title",Z.resume(),fe("title")};Dn.onPause(()=>Bt()),Dn.onContinue(()=>{Me!=="ended"||ve||!mx||!tt.resume||(Qe.releaseAll(),tt.resume(),Me="playing",fe(null),Z.resume())}),window.addEventListener("keydown",I=>{I.code!=="Enter"||I.repeat||at!=="title"&&at!=="ended"&&at!=="pause"||(I.preventDefault(),at==="pause"?nn():kt())});const Ht=I=>{var X;I&&(window.parent===window||(X=navigator.userActivation)!=null&&X.hasBeenActive)&&I.focus({preventScroll:!0})};let at=null,vt=!1;function Te(){const I=vt&&at===null;y.hidden===I&&(B=null,se=!0),y.hidden=!I,E.hidden=!I}let xt="title";const Fe=(I,X,he,$=!1)=>Ne("button",{id:I,type:"button",class:$?"toki-button toki-primary":"toki-button",text:X,onclick:he}),ze=(I,X,he,$)=>Ne("div",{class:"toki-field"},[Ne("span",{class:"toki-label",text:I}),Ne("div",{class:"toki-segmented",role:"group","aria-label":I},X.map(ce=>Ne("button",{type:"button",class:"toki-segment","aria-pressed":String(he()===ce.id),text:ce.label,onclick:()=>{$(ce.id),fe(at)}})))]),R=(I,X,he,$,ce,Re)=>{const _e=Ne("input",{type:"range",min:X,max:he,step:$,value:ce,"aria-label":I,oninput:()=>{Re(Number(_e.value)),s()}});return Ne("label",{class:"toki-field"},[Ne("span",{class:"toki-label",text:I}),_e])},T=(I,X,he)=>{const $=Ne("input",{type:"checkbox","aria-label":I,oninput:()=>{he($.checked),s()}});return $.checked=X,Ne("label",{class:"toki-field toki-toggle"},[Ne("span",{class:"toki-label",text:I}),$])},Q=()=>Tm.length>0&&Dn.hasStore()?Fe("toki-store","Store",()=>Dn.openStore()):null;function fe(I){if(at=I,Te(),S.hidden=I===null,S.dataset.screen=I??"",f.hidden=Me!=="playing"&&Me!=="paused",B=null,I===null){S.replaceChildren(),Ht(u);return}let X;if(I==="title")X=Ne("div",{class:"toki-panel toki-title"},[Ne("h1",{text:qn(n.title)}),Ne("p",{class:"toki-tagline",text:qn(n.tagline)}),Ne("p",{class:"toki-briefing",text:qn(n.briefing)}),...(n.options||[]).map(he=>ze(qn(he.label),he.choices.map($=>({id:$.id,label:qn($.label)})),()=>ot[he.id],$=>{ot[he.id]=$})),Ne("div",{class:"toki-row"},[Fe("toki-play","Play",kt,!0),Q(),Fe("toki-settings","Settings",()=>{xt="title",fe("settings")}),Fe("toki-controls","Controls",()=>{xt="title",fe("controls")})])]);else if(I==="pause")X=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Paused"}),Ne("div",{class:"toki-column"},[Fe("toki-resume","Resume",nn,!0),Q(),Fe("toki-settings","Settings",()=>{xt="pause",fe("settings")}),Fe("toki-controls","Controls",()=>{xt="pause",fe("controls")}),Fe("toki-restart","Restart",kt),Fe("toki-title","Quit to title",Y)])]);else if(I==="ended"){const he=Math.max(0,Math.floor(tt.snapshot().score||0)),$=ce=>ce.toLocaleString("en-US");X=Ne("div",{class:`toki-panel toki-ended ${ve?"toki-won":"toki-lost"}`},[Ne("p",{class:"toki-tagline",text:ve?"Run complete":"Run over"}),Ne("h2",{text:qn(Ce.title)||(ve?"You made it":"Not this time")}),Ce.reason?Ne("p",{class:"toki-briefing",text:qn(Ce.reason)}):null,Ne("div",{class:"toki-scoreline"},[Ne("div",{class:"toki-score"},[Ne("span",{class:"toki-label",text:"Score"}),Ne("strong",{text:$(he)})]),Ne("div",{class:"toki-score toki-best"},[Ne("span",{class:"toki-label",text:Ce.newBest?"New best":"Best"}),Ne("strong",{text:$(Math.max(r,he))})])]),Ce.results.length?Ne("dl",{class:"toki-results"},Ce.results.flatMap(ce=>[Ne("dt",{text:qn(ce.label)}),Ne("dd",{text:qn(ce.value)})])):null,Ne("div",{class:"toki-row"},[Fe("toki-again","Play again",kt,!0),!ve&&mx&&tt.resume&&Dn.hasContinue()?Fe("toki-continue","Continue",()=>Dn.offerContinue()):null,Q(),Fe("toki-title","Title",Y)])])}else if(I==="settings")X=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Settings"}),R("Volume",0,1,.05,t.volume,he=>{t.volume=he,O.gain.value=he}),R("Look sensitivity",.2,3,.1,t.sensitivity,he=>{t.sensitivity=he}),T("Invert look up and down",t.invertY,he=>{t.invertY=he}),ze("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,he=>{t.quality=he,w.shadowMap.enabled=he!=="low",P=1,U=!1,C=0,H(),s()}),T("Reduce motion",t.reducedMotion,he=>{t.reducedMotion=he}),Ne("div",{class:"toki-row"},[Fe("toki-back","Back",()=>fe(xt),!0)])]);else{const he=[["Move",fx[0][1],"Left stick"],["Look",fx[1][1],"Right stick"],...Je.map($=>[n.actions[$],dx[$].keyboard,dx[$].controller]),["Pause","Esc or P","Start"]];X=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Controls"}),Ne("table",{class:"toki-table"},[Ne("thead",{},[Ne("tr",{},[Ne("th",{text:""}),Ne("th",{text:"Keyboard and mouse"}),Ne("th",{text:"Controller"})])]),Ne("tbody",{},he.map(([$,ce,Re])=>Ne("tr",{},[Ne("th",{text:$}),Ne("td",{text:ce}),Ne("td",{text:Re})])))]),Ne("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ne("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ne("div",{class:"toki-row"},[Fe("toki-back","Back",()=>fe(xt),!0)])])}S.replaceChildren(X),S.scrollTop=0,Ht(X.querySelector(".toki-primary"))}const ue=()=>{var he;const I=e.clientWidth||1,X=e.clientHeight||1;H(),w.setSize(I,X,!1),tt.camera.aspect=I/X,tt.camera.updateProjectionMatrix(),c.width=I,c.height=X,B=null,se=!0,(he=tt.resize)==null||he.call(tt,I,X)};new ResizeObserver(ue).observe(e),ue();const we=new L,D=new L;let z=Ju;const W=()=>{const I=tt.scene,X={...Ju,environment:I.environment!==null,fog:I.fog!==null,post:typeof tt.render=="function"};return I.traverseVisible(he=>{if(he instanceof Mh){X.lights+=1,he.castShadow&&(X.shadowLights+=1);return}if(!(he instanceof mn))return;X.meshes+=1,he.castShadow&&(X.casters+=1);const $=Array.isArray(he.material)?he.material[0]:he.material;$&&($ instanceof Qc?(X.lit+=1,($.map||$.bumpMap||$.normalMap||$.roughnessMap)&&(X.textured+=1),($.bumpMap||$.normalMap)&&(X.relief+=1),(X.environment||$.envMap)&&(X.reflecting+=1)):$ instanceof iE||$ instanceof nE||$ instanceof Ev?(X.lit+=1,($.map||$.bumpMap||$.normalMap)&&(X.textured+=1),($.bumpMap||$.normalMap)&&(X.relief+=1),!($ instanceof Ev)&&$.envMap&&(X.reflecting+=1)):$ instanceof _h?X.unlit+=1:X.custom+=1)}),X},ne=[];let b=performance.now(),V=0,q=0;const re=I=>{var wt;const X=(I-b)/1e3;b=I;const he=Math.min(Math.max(X,0),1/20);if(q+=1,se){se=!1;const lt=de.layout();for(const Mt of xe)Mt(lt)}Me==="playing"?(Qe.beginFrame(he),tt.update(he,Qe),jt+=1,Pt+=he):(Me==="title"||Me==="ended")&&((wt=tt.idle)==null||wt.call(tt,he)),w.info.reset(),tt.render?tt.render(w):w.render(tt.scene,tt.camera);const $=X>.25;Me!=="paused"&&!$&&(ne.push(X),ne.length>90&&ne.shift());const ce=ne.reduce((lt,Mt)=>lt+Mt,0)/Math.max(1,ne.length),Re=ce>0?1/ce:0;if(q%6===0&&Z.state==="running"){ee.getFloatTimeDomainData(le);let lt=0;for(let Mt=0;Mt<le.length;Mt+=1)lt+=le[Mt]*le[Mt];j=Math.max(j,Math.sqrt(lt/le.length))}if($)V=0;else if(Me!=="paused"&&ne.length>=45&&!U){if(C>0)Re<C*1.1&&(U=!0,P=1,H(),ne.length=0),C=0,V=0;else if(V=Re<50?V+X:0,V>1.5&&P>.5){const lt=P===1;lt&&(C=Re),P=Math.max(.5,P*(lt?.7:.85)),H(),V=0,ne.length=0}}(q===2||q%60===0)&&(z=W());const _e=tt.snapshot();tt.camera.getWorldPosition(D),tt.camera.getWorldDirection(we);const Be={phase:Me,score:Math.max(0,Math.floor(_e.score||0)),progress:Math.min(1,Math.max(0,_e.progress||0)),health:Math.min(1,Math.max(0,_e.health??1)),stats:_e.stats||{},tick:jt,runSeconds:Pt,fps:Re,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,look:z,audioPeak:j,camera:[D.x,D.y,D.z],yaw:Math.atan2(we.x,we.z),pitch:Math.asin(Math.max(-1,Math.min(1,we.y))),device:Qe.device};Dn.report(Be),q===2&&Dn.ready(),window.requestAnimationFrame(re)};fe("title"),window.requestAnimationFrame(re)}function OR(){const n=Ha.useRef(null),e=Ha.useRef(!1);return Ha.useEffect(()=>{e.current||!n.current||(e.current=!0,FR(bR,n.current))},[]),bx.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}L_(document.getElementById("root")).render(bx.jsx(OR,{}));
