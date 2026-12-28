(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function Yv(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var f0={exports:{}},Cc={},h0={exports:{}},qe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wo=Symbol.for("react.element"),qv=Symbol.for("react.portal"),Zv=Symbol.for("react.fragment"),Qv=Symbol.for("react.strict_mode"),Jv=Symbol.for("react.profiler"),eS=Symbol.for("react.provider"),tS=Symbol.for("react.context"),nS=Symbol.for("react.forward_ref"),iS=Symbol.for("react.suspense"),rS=Symbol.for("react.memo"),sS=Symbol.for("react.lazy"),Lp=Symbol.iterator;function aS(t){return t===null||typeof t!="object"?null:(t=Lp&&t[Lp]||t["@@iterator"],typeof t=="function"?t:null)}var p0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},m0=Object.assign,g0={};function ua(t,e,n){this.props=t,this.context=e,this.refs=g0,this.updater=n||p0}ua.prototype.isReactComponent={};ua.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ua.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function x0(){}x0.prototype=ua.prototype;function ih(t,e,n){this.props=t,this.context=e,this.refs=g0,this.updater=n||p0}var rh=ih.prototype=new x0;rh.constructor=ih;m0(rh,ua.prototype);rh.isPureReactComponent=!0;var Ip=Array.isArray,_0=Object.prototype.hasOwnProperty,sh={current:null},v0={key:!0,ref:!0,__self:!0,__source:!0};function S0(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)_0.call(e,i)&&!v0.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:wo,type:t,key:s,ref:a,props:r,_owner:sh.current}}function oS(t,e){return{$$typeof:wo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function ah(t){return typeof t=="object"&&t!==null&&t.$$typeof===wo}function lS(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Up=/\/+/g;function Zc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?lS(""+t.key):e.toString(36)}function Tl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case wo:case qv:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+Zc(a,0):i,Ip(r)?(n="",t!=null&&(n=t.replace(Up,"$&/")+"/"),Tl(r,e,n,"",function(c){return c})):r!=null&&(ah(r)&&(r=oS(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Up,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Ip(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+Zc(s,o);a+=Tl(s,e,n,l,r)}else if(l=aS(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+Zc(s,o++),a+=Tl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Io(t,e,n){if(t==null)return t;var i=[],r=0;return Tl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function cS(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var xn={current:null},Al={transition:null},uS={ReactCurrentDispatcher:xn,ReactCurrentBatchConfig:Al,ReactCurrentOwner:sh};function y0(){throw Error("act(...) is not supported in production builds of React.")}qe.Children={map:Io,forEach:function(t,e,n){Io(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Io(t,function(){e++}),e},toArray:function(t){return Io(t,function(e){return e})||[]},only:function(t){if(!ah(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};qe.Component=ua;qe.Fragment=Zv;qe.Profiler=Jv;qe.PureComponent=ih;qe.StrictMode=Qv;qe.Suspense=iS;qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=uS;qe.act=y0;qe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=m0({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=sh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)_0.call(e,l)&&!v0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:wo,type:t.type,key:r,ref:s,props:i,_owner:a}};qe.createContext=function(t){return t={$$typeof:tS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:eS,_context:t},t.Consumer=t};qe.createElement=S0;qe.createFactory=function(t){var e=S0.bind(null,t);return e.type=t,e};qe.createRef=function(){return{current:null}};qe.forwardRef=function(t){return{$$typeof:nS,render:t}};qe.isValidElement=ah;qe.lazy=function(t){return{$$typeof:sS,_payload:{_status:-1,_result:t},_init:cS}};qe.memo=function(t,e){return{$$typeof:rS,type:t,compare:e===void 0?null:e}};qe.startTransition=function(t){var e=Al.transition;Al.transition={};try{t()}finally{Al.transition=e}};qe.unstable_act=y0;qe.useCallback=function(t,e){return xn.current.useCallback(t,e)};qe.useContext=function(t){return xn.current.useContext(t)};qe.useDebugValue=function(){};qe.useDeferredValue=function(t){return xn.current.useDeferredValue(t)};qe.useEffect=function(t,e){return xn.current.useEffect(t,e)};qe.useId=function(){return xn.current.useId()};qe.useImperativeHandle=function(t,e,n){return xn.current.useImperativeHandle(t,e,n)};qe.useInsertionEffect=function(t,e){return xn.current.useInsertionEffect(t,e)};qe.useLayoutEffect=function(t,e){return xn.current.useLayoutEffect(t,e)};qe.useMemo=function(t,e){return xn.current.useMemo(t,e)};qe.useReducer=function(t,e,n){return xn.current.useReducer(t,e,n)};qe.useRef=function(t){return xn.current.useRef(t)};qe.useState=function(t){return xn.current.useState(t)};qe.useSyncExternalStore=function(t,e,n){return xn.current.useSyncExternalStore(t,e,n)};qe.useTransition=function(){return xn.current.useTransition()};qe.version="18.3.1";h0.exports=qe;var ge=h0.exports;const dS=Yv(ge);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fS=ge,hS=Symbol.for("react.element"),pS=Symbol.for("react.fragment"),mS=Object.prototype.hasOwnProperty,gS=fS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,xS={key:!0,ref:!0,__self:!0,__source:!0};function M0(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)mS.call(e,i)&&!xS.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:hS,type:t,key:s,ref:a,props:r,_owner:gS.current}}Cc.Fragment=pS;Cc.jsx=M0;Cc.jsxs=M0;f0.exports=Cc;var E=f0.exports,E0={exports:{}},Hn={},w0={exports:{}},b0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(O,B){var W=O.length;O.push(B);e:for(;0<W;){var q=W-1>>>1,ee=O[q];if(0<r(ee,B))O[q]=B,O[W]=ee,W=q;else break e}}function n(O){return O.length===0?null:O[0]}function i(O){if(O.length===0)return null;var B=O[0],W=O.pop();if(W!==B){O[0]=W;e:for(var q=0,ee=O.length,J=ee>>>1;q<J;){var X=2*(q+1)-1,le=O[X],re=X+1,xe=O[re];if(0>r(le,W))re<ee&&0>r(xe,le)?(O[q]=xe,O[re]=W,q=re):(O[q]=le,O[X]=W,q=X);else if(re<ee&&0>r(xe,W))O[q]=xe,O[re]=W,q=re;else break e}}return B}function r(O,B){var W=O.sortIndex-B.sortIndex;return W!==0?W:O.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],d=1,u=null,f=3,p=!1,m=!1,v=!1,g=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,x=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(O){for(var B=n(c);B!==null;){if(B.callback===null)i(c);else if(B.startTime<=O)i(c),B.sortIndex=B.expirationTime,e(l,B);else break;B=n(c)}}function y(O){if(v=!1,S(O),!m)if(n(l)!==null)m=!0,I(b);else{var B=n(c);B!==null&&H(y,B.startTime-O)}}function b(O,B){m=!1,v&&(v=!1,h(M),M=-1),p=!0;var W=f;try{for(S(B),u=n(l);u!==null&&(!(u.expirationTime>B)||O&&!D());){var q=u.callback;if(typeof q=="function"){u.callback=null,f=u.priorityLevel;var ee=q(u.expirationTime<=B);B=t.unstable_now(),typeof ee=="function"?u.callback=ee:u===n(l)&&i(l),S(B)}else i(l);u=n(l)}if(u!==null)var J=!0;else{var X=n(c);X!==null&&H(y,X.startTime-B),J=!1}return J}finally{u=null,f=W,p=!1}}var w=!1,_=null,M=-1,P=5,C=-1;function D(){return!(t.unstable_now()-C<P)}function R(){if(_!==null){var O=t.unstable_now();C=O;var B=!0;try{B=_(!0,O)}finally{B?L():(w=!1,_=null)}}else w=!1}var L;if(typeof x=="function")L=function(){x(R)};else if(typeof MessageChannel<"u"){var k=new MessageChannel,z=k.port2;k.port1.onmessage=R,L=function(){z.postMessage(null)}}else L=function(){g(R,0)};function I(O){_=O,w||(w=!0,L())}function H(O,B){M=g(function(){O(t.unstable_now())},B)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(O){O.callback=null},t.unstable_continueExecution=function(){m||p||(m=!0,I(b))},t.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<O?Math.floor(1e3/O):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(O){switch(f){case 1:case 2:case 3:var B=3;break;default:B=f}var W=f;f=B;try{return O()}finally{f=W}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(O,B){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var W=f;f=O;try{return B()}finally{f=W}},t.unstable_scheduleCallback=function(O,B,W){var q=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?q+W:q):W=q,O){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=W+ee,O={id:d++,callback:B,priorityLevel:O,startTime:W,expirationTime:ee,sortIndex:-1},W>q?(O.sortIndex=W,e(c,O),n(l)===null&&O===n(c)&&(v?(h(M),M=-1):v=!0,H(y,W-q))):(O.sortIndex=ee,e(l,O),m||p||(m=!0,I(b))),O},t.unstable_shouldYield=D,t.unstable_wrapCallback=function(O){var B=f;return function(){var W=f;f=B;try{return O.apply(this,arguments)}finally{f=W}}}})(b0);w0.exports=b0;var _S=w0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vS=ge,kn=_S;function ue(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var T0=new Set,qa={};function os(t,e){Zs(t,e),Zs(t+"Capture",e)}function Zs(t,e){for(qa[t]=e,t=0;t<e.length;t++)T0.add(e[t])}var Xi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ld=Object.prototype.hasOwnProperty,SS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Fp={},Op={};function yS(t){return ld.call(Op,t)?!0:ld.call(Fp,t)?!1:SS.test(t)?Op[t]=!0:(Fp[t]=!0,!1)}function MS(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function ES(t,e,n,i){if(e===null||typeof e>"u"||MS(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function _n(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var Zt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Zt[t]=new _n(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Zt[e]=new _n(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Zt[t]=new _n(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Zt[t]=new _n(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Zt[t]=new _n(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Zt[t]=new _n(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Zt[t]=new _n(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Zt[t]=new _n(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Zt[t]=new _n(t,5,!1,t.toLowerCase(),null,!1,!1)});var oh=/[\-:]([a-z])/g;function lh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(oh,lh);Zt[e]=new _n(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(oh,lh);Zt[e]=new _n(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(oh,lh);Zt[e]=new _n(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Zt[t]=new _n(t,1,!1,t.toLowerCase(),null,!1,!1)});Zt.xlinkHref=new _n("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Zt[t]=new _n(t,1,!1,t.toLowerCase(),null,!0,!0)});function ch(t,e,n,i){var r=Zt.hasOwnProperty(e)?Zt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(ES(e,n,r,i)&&(n=null),i||r===null?yS(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Zi=vS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Uo=Symbol.for("react.element"),As=Symbol.for("react.portal"),Rs=Symbol.for("react.fragment"),uh=Symbol.for("react.strict_mode"),cd=Symbol.for("react.profiler"),A0=Symbol.for("react.provider"),R0=Symbol.for("react.context"),dh=Symbol.for("react.forward_ref"),ud=Symbol.for("react.suspense"),dd=Symbol.for("react.suspense_list"),fh=Symbol.for("react.memo"),rr=Symbol.for("react.lazy"),C0=Symbol.for("react.offscreen"),kp=Symbol.iterator;function ga(t){return t===null||typeof t!="object"?null:(t=kp&&t[kp]||t["@@iterator"],typeof t=="function"?t:null)}var At=Object.assign,Qc;function Na(t){if(Qc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Qc=e&&e[1]||""}return`
`+Qc+t}var Jc=!1;function eu(t,e){if(!t||Jc)return"";Jc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Jc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Na(t):""}function wS(t){switch(t.tag){case 5:return Na(t.type);case 16:return Na("Lazy");case 13:return Na("Suspense");case 19:return Na("SuspenseList");case 0:case 2:case 15:return t=eu(t.type,!1),t;case 11:return t=eu(t.type.render,!1),t;case 1:return t=eu(t.type,!0),t;default:return""}}function fd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Rs:return"Fragment";case As:return"Portal";case cd:return"Profiler";case uh:return"StrictMode";case ud:return"Suspense";case dd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case R0:return(t.displayName||"Context")+".Consumer";case A0:return(t._context.displayName||"Context")+".Provider";case dh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case fh:return e=t.displayName||null,e!==null?e:fd(t.type)||"Memo";case rr:e=t._payload,t=t._init;try{return fd(t(e))}catch{}}return null}function bS(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return fd(e);case 8:return e===uh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function yr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function P0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function TS(t){var e=P0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Fo(t){t._valueTracker||(t._valueTracker=TS(t))}function N0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=P0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Yl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function hd(t,e){var n=e.checked;return At({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Bp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=yr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function D0(t,e){e=e.checked,e!=null&&ch(t,"checked",e,!1)}function pd(t,e){D0(t,e);var n=yr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?md(t,e.type,n):e.hasOwnProperty("defaultValue")&&md(t,e.type,yr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function zp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function md(t,e,n){(e!=="number"||Yl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Da=Array.isArray;function Hs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+yr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function gd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ue(91));return At({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Hp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ue(92));if(Da(n)){if(1<n.length)throw Error(ue(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:yr(n)}}function L0(t,e){var n=yr(e.value),i=yr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Gp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function I0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function xd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?I0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Oo,U0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Oo=Oo||document.createElement("div"),Oo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Oo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Za(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ba={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},AS=["Webkit","ms","Moz","O"];Object.keys(Ba).forEach(function(t){AS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ba[e]=Ba[t]})});function F0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ba.hasOwnProperty(t)&&Ba[t]?(""+e).trim():e+"px"}function O0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=F0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var RS=At({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function _d(t,e){if(e){if(RS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ue(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ue(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ue(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ue(62))}}function vd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sd=null;function hh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var yd=null,Gs=null,Vs=null;function Vp(t){if(t=Ao(t)){if(typeof yd!="function")throw Error(ue(280));var e=t.stateNode;e&&(e=Ic(e),yd(t.stateNode,t.type,e))}}function k0(t){Gs?Vs?Vs.push(t):Vs=[t]:Gs=t}function B0(){if(Gs){var t=Gs,e=Vs;if(Vs=Gs=null,Vp(t),e)for(t=0;t<e.length;t++)Vp(e[t])}}function z0(t,e){return t(e)}function H0(){}var tu=!1;function G0(t,e,n){if(tu)return t(e,n);tu=!0;try{return z0(t,e,n)}finally{tu=!1,(Gs!==null||Vs!==null)&&(H0(),B0())}}function Qa(t,e){var n=t.stateNode;if(n===null)return null;var i=Ic(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ue(231,e,typeof n));return n}var Md=!1;if(Xi)try{var xa={};Object.defineProperty(xa,"passive",{get:function(){Md=!0}}),window.addEventListener("test",xa,xa),window.removeEventListener("test",xa,xa)}catch{Md=!1}function CS(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(d){this.onError(d)}}var za=!1,ql=null,Zl=!1,Ed=null,PS={onError:function(t){za=!0,ql=t}};function NS(t,e,n,i,r,s,a,o,l){za=!1,ql=null,CS.apply(PS,arguments)}function DS(t,e,n,i,r,s,a,o,l){if(NS.apply(this,arguments),za){if(za){var c=ql;za=!1,ql=null}else throw Error(ue(198));Zl||(Zl=!0,Ed=c)}}function ls(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function V0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Wp(t){if(ls(t)!==t)throw Error(ue(188))}function LS(t){var e=t.alternate;if(!e){if(e=ls(t),e===null)throw Error(ue(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Wp(r),t;if(s===i)return Wp(r),e;s=s.sibling}throw Error(ue(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(ue(189))}}if(n.alternate!==i)throw Error(ue(190))}if(n.tag!==3)throw Error(ue(188));return n.stateNode.current===n?t:e}function W0(t){return t=LS(t),t!==null?j0(t):null}function j0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=j0(t);if(e!==null)return e;t=t.sibling}return null}var X0=kn.unstable_scheduleCallback,jp=kn.unstable_cancelCallback,IS=kn.unstable_shouldYield,US=kn.unstable_requestPaint,Dt=kn.unstable_now,FS=kn.unstable_getCurrentPriorityLevel,ph=kn.unstable_ImmediatePriority,K0=kn.unstable_UserBlockingPriority,Ql=kn.unstable_NormalPriority,OS=kn.unstable_LowPriority,$0=kn.unstable_IdlePriority,Pc=null,Ei=null;function kS(t){if(Ei&&typeof Ei.onCommitFiberRoot=="function")try{Ei.onCommitFiberRoot(Pc,t,void 0,(t.current.flags&128)===128)}catch{}}var ci=Math.clz32?Math.clz32:HS,BS=Math.log,zS=Math.LN2;function HS(t){return t>>>=0,t===0?32:31-(BS(t)/zS|0)|0}var ko=64,Bo=4194304;function La(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Jl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=La(o):(s&=a,s!==0&&(i=La(s)))}else a=n&~r,a!==0?i=La(a):s!==0&&(i=La(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-ci(e),r=1<<n,i|=t[n],e&=~r;return i}function GS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function VS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-ci(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=GS(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function wd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Y0(){var t=ko;return ko<<=1,!(ko&4194240)&&(ko=64),t}function nu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function bo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ci(e),t[e]=n}function WS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-ci(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function mh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-ci(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var ot=0;function q0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Z0,gh,Q0,J0,ex,bd=!1,zo=[],fr=null,hr=null,pr=null,Ja=new Map,eo=new Map,ar=[],jS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xp(t,e){switch(t){case"focusin":case"focusout":fr=null;break;case"dragenter":case"dragleave":hr=null;break;case"mouseover":case"mouseout":pr=null;break;case"pointerover":case"pointerout":Ja.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":eo.delete(e.pointerId)}}function _a(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ao(e),e!==null&&gh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function XS(t,e,n,i,r){switch(e){case"focusin":return fr=_a(fr,t,e,n,i,r),!0;case"dragenter":return hr=_a(hr,t,e,n,i,r),!0;case"mouseover":return pr=_a(pr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Ja.set(s,_a(Ja.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,eo.set(s,_a(eo.get(s)||null,t,e,n,i,r)),!0}return!1}function tx(t){var e=Hr(t.target);if(e!==null){var n=ls(e);if(n!==null){if(e=n.tag,e===13){if(e=V0(n),e!==null){t.blockedOn=e,ex(t.priority,function(){Q0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Rl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Td(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Sd=i,n.target.dispatchEvent(i),Sd=null}else return e=Ao(n),e!==null&&gh(e),t.blockedOn=n,!1;e.shift()}return!0}function Kp(t,e,n){Rl(t)&&n.delete(e)}function KS(){bd=!1,fr!==null&&Rl(fr)&&(fr=null),hr!==null&&Rl(hr)&&(hr=null),pr!==null&&Rl(pr)&&(pr=null),Ja.forEach(Kp),eo.forEach(Kp)}function va(t,e){t.blockedOn===e&&(t.blockedOn=null,bd||(bd=!0,kn.unstable_scheduleCallback(kn.unstable_NormalPriority,KS)))}function to(t){function e(r){return va(r,t)}if(0<zo.length){va(zo[0],t);for(var n=1;n<zo.length;n++){var i=zo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(fr!==null&&va(fr,t),hr!==null&&va(hr,t),pr!==null&&va(pr,t),Ja.forEach(e),eo.forEach(e),n=0;n<ar.length;n++)i=ar[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<ar.length&&(n=ar[0],n.blockedOn===null);)tx(n),n.blockedOn===null&&ar.shift()}var Ws=Zi.ReactCurrentBatchConfig,ec=!0;function $S(t,e,n,i){var r=ot,s=Ws.transition;Ws.transition=null;try{ot=1,xh(t,e,n,i)}finally{ot=r,Ws.transition=s}}function YS(t,e,n,i){var r=ot,s=Ws.transition;Ws.transition=null;try{ot=4,xh(t,e,n,i)}finally{ot=r,Ws.transition=s}}function xh(t,e,n,i){if(ec){var r=Td(t,e,n,i);if(r===null)fu(t,e,i,tc,n),Xp(t,i);else if(XS(r,t,e,n,i))i.stopPropagation();else if(Xp(t,i),e&4&&-1<jS.indexOf(t)){for(;r!==null;){var s=Ao(r);if(s!==null&&Z0(s),s=Td(t,e,n,i),s===null&&fu(t,e,i,tc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else fu(t,e,i,null,n)}}var tc=null;function Td(t,e,n,i){if(tc=null,t=hh(i),t=Hr(t),t!==null)if(e=ls(t),e===null)t=null;else if(n=e.tag,n===13){if(t=V0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return tc=t,null}function nx(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(FS()){case ph:return 1;case K0:return 4;case Ql:case OS:return 16;case $0:return 536870912;default:return 16}default:return 16}}var ur=null,_h=null,Cl=null;function ix(){if(Cl)return Cl;var t,e=_h,n=e.length,i,r="value"in ur?ur.value:ur.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return Cl=r.slice(t,1<i?1-i:void 0)}function Pl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ho(){return!0}function $p(){return!1}function Gn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ho:$p,this.isPropagationStopped=$p,this}return At(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ho)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ho)},persist:function(){},isPersistent:Ho}),e}var da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vh=Gn(da),To=At({},da,{view:0,detail:0}),qS=Gn(To),iu,ru,Sa,Nc=At({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Sa&&(Sa&&t.type==="mousemove"?(iu=t.screenX-Sa.screenX,ru=t.screenY-Sa.screenY):ru=iu=0,Sa=t),iu)},movementY:function(t){return"movementY"in t?t.movementY:ru}}),Yp=Gn(Nc),ZS=At({},Nc,{dataTransfer:0}),QS=Gn(ZS),JS=At({},To,{relatedTarget:0}),su=Gn(JS),ey=At({},da,{animationName:0,elapsedTime:0,pseudoElement:0}),ty=Gn(ey),ny=At({},da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),iy=Gn(ny),ry=At({},da,{data:0}),qp=Gn(ry),sy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ay={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},oy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ly(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=oy[t])?!!e[t]:!1}function Sh(){return ly}var cy=At({},To,{key:function(t){if(t.key){var e=sy[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Pl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ay[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sh,charCode:function(t){return t.type==="keypress"?Pl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Pl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),uy=Gn(cy),dy=At({},Nc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zp=Gn(dy),fy=At({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sh}),hy=Gn(fy),py=At({},da,{propertyName:0,elapsedTime:0,pseudoElement:0}),my=Gn(py),gy=At({},Nc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),xy=Gn(gy),_y=[9,13,27,32],yh=Xi&&"CompositionEvent"in window,Ha=null;Xi&&"documentMode"in document&&(Ha=document.documentMode);var vy=Xi&&"TextEvent"in window&&!Ha,rx=Xi&&(!yh||Ha&&8<Ha&&11>=Ha),Qp=" ",Jp=!1;function sx(t,e){switch(t){case"keyup":return _y.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ax(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Cs=!1;function Sy(t,e){switch(t){case"compositionend":return ax(e);case"keypress":return e.which!==32?null:(Jp=!0,Qp);case"textInput":return t=e.data,t===Qp&&Jp?null:t;default:return null}}function yy(t,e){if(Cs)return t==="compositionend"||!yh&&sx(t,e)?(t=ix(),Cl=_h=ur=null,Cs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return rx&&e.locale!=="ko"?null:e.data;default:return null}}var My={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function em(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!My[t.type]:e==="textarea"}function ox(t,e,n,i){k0(i),e=nc(e,"onChange"),0<e.length&&(n=new vh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Ga=null,no=null;function Ey(t){_x(t,0)}function Dc(t){var e=Ds(t);if(N0(e))return t}function wy(t,e){if(t==="change")return e}var lx=!1;if(Xi){var au;if(Xi){var ou="oninput"in document;if(!ou){var tm=document.createElement("div");tm.setAttribute("oninput","return;"),ou=typeof tm.oninput=="function"}au=ou}else au=!1;lx=au&&(!document.documentMode||9<document.documentMode)}function nm(){Ga&&(Ga.detachEvent("onpropertychange",cx),no=Ga=null)}function cx(t){if(t.propertyName==="value"&&Dc(no)){var e=[];ox(e,no,t,hh(t)),G0(Ey,e)}}function by(t,e,n){t==="focusin"?(nm(),Ga=e,no=n,Ga.attachEvent("onpropertychange",cx)):t==="focusout"&&nm()}function Ty(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Dc(no)}function Ay(t,e){if(t==="click")return Dc(e)}function Ry(t,e){if(t==="input"||t==="change")return Dc(e)}function Cy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var di=typeof Object.is=="function"?Object.is:Cy;function io(t,e){if(di(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!ld.call(e,r)||!di(t[r],e[r]))return!1}return!0}function im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function rm(t,e){var n=im(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=im(n)}}function ux(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?ux(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function dx(){for(var t=window,e=Yl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Yl(t.document)}return e}function Mh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Py(t){var e=dx(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&ux(n.ownerDocument.documentElement,n)){if(i!==null&&Mh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=rm(n,s);var a=rm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Ny=Xi&&"documentMode"in document&&11>=document.documentMode,Ps=null,Ad=null,Va=null,Rd=!1;function sm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Rd||Ps==null||Ps!==Yl(i)||(i=Ps,"selectionStart"in i&&Mh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Va&&io(Va,i)||(Va=i,i=nc(Ad,"onSelect"),0<i.length&&(e=new vh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ps)))}function Go(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ns={animationend:Go("Animation","AnimationEnd"),animationiteration:Go("Animation","AnimationIteration"),animationstart:Go("Animation","AnimationStart"),transitionend:Go("Transition","TransitionEnd")},lu={},fx={};Xi&&(fx=document.createElement("div").style,"AnimationEvent"in window||(delete Ns.animationend.animation,delete Ns.animationiteration.animation,delete Ns.animationstart.animation),"TransitionEvent"in window||delete Ns.transitionend.transition);function Lc(t){if(lu[t])return lu[t];if(!Ns[t])return t;var e=Ns[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in fx)return lu[t]=e[n];return t}var hx=Lc("animationend"),px=Lc("animationiteration"),mx=Lc("animationstart"),gx=Lc("transitionend"),xx=new Map,am="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Tr(t,e){xx.set(t,e),os(e,[t])}for(var cu=0;cu<am.length;cu++){var uu=am[cu],Dy=uu.toLowerCase(),Ly=uu[0].toUpperCase()+uu.slice(1);Tr(Dy,"on"+Ly)}Tr(hx,"onAnimationEnd");Tr(px,"onAnimationIteration");Tr(mx,"onAnimationStart");Tr("dblclick","onDoubleClick");Tr("focusin","onFocus");Tr("focusout","onBlur");Tr(gx,"onTransitionEnd");Zs("onMouseEnter",["mouseout","mouseover"]);Zs("onMouseLeave",["mouseout","mouseover"]);Zs("onPointerEnter",["pointerout","pointerover"]);Zs("onPointerLeave",["pointerout","pointerover"]);os("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));os("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));os("onBeforeInput",["compositionend","keypress","textInput","paste"]);os("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));os("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));os("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ia="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Iy=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ia));function om(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,DS(i,e,void 0,t),t.currentTarget=null}function _x(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;om(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;om(r,o,c),s=l}}}if(Zl)throw t=Ed,Zl=!1,Ed=null,t}function xt(t,e){var n=e[Ld];n===void 0&&(n=e[Ld]=new Set);var i=t+"__bubble";n.has(i)||(vx(e,t,2,!1),n.add(i))}function du(t,e,n){var i=0;e&&(i|=4),vx(n,t,i,e)}var Vo="_reactListening"+Math.random().toString(36).slice(2);function ro(t){if(!t[Vo]){t[Vo]=!0,T0.forEach(function(n){n!=="selectionchange"&&(Iy.has(n)||du(n,!1,t),du(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Vo]||(e[Vo]=!0,du("selectionchange",!1,e))}}function vx(t,e,n,i){switch(nx(e)){case 1:var r=$S;break;case 4:r=YS;break;default:r=xh}n=r.bind(null,e,n,t),r=void 0,!Md||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function fu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Hr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}G0(function(){var c=s,d=hh(n),u=[];e:{var f=xx.get(t);if(f!==void 0){var p=vh,m=t;switch(t){case"keypress":if(Pl(n)===0)break e;case"keydown":case"keyup":p=uy;break;case"focusin":m="focus",p=su;break;case"focusout":m="blur",p=su;break;case"beforeblur":case"afterblur":p=su;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Yp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=QS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=hy;break;case hx:case px:case mx:p=ty;break;case gx:p=my;break;case"scroll":p=qS;break;case"wheel":p=xy;break;case"copy":case"cut":case"paste":p=iy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Zp}var v=(e&4)!==0,g=!v&&t==="scroll",h=v?f!==null?f+"Capture":null:f;v=[];for(var x=c,S;x!==null;){S=x;var y=S.stateNode;if(S.tag===5&&y!==null&&(S=y,h!==null&&(y=Qa(x,h),y!=null&&v.push(so(x,y,S)))),g)break;x=x.return}0<v.length&&(f=new p(f,m,null,n,d),u.push({event:f,listeners:v}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",f&&n!==Sd&&(m=n.relatedTarget||n.fromElement)&&(Hr(m)||m[Ki]))break e;if((p||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,p?(m=n.relatedTarget||n.toElement,p=c,m=m?Hr(m):null,m!==null&&(g=ls(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=c),p!==m)){if(v=Yp,y="onMouseLeave",h="onMouseEnter",x="mouse",(t==="pointerout"||t==="pointerover")&&(v=Zp,y="onPointerLeave",h="onPointerEnter",x="pointer"),g=p==null?f:Ds(p),S=m==null?f:Ds(m),f=new v(y,x+"leave",p,n,d),f.target=g,f.relatedTarget=S,y=null,Hr(d)===c&&(v=new v(h,x+"enter",m,n,d),v.target=S,v.relatedTarget=g,y=v),g=y,p&&m)t:{for(v=p,h=m,x=0,S=v;S;S=us(S))x++;for(S=0,y=h;y;y=us(y))S++;for(;0<x-S;)v=us(v),x--;for(;0<S-x;)h=us(h),S--;for(;x--;){if(v===h||h!==null&&v===h.alternate)break t;v=us(v),h=us(h)}v=null}else v=null;p!==null&&lm(u,f,p,v,!1),m!==null&&g!==null&&lm(u,g,m,v,!0)}}e:{if(f=c?Ds(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var b=wy;else if(em(f))if(lx)b=Ry;else{b=Ty;var w=by}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(b=Ay);if(b&&(b=b(t,c))){ox(u,b,n,d);break e}w&&w(t,f,c),t==="focusout"&&(w=f._wrapperState)&&w.controlled&&f.type==="number"&&md(f,"number",f.value)}switch(w=c?Ds(c):window,t){case"focusin":(em(w)||w.contentEditable==="true")&&(Ps=w,Ad=c,Va=null);break;case"focusout":Va=Ad=Ps=null;break;case"mousedown":Rd=!0;break;case"contextmenu":case"mouseup":case"dragend":Rd=!1,sm(u,n,d);break;case"selectionchange":if(Ny)break;case"keydown":case"keyup":sm(u,n,d)}var _;if(yh)e:{switch(t){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Cs?sx(t,n)&&(M="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(rx&&n.locale!=="ko"&&(Cs||M!=="onCompositionStart"?M==="onCompositionEnd"&&Cs&&(_=ix()):(ur=d,_h="value"in ur?ur.value:ur.textContent,Cs=!0)),w=nc(c,M),0<w.length&&(M=new qp(M,t,null,n,d),u.push({event:M,listeners:w}),_?M.data=_:(_=ax(n),_!==null&&(M.data=_)))),(_=vy?Sy(t,n):yy(t,n))&&(c=nc(c,"onBeforeInput"),0<c.length&&(d=new qp("onBeforeInput","beforeinput",null,n,d),u.push({event:d,listeners:c}),d.data=_))}_x(u,e)})}function so(t,e,n){return{instance:t,listener:e,currentTarget:n}}function nc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Qa(t,n),s!=null&&i.unshift(so(t,s,r)),s=Qa(t,e),s!=null&&i.push(so(t,s,r))),t=t.return}return i}function us(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function lm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=Qa(n,s),l!=null&&a.unshift(so(n,l,o))):r||(l=Qa(n,s),l!=null&&a.push(so(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var Uy=/\r\n?/g,Fy=/\u0000|\uFFFD/g;function cm(t){return(typeof t=="string"?t:""+t).replace(Uy,`
`).replace(Fy,"")}function Wo(t,e,n){if(e=cm(e),cm(t)!==e&&n)throw Error(ue(425))}function ic(){}var Cd=null,Pd=null;function Nd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Dd=typeof setTimeout=="function"?setTimeout:void 0,Oy=typeof clearTimeout=="function"?clearTimeout:void 0,um=typeof Promise=="function"?Promise:void 0,ky=typeof queueMicrotask=="function"?queueMicrotask:typeof um<"u"?function(t){return um.resolve(null).then(t).catch(By)}:Dd;function By(t){setTimeout(function(){throw t})}function hu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),to(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);to(e)}function mr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function dm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var fa=Math.random().toString(36).slice(2),vi="__reactFiber$"+fa,ao="__reactProps$"+fa,Ki="__reactContainer$"+fa,Ld="__reactEvents$"+fa,zy="__reactListeners$"+fa,Hy="__reactHandles$"+fa;function Hr(t){var e=t[vi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ki]||n[vi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=dm(t);t!==null;){if(n=t[vi])return n;t=dm(t)}return e}t=n,n=t.parentNode}return null}function Ao(t){return t=t[vi]||t[Ki],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ds(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ue(33))}function Ic(t){return t[ao]||null}var Id=[],Ls=-1;function Ar(t){return{current:t}}function St(t){0>Ls||(t.current=Id[Ls],Id[Ls]=null,Ls--)}function mt(t,e){Ls++,Id[Ls]=t.current,t.current=e}var Mr={},on=Ar(Mr),Tn=Ar(!1),qr=Mr;function Qs(t,e){var n=t.type.contextTypes;if(!n)return Mr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function An(t){return t=t.childContextTypes,t!=null}function rc(){St(Tn),St(on)}function fm(t,e,n){if(on.current!==Mr)throw Error(ue(168));mt(on,e),mt(Tn,n)}function Sx(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ue(108,bS(t)||"Unknown",r));return At({},n,i)}function sc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Mr,qr=on.current,mt(on,t),mt(Tn,Tn.current),!0}function hm(t,e,n){var i=t.stateNode;if(!i)throw Error(ue(169));n?(t=Sx(t,e,qr),i.__reactInternalMemoizedMergedChildContext=t,St(Tn),St(on),mt(on,t)):St(Tn),mt(Tn,n)}var Fi=null,Uc=!1,pu=!1;function yx(t){Fi===null?Fi=[t]:Fi.push(t)}function Gy(t){Uc=!0,yx(t)}function Rr(){if(!pu&&Fi!==null){pu=!0;var t=0,e=ot;try{var n=Fi;for(ot=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Fi=null,Uc=!1}catch(r){throw Fi!==null&&(Fi=Fi.slice(t+1)),X0(ph,Rr),r}finally{ot=e,pu=!1}}return null}var Is=[],Us=0,ac=null,oc=0,Wn=[],jn=0,Zr=null,Bi=1,zi="";function kr(t,e){Is[Us++]=oc,Is[Us++]=ac,ac=t,oc=e}function Mx(t,e,n){Wn[jn++]=Bi,Wn[jn++]=zi,Wn[jn++]=Zr,Zr=t;var i=Bi;t=zi;var r=32-ci(i)-1;i&=~(1<<r),n+=1;var s=32-ci(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Bi=1<<32-ci(e)+r|n<<r|i,zi=s+t}else Bi=1<<s|n<<r|i,zi=t}function Eh(t){t.return!==null&&(kr(t,1),Mx(t,1,0))}function wh(t){for(;t===ac;)ac=Is[--Us],Is[Us]=null,oc=Is[--Us],Is[Us]=null;for(;t===Zr;)Zr=Wn[--jn],Wn[jn]=null,zi=Wn[--jn],Wn[jn]=null,Bi=Wn[--jn],Wn[jn]=null}var On=null,Fn=null,yt=!1,oi=null;function Ex(t,e){var n=$n(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function pm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,On=t,Fn=mr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,On=t,Fn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Zr!==null?{id:Bi,overflow:zi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=$n(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,On=t,Fn=null,!0):!1;default:return!1}}function Ud(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Fd(t){if(yt){var e=Fn;if(e){var n=e;if(!pm(t,e)){if(Ud(t))throw Error(ue(418));e=mr(n.nextSibling);var i=On;e&&pm(t,e)?Ex(i,n):(t.flags=t.flags&-4097|2,yt=!1,On=t)}}else{if(Ud(t))throw Error(ue(418));t.flags=t.flags&-4097|2,yt=!1,On=t}}}function mm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;On=t}function jo(t){if(t!==On)return!1;if(!yt)return mm(t),yt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Nd(t.type,t.memoizedProps)),e&&(e=Fn)){if(Ud(t))throw wx(),Error(ue(418));for(;e;)Ex(t,e),e=mr(e.nextSibling)}if(mm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ue(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Fn=mr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Fn=null}}else Fn=On?mr(t.stateNode.nextSibling):null;return!0}function wx(){for(var t=Fn;t;)t=mr(t.nextSibling)}function Js(){Fn=On=null,yt=!1}function bh(t){oi===null?oi=[t]:oi.push(t)}var Vy=Zi.ReactCurrentBatchConfig;function ya(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ue(309));var i=n.stateNode}if(!i)throw Error(ue(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(ue(284));if(!n._owner)throw Error(ue(290,t))}return t}function Xo(t,e){throw t=Object.prototype.toString.call(e),Error(ue(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function gm(t){var e=t._init;return e(t._payload)}function bx(t){function e(h,x){if(t){var S=h.deletions;S===null?(h.deletions=[x],h.flags|=16):S.push(x)}}function n(h,x){if(!t)return null;for(;x!==null;)e(h,x),x=x.sibling;return null}function i(h,x){for(h=new Map;x!==null;)x.key!==null?h.set(x.key,x):h.set(x.index,x),x=x.sibling;return h}function r(h,x){return h=vr(h,x),h.index=0,h.sibling=null,h}function s(h,x,S){return h.index=S,t?(S=h.alternate,S!==null?(S=S.index,S<x?(h.flags|=2,x):S):(h.flags|=2,x)):(h.flags|=1048576,x)}function a(h){return t&&h.alternate===null&&(h.flags|=2),h}function o(h,x,S,y){return x===null||x.tag!==6?(x=yu(S,h.mode,y),x.return=h,x):(x=r(x,S),x.return=h,x)}function l(h,x,S,y){var b=S.type;return b===Rs?d(h,x,S.props.children,y,S.key):x!==null&&(x.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===rr&&gm(b)===x.type)?(y=r(x,S.props),y.ref=ya(h,x,S),y.return=h,y):(y=Ol(S.type,S.key,S.props,null,h.mode,y),y.ref=ya(h,x,S),y.return=h,y)}function c(h,x,S,y){return x===null||x.tag!==4||x.stateNode.containerInfo!==S.containerInfo||x.stateNode.implementation!==S.implementation?(x=Mu(S,h.mode,y),x.return=h,x):(x=r(x,S.children||[]),x.return=h,x)}function d(h,x,S,y,b){return x===null||x.tag!==7?(x=Xr(S,h.mode,y,b),x.return=h,x):(x=r(x,S),x.return=h,x)}function u(h,x,S){if(typeof x=="string"&&x!==""||typeof x=="number")return x=yu(""+x,h.mode,S),x.return=h,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Uo:return S=Ol(x.type,x.key,x.props,null,h.mode,S),S.ref=ya(h,null,x),S.return=h,S;case As:return x=Mu(x,h.mode,S),x.return=h,x;case rr:var y=x._init;return u(h,y(x._payload),S)}if(Da(x)||ga(x))return x=Xr(x,h.mode,S,null),x.return=h,x;Xo(h,x)}return null}function f(h,x,S,y){var b=x!==null?x.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return b!==null?null:o(h,x,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Uo:return S.key===b?l(h,x,S,y):null;case As:return S.key===b?c(h,x,S,y):null;case rr:return b=S._init,f(h,x,b(S._payload),y)}if(Da(S)||ga(S))return b!==null?null:d(h,x,S,y,null);Xo(h,S)}return null}function p(h,x,S,y,b){if(typeof y=="string"&&y!==""||typeof y=="number")return h=h.get(S)||null,o(x,h,""+y,b);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Uo:return h=h.get(y.key===null?S:y.key)||null,l(x,h,y,b);case As:return h=h.get(y.key===null?S:y.key)||null,c(x,h,y,b);case rr:var w=y._init;return p(h,x,S,w(y._payload),b)}if(Da(y)||ga(y))return h=h.get(S)||null,d(x,h,y,b,null);Xo(x,y)}return null}function m(h,x,S,y){for(var b=null,w=null,_=x,M=x=0,P=null;_!==null&&M<S.length;M++){_.index>M?(P=_,_=null):P=_.sibling;var C=f(h,_,S[M],y);if(C===null){_===null&&(_=P);break}t&&_&&C.alternate===null&&e(h,_),x=s(C,x,M),w===null?b=C:w.sibling=C,w=C,_=P}if(M===S.length)return n(h,_),yt&&kr(h,M),b;if(_===null){for(;M<S.length;M++)_=u(h,S[M],y),_!==null&&(x=s(_,x,M),w===null?b=_:w.sibling=_,w=_);return yt&&kr(h,M),b}for(_=i(h,_);M<S.length;M++)P=p(_,h,M,S[M],y),P!==null&&(t&&P.alternate!==null&&_.delete(P.key===null?M:P.key),x=s(P,x,M),w===null?b=P:w.sibling=P,w=P);return t&&_.forEach(function(D){return e(h,D)}),yt&&kr(h,M),b}function v(h,x,S,y){var b=ga(S);if(typeof b!="function")throw Error(ue(150));if(S=b.call(S),S==null)throw Error(ue(151));for(var w=b=null,_=x,M=x=0,P=null,C=S.next();_!==null&&!C.done;M++,C=S.next()){_.index>M?(P=_,_=null):P=_.sibling;var D=f(h,_,C.value,y);if(D===null){_===null&&(_=P);break}t&&_&&D.alternate===null&&e(h,_),x=s(D,x,M),w===null?b=D:w.sibling=D,w=D,_=P}if(C.done)return n(h,_),yt&&kr(h,M),b;if(_===null){for(;!C.done;M++,C=S.next())C=u(h,C.value,y),C!==null&&(x=s(C,x,M),w===null?b=C:w.sibling=C,w=C);return yt&&kr(h,M),b}for(_=i(h,_);!C.done;M++,C=S.next())C=p(_,h,M,C.value,y),C!==null&&(t&&C.alternate!==null&&_.delete(C.key===null?M:C.key),x=s(C,x,M),w===null?b=C:w.sibling=C,w=C);return t&&_.forEach(function(R){return e(h,R)}),yt&&kr(h,M),b}function g(h,x,S,y){if(typeof S=="object"&&S!==null&&S.type===Rs&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Uo:e:{for(var b=S.key,w=x;w!==null;){if(w.key===b){if(b=S.type,b===Rs){if(w.tag===7){n(h,w.sibling),x=r(w,S.props.children),x.return=h,h=x;break e}}else if(w.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===rr&&gm(b)===w.type){n(h,w.sibling),x=r(w,S.props),x.ref=ya(h,w,S),x.return=h,h=x;break e}n(h,w);break}else e(h,w);w=w.sibling}S.type===Rs?(x=Xr(S.props.children,h.mode,y,S.key),x.return=h,h=x):(y=Ol(S.type,S.key,S.props,null,h.mode,y),y.ref=ya(h,x,S),y.return=h,h=y)}return a(h);case As:e:{for(w=S.key;x!==null;){if(x.key===w)if(x.tag===4&&x.stateNode.containerInfo===S.containerInfo&&x.stateNode.implementation===S.implementation){n(h,x.sibling),x=r(x,S.children||[]),x.return=h,h=x;break e}else{n(h,x);break}else e(h,x);x=x.sibling}x=Mu(S,h.mode,y),x.return=h,h=x}return a(h);case rr:return w=S._init,g(h,x,w(S._payload),y)}if(Da(S))return m(h,x,S,y);if(ga(S))return v(h,x,S,y);Xo(h,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,x!==null&&x.tag===6?(n(h,x.sibling),x=r(x,S),x.return=h,h=x):(n(h,x),x=yu(S,h.mode,y),x.return=h,h=x),a(h)):n(h,x)}return g}var ea=bx(!0),Tx=bx(!1),lc=Ar(null),cc=null,Fs=null,Th=null;function Ah(){Th=Fs=cc=null}function Rh(t){var e=lc.current;St(lc),t._currentValue=e}function Od(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function js(t,e){cc=t,Th=Fs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(wn=!0),t.firstContext=null)}function qn(t){var e=t._currentValue;if(Th!==t)if(t={context:t,memoizedValue:e,next:null},Fs===null){if(cc===null)throw Error(ue(308));Fs=t,cc.dependencies={lanes:0,firstContext:t}}else Fs=Fs.next=t;return e}var Gr=null;function Ch(t){Gr===null?Gr=[t]:Gr.push(t)}function Ax(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Ch(e)):(n.next=r.next,r.next=n),e.interleaved=n,$i(t,i)}function $i(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var sr=!1;function Ph(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Rx(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Vi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function gr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,tt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,$i(t,n)}return r=i.interleaved,r===null?(e.next=e,Ch(i)):(e.next=r.next,r.next=e),i.interleaved=e,$i(t,n)}function Nl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,mh(t,n)}}function xm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function uc(t,e,n,i){var r=t.updateQueue;sr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==a&&(o===null?d.firstBaseUpdate=c:o.next=c,d.lastBaseUpdate=l))}if(s!==null){var u=r.baseState;a=0,d=c=l=null,o=s;do{var f=o.lane,p=o.eventTime;if((i&f)===f){d!==null&&(d=d.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=t,v=o;switch(f=e,p=n,v.tag){case 1:if(m=v.payload,typeof m=="function"){u=m.call(p,u,f);break e}u=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=v.payload,f=typeof m=="function"?m.call(p,u,f):m,f==null)break e;u=At({},u,f);break e;case 2:sr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,f=r.effects,f===null?r.effects=[o]:f.push(o))}else p={eventTime:p,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(c=d=p,l=u):d=d.next=p,a|=f;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(d===null&&(l=u),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Jr|=a,t.lanes=a,t.memoizedState=u}}function _m(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ue(191,r));r.call(i)}}}var Ro={},wi=Ar(Ro),oo=Ar(Ro),lo=Ar(Ro);function Vr(t){if(t===Ro)throw Error(ue(174));return t}function Nh(t,e){switch(mt(lo,e),mt(oo,t),mt(wi,Ro),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:xd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=xd(e,t)}St(wi),mt(wi,e)}function ta(){St(wi),St(oo),St(lo)}function Cx(t){Vr(lo.current);var e=Vr(wi.current),n=xd(e,t.type);e!==n&&(mt(oo,t),mt(wi,n))}function Dh(t){oo.current===t&&(St(wi),St(oo))}var wt=Ar(0);function dc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var mu=[];function Lh(){for(var t=0;t<mu.length;t++)mu[t]._workInProgressVersionPrimary=null;mu.length=0}var Dl=Zi.ReactCurrentDispatcher,gu=Zi.ReactCurrentBatchConfig,Qr=0,Tt=null,zt=null,Xt=null,fc=!1,Wa=!1,co=0,Wy=0;function en(){throw Error(ue(321))}function Ih(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!di(t[n],e[n]))return!1;return!0}function Uh(t,e,n,i,r,s){if(Qr=s,Tt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Dl.current=t===null||t.memoizedState===null?$y:Yy,t=n(i,r),Wa){s=0;do{if(Wa=!1,co=0,25<=s)throw Error(ue(301));s+=1,Xt=zt=null,e.updateQueue=null,Dl.current=qy,t=n(i,r)}while(Wa)}if(Dl.current=hc,e=zt!==null&&zt.next!==null,Qr=0,Xt=zt=Tt=null,fc=!1,e)throw Error(ue(300));return t}function Fh(){var t=co!==0;return co=0,t}function xi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Xt===null?Tt.memoizedState=Xt=t:Xt=Xt.next=t,Xt}function Zn(){if(zt===null){var t=Tt.alternate;t=t!==null?t.memoizedState:null}else t=zt.next;var e=Xt===null?Tt.memoizedState:Xt.next;if(e!==null)Xt=e,zt=t;else{if(t===null)throw Error(ue(310));zt=t,t={memoizedState:zt.memoizedState,baseState:zt.baseState,baseQueue:zt.baseQueue,queue:zt.queue,next:null},Xt===null?Tt.memoizedState=Xt=t:Xt=Xt.next=t}return Xt}function uo(t,e){return typeof e=="function"?e(t):e}function xu(t){var e=Zn(),n=e.queue;if(n===null)throw Error(ue(311));n.lastRenderedReducer=t;var i=zt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var d=c.lane;if((Qr&d)===d)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var u={lane:d,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=u,a=i):l=l.next=u,Tt.lanes|=d,Jr|=d}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,di(i,e.memoizedState)||(wn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Tt.lanes|=s,Jr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function _u(t){var e=Zn(),n=e.queue;if(n===null)throw Error(ue(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);di(s,e.memoizedState)||(wn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Px(){}function Nx(t,e){var n=Tt,i=Zn(),r=e(),s=!di(i.memoizedState,r);if(s&&(i.memoizedState=r,wn=!0),i=i.queue,Oh(Ix.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Xt!==null&&Xt.memoizedState.tag&1){if(n.flags|=2048,fo(9,Lx.bind(null,n,i,r,e),void 0,null),Kt===null)throw Error(ue(349));Qr&30||Dx(n,e,r)}return r}function Dx(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Tt.updateQueue,e===null?(e={lastEffect:null,stores:null},Tt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Lx(t,e,n,i){e.value=n,e.getSnapshot=i,Ux(e)&&Fx(t)}function Ix(t,e,n){return n(function(){Ux(e)&&Fx(t)})}function Ux(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!di(t,n)}catch{return!0}}function Fx(t){var e=$i(t,1);e!==null&&ui(e,t,1,-1)}function vm(t){var e=xi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:uo,lastRenderedState:t},e.queue=t,t=t.dispatch=Ky.bind(null,Tt,t),[e.memoizedState,t]}function fo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Tt.updateQueue,e===null?(e={lastEffect:null,stores:null},Tt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Ox(){return Zn().memoizedState}function Ll(t,e,n,i){var r=xi();Tt.flags|=t,r.memoizedState=fo(1|e,n,void 0,i===void 0?null:i)}function Fc(t,e,n,i){var r=Zn();i=i===void 0?null:i;var s=void 0;if(zt!==null){var a=zt.memoizedState;if(s=a.destroy,i!==null&&Ih(i,a.deps)){r.memoizedState=fo(e,n,s,i);return}}Tt.flags|=t,r.memoizedState=fo(1|e,n,s,i)}function Sm(t,e){return Ll(8390656,8,t,e)}function Oh(t,e){return Fc(2048,8,t,e)}function kx(t,e){return Fc(4,2,t,e)}function Bx(t,e){return Fc(4,4,t,e)}function zx(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Hx(t,e,n){return n=n!=null?n.concat([t]):null,Fc(4,4,zx.bind(null,e,t),n)}function kh(){}function Gx(t,e){var n=Zn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ih(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Vx(t,e){var n=Zn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ih(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Wx(t,e,n){return Qr&21?(di(n,e)||(n=Y0(),Tt.lanes|=n,Jr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,wn=!0),t.memoizedState=n)}function jy(t,e){var n=ot;ot=n!==0&&4>n?n:4,t(!0);var i=gu.transition;gu.transition={};try{t(!1),e()}finally{ot=n,gu.transition=i}}function jx(){return Zn().memoizedState}function Xy(t,e,n){var i=_r(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Xx(t))Kx(e,n);else if(n=Ax(t,e,n,i),n!==null){var r=mn();ui(n,t,i,r),$x(n,e,i)}}function Ky(t,e,n){var i=_r(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Xx(t))Kx(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,di(o,a)){var l=e.interleaved;l===null?(r.next=r,Ch(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Ax(t,e,r,i),n!==null&&(r=mn(),ui(n,t,i,r),$x(n,e,i))}}function Xx(t){var e=t.alternate;return t===Tt||e!==null&&e===Tt}function Kx(t,e){Wa=fc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function $x(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,mh(t,n)}}var hc={readContext:qn,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useInsertionEffect:en,useLayoutEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useMutableSource:en,useSyncExternalStore:en,useId:en,unstable_isNewReconciler:!1},$y={readContext:qn,useCallback:function(t,e){return xi().memoizedState=[t,e===void 0?null:e],t},useContext:qn,useEffect:Sm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Ll(4194308,4,zx.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Ll(4194308,4,t,e)},useInsertionEffect:function(t,e){return Ll(4,2,t,e)},useMemo:function(t,e){var n=xi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=xi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=Xy.bind(null,Tt,t),[i.memoizedState,t]},useRef:function(t){var e=xi();return t={current:t},e.memoizedState=t},useState:vm,useDebugValue:kh,useDeferredValue:function(t){return xi().memoizedState=t},useTransition:function(){var t=vm(!1),e=t[0];return t=jy.bind(null,t[1]),xi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Tt,r=xi();if(yt){if(n===void 0)throw Error(ue(407));n=n()}else{if(n=e(),Kt===null)throw Error(ue(349));Qr&30||Dx(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Sm(Ix.bind(null,i,s,t),[t]),i.flags|=2048,fo(9,Lx.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=xi(),e=Kt.identifierPrefix;if(yt){var n=zi,i=Bi;n=(i&~(1<<32-ci(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=co++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Wy++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Yy={readContext:qn,useCallback:Gx,useContext:qn,useEffect:Oh,useImperativeHandle:Hx,useInsertionEffect:kx,useLayoutEffect:Bx,useMemo:Vx,useReducer:xu,useRef:Ox,useState:function(){return xu(uo)},useDebugValue:kh,useDeferredValue:function(t){var e=Zn();return Wx(e,zt.memoizedState,t)},useTransition:function(){var t=xu(uo)[0],e=Zn().memoizedState;return[t,e]},useMutableSource:Px,useSyncExternalStore:Nx,useId:jx,unstable_isNewReconciler:!1},qy={readContext:qn,useCallback:Gx,useContext:qn,useEffect:Oh,useImperativeHandle:Hx,useInsertionEffect:kx,useLayoutEffect:Bx,useMemo:Vx,useReducer:_u,useRef:Ox,useState:function(){return _u(uo)},useDebugValue:kh,useDeferredValue:function(t){var e=Zn();return zt===null?e.memoizedState=t:Wx(e,zt.memoizedState,t)},useTransition:function(){var t=_u(uo)[0],e=Zn().memoizedState;return[t,e]},useMutableSource:Px,useSyncExternalStore:Nx,useId:jx,unstable_isNewReconciler:!1};function si(t,e){if(t&&t.defaultProps){e=At({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function kd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:At({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Oc={isMounted:function(t){return(t=t._reactInternals)?ls(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=mn(),r=_r(t),s=Vi(i,r);s.payload=e,n!=null&&(s.callback=n),e=gr(t,s,r),e!==null&&(ui(e,t,r,i),Nl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=mn(),r=_r(t),s=Vi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=gr(t,s,r),e!==null&&(ui(e,t,r,i),Nl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=mn(),i=_r(t),r=Vi(n,i);r.tag=2,e!=null&&(r.callback=e),e=gr(t,r,i),e!==null&&(ui(e,t,i,n),Nl(e,t,i))}};function ym(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!io(n,i)||!io(r,s):!0}function Yx(t,e,n){var i=!1,r=Mr,s=e.contextType;return typeof s=="object"&&s!==null?s=qn(s):(r=An(e)?qr:on.current,i=e.contextTypes,s=(i=i!=null)?Qs(t,r):Mr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Oc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Mm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Oc.enqueueReplaceState(e,e.state,null)}function Bd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Ph(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=qn(s):(s=An(e)?qr:on.current,r.context=Qs(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(kd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Oc.enqueueReplaceState(r,r.state,null),uc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function na(t,e){try{var n="",i=e;do n+=wS(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function vu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function zd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Zy=typeof WeakMap=="function"?WeakMap:Map;function qx(t,e,n){n=Vi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){mc||(mc=!0,qd=i),zd(t,e)},n}function Zx(t,e,n){n=Vi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){zd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){zd(t,e),typeof i!="function"&&(xr===null?xr=new Set([this]):xr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Em(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Zy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=dM.bind(null,t,e,n),e.then(t,t))}function wm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function bm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Vi(-1,1),e.tag=2,gr(n,e,1))),n.lanes|=1),t)}var Qy=Zi.ReactCurrentOwner,wn=!1;function pn(t,e,n,i){e.child=t===null?Tx(e,null,n,i):ea(e,t.child,n,i)}function Tm(t,e,n,i,r){n=n.render;var s=e.ref;return js(e,r),i=Uh(t,e,n,i,s,r),n=Fh(),t!==null&&!wn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Yi(t,e,r)):(yt&&n&&Eh(e),e.flags|=1,pn(t,e,i,r),e.child)}function Am(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Xh(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Qx(t,e,s,i,r)):(t=Ol(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:io,n(a,i)&&t.ref===e.ref)return Yi(t,e,r)}return e.flags|=1,t=vr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Qx(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(io(s,i)&&t.ref===e.ref)if(wn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(wn=!0);else return e.lanes=t.lanes,Yi(t,e,r)}return Hd(t,e,n,i,r)}function Jx(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},mt(ks,Ln),Ln|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,mt(ks,Ln),Ln|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,mt(ks,Ln),Ln|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,mt(ks,Ln),Ln|=i;return pn(t,e,r,n),e.child}function e_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Hd(t,e,n,i,r){var s=An(n)?qr:on.current;return s=Qs(e,s),js(e,r),n=Uh(t,e,n,i,s,r),i=Fh(),t!==null&&!wn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Yi(t,e,r)):(yt&&i&&Eh(e),e.flags|=1,pn(t,e,n,r),e.child)}function Rm(t,e,n,i,r){if(An(n)){var s=!0;sc(e)}else s=!1;if(js(e,r),e.stateNode===null)Il(t,e),Yx(e,n,i),Bd(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=qn(c):(c=An(n)?qr:on.current,c=Qs(e,c));var d=n.getDerivedStateFromProps,u=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function";u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Mm(e,a,i,c),sr=!1;var f=e.memoizedState;a.state=f,uc(e,i,a,r),l=e.memoizedState,o!==i||f!==l||Tn.current||sr?(typeof d=="function"&&(kd(e,n,d,i),l=e.memoizedState),(o=sr||ym(e,n,o,i,f,l,c))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Rx(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:si(e.type,o),a.props=c,u=e.pendingProps,f=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=qn(l):(l=An(n)?qr:on.current,l=Qs(e,l));var p=n.getDerivedStateFromProps;(d=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==u||f!==l)&&Mm(e,a,i,l),sr=!1,f=e.memoizedState,a.state=f,uc(e,i,a,r);var m=e.memoizedState;o!==u||f!==m||Tn.current||sr?(typeof p=="function"&&(kd(e,n,p,i),m=e.memoizedState),(c=sr||ym(e,n,c,i,f,m,l)||!1)?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return Gd(t,e,n,i,s,r)}function Gd(t,e,n,i,r,s){e_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&hm(e,n,!1),Yi(t,e,s);i=e.stateNode,Qy.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=ea(e,t.child,null,s),e.child=ea(e,null,o,s)):pn(t,e,o,s),e.memoizedState=i.state,r&&hm(e,n,!0),e.child}function t_(t){var e=t.stateNode;e.pendingContext?fm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&fm(t,e.context,!1),Nh(t,e.containerInfo)}function Cm(t,e,n,i,r){return Js(),bh(r),e.flags|=256,pn(t,e,n,i),e.child}var Vd={dehydrated:null,treeContext:null,retryLane:0};function Wd(t){return{baseLanes:t,cachePool:null,transitions:null}}function n_(t,e,n){var i=e.pendingProps,r=wt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),mt(wt,r&1),t===null)return Fd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=zc(a,i,0,null),t=Xr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Wd(n),e.memoizedState=Vd,t):Bh(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return Jy(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=vr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=vr(o,s):(s=Xr(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?Wd(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=Vd,i}return s=t.child,t=s.sibling,i=vr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Bh(t,e){return e=zc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Ko(t,e,n,i){return i!==null&&bh(i),ea(e,t.child,null,n),t=Bh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Jy(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=vu(Error(ue(422))),Ko(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=zc({mode:"visible",children:i.children},r,0,null),s=Xr(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ea(e,t.child,null,a),e.child.memoizedState=Wd(a),e.memoizedState=Vd,s);if(!(e.mode&1))return Ko(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(ue(419)),i=vu(s,i,void 0),Ko(t,e,a,i)}if(o=(a&t.childLanes)!==0,wn||o){if(i=Kt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,$i(t,r),ui(i,t,r,-1))}return jh(),i=vu(Error(ue(421))),Ko(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=fM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Fn=mr(r.nextSibling),On=e,yt=!0,oi=null,t!==null&&(Wn[jn++]=Bi,Wn[jn++]=zi,Wn[jn++]=Zr,Bi=t.id,zi=t.overflow,Zr=e),e=Bh(e,i.children),e.flags|=4096,e)}function Pm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Od(t.return,e,n)}function Su(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function i_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(pn(t,e,i.children,n),i=wt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Pm(t,n,e);else if(t.tag===19)Pm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(mt(wt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&dc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Su(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&dc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Su(e,!0,n,null,s);break;case"together":Su(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Il(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Yi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Jr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ue(153));if(e.child!==null){for(t=e.child,n=vr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=vr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function eM(t,e,n){switch(e.tag){case 3:t_(e),Js();break;case 5:Cx(e);break;case 1:An(e.type)&&sc(e);break;case 4:Nh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;mt(lc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(mt(wt,wt.current&1),e.flags|=128,null):n&e.child.childLanes?n_(t,e,n):(mt(wt,wt.current&1),t=Yi(t,e,n),t!==null?t.sibling:null);mt(wt,wt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return i_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),mt(wt,wt.current),i)break;return null;case 22:case 23:return e.lanes=0,Jx(t,e,n)}return Yi(t,e,n)}var r_,jd,s_,a_;r_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};jd=function(){};s_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Vr(wi.current);var s=null;switch(n){case"input":r=hd(t,r),i=hd(t,i),s=[];break;case"select":r=At({},r,{value:void 0}),i=At({},i,{value:void 0}),s=[];break;case"textarea":r=gd(t,r),i=gd(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=ic)}_d(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(qa.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(qa.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&xt("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};a_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ma(t,e){if(!yt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function tn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function tM(t,e,n){var i=e.pendingProps;switch(wh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tn(e),null;case 1:return An(e.type)&&rc(),tn(e),null;case 3:return i=e.stateNode,ta(),St(Tn),St(on),Lh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(jo(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,oi!==null&&(Jd(oi),oi=null))),jd(t,e),tn(e),null;case 5:Dh(e);var r=Vr(lo.current);if(n=e.type,t!==null&&e.stateNode!=null)s_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ue(166));return tn(e),null}if(t=Vr(wi.current),jo(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[vi]=e,i[ao]=s,t=(e.mode&1)!==0,n){case"dialog":xt("cancel",i),xt("close",i);break;case"iframe":case"object":case"embed":xt("load",i);break;case"video":case"audio":for(r=0;r<Ia.length;r++)xt(Ia[r],i);break;case"source":xt("error",i);break;case"img":case"image":case"link":xt("error",i),xt("load",i);break;case"details":xt("toggle",i);break;case"input":Bp(i,s),xt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},xt("invalid",i);break;case"textarea":Hp(i,s),xt("invalid",i)}_d(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Wo(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Wo(i.textContent,o,t),r=["children",""+o]):qa.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&xt("scroll",i)}switch(n){case"input":Fo(i),zp(i,s,!0);break;case"textarea":Fo(i),Gp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=ic)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=I0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[vi]=e,t[ao]=i,r_(t,e,!1,!1),e.stateNode=t;e:{switch(a=vd(n,i),n){case"dialog":xt("cancel",t),xt("close",t),r=i;break;case"iframe":case"object":case"embed":xt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Ia.length;r++)xt(Ia[r],t);r=i;break;case"source":xt("error",t),r=i;break;case"img":case"image":case"link":xt("error",t),xt("load",t),r=i;break;case"details":xt("toggle",t),r=i;break;case"input":Bp(t,i),r=hd(t,i),xt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=At({},i,{value:void 0}),xt("invalid",t);break;case"textarea":Hp(t,i),r=gd(t,i),xt("invalid",t);break;default:r=i}_d(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?O0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&U0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Za(t,l):typeof l=="number"&&Za(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(qa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&xt("scroll",t):l!=null&&ch(t,s,l,a))}switch(n){case"input":Fo(t),zp(t,i,!1);break;case"textarea":Fo(t),Gp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+yr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Hs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Hs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=ic)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return tn(e),null;case 6:if(t&&e.stateNode!=null)a_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ue(166));if(n=Vr(lo.current),Vr(wi.current),jo(e)){if(i=e.stateNode,n=e.memoizedProps,i[vi]=e,(s=i.nodeValue!==n)&&(t=On,t!==null))switch(t.tag){case 3:Wo(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Wo(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[vi]=e,e.stateNode=i}return tn(e),null;case 13:if(St(wt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(yt&&Fn!==null&&e.mode&1&&!(e.flags&128))wx(),Js(),e.flags|=98560,s=!1;else if(s=jo(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ue(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ue(317));s[vi]=e}else Js(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;tn(e),s=!1}else oi!==null&&(Jd(oi),oi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||wt.current&1?Ht===0&&(Ht=3):jh())),e.updateQueue!==null&&(e.flags|=4),tn(e),null);case 4:return ta(),jd(t,e),t===null&&ro(e.stateNode.containerInfo),tn(e),null;case 10:return Rh(e.type._context),tn(e),null;case 17:return An(e.type)&&rc(),tn(e),null;case 19:if(St(wt),s=e.memoizedState,s===null)return tn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ma(s,!1);else{if(Ht!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=dc(t),a!==null){for(e.flags|=128,Ma(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return mt(wt,wt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Dt()>ia&&(e.flags|=128,i=!0,Ma(s,!1),e.lanes=4194304)}else{if(!i)if(t=dc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ma(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!yt)return tn(e),null}else 2*Dt()-s.renderingStartTime>ia&&n!==1073741824&&(e.flags|=128,i=!0,Ma(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Dt(),e.sibling=null,n=wt.current,mt(wt,i?n&1|2:n&1),e):(tn(e),null);case 22:case 23:return Wh(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Ln&1073741824&&(tn(e),e.subtreeFlags&6&&(e.flags|=8192)):tn(e),null;case 24:return null;case 25:return null}throw Error(ue(156,e.tag))}function nM(t,e){switch(wh(e),e.tag){case 1:return An(e.type)&&rc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ta(),St(Tn),St(on),Lh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Dh(e),null;case 13:if(St(wt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ue(340));Js()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return St(wt),null;case 4:return ta(),null;case 10:return Rh(e.type._context),null;case 22:case 23:return Wh(),null;case 24:return null;default:return null}}var $o=!1,sn=!1,iM=typeof WeakSet=="function"?WeakSet:Set,Ae=null;function Os(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Pt(t,e,i)}else n.current=null}function Xd(t,e,n){try{n()}catch(i){Pt(t,e,i)}}var Nm=!1;function rM(t,e){if(Cd=ec,t=dx(),Mh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,d=0,u=t,f=null;t:for(;;){for(var p;u!==n||r!==0&&u.nodeType!==3||(o=a+r),u!==s||i!==0&&u.nodeType!==3||(l=a+i),u.nodeType===3&&(a+=u.nodeValue.length),(p=u.firstChild)!==null;)f=u,u=p;for(;;){if(u===t)break t;if(f===n&&++c===r&&(o=a),f===s&&++d===i&&(l=a),(p=u.nextSibling)!==null)break;u=f,f=u.parentNode}u=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Pd={focusedElem:t,selectionRange:n},ec=!1,Ae=e;Ae!==null;)if(e=Ae,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ae=t;else for(;Ae!==null;){e=Ae;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var v=m.memoizedProps,g=m.memoizedState,h=e.stateNode,x=h.getSnapshotBeforeUpdate(e.elementType===e.type?v:si(e.type,v),g);h.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ue(163))}}catch(y){Pt(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,Ae=t;break}Ae=e.return}return m=Nm,Nm=!1,m}function ja(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Xd(e,n,s)}r=r.next}while(r!==i)}}function kc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Kd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function o_(t){var e=t.alternate;e!==null&&(t.alternate=null,o_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[vi],delete e[ao],delete e[Ld],delete e[zy],delete e[Hy])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function l_(t){return t.tag===5||t.tag===3||t.tag===4}function Dm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||l_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function $d(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=ic));else if(i!==4&&(t=t.child,t!==null))for($d(t,e,n),t=t.sibling;t!==null;)$d(t,e,n),t=t.sibling}function Yd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Yd(t,e,n),t=t.sibling;t!==null;)Yd(t,e,n),t=t.sibling}var $t=null,ai=!1;function Ji(t,e,n){for(n=n.child;n!==null;)c_(t,e,n),n=n.sibling}function c_(t,e,n){if(Ei&&typeof Ei.onCommitFiberUnmount=="function")try{Ei.onCommitFiberUnmount(Pc,n)}catch{}switch(n.tag){case 5:sn||Os(n,e);case 6:var i=$t,r=ai;$t=null,Ji(t,e,n),$t=i,ai=r,$t!==null&&(ai?(t=$t,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):$t.removeChild(n.stateNode));break;case 18:$t!==null&&(ai?(t=$t,n=n.stateNode,t.nodeType===8?hu(t.parentNode,n):t.nodeType===1&&hu(t,n),to(t)):hu($t,n.stateNode));break;case 4:i=$t,r=ai,$t=n.stateNode.containerInfo,ai=!0,Ji(t,e,n),$t=i,ai=r;break;case 0:case 11:case 14:case 15:if(!sn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Xd(n,e,a),r=r.next}while(r!==i)}Ji(t,e,n);break;case 1:if(!sn&&(Os(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Pt(n,e,o)}Ji(t,e,n);break;case 21:Ji(t,e,n);break;case 22:n.mode&1?(sn=(i=sn)||n.memoizedState!==null,Ji(t,e,n),sn=i):Ji(t,e,n);break;default:Ji(t,e,n)}}function Lm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new iM),e.forEach(function(i){var r=hM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ei(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:$t=o.stateNode,ai=!1;break e;case 3:$t=o.stateNode.containerInfo,ai=!0;break e;case 4:$t=o.stateNode.containerInfo,ai=!0;break e}o=o.return}if($t===null)throw Error(ue(160));c_(s,a,r),$t=null,ai=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Pt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)u_(e,t),e=e.sibling}function u_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ei(e,t),hi(t),i&4){try{ja(3,t,t.return),kc(3,t)}catch(v){Pt(t,t.return,v)}try{ja(5,t,t.return)}catch(v){Pt(t,t.return,v)}}break;case 1:ei(e,t),hi(t),i&512&&n!==null&&Os(n,n.return);break;case 5:if(ei(e,t),hi(t),i&512&&n!==null&&Os(n,n.return),t.flags&32){var r=t.stateNode;try{Za(r,"")}catch(v){Pt(t,t.return,v)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&D0(r,s),vd(o,a);var c=vd(o,s);for(a=0;a<l.length;a+=2){var d=l[a],u=l[a+1];d==="style"?O0(r,u):d==="dangerouslySetInnerHTML"?U0(r,u):d==="children"?Za(r,u):ch(r,d,u,c)}switch(o){case"input":pd(r,s);break;case"textarea":L0(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Hs(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?Hs(r,!!s.multiple,s.defaultValue,!0):Hs(r,!!s.multiple,s.multiple?[]:"",!1))}r[ao]=s}catch(v){Pt(t,t.return,v)}}break;case 6:if(ei(e,t),hi(t),i&4){if(t.stateNode===null)throw Error(ue(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(v){Pt(t,t.return,v)}}break;case 3:if(ei(e,t),hi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{to(e.containerInfo)}catch(v){Pt(t,t.return,v)}break;case 4:ei(e,t),hi(t);break;case 13:ei(e,t),hi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Gh=Dt())),i&4&&Lm(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?(sn=(c=sn)||d,ei(e,t),sn=c):ei(e,t),hi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!d&&t.mode&1)for(Ae=t,d=t.child;d!==null;){for(u=Ae=d;Ae!==null;){switch(f=Ae,p=f.child,f.tag){case 0:case 11:case 14:case 15:ja(4,f,f.return);break;case 1:Os(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(v){Pt(i,n,v)}}break;case 5:Os(f,f.return);break;case 22:if(f.memoizedState!==null){Um(u);continue}}p!==null?(p.return=f,Ae=p):Um(u)}d=d.sibling}e:for(d=null,u=t;;){if(u.tag===5){if(d===null){d=u;try{r=u.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=u.stateNode,l=u.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=F0("display",a))}catch(v){Pt(t,t.return,v)}}}else if(u.tag===6){if(d===null)try{u.stateNode.nodeValue=c?"":u.memoizedProps}catch(v){Pt(t,t.return,v)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===t)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;d===u&&(d=null),u=u.return}d===u&&(d=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:ei(e,t),hi(t),i&4&&Lm(t);break;case 21:break;default:ei(e,t),hi(t)}}function hi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(l_(n)){var i=n;break e}n=n.return}throw Error(ue(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Za(r,""),i.flags&=-33);var s=Dm(t);Yd(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Dm(t);$d(t,o,a);break;default:throw Error(ue(161))}}catch(l){Pt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function sM(t,e,n){Ae=t,d_(t)}function d_(t,e,n){for(var i=(t.mode&1)!==0;Ae!==null;){var r=Ae,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||$o;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||sn;o=$o;var c=sn;if($o=a,(sn=l)&&!c)for(Ae=r;Ae!==null;)a=Ae,l=a.child,a.tag===22&&a.memoizedState!==null?Fm(r):l!==null?(l.return=a,Ae=l):Fm(r);for(;s!==null;)Ae=s,d_(s),s=s.sibling;Ae=r,$o=o,sn=c}Im(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ae=s):Im(t)}}function Im(t){for(;Ae!==null;){var e=Ae;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:sn||kc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!sn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:si(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&_m(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}_m(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var d=c.memoizedState;if(d!==null){var u=d.dehydrated;u!==null&&to(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ue(163))}sn||e.flags&512&&Kd(e)}catch(f){Pt(e,e.return,f)}}if(e===t){Ae=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ae=n;break}Ae=e.return}}function Um(t){for(;Ae!==null;){var e=Ae;if(e===t){Ae=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ae=n;break}Ae=e.return}}function Fm(t){for(;Ae!==null;){var e=Ae;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{kc(4,e)}catch(l){Pt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Pt(e,r,l)}}var s=e.return;try{Kd(e)}catch(l){Pt(e,s,l)}break;case 5:var a=e.return;try{Kd(e)}catch(l){Pt(e,a,l)}}}catch(l){Pt(e,e.return,l)}if(e===t){Ae=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ae=o;break}Ae=e.return}}var aM=Math.ceil,pc=Zi.ReactCurrentDispatcher,zh=Zi.ReactCurrentOwner,Yn=Zi.ReactCurrentBatchConfig,tt=0,Kt=null,Ot=null,qt=0,Ln=0,ks=Ar(0),Ht=0,ho=null,Jr=0,Bc=0,Hh=0,Xa=null,En=null,Gh=0,ia=1/0,Ui=null,mc=!1,qd=null,xr=null,Yo=!1,dr=null,gc=0,Ka=0,Zd=null,Ul=-1,Fl=0;function mn(){return tt&6?Dt():Ul!==-1?Ul:Ul=Dt()}function _r(t){return t.mode&1?tt&2&&qt!==0?qt&-qt:Vy.transition!==null?(Fl===0&&(Fl=Y0()),Fl):(t=ot,t!==0||(t=window.event,t=t===void 0?16:nx(t.type)),t):1}function ui(t,e,n,i){if(50<Ka)throw Ka=0,Zd=null,Error(ue(185));bo(t,n,i),(!(tt&2)||t!==Kt)&&(t===Kt&&(!(tt&2)&&(Bc|=n),Ht===4&&or(t,qt)),Rn(t,i),n===1&&tt===0&&!(e.mode&1)&&(ia=Dt()+500,Uc&&Rr()))}function Rn(t,e){var n=t.callbackNode;VS(t,e);var i=Jl(t,t===Kt?qt:0);if(i===0)n!==null&&jp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&jp(n),e===1)t.tag===0?Gy(Om.bind(null,t)):yx(Om.bind(null,t)),ky(function(){!(tt&6)&&Rr()}),n=null;else{switch(q0(i)){case 1:n=ph;break;case 4:n=K0;break;case 16:n=Ql;break;case 536870912:n=$0;break;default:n=Ql}n=v_(n,f_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function f_(t,e){if(Ul=-1,Fl=0,tt&6)throw Error(ue(327));var n=t.callbackNode;if(Xs()&&t.callbackNode!==n)return null;var i=Jl(t,t===Kt?qt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=xc(t,i);else{e=i;var r=tt;tt|=2;var s=p_();(Kt!==t||qt!==e)&&(Ui=null,ia=Dt()+500,jr(t,e));do try{cM();break}catch(o){h_(t,o)}while(!0);Ah(),pc.current=s,tt=r,Ot!==null?e=0:(Kt=null,qt=0,e=Ht)}if(e!==0){if(e===2&&(r=wd(t),r!==0&&(i=r,e=Qd(t,r))),e===1)throw n=ho,jr(t,0),or(t,i),Rn(t,Dt()),n;if(e===6)or(t,i);else{if(r=t.current.alternate,!(i&30)&&!oM(r)&&(e=xc(t,i),e===2&&(s=wd(t),s!==0&&(i=s,e=Qd(t,s))),e===1))throw n=ho,jr(t,0),or(t,i),Rn(t,Dt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ue(345));case 2:Br(t,En,Ui);break;case 3:if(or(t,i),(i&130023424)===i&&(e=Gh+500-Dt(),10<e)){if(Jl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){mn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Dd(Br.bind(null,t,En,Ui),e);break}Br(t,En,Ui);break;case 4:if(or(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-ci(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Dt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*aM(i/1960))-i,10<i){t.timeoutHandle=Dd(Br.bind(null,t,En,Ui),i);break}Br(t,En,Ui);break;case 5:Br(t,En,Ui);break;default:throw Error(ue(329))}}}return Rn(t,Dt()),t.callbackNode===n?f_.bind(null,t):null}function Qd(t,e){var n=Xa;return t.current.memoizedState.isDehydrated&&(jr(t,e).flags|=256),t=xc(t,e),t!==2&&(e=En,En=n,e!==null&&Jd(e)),t}function Jd(t){En===null?En=t:En.push.apply(En,t)}function oM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!di(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function or(t,e){for(e&=~Hh,e&=~Bc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ci(e),i=1<<n;t[n]=-1,e&=~i}}function Om(t){if(tt&6)throw Error(ue(327));Xs();var e=Jl(t,0);if(!(e&1))return Rn(t,Dt()),null;var n=xc(t,e);if(t.tag!==0&&n===2){var i=wd(t);i!==0&&(e=i,n=Qd(t,i))}if(n===1)throw n=ho,jr(t,0),or(t,e),Rn(t,Dt()),n;if(n===6)throw Error(ue(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Br(t,En,Ui),Rn(t,Dt()),null}function Vh(t,e){var n=tt;tt|=1;try{return t(e)}finally{tt=n,tt===0&&(ia=Dt()+500,Uc&&Rr())}}function es(t){dr!==null&&dr.tag===0&&!(tt&6)&&Xs();var e=tt;tt|=1;var n=Yn.transition,i=ot;try{if(Yn.transition=null,ot=1,t)return t()}finally{ot=i,Yn.transition=n,tt=e,!(tt&6)&&Rr()}}function Wh(){Ln=ks.current,St(ks)}function jr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Oy(n)),Ot!==null)for(n=Ot.return;n!==null;){var i=n;switch(wh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&rc();break;case 3:ta(),St(Tn),St(on),Lh();break;case 5:Dh(i);break;case 4:ta();break;case 13:St(wt);break;case 19:St(wt);break;case 10:Rh(i.type._context);break;case 22:case 23:Wh()}n=n.return}if(Kt=t,Ot=t=vr(t.current,null),qt=Ln=e,Ht=0,ho=null,Hh=Bc=Jr=0,En=Xa=null,Gr!==null){for(e=0;e<Gr.length;e++)if(n=Gr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}Gr=null}return t}function h_(t,e){do{var n=Ot;try{if(Ah(),Dl.current=hc,fc){for(var i=Tt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}fc=!1}if(Qr=0,Xt=zt=Tt=null,Wa=!1,co=0,zh.current=null,n===null||n.return===null){Ht=1,ho=e,Ot=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=qt,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,d=o,u=d.tag;if(!(d.mode&1)&&(u===0||u===11||u===15)){var f=d.alternate;f?(d.updateQueue=f.updateQueue,d.memoizedState=f.memoizedState,d.lanes=f.lanes):(d.updateQueue=null,d.memoizedState=null)}var p=wm(a);if(p!==null){p.flags&=-257,bm(p,a,o,s,e),p.mode&1&&Em(s,c,e),e=p,l=c;var m=e.updateQueue;if(m===null){var v=new Set;v.add(l),e.updateQueue=v}else m.add(l);break e}else{if(!(e&1)){Em(s,c,e),jh();break e}l=Error(ue(426))}}else if(yt&&o.mode&1){var g=wm(a);if(g!==null){!(g.flags&65536)&&(g.flags|=256),bm(g,a,o,s,e),bh(na(l,o));break e}}s=l=na(l,o),Ht!==4&&(Ht=2),Xa===null?Xa=[s]:Xa.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=qx(s,l,e);xm(s,h);break e;case 1:o=l;var x=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof x.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(xr===null||!xr.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=Zx(s,o,e);xm(s,y);break e}}s=s.return}while(s!==null)}g_(n)}catch(b){e=b,Ot===n&&n!==null&&(Ot=n=n.return);continue}break}while(!0)}function p_(){var t=pc.current;return pc.current=hc,t===null?hc:t}function jh(){(Ht===0||Ht===3||Ht===2)&&(Ht=4),Kt===null||!(Jr&268435455)&&!(Bc&268435455)||or(Kt,qt)}function xc(t,e){var n=tt;tt|=2;var i=p_();(Kt!==t||qt!==e)&&(Ui=null,jr(t,e));do try{lM();break}catch(r){h_(t,r)}while(!0);if(Ah(),tt=n,pc.current=i,Ot!==null)throw Error(ue(261));return Kt=null,qt=0,Ht}function lM(){for(;Ot!==null;)m_(Ot)}function cM(){for(;Ot!==null&&!IS();)m_(Ot)}function m_(t){var e=__(t.alternate,t,Ln);t.memoizedProps=t.pendingProps,e===null?g_(t):Ot=e,zh.current=null}function g_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=nM(n,e),n!==null){n.flags&=32767,Ot=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ht=6,Ot=null;return}}else if(n=tM(n,e,Ln),n!==null){Ot=n;return}if(e=e.sibling,e!==null){Ot=e;return}Ot=e=t}while(e!==null);Ht===0&&(Ht=5)}function Br(t,e,n){var i=ot,r=Yn.transition;try{Yn.transition=null,ot=1,uM(t,e,n,i)}finally{Yn.transition=r,ot=i}return null}function uM(t,e,n,i){do Xs();while(dr!==null);if(tt&6)throw Error(ue(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ue(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(WS(t,s),t===Kt&&(Ot=Kt=null,qt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Yo||(Yo=!0,v_(Ql,function(){return Xs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Yn.transition,Yn.transition=null;var a=ot;ot=1;var o=tt;tt|=4,zh.current=null,rM(t,n),u_(n,t),Py(Pd),ec=!!Cd,Pd=Cd=null,t.current=n,sM(n),US(),tt=o,ot=a,Yn.transition=s}else t.current=n;if(Yo&&(Yo=!1,dr=t,gc=r),s=t.pendingLanes,s===0&&(xr=null),kS(n.stateNode),Rn(t,Dt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(mc)throw mc=!1,t=qd,qd=null,t;return gc&1&&t.tag!==0&&Xs(),s=t.pendingLanes,s&1?t===Zd?Ka++:(Ka=0,Zd=t):Ka=0,Rr(),null}function Xs(){if(dr!==null){var t=q0(gc),e=Yn.transition,n=ot;try{if(Yn.transition=null,ot=16>t?16:t,dr===null)var i=!1;else{if(t=dr,dr=null,gc=0,tt&6)throw Error(ue(331));var r=tt;for(tt|=4,Ae=t.current;Ae!==null;){var s=Ae,a=s.child;if(Ae.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Ae=c;Ae!==null;){var d=Ae;switch(d.tag){case 0:case 11:case 15:ja(8,d,s)}var u=d.child;if(u!==null)u.return=d,Ae=u;else for(;Ae!==null;){d=Ae;var f=d.sibling,p=d.return;if(o_(d),d===c){Ae=null;break}if(f!==null){f.return=p,Ae=f;break}Ae=p}}}var m=s.alternate;if(m!==null){var v=m.child;if(v!==null){m.child=null;do{var g=v.sibling;v.sibling=null,v=g}while(v!==null)}}Ae=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ae=a;else e:for(;Ae!==null;){if(s=Ae,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ja(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Ae=h;break e}Ae=s.return}}var x=t.current;for(Ae=x;Ae!==null;){a=Ae;var S=a.child;if(a.subtreeFlags&2064&&S!==null)S.return=a,Ae=S;else e:for(a=x;Ae!==null;){if(o=Ae,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:kc(9,o)}}catch(b){Pt(o,o.return,b)}if(o===a){Ae=null;break e}var y=o.sibling;if(y!==null){y.return=o.return,Ae=y;break e}Ae=o.return}}if(tt=r,Rr(),Ei&&typeof Ei.onPostCommitFiberRoot=="function")try{Ei.onPostCommitFiberRoot(Pc,t)}catch{}i=!0}return i}finally{ot=n,Yn.transition=e}}return!1}function km(t,e,n){e=na(n,e),e=qx(t,e,1),t=gr(t,e,1),e=mn(),t!==null&&(bo(t,1,e),Rn(t,e))}function Pt(t,e,n){if(t.tag===3)km(t,t,n);else for(;e!==null;){if(e.tag===3){km(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(xr===null||!xr.has(i))){t=na(n,t),t=Zx(e,t,1),e=gr(e,t,1),t=mn(),e!==null&&(bo(e,1,t),Rn(e,t));break}}e=e.return}}function dM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=mn(),t.pingedLanes|=t.suspendedLanes&n,Kt===t&&(qt&n)===n&&(Ht===4||Ht===3&&(qt&130023424)===qt&&500>Dt()-Gh?jr(t,0):Hh|=n),Rn(t,e)}function x_(t,e){e===0&&(t.mode&1?(e=Bo,Bo<<=1,!(Bo&130023424)&&(Bo=4194304)):e=1);var n=mn();t=$i(t,e),t!==null&&(bo(t,e,n),Rn(t,n))}function fM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),x_(t,n)}function hM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ue(314))}i!==null&&i.delete(e),x_(t,n)}var __;__=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Tn.current)wn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return wn=!1,eM(t,e,n);wn=!!(t.flags&131072)}else wn=!1,yt&&e.flags&1048576&&Mx(e,oc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Il(t,e),t=e.pendingProps;var r=Qs(e,on.current);js(e,n),r=Uh(null,e,i,t,r,n);var s=Fh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,An(i)?(s=!0,sc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Ph(e),r.updater=Oc,e.stateNode=r,r._reactInternals=e,Bd(e,i,t,n),e=Gd(null,e,i,!0,s,n)):(e.tag=0,yt&&s&&Eh(e),pn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Il(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=mM(i),t=si(i,t),r){case 0:e=Hd(null,e,i,t,n);break e;case 1:e=Rm(null,e,i,t,n);break e;case 11:e=Tm(null,e,i,t,n);break e;case 14:e=Am(null,e,i,si(i.type,t),n);break e}throw Error(ue(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),Hd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),Rm(t,e,i,r,n);case 3:e:{if(t_(e),t===null)throw Error(ue(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Rx(t,e),uc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=na(Error(ue(423)),e),e=Cm(t,e,i,n,r);break e}else if(i!==r){r=na(Error(ue(424)),e),e=Cm(t,e,i,n,r);break e}else for(Fn=mr(e.stateNode.containerInfo.firstChild),On=e,yt=!0,oi=null,n=Tx(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Js(),i===r){e=Yi(t,e,n);break e}pn(t,e,i,n)}e=e.child}return e;case 5:return Cx(e),t===null&&Fd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Nd(i,r)?a=null:s!==null&&Nd(i,s)&&(e.flags|=32),e_(t,e),pn(t,e,a,n),e.child;case 6:return t===null&&Fd(e),null;case 13:return n_(t,e,n);case 4:return Nh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ea(e,null,i,n):pn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),Tm(t,e,i,r,n);case 7:return pn(t,e,e.pendingProps,n),e.child;case 8:return pn(t,e,e.pendingProps.children,n),e.child;case 12:return pn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,mt(lc,i._currentValue),i._currentValue=a,s!==null)if(di(s.value,a)){if(s.children===r.children&&!Tn.current){e=Yi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Vi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var d=c.pending;d===null?l.next=l:(l.next=d.next,d.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Od(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(ue(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Od(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}pn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,js(e,n),r=qn(r),i=i(r),e.flags|=1,pn(t,e,i,n),e.child;case 14:return i=e.type,r=si(i,e.pendingProps),r=si(i.type,r),Am(t,e,i,r,n);case 15:return Qx(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),Il(t,e),e.tag=1,An(i)?(t=!0,sc(e)):t=!1,js(e,n),Yx(e,i,r),Bd(e,i,r,n),Gd(null,e,i,!0,t,n);case 19:return i_(t,e,n);case 22:return Jx(t,e,n)}throw Error(ue(156,e.tag))};function v_(t,e){return X0(t,e)}function pM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,e,n,i){return new pM(t,e,n,i)}function Xh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function mM(t){if(typeof t=="function")return Xh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===dh)return 11;if(t===fh)return 14}return 2}function vr(t,e){var n=t.alternate;return n===null?(n=$n(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Ol(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")Xh(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Rs:return Xr(n.children,r,s,e);case uh:a=8,r|=8;break;case cd:return t=$n(12,n,e,r|2),t.elementType=cd,t.lanes=s,t;case ud:return t=$n(13,n,e,r),t.elementType=ud,t.lanes=s,t;case dd:return t=$n(19,n,e,r),t.elementType=dd,t.lanes=s,t;case C0:return zc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case A0:a=10;break e;case R0:a=9;break e;case dh:a=11;break e;case fh:a=14;break e;case rr:a=16,i=null;break e}throw Error(ue(130,t==null?t:typeof t,""))}return e=$n(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Xr(t,e,n,i){return t=$n(7,t,i,e),t.lanes=n,t}function zc(t,e,n,i){return t=$n(22,t,i,e),t.elementType=C0,t.lanes=n,t.stateNode={isHidden:!1},t}function yu(t,e,n){return t=$n(6,t,null,e),t.lanes=n,t}function Mu(t,e,n){return e=$n(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function gM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=nu(0),this.expirationTimes=nu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=nu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Kh(t,e,n,i,r,s,a,o,l){return t=new gM(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=$n(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ph(s),t}function xM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:As,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function S_(t){if(!t)return Mr;t=t._reactInternals;e:{if(ls(t)!==t||t.tag!==1)throw Error(ue(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(An(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ue(171))}if(t.tag===1){var n=t.type;if(An(n))return Sx(t,n,e)}return e}function y_(t,e,n,i,r,s,a,o,l){return t=Kh(n,i,!0,t,r,s,a,o,l),t.context=S_(null),n=t.current,i=mn(),r=_r(n),s=Vi(i,r),s.callback=e??null,gr(n,s,r),t.current.lanes=r,bo(t,r,i),Rn(t,i),t}function Hc(t,e,n,i){var r=e.current,s=mn(),a=_r(r);return n=S_(n),e.context===null?e.context=n:e.pendingContext=n,e=Vi(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=gr(r,e,a),t!==null&&(ui(t,r,a,s),Nl(t,r,a)),a}function _c(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Bm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function $h(t,e){Bm(t,e),(t=t.alternate)&&Bm(t,e)}function _M(){return null}var M_=typeof reportError=="function"?reportError:function(t){console.error(t)};function Yh(t){this._internalRoot=t}Gc.prototype.render=Yh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ue(409));Hc(t,e,null,null)};Gc.prototype.unmount=Yh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;es(function(){Hc(null,t,null,null)}),e[Ki]=null}};function Gc(t){this._internalRoot=t}Gc.prototype.unstable_scheduleHydration=function(t){if(t){var e=J0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ar.length&&e!==0&&e<ar[n].priority;n++);ar.splice(n,0,t),n===0&&tx(t)}};function qh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Vc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function zm(){}function vM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=_c(a);s.call(c)}}var a=y_(e,i,t,0,null,!1,!1,"",zm);return t._reactRootContainer=a,t[Ki]=a.current,ro(t.nodeType===8?t.parentNode:t),es(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=_c(l);o.call(c)}}var l=Kh(t,0,!1,null,null,!1,!1,"",zm);return t._reactRootContainer=l,t[Ki]=l.current,ro(t.nodeType===8?t.parentNode:t),es(function(){Hc(e,l,n,i)}),l}function Wc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=_c(a);o.call(l)}}Hc(e,a,t,r)}else a=vM(n,e,t,r,i);return _c(a)}Z0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=La(e.pendingLanes);n!==0&&(mh(e,n|1),Rn(e,Dt()),!(tt&6)&&(ia=Dt()+500,Rr()))}break;case 13:es(function(){var i=$i(t,1);if(i!==null){var r=mn();ui(i,t,1,r)}}),$h(t,1)}};gh=function(t){if(t.tag===13){var e=$i(t,134217728);if(e!==null){var n=mn();ui(e,t,134217728,n)}$h(t,134217728)}};Q0=function(t){if(t.tag===13){var e=_r(t),n=$i(t,e);if(n!==null){var i=mn();ui(n,t,e,i)}$h(t,e)}};J0=function(){return ot};ex=function(t,e){var n=ot;try{return ot=t,e()}finally{ot=n}};yd=function(t,e,n){switch(e){case"input":if(pd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Ic(i);if(!r)throw Error(ue(90));N0(i),pd(i,r)}}}break;case"textarea":L0(t,n);break;case"select":e=n.value,e!=null&&Hs(t,!!n.multiple,e,!1)}};z0=Vh;H0=es;var SM={usingClientEntryPoint:!1,Events:[Ao,Ds,Ic,k0,B0,Vh]},Ea={findFiberByHostInstance:Hr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},yM={bundleType:Ea.bundleType,version:Ea.version,rendererPackageName:Ea.rendererPackageName,rendererConfig:Ea.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Zi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=W0(t),t===null?null:t.stateNode},findFiberByHostInstance:Ea.findFiberByHostInstance||_M,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var qo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!qo.isDisabled&&qo.supportsFiber)try{Pc=qo.inject(yM),Ei=qo}catch{}}Hn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=SM;Hn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!qh(e))throw Error(ue(200));return xM(t,e,null,n)};Hn.createRoot=function(t,e){if(!qh(t))throw Error(ue(299));var n=!1,i="",r=M_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Kh(t,1,!1,null,null,n,!1,i,r),t[Ki]=e.current,ro(t.nodeType===8?t.parentNode:t),new Yh(e)};Hn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ue(188)):(t=Object.keys(t).join(","),Error(ue(268,t)));return t=W0(e),t=t===null?null:t.stateNode,t};Hn.flushSync=function(t){return es(t)};Hn.hydrate=function(t,e,n){if(!Vc(e))throw Error(ue(200));return Wc(null,t,e,!0,n)};Hn.hydrateRoot=function(t,e,n){if(!qh(t))throw Error(ue(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=M_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=y_(e,null,t,1,n??null,r,!1,s,a),t[Ki]=e.current,ro(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Gc(e)};Hn.render=function(t,e,n){if(!Vc(e))throw Error(ue(200));return Wc(null,t,e,!1,n)};Hn.unmountComponentAtNode=function(t){if(!Vc(t))throw Error(ue(40));return t._reactRootContainer?(es(function(){Wc(null,null,t,!1,function(){t._reactRootContainer=null,t[Ki]=null})}),!0):!1};Hn.unstable_batchedUpdates=Vh;Hn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Vc(n))throw Error(ue(200));if(t==null||t._reactInternals===void 0)throw Error(ue(38));return Wc(t,e,n,!1,i)};Hn.version="18.3.1-next-f1338f8080-20240426";function E_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(E_)}catch(t){console.error(t)}}E_(),E0.exports=Hn;var MM=E0.exports,w_,Hm=MM;w_=Hm.createRoot,Hm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zh="188",Ks={ROTATE:0,DOLLY:1,PAN:2},Bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},EM=0,Gm=1,wM=2,kl=1,b_=2,Ua=3,ts=0,Cn=1,Si=2,$s=0,$a=1,Vm=2,Wm=3,jm=4,bM=5,bs=100,TM=101,AM=102,RM=103,CM=104,PM=200,NM=201,DM=202,LM=203,T_=204,A_=205,IM=206,UM=207,FM=208,OM=209,kM=210,BM=211,zM=212,HM=213,GM=214,ef=0,tf=1,nf=2,po=3,rf=4,sf=5,af=6,of=7,R_=0,VM=1,WM=2,Wi=0,C_=1,P_=2,N_=3,D_=4,L_=5,I_=6,U_=7,F_=300,Er=301,ns=302,Bl=303,zl=304,lf=1e3,Hi=1001,cf=1002,Nt=1003,Eu=1004,Xm=1005,bn=1006,jM=1007,ra=1008,Un=1009,O_=1010,k_=1011,mo=1012,Qh=1013,Ti=1014,Kn=1015,Ai=1016,Jh=1017,ep=1018,sa=1020,B_=35902,z_=35899,H_=1021,G_=1022,yi=1023,qi=1026,ki=1027,tp=1028,np=1029,is=1030,ip=1031,rp=1033,Hl=33776,Gl=33777,Vl=33778,Wl=33779,uf=35840,df=35841,ff=35842,hf=35843,pf=36196,mf=37492,gf=37496,xf=37488,_f=37489,vc=37490,vf=37491,Sf=37808,yf=37809,Mf=37810,Ef=37811,wf=37812,bf=37813,Tf=37814,Af=37815,Rf=37816,Cf=37817,Pf=37818,Nf=37819,Df=37820,Lf=37821,If=36492,Uf=36494,Ff=36495,Of=36283,kf=36284,Sc=36285,Bf=36286,XM=3200,zf=0,KM=1,lr="",Mn="srgb",yc="srgb-linear",Mc="linear",at="srgb",wu=7680,$M=519,YM=512,qM=513,ZM=514,V_=515,QM=516,JM=517,W_=518,j_=519,eE=35044,Km="300 es",li=2e3,go=2001;function tE(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ec(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function nE(){const t=Ec("canvas");return t.style.display="block",t}const $m={};function Ym(...t){const e="THREE."+t.shift();console.log(e,...t)}function X_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function He(...t){t=X_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function rt(...t){t=X_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Gi(...t){const e=t.join(" ");e in $m||($m[e]=!0,He(...t))}function iE(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const rE={[ef]:ef,[nf]:af,[rf]:rf,[po]:sf,[tf]:tf,[af]:nf,[of]:of,[sf]:po};class Cr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jl=Math.PI/180,Hf=180/Math.PI;function Co(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[t&255]+nn[t>>8&255]+nn[t>>16&255]+nn[t>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[n&63|128]+nn[n>>8&255]+"-"+nn[n>>16&255]+nn[n>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function Ye(t,e,n){return Math.max(e,Math.min(n,t))}function sE(t,e){return(t%e+e)%e}function bu(t,e,n){return(1-n)*t+n*e}function Gf(t){return Math.pow(2,Math.floor(Math.log2(t)))}function sp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function aE(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=sp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function oE(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=sp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const lE={DEG2RAD:jl},_p=class _p{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ye(this.x,e.x,n.x),this.y=Ye(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ye(this.x,e,n),this.y=Ye(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_p.prototype.isVector2=!0;let Oe=_p;class wr{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],d=i[r+2],u=i[r+3],f=s[a+0],p=s[a+1],m=s[a+2],v=s[a+3];if(u!==v||l!==f||c!==p||d!==m){let g=l*f+c*p+d*m+u*v;g<0&&(f=-f,p=-p,m=-m,v=-v,g=-g);let h=1-o;if(g<.9995){const x=Math.acos(g),S=Math.sin(x);h=Math.sin(h*x)/S,o=Math.sin(o*x)/S,l=l*h+f*o,c=c*h+p*o,d=d*h+m*o,u=u*h+v*o}else{l=l*h+f*o,c=c*h+p*o,d=d*h+m*o,u=u*h+v*o;const x=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=x,c*=x,d*=x,u*=x}}e[n]=l,e[n+1]=c,e[n+2]=d,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],d=i[r+3],u=s[a],f=s[a+1],p=s[a+2],m=s[a+3];return e[n]=o*m+d*u+l*p-c*f,e[n+1]=l*m+d*f+c*u-o*p,e[n+2]=c*m+d*p+o*f-l*u,e[n+3]=d*m-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(r/2),u=o(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=f*d*u+c*p*m,this._y=c*p*u-f*d*m,this._z=c*d*m+f*p*u,this._w=c*d*u-f*p*m;break;case"YXZ":this._x=f*d*u+c*p*m,this._y=c*p*u-f*d*m,this._z=c*d*m-f*p*u,this._w=c*d*u+f*p*m;break;case"ZXY":this._x=f*d*u-c*p*m,this._y=c*p*u+f*d*m,this._z=c*d*m+f*p*u,this._w=c*d*u-f*p*m;break;case"ZYX":this._x=f*d*u-c*p*m,this._y=c*p*u+f*d*m,this._z=c*d*m-f*p*u,this._w=c*d*u+f*p*m;break;case"YZX":this._x=f*d*u+c*p*m,this._y=c*p*u+f*d*m,this._z=c*d*m-f*p*u,this._w=c*d*u-f*p*m;break;case"XZY":this._x=f*d*u-c*p*m,this._y=c*p*u-f*d*m,this._z=c*d*m+f*p*u,this._w=c*d*u+f*p*m;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],d=n[6],u=n[10],f=i+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-i*c,this._z=s*d+a*c+i*l-r*o,this._w=a*d-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,n=Math.sin(n*c)/d,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vp=class vp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(qm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(qm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),d=2*(o*n-s*r),u=2*(s*i-a*n);return this.x=n+l*c+a*u-o*d,this.y=i+l*d+o*c-s*u,this.z=r+l*u+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ye(this.x,e.x,n.x),this.y=Ye(this.y,e.y,n.y),this.z=Ye(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ye(this.x,e,n),this.y=Ye(this.y,e,n),this.z=Ye(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tu.copy(this).projectOnVector(e),this.sub(Tu)}reflect(e){return this.sub(Tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vp.prototype.isVector3=!0;let j=vp;const Tu=new j,qm=new wr,Sp=class Sp{constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],f=i[2],p=i[5],m=i[8],v=r[0],g=r[3],h=r[6],x=r[1],S=r[4],y=r[7],b=r[2],w=r[5],_=r[8];return s[0]=a*v+o*x+l*b,s[3]=a*g+o*S+l*w,s[6]=a*h+o*y+l*_,s[1]=c*v+d*x+u*b,s[4]=c*g+d*S+u*w,s[7]=c*h+d*y+u*_,s[2]=f*v+p*x+m*b,s[5]=f*g+p*S+m*w,s[8]=f*h+p*y+m*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return n*a*d-n*o*c-i*s*d+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,f=o*l-d*s,p=c*s-a*l,m=n*u+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(r*c-d*i)*v,e[2]=(o*i-r*a)*v,e[3]=f*v,e[4]=(d*n-r*l)*v,e[5]=(r*s-o*n)*v,e[6]=p*v,e[7]=(i*l-c*n)*v,e[8]=(a*n-i*s)*v,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Au.makeScale(e,n)),this}rotate(e){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Au.makeRotation(-e)),this}translate(e,n){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Au.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sp.prototype.isMatrix3=!0;let Ge=Sp;const Au=new Ge,Zm=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qm=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cE(){const t={enabled:!0,workingColorSpace:yc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===at&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(r.r=Ys(r.r),r.g=Ys(r.g),r.b=Ys(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===lr?Mc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[yc]:{primaries:e,whitePoint:i,transfer:Mc,toXYZ:Zm,fromXYZ:Qm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:at,toXYZ:Zm,fromXYZ:Qm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),t}const Qe=cE();function ji(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ys(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let ds;class uE{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ds===void 0&&(ds=Ec("canvas")),ds.width=e.width,ds.height=e.height;const r=ds.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ds}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ec("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ji(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ji(n[i]/255)*255):n[i]=ji(n[i]);return{data:n,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dE=0;class ap{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dE++}),this.uuid=Co(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ru(r[a].image)):s.push(Ru(r[a]))}else s=Ru(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Ru(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?uE.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}let fE=0;const Cu=new j;class gn extends Cr{constructor(e=gn.DEFAULT_IMAGE,n=gn.DEFAULT_MAPPING,i=Hi,r=Hi,s=bn,a=ra,o=yi,l=Un,c=gn.DEFAULT_ANISOTROPY,d=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fE++}),this.uuid=Co(),this.name="",this.source=new ap(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cu).x}get height(){return this.source.getSize(Cu).y}get depth(){return this.source.getSize(Cu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){He(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){He(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==F_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lf:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case cf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lf:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case cf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=F_;gn.DEFAULT_ANISOTROPY=1;const yp=class yp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const n=Ye(e.w,-1,1);this.w=2*Math.acos(n);const i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],d=l[4],u=l[8],f=l[1],p=l[5],m=l[9],v=l[2],g=l[6],h=l[10];if(Math.abs(d-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(c+1)/2,y=(p+1)/2,b=(h+1)/2,w=(d+f)/4,_=(u+v)/4,M=(m+g)/4;return S>y&&S>b?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=_/i):y>b?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=M/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=_/s,r=M/s),this.set(i,r,s,n),this}let x=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-d)*(f-d));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-v)/x,this.z=(f-d)/x,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ye(this.x,e.x,n.x),this.y=Ye(this.y,e.y,n.y),this.z=Ye(this.z,e.z,n.z),this.w=Ye(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ye(this.x,e,n),this.y=Ye(this.y,e,n),this.z=Ye(this.z,e,n),this.w=Ye(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yp.prototype.isVector4=!0;let _t=yp;class hE extends Cr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new _t(0,0,e,n),this.scissorTest=!1,this.viewport=new _t(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new gn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new ap(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends hE{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class K_ extends gn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class pE extends gn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Rc=class Rc{constructor(e,n,i,r,s,a,o,l,c,d,u,f,p,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,d,u,f,p,m,v,g)}set(e,n,i,r,s,a,o,l,c,d,u,f,p,m,v,g){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=d,h[10]=u,h[14]=f,h[3]=p,h[7]=m,h[11]=v,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/fs.setFromMatrixColumn(e,0).length(),s=1/fs.setFromMatrixColumn(e,1).length(),a=1/fs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=a*d,p=a*u,m=o*d,v=o*u;n[0]=l*d,n[4]=-l*u,n[8]=c,n[1]=p+m*c,n[5]=f-v*c,n[9]=-o*l,n[2]=v-f*c,n[6]=m+p*c,n[10]=a*l}else if(e.order==="YXZ"){const f=l*d,p=l*u,m=c*d,v=c*u;n[0]=f+v*o,n[4]=m*o-p,n[8]=a*c,n[1]=a*u,n[5]=a*d,n[9]=-o,n[2]=p*o-m,n[6]=v+f*o,n[10]=a*l}else if(e.order==="ZXY"){const f=l*d,p=l*u,m=c*d,v=c*u;n[0]=f-v*o,n[4]=-a*u,n[8]=m+p*o,n[1]=p+m*o,n[5]=a*d,n[9]=v-f*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const f=a*d,p=a*u,m=o*d,v=o*u;n[0]=l*d,n[4]=m*c-p,n[8]=f*c+v,n[1]=l*u,n[5]=v*c+f,n[9]=p*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,m=o*l,v=o*c;n[0]=l*d,n[4]=v-f*u,n[8]=m*u+p,n[1]=u,n[5]=a*d,n[9]=-o*d,n[2]=-c*d,n[6]=p*u+m,n[10]=f-v*u}else if(e.order==="XZY"){const f=a*l,p=a*c,m=o*l,v=o*c;n[0]=l*d,n[4]=-u,n[8]=c*d,n[1]=f*u+v,n[5]=a*d,n[9]=p*u-m,n[2]=m*u-p,n[6]=o*d,n[10]=v*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mE,e,gE)}lookAt(e,n,i){const r=this.elements;return Nn.subVectors(e,n),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),er.crossVectors(i,Nn),er.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),er.crossVectors(i,Nn)),er.normalize(),Zo.crossVectors(Nn,er),r[0]=er.x,r[4]=Zo.x,r[8]=Nn.x,r[1]=er.y,r[5]=Zo.y,r[9]=Nn.y,r[2]=er.z,r[6]=Zo.z,r[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],f=i[9],p=i[13],m=i[2],v=i[6],g=i[10],h=i[14],x=i[3],S=i[7],y=i[11],b=i[15],w=r[0],_=r[4],M=r[8],P=r[12],C=r[1],D=r[5],R=r[9],L=r[13],k=r[2],z=r[6],I=r[10],H=r[14],O=r[3],B=r[7],W=r[11],q=r[15];return s[0]=a*w+o*C+l*k+c*O,s[4]=a*_+o*D+l*z+c*B,s[8]=a*M+o*R+l*I+c*W,s[12]=a*P+o*L+l*H+c*q,s[1]=d*w+u*C+f*k+p*O,s[5]=d*_+u*D+f*z+p*B,s[9]=d*M+u*R+f*I+p*W,s[13]=d*P+u*L+f*H+p*q,s[2]=m*w+v*C+g*k+h*O,s[6]=m*_+v*D+g*z+h*B,s[10]=m*M+v*R+g*I+h*W,s[14]=m*P+v*L+g*H+h*q,s[3]=x*w+S*C+y*k+b*O,s[7]=x*_+S*D+y*z+b*B,s[11]=x*M+S*R+y*I+b*W,s[15]=x*P+S*L+y*H+b*q,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],f=e[10],p=e[14],m=e[3],v=e[7],g=e[11],h=e[15],x=l*p-c*f,S=o*p-c*u,y=o*f-l*u,b=a*p-c*d,w=a*f-l*d,_=a*u-o*d;return n*(v*x-g*S+h*y)-i*(m*x-g*b+h*w)+r*(m*S-v*b+h*_)-s*(m*y-v*w+g*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return n*(a*d-o*c)-i*(s*d-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],f=e[10],p=e[11],m=e[12],v=e[13],g=e[14],h=e[15],x=n*o-i*a,S=n*l-r*a,y=n*c-s*a,b=i*l-r*o,w=i*c-s*o,_=r*c-s*l,M=d*v-u*m,P=d*g-f*m,C=d*h-p*m,D=u*g-f*v,R=u*h-p*v,L=f*h-p*g,k=x*L-S*R+y*D+b*C-w*P+_*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/k;return e[0]=(o*L-l*R+c*D)*z,e[1]=(r*R-i*L-s*D)*z,e[2]=(v*_-g*w+h*b)*z,e[3]=(f*w-u*_-p*b)*z,e[4]=(l*C-a*L-c*P)*z,e[5]=(n*L-r*C+s*P)*z,e[6]=(g*y-m*_-h*S)*z,e[7]=(d*_-f*y+p*S)*z,e[8]=(a*R-o*C+c*M)*z,e[9]=(i*C-n*R-s*M)*z,e[10]=(m*w-v*y+h*x)*z,e[11]=(u*y-d*w-p*x)*z,e[12]=(o*P-a*D-l*M)*z,e[13]=(n*D-i*P+r*M)*z,e[14]=(v*S-m*b-g*x)*z,e[15]=(d*b-u*S+f*x)*z,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+i,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,d=a+a,u=o+o,f=s*c,p=s*d,m=s*u,v=a*d,g=a*u,h=o*u,x=l*c,S=l*d,y=l*u,b=i.x,w=i.y,_=i.z;return r[0]=(1-(v+h))*b,r[1]=(p+y)*b,r[2]=(m-S)*b,r[3]=0,r[4]=(p-y)*w,r[5]=(1-(f+h))*w,r[6]=(g+x)*w,r[7]=0,r[8]=(m+S)*_,r[9]=(g-x)*_,r[10]=(1-(f+v))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=fs.set(r[0],r[1],r[2]).length();const o=fs.set(r[4],r[5],r[6]).length(),l=fs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ti.copy(this);const c=1/a,d=1/o,u=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=d,ti.elements[5]*=d,ti.elements[6]*=d,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,n.setFromRotationMatrix(ti),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=li,l=!1){const c=this.elements,d=2*s/(n-e),u=2*s/(i-r),f=(n+e)/(n-e),p=(i+r)/(i-r);let m,v;if(l)m=s/(a-s),v=a*s/(a-s);else if(o===li)m=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===go)m=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=li,l=!1){const c=this.elements,d=2/(n-e),u=2/(i-r),f=-(n+e)/(n-e),p=-(i+r)/(i-r);let m,v;if(l)m=1/(a-s),v=a/(a-s);else if(o===li)m=-2/(a-s),v=-(a+s)/(a-s);else if(o===go)m=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Rc.prototype.isMatrix4=!0;let ht=Rc;const fs=new j,ti=new ht,mE=new j(0,0,0),gE=new j(1,1,1),er=new j,Zo=new j,Nn=new j,Jm=new ht,eg=new wr;class br{constructor(e=0,n=0,i=0,r=br.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],u=r[2],f=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Jm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return eg.setFromEuler(this),this.setFromQuaternion(eg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}br.DEFAULT_ORDER="XYZ";class $_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xE=0;const tg=new j,hs=new wr,Ci=new ht,Qo=new j,wa=new j,_E=new j,vE=new wr,ng=new j(1,0,0),ig=new j(0,1,0),rg=new j(0,0,1),sg={type:"added"},SE={type:"removed"},ps={type:"childadded",child:null},Pu={type:"childremoved",child:null};let Nu=!0,Du=!0;class Bn extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xE++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bn.DEFAULT_UP.clone();const e=new j,n=new br,i=new wr,r=new j(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ge}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Nu,this.matrixWorldAutoUpdate=Du,this.matrixWorldNeedsUpdate=!1,this.layers=new $_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return hs.setFromAxisAngle(e,n),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,n){return hs.setFromAxisAngle(e,n),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(ng,e)}rotateY(e){return this.rotateOnAxis(ig,e)}rotateZ(e){return this.rotateOnAxis(rg,e)}translateOnAxis(e,n){return tg.copy(e).applyQuaternion(this.quaternion),this.position.add(tg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(ng,e)}translateY(e){return this.translateOnAxis(ig,e)}translateZ(e){return this.translateOnAxis(rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Qo.copy(e):Qo.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(wa,Qo,this.up):Ci.lookAt(Qo,wa,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),hs.setFromRotationMatrix(Ci),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sg),ps.child=e,this.dispatchEvent(ps),ps.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(SE),Pu.child=e,this.dispatchEvent(Pu),Pu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sg),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,_E),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,vE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Du}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Du=e}}Bn.DEFAULT_UP=new j(0,1,0);class Mi extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yE={type:"move"};class Lu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const g=n.getJointPose(v,i),h=this._getHandJoint(c,v);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=d.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yE)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Mi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Y_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function Iu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ke{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=Qe.workingColorSpace){return this.r=e,this.g=n,this.b=i,Qe.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=Qe.workingColorSpace){if(e=sE(e,1),n=Ye(n,0,1),i=Ye(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Iu(a,s,e+1/3),this.g=Iu(a,s,e),this.b=Iu(a,s,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,n=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:He("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Mn){const i=Y_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return Qe.workingToColorSpace(rn.copy(this),e),Math.round(Ye(rn.r*255,0,255))*65536+Math.round(Ye(rn.g*255,0,255))*256+Math.round(Ye(rn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Qe.workingColorSpace){Qe.workingToColorSpace(rn.copy(this),n);const i=rn.r,r=rn.g,s=rn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,n=Qe.workingColorSpace){return Qe.workingToColorSpace(rn.copy(this),n),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Mn){Qe.workingToColorSpace(rn.copy(this),e);const n=rn.r,i=rn.g,r=rn.b;return e!==Mn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+n,ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ni),e.getHSL(Lr),ni.s===0&&(ni.h=Lr.h),Lr.s===0&&(Lr.h=ni.h);const i=bu(ni.h,Lr.h,n),r=bu(ni.s,Lr.s,n),s=bu(ni.l,Lr.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new Ke;Ke.NAMES=Y_;class op{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=n,this.far=i}clone(){return new op(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class q_ extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const ii=new j,Pi=new j,Uu=new j,Ni=new j,ms=new j,gs=new j,ag=new j,Fu=new j,Ou=new j,ku=new j,Bu=new _t,zu=new _t,Hu=new _t;class cr{constructor(e=new j,n=new j,i=new j){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ii.subVectors(e,n),r.cross(ii);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ii.subVectors(r,n),Pi.subVectors(i,n),Uu.subVectors(e,n);const a=ii.dot(ii),o=ii.dot(Pi),l=ii.dot(Uu),c=Pi.dot(Pi),d=Pi.dot(Uu),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,p=(c*l-o*d)*f,m=(a*d-o*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Bu.setScalar(0),zu.setScalar(0),Hu.setScalar(0),Bu.fromBufferAttribute(e,n),zu.fromBufferAttribute(e,i),Hu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Bu,s.x),a.addScaledVector(zu,s.y),a.addScaledVector(Hu,s.z),a}static isFrontFacing(e,n,i,r){return ii.subVectors(i,n),Pi.subVectors(e,n),ii.cross(Pi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ii.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return cr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return cr.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return cr.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return cr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return cr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;ms.subVectors(r,i),gs.subVectors(s,i),Fu.subVectors(e,i);const l=ms.dot(Fu),c=gs.dot(Fu);if(l<=0&&c<=0)return n.copy(i);Ou.subVectors(e,r);const d=ms.dot(Ou),u=gs.dot(Ou);if(d>=0&&u<=d)return n.copy(r);const f=l*u-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),n.copy(i).addScaledVector(ms,a);ku.subVectors(e,s);const p=ms.dot(ku),m=gs.dot(ku);if(m>=0&&p<=m)return n.copy(s);const v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(gs,o);const g=d*m-p*u;if(g<=0&&u-d>=0&&p-m>=0)return ag.subVectors(s,r),o=(u-d)/(u-d+(p-m)),n.copy(r).addScaledVector(ag,o);const h=1/(g+v+f);return a=v*h,o=f*h,n.copy(i).addScaledVector(ms,a).addScaledVector(gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class cs{constructor(e=new j(1/0,1/0,1/0),n=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ri.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ri.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ri.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ri):ri.fromBufferAttribute(s,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ba),el.subVectors(this.max,ba),xs.subVectors(e.a,ba),_s.subVectors(e.b,ba),vs.subVectors(e.c,ba),!Gu(ME,xs,_s,vs,el)))return!1;tr.subVectors(_s,xs),nr.subVectors(vs,_s),Ir.subVectors(xs,vs);let n=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-Ir.z,Ir.y,tr.z,0,-tr.x,nr.z,0,-nr.x,Ir.z,0,-Ir.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-Ir.y,Ir.x,0];return Gu(n,xs,_s,vs,el)?(tl.crossVectors(tr,nr),n=[tl.x,tl.y,tl.z],Gu(n,xs,_s,vs,el)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Di=[new j,new j,new j,new j,new j,new j,new j,new j],ri=new j,Jo=new cs,xs=new j,_s=new j,vs=new j,tr=new j,nr=new j,Ir=new j,ba=new j,el=new j,tl=new j,Ur=new j,ME=[1,0,0,0,1,0,0,0,1];function Gu(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Ur.fromArray(t,s);const o=r.x*Math.abs(Ur.x)+r.y*Math.abs(Ur.y)+r.z*Math.abs(Ur.z),l=e.dot(Ur),c=n.dot(Ur),d=i.dot(Ur);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Ft=new j,nl=new Oe;let EE=0;class Pn extends Cr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:EE++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=eE,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?sp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)nl.fromBufferAttribute(this,n),nl.applyMatrix3(e),this.setXY(n,nl.x,nl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ft.fromBufferAttribute(this,n),Ft.applyMatrix3(e),this.setXYZ(n,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ft.fromBufferAttribute(this,n),Ft.applyMatrix4(e),this.setXYZ(n,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ft.fromBufferAttribute(this,n),Ft.applyNormalMatrix(e),this.setXYZ(n,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ft.fromBufferAttribute(this,n),Ft.transformDirection(e),this.setXYZ(n,Ft.x,Ft.y,Ft.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):aE(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):oE(e,this.array)}}class Z_ extends Pn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Q_ extends Pn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Lt extends Pn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const wE=new cs,Ta=new j,Vu=new j;class Po{constructor(e=new j,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):wE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ta.subVectors(e,this.center);const n=Ta.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ta,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ta.copy(e.center).add(Vu)),this.expandByPoint(Ta.copy(e.center).sub(Vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let bE=0;const Vn=new ht,Wu=new Bn,Ss=new j,Dn=new cs,Aa=new cs,pi=new j,il=new j,rl=new j;class ln extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bE++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tE(e)?Q_:Z_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,n,i){return Vn.makeTranslation(e,n,i),this.applyMatrix4(Vn),this}scale(e,n,i){return Vn.makeScale(e,n,i),this.applyMatrix4(Vn),this}lookAt(e){return Wu.lookAt(e),Wu.updateMatrix(),this.applyMatrix4(Wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(il.addVectors(this.boundingBox.min,Dn.min),rl.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(il),this.boundingBox.expandByPoint(rl)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Po);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(il.addVectors(Dn.min,Aa.min),rl.addVectors(Dn.max,Aa.max),Dn.expandByPoint(il),Dn.expandByPoint(rl)):(Dn.expandByPoint(Aa.min),Dn.expandByPoint(Aa.max))}Dn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)pi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(pi));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)pi.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(e,c),pi.add(Ss)),r=Math.max(r,i.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new j,l[P]=new j;const d=new j,u=new j,f=new j,p=new Oe,m=new Oe,v=new Oe,g=new j,h=new j;function x(P,C,D){c[P]=c[C]=c[D]=1,d.fromBufferAttribute(i,P),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,D),p.fromBufferAttribute(s,P),m.fromBufferAttribute(s,C),v.fromBufferAttribute(s,D),u.sub(d),f.sub(d),m.sub(p),v.sub(p);const R=1/(m.x*v.y-v.x*m.y);isFinite(R)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(R),h.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(R),o[P].add(g),o[C].add(g),o[D].add(g),l[P].add(h),l[C].add(h),l[D].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,C=S.length;P<C;++P){const D=S[P],R=D.start,L=D.count;for(let k=R,z=Math.min(e.count,R+L);k<z;k+=3)x(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const y=new j,b=new j,w=new j,_=new j;function M(P){w.fromBufferAttribute(r,P),_.copy(w);const C=o[P];y.copy(C),y.sub(w.multiplyScalar(w.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),b.crossVectors(_,C);const R=b.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,R)}for(let P=0,C=i.count;P<C;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Pn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new j,s=new j,a=new j,o=new j,l=new j,c=new j,d=new j,u=new j;if(e)for(let f=0,p=e.count;f<p;f+=3){const m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,g),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=n.count;f<p;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)pi.fromBufferAttribute(e,n),pi.normalize(),e.setXYZ(n,pi.x,pi.y,pi.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,f=new c.constructor(l.length*d);let p=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*d;for(let h=0;h<d;h++)f[m++]=c[p++]}return new Pn(f,d,u)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ln,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,u=c.length;d<u;d++){const f=c[d],p=e(f,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(n))}const s=e.morphAttributes;for(const c in s){const d=[],u=s[c];for(let f=0,p=u.length;f<p;f++)d.push(u[f].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ju=new j,TE=new j,AE=new Ge;class Oi{constructor(e=new j(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=ju.subVectors(i,n).cross(TE.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(ju),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||AE.getNormalMatrix(e),r=this.coplanarPoint(ju).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let RE=0;class No extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:RE++}),this.uuid=Co(),this.name="",this.type="Material",this.blending=$a,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=T_,this.blendDst=A_,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$M,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wu,this.stencilZFail=wu,this.stencilZPass=wu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){He(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){He(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Li=new j,Xu=new j,sl=new j,al=new j;class J_{constructor(e=new j,n=new j(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Li.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,n),Li.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Xu.copy(e).add(n).multiplyScalar(.5),sl.copy(n).sub(e).normalize(),al.copy(this.origin).sub(Xu);const s=e.distanceTo(n)*.5,a=-this.direction.dot(sl),o=al.dot(this.direction),l=-al.dot(sl),c=al.lengthSq(),d=Math.abs(1-a*a);let u,f,p,m;if(d>0)if(u=a*l-o,f=a*o-l,m=s*d,u>=0)if(f>=-m)if(f<=m){const v=1/d;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Xu).addScaledVector(sl,f),p}intersectSphere(e,n){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);const i=Li.dot(this.direction),r=Li.dot(Li)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),d>=0?(s=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,g=n.z-a.z,h=i.x-a.x,x=i.y-a.y,S=i.z-a.z,y=Math.abs(l),b=Math.abs(c),w=Math.abs(d);let _,M,P,C,D,R,L,k,z,I,H,O;if(y>=b&&y>=w?(P=l,R=u,z=m,O=h,l>=0?(_=c,M=d,C=f,D=p,L=v,k=g,I=x,H=S):(_=d,M=c,C=p,D=f,L=g,k=v,I=S,H=x)):b>=w?(P=c,R=f,z=v,O=x,c>=0?(_=d,M=l,C=p,D=u,L=g,k=m,I=S,H=h):(_=l,M=d,C=u,D=p,L=m,k=g,I=h,H=S)):(P=d,R=p,z=g,O=S,d>=0?(_=l,M=c,C=u,D=f,L=m,k=v,I=h,H=x):(_=c,M=l,C=f,D=u,L=v,k=m,I=x,H=h)),P===0)return null;const B=_/P,W=M/P,q=1/P,ee=C-B*R,J=D-W*R,X=L-B*z,le=k-W*z,re=I-B*O,xe=H-W*O,de=re*le-xe*X,Ue=ee*xe-J*re,Mt=X*J-le*ee;if(r){if(de<0||Ue<0||Mt<0)return null}else if((de<0||Ue<0||Mt<0)&&(de>0||Ue>0||Mt>0))return null;const Fe=de+Ue+Mt;if(Fe===0)return null;const Je=q*(de*R+Ue*z+Mt*O);return(Fe>0?Je<0:Je>0)?null:this.at(Je/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class CE extends No{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=R_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const og=new ht,Fr=new J_,ol=new Po,lg=new j,ll=new j,cl=new j,ul=new j,cg=new j,ug=new j,dg=new j,dl=new Oe,fl=new Oe,hl=new Oe,Ku=new _t,pl=new _t,fg=new j,ml=new j;class vt extends Bn{constructor(e=new ln,n=new CE){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);const l=this.morphTargetInfluences;if(a&&l){pl.setScalar(0);for(let c=0,d=a.length;c<d;c++){const u=l[c];u!==0&&(Ku.fromBufferAttribute(a[c],n),o?pl.addScaledVector(Ku,u):pl.addScaledVector(Ku.sub(i),u))}i.add(pl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(s),Fr.copy(e.ray).recast(e.near),!(ol.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(ol,lg)===null||Fr.origin.distanceToSquared(lg)>(e.far-e.near)**2))&&(og.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(og),!(i.boundingBox!==null&&Fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Fr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],h=a[g.materialIndex],x=Math.max(g.start,p.start),S=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,b=S;y<b;y+=3){const w=o.getX(y),_=o.getX(y+1),M=o.getX(y+2);r=gl(this,h,e,i,c,d,u,w,_,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=m,h=v;g<h;g+=3){const x=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);r=gl(this,a,e,i,c,d,u,x,S,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],h=a[g.materialIndex],x=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,b=S;y<b;y+=3){const w=y,_=y+1,M=y+2;r=gl(this,h,e,i,c,d,u,w,_,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,h=v;g<h;g+=3){const x=g,S=g+1,y=g+2;r=gl(this,a,e,i,c,d,u,x,S,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function PE(t,e,n,i,r,s,a,o){let l;if(e.side===Cn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ts,o),l===null)return null;ml.copy(o),ml.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(ml);return c<n.near||c>n.far?null:{distance:c,point:ml.clone(),object:t}}function gl(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,ll),t.getVertexAttribute("position",l,cl),t.getVertexAttribute("position",c,ul);const d=PE(t,e,n,i,ll,cl,ul,fg);if(d){const u=new j;cr.getBarycoord(fg,ll,cl,ul,u),r&&(t.getVertexAttribute("uv",o,dl),t.getVertexAttribute("uv",l,fl),t.getVertexAttribute("uv",c,hl),d.uv=new Oe().addScaledVector(dl,u.x).addScaledVector(fl,u.y).addScaledVector(hl,u.z)),s&&(t.getVertexAttribute("uv1",o,dl),t.getVertexAttribute("uv1",l,fl),t.getVertexAttribute("uv1",c,hl),d.uv1=new Oe().addScaledVector(dl,u.x).addScaledVector(fl,u.y).addScaledVector(hl,u.z)),a&&(t.getVertexAttribute("normal",o,cg),t.getVertexAttribute("normal",l,ug),t.getVertexAttribute("normal",c,dg),d.normal=new j().addScaledVector(cg,u.x).addScaledVector(ug,u.y).addScaledVector(dg,u.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new j,materialIndex:0};cr.getNormal(ll,cl,ul,f.normal),d.face=f,d.barycoord=u}return d}class ev extends gn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=Nt,d=Nt,u,f){super(null,a,o,l,c,d,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hg extends Pn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ys=new ht,pg=new ht,xl=[],mg=new cs,NE=new ht,Ra=new vt,Ca=new Po;class DE extends vt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new hg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,NE)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ys),mg.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(mg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ys),Ca.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(Ca)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),e.ray.intersectsSphere(Ca)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ys),pg.multiplyMatrices(i,ys),Ra.matrixWorld=pg,Ra.raycast(e,xl);for(let a=0,o=xl.length;a<o;a++){const l=xl[a];l.instanceId=s,l.object=this,n.push(l)}xl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new hg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ev(new Float32Array(r*this.count),r,this.count,tp,Kn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Or=new Po,LE=new Oe(.5,.5),_l=new j;class xo{constructor(e=new Oi,n=new Oi,i=new Oi,r=new Oi,s=new Oi,a=new Oi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=li,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],d=s[4],u=s[5],f=s[6],p=s[7],m=s[8],v=s[9],g=s[10],h=s[11],x=s[12],S=s[13],y=s[14],b=s[15];if(r[0].setComponents(c-a,p-d,h-m,b-x).normalize(),r[1].setComponents(c+a,p+d,h+m,b+x).normalize(),r[2].setComponents(c+o,p+u,h+v,b+S).normalize(),r[3].setComponents(c-o,p-u,h-v,b-S).normalize(),i)r[4].setComponents(l,f,g,y).normalize(),r[5].setComponents(c-l,p-f,h-g,b-y).normalize();else if(r[4].setComponents(c-l,p-f,h-g,b-y).normalize(),n===li)r[5].setComponents(c+l,p+f,h+g,b+y).normalize();else if(n===go)r[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){Or.center.set(0,0,0);const n=LE.distanceTo(e.center);return Or.radius=.7071067811865476+n,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(_l.x=r.normal.x>0?e.max.x:e.min.x,_l.y=r.normal.y>0?e.max.y:e.min.y,_l.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_l)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const gg=new ht;class lp{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];gg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new xo),i[r].setFromProjectionMatrix(gg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new xo),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new lp().copy(this)}}class tv extends gn{constructor(e=[],n=Er,i,r,s,a,o,l,c,d){super(e,n,i,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class aa extends gn{constructor(e,n,i=Ti,r,s,a,o=Nt,l=Nt,c,d=qi,u=1){if(d!==qi&&d!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:n,depth:u};super(f,r,s,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ap(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class nv extends aa{constructor(e,n=Ti,i=Er,r,s,a=Nt,o=Nt,l,c=qi){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,n,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class iv extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ri extends ln{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],u=[];let f=0,p=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(u,2));function m(v,g,h,x,S,y,b,w,_,M,P){const C=y/_,D=b/M,R=y/2,L=b/2,k=w/2,z=_+1,I=M+1;let H=0,O=0;const B=new j;for(let W=0;W<I;W++){const q=W*D-L;for(let ee=0;ee<z;ee++){const J=ee*C-R;B[v]=J*x,B[g]=q*S,B[h]=k,c.push(B.x,B.y,B.z),B[v]=0,B[g]=0,B[h]=w>0?1:-1,d.push(B.x,B.y,B.z),u.push(ee/_),u.push(1-W/M),H+=1}}for(let W=0;W<M;W++)for(let q=0;q<_;q++){const ee=f+q+z*W,J=f+q+z*(W+1),X=f+(q+1)+z*(W+1),le=f+(q+1)+z*W;l.push(ee,J,le),l.push(J,X,le),O+=6}o.addGroup(p,O,P),p+=O,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class qs extends ln{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const d=[],u=[],f=[],p=[];let m=0;const v=[],g=i/2;let h=0;x(),a===!1&&(e>0&&S(!0),n>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(p,2));function x(){const y=new j,b=new j;let w=0;const _=(n-e)/i;for(let M=0;M<=s;M++){const P=[],C=M/s,D=C*(n-e)+e;for(let R=0;R<=r;R++){const L=R/r,k=L*l+o,z=Math.sin(k),I=Math.cos(k);b.x=D*z,b.y=-C*i+g,b.z=D*I,u.push(b.x,b.y,b.z),y.set(z,_,I).normalize(),f.push(y.x,y.y,y.z),p.push(L,1-C),P.push(m++)}v.push(P)}for(let M=0;M<r;M++)for(let P=0;P<s;P++){const C=v[P][M],D=v[P+1][M],R=v[P+1][M+1],L=v[P][M+1];(e>0||P!==0)&&(d.push(C,D,L),w+=3),(n>0||P!==s-1)&&(d.push(D,R,L),w+=3)}c.addGroup(h,w,0),h+=w}function S(y){const b=m,w=new Oe,_=new j;let M=0;const P=y===!0?e:n,C=y===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,g*C,0),f.push(0,C,0),p.push(.5,.5),m++;const D=m;for(let R=0;R<=r;R++){const k=R/r*l+o,z=Math.cos(k),I=Math.sin(k);_.x=P*I,_.y=g*C,_.z=P*z,u.push(_.x,_.y,_.z),f.push(0,C,0),w.x=z*.5+.5,w.y=I*.5*C+.5,p.push(w.x,w.y),m++}for(let R=0;R<r;R++){const L=b+R,k=D+R;y===!0?d.push(k,k+1,L):d.push(k+1,k,L),M+=3}c.addGroup(h,M,y===!0?1:2),h+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}function IE(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=rv(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=BE(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let d=o,u=l;for(let f=n;f<r;f+=n){const p=t[f],m=t[f+1];p<o&&(o=p),m<l&&(l=m),p>d&&(d=p),m>u&&(u=m)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return _o(s,a,n,o,l,c,0),a}function rv(t,e,n,i,r){let s;if(r===qE(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=xg(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=xg(a/i|0,t[a],t[a+1],s);return s&&oa(s,s.next)&&(So(s),s=s.next),s}function rs(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(oa(n,n.next)||bt(n.prev,n,n.next)===0)){if(So(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function _o(t,e,n,i,r,s,a){if(!t)return;!a&&s&&WE(t,i,r,s);let o=t;for(;t.prev!==t.next;){const l=t.prev,c=t.next;if(s?FE(t,i,r,s):UE(t)){e.push(l.i,t.i,c.i),So(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=OE(rs(t),e),_o(t,e,n,i,r,s,2)):a===2&&kE(t,e,n,i,r,s):_o(rs(t),e,n,i,r,s,1);break}}}function UE(t){const e=t.prev,n=t,i=t.next;if(bt(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,d=Math.min(r,s,a),u=Math.min(o,l,c),f=Math.max(r,s,a),p=Math.max(o,l,c);let m=i.next;for(;m!==e;){if(m.x>=d&&m.x<=f&&m.y>=u&&m.y<=p&&Fa(r,o,s,l,a,c,m.x,m.y)&&bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function FE(t,e,n,i){const r=t.prev,s=t,a=t.next;if(bt(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,d=r.y,u=s.y,f=a.y,p=Math.min(o,l,c),m=Math.min(d,u,f),v=Math.max(o,l,c),g=Math.max(d,u,f),h=Vf(p,m,e,n,i),x=Vf(v,g,e,n,i);let S=t.prevZ,y=t.nextZ;for(;S&&S.z>=h&&y&&y.z<=x;){if(S.x>=p&&S.x<=v&&S.y>=m&&S.y<=g&&S!==r&&S!==a&&Fa(o,d,l,u,c,f,S.x,S.y)&&bt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=p&&y.x<=v&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&Fa(o,d,l,u,c,f,y.x,y.y)&&bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=h;){if(S.x>=p&&S.x<=v&&S.y>=m&&S.y<=g&&S!==r&&S!==a&&Fa(o,d,l,u,c,f,S.x,S.y)&&bt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&Fa(o,d,l,u,c,f,y.x,y.y)&&bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function OE(t,e){let n=t;do{const i=n.prev,r=n.next.next;!oa(i,r)&&av(i,n,n.next,r)&&vo(i,r)&&vo(r,i)&&(e.push(i.i,n.i,r.i),So(n),So(n.next),n=t=r),n=n.next}while(n!==t);return rs(n)}function kE(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&KE(a,o)){let l=ov(a,o);a=rs(a,a.next),l=rs(l,l.next),_o(a,e,n,i,r,s,0),_o(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function BE(t,e,n,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=rv(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(XE(c))}r.sort(zE);for(let s=0;s<r.length;s++)n=HE(r[s],n);return n}function zE(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function HE(t,e){const n=GE(t,e);if(!n)return e;const i=ov(n,t);return rs(i,i.next),rs(n,n.next)}function GE(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,a;if(oa(t,n))return n;do{if(oa(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>s&&(s=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let d=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&sv(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const u=Math.abs(r-n.y)/(i-n.x);vo(n,t)&&(u<d||u===d&&(n.x>a.x||n.x===a.x&&VE(a,n)))&&(a=n,d=u)}n=n.next}while(n!==o);return a}function VE(t,e){return bt(t.prev,t,e.prev)<0&&bt(e.next,t,t.next)<0}function WE(t,e,n,i){let r=t;do r.z===0&&(r.z=Vf(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,jE(r)}function jE(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function Vf(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function XE(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function sv(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Fa(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&sv(t,e,n,i,r,s,a,o)}function KE(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!$E(t,e)&&(vo(t,e)&&vo(e,t)&&YE(t,e)&&(bt(t.prev,t,e.prev)||bt(t,e.prev,e))||oa(t,e)&&bt(t.prev,t,t.next)>0&&bt(e.prev,e,e.next)>0)}function bt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function oa(t,e){return t.x===e.x&&t.y===e.y}function av(t,e,n,i){const r=Sl(bt(t,e,n)),s=Sl(bt(t,e,i)),a=Sl(bt(n,i,t)),o=Sl(bt(n,i,e));return!!(r!==s&&a!==o||r===0&&vl(t,n,e)||s===0&&vl(t,i,e)||a===0&&vl(n,t,i)||o===0&&vl(n,e,i))}function vl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Sl(t){return t>0?1:t<0?-1:0}function $E(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&av(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function vo(t,e){return bt(t.prev,t,t.next)<0?bt(t,e,t.next)>=0&&bt(t,t.prev,e)>=0:bt(t,e,t.prev)<0||bt(t,t.next,e)<0}function YE(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function ov(t,e){const n=Wf(t.i,t.x,t.y),i=Wf(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function xg(t,e,n,i){const r=Wf(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function So(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Wf(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qE(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}class ZE{static triangulate(e,n,i=2){return IE(e,n,i)}}class cp{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return cp.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];_g(e),vg(i,e);let a=e.length;n.forEach(_g);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,vg(i,n[l]);const o=ZE.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function _g(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function vg(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class jc extends ln{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,d=l+1,u=e/o,f=n/l,p=[],m=[],v=[],g=[];for(let h=0;h<d;h++){const x=h*f-a;for(let S=0;S<c;S++){const y=S*u-s;m.push(y,-x,0),v.push(0,0,1),g.push(S/o),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<o;x++){const S=x+c*h,y=x+c*(h+1),b=x+1+c*(h+1),w=x+1+c*h;p.push(S,y,w),p.push(y,b,w)}this.setIndex(p),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(v,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xc extends ln{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new j,f=new j,p=[],m=[],v=[],g=[];for(let h=0;h<=i;h++){const x=[],S=h/i,y=a+S*o,b=e*Math.cos(y),w=Math.sqrt(e*e-b*b);let _=0;h===0&&a===0?_=.5/n:h===i&&l===Math.PI&&(_=-.5/n);for(let M=0;M<=n;M++){const P=M/n,C=r+P*s;u.x=-w*Math.cos(C),u.y=b,u.z=w*Math.sin(C),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(P+_,1-S),x.push(c++)}d.push(x)}for(let h=0;h<i;h++)for(let x=0;x<n;x++){const S=d[h][x+1],y=d[h][x],b=d[h+1][x],w=d[h+1][x+1];(h!==0||a>0)&&p.push(S,y,w),(h!==i-1||l<Math.PI)&&p.push(y,b,w)}this.setIndex(p),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(v,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class up extends ln{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],d=[],u=[],f=new j,p=new j,m=new j;for(let v=0;v<=i;v++){const g=a+v/i*o;for(let h=0;h<=r;h++){const x=h/r*s;p.x=(e+n*Math.cos(g))*Math.cos(x),p.y=(e+n*Math.cos(g))*Math.sin(x),p.z=n*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),m.subVectors(p,f).normalize(),d.push(m.x,m.y,m.z),u.push(h/r),u.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=r;g++){const h=(r+1)*v+g-1,x=(r+1)*(v-1)+g-1,S=(r+1)*(v-1)+g,y=(r+1)*v+g;l.push(h,x,y),l.push(x,S,y)}this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new up(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function la(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(Sg(r))r.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(Sg(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function hn(t){const e={};for(let n=0;n<t.length;n++){const i=la(t[n]);for(const r in i)e[r]=i[r]}return e}function Sg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function QE(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function lv(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const JE={clone:la,merge:hn};var e1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ss extends No{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e1,this.fragmentShader=t1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=la(e.uniforms),this.uniformsGroups=QE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(r.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new j().fromArray(r.value);break;case"v4":this.uniforms[i].value=new _t().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class n1 extends ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Kr extends No{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zf,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class i1 extends No{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=XM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class r1 extends No{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const yg={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(Mg(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!Mg(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function Mg(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class s1{constructor(e,n,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=c.length;u<f;u+=2){const p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const a1=new s1;class dp{constructor(e){this.manager=e!==void 0?e:a1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}dp.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ii={};class o1 extends Error{constructor(e,n){super(e),this.response=n}}class l1 extends dp{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=yg.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{n&&n(s),this.manager.itemEnd(e)},0);return}if(Ii[e]!==void 0){Ii[e].push({onLoad:n,onProgress:i,onError:r});return}Ii[e]=[],Ii[e].push({onLoad:n,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&He("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Ii[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,m=p!==0;let v=0;const g=new ReadableStream({start(h){x();function x(){u.read().then(({done:S,value:y})=>{if(S)h.close();else{v+=y.byteLength;const b=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:p});for(let w=0,_=d.length;w<_;w++){const M=d[w];M.onProgress&&M.onProgress(b)}h.enqueue(y),x()}},S=>{h.error(S)})}}});return new Response(g)}else throw new o1(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{yg.add(`file:${e}`,c);const d=Ii[e];delete Ii[e];for(let u=0,f=d.length;u<f;u++){const p=d[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{const d=Ii[e];if(d===void 0)throw this.manager.itemError(e),c;delete Ii[e];for(let u=0,f=d.length;u<f;u++){const p=d[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class cv extends Bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class uv extends cv{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const $u=new ht,Eg=new j,wg=new j;class c1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Eg.setFromMatrixPosition(e.matrixWorld),n.position.copy(Eg),wg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(wg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){$u.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix($u,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===go||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply($u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const yl=new j,Ml=new wr,mi=new j;class dv extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yl,Ml,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,Ml,mi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){const r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(yl,Ml,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,Ml,mi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const ir=new j,bg=new Oe,Tg=new Oe;class Xn extends dv{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Hf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hf*2*Math.atan(Math.tan(jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,n){return this.getViewBounds(e,bg,Tg),n.subVectors(Tg,bg)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(jl*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class fv extends dv{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class u1 extends c1{constructor(){super(new fv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jf extends cv{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new u1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Ms=-90,Es=1;class fp extends Bn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Xn(Ms,Es,e,n);r.layers=this.layers,this.add(r);const s=new Xn(Ms,Es,e,n);s.layers=this.layers,this.add(s);const a=new Xn(Ms,Es,e,n);a.layers=this.layers,this.add(a);const o=new Xn(Ms,Es,e,n);o.layers=this.layers,this.add(o);const l=new Xn(Ms,Es,e,n);l.layers=this.layers,this.add(l);const c=new Xn(Ms,Es,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===go)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(u,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class d1 extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class f1{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,He("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}class Ag{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ye(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class h1 extends Cr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Rg(t,e,n,i){const r=p1(i);switch(n){case H_:return t*e;case tp:return t*e/r.components*r.byteLength;case np:return t*e/r.components*r.byteLength;case is:return t*e*2/r.components*r.byteLength;case ip:return t*e*2/r.components*r.byteLength;case G_:return t*e*3/r.components*r.byteLength;case yi:return t*e*4/r.components*r.byteLength;case rp:return t*e*4/r.components*r.byteLength;case Hl:case Gl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Vl:case Wl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case df:case hf:return Math.max(t,16)*Math.max(e,8)/4;case uf:case ff:return Math.max(t,8)*Math.max(e,8)/2;case pf:case mf:case xf:case _f:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case gf:case vc:case vf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Sf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case yf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Mf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Ef:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case wf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case bf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Tf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Af:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Rf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Cf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Pf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Nf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Df:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Lf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case If:case Uf:case Ff:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Of:case kf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Sc:case Bf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function p1(t){switch(t){case Un:case O_:return{byteLength:1,components:1};case mo:case k_:case Ai:return{byteLength:2,components:1};case Jh:case ep:return{byteLength:2,components:4};case Ti:case Qh:case Kn:return{byteLength:4,components:1};case B_:case z_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zh}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hv(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function m1(t){const e=new WeakMap;function n(l,c){const d=l.array,u=l.usage,f=d.byteLength,p=t.createBuffer();t.bindBuffer(c,p),t.bufferData(c,d,u),l.onUploadCallback();let m;if(d instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=t.HALF_FLOAT;else if(d instanceof Uint16Array)m=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=t.SHORT;else if(d instanceof Uint32Array)m=t.UNSIGNED_INT;else if(d instanceof Int32Array)m=t.INT;else if(d instanceof Int8Array)m=t.BYTE;else if(d instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,d){const u=c.array,f=c.updateRanges;if(t.bindBuffer(d,l),f.length===0)t.bufferSubData(d,0,u);else{f.sort(r);let p=0;for(let m=1;m<f.length;m++){const v=f[p],g=f[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,v=f.length;m<v;m++){const g=f[m];t.bufferSubData(d,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,n(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:s,remove:a,update:o}}var g1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x1=`#ifdef USE_ALPHAHASH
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
#endif`,_1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,E1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w1=`#ifdef USE_BATCHING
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
#endif`,b1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C1=`#ifdef USE_IRIDESCENCE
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
#endif`,P1=`#ifdef USE_BUMPMAP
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
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B1=`#define PI 3.141592653589793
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
} // validated`,z1=`vec3 transformedNormal = objectNormal;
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
#endif`,H1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j1="gl_FragColor = linearToOutputTexel( gl_FragColor );",X1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ew=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,iw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ow=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,lw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fw=`PhysicalMaterial material;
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
#endif`,hw=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,pw=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,gw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,_w=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ew=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ww=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bw=`#if defined( USE_POINTS_UV )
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
#endif`,Tw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Aw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cw=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nw=`#ifdef USE_MORPHTARGETS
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
#endif`,Dw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ow=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kw=`#ifdef USE_NORMALMAP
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
#endif`,Bw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ww=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$w=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Qw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eb=`float getShadowMask() {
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
}`,tb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nb=`#ifdef USE_SKINNING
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
#endif`,ib=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rb=`#ifdef USE_SKINNING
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
#endif`,sb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ab=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ob=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cb=`#ifdef USE_TRANSMISSION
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
#endif`,ub=`#ifdef USE_TRANSMISSION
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gb=`uniform sampler2D t2D;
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
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_b=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yb=`#include <common>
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
}`,Mb=`#if DEPTH_PACKING == 3200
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
}`,Eb=`#define DISTANCE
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
}`,wb=`#define DISTANCE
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ab=`uniform float scale;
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#include <common>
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
}`,Pb=`uniform vec3 diffuse;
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
}`,Nb=`#define LAMBERT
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
}`,Db=`#define LAMBERT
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
}`,Lb=`#define MATCAP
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
}`,Ib=`#define MATCAP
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
}`,Ub=`#define NORMAL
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
}`,Fb=`#define NORMAL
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
}`,Ob=`#define PHONG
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
}`,kb=`#define PHONG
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
}`,Bb=`#define STANDARD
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
}`,zb=`#define STANDARD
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
}`,Hb=`#define TOON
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
}`,Gb=`#define TOON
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
}`,Vb=`uniform float size;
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
}`,Wb=`uniform vec3 diffuse;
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
}`,jb=`#include <common>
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
}`,Xb=`uniform vec3 color;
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
}`,Kb=`uniform float rotation;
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
}`,$b=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:g1,alphahash_pars_fragment:x1,alphamap_fragment:_1,alphamap_pars_fragment:v1,alphatest_fragment:S1,alphatest_pars_fragment:y1,aomap_fragment:M1,aomap_pars_fragment:E1,batching_pars_vertex:w1,batching_vertex:b1,begin_vertex:T1,beginnormal_vertex:A1,bsdfs:R1,iridescence_fragment:C1,bumpmap_pars_fragment:P1,clipping_planes_fragment:N1,clipping_planes_pars_fragment:D1,clipping_planes_pars_vertex:L1,clipping_planes_vertex:I1,color_fragment:U1,color_pars_fragment:F1,color_pars_vertex:O1,color_vertex:k1,common:B1,defaultnormal_vertex:z1,displacementmap_pars_vertex:H1,displacementmap_vertex:G1,emissivemap_fragment:V1,emissivemap_pars_fragment:W1,colorspace_fragment:j1,colorspace_pars_fragment:X1,envmap_fragment:K1,envmap_common_pars_fragment:$1,envmap_pars_fragment:Y1,envmap_pars_vertex:q1,envmap_physical_pars_fragment:ow,envmap_vertex:Z1,fog_vertex:Q1,fog_pars_vertex:J1,fog_fragment:ew,fog_pars_fragment:tw,gradientmap_pars_fragment:nw,lightmap_pars_fragment:iw,lights_lambert_fragment:rw,lights_lambert_pars_fragment:sw,lights_pars_begin:aw,lights_toon_fragment:lw,lights_toon_pars_fragment:cw,lights_phong_fragment:uw,lights_phong_pars_fragment:dw,lights_physical_fragment:fw,lights_physical_pars_fragment:hw,lights_fragment_begin:pw,lights_fragment_maps:mw,lights_fragment_end:gw,lightprobes_pars_fragment:xw,logdepthbuf_fragment:_w,logdepthbuf_pars_fragment:vw,logdepthbuf_pars_vertex:Sw,logdepthbuf_vertex:yw,map_fragment:Mw,map_pars_fragment:Ew,map_particle_fragment:ww,map_particle_pars_fragment:bw,metalnessmap_fragment:Tw,metalnessmap_pars_fragment:Aw,morphinstance_vertex:Rw,morphcolor_vertex:Cw,morphnormal_vertex:Pw,morphtarget_pars_vertex:Nw,morphtarget_vertex:Dw,normal_fragment_begin:Lw,normal_fragment_maps:Iw,normal_pars_fragment:Uw,normal_pars_vertex:Fw,normal_vertex:Ow,normalmap_pars_fragment:kw,clearcoat_normal_fragment_begin:Bw,clearcoat_normal_fragment_maps:zw,clearcoat_pars_fragment:Hw,iridescence_pars_fragment:Gw,opaque_fragment:Vw,packing:Ww,premultiplied_alpha_fragment:jw,project_vertex:Xw,dithering_fragment:Kw,dithering_pars_fragment:$w,roughnessmap_fragment:Yw,roughnessmap_pars_fragment:qw,shadowmap_pars_fragment:Zw,shadowmap_pars_vertex:Qw,shadowmap_vertex:Jw,shadowmask_pars_fragment:eb,skinbase_vertex:tb,skinning_pars_vertex:nb,skinning_vertex:ib,skinnormal_vertex:rb,specularmap_fragment:sb,specularmap_pars_fragment:ab,tonemapping_fragment:ob,tonemapping_pars_fragment:lb,transmission_fragment:cb,transmission_pars_fragment:ub,uv_pars_fragment:db,uv_pars_vertex:fb,uv_vertex:hb,worldpos_vertex:pb,background_vert:mb,background_frag:gb,backgroundCube_vert:xb,backgroundCube_frag:_b,cube_vert:vb,cube_frag:Sb,depth_vert:yb,depth_frag:Mb,distance_vert:Eb,distance_frag:wb,equirect_vert:bb,equirect_frag:Tb,linedashed_vert:Ab,linedashed_frag:Rb,meshbasic_vert:Cb,meshbasic_frag:Pb,meshlambert_vert:Nb,meshlambert_frag:Db,meshmatcap_vert:Lb,meshmatcap_frag:Ib,meshnormal_vert:Ub,meshnormal_frag:Fb,meshphong_vert:Ob,meshphong_frag:kb,meshphysical_vert:Bb,meshphysical_frag:zb,meshtoon_vert:Hb,meshtoon_frag:Gb,points_vert:Vb,points_frag:Wb,shadow_vert:jb,shadow_frag:Xb,sprite_vert:Kb,sprite_frag:$b};class hp extends bi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new tv(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ri(5,5,5),s=new ss({name:"CubemapFromEquirect",uniforms:la(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:$s});s.uniforms.tEquirect.value=n;const a=new vt(r,s),o=n.minFilter;return n.minFilter===ra&&(n.minFilter=bn),new fp(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}class pv{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new fp(1,10,null),this._boxMesh=new vt(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===Er||e.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function wc(t,e,n){return new hp(t,{minFilter:ra,generateMipmaps:e,type:Ai,colorSpace:yc,depthBuffer:n})}function ha(t,e,n){return new ss({name:t,uniforms:e,vertexShader:je.cube_vert,fragmentShader:n,side:Cn,blending:$s,depthTest:!1,depthWrite:!1})}function Cg(t){return ha(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pg(t){return ha(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Yb=256,Ng=256,qb=512;class Zb{constructor(e){this._cubeMapGenerator=new pv(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){const r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Gf(6/s),16),Yb),o=Math.min(2*a,Ng),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=wc(a,!1,!1),i.texture.minFilter=bn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Qb());const f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const n=e.image,r=e.mapping===Er||e.mapping===ns?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(Gf(r),Ng),qb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Qb(){return ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const be={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},_i={basic:{uniforms:hn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:hn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:hn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:hn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:hn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ke(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:hn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:hn([be.points,be.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:hn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:hn([be.common,be.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:hn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:hn([be.sprite,be.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:hn([be.common,be.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:hn([be.lights,be.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};_i.physical={uniforms:hn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const El={r:0,b:0,g:0},Jb=new ht,mv=new Ge;mv.set(-1,0,0,0,1,0,0,0,1);function eT(t,e,n,i,r,s){const a=new Ke(0);let o=r===!0?0:1,l,c,d=null,u=0,f=null,p=new WeakMap,m=null;function v(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){const _=w.mapping;(_===Er||_===ns||_===Bl||_===zl)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(b):w=e.get(w)}return w}function g(b){const w=b.background;let _=p.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(b,_));const M=b.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==M){const P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Zb(t)),_.renderTarget=m.fromTexture(w,M,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function h(b){let w=!1;const _=v(b);_===null?S(a,o):_&&_.isColor&&(S(_,1),w=!0);const M=t.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(b,w){const _=v(w);_&&_.isCubeTexture?(c===void 0&&(c=new vt(new Ri(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:la(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jb.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mv),c.material.toneMapped=Qe.getTransfer(_.colorSpace)!==at,(d!==_||u!==_.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=t.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new vt(new jc(2,2),new ss({name:"BackgroundMaterial",uniforms:la(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(_.colorSpace)!==at,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,d=_,u=_.version,f=t.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,w){b.getRGB(El,lv(t)),n.buffers.color.setClear(El.r,El.g,El.b,w,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,S(a,o)},render:h,addToRenderList:x,dispose:y}}function tT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(D,R,L,k,z){let I=!1;const H=u(D,k,L,R);s!==H&&(s=H,c(s.object)),I=p(D,k,L,z),I&&m(D,k,L,z),z!==null&&e.update(z,t.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,y(D,R,L,k),z!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return t.createVertexArray()}function c(D){return t.bindVertexArray(D)}function d(D){return t.deleteVertexArray(D)}function u(D,R,L,k){const z=k.wireframe===!0;let I=i[R.id];I===void 0&&(I={},i[R.id]=I);const H=D.isInstancedMesh===!0?D.id:0;let O=I[H];O===void 0&&(O={},I[H]=O);let B=O[L.id];B===void 0&&(B={},O[L.id]=B);let W=B[z];return W===void 0&&(W=f(l()),B[z]=W),W}function f(D){const R=[],L=[],k=[];for(let z=0;z<n;z++)R[z]=0,L[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:k,object:D,attributes:{},index:null}}function p(D,R,L,k){const z=s.attributes,I=R.attributes;let H=0;const O=L.getAttributes();for(const B in O)if(O[B].location>=0){const q=z[B];let ee=I[B];if(ee===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor)),q===void 0||q.attribute!==ee||ee&&q.data!==ee.data)return!0;H++}return s.attributesNum!==H||s.index!==k}function m(D,R,L,k){const z={},I=R.attributes;let H=0;const O=L.getAttributes();for(const B in O)if(O[B].location>=0){let q=I[B];q===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(q=D.instanceColor));const ee={};ee.attribute=q,q&&q.data&&(ee.data=q.data),z[B]=ee,H++}s.attributes=z,s.attributesNum=H,s.index=k}function v(){const D=s.newAttributes;for(let R=0,L=D.length;R<L;R++)D[R]=0}function g(D){h(D,0)}function h(D,R){const L=s.newAttributes,k=s.enabledAttributes,z=s.attributeDivisors;L[D]=1,k[D]===0&&(t.enableVertexAttribArray(D),k[D]=1),z[D]!==R&&(t.vertexAttribDivisor(D,R),z[D]=R)}function x(){const D=s.newAttributes,R=s.enabledAttributes;for(let L=0,k=R.length;L<k;L++)R[L]!==D[L]&&(t.disableVertexAttribArray(L),R[L]=0)}function S(D,R,L,k,z,I,H){H===!0?t.vertexAttribIPointer(D,R,L,z,I):t.vertexAttribPointer(D,R,L,k,z,I)}function y(D,R,L,k){v();const z=k.attributes,I=L.getAttributes(),H=R.defaultAttributeValues;for(const O in I){const B=I[O];if(B.location>=0){let W=z[O];if(W===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){const q=W.normalized,ee=W.itemSize,J=e.get(W);if(J===void 0)continue;const X=J.buffer,le=J.type,re=J.bytesPerElement,xe=le===t.INT||le===t.UNSIGNED_INT||W.gpuType===Qh;if(W.isInterleavedBufferAttribute){const de=W.data,Ue=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Mt=W.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Fe=0;Fe<B.locationSize;Fe++)h(B.location+Fe,de.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Fe=0;Fe<B.locationSize;Fe++)g(B.location+Fe);t.bindBuffer(t.ARRAY_BUFFER,X);for(let Fe=0;Fe<B.locationSize;Fe++)S(B.location+Fe,ee/B.locationSize,le,q,Ue*re,(Mt+ee/B.locationSize*Fe)*re,xe)}else{if(W.isInstancedBufferAttribute){for(let de=0;de<B.locationSize;de++)h(B.location+de,W.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let de=0;de<B.locationSize;de++)g(B.location+de);t.bindBuffer(t.ARRAY_BUFFER,X);for(let de=0;de<B.locationSize;de++)S(B.location+de,ee/B.locationSize,le,q,ee*re,ee/B.locationSize*de*re,xe)}}else if(H!==void 0){const q=H[O];if(q!==void 0)switch(q.length){case 2:t.vertexAttrib2fv(B.location,q);break;case 3:t.vertexAttrib3fv(B.location,q);break;case 4:t.vertexAttrib4fv(B.location,q);break;default:t.vertexAttrib1fv(B.location,q)}}}}x()}function b(){P();for(const D in i){const R=i[D];for(const L in R){const k=R[L];for(const z in k){const I=k[z];for(const H in I)d(I[H].object),delete I[H];delete k[z]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;const R=i[D.id];for(const L in R){const k=R[L];for(const z in k){const I=k[z];for(const H in I)d(I[H].object),delete I[H];delete k[z]}}delete i[D.id]}function _(D){for(const R in i){const L=i[R];for(const k in L){const z=L[k];if(z[D.id]===void 0)continue;const I=z[D.id];for(const H in I)d(I[H].object),delete I[H];delete z[D.id]}}}function M(D){for(const R in i){const L=i[R],k=D.isInstancedMesh===!0?D.id:0,z=L[k];if(z!==void 0){for(const I in z){const H=z[I];for(const O in H)d(H[O].object),delete H[O];delete z[I]}delete L[k],Object.keys(L).length===0&&delete i[R]}}}function P(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function nT(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,d){d!==0&&(t.drawArraysInstanced(i,l,c,d),n.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let f=0;for(let p=0;p<d;p++)f+=c[p];n.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function iT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==yi&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Un&&_!==Kn&&!M&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(He("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:w}}function rT(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Oi,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||r;return r=f,i=u.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){n=d(u,f,0)},this.setState=function(u,f,p){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,h=t.get(u);if(!r||m===null||m.length===0||s&&!g)s?d(null):c();else{const x=s?0:i,S=x*4;let y=h.clippingState||null;l.value=y,y=d(m,f,S,p);for(let b=0;b!==S;++b)y[b]=n[b];h.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,f,p,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const h=p+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<h)&&(g=new Float32Array(h));for(let S=0,y=p;S!==v;++S,y+=4)a.copy(u[S]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}const Dg=256,sT=3,aT=20,gv=256,xv=16,oT=3,lT=new j,cT=new Ke;class bc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pv(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=lT}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(cT));const g=new fp(i,r,d);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=v,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Dg,Gf(e))}_fromTexture(e,n){e.mapping===Er||e.mapping===ns?this._setSize(e.image.length===0?Dg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=wc(e,!1,!1),i=Math.log2(e)-sT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wc(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uT(),this._integrationMaterial=dT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/xv);for(let a=0;a<=i;a++){const o=bc.lodToRoughness(a,i);if(a>i-oT)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(gv*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=fT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function uT(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gv}u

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
	`)}function dT(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xv}},`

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
	`)}function fT(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${aT}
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
	`)}function hT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?a(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===Bl||p===zl)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const v=new hp(m.height);return v.fromEquirectangularTexture(t,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,m=p===Bl||p===zl,v=p===Er||p===ns;if(m||v){let g=n.get(f);const h=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new bc(t)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture;if(g!==void 0)return g.texture;{const x=f.image;return m&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new bc(t)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",d),g.texture):null}}}return f}function o(f,p){return p===Bl?f.mapping=Er:p===zl&&(f.mapping=ns),f}function l(f){let p=0;const m=6;for(let v=0;v<m;v++)f[v]!==void 0&&p++;return p===m}function c(f){const p=f.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(f){const p=f.target;p.removeEventListener("dispose",d);const m=n.get(p);m!==void 0&&(n.delete(p),m.dispose())}function u(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function pT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Gi("WebGLRenderer: "+i+" extension not supported."),r}}}function mT(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const v=s.get(m);v&&(e.remove(v),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function c(m,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),a.register(v,v.id,v),n.memory.geometries++),v}function d(m){const v=m.attributes;for(const g in v)e.update(v[g],t.ARRAY_BUFFER)}function u(m){const v=m.index,g=m.attributes.position;let h=0;if(g===void 0)return;const x=v!==null?v.count:g.count-1,S=g.count>=65535?Q_:Z_,y=new S(Math.ceil(x/3)*6,1),b=y.array;if(v!==null){const _=v.array;h=v.version;for(let M=0,P=0;M<x;M+=3){const C=_[M+0],D=_[M+1],R=_[M+2];b[P++]=C,b[P++]=D,b[P++]=D,b[P++]=R,b[P++]=R,b[P++]=C}}else{h=g.version;for(let _=0,M=0;_<x;_+=3){const P=_+0,C=_+1,D=_+2;b[M++]=P,b[M++]=C,b[M++]=C,b[M++]=D,b[M++]=D,b[M++]=P}}y.version=h;const w=s.get(m);w&&e.remove(w),s.set(m,y)}function f(m){const v=s.get(m);if(v){const g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return s.get(m)}function p(){for(const m in r){const v=r[m].deref();v!==void 0&&l(v)}}return{get:c,update:d,getWireframeAttribute:f,dispose:p}}function gT(t,e,n){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){t.drawElements(i,f,s,u*a),n.update(f,i,1)}function c(u,f,p){p!==0&&(t.drawElementsInstanced(i,f,s,u*a,p),n.update(f,i,p))}function d(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,p);let v=0;for(let g=0;g<p;g++)v+=f[g];n.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function xT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function _T(t,e,n){const i=new WeakMap,r=new _t;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let P=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let S=0;p===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let y=o.attributes.position.count*S,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const w=new Float32Array(y*b*4*u),_=new K_(w,y,b,u);_.type=Kn,_.needsUpdate=!0;const M=S*4;for(let C=0;C<u;C++){const D=g[C],R=h[C],L=x[C],k=y*b*4*C;for(let z=0;z<D.count;z++){const I=z*M;p===!0&&(r.fromBufferAttribute(D,z),w[k+I+0]=r.x,w[k+I+1]=r.y,w[k+I+2]=r.z,w[k+I+3]=0),m===!0&&(r.fromBufferAttribute(R,z),w[k+I+4]=r.x,w[k+I+5]=r.y,w[k+I+6]=r.z,w[k+I+7]=0),v===!0&&(r.fromBufferAttribute(L,z),w[k+I+8]=r.x,w[k+I+9]=r.y,w[k+I+10]=r.z,w[k+I+11]=L.itemSize===4?r.w:1)}}f={count:u,texture:_,size:new Oe(y,b)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function vT(t,e,n,i,r){let s=new WeakMap;function a(c){const d=r.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==d&&(e.update(f),s.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==d&&(p.update(),s.set(p,d))}return f}function o(){s=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:a,dispose:o}}const ST={[C_]:"LINEAR_TONE_MAPPING",[P_]:"REINHARD_TONE_MAPPING",[N_]:"CINEON_TONE_MAPPING",[D_]:"ACES_FILMIC_TONE_MAPPING",[I_]:"AGX_TONE_MAPPING",[U_]:"NEUTRAL_TONE_MAPPING",[L_]:"CUSTOM_TONE_MAPPING"};function yT(t,e,n,i,r,s){const a=new bi(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new ln;d.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Lt([0,2,0,0,2,0],2));const u=new n1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new vt(d,u),p=new fv(-1,1,1,-1,0,1);let m=null,v=null,g=!1,h,x=null,S=[],y=!1,b=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let M=0;M<S.length;M++){const P=S[M];P.setSize&&P.setSize(w,_)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;const _=a.width,M=a.height;S.length>0&&o===null&&(o=new bi(_,M,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new bi(_,M,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));const P=r===!0&&S.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new aa(_,M),s===!0&&(c.format=ki,c.type=sa)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<S.length;C++){const D=S[C];D.setSize&&D.setSize(_,M),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(w,_){if(g||w.toneMapping===Wi&&S.length===0)return!1;if(x=_,_!==null){const M=_.width,P=_.height;(a.width!==M||a.height!==P)&&this.setSize(M,P)}return y===!1&&w.setRenderTarget(a),h=w.toneMapping,w.toneMapping=Wi,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=h,g=!0;const _=performance.now(),M=(_-b)/1e3;b=_;let P=a,C=o;for(let D=0;D<S.length;D++){const R=S[D];R.enabled!==!1&&(R.render(w,C,P,M),R.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,u.defines={},Qe.getTransfer(m)===at&&(u.defines.SRGB_TRANSFER="");const D=ST[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(x),w.render(f,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const _v=new gn,vv=new aa(1,1),Sv=new nv(1),yv=new K_,Mv=new pE,Ev=new tv,Lg=[],Ig=[],Ug=new Float32Array(16),Fg=new Float32Array(9),Og=new Float32Array(4);function pa(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Lg[r];if(s===void 0&&(s=new Float32Array(r),Lg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Gt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Vt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Kc(t,e){let n=Ig[e];n===void 0&&(n=new Int32Array(e),Ig[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function MT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function ET(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Gt(n,e))return;t.uniform2fv(this.addr,e),Vt(n,e)}}function wT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Gt(n,e))return;t.uniform3fv(this.addr,e),Vt(n,e)}}function bT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Gt(n,e))return;t.uniform4fv(this.addr,e),Vt(n,e)}}function TT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Gt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Vt(n,e)}else{if(Gt(n,i))return;Og.set(i),t.uniformMatrix2fv(this.addr,!1,Og),Vt(n,i)}}function AT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Gt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Vt(n,e)}else{if(Gt(n,i))return;Fg.set(i),t.uniformMatrix3fv(this.addr,!1,Fg),Vt(n,i)}}function RT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Gt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Vt(n,e)}else{if(Gt(n,i))return;Ug.set(i),t.uniformMatrix4fv(this.addr,!1,Ug),Vt(n,i)}}function CT(t,e){const n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function PT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Gt(n,e))return;t.uniform2iv(this.addr,e),Vt(n,e)}}function NT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Gt(n,e))return;t.uniform3iv(this.addr,e),Vt(n,e)}}function DT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Gt(n,e))return;t.uniform4iv(this.addr,e),Vt(n,e)}}function LT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function IT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Gt(n,e))return;t.uniform2uiv(this.addr,e),Vt(n,e)}}function UT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Gt(n,e))return;t.uniform3uiv(this.addr,e),Vt(n,e)}}function FT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Gt(n,e))return;t.uniform4uiv(this.addr,e),Vt(n,e)}}function $c(t){return t.version===0&&(t.compareFunction=j_,t.needsUpdate=!0),t}function OT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=$c(vv):s=_v,n.setTexture2D(e||s,r)}function kT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Mv,r)}function BT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=$c(Sv):s=Ev,n.setTextureCube(e||s,r)}function zT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||yv,r)}function HT(t){switch(t){case 5126:return MT;case 35664:return ET;case 35665:return wT;case 35666:return bT;case 35674:return TT;case 35675:return AT;case 35676:return RT;case 5124:case 35670:return CT;case 35667:case 35671:return PT;case 35668:case 35672:return NT;case 35669:case 35673:return DT;case 5125:return LT;case 36294:return IT;case 36295:return UT;case 36296:return FT;case 35678:case 36198:case 36298:case 36306:case 35682:return OT;case 35679:case 36299:case 36307:return kT;case 35680:case 36300:case 36308:case 36293:return BT;case 36289:case 36303:case 36311:case 36292:return zT}}function GT(t,e){t.uniform1fv(this.addr,e)}function VT(t,e){const n=pa(e,this.size,2);t.uniform2fv(this.addr,n)}function WT(t,e){const n=pa(e,this.size,3);t.uniform3fv(this.addr,n)}function jT(t,e){const n=pa(e,this.size,4);t.uniform4fv(this.addr,n)}function XT(t,e){const n=pa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function KT(t,e){const n=pa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function $T(t,e){const n=pa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function YT(t,e){t.uniform1iv(this.addr,e)}function qT(t,e){t.uniform2iv(this.addr,e)}function ZT(t,e){t.uniform3iv(this.addr,e)}function QT(t,e){t.uniform4iv(this.addr,e)}function JT(t,e){t.uniform1uiv(this.addr,e)}function e2(t,e){t.uniform2uiv(this.addr,e)}function t2(t,e){t.uniform3uiv(this.addr,e)}function n2(t,e){t.uniform4uiv(this.addr,e)}function i2(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Gt(i,s)||(t.uniform1iv(this.addr,s),Vt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=$c(vv):a=_v;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function r2(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Gt(i,s)||(t.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Mv,s[a])}function s2(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Gt(i,s)||(t.uniform1iv(this.addr,s),Vt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=$c(Sv):a=Ev;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function a2(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Gt(i,s)||(t.uniform1iv(this.addr,s),Vt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||yv,s[a])}function o2(t){switch(t){case 5126:return GT;case 35664:return VT;case 35665:return WT;case 35666:return jT;case 35674:return XT;case 35675:return KT;case 35676:return $T;case 5124:case 35670:return YT;case 35667:case 35671:return qT;case 35668:case 35672:return ZT;case 35669:case 35673:return QT;case 5125:return JT;case 36294:return e2;case 36295:return t2;case 36296:return n2;case 35678:case 36198:case 36298:case 36306:case 35682:return i2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return a2}}class l2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=HT(n.type)}}class c2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=o2(n.type)}}class u2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Yu=/(\w+)(\])?(\[|\.)?/g;function kg(t,e){t.seq.push(e),t.map[e.id]=e}function d2(t,e,n){const i=t.name,r=i.length;for(Yu.lastIndex=0;;){const s=Yu.exec(i),a=Yu.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){kg(n,c===void 0?new l2(o,t,e):new c2(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new u2(o),kg(n,u)),n=u}}}class Xl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);d2(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Bg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const f2=37297;let h2=0;function p2(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const zg=new Ge;function m2(t){Qe._getMatrix(zg,Qe.workingColorSpace,t);const e=`mat3( ${zg.elements.map(n=>n.toFixed(4))} )`;switch(Qe.getTransfer(t)){case Mc:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Hg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+p2(t.getShaderSource(e),o)}else return s}function g2(t,e){const n=m2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const x2={[C_]:"Linear",[P_]:"Reinhard",[N_]:"Cineon",[D_]:"ACESFilmic",[I_]:"AgX",[U_]:"Neutral",[L_]:"Custom"};function _2(t,e){const n=x2[e];return n===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const wl=new j;function v2(){Qe.getLuminanceCoefficients(wl);const t=wl.x.toFixed(4),e=wl.y.toFixed(4),n=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function y2(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function M2(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Oa(t){return t!==""}function Gg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const E2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xf(t){return t.replace(E2,w2)}function w2(t,e){const n=je[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xf(n)}const b2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wg(t){return t.replace(b2,T2)}function T2(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function jg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const A2={[kl]:"SHADOWMAP_TYPE_PCF",[Ua]:"SHADOWMAP_TYPE_VSM"};function R2(t){return A2[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const C2={[ns]:"ENVMAP_MODE_REFRACTION"};function P2(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":C2[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const N2={[R_]:"ENVMAP_BLENDING_MULTIPLY",[VM]:"ENVMAP_BLENDING_MIX",[WM]:"ENVMAP_BLENDING_ADD"};function D2(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":N2[t.combine]||"ENVMAP_BLENDING_NONE"}function L2(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=R2(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=P2(n),u=D2(n),f=S2(n),p=y2(s),m=r.createProgram();let v,g,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Oa).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Oa).join(`
`),g.length>0&&(g+=`
`)):(v=[jg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),g=[jg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Wi?"#define TONE_MAPPING":"",n.toneMapping!==Wi?je.tonemapping_pars_fragment:"",n.toneMapping!==Wi?_2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,g2("linearToOutputTexel",n.outputColorSpace),v2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Oa).join(`
`)),a=Xf(a),a=Gg(a,n),a=Vg(a,n),o=Xf(o),o=Gg(o,n),o=Vg(o,n),a=Wg(a),o=Wg(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",n.glslVersion===Km?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Km?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=h+v+a,S=h+g+o,y=Bg(r,r.VERTEX_SHADER,x),b=Bg(r,r.FRAGMENT_SHADER,S);r.attachShader(m,y),r.attachShader(m,b),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(C){if(t.debug.checkShaderErrors){const D=r.getProgramInfoLog(m)||"",R=r.getShaderInfoLog(y)||"",L=r.getShaderInfoLog(b)||"",k=D.trim(),z=R.trim(),I=L.trim();let H=!0,O=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,y,b);else{const B=Hg(r,y,"vertex"),W=Hg(r,b,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+B+`
`+W)}else k!==""?He("WebGLProgram: Program Info Log:",k):(z===""||I==="")&&(O=!1);O&&(C.diagnostics={runnable:H,programLog:k,vertexShader:{log:z,prefix:v},fragmentShader:{log:I,prefix:g}})}r.deleteShader(y),r.deleteShader(b),_=new Xl(r,m),M=M2(r,m)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,f2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=b,this}let I2=0;class U2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new F2(e),n.set(e,i)),i}}class F2{constructor(e){this.id=I2++,this.code=e,this.usedTimes=0}}function O2(t){return t===is||t===vc||t===Sc}function k2(t,e,n,i,r,s){const a=new $_,o=new U2,l=new Set,c=[],d=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,P,C,D,R){const L=C.fog,k=D.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||z,I),O=f[_.type];let B=i.precision;_.precision!==null&&(B=i.getMaxPrecision(_.precision),B!==_.precision&&He("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));const W=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,q=W!==void 0?W.length:0;let ee=0;k.morphAttributes.position!==void 0&&(ee=1),k.morphAttributes.normal!==void 0&&(ee=2),k.morphAttributes.color!==void 0&&(ee=3);let J,X,le,re;if(O){const we=_i[O];J=we.vertexShader,X=we.fragmentShader}else{J=_.vertexShader,X=_.fragmentShader;const we=o.getVertexShaderStage(_),We=o.getFragmentShaderStage(_);o.update(_,we,We),le=we.id,re=We.id}const xe=t.getRenderTarget(),de=t.state.buffers.depth.getReversed(),Ue=D.isInstancedMesh===!0,Mt=D.isBatchedMesh===!0,Fe=!!_.map,Je=!!_.matcap,lt=!!H,Xe=lt&&H.isPMREMTexture===!0,Rt=!!_.aoMap,Be=!!_.lightMap,ce=!!_.bumpMap&&_.wireframe===!1,nt=!!_.normalMap,vn=!!_.displacementMap,It=!!_.emissiveMap,cn=!!_.metalnessMap,Sn=!!_.roughnessMap,un=_.anisotropy>0,V=_.clearcoat>0,dn=_.diffuseRoughness>0,ct=_.dispersion>0,ut=_.retroreflectivity>0,U=_.iridescence>0,fe=_.sheen>0,Me=_.transmission>0,Ce=un&&!!_.anisotropyMap,N=V&&!!_.clearcoatMap,T=V&&!!_.clearcoatNormalMap,K=V&&!!_.clearcoatRoughnessMap,se=dn&&!!_.diffuseRoughnessMap,ie=U&&!!_.iridescenceMap,pe=U&&!!_.iridescenceThicknessMap,_e=fe&&!!_.sheenColorMap,te=fe&&!!_.sheenRoughnessMap,ne=!!_.specularMap,me=!!_.specularColorMap,Re=!!_.specularIntensityMap,F=Me&&!!_.transmissionMap,Q=Me&&!!_.thicknessMap,ae=!!_.gradientMap,he=!!_.alphaMap,ye=_.alphaTest>0,Ee=!!_.alphaHash,ke=!!_.extensions;let oe=Wi;_.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(oe=t.toneMapping);const Ve=Xe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Le={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:J,fragmentShader:X,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:Mt,batchingColor:Mt&&D._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&D.instanceColor!==null,instancingMorph:Ue&&D.morphTexture!==null,outputColorSpace:xe===null?t.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Fe,matcap:Je,envMap:lt,envMapMode:lt&&H.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Ve.length-1:null,envMapSize:Xe?Ve[0].width:null,aoMap:Rt,lightMap:Be,bumpMap:ce,normalMap:nt,displacementMap:vn,emissiveMap:It,normalMapObjectSpace:nt&&_.normalMapType===KM,normalMapTangentSpace:nt&&_.normalMapType===zf,packedNormalMap:nt&&_.normalMapType===zf&&O2(_.normalMap.format),metalnessMap:cn,roughnessMap:Sn,anisotropy:un,anisotropyMap:Ce,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:dn,diffuseRoughnessMap:se,dispersion:ct,retroreflection:ut,iridescence:U,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:fe,sheenColorMap:_e,sheenRoughnessMap:te,specularMap:ne,specularColorMap:me,specularIntensityMap:Re,transmission:Me,transmissionMap:F,thicknessMap:Q,gradientMap:ae,opaque:_.transparent===!1&&_.blending===$a&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:ye,alphaHash:Ee,combine:_.combine,mapUv:Fe&&p(_.map.channel),aoMapUv:Rt&&p(_.aoMap.channel),lightMapUv:Be&&p(_.lightMap.channel),bumpMapUv:ce&&p(_.bumpMap.channel),normalMapUv:nt&&p(_.normalMap.channel),displacementMapUv:vn&&p(_.displacementMap.channel),emissiveMapUv:It&&p(_.emissiveMap.channel),metalnessMapUv:cn&&p(_.metalnessMap.channel),roughnessMapUv:Sn&&p(_.roughnessMap.channel),anisotropyMapUv:Ce&&p(_.anisotropyMap.channel),clearcoatMapUv:N&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(_.sheenRoughnessMap.channel),specularMapUv:ne&&p(_.specularMap.channel),specularColorMapUv:me&&p(_.specularColorMap.channel),specularIntensityMapUv:Re&&p(_.specularIntensityMap.channel),transmissionMapUv:F&&p(_.transmissionMap.channel),thicknessMapUv:Q&&p(_.thicknessMap.channel),alphaMapUv:he&&p(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(nt||un),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(Fe||he),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&nt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ee,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:oe,decodeVideoTexture:Fe&&_.map.isVideoTexture===!0&&Qe.getTransfer(_.map.colorSpace)===at,decodeVideoTextureEmissive:It&&_.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(_.emissiveMap.colorSpace)===at,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Si,flipSided:_.side===Cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ke&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&_.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function v(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(M,_),h(M,_)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function h(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const M=f[_.type];let P;if(M){const C=_i[M];P=JE.clone(C.uniforms)}else P=_.uniforms;return P}function S(_,M){let P=d.get(M);return P!==void 0?++P.usedTimes:(P=new L2(t,M,_,r),c.push(P),d.set(M,P)),P}function y(_){if(--_.usedTimes===0){const M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:w}}function B2(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function z2(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Xg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Kg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,m,v,g,h){let x=t[e];return x===void 0?(x={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:h},t[e]=x):(x.id=f.id,x.object=f,x.geometry=p,x.material=m,x.materialVariant=a(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=g,x.group=h),e++,x}function l(f,p,m,v,g,h,x){x.reversedDepth===!0&&(g=-g);const S=o(f,p,m,v,g,h);m.transmission>0?i.push(S):m.transparent===!0?r.push(S):n.push(S)}function c(f,p,m,v,g,h){const x=o(f,p,m,v,g,h);m.transmission>0?i.unshift(x):m.transparent===!0?r.unshift(x):n.unshift(x)}function d(f,p){n.length>1&&n.sort(f||z2),i.length>1&&i.sort(p||Xg),r.length>1&&r.sort(p||Xg)}function u(){for(let f=e,p=t.length;f<p;f++){const m=t[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:d}}function H2(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new Kg,t.set(i,[a])):r>=s.length?(a=new Kg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function G2(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new j,color:new Ke};break;case"SpotLight":n={position:new j,direction:new j,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new j,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":n={direction:new j,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":n={color:new Ke,position:new j,halfWidth:new j,halfHeight:new j};break}return t[e.id]=n,n}}}function V2(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let W2=0;function j2(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function X2(t){const e=new G2,n=V2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new j,s=new ht,a=new ht;function o(c){let d=0,u=0,f=0,p=0,m=0,v=0,g=0,h=0,x=0,S=0,y=0,b=0,w=0,_=0,M=0,P=0;c.sort(j2);for(let D=0,R=c.length;D<R;D++){const L=c[D],k=L.color,z=L.intensity,I=L.distance;let H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===is?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=k.r*z,u+=k.g*z,f+=k.b*z;else if(L.isSunLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const B=L.shadow,W=n.get(L);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[m]=W,i.sunShadowMap[m]=H;const q=B.getViewportCount();for(let ee=0;ee<q;ee++)i.sunShadowMatrix[v+ee]=B.getMatrix(ee),i.sunShadowCascade[v+ee]=B._cascadeData[ee];v+=q,m++}i.sun[p]=O,p++}else if(L.isDirectionalLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const B=L.shadow,W=n.get(L);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=L.shadow.matrix,b++}i.directional[g]=O,g++}else if(L.isSpotLight){const O=e.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(k).multiplyScalar(z),O.distance=I,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,i.spot[x]=O;const B=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,B.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[x]=B.matrix,L.castShadow){const W=n.get(L);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=H,_++}x++}else if(L.isRectAreaLight){const O=e.get(L);O.color.copy(k).multiplyScalar(z),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=O,S++}else if(L.isPointLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){const B=L.shadow,W=n.get(L);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,i.pointShadow[h]=W,i.pointShadowMap[h]=H,i.pointShadowMatrix[h]=L.shadow.matrix,w++}i.point[h]=O,h++}else if(L.isHemisphereLight){const O=e.get(L);O.skyColor.copy(L.color).multiplyScalar(z),O.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[y]=O,y++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=f;const C=i.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==h||C.spotLength!==x||C.rectAreaLength!==S||C.hemiLength!==y||C.numSunShadows!==m||C.numDirectionalShadows!==b||C.numPointShadows!==w||C.numSpotShadows!==_||C.numSpotMaps!==M)&&(i.sun.length=p,i.directional.length=g,i.spot.length=x,i.rectArea.length=S,i.point.length=h,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,C.sunLength=p,C.directionalLength=g,C.pointLength=h,C.spotLength=x,C.rectAreaLength=S,C.hemiLength=y,C.numSunShadows=m,C.numDirectionalShadows=b,C.numPointShadows=w,C.numSpotShadows=_,C.numSpotMaps=M,i.version=W2++)}function l(c,d){let u=0,f=0,p=0,m=0,v=0,g=0;const h=d.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){const y=c[x];if(y.isSunLight){const b=i.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(h),u++}else if(y.isDirectionalLight){const b=i.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(h),f++}else if(y.isSpotLight){const b=i.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(h),m++}else if(y.isRectAreaLight){const b=i.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),a.identity(),s.copy(y.matrixWorld),s.premultiply(h),a.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const b=i.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),p++}else if(y.isHemisphereLight){const b=i.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(h),g++}}}return{setup:o,setupView:l,state:i}}function $g(t){const e=new X2(t),n=[],i=[],r=[];function s(u){d.camera=u,n.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),r.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(n,u)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function K2(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new $g(t),e.set(r,[o])):s>=a.length?(o=new $g(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const $2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y2=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,q2=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],Z2=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Yg=new ht,Pa=new j,qu=new j;function Q2(t,e,n){let i=new xo;const r=new Oe,s=new Oe,a=new _t,o=new i1,l=new r1,c={},d=n.maxTextureSize,u={[ts]:Cn,[Cn]:ts,[Si]:Si},f=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:$2,fragmentShader:Y2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new ln;m.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new vt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kl;let h=this.type;this.render=function(w,_,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===b_&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kl);const P=t.getRenderTarget(),C=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),R=t.state;R.setBlending($s),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const L=h!==this.type;L&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(z=>z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,z=w.length;k<z;k++){const I=w[k],H=I.shadow;if(H===void 0){He("WebGLShadowMap:",I,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const O=H.getFrameExtents();r.multiply(O),s.copy(H.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/O.x),r.x=s.x*O.x,H.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/O.y),r.y=s.y*O.y,H.mapSize.y=s.y));const B=t.state.buffers.depth.getReversed();if(H.camera._reversedDepth=B,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ua){if(I.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new bi(r.x,r.y,{format:is,type:Ai,minFilter:bn,magFilter:bn,generateMipmaps:!1}),H.map.texture.name=I.name+".shadowMap",H.map.depthTexture=new aa(r.x,r.y,Kn),H.map.depthTexture.name=I.name+".shadowMapDepth",H.map.depthTexture.format=qi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt}else I.isPointLight?(H.map=new hp(r.x),H.map.depthTexture=new nv(r.x,Ti)):(H.map=new bi(r.x,r.y),H.map.depthTexture=new aa(r.x,r.y,Ti)),H.map.depthTexture.name=I.name+".shadowMap",H.map.depthTexture.format=qi,this.type===kl?(H.map.depthTexture.compareFunction=B?W_:V_,H.map.depthTexture.minFilter=bn,H.map.depthTexture.magFilter=bn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const W=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();I.isPointLight!==!0&&H.updateMatrices(I,M);const q=H.camera.layers.mask&4294967294?H.camera.layers:M.layers;for(let ee=0;ee<W;ee++){const J=H.getCamera(ee);if(I.isPointLight){const X=H.camera,le=H.matrix,re=I.distance||X.far;re!==X.far&&(X.far=re,X.updateProjectionMatrix()),Pa.setFromMatrixPosition(I.matrixWorld),X.position.copy(Pa),qu.copy(X.position),qu.add(q2[ee]),X.up.copy(Z2[ee]),X.lookAt(qu),X.updateMatrixWorld(),le.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Yg.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Yg,X.coordinateSystem,X.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)t.setRenderTarget(H.map,ee),t.clear();else{ee===0&&(t.setRenderTarget(H.map),t.clear());const X=H.getViewport(ee);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),R.viewport(a)}i=H.getFrustum(ee),y(_,M,J,I,q,this.type)}H.isPointLightShadow!==!0&&this.type===Ua&&x(H,M),H.needsUpdate=!1}h=this.type,g.needsUpdate=!1,t.setRenderTarget(P,C,D)};function x(w,_){const M=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new bi(r.x,r.y,{format:is,type:Ai}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(_,null,M,f,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(_,null,M,p,v,null)}function S(w,_,M,P){let C=null;const D=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)C=D;else if(C=M.isPointLight===!0?l:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const R=C.uuid,L=_.uuid;let k=c[R];k===void 0&&(k={},c[R]=k);let z=k[L];z===void 0&&(z=C.clone(),k[L]=z,_.addEventListener("dispose",b)),C=z}if(C.visible=_.visible,C.wireframe=_.wireframe,P===Ua?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const R=t.properties.get(C);R.light=M}return C}function y(w,_,M,P,C,D){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Ua)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const k=e.update(w),z=w.material;if(Array.isArray(z)){const I=k.groups;for(let H=0,O=I.length;H<O;H++){const B=I[H],W=z[B.materialIndex];if(W&&W.visible){const q=S(w,W,P,D);w.onBeforeShadow(t,w,_,M,k,q,B),t.renderBufferDirect(M,null,k,q,w,B),w.onAfterShadow(t,w,_,M,k,q,B)}}}else if(z.visible){const I=S(w,z,P,D);w.onBeforeShadow(t,w,_,M,k,I,null),t.renderBufferDirect(M,null,k,I,w,null),w.onAfterShadow(t,w,_,M,k,I,null)}}const L=w.children;for(let k=0,z=L.length;k<z;k++)y(L[k],_,M,P,C,D)}function b(w){w.target.removeEventListener("dispose",b);for(const M in c){const P=c[M],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function J2(t,e){function n(){let F=!1;const Q=new _t;let ae=null;const he=new _t(0,0,0,0);return{setMask:function(ye){ae!==ye&&!F&&(t.colorMask(ye,ye,ye,ye),ae=ye)},setLocked:function(ye){F=ye},setClear:function(ye,Ee,ke,oe,Ve){Ve===!0&&(ye*=oe,Ee*=oe,ke*=oe),Q.set(ye,Ee,ke,oe),he.equals(Q)===!1&&(t.clearColor(ye,Ee,ke,oe),he.copy(Q))},reset:function(){F=!1,ae=null,he.set(-1,0,0,0)}}}function i(){let F=!1,Q=!1,ae=null,he=null,ye=null;return{setReversed:function(Ee){if(Q!==Ee){const ke=e.get("EXT_clip_control");Ee?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Q=Ee;const oe=ye;ye=null,this.setClear(oe)}},getReversed:function(){return Q},setTest:function(Ee){Ee?de(t.DEPTH_TEST):Ue(t.DEPTH_TEST)},setMask:function(Ee){ae!==Ee&&!F&&(t.depthMask(Ee),ae=Ee)},setFunc:function(Ee){if(Q&&(Ee=rE[Ee]),he!==Ee){switch(Ee){case ef:t.depthFunc(t.NEVER);break;case tf:t.depthFunc(t.ALWAYS);break;case nf:t.depthFunc(t.LESS);break;case po:t.depthFunc(t.LEQUAL);break;case rf:t.depthFunc(t.EQUAL);break;case sf:t.depthFunc(t.GEQUAL);break;case af:t.depthFunc(t.GREATER);break;case of:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=Ee}},setLocked:function(Ee){F=Ee},setClear:function(Ee){ye!==Ee&&(ye=Ee,Q&&(Ee=1-Ee),t.clearDepth(Ee))},reset:function(){F=!1,ae=null,he=null,ye=null,Q=!1}}}function r(){let F=!1,Q=null,ae=null,he=null,ye=null,Ee=null,ke=null,oe=null,Ve=null;return{setTest:function(Le){F||(Le?de(t.STENCIL_TEST):Ue(t.STENCIL_TEST))},setMask:function(Le){Q!==Le&&!F&&(t.stencilMask(Le),Q=Le)},setFunc:function(Le,we,We){(ae!==Le||he!==we||ye!==We)&&(t.stencilFunc(Le,we,We),ae=Le,he=we,ye=We)},setOp:function(Le,we,We){(Ee!==Le||ke!==we||oe!==We)&&(t.stencilOp(Le,we,We),Ee=Le,ke=we,oe=We)},setLocked:function(Le){F=Le},setClear:function(Le){Ve!==Le&&(t.clearStencil(Le),Ve=Le)},reset:function(){F=!1,Q=null,ae=null,he=null,ye=null,Ee=null,ke=null,oe=null,Ve=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let d={},u={},f={},p=new WeakMap,m=[],v=null,g=!1,h=null,x=null,S=null,y=null,b=null,w=null,_=null,M=new Ke(0,0,0),P=0,C=!1,D=null,R=null,L=null,k=null,z=null;const I=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,O=0;const B=t.getParameter(t.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=O>=2);let W=null,q={};const ee=t.getParameter(t.SCISSOR_BOX),J=t.getParameter(t.VIEWPORT),X=new _t().fromArray(ee),le=new _t().fromArray(J);function re(F,Q,ae,he){const ye=new Uint8Array(4),Ee=t.createTexture();t.bindTexture(F,Ee),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ke=0;ke<ae;ke++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(Q,0,t.RGBA,1,1,he,0,t.RGBA,t.UNSIGNED_BYTE,ye):t.texImage2D(Q+ke,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ye);return Ee}const xe={};xe[t.TEXTURE_2D]=re(t.TEXTURE_2D,t.TEXTURE_2D,1),xe[t.TEXTURE_CUBE_MAP]=re(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[t.TEXTURE_2D_ARRAY]=re(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),xe[t.TEXTURE_3D]=re(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(t.DEPTH_TEST),a.setFunc(po),nt(!1),vn(Gm),de(t.CULL_FACE),Be($s);function de(F){d[F]!==!0&&(t.enable(F),d[F]=!0)}function Ue(F){d[F]!==!1&&(t.disable(F),d[F]=!1)}function Mt(F,Q){return F===t.FRAMEBUFFER?f[t.DRAW_FRAMEBUFFER]===Q&&f[t.READ_FRAMEBUFFER]===Q?!1:(t.bindFramebuffer(t.FRAMEBUFFER,Q),f[t.DRAW_FRAMEBUFFER]=Q,f[t.READ_FRAMEBUFFER]=Q,!0):f[F]===Q?!1:(t.bindFramebuffer(F,Q),f[F]=Q,!0)}function Fe(F){return F===t.FRAMEBUFFER&&(F=t.DRAW_FRAMEBUFFER),f[F]||null}function Je(F,Q){let ae=m,he=!1;if(F){ae=p.get(Q),ae===void 0&&(ae=[],p.set(Q,ae));const ye=F.textures;if(ae.length!==ye.length||ae[0]!==t.COLOR_ATTACHMENT0){for(let Ee=0,ke=ye.length;Ee<ke;Ee++)ae[Ee]=t.COLOR_ATTACHMENT0+Ee;ae.length=ye.length,he=!0}}else ae[0]!==t.BACK&&(ae[0]=t.BACK,he=!0);he&&t.drawBuffers(ae)}function lt(F){return v!==F?(t.useProgram(F),v=F,!0):!1}const Xe={[bs]:t.FUNC_ADD,[TM]:t.FUNC_SUBTRACT,[AM]:t.FUNC_REVERSE_SUBTRACT};Xe[RM]=t.MIN,Xe[CM]=t.MAX;const Rt={[PM]:t.ZERO,[NM]:t.ONE,[DM]:t.SRC_COLOR,[T_]:t.SRC_ALPHA,[kM]:t.SRC_ALPHA_SATURATE,[FM]:t.DST_COLOR,[IM]:t.DST_ALPHA,[LM]:t.ONE_MINUS_SRC_COLOR,[A_]:t.ONE_MINUS_SRC_ALPHA,[OM]:t.ONE_MINUS_DST_COLOR,[UM]:t.ONE_MINUS_DST_ALPHA,[BM]:t.CONSTANT_COLOR,[zM]:t.ONE_MINUS_CONSTANT_COLOR,[HM]:t.CONSTANT_ALPHA,[GM]:t.ONE_MINUS_CONSTANT_ALPHA};function Be(F,Q,ae,he,ye,Ee,ke,oe,Ve,Le){if(F===$s){g===!0&&(Ue(t.BLEND),g=!1);return}if(g===!1&&(de(t.BLEND),g=!0),F!==bM){if(F!==h||Le!==C){if((x!==bs||b!==bs)&&(t.blendEquation(t.FUNC_ADD),x=bs,b=bs),Le)switch(F){case $a:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Vm:t.blendFunc(t.ONE,t.ONE);break;case Wm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case jm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:rt("WebGLState: Invalid blending: ",F);break}else switch(F){case $a:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Vm:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Wm:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jm:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",F);break}S=null,y=null,w=null,_=null,M.set(0,0,0),P=0,h=F,C=Le}return}ye=ye||Q,Ee=Ee||ae,ke=ke||he,(Q!==x||ye!==b)&&(t.blendEquationSeparate(Xe[Q],Xe[ye]),x=Q,b=ye),(ae!==S||he!==y||Ee!==w||ke!==_)&&(t.blendFuncSeparate(Rt[ae],Rt[he],Rt[Ee],Rt[ke]),S=ae,y=he,w=Ee,_=ke),(oe.equals(M)===!1||Ve!==P)&&(t.blendColor(oe.r,oe.g,oe.b,Ve),M.copy(oe),P=Ve),h=F,C=!1}function ce(F,Q){F.side===Si?Ue(t.CULL_FACE):de(t.CULL_FACE);let ae=F.side===Cn;Q&&(ae=!ae),nt(ae),F.blending===$a&&F.transparent===!1?Be($s):Be(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const he=F.stencilWrite;o.setTest(he),he&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),cn(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?de(t.SAMPLE_ALPHA_TO_COVERAGE):Ue(t.SAMPLE_ALPHA_TO_COVERAGE)}function nt(F){D!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),D=F)}function vn(F){F!==EM?(de(t.CULL_FACE),F!==R&&(F===Gm?t.cullFace(t.BACK):F===wM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ue(t.CULL_FACE),R=F}function It(F){F!==L&&(H&&t.lineWidth(F),L=F)}function cn(F,Q,ae){F?(de(t.POLYGON_OFFSET_FILL),(k!==Q||z!==ae)&&(k=Q,z=ae,a.getReversed()&&(Q=-Q,ae=-ae),t.polygonOffset(Q,ae))):Ue(t.POLYGON_OFFSET_FILL)}function Sn(F){F?de(t.SCISSOR_TEST):Ue(t.SCISSOR_TEST)}function un(F){F===void 0&&(F=t.TEXTURE0+I-1),W!==F&&(t.activeTexture(F),W=F)}function V(F,Q,ae){ae===void 0&&(W===null?ae=t.TEXTURE0+I-1:ae=W);let he=q[ae];he===void 0&&(he={type:void 0,texture:void 0},q[ae]=he),(he.type!==F||he.texture!==Q)&&(W!==ae&&(t.activeTexture(ae),W=ae),t.bindTexture(F,Q||xe[F]),he.type=F,he.texture=Q)}function dn(){const F=q[W];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ct(){try{t.compressedTexImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function ut(){try{t.compressedTexImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function U(){try{t.texSubImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function fe(){try{t.texSubImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function Me(){try{t.compressedTexSubImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function Ce(){try{t.compressedTexSubImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function N(){try{t.texStorage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function T(){try{t.texStorage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function K(){try{t.texImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function se(){try{t.texImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function ie(F){return u[F]!==void 0?u[F]:t.getParameter(F)}function pe(F,Q){u[F]!==Q&&(t.pixelStorei(F,Q),u[F]=Q)}function _e(F){X.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),X.copy(F))}function te(F){le.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),le.copy(F))}function ne(F,Q){let ae=c.get(Q);ae===void 0&&(ae=new WeakMap,c.set(Q,ae));let he=ae.get(F);he===void 0&&(he=t.getUniformBlockIndex(Q,F.name),t.uniformBlockBinding(Q,he,he),ae.set(F,he))}function me(F,Q,ae){const ye=c.get(Q).get(F);l[ye]!==ae&&(t.bindBufferBase(t.UNIFORM_BUFFER,ye,ae),l[ye]=ae)}function Re(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},u={},W=null,q={},f={},l={},p=new WeakMap,m=[],v=null,g=!1,h=null,x=null,S=null,y=null,b=null,w=null,_=null,M=new Ke(0,0,0),P=0,C=!1,D=null,R=null,L=null,k=null,z=null,X.set(0,0,t.canvas.width,t.canvas.height),le.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:de,disable:Ue,bindFramebuffer:Mt,getBoundFramebuffer:Fe,drawBuffers:Je,useProgram:lt,setBlending:Be,setMaterial:ce,setFlipSided:nt,setCullFace:vn,setLineWidth:It,setPolygonOffset:cn,setScissorTest:Sn,activeTexture:un,bindTexture:V,unbindTexture:dn,compressedTexImage2D:ct,compressedTexImage3D:ut,texImage2D:K,texImage3D:se,pixelStorei:pe,getParameter:ie,updateUBOMapping:ne,uniformBlockBinding:me,texStorage2D:N,texStorage3D:T,texSubImage2D:U,texSubImage3D:fe,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ce,scissor:_e,viewport:te,reset:Re}}function eA(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,d=new WeakMap,u=new Set;let f;const p=new WeakMap,m=new Set,v=new FinalizationRegistry(N=>m.delete(N));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(N,T){return g?new OffscreenCanvas(N,T):Ec("canvas")}function x(N,T,K){let se=1;const ie=Ce(N);if((ie.width>K||ie.height>K)&&(se=K/Math.max(ie.width,ie.height)),se<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const pe=Math.floor(se*ie.width),_e=Math.floor(se*ie.height);f===void 0&&(f=h(pe,_e));const te=T?h(pe,_e):f;return te.width=pe,te.height=_e,te.getContext("2d").drawImage(N,0,0,pe,_e),He("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+_e+")."),te}else return"data"in N&&He("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),N;return N}function S(N){return N.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function y(N){t.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?t.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(N,T,K,se,ie,pe=!1){if(N!==null){if(t[N]!==void 0)return t[N];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _e;se&&(_e=e.get("EXT_texture_norm16"),_e||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=T;if(T===t.RED&&(K===t.FLOAT&&(te=t.R32F),K===t.HALF_FLOAT&&(te=t.R16F),K===t.UNSIGNED_BYTE&&(te=t.R8),K===t.UNSIGNED_SHORT&&_e&&(te=_e.R16_EXT),K===t.SHORT&&_e&&(te=_e.R16_SNORM_EXT)),T===t.RED_INTEGER&&(K===t.UNSIGNED_BYTE&&(te=t.R8UI),K===t.UNSIGNED_SHORT&&(te=t.R16UI),K===t.UNSIGNED_INT&&(te=t.R32UI),K===t.BYTE&&(te=t.R8I),K===t.SHORT&&(te=t.R16I),K===t.INT&&(te=t.R32I)),T===t.RG&&(K===t.FLOAT&&(te=t.RG32F),K===t.HALF_FLOAT&&(te=t.RG16F),K===t.UNSIGNED_BYTE&&(te=t.RG8),K===t.UNSIGNED_SHORT&&_e&&(te=_e.RG16_EXT),K===t.SHORT&&_e&&(te=_e.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(K===t.UNSIGNED_BYTE&&(te=t.RG8UI),K===t.UNSIGNED_SHORT&&(te=t.RG16UI),K===t.UNSIGNED_INT&&(te=t.RG32UI),K===t.BYTE&&(te=t.RG8I),K===t.SHORT&&(te=t.RG16I),K===t.INT&&(te=t.RG32I)),T===t.RGB_INTEGER&&(K===t.UNSIGNED_BYTE&&(te=t.RGB8UI),K===t.UNSIGNED_SHORT&&(te=t.RGB16UI),K===t.UNSIGNED_INT&&(te=t.RGB32UI),K===t.BYTE&&(te=t.RGB8I),K===t.SHORT&&(te=t.RGB16I),K===t.INT&&(te=t.RGB32I)),T===t.RGBA_INTEGER&&(K===t.UNSIGNED_BYTE&&(te=t.RGBA8UI),K===t.UNSIGNED_SHORT&&(te=t.RGBA16UI),K===t.UNSIGNED_INT&&(te=t.RGBA32UI),K===t.BYTE&&(te=t.RGBA8I),K===t.SHORT&&(te=t.RGBA16I),K===t.INT&&(te=t.RGBA32I)),T===t.RGB&&(K===t.UNSIGNED_SHORT&&_e&&(te=_e.RGB16_EXT),K===t.SHORT&&_e&&(te=_e.RGB16_SNORM_EXT),K===t.UNSIGNED_INT_5_9_9_9_REV&&(te=t.RGB9_E5),K===t.UNSIGNED_INT_10F_11F_11F_REV&&(te=t.R11F_G11F_B10F)),T===t.RGBA){const ne=pe?Mc:Qe.getTransfer(ie);K===t.FLOAT&&(te=t.RGBA32F),K===t.HALF_FLOAT&&(te=t.RGBA16F),K===t.UNSIGNED_BYTE&&(te=ne===at?t.SRGB8_ALPHA8:t.RGBA8),K===t.UNSIGNED_SHORT&&_e&&(te=_e.RGBA16_EXT),K===t.SHORT&&_e&&(te=_e.RGBA16_SNORM_EXT),K===t.UNSIGNED_SHORT_4_4_4_4&&(te=t.RGBA4),K===t.UNSIGNED_SHORT_5_5_5_1&&(te=t.RGB5_A1)}return(te===t.R16F||te===t.R32F||te===t.RG16F||te===t.RG32F||te===t.RGBA16F||te===t.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(N,T){let K;return N?T===null||T===Ti||T===sa?K=t.DEPTH24_STENCIL8:T===Kn?K=t.DEPTH32F_STENCIL8:T===mo&&(K=t.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ti||T===sa?K=t.DEPTH_COMPONENT24:T===Kn?K=t.DEPTH_COMPONENT32F:T===mo&&(K=t.DEPTH_COMPONENT16),K}function M(N,T){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Nt&&N.minFilter!==bn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function P(N){const T=new WeakRef(N);i.get(N).__ref=T,m.add(T),v.register(N,T,T)}function C(N){const T=i.get(N).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function D(N){L(N.target)}function R(N){k(N.target)}function L(N){N.removeEventListener("dispose",D),C(N),I(N),N.isVideoTexture&&d.delete(N),N.isHTMLTexture&&u.delete(N)}function k(N){N.removeEventListener("dispose",R),C(N),O(N)}function z(){for(const N of m){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):L(T))}m.clear(),u.clear()}function I(N){const T=i.get(N);if(T.__webglInit===void 0)return;const K=N.source,se=p.get(K);if(se){const ie=se[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&H(N),Object.keys(se).length===0&&p.delete(K)}i.remove(N)}function H(N){const T=i.get(N);t.deleteTexture(T.__webglTexture);const K=N.source,se=p.get(K);delete se[T.__cacheKey],a.memory.textures--}function O(N){const T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=N.depthTexture;if(K&&K.renderTarget===N&&L(K),N.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let pe=0;pe<T.__webglFramebuffer[ie].length;pe++)t.deleteFramebuffer(T.__webglFramebuffer[ie][pe]);else t.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)t.deleteFramebuffer(T.__webglFramebuffer[ie]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const se=N.textures;for(let ie=0,pe=se.length;ie<pe;ie++){const _e=i.get(se[ie]);_e.__webglTexture&&(t.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(se[ie])}i.remove(N)}let B=0;function W(){B=0}function q(){return B}function ee(N){B=N}function J(){const N=B;return N>=r.maxTextures&&He("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,N}function X(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function le(N,T){const K=i.get(N);if(N.isVideoTexture&&fe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){const se=N.image;if(se===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(K,N,T);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,K.__webglTexture,t.TEXTURE0+T)}function re(N,T){const K=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Be(K,N,T);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,K.__webglTexture,t.TEXTURE0+T)}function xe(N,T){const K=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Be(K,N,T);return}n.bindTexture(t.TEXTURE_3D,K.__webglTexture,t.TEXTURE0+T)}function de(N,T){const K=i.get(N);if(N.version>0&&K.__version!==N.version){ce(K,N,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture,t.TEXTURE0+T)}const Ue={[lf]:t.REPEAT,[Hi]:t.CLAMP_TO_EDGE,[cf]:t.MIRRORED_REPEAT},Mt={[Nt]:t.NEAREST,[Eu]:t.NEAREST_MIPMAP_NEAREST,[Xm]:t.NEAREST_MIPMAP_LINEAR,[bn]:t.LINEAR,[jM]:t.LINEAR_MIPMAP_NEAREST,[ra]:t.LINEAR_MIPMAP_LINEAR},Fe={[YM]:t.NEVER,[j_]:t.ALWAYS,[qM]:t.LESS,[V_]:t.LEQUAL,[ZM]:t.EQUAL,[W_]:t.GEQUAL,[QM]:t.GREATER,[JM]:t.NOTEQUAL};function Je(N,T){let K=T.magFilter,se=T.minFilter;if(T.type===Kn&&T.format!==qi&&T.format!==ki&&e.has("OES_texture_float_linear")===!1&&((K!==Nt||se!==Nt&&se!==Eu)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Nt,se=se!==Nt&&se!==bn&&T.mipmaps.length>0?Eu:Nt),t.texParameteri(N,t.TEXTURE_WRAP_S,Ue[T.wrapS]),t.texParameteri(N,t.TEXTURE_WRAP_T,Ue[T.wrapT]),(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)&&t.texParameteri(N,t.TEXTURE_WRAP_R,Ue[T.wrapR]),t.texParameteri(N,t.TEXTURE_MAG_FILTER,Mt[K]),t.texParameteri(N,t.TEXTURE_MIN_FILTER,Mt[se]),T.compareFunction&&(t.texParameteri(N,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(N,t.TEXTURE_COMPARE_FUNC,Fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Nt||T.minFilter!==Xm&&T.minFilter!==ra||T.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");t.texParameterf(N,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function lt(N,T){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",D),P(T));const se=T.source;let ie=p.get(se);ie===void 0&&(ie={},p.set(se,ie));const pe=X(T);if(pe!==N.__cacheKey){ie[pe]===void 0&&(ie[pe]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ie[pe].usedTimes++;const _e=ie[N.__cacheKey];_e!==void 0&&(ie[N.__cacheKey].usedTimes--,_e.usedTimes===0&&H(T)),N.__cacheKey=pe,N.__webglTexture=ie[pe].texture}return K}function Xe(N,T,K){return Math.floor(Math.floor(N/K)/T)}function Rt(N,T,K,se){const pe=N.updateRanges;if(pe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,K,se,T.data);else{pe.sort((Re,F)=>Re.start-F.start);let _e=0;for(let Re=1;Re<pe.length;Re++){const F=pe[_e],Q=pe[Re],ae=F.start+F.count,he=Xe(Q.start,T.width,4),ye=Xe(F.start,T.width,4);Q.start<=ae+1&&he===ye&&Xe(Q.start+Q.count-1,T.width,4)===he?F.count=Math.max(F.count,Q.start+Q.count-F.start):(++_e,pe[_e]=Q)}pe.length=_e+1;const te=n.getParameter(t.UNPACK_ROW_LENGTH),ne=n.getParameter(t.UNPACK_SKIP_PIXELS),me=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let Re=0,F=pe.length;Re<F;Re++){const Q=pe[Re],ae=Math.floor(Q.start/4),he=Math.ceil(Q.count/4),ye=ae%T.width,Ee=Math.floor(ae/T.width),ke=he,oe=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ee),n.texSubImage2D(t.TEXTURE_2D,0,ye,Ee,ke,oe,K,se,T.data)}N.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,te),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(t.UNPACK_SKIP_ROWS,me)}}function Be(N,T,K){let se=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=t.TEXTURE_3D);const ie=lt(N,T),pe=T.source;n.bindTexture(se,N.__webglTexture,t.TEXTURE0+K);const _e=i.get(pe);if(pe.version!==_e.__version||ie===!0){if(n.activeTexture(t.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const oe=Qe.getPrimaries(Qe.workingColorSpace),Ve=T.colorSpace===lr?null:Qe.getPrimaries(T.colorSpace),Le=T.colorSpace===lr||oe===Ve?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let ne=x(T.image,!1,r.maxTextureSize);ne=Me(T,ne);const me=s.convert(T.format,T.colorSpace),Re=s.convert(T.type);let F=w(T.internalFormat,me,Re,T.normalized,T.colorSpace,T.isVideoTexture);Je(se,T);let Q;const ae=T.mipmaps,he=T.isVideoTexture!==!0,ye=_e.__version===void 0||ie===!0,Ee=pe.dataReady,ke=M(T,ne);if(T.isDepthTexture)F=_(T.format===ki,T.type),ye&&(he?n.texStorage2D(t.TEXTURE_2D,1,F,ne.width,ne.height):n.texImage2D(t.TEXTURE_2D,0,F,ne.width,ne.height,0,me,Re,null));else if(T.isDataTexture)if(ae.length>0){he&&ye&&n.texStorage2D(t.TEXTURE_2D,ke,F,ae[0].width,ae[0].height);for(let oe=0,Ve=ae.length;oe<Ve;oe++)Q=ae[oe],he?Ee&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,Q.width,Q.height,me,Re,Q.data):n.texImage2D(t.TEXTURE_2D,oe,F,Q.width,Q.height,0,me,Re,Q.data);T.generateMipmaps=!1}else he?(ye&&n.texStorage2D(t.TEXTURE_2D,ke,F,ne.width,ne.height),Ee&&Rt(T,ne,me,Re)):n.texImage2D(t.TEXTURE_2D,0,F,ne.width,ne.height,0,me,Re,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){he&&ye&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ke,F,ae[0].width,ae[0].height,ne.depth);for(let oe=0,Ve=ae.length;oe<Ve;oe++)if(Q=ae[oe],T.format!==yi)if(me!==null)if(he){if(Ee)if(T.layerUpdates.size>0){const Le=Rg(Q.width,Q.height,T.format,T.type);for(const we of T.layerUpdates){const We=Q.data.subarray(we*Le/Q.data.BYTES_PER_ELEMENT,(we+1)*Le/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,we,Q.width,Q.height,1,me,We)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,ne.depth,me,Q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,oe,F,Q.width,Q.height,ne.depth,0,Q.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ee&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,ne.depth,me,Re,Q.data):n.texImage3D(t.TEXTURE_2D_ARRAY,oe,F,Q.width,Q.height,ne.depth,0,me,Re,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{he&&ye&&n.texStorage2D(t.TEXTURE_2D,ke,F,ae[0].width,ae[0].height);for(let oe=0,Ve=ae.length;oe<Ve;oe++)Q=ae[oe],T.format!==yi?me!==null?he?Ee&&n.compressedTexSubImage2D(t.TEXTURE_2D,oe,0,0,Q.width,Q.height,me,Q.data):n.compressedTexImage2D(t.TEXTURE_2D,oe,F,Q.width,Q.height,0,Q.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ee&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,Q.width,Q.height,me,Re,Q.data):n.texImage2D(t.TEXTURE_2D,oe,F,Q.width,Q.height,0,me,Re,Q.data)}else if(T.isDataArrayTexture)if(he){if(ye&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ke,F,ne.width,ne.height,ne.depth),Ee)if(T.layerUpdates.size>0){const oe=Rg(ne.width,ne.height,T.format,T.type);for(const Ve of T.layerUpdates){const Le=ne.data.subarray(Ve*oe/ne.data.BYTES_PER_ELEMENT,(Ve+1)*oe/ne.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ve,ne.width,ne.height,1,me,Re,Le)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,Re,ne.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,F,ne.width,ne.height,ne.depth,0,me,Re,ne.data);else if(T.isData3DTexture)he?(ye&&n.texStorage3D(t.TEXTURE_3D,ke,F,ne.width,ne.height,ne.depth),Ee&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,Re,ne.data)):n.texImage3D(t.TEXTURE_3D,0,F,ne.width,ne.height,ne.depth,0,me,Re,ne.data);else if(T.isFramebufferTexture){if(ye)if(he)n.texStorage2D(t.TEXTURE_2D,ke,F,ne.width,ne.height);else{let oe=ne.width,Ve=ne.height;for(let Le=0;Le<ke;Le++)n.texImage2D(t.TEXTURE_2D,Le,F,oe,Ve,0,me,Re,null),oe>>=1,Ve>>=1}}else if(T.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){const oe=t.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==oe){oe.appendChild(ne),u.add(T),oe.onpaint=We=>{const Ut=We.changedElements;for(const Qn of u)Ut.includes(Qn.image)&&(Qn.needsUpdate=!0)},oe.requestPaint();return}let Ve;try{Ve=oe.getElementImageDefaultSize(ne)}catch(We){if(We.name!=="InvalidStateError")throw We;oe.requestPaint();return}const Le=Math.ceil(Ve.width),we=Math.ceil(Ve.height);if(Le===0||we===0)return;(ye||N.__width!==Le||N.__height!==we)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Le,we,0,t.RGBA,t.UNSIGNED_BYTE,null),N.__width=Le,N.__height=we),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,ne,{width:Le,height:we}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ae.length>0){if(he&&ye){const oe=Ce(ae[0]);n.texStorage2D(t.TEXTURE_2D,ke,F,oe.width,oe.height)}for(let oe=0,Ve=ae.length;oe<Ve;oe++)Q=ae[oe],he?Ee&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,me,Re,Q):n.texImage2D(t.TEXTURE_2D,oe,F,me,Re,Q);T.generateMipmaps=!1}else if(he){if(ye){const oe=Ce(ne);n.texStorage2D(t.TEXTURE_2D,ke,F,oe.width,oe.height)}Ee&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,me,Re,ne)}else n.texImage2D(t.TEXTURE_2D,0,F,me,Re,ne);S(T)&&T.mipmapsAutoUpdate===!0&&y(se),_e.__version=pe.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ce(N,T,K){if(T.image.length!==6)return;const se=lt(N,T),ie=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+K);const pe=i.get(ie);if(ie.version!==pe.__version||se===!0){n.activeTexture(t.TEXTURE0+K);const _e=Qe.getPrimaries(Qe.workingColorSpace),te=T.colorSpace===lr?null:Qe.getPrimaries(T.colorSpace),ne=T.colorSpace===lr||_e===te?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const me=T.isCompressedTexture||T.image[0].isCompressedTexture,Re=T.image[0]&&T.image[0].isDataTexture,F=[];for(let we=0;we<6;we++)!me&&!Re?F[we]=x(T.image[we],!0,r.maxCubemapSize):F[we]=Re?T.image[we].image:T.image[we],F[we]=Me(T,F[we]);const Q=F[0],ae=s.convert(T.format,T.colorSpace),he=s.convert(T.type);let ye=w(T.internalFormat,ae,he,T.normalized,T.colorSpace);const Ee=T.isVideoTexture!==!0,ke=pe.__version===void 0||se===!0,oe=ie.dataReady;let Ve=M(T,Q);Je(t.TEXTURE_CUBE_MAP,T);let Le;if(T.isDepthTexture){if(ye=_(T.format===ki,T.type),ke)if(Ee)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ye,Q.width,Q.height);else for(let we=0;we<6;we++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,Q.width,Q.height,0,ae,he,null)}else if(me){Ee&&ke&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ve,ye,Q.width,Q.height);for(let we=0;we<6;we++){Le=F[we].mipmaps;for(let We=0;We<Le.length;We++){const Ut=Le[We];T.format!==yi?ae!==null?Ee?oe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,We,0,0,Ut.width,Ut.height,ae,Ut.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,We,ye,Ut.width,Ut.height,0,Ut.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,We,0,0,Ut.width,Ut.height,ae,he,Ut.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,We,ye,Ut.width,Ut.height,0,ae,he,Ut.data)}}}else{if(Le=T.mipmaps,Ee&&ke){Le.length>0&&Ve++;const we=Ce(F[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ve,ye,we.width,we.height)}for(let we=0;we<6;we++)if(Re){Ee?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,F[we].width,F[we].height,ae,he,F[we].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,F[we].width,F[we].height,0,ae,he,F[we].data);for(let We=0;We<Le.length;We++){const Qn=Le[We].image[we].image;Ee?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,We+1,0,0,Qn.width,Qn.height,ae,he,Qn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,We+1,ye,Qn.width,Qn.height,0,ae,he,Qn.data)}}else{Ee?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ae,he,F[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,ae,he,F[we]);for(let We=0;We<Le.length;We++){const Ut=Le[We];Ee?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,We+1,0,0,ae,he,Ut.image[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,We+1,ye,ae,he,Ut.image[we])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),pe.__version=ie.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function nt(N,T,K,se,ie,pe){const _e=s.convert(K.format,K.colorSpace),te=s.convert(K.type),ne=w(K.internalFormat,_e,te,K.normalized,K.colorSpace),me=i.get(T),Re=i.get(K);if(Re.__renderTarget=T,!me.__hasExternalTextures){const F=Math.max(1,T.width>>pe),Q=Math.max(1,T.height>>pe);ie===t.TEXTURE_3D||ie===t.TEXTURE_2D_ARRAY?n.texImage3D(ie,pe,ne,F,Q,T.depth,0,_e,te,null):n.texImage2D(ie,pe,ne,F,Q,0,_e,te,null)}n.bindFramebuffer(t.FRAMEBUFFER,N),U(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,se,ie,Re.__webglTexture,0,ut(T)):(ie===t.TEXTURE_2D||ie>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,se,ie,Re.__webglTexture,pe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function vn(N,T,K){if(t.bindRenderbuffer(t.RENDERBUFFER,N),T.depthBuffer){const se=T.depthTexture,ie=se&&se.isDepthTexture?se.type:null,pe=_(T.stencilBuffer,ie),_e=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;U(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ut(T),pe,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,ut(T),pe,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,pe,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,_e,t.RENDERBUFFER,N)}else{const se=T.textures;for(let ie=0;ie<se.length;ie++){const pe=se[ie],_e=s.convert(pe.format,pe.colorSpace),te=s.convert(pe.type),ne=w(pe.internalFormat,_e,te,pe.normalized,pe.colorSpace);U(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ut(T),ne,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,ut(T),ne,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ne,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function It(N,T,K){const se=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(T.depthTexture);ie.__renderTarget=T;const pe=se?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||pe.width!==T.width||pe.height!==T.height)&&(pe.width=T.width,pe.height=T.height,T.depthTexture.needsUpdate=!0),se?de(T.depthTexture,0):le(T.depthTexture,0);const _e=ie.__webglTexture,te=ut(T),ne=se?t.TEXTURE_CUBE_MAP_POSITIVE_X+K:t.TEXTURE_2D,me=T.depthTexture.format===ki?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===qi)U(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,ne,_e,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,me,ne,_e,0);else if(T.depthTexture.format===ki)U(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,ne,_e,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,me,ne,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(N){const T=i.get(N),K=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const se=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){const ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",ie)};se.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=se}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let se=0;se<6;se++)It(T.__webglFramebuffer[se],N,se);else N.texture.mipmaps.length>0?It(T.__webglFramebuffer[0],N,0):It(T.__webglFramebuffer,N,0);else if(K){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=t.createRenderbuffer(),vn(T.__webglDepthbuffer[se],N,!1);else{const ie=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[se];t.bindRenderbuffer(t.RENDERBUFFER,pe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,pe)}}else if(N.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),vn(T.__webglDepthbuffer,N,!1);else{const ie=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,pe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,pe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Sn(N,T,K){const se=i.get(N);T!==void 0&&nt(se.__webglFramebuffer,N,N.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),K!==void 0&&cn(N)}function un(N){const T=N.texture,K=i.get(N),se=i.get(T);N.addEventListener("dispose",R),P(N);const ie=N.textures,pe=N.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(se.__webglTexture===void 0&&(se.__webglTexture=t.createTexture()),se.__version=T.version,a.memory.textures++),pe){K.__webglFramebuffer=[];for(let te=0;te<6;te++)if(T.mipmaps.length>0){K.__webglFramebuffer[te]=[];for(let ne=0;ne<T.mipmaps.length;ne++)K.__webglFramebuffer[te][ne]=t.createFramebuffer()}else K.__webglFramebuffer[te]=t.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let te=0;te<T.mipmaps.length;te++)K.__webglFramebuffer[te]=t.createFramebuffer()}else K.__webglFramebuffer=t.createFramebuffer();if(_e)for(let te=0,ne=ie.length;te<ne;te++){const me=i.get(ie[te]);me.__webglTexture===void 0&&(me.__webglTexture=t.createTexture(),a.memory.textures++)}if(N.samples>0&&U(N)===!1){K.__webglMultisampledFramebuffer=t.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let te=0;te<ie.length;te++){const ne=ie[te];K.__webglColorRenderbuffer[te]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,K.__webglColorRenderbuffer[te]);const me=s.convert(ne.format,ne.colorSpace),Re=s.convert(ne.type),F=w(ne.internalFormat,me,Re,ne.normalized,ne.colorSpace,N.isXRRenderTarget===!0),Q=ut(N);t.renderbufferStorageMultisample(t.RENDERBUFFER,Q,F,N.width,N.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+te,t.RENDERBUFFER,K.__webglColorRenderbuffer[te])}t.bindRenderbuffer(t.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=t.createRenderbuffer(),vn(K.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(pe){n.bindTexture(t.TEXTURE_CUBE_MAP,se.__webglTexture),Je(t.TEXTURE_CUBE_MAP,T);for(let te=0;te<6;te++)if(T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)nt(K.__webglFramebuffer[te][ne],N,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else nt(K.__webglFramebuffer[te],N,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);S(T)?y(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(_e){for(let te=0,ne=ie.length;te<ne;te++){const me=ie[te],Re=i.get(me);let F=t.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(F=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(F,Re.__webglTexture),Je(F,me),nt(K.__webglFramebuffer,N,me,t.COLOR_ATTACHMENT0+te,F,0),S(me)&&y(F)}n.unbindTexture()}else{let te=t.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(te=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(te,se.__webglTexture),Je(te,T),T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)nt(K.__webglFramebuffer[ne],N,T,t.COLOR_ATTACHMENT0,te,ne);else nt(K.__webglFramebuffer,N,T,t.COLOR_ATTACHMENT0,te,0);S(T)?y(te):T.mipmaps.length>0&&t.texParameteri(te,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}N.depthBuffer&&cn(N)}function V(N){const T=N.textures;for(let K=0,se=T.length;K<se;K++){const ie=T[K];if(S(ie)&&ie.mipmapsAutoUpdate===!0){const pe=b(N),_e=i.get(ie).__webglTexture;n.bindTexture(pe,_e),y(pe),n.unbindTexture()}}}const dn=[];function ct(N){if(N.samples>0){if(U(N)===!1){const T=N.textures,K=N.width,se=N.height;let ie=t.COLOR_BUFFER_BIT;const pe=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=i.get(N),te=T.length>1;if(te)for(let me=0;me<T.length;me++)n.bindFramebuffer(t.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,_e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let me=0;me<T.length;me++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ie|=t.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ie|=t.STENCIL_BUFFER_BIT)),te){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);const Re=i.get(T[me]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Re,0)}t.blitFramebuffer(0,0,K,se,0,0,K,se,ie,t.NEAREST),l===!0&&(dn.length=0,dn.push(t.COLOR_ATTACHMENT0+me),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&dn.push(pe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,dn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),te)for(let me=0;me<T.length;me++){n.bindFramebuffer(t.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);const Re=i.get(T[me]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,_e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,Re,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const T=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function ut(N){return Math.min(r.maxSamples,N.samples)}function U(N){const T=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(N){const T=a.render.frame;d.get(N)!==T&&(d.set(N,T),N.update())}function Me(N,T){const K=N.colorSpace,se=N.format,ie=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==yc&&K!==lr&&(Qe.getTransfer(K)===at?(se!==yi||ie!==Un)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",K)),T}function Ce(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=W,this.getTextureUnits=q,this.setTextureUnits=ee,this.setTexture2D=le,this.setTexture2DArray=re,this.setTexture3D=xe,this.setTextureCube=de,this.rebindTextures=Sn,this.setupRenderTarget=un,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=U,this.dispose=z}function tA(t,e){function n(i,r=lr){let s;const a=Qe.getTransfer(r);if(i===Un)return t.UNSIGNED_BYTE;if(i===Jh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===ep)return t.UNSIGNED_SHORT_5_5_5_1;if(i===B_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===z_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===O_)return t.BYTE;if(i===k_)return t.SHORT;if(i===mo)return t.UNSIGNED_SHORT;if(i===Qh)return t.INT;if(i===Ti)return t.UNSIGNED_INT;if(i===Kn)return t.FLOAT;if(i===Ai)return t.HALF_FLOAT;if(i===H_)return t.ALPHA;if(i===G_)return t.RGB;if(i===yi)return t.RGBA;if(i===qi)return t.DEPTH_COMPONENT;if(i===ki)return t.DEPTH_STENCIL;if(i===tp)return t.RED;if(i===np)return t.RED_INTEGER;if(i===is)return t.RG;if(i===ip)return t.RG_INTEGER;if(i===rp)return t.RGBA_INTEGER;if(i===Hl||i===Gl||i===Vl||i===Wl)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Hl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Hl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uf||i===df||i===ff||i===hf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===uf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===df)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ff)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pf||i===mf||i===gf||i===xf||i===_f||i===vc||i===vf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===pf||i===mf)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===gf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===xf)return s.COMPRESSED_R11_EAC;if(i===_f)return s.COMPRESSED_SIGNED_R11_EAC;if(i===vc)return s.COMPRESSED_RG11_EAC;if(i===vf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sf||i===yf||i===Mf||i===Ef||i===wf||i===bf||i===Tf||i===Af||i===Rf||i===Cf||i===Pf||i===Nf||i===Df||i===Lf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Sf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ef)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Af)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Df)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===If||i===Uf||i===Ff)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===If)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ff)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Of||i===kf||i===Sc||i===Bf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Of)return s.COMPRESSED_RED_RGTC1_EXT;if(i===kf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sa?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const nA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iA=`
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

}`;class rA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new iv(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ss({vertexShader:nA,fragmentShader:iA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new vt(new jc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sA extends Cr{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,f=null,p=null,m=null;const v=typeof XRWebGLBinding<"u",g=new rA,h={},x=n.getContextAttributes();let S=null,y=null;const b=[],w=[],_=new Oe;let M=null,P=null;const C=new Xn;C.viewport=new _t;const D=new Xn;D.viewport=new _t;const R=[C,D],L=new d1;let k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let le=b[X];return le===void 0&&(le=new Lu,b[X]=le),le.getTargetRaySpace()},this.getControllerGrip=function(X){let le=b[X];return le===void 0&&(le=new Lu,b[X]=le),le.getGripSpace()},this.getHand=function(X){let le=b[X];return le===void 0&&(le=new Lu,b[X]=le),le.getHandSpace()};function I(X){const le=w.indexOf(X.inputSource);if(le===-1)return;const re=b[le];re!==void 0&&(re.update(X.inputSource,X.frame,c||a),re.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",O);for(let X=0;X<b.length;X++){const le=w[X];le!==null&&(w[X]=null,b[X].disconnect(le))}k=null,z=null,g.reset();for(const X in h)delete h[X];if(e.setRenderTarget(S),p=null,f=null,u=null,r=null,y=null,J.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),P!==null){const X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",H),r.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,xe=null,de=null;x.depth&&(de=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,re=x.stencil?ki:qi,xe=x.stencil?sa:Ti);const Ue={colorFormat:n.RGBA8,depthFormat:de,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ue),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new bi(f.textureWidth,f.textureHeight,{format:yi,type:Un,depthTexture:new aa(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,re),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new bi(p.framebufferWidth,p.framebufferHeight,{format:yi,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),J.setContext(r),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(X){for(let le=0;le<X.removed.length;le++){const re=X.removed[le],xe=w.indexOf(re);xe>=0&&(w[xe]=null,b[xe].disconnect(re))}for(let le=0;le<X.added.length;le++){const re=X.added[le];let xe=w.indexOf(re);if(xe===-1){for(let Ue=0;Ue<b.length;Ue++)if(Ue>=w.length){w.push(re),xe=Ue;break}else if(w[Ue]===null){w[Ue]=re,xe=Ue;break}if(xe===-1)break}const de=b[xe];de&&de.connect(re)}}function B(X,le){le===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(le.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let le=X.near,re=X.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(re=g.depthFar)),L.near=D.near=C.near=le,L.far=D.far=C.far=re,(k!==L.near||z!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,z=L.far),L.layers.mask=X.layers.mask|6,C.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;const xe=X.parent,de=L.cameras;B(L,xe);for(let Ue=0;Ue<de.length;Ue++)B(de[Ue],xe);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),W(X,L,xe)};function W(X,le,re){re===null?X.matrix.copy(le.matrixWorld):(X.matrix.copy(re.matrixWorld),X.matrix.invert(),X.matrix.multiply(le.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(le.projectionMatrix),X.projectionMatrixInverse.copy(le.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Hf*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(X){return h[X]};let q=null;function ee(X,le){if(d=le.getViewerPose(c||a),m=le,d!==null){const re=d.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let xe=!1;re.length!==L.cameras.length&&(L.cameras.length=0,xe=!0);for(let Fe=0;Fe<re.length;Fe++){const Je=re[Fe];let lt=null;if(p!==null)lt=p.getViewport(Je);else{const Rt=u.getViewSubImage(f,Je);lt=Rt.viewport,Fe===0&&(e.setRenderTargetTextures(y,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(y))}let Xe=R[Fe];Xe===void 0&&(Xe=new Xn,Xe.layers.enable(Fe),Xe.viewport=new _t,R[Fe]=Xe),Xe.matrix.fromArray(Je.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Je.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(lt.x,lt.y,lt.width,lt.height),Fe===0&&(L.matrix.copy(Xe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),xe===!0&&L.cameras.push(Xe)}const de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const Fe=u.getDepthInformation(re[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,r.renderState)}if(de&&de.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Fe=0;Fe<re.length;Fe++){const Je=re[Fe].camera;if(Je){let lt=h[Je];lt||(lt=new iv,h[Je]=lt);const Xe=u.getCameraImage(Je);lt.sourceTexture=Xe}}}}for(let re=0;re<b.length;re++){const xe=w[re],de=b[re];xe!==null&&de!==void 0&&de.update(xe,le,c||a)}q&&q(X,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),m=null}const J=new hv;J.setAnimationLoop(ee),this.setAnimationLoop=function(X){q=X},this.dispose=function(){}}}const aA=new ht,wv=new Ge;wv.set(-1,0,0,0,1,0,0,0,1);function oA(t,e){function n(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,lv(t)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,x,S,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(g,h):h.isMeshLambertMaterial?(s(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(g,h),u(g,h)):h.isMeshPhongMaterial?(s(g,h),d(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(g,h),f(g,h),h.isMeshPhysicalMaterial&&p(g,h,y)):h.isMeshMatcapMaterial?(s(g,h),m(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),v(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(a(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?l(g,h,x,S):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Cn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Cn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const x=e.get(h),S=x.envMap,y=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(aA.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(wv),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform))}function a(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,x,S){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*x,g.scale.value=S*.5,h.map&&(g.map.value=h.map,n(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function d(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function u(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function f(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,x){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Cn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,h){h.matcap&&(g.matcap.value=h.matcap)}function v(g,h){const x=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function lA(t,e,n,i){let r={},s={};function a(x,S){const y=S.program;i.uniformBlockBinding(x,y,r[x.id])}function o(x,S){let y=r[x.id];y===void 0&&(m(x),y=l(x),r[x.id]=y,x.addEventListener("dispose",g));const b=S.program;i.updateUBOMapping(x,b);const w=e.render.frame;s[x.id]!==w&&(c(x),s[x.id]=w)}function l(x){const S=t.createBuffer(),y=x.__size,b=x.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,y,b),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function c(x){const S=r[x.id],y=x.uniforms,b=x.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let w=0,_=y.length;w<_;w++){const M=y[w];if(Array.isArray(M))for(let P=0,C=M.length;P<C;P++)d(M[P],w,P,b);else d(M,w,0,b)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(x,S,y,b){if(f(x,S,y,b)===!0){const w=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let P=0;P<_.length;P++){const C=_[P],D=v(C,!0);u(C,x.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,x.__data)}}function u(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function f(x,S,y,b){const w=x.value,_=S+"_"+y;if(Array.isArray(w)){b[_]===void 0&&(b[_]=[]);const M=b[_];let P=!1;for(let C=0;C<w.length;C++)p(w[C],M,C)===!0&&(P=!0);return P}return p(w,b,_)}function p(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{const b=S[y];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function m(x){const S=x.uniforms;let y=0;const b=16;for(let _=0,M=S.length;_<M;_++){const P=Array.isArray(S[_])?S[_]:[S[_]];for(let C=0,D=P.length;C<D;C++){const R=P[C],L=Array.isArray(R.value)?R.value:[R.value],k=Array.isArray(S[_])||Array.isArray(R.value);let z=y;for(let H=0,O=L.length;H<O;H++){const B=L[H],W=v(B,k),q=y%b,ee=q%W.boundary,J=q+ee;y+=ee,J!==0&&b-J<W.storage&&(y+=b-J),H===0&&(z=y),y+=W.storage}const I=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new I((y-z)/Float32Array.BYTES_PER_ELEMENT),R.__offset=z}}const w=y%b;return w>0&&(y+=b-w),x.__size=y,x.__cache={},this}function v(x,S){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):He("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){const S=x.target;S.removeEventListener("dispose",g),t.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function h(){for(const x in r)t.deleteBuffer(r[x]);r={},s={}}return{bind:a,update:o,dispose:h}}const cA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gi=null;function uA(){return gi===null&&(gi=new ev(cA,16,16,is,Ai),gi.name="DFG_LUT",gi.minFilter=bn,gi.magFilter=bn,gi.wrapS=Hi,gi.wrapT=Hi,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}class bv{constructor(e={}){const{canvas:n=nE(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Un}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const v=p,g=new Set([rp,ip,np]),h=new Set([Un,Ti,mo,sa,Jh,ep]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,w=null;const _=[],M=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let D=!1,R=null,L=null,k=null,z=null;this._outputColorSpace=Mn;let I=0,H=0,O=null,B=-1,W=null;const q=new _t,ee=new _t;let J=null;const X=new Ke(0);let le=0,re=n.width,xe=n.height,de=1,Ue=null,Mt=null;const Fe=new _t(0,0,re,xe),Je=new _t(0,0,re,xe);let lt=!1;const Xe=new xo,Rt=new lp;let Be=!1,ce=!1;const nt=new ht,vn=new j,It=new _t,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Sn=!1;function un(){return O===null?de:1}let V=i;function dn(A,G){return n.getContext(A,G)}let ct,ut,U,fe,Me,Ce,N,T,K,se,ie,pe,_e,te,ne,me,Re,F,Q,ae,he,ye,Ee;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Zh}`),n.addEventListener("webglcontextlost",Ve,!1),n.addEventListener("webglcontextrestored",Le,!1),n.addEventListener("webglcontextcreationerror",we,!1),V===null){const G="webgl2";if(V=dn(G,A),V===null)throw dn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(A){throw n.removeEventListener("webglcontextlost",Ve,!1),n.removeEventListener("webglcontextrestored",Le,!1),n.removeEventListener("webglcontextcreationerror",we,!1),rt("WebGLRenderer: "+A.message),A}function ke(){ct=new pT(V),ct.init(),he=new tA(V,ct),ut=new iT(V,ct,e,he),U=new J2(V,ct),ut.reversedDepthBuffer&&f&&U.buffers.depth.setReversed(!0),L=V.createFramebuffer(),k=V.createFramebuffer(),z=V.createFramebuffer(),fe=new xT(V),Me=new B2,Ce=new eA(V,ct,U,Me,ut,he,fe),N=new hT(C),T=new m1(V),ye=new tT(V,T),K=new mT(V,T,fe,ye),se=new vT(V,K,T,ye,fe),F=new _T(V,ut,Ce),ne=new rT(Me),ie=new k2(C,N,ct,ut,ye,ne),pe=new oA(C,Me),_e=new H2,te=new K2(ct),Re=new eT(C,N,U,se,m,l),me=new Q2(C,se,ut),Ee=new lA(V,fe,ut,U),Q=new nT(V,ct,fe),ae=new gT(V,ct,fe),fe.programs=ie.programs,C.capabilities=ut,C.extensions=ct,C.properties=Me,C.renderLists=_e,C.shadowMap=me,C.state=U,C.info=fe}v!==Un&&(P=new yT(v,n.width,n.height,o,r,s));const oe=new sA(C,V);this.xr=oe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const A=ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(A){A===void 0||A===de||(de=A,this.setSize(re,xe,!1))},this.getSize=function(A){return A.set(re,xe)},this.setSize=function(A,G,Z=!0){if(oe.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}re=A,xe=G,n.width=Math.floor(A*de),n.height=Math.floor(G*de),Z===!0&&(n.style.width=A+"px",n.style.height=G+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(re*de,xe*de).floor()},this.setDrawingBufferSize=function(A,G,Z){re=A,xe=G,de=Z,n.width=Math.floor(A*Z),n.height=Math.floor(G*Z),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(v===Un){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(Fe)},this.setViewport=function(A,G,Z,$){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,G,Z,$),U.viewport(q.copy(Fe).multiplyScalar(un()).round())},this.getScissor=function(A){return A.copy(Je)},this.setScissor=function(A,G,Z,$){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,G,Z,$),U.scissor(ee.copy(Je).multiplyScalar(un()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(A){U.setScissorTest(lt=A)},this.setOpaqueSort=function(A){Ue=A},this.setTransparentSort=function(A){Mt=A},this.getClearColor=function(A){return A.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,Z=!0){let $=0;if(A){let Y=!1;if(O!==null){const ve=O.texture.format;Y=g.has(ve)}if(Y){const ve=O.texture.type,Pe=h.has(ve),Se=Re.getClearColor(),Te=Re.getClearAlpha(),Ie=Se.r,ze=Se.g,Ze=Se.b;Pe?(x[0]=Ie,x[1]=ze,x[2]=Ze,x[3]=Te,V.clearBufferuiv(V.COLOR,0,x)):(S[0]=Ie,S[1]=ze,S[2]=Ze,S[3]=Te,V.clearBufferiv(V.COLOR,0,S))}else $|=V.COLOR_BUFFER_BIT}G&&($|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&($|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&V.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),R=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Ve,!1),n.removeEventListener("webglcontextrestored",Le,!1),n.removeEventListener("webglcontextcreationerror",we,!1),P!==null&&P.dispose(),Re.dispose(),_e.dispose(),te.dispose(),Ce.dispose(),Me.dispose(),N.dispose(),se.dispose(),K.dispose(),ye.dispose(),Ee.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Ep),oe.removeEventListener("sessionend",wp),Pr.stop()};function Ve(A){A.preventDefault(),Ym("WebGLRenderer: Context Lost."),D=!0}function Le(){Ym("WebGLRenderer: Context Restored."),D=!1;const A=fe.autoReset,G=me.enabled,Z=me.autoUpdate,$=me.needsUpdate,Y=me.type;ke(),fe.autoReset=A,me.enabled=G,me.autoUpdate=Z,me.needsUpdate=$,me.type=Y}function we(A){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function We(A){const G=A.target;G.removeEventListener("dispose",We),Ut(G)}function Ut(A){Qn(A),Me.remove(A)}function Qn(A){const G=Me.get(A).programs;G!==void 0&&(G.forEach(function(Z){ie.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,Z,$,Y,ve){G===null&&(G=cn);const Pe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Se=Xv(A,G,Z,$,Y);U.setMaterial($,Pe);let Te=Z.index,Ie=1;if($.wireframe===!0){if(Te=K.getWireframeAttribute(Z),Te===void 0)return;Ie=2}const ze=Z.drawRange,Ze=Z.attributes.position;let De=ze.start*Ie,$e=(ze.start+ze.count)*Ie;ve!==null&&(De=Math.max(De,ve.start*Ie),$e=Math.min($e,(ve.start+ve.count)*Ie)),Te!==null?(De=Math.max(De,0),$e=Math.min($e,Te.count)):Ze!=null&&(De=Math.max(De,0),$e=Math.min($e,Ze.count));const Ct=$e-De;if(Ct<0||Ct===1/0)return;ye.setup(Y,$,Se,Z,Te);let pt,dt=Q;if(Te!==null&&(pt=T.get(Te),dt=ae,dt.setIndex(pt)),Y.isMesh)$.wireframe===!0?(U.setLineWidth($.wireframeLinewidth*un()),dt.setMode(V.LINES)):dt.setMode(V.TRIANGLES);else if(Y.isLine){let Qt=$.linewidth;Qt===void 0&&(Qt=1),U.setLineWidth(Qt*un()),Y.isLineSegments?dt.setMode(V.LINES):Y.isLineLoop?dt.setMode(V.LINE_LOOP):dt.setMode(V.LINE_STRIP)}else Y.isPoints?dt.setMode(V.POINTS):Y.isSprite&&dt.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))dt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Qt=Y._multiDrawStarts,Ne=Y._multiDrawCounts,fn=Y._multiDrawCount,it=Te?T.get(Te).bytesPerElement:1,Nr=Me.get($).currentProgram.getUniforms();for(let Jt=0;Jt<fn;Jt++)Nr.setValue(V,"_gl_DrawID",Jt),dt.render(Qt[Jt]/it,Ne[Jt])}else if(Y.isInstancedMesh)dt.renderInstances(De,Ct,Y.count);else if(Z.isInstancedBufferGeometry){const Qt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ne=Math.min(Z.instanceCount,Qt);dt.renderInstances(De,Ct,Ne)}else dt.render(De,Ct)};function Mp(A,G,Z,$){R!==null&&A.isNodeMaterial&&R.setObject($,A),Be===!0&&ne.setState(A,Z,!1),A.transparent===!0&&A.side===Si&&A.forceSinglePass===!1?(A.side=Cn,A.needsUpdate=!0,ma(A,G,$),A.side=ts,A.needsUpdate=!0,ma(A,G,$),A.side=Si):ma(A,G,$)}this.compile=function(A,G,Z=null){Z===null&&(Z=A),R!==null&&R.renderStart(A,G,Z),w=te.get(Z),w.init(G),M.push(w),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),A!==Z&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),R!==null&&R.updateLights(w.state.lightsArray),ce=this.localClippingEnabled,Be=ne.init(this.clippingPlanes,ce),Be===!0&&ne.setGlobalState(this.clippingPlanes,G),R!==null&&me.render(w.state.shadowsArray,Z,G);const $=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ve=Y.material;if(ve)if(Array.isArray(ve))for(let Pe=0;Pe<ve.length;Pe++){const Se=ve[Pe];Mp(Se,Z,G,Y),$.add(Se)}else Mp(ve,Z,G,Y),$.add(ve)}),w=M.pop(),R!==null&&R.renderEnd(),$},this.compileAsync=function(A,G,Z=null){const $=this.compile(A,G,Z);return new Promise(Y=>{function ve(){if($.forEach(function(Pe){const Te=Me.get(Pe).currentProgram;(Te===void 0||Te.isReady())&&$.delete(Pe)}),$.size===0){Y(A);return}setTimeout(ve,10)}ct.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Yc=null;function Wv(A){Yc&&Yc(A)}function Ep(){Pr.stop()}function wp(){Pr.start()}const Pr=new hv;Pr.setAnimationLoop(Wv),typeof self<"u"&&Pr.setContext(self),this.setAnimationLoop=function(A){Yc=A,oe.setAnimationLoop(A),A===null?Pr.stop():Pr.start()},oe.addEventListener("sessionstart",Ep),oe.addEventListener("sessionend",wp),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;R!==null&&R.renderStart(A,G);const Z=oe.enabled===!0&&oe.isPresenting===!0,$=P!==null&&(O===null||Z)&&P.begin(C,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(G),G=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,G,O),w=te.get(A,M.length),w.init(G),w.state.textureUnits=Ce.getTextureUnits(),M.push(w),nt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Rt.setFromArrayCamera(G):Xe.setFromProjectionMatrix(nt,li,G.reversedDepth),ce=this.localClippingEnabled,Be=ne.init(this.clippingPlanes,ce),b=_e.get(A,_.length),b.init(),_.push(b),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Pe=C.xr.getDepthSensingMesh();Pe!==null&&qc(Pe,G,-1/0,C.sortObjects)}qc(A,G,0,C.sortObjects),b.finish(),R!==null&&R.updateLights(w.state.lightsArray),C.sortObjects===!0&&b.sort(Ue,Mt),Sn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Sn&&Re.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),Be===!0&&ne.beginShadows();const Y=w.state.shadowsArray;if(me.render(Y,A,G),Be===!0&&ne.endShadows(),($&&P.hasRenderPass())===!1){const Pe=b.opaque,Se=b.transmissive;if(w.setupLights(),G.isArrayCamera){const Te=G.cameras;if(Se.length>0)for(let Ie=0,ze=Te.length;Ie<ze;Ie++){const Ze=Te[Ie];Tp(Pe,Se,A,Ze)}Sn&&Re.render(A);for(let Ie=0,ze=Te.length;Ie<ze;Ie++){const Ze=Te[Ie];bp(b,A,Ze,Ze.viewport)}}else Se.length>0&&Tp(Pe,Se,A,G),Sn&&Re.render(A),bp(b,A,G)}O!==null&&H===0&&(Ce.updateMultisampleRenderTarget(O),Ce.updateRenderTargetMipmap(O)),$&&P.end(C),A.isScene===!0&&A.onAfterRender(C,A,G),ye.resetDefaultState(),B=-1,W=null,M.pop(),M.length>0?(w=M[M.length-1],Ce.setTextureUnits(w.state.textureUnits),Be===!0&&ne.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,R!==null&&R.renderEnd()};function qc(A,G,Z,$){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Pe=G.isArrayCamera?Rt:Xe;if(!A.frustumCulled||A.intersectsFrustum(Pe)){$&&It.setFromMatrixPosition(A.matrixWorld).applyMatrix4(nt);const Se=se.update(A),Te=A.material;Te.visible&&b.push(A,Se,Te,Z,It.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){const Pe=G.isArrayCamera?Rt:Xe;if(!A.frustumCulled||A.intersectsFrustum(Pe)){const Se=se.update(A),Te=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),It.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),It.copy(Se.boundingSphere.center)),It.applyMatrix4(A.matrixWorld).applyMatrix4(nt)),Array.isArray(Te)){const Ie=Se.groups;for(let ze=0,Ze=Ie.length;ze<Ze;ze++){const De=Ie[ze],$e=Te[De.materialIndex];$e&&$e.visible&&b.push(A,Se,$e,Z,It.z,De,G)}}else Te.visible&&b.push(A,Se,Te,Z,It.z,null,G)}}}const ve=A.children;for(let Pe=0,Se=ve.length;Pe<Se;Pe++)qc(ve[Pe],G,Z,$)}function bp(A,G,Z,$){const{opaque:Y,transmissive:ve,transparent:Pe}=A;w.setupLightsView(Z),Be===!0&&ne.setGlobalState(C.clippingPlanes,Z),$&&U.viewport(q.copy($)),Y.length>0&&Do(Y,G,Z),ve.length>0&&Do(ve,G,Z),Pe.length>0&&Do(Pe,G,Z),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Tp(A,G,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){const De=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new bi(1,1,{generateMipmaps:!0,type:De?Ai:Un,minFilter:ra,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const ve=w.state.transmissionRenderTarget[$.id],Pe=$.viewport||q;ve.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);const Se=C.getRenderTarget(),Te=C.getActiveCubeFace(),Ie=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(X),le=C.getClearAlpha(),le<1&&C.setClearColor(16777215,.5),C.clear(),Sn&&Re.render(Z);const ze=C.toneMapping;C.toneMapping=Wi;const Ze=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),Be===!0&&ne.setGlobalState(C.clippingPlanes,$),Do(A,Z,$),Ce.updateMultisampleRenderTarget(ve),Ce.updateRenderTargetMipmap(ve),ct.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let $e=0,Ct=G.length;$e<Ct;$e++){const pt=G[$e],{object:dt,geometry:Qt,material:Ne,group:fn}=pt;if(Ne.side===Si&&dt.layers.test($.layers)){const it=Ne.side;Ne.side=Cn,Ne.needsUpdate=!0,Ap(dt,Z,$,Qt,Ne,fn),Ne.side=it,Ne.needsUpdate=!0,De=!0}}De===!0&&(Ce.updateMultisampleRenderTarget(ve),Ce.updateRenderTargetMipmap(ve))}C.setRenderTarget(Se,Te,Ie),C.setClearColor(X,le),Ze!==void 0&&($.viewport=Ze),C.toneMapping=ze}function Do(A,G,Z){const $=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,ve=A.length;Y<ve;Y++){const Pe=A[Y],{object:Se,geometry:Te,group:Ie}=Pe;let ze=Pe.material;ze.allowOverride===!0&&$!==null&&(ze=$),Se.layers.test(Z.layers)&&Ap(Se,G,Z,Te,ze,Ie)}}function Ap(A,G,Z,$,Y,ve){R!==null&&Y.isNodeMaterial&&R.setObject(A,Y),A.onBeforeRender(C,G,Z,$,Y,ve),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(C,G,Z,$,A,ve),Y.transparent===!0&&Y.side===Si&&Y.forceSinglePass===!1?(Y.side=Cn,Y.needsUpdate=!0,C.renderBufferDirect(Z,G,$,Y,A,ve),Y.side=ts,Y.needsUpdate=!0,C.renderBufferDirect(Z,G,$,Y,A,ve),Y.side=Si):C.renderBufferDirect(Z,G,$,Y,A,ve),A.onAfterRender(C,G,Z,$,Y,ve)}function Rp(A){let G=0;for(const Z of A)Z.texture!==null&&G++;return G}function ma(A,G,Z){G.isScene!==!0&&(G=cn);const $=Me.get(A),Y=w.state.lights,ve=w.state.shadowsArray,Pe=Y.state.version,Se=ie.getParameters(A,Y.state,ve,G,Z,w.state.lightProbeGridArray),Te=ie.getProgramCacheKey(Se);let Ie=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;const ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=N.get(A.envMap||$.environment,ze),$.envMapRotation=$.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ie===void 0&&(A.addEventListener("dispose",We),Ie=new Map,$.programs=Ie,$.programVariants=new Map);let Ze=Ie.get(Te);if(Ze!==void 0){if($.currentProgram===Ze&&$.lightsStateVersion===Pe)return Pp(A,Se),Ze}else Se.uniforms=ie.getUniforms(A),R!==null&&A.isNodeMaterial&&R.build(A,Z,Se),A.onBeforeCompile(Se,C),Ze=ie.acquireProgram(Se,Te),Ie.set(Te,Ze),$.uniforms=Se.uniforms;const De=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=ne.uniform),Pp(A,Se),$.needsLights=$v(A),$.lightsStateVersion=Pe,$.needsLights&&(De.ambientLightColor.value=Y.state.ambient,De.sunLights.value=Y.state.sun,De.sunLightShadows.value=Y.state.sunShadow,De.directionalLights.value=Y.state.directional,De.directionalLightShadows.value=Y.state.directionalShadow,De.spotLights.value=Y.state.spot,De.spotLightShadows.value=Y.state.spotShadow,De.rectAreaLights.value=Y.state.rectArea,De.ltc_1.value=Y.state.rectAreaLTC1,De.ltc_2.value=Y.state.rectAreaLTC2,De.pointLights.value=Y.state.point,De.pointLightShadows.value=Y.state.pointShadow,De.hemisphereLights.value=Y.state.hemi,De.sunShadowMatrix.value=Y.state.sunShadowMatrix,De.sunShadowCascade.value=Y.state.sunShadowCascade,De.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,De.spotLightMatrix.value=Y.state.spotLightMatrix,De.spotLightMap.value=Y.state.spotLightMap,De.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.numLightProbeGrids=Rp(w.state.lightProbeGridArray),$.currentProgram=Ze,$.uniformsList=null,Ze}function jv(A,G,Z,$,Y){const ve=Me.get(A),Pe=ve.currentProgram.id+","+$+","+Y;let Se=ve.programVariants.get(Pe);return Se===void 0?(Se=ma(A,G,Z),ve.programVariants.set(Pe,Se)):(ve.currentProgram=Se,ve.uniformsList=null,ve.outputColorSpace=$,ve.toneMapping=Y),Se}function Cp(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=Xl.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Pp(A,G){const Z=Me.get(A);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function Xv(A,G,Z,$,Y){G.isScene!==!0&&(G=cn),Ce.resetTextureUnits();const ve=G.fog,Pe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Se=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Qe.workingColorSpace,Te=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ie=N.get($.envMap||Pe,Te),ze=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ze=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),De=!!Z.morphAttributes.position,$e=!!Z.morphAttributes.normal,Ct=!!Z.morphAttributes.color;let pt=Wi;$.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(pt=C.toneMapping);const dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Qt=dt!==void 0?dt.length:0,Ne=Me.get($),fn=w.state.lights;if(Be===!0&&(ce===!0||A!==W)){const gt=A===W&&$.id===B;ne.setState($,A,gt)}let it=!1,Nr=!1;$.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==fn.state.version||Y.isBatchedMesh&&Ne.batching===!1||!Y.isBatchedMesh&&Ne.batching===!0||Y.isBatchedMesh&&Ne.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ne.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ne.instancing===!1||!Y.isInstancedMesh&&Ne.instancing===!0||Y.isSkinnedMesh&&Ne.skinning===!1||!Y.isSkinnedMesh&&Ne.skinning===!0||Y.isInstancedMesh&&Ne.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ne.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ne.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ne.instancingMorph===!1&&Y.morphTexture!==null||Ne.envMap!==Ie||$.fog===!0&&Ne.fog!==ve||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ne.numPlanes||Ne.numIntersection!==ne.numIntersection)||Ne.vertexAlphas!==ze||Ne.vertexTangents!==Ze||Ne.morphTargets!==De||Ne.morphNormals!==$e||Ne.morphColors!==Ct||Ne.morphTargetsCount!==Qt||Ne.numLightProbeGrids!==Rp(w.state.lightProbeGridArray)?it=!0:(Ne.outputColorSpace!==Se||Ne.toneMapping!==pt)&&(Nr=!0):(it=!0,Ne.__version=$.version);let Jt=Ne.currentProgram;(it===!0||Nr===!0)&&(Jt=Nr===!0?jv($,G,Y,Se,pt):ma($,G,Y),R&&$.isNodeMaterial&&R.onUpdateProgram($,Jt,Ne));let Lo=!1,Qi=!1,Dr=!1;const et=Jt.getUniforms(),Wt=Ne.uniforms;if(U.useProgram(Jt.program)&&(Lo=!0,Qi=!0,Dr=!0),$.id!==B&&(B=$.id,Qi=!0),Lo||W!==A){U.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),et.setValue(V,"projectionMatrix",A.projectionMatrix),et.setValue(V,"viewMatrix",A.matrixWorldInverse);const kt=et.map.cameraPosition;kt!==void 0&&kt.setValue(V,vn.setFromMatrixPosition(A.matrixWorld)),ut.logarithmicDepthBuffer&&et.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&et.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,Qi=!0,Dr=!0)}if(Ne.needsLights&&(fn.state.sunShadowMap.length>0&&et.setValue(V,"sunShadowMap",fn.state.sunShadowMap,Ce),fn.state.directionalShadowMap.length>0&&et.setValue(V,"directionalShadowMap",fn.state.directionalShadowMap,Ce),fn.state.spotShadowMap.length>0&&et.setValue(V,"spotShadowMap",fn.state.spotShadowMap,Ce),fn.state.pointShadowMap.length>0&&et.setValue(V,"pointShadowMap",fn.state.pointShadowMap,Ce)),Y.isSkinnedMesh){et.setOptional(V,Y,"bindMatrix"),et.setOptional(V,Y,"bindMatrixInverse");const gt=Y.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),et.setValue(V,"boneTexture",gt.boneTexture,Ce))}Y.isBatchedMesh&&(et.setOptional(V,Y,"batchingTexture"),et.setValue(V,"batchingTexture",Y._matricesTexture,Ce),et.setOptional(V,Y,"batchingIdTexture"),et.setValue(V,"batchingIdTexture",Y._indirectTexture,Ce),et.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&et.setValue(V,"batchingColorTexture",Y._colorsTexture,Ce));const Jn=Z.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&F.update(Y,Z,Jt),(Qi||Ne.receiveShadow!==Y.receiveShadow)&&(Ne.receiveShadow=Y.receiveShadow,et.setValue(V,"receiveShadow",Y.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(Wt.envMapIntensity.value=G.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=uA()),Qi){if(et.setValue(V,"toneMappingExposure",C.toneMappingExposure),Ne.needsLights&&Kv(Wt,Dr),ve&&$.fog===!0&&pe.refreshFogUniforms(Wt,ve),pe.refreshMaterialUniforms(Wt,$,de,xe,w.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const gt=y;let kt=0;for(const fi of w.state.lightProbeGridArray)fi.texture!==null&&(gt.textures[kt]=fi.texture,gt.min[kt]=fi.boundingBox.min,gt.max[kt]=fi.boundingBox.max,gt.resolution[kt]=fi.resolution,gt.intensity[kt]=fi.intensity,kt++);for(const fi in gt)gt[fi].length=kt;Wt.probesSH.value=gt.textures,Wt.probesMin.value=gt.min,Wt.probesMax.value=gt.max,Wt.probesResolution.value=gt.resolution,Wt.probesIntensity.value=gt.intensity}Xl.upload(V,Cp(Ne),Wt,Ce)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Xl.upload(V,Cp(Ne),Wt,Ce),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&et.setValue(V,"center",Y.center),et.setValue(V,"modelViewMatrix",Y.modelViewMatrix),et.setValue(V,"normalMatrix",Y.normalMatrix),et.setValue(V,"modelMatrix",Y.matrixWorld),$.uniformsGroups!==void 0){const gt=$.uniformsGroups;for(let kt=0,fi=gt.length;kt<fi;kt++){const Dp=gt[kt];Ee.update(Dp,Jt),Ee.bind(Dp,Jt)}}return Jt}function Kv(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function $v(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,G,Z){const $=Me.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Me.get(A.texture).__webglTexture=G,Me.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const Z=Me.get(A);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,Z=0){O=A,I=G,H=Z;let $=null,Y=!1,ve=!1;if(A){const Se=Me.get(A);if(Se.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(V.FRAMEBUFFER,Se.__webglFramebuffer),q.copy(A.viewport),ee.copy(A.scissor),J=A.scissorTest,U.viewport(q),U.scissor(ee),U.setScissorTest(J),B=-1;return}else if(Se.__webglFramebuffer===void 0)Ce.setupRenderTarget(A);else if(Se.__hasExternalTextures)Ce.rebindTextures(A,Me.get(A.texture).__webglTexture,Me.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ze=A.depthTexture;if(Se.__boundDepthTexture!==ze){if(ze!==null&&Me.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(A)}}const Te=A.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ve=!0);const Ie=Me.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ie[G])?$=Ie[G][Z]:$=Ie[G],Y=!0):A.samples>0&&Ce.useMultisampledRTT(A)===!1?$=Me.get(A).__webglMultisampledFramebuffer:Array.isArray(Ie)?$=Ie[Z]:$=Ie,q.copy(A.viewport),ee.copy(A.scissor),J=A.scissorTest}else q.copy(Fe).multiplyScalar(de).round(),ee.copy(Je).multiplyScalar(de).round(),J=lt;if(Z!==0&&($=L),U.bindFramebuffer(V.FRAMEBUFFER,$)&&U.drawBuffers(A,$),U.viewport(q),U.scissor(ee),U.setScissorTest(J),Y){const Se=Me.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,Se.__webglTexture,Z)}else if(ve){const Se=G;for(let Te=0;Te<A.textures.length;Te++){const Ie=Me.get(A.textures[Te]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Te,Ie.__webglTexture,Z,Se)}}else if(A!==null&&Z!==0){const Se=Me.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Se.__webglTexture,Z)}B=-1};function Np(A){const G=Me.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=ut.textureFormatReadable(A.format),G.__typeReadable=ut.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,Z,$,Y,ve,Pe,Se=0){if(!(A&&A.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe]),Array.isArray(Te)&&(Te=Te[0]),Te){const Ie=U.getBoundFramebuffer(V.READ_FRAMEBUFFER);U.bindFramebuffer(V.READ_FRAMEBUFFER,Te);try{const ze=A.textures[Se],Ze=ze.format,De=ze.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Se);const $e=Np(ze);if($e.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-$&&Z>=0&&Z<=A.height-Y&&V.readPixels(G,Z,$,Y,he.convert(Ze),he.convert(De),ve)}finally{U.bindFramebuffer(V.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(A,G,Z,$,Y,ve,Pe,Se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe]),Array.isArray(Te)&&(Te=Te[0]),Te)if(G>=0&&G<=A.width-$&&Z>=0&&Z<=A.height-Y){const Ie=U.getBoundFramebuffer(V.READ_FRAMEBUFFER);U.bindFramebuffer(V.READ_FRAMEBUFFER,Te);const ze=A.textures[Se],Ze=ze.format,De=ze.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Se);const $e=Np(ze);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ct=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ct),V.bufferData(V.PIXEL_PACK_BUFFER,ve.byteLength,V.STREAM_READ),V.readPixels(G,Z,$,Y,he.convert(Ze),he.convert(De),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),U.bindFramebuffer(V.READ_FRAMEBUFFER,Ie);const pt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await iE(V,pt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ct),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ve),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ct),V.deleteSync(pt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,Z=0){const $=Math.pow(2,-Z),Y=Math.floor(A.image.width*$),ve=Math.floor(A.image.height*$),Pe=G!==null?G.x:0,Se=G!==null?G.y:0;Ce.setTexture2D(A,0),U.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Z,0,0,Pe,Se,Y,ve),U.unbindTexture()},this.copyTextureToTexture=function(A,G,Z=null,$=null,Y=0,ve=0){let Pe,Se,Te,Ie,ze,Ze,De,$e,Ct;const pt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(Z!==null)Pe=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,Te=Z.isBox3?Z.max.z-Z.min.z:1,Ie=Z.min.x,ze=Z.min.y,Ze=Z.isBox3?Z.min.z:0;else{const et=Math.pow(2,-Y);Pe=Math.floor(A.width*et),Se=Math.floor(A.height*et),A.isDataArrayTexture?Te=pt.depth:A.isData3DTexture?Te=Math.floor(pt.depth*et):Te=1,Ie=0,ze=0,Ze=0}$!==null?(De=$.x,$e=$.y,Ct=$.z):(De=0,$e=0,Ct=0);const dt=he.convert(G.format),Qt=he.convert(G.type);let Ne;G.isData3DTexture?(Ce.setTexture3D(G,0),Ne=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ce.setTexture2DArray(G,0),Ne=V.TEXTURE_2D_ARRAY):(Ce.setTexture2D(G,0),Ne=V.TEXTURE_2D),U.activeTexture(V.TEXTURE0),U.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);const fn=U.getParameter(V.UNPACK_ROW_LENGTH),it=U.getParameter(V.UNPACK_IMAGE_HEIGHT),Nr=U.getParameter(V.UNPACK_SKIP_PIXELS),Jt=U.getParameter(V.UNPACK_SKIP_ROWS),Lo=U.getParameter(V.UNPACK_SKIP_IMAGES);U.pixelStorei(V.UNPACK_ROW_LENGTH,pt.width),U.pixelStorei(V.UNPACK_IMAGE_HEIGHT,pt.height),U.pixelStorei(V.UNPACK_SKIP_PIXELS,Ie),U.pixelStorei(V.UNPACK_SKIP_ROWS,ze),U.pixelStorei(V.UNPACK_SKIP_IMAGES,Ze);const Qi=A.isDataArrayTexture||A.isData3DTexture,Dr=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const et=Me.get(A),Wt=Me.get(G),Jn=Me.get(et.__renderTarget),gt=Me.get(Wt.__renderTarget);U.bindFramebuffer(V.READ_FRAMEBUFFER,Jn.__webglFramebuffer),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let kt=0;kt<Te;kt++)Qi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Me.get(A).__webglTexture,Y,Ze+kt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Me.get(G).__webglTexture,ve,Ct+kt)),V.blitFramebuffer(Ie,ze,Ie+Pe,ze+Se,De,$e,De+Pe,$e+Se,V.DEPTH_BUFFER_BIT,V.NEAREST);U.bindFramebuffer(V.READ_FRAMEBUFFER,null),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Me.has(A)){const et=Me.get(A),Wt=Me.get(G);U.bindFramebuffer(V.READ_FRAMEBUFFER,k),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,z);for(let Jn=0;Jn<Te;Jn++)Qi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,et.__webglTexture,Y,Ze+Jn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,et.__webglTexture,Y),Dr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Wt.__webglTexture,ve,Ct+Jn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Wt.__webglTexture,ve),Y!==0?V.blitFramebuffer(Ie,ze,Ie+Pe,ze+Se,De,$e,De+Pe,$e+Se,V.COLOR_BUFFER_BIT,V.NEAREST):Dr?V.copyTexSubImage3D(Ne,ve,De,$e,Ct+Jn,Ie,ze,Pe,Se):V.copyTexSubImage2D(Ne,ve,De,$e,Ie,ze,Pe,Se);U.bindFramebuffer(V.READ_FRAMEBUFFER,null),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Dr?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Ne,ve,De,$e,Ct,Pe,Se,Te,dt,Qt,pt.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Ne,ve,De,$e,Ct,pt.width,pt.height,Te,dt,pt.data):V.texSubImage3D(Ne,ve,De,$e,Ct,Pe,Se,Te,dt,Qt,pt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ve,De,$e,Pe,Se,dt,Qt,pt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ve,De,$e,pt.width,pt.height,dt,pt.data):V.texSubImage2D(V.TEXTURE_2D,ve,De,$e,Pe,Se,dt,Qt,pt);U.pixelStorei(V.UNPACK_ROW_LENGTH,fn),U.pixelStorei(V.UNPACK_IMAGE_HEIGHT,it),U.pixelStorei(V.UNPACK_SKIP_PIXELS,Nr),U.pixelStorei(V.UNPACK_SKIP_ROWS,Jt),U.pixelStorei(V.UNPACK_SKIP_IMAGES,Lo),ve===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(Ne),U.unbindTexture()},this.initRenderTarget=function(A){Me.get(A).__webglFramebuffer===void 0&&Ce.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ce.setTextureCube(A,0):A.isData3DTexture?Ce.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ce.setTexture2DArray(A,0):Ce.setTexture2D(A,0),U.unbindTexture()},this.resetState=function(){I=0,H=0,O=null,U.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),n.unpackColorSpace=Qe._getUnpackColorSpace()}}const qg={type:"change"},pp={type:"start"},Tv={type:"end"},bl=new J_,Zg=new Oi,dA=Math.cos(70*lE.DEG2RAD),Bt=new j,yn=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zu=1e-6;class fA extends h1{constructor(e,n=null){super(e,n),this.state=st.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ks.ROTATE,MIDDLE:Ks.DOLLY,RIGHT:Ks.PAN},this.touches={ONE:Bs.ROTATE,TWO:Bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new wr,this._lastTargetPosition=new j,this._quat=new wr().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ag,this._sphericalDelta=new Ag,this._scale=1,this._panOffset=new j,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new j,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pA.bind(this),this._onPointerDown=hA.bind(this),this._onPointerUp=mA.bind(this),this._onContextMenu=MA.bind(this),this._onMouseWheel=_A.bind(this),this._onKeyDown=vA.bind(this),this._onTouchStart=SA.bind(this),this._onTouchMove=yA.bind(this),this._onMouseDown=gA.bind(this),this._onMouseMove=xA.bind(this),this._interceptControlDown=EA.bind(this),this._interceptControlUp=wA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=st.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(qg),this.update(),this.state=st.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;Bt.copy(n).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=yn:i>Math.PI&&(i-=yn),r<-Math.PI?r+=yn:r>Math.PI&&(r-=yn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Bt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new j(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new j(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(bl.origin.copy(this.object.position),bl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bl.direction))<dA?this.object.lookAt(this.target):(Zg.setFromNormalAndCoplanarPoint(this.object.up,this.target),bl.intersectPlane(Zg,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Zu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zu||this._lastTargetPosition.distanceToSquared(this.target)>Zu?(this.dispatchEvent(qg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?yn/60*this.autoRotateSpeed*e:yn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Bt.setFromMatrixColumn(n,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,n){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(n,1):(Bt.setFromMatrixColumn(n,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Bt.copy(r).sub(this.target);let s=Bt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/n.clientHeight),this._rotateUp(yn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/n.clientHeight),this._rotateUp(yn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Oe,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function hA(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function pA(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function mA(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tv),this.state=st.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function gA(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ks.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=st.DOLLY;break;case Ks.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=st.ROTATE}break;case Ks.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(pp)}function xA(t){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function _A(t){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(t.preventDefault(),this.dispatchEvent(pp),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Tv))}function vA(t){this.enabled!==!1&&this._handleKeyDown(t)}function SA(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Bs.ROTATE:if(this.enableRotate===!1){this.state=st.NONE;break}this._handleTouchStartRotate(t),this.state=st.TOUCH_ROTATE;break;case Bs.PAN:if(this.enablePan===!1){this.state=st.NONE;break}this._handleTouchStartPan(t),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case Bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=st.TOUCH_DOLLY_PAN;break;case Bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(pp)}function yA(t){switch(this._trackPointer(t),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=st.NONE}}function MA(t){this.enabled!==!1&&t.preventDefault()}function EA(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wA(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ft=16,as=19.2,Kf=24.5,In=6,Ya=13,$f=[[1,0],[0,1],[-1,0],[0,-1]],bA=1/240,Qg="physics-1";function TA(t){const{w:e,h:n,ports:i}=t.graph,r=i.filter(s=>s.role!=="off").map(s=>({dir:s.dir,role:s.role,x:s.xy[0]*ft+(t.dims[0]-e*ft)/2,y:s.xy[1]*ft+(t.dims[1]-n*ft)/2,z:s.z}));return{mesh:t.mesh,dims:t.dims,sockets:r}}function Av(){const t=[[-16,-In],[16,-In],[16,as-In]];for(let e=0;e<=32;e++){const n=e*Math.PI/32;t.push([Ya*Math.cos(n),Ya*(1-Math.sin(n))])}return t.push([-16,as-In]),t}function Rv({model:t,inlet:e,trace:n,playing:i,rate:r,reset:s,onFinish:a,failed:o}){const l=ge.useRef(null),c=ge.useRef({});return ge.useEffect(()=>{const d=l.current,u=new q_,f=new Xn(38,1,.1,1e4),p=new bv({antialias:!0});p.setPixelRatio(Math.min(2,devicePixelRatio)),p.setClearColor(15857145),d.appendChild(p.domElement);const m=new fA(f,p.domElement);f.up.set(0,0,1),m.screenSpacePanning=!1,m.enablePan=!!t.groups;const[v,g,h]=t.dims,x=Math.hypot(v,g,h),S=new j(v/2,g/2,h/2);m.target.copy(S),f.position.copy(S).add(new j(.55,-1.05,1.14).multiplyScalar(x)),m.update();const y=new jf(16775146,2.1);y.position.set(-2,-4,8),u.add(y,new uv(16777215,11322605,1.9));const b=new ln;b.setAttribute("position",new Pn(t.mesh,3)),b.computeVertexNormals();const w=(t.groups||[{color:7557578}]).map(({color:k,start:z,count:I},H)=>(t.groups&&b.addGroup(z,I,H),new Kr({color:k,side:Si,roughness:.65}))),_=new vt(b,t.groups?w:w[0]);u.add(_);const M=new vt(new Xc(Kf/2,36,24),new Kr({color:16756224,emissive:7942912,roughness:.3}));u.add(M);const P=[];let C=0,D=0;for(const k of t.sockets){const z=document.createElement("span"),I=k.role==="in";z.textContent=I?(t.groups?"S":"E")+ ++C:(t.groups?"Z":"A")+ ++D,z.className="absolute pointer-events-none rounded-full text-white font-bold text-xs px-2 py-1",z.style.background=I?"#065f46":"#1d4ed8",d.appendChild(z);const[H,O]=$f[k.dir];P.push([z,new j(k.x+H*14,k.y+O*14,k.z+10)])}function R(){p.render(u,f);for(const[k,z]of P){const I=z.clone().project(f);k.style.left=(I.x+1)*50+"%",k.style.top=(1-I.y)*50+"%",k.style.transform="translate(-50%,-50%)"}}m.addEventListener("change",R);const L=new ResizeObserver(()=>{!d.clientWidth||!d.clientHeight||(p.setSize(d.clientWidth,d.clientHeight),f.aspect=d.clientWidth/d.clientHeight,f.updateProjectionMatrix(),R())});return L.observe(d),c.current={ball:M,draw:R,materials:w,frame:0},()=>{L.disconnect(),m.dispose(),p.dispose(),b.dispose(),w.forEach(k=>k.dispose()),M.material.dispose(),M.geometry.dispose(),d.replaceChildren()}},[t]),ge.useEffect(()=>{const d=c.current;d.frame=0,d.materials.forEach((f,p)=>f.emissive.setHex(p===o?12131356:0));const u=t.sockets.filter(f=>f.role==="in")[e];n!=null&&n.length?d.ball.position.fromArray(n):d.ball.position.set(u.x,u.y,u.z+Kf/2),d.draw()},[n,t,s,e,o]),ge.useEffect(()=>{if(!i||!(n!=null&&n.length))return;const d=c.current;let u=performance.now(),f;function p(m){d.frame+=Math.min(.08,(m-u)/1e3)*r/bA,u=m;const v=Math.min(Math.floor(d.frame),n.length/3-1);d.ball.position.fromArray(n,v*3),d.draw(),v*3+3<n.length?f=requestAnimationFrame(p):a()}return f=requestAnimationFrame(p),()=>cancelAnimationFrame(f)},[i,r,n,s,t,a]),E.jsx("div",{ref:l,className:"relative overflow-hidden rounded-xl w-full",style:{height:"clamp(280px,44vh,540px)"}})}const AA={start:{name:"Startstück",size:"2×2",blk:[0,0,2,2],exit:[2,0,0],drop:0,len:0,path:[{line:[[1,1],[2,.5]]}]},end:{name:"Zielstück",size:"2×2",blk:[0,0,2,2],exit:null,drop:0,len:1,path:[{line:[[0,.5],[1,1]]}]},s2:{name:"Kurze Bahn",size:"2×2",inv:"s2",w:1.2,blk:[0,0,2,2],exit:[2,0,0],drop:0,len:2,path:[{line:[[0,.5],[2,.5]]}]},s4:{name:"Mittlere Bahn",size:"4×2",inv:"s4",w:1.5,blk:[0,0,4,2],exit:[4,0,0],drop:0,len:4,tun:1,path:[{line:[[0,.5],[4,.5]]}]},s8:{name:"Lange Bahn",size:"8×2",inv:"s8",w:1.3,blk:[0,0,8,2],exit:[8,0,0],drop:0,len:8,tun:1,path:[{line:[[0,.5],[8,.5]]}]},c2r:{name:"Kurve",size:"2×2",inv:"c2",w:2.4,blk:[0,0,2,2],exit:[1,2,1],drop:0,len:2.2,path:[{arc:{c:[0,1],r:.5,a0:270,a1:360}},{line:[[.5,1],[.5,2]]}]},c2l:{name:"Kurve",size:"2×2",inv:"c2",w:2.4,blk:[0,-1,2,2],exit:[1,-1,3],drop:0,len:2.2,path:[{line:[[0,.5],[1,.5]]},{arc:{c:[1,0],r:.5,a0:90,a1:0}},{line:[[1.5,0],[1.5,-1]]}]},c4r:{name:"Große Kurve",size:"4×4",inv:"c4",w:2.8,blk:[0,0,4,4],exit:[3,4,1],drop:0,len:4.5,path:[{line:[[0,.5],[.5,.5]]},{arc:{c:[.5,2.5],r:2,a0:270,a1:360}},{line:[[2.5,2.5],[2.5,4]]}]},c4l:{name:"Große Kurve",size:"4×4",inv:"c4",w:2.8,blk:[0,-3,4,4],exit:[3,-3,3],drop:0,len:4.5,path:[{line:[[0,.5],[1.5,.5]]},{arc:{c:[1.5,-1.5],r:2,a0:90,a1:0}},{line:[[3.5,-1.5],[3.5,-3]]}]},w6:{name:"Kehre",size:"6×6",inv:"w6",w:2,blk:[0,0,6,6],exit:[0,6,2],drop:0,len:9,path:[{line:[[0,.5],[3,.5]]},{arc:{c:[3,3],r:2.5,a0:270,a1:450}},{line:[[3,5.5],[0,5.5]]}]},x2:{name:"Kreuzung",size:"2×2",inv:"x2",w:1.6,blk:[0,0,2,2],exit:[2,0,0],drop:0,len:2,cross:1,path:[{line:[[0,.5],[2,.5]]}]},r2:{name:"Kurze Rutsche",size:"2×2",inv:"r2",w:1.8,blk:[0,0,2,2],exit:[2,0,0],drop:1,len:2,path:[{line:[[0,.5],[2,.5]]}]},r4:{name:"Mittlere Rutsche",size:"4×2",inv:"r4",w:2.4,blk:[0,0,4,2],exit:[4,0,0],drop:1,len:4,tun:1,path:[{line:[[0,.5],[4,.5]]}]},r8:{name:"Lange Rutsche",size:"8×2",inv:"r8",w:2.2,blk:[0,0,8,2],exit:[8,0,0],drop:1,len:8,tun:1,path:[{line:[[0,.5],[8,.5]]}]},cr4r:{name:"Kurvenrutsche",size:"4×4",inv:"cr4",w:2.6,blk:[0,0,4,4],exit:[3,4,1],drop:1,len:4.5,path:[{line:[[0,.5],[.5,.5]]},{arc:{c:[.5,2.5],r:2,a0:270,a1:360}},{line:[[2.5,2.5],[2.5,4]]}]},cr4l:{name:"Kurvenrutsche",size:"4×4",inv:"cr4",w:2.6,blk:[0,-3,4,4],exit:[3,-3,3],drop:1,len:4.5,path:[{line:[[0,.5],[1.5,.5]]},{arc:{c:[1.5,-1.5],r:2,a0:90,a1:0}},{line:[[3.5,-1.5],[3.5,-3]]}]},wr6:{name:"Wenderutsche",size:"6×6",inv:"wr6",w:2,blk:[0,0,6,6],exit:[0,6,2],drop:1,len:9,path:[{line:[[0,.5],[3,.5]]},{arc:{c:[3,3],r:2.5,a0:270,a1:450}},{line:[[3,5.5],[0,5.5]]}]}},RA={s2:"#F5C400",s4:"#F5C400",s8:"#F5C400",c2r:"#E30613",c2l:"#E30613",c4r:"#E30613",c4l:"#E30613",w6:"#0061A8",x2:"#F5C400",r2:"#008D36",r4:"#008D36",r8:"#008D36",cr4r:"#0061A8",cr4l:"#0061A8",wr6:"#008D36",start:"#90A4AE",end:"#90A4AE"},CA={klein:{label:"Klein",emoji:"🐭",level:3,target:16,grid:14},mittel:{label:"Mittel",emoji:"🦊",level:5,target:30,grid:22},gross:{label:"Groß",emoji:"🐲",level:7,target:48,grid:30}},PA={gemischt:"Gemischt",kurvenreich:"Kurvenreich",rasant:"Rasant"},NA={mini45:{label:"Baukasten mini (45 Teile)",desc:"45 Teile: 21 Bahnelemente, 21 Bausteine, 1 Grundplatte, 2 Kugeln",inv:{s2:2,s4:2,s8:0,c2:6,c4:2,w6:0,x2:0,r2:3,r4:2,r8:0,cr4:0,wr6:0,tunnel:2,terminal:2,bricks:21,kugeln:2}},basis123:{label:"Baukasten basis (123 Teile)",desc:"123 Teile: 50 Bahnelemente, 67 Bausteine, 2 Grundplatten, 4 Kugeln",inv:{s2:8,s4:2,s8:3,c2:6,c4:7,w6:5,x2:1,r2:3,r4:8,r8:0,cr4:0,wr6:0,tunnel:4,terminal:3,bricks:67,kugeln:4}},maxi213:{label:"Baukasten maxi (213 Teile)",desc:"213 Teile: 90 Bahnelemente, 118 Bausteine, 1 Grundplatte, 4 Kugeln",inv:{s2:12,s4:8,s8:4,c2:12,c4:8,w6:5,x2:1,r2:4,r4:8,r8:0,cr4:8,wr6:8,tunnel:8,terminal:4,bricks:118,kugeln:4}},mega585:{label:"Baukasten mega (585 Teile)",desc:"585 Teile: 162 Bahnelemente, 377 Bausteine, 18 Sonderbauteile, 2 Grundplatten, 26 Kugeln",inv:{s2:19,s4:14,s8:12,c2:26,c4:13,w6:6,x2:1,r2:17,r4:14,r8:0,cr4:18,wr6:2,tunnel:16,terminal:4,bricks:377,kugeln:26}},bahnelemente55:{label:"55-teiliges Bahnelemente Set",desc:"55 Teile: 51 Bahnelemente, 4 Kugeln (ohne Bausteine und Grundplatte)",inv:{s2:8,s4:2,s8:4,c2:6,c4:8,w6:5,x2:1,r2:2,r4:8,r8:0,cr4:0,wr6:0,tunnel:4,terminal:3,bricks:0,kugeln:4}},bahnelemente128:{label:"128-teiliges Bahnelemente Set",desc:"128 Teile: 124 Bahnelemente, 4 Kugeln (ohne Bausteine und Grundplatte)",inv:{s2:12,s4:8,s8:8,c2:16,c4:12,w6:8,x2:2,r2:10,r4:12,r8:0,cr4:16,wr6:8,tunnel:8,terminal:4,bricks:0,kugeln:4}},"xxl-sammlung":{label:"Sammlung XXL (4× mega + 2× Bahnelemente 128)",desc:"Empfehlung für die Riesigen Bahnen: 4× Baukasten mega und 2× Bahnelemente-Set 128 = 792 Bahnelemente, rund 3200 Bausteine für die hohen Stütztürme, 24 Start-/Zielstücke, 80 Tunneldächer, 112 Kugeln. Kein offizielles Set, sondern die Sammlung, für die die Riesigen Bahnen gerechnet sind. Für die Grundfläche (bis 56 x 6 Noppen) braucht ihr mehrere große Grundplatten (24 x 24 Noppen) nebeneinander – Grundplatten sind in keinem Set enthalten.",official:!1,inv:{s2:100,s4:72,s8:64,c2:136,c4:76,w6:40,x2:8,r2:88,r4:80,r8:0,cr4:104,wr6:24,tunnel:80,terminal:24,bricks:3200,kugeln:112}}},DA=[{inv:"s2",name:"Kurze Bahn",size:"2×2",color:"#F5C400"},{inv:"s4",name:"Mittlere Bahn",size:"4×2",color:"#F5C400"},{inv:"s8",name:"Lange Bahn",size:"8×2",color:"#F5C400"},{inv:"c2",name:"Kurve",size:"2×2",color:"#E30613"},{inv:"c4",name:"Große Kurve",size:"4×4",color:"#E30613"},{inv:"w6",name:"Kehre (180°)",size:"6×6",color:"#0061A8"},{inv:"x2",name:"Kreuzung",size:"2×2",color:"#F5C400"},{inv:"r2",name:"Kurze Rutsche",size:"2×2",color:"#008D36"},{inv:"r4",name:"Mittlere Rutsche",size:"4×2",color:"#008D36"},{inv:"r8",name:"Lange Rutsche",size:"8×2",color:"#008D36"},{inv:"cr4",name:"Kurvenrutsche",size:"4×4",color:"#0061A8"},{inv:"wr6",name:"Wenderutsche (180°)",size:"6×6",color:"#008D36"},{inv:"tunnel",name:"Tunneldach",size:"3×2",color:"#607D8B"},{inv:"terminal",name:"Start-/Zielstück",size:"2×2",color:"#90A4AE"},{inv:"bricks",name:"Bausteine (für Stütztürme)",size:"-",color:"#F4F4F0"},{inv:"kugeln",name:"Kugeln",size:"-",color:"#CFD8DC"}],zn={pieces:AA,colors:RA,sizes:CA,styles:PA,presets:NA,partRows:DA},Jg=Object.fromEntries(["s2","s4","s8","r2","r4","r8","c2r","c2l","c4r","c4l","cr4r","cr4l","w6","wr6","tunnel","x2"].map(t=>{const e=zn.pieces[t];return[t,e?e.name+" "+e.size+(t.endsWith("l")?" links":t.endsWith("r")?" rechts":""):"Gerade mit Tunneldach"]}));function Cv(t,e=t==="tunnel",n){const i=n||zn.pieces[t==="tunnel"?"s4":t],r=i.blk[2]*ft,s=i.drop*as,a=t.startsWith("c"),o=t.endsWith("l"),l=t==="w6"||t==="wr6",c=a||l?r:32,d=[],u=[],f=(m,v,g,h,x)=>u.push({x:m,y:v,z:g,dir:h,role:x}),p=(m,v,g,h)=>d.push(...m,...v,...g,...m,...g,...h);if(t==="x2"){const m=(v,g)=>{const h=Math.min(Math.abs(v-16),Math.abs(g-16),Ya);return[v,g,In+Ya-Math.sqrt(Ya**2-h**2)]};for(let v=0;v<32;v++)for(let g=0;g<32;g++)p(m(v,g),m(v+1,g),m(v+1,g+1),m(v,g+1));f(0,16,In,2,"in"),f(32,16,In,0,"out"),f(16,0,In,3,"out"),f(16,32,In,1,"out")}else{let S=function(y,b,w,_){let M=y.map(x(b));for(let P=1;P<=_;P++){const C=y.map(x(b+(w-b)*P/_));for(let D=0;D<M.length;D++){const R=(D+1)%M.length;p(M[D],M[R],C[R],C[D])}M=C}};const m=a?Math.PI/2:l?Math.PI:0,v=l?r/2-16:r-16,g=l?r/2:0,h=m?g*2+v*m:r,x=y=>{const b=y*h,w=Math.min(m,Math.max(0,(b-g)/v)),_=m?Math.min(b,g)+v*Math.sin(w)-Math.max(0,b-g-v*m):b,M=16+v*(1-Math.cos(w)),P=o?-1:1,C=In+s*(1-y*y*(3-2*y));return([D,R])=>[_-D*Math.sin(w),(o?c-M:M)+P*D*Math.cos(w),C+R]};if(S(Av(),0,1,Math.ceil(h/1.5)),e){const y=[[-16,32],[16,32],[16,13]];for(let b=0;b<=24;b++)y.push([14*Math.cos(b*Math.PI/24),13+14*Math.sin(b*Math.PI/24)]);y.push([-16,13]),S(y,.5-24/h,.5+24/h,32)}f(...x(0)([0,0]),2,"in"),f(...x(1)([0,0]),l?2:a?o?3:1:0,"out")}return{mesh:new Float32Array(d),dims:[r,c,e?38+s:as+s],sockets:u}}const ws=[.2,.35,.5,.65,.8];function LA(t){var g;const[e,n,i,r]=t.bbox,s=[],a=[],o=[],l=[],c=[];let d=0,u=0,f;for(const[h,x]of t.pieces.entries()){const S=x.def,y=S.shape==="network",b=y?0:(x.level-x.drop)*as,[w,_]=$f[x.dir],M=(I,H,O)=>({x:(I[0]-e)*ft,y:(I[1]-n)*ft,z:O,dir:H,index:h});if(y)f=h;else{const I=M(x.entry,x.dir,x.level*as+In);if(c[h]=I,x.k==="start"||x.inlet){const H=x.inlet?0:14;o.push({...I,x:I.x+w*H,y:I.y+_*H,role:"in",dir:(x.dir+2)%4})}x.k==="end"&&l.push({...I,x:I.x+w*16,y:I.y+_*16,role:"out"}),x.inlet&&(c[h]=M(x.exitPt,x.dir,b+In))}let P,C,D,R=x.dir;if(S.offset){if(!((g=S.mesh)!=null&&g.length))throw Error("Druckmodell fehlt. Bitte erneut importieren.");P=S.mesh,R=(R-(S.forward||0)+4)%4,C=(x.ox-e+w*S.offset[0]-_*S.offset[1])*ft,D=(x.oy-n+_*S.offset[0]+w*S.offset[1])*ft}else{const I=S.shape||x.k,H=Cv(I,!!x.tunnel,S);P=H.mesh,C=(x.entry[0]-e)*ft+_*H.sockets[0].y,D=(x.entry[1]-n)*ft-w*H.sockets[0].y}const[L,k]=$f[R],z=new Float32Array(P.length);for(let I=0;I<P.length;I+=3)z[I]=C+L*P[I]-k*P[I+1],z[I+1]=D+k*P[I]+L*P[I+1],z[I+2]=b+P[I+2],u=Math.max(u,z[I+2]);s.push({start:d/3,count:z.length/3,color:S.color||zn.colors[x.k]||"#64748b",name:S.name}),a.push(z),d+=z.length}const p=new Float32Array(d);let m=0;for(const h of a)p.set(h,m),m+=h.length;const v=o.map((h,x)=>l.flatMap((S,y)=>t.network?t.network.edges.some(b=>b.inlet===x+1&&b.outlet===y+1)?[{goal:y,gates:[{...c[h.index],index:f},...c.filter((b,w)=>t.pieces[w].outlet===y+1)]}]:[]:[{goal:y,gates:c.slice(1)}]));return{mesh:p,dims:[i*ft,r*ft,u],groups:s,sockets:[...o,...l],routes:v}}const IA={lost:"Bahn verlassen",timeout:"Nach 20 s noch unterwegs",stuck:"Stecken geblieben",blocked:"Start blockiert",offroute:"Übergang verpasst"},Ts="rounded-full font-bold text-sm px-4 py-2 disabled:opacity-50 bg-slate-100 hover:bg-slate-200",UA=Ts+" !bg-sky-700 text-white hover:!bg-sky-800",Qu=t=>t.toFixed(2).replace(".",",")+" m/s",e0=t=>t.status==="exit"?"Ziel "+(t.outlet+1):IA[t.status];function FA({plan:t,seed:e}){const[n,i]=ge.useState(null);return ge.useEffect(()=>{try{i({plan:t,model:LA(t)})}catch(r){i({plan:t,error:r.message})}},[t]),(n==null?void 0:n.plan)!==t?E.jsx("p",{children:"Baue das Physikmodell …"}):n.error?E.jsx("p",{role:"alert",children:n.error}):E.jsx(OA,{model:n.model,name:t.name,seed:e})}function OA({model:t,name:e,seed:n}){const i=ge.useRef(),[r,s]=ge.useState(""),[a,o]=ge.useState(0),[l,c]=ge.useState(!1),[d,u]=ge.useState(0),[f,p]=ge.useState(.35),[m,v]=ge.useState([]),[g,h]=ge.useState(0),[x,S]=ge.useState(!1),[y,b]=ge.useState(1),[w,_]=ge.useState(0),M=t.routes.map((I,H)=>H),P=m[g],C=m.filter(I=>I.status==="exit").length;ge.useEffect(()=>()=>{var I;return(I=i.current)==null?void 0:I.terminate()},[]);function D(){var I;(I=i.current)==null||I.terminate(),i.current=null,c(!1)}function R(I){h(I),_(H=>H+1),S(!0)}function L(I){const H=I?M.flatMap(W=>ws.map(q=>({inlet:W,speed:q}))):[{inlet:d,speed:f}];s(""),v([]),h(0),S(!1),o(H.length),c(!0);const O=i.current=new Worker(new URL("/marvelous-marbles/assets/physics.worker-CeFVCmp-.js",import.meta.url),{type:"module"});function B(W){D(),s(W)}O.onerror=()=>B("Die Simulation konnte nicht ausgeführt werden."),O.onmessage=({data:W})=>{if(i.current===O){if(W.type==="error")return B(W.message);W.type==="shot"&&(v(q=>[...q,W.result]),I||R(0)),H.length?O.postMessage({type:"shot",...H.shift()}):D()}},O.postMessage({type:"init",model:t})}const k=m.filter(I=>I.status==="timeout").length,z=(P==null?void 0:P.last)??t.sockets[(P==null?void 0:P.inlet)??d].index;return E.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-4",children:[E.jsxs("h2",{className:"text-xl font-extrabold",children:["Bahnprüfung · ",e," ",E.jsxs("small",{className:"text-slate-500",children:["#",n]})]}),E.jsxs("div",{className:"flex flex-wrap gap-3 items-center text-sm",children:[E.jsxs("label",{children:["Start ",E.jsx("select",{className:"rounded border p-2",value:d,disabled:l,onChange:I=>u(+I.target.value),children:M.map(I=>E.jsxs("option",{value:I,children:["S",I+1]},I))})]}),E.jsxs("label",{children:["Tempo ",E.jsx("select",{className:"rounded border p-2",value:f,disabled:l,onChange:I=>p(+I.target.value),children:ws.map(I=>E.jsx("option",{value:I,children:Qu(I)},I))})]}),E.jsx("button",{className:Ts,disabled:l,onClick:()=>L(!1),children:"Einzellauf"}),l?E.jsx("button",{className:Ts,onClick:D,children:"Abbrechen"}):E.jsxs("button",{className:UA,onClick:()=>L(!0),children:["Alle Starts prüfen · ",M.length*ws.length," Läufe"]})]}),E.jsx("p",{className:"text-sm text-slate-600",children:"Die Testreihe prüft je Start fünf Anschubgeschwindigkeiten. Ein Lauf zählt, wenn die Kugel alle Übergänge eines Wegs der Reihe nach passiert und die Zielmitte erreicht."}),r&&E.jsx("p",{role:"alert",children:r}),a>0&&E.jsxs("div",{className:"rounded-xl p-3 "+(C===a?"bg-emerald-50":l?"bg-sky-50":"bg-amber-50"),"aria-live":"polite",children:[E.jsxs("b",{children:[l?"Prüfung läuft":m.length<a?"Unvollständig":C===a?"Alle Läufe im Ziel":k+C===m.length?"Ausgang offen":"Prüfung mit Ausfällen"," · ",m.length," von ",a," berechnet"]}),l&&E.jsx("progress",{className:"block w-full my-2",value:m.length,max:a}),m.length>0&&E.jsxs("div",{children:[C," von ",m.length," im Ziel (",Math.round(100*C/m.length)," %) · ",k," offen · ",m.length-k-C," fehlgeschlagen · Erreichte Ziele ",new Set(m.filter(I=>I.status==="exit").map(I=>I.outlet)).size," von ",t.sockets.length-M.length]})]}),E.jsx(Rv,{model:t,inlet:(P==null?void 0:P.inlet)??d,trace:P==null?void 0:P.trace,playing:x,rate:y,reset:w,failed:P&&P.status!=="exit"?z:null,onFinish:()=>S(!1)}),P&&E.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-sm",children:[E.jsxs("b",{children:["S",P.inlet+1," · ",Qu(P.speed)," · ",e0(P)," · ",P.duration.toFixed(2)," s"]}),P.status!=="exit"&&E.jsxs("span",{className:"text-red-700",children:["Zuletzt erreicht · Teil ",z+1," (",t.groups[z].name,")"]}),!!P.trace.length&&E.jsxs(E.Fragment,{children:[E.jsx("button",{className:Ts,onClick:()=>R(g),children:"Von vorn"}),E.jsx("button",{className:Ts,onClick:()=>S(!x),children:x?"Pause":"Abspielen"}),E.jsx("button",{className:Ts,onClick:()=>b(y===1?.25:1),children:y===1?"Zeitlupe":"Normaltempo"})]})]}),m.length>0&&E.jsxs("div",{className:"overflow-auto",children:[E.jsx("h3",{className:"font-bold mb-2",children:"Lauf zur Wiedergabe auswählen"}),E.jsxs("table",{className:"text-sm w-full",children:[E.jsx("thead",{children:E.jsxs("tr",{children:[E.jsx("th",{children:"Start"}),(a===1?[m[0].speed]:ws).map(I=>E.jsx("th",{children:Qu(I)},I))]})}),E.jsx("tbody",{children:(a===1?[m[0].inlet]:M).map(I=>E.jsxs("tr",{children:[E.jsxs("th",{children:["S",I+1]}),(a===1?[0]:ws.map((H,O)=>I*ws.length+O)).map(H=>{const O=m[H];return E.jsx("td",{className:"text-center p-1",children:O?E.jsx("button",{onClick:()=>R(H),className:"w-full rounded-lg p-2 "+(O.status==="exit"?"bg-emerald-100 text-emerald-900":"bg-amber-100 text-amber-900")+(g===H?" ring-2 ring-slate-700":""),children:e0(O)}):"–"},H)})]},I))})]})]}),E.jsx("p",{className:"text-xs text-slate-500",children:"Modelltest mit einer 24,5-mm-Kugel. Standardrinnen, Start und Ziel sind angenähert. Importierte Modelle mit erkannten Anschlüssen verwenden die Druckgeometrie. Stütztürme, Drucktoleranzen und die Rückhaltung im Ziel werden nicht geprüft. Ein Zeitlimit lässt den Ausgang offen."})]})}function kA(t,e,n,i){const r=e*8,s=n*8,a=Array.from({length:r*s},()=>[]),o=(e*16-i[0])/2,l=(n*16-i[1])/2;let c=25e6;for(let d=0;d<t.length;d+=9){const u=t[d]+o,f=t[d+1]+l,p=t[d+2],m=t[d+3]-t[d],v=t[d+4]-t[d+1],g=t[d+6]-t[d],h=t[d+7]-t[d+1],x=m*h-v*g;if(Math.abs(x)<1e-8)continue;const S=Math.max(0,Math.ceil((u+Math.min(0,m,g)-1)/2)),y=Math.min(r-1,(u+Math.max(0,m,g)-1)/2),b=Math.max(0,Math.ceil((f+Math.min(0,v,h)-1)/2)),w=Math.min(s-1,(f+Math.max(0,v,h)-1)/2);if(c-=Math.max(0,Math.floor(w)-b+1)*Math.max(0,Math.floor(y)-S+1),c<0)throw Error("Zu viele überlagerte Dreiecke für die lokale Auswertung.");for(let _=b;_<=w;_++)for(let M=S;M<=y;M++){const P=M*2+1-u,C=_*2+1-f,D=(P*h-C*g)/x,R=(C*m-P*v)/x;D>=-1e-6&&R>=-1e-6&&D+R<=1.000001&&a[_*r+M].push(p+D*(t[d+5]-p)+R*(t[d+8]-p))}}for(const d of a){d.sort((f,p)=>f-p);let u=0;for(const f of d)(!u||f-d[u-1]>.01)&&(d[u++]=f);if(d.length=u,u>100)throw Error("Zu viele Schichten im Modell.")}return(d,u)=>d>=0&&u>=0&&d<e*16&&u<n*16?a[Math.floor(u/2)*r+Math.floor(d/2)]:[]}const zs=[[1,0],[0,1],[-1,0],[0,-1]],yo=([t,e],n,i)=>[t+zs[n][0]*i,e+zs[n][1]*i],Yf=19.2,$r=11.5;function BA(t,e,n){const i=[];for(let r=0;r<4;r++){const s=r%2?e:n,a=r%2?n:e;for(let o=1;o<s;o++)for(let l=0;l<a/2;l++){const c=[[e-l,o],[o,n-l],[l,o],[o,l]][r],d=(f,p=0)=>t(...yo(yo(c.map(m=>16*m),r,-f),(r+1)%4,p)),u=d(3);for(let f=u.length-1;f>=0;f--){const p=u[f],m=Math.max(0,Math.round((p-6)/Yf));if(u[f+1]-p<2*$r||Math.abs(p-6-m*Yf)>7||![3,7].every(g=>{const h=d(g).find(x=>Math.abs(x-p)<4);return h!==void 0&&[-12,12].every(x=>d(g,x).some(S=>S>h+1.6&&S<h+20))}))continue;let v=!0;for(let g=-1;g>=-16*l;g-=2)for(const h of[-11,0,11])d(g,h).some(x=>x>p-4&&x<p+21)&&(v=!1);v&&!i.some(g=>g.dir===r&&g.level===m&&g.xy[r%2?0:1]===o)&&i.push({xy:c,dir:r,level:m,z:p})}}}return i}function zA(t,e,n){const i=e*8,r=n*8,s=[];for(let a=-5;a<=5;a++)for(let o=-5;o<=5;o++){const l=$r**2-4*(a*a+o*o);l>0&&s.push([2*a,2*o,Math.sqrt(l)])}return Array.from({length:i*r},(a,o)=>{const l=o%i*2+1,c=Math.floor(o/i)*2+1,d=t(l,c);if(!d.length)return[];const u=[];for(const[m,v,g]of s){const h=t(l+m,c+v);for(let x=0;x<h.length;x++)u.push([h[x]-g,h[x]+g])}u.sort((m,v)=>m[0]-v[0]);const f=[];let p=-1/0;for(const[m,v]of u)m>p+.3&&p>=$r&&d.some(g=>g<=p-$r+.1&&g>=p-34)&&f.push({x:l,y:c,i:o,top:p,ceiling:m}),p=Math.max(p,v);return f.push({x:l,y:c,i:o,top:p,ceiling:1/0}),f})}function HA(t,e,n,i){function r(l){const[c,d]=yo(l.xy.map(f=>f*16),l.dir,-3),u=[];for(const f of[-1,1])for(const p of[-1,1]){const m=t[Math.floor((d+p)/2)*e+Math.floor((c+f)/2)];for(const v of m||[])Math.abs(v.top-l.z-$r)<5&&u.push(v)}return u}const s=r(n),a=new Map(s.map(l=>[l,null])),o=new Map(s.map(l=>[l,l.top]));for(let l=0;l<s.length;l++){const c=s[l];for(const d of[1,-1,e,-e,e+1,e-1,1-e,-1-e])for(const u of t[c.i+d]||[])a.has(u)||Math.abs(c.x-u.x)>2||u.top>c.top+1.15||u.top>o.get(c)+3.5||u.top>n.z+$r+3.2||c.top>u.ceiling+1||c.top-u.top>2*$r||(o.set(u,Math.min(o.get(c),u.top)),a.set(u,c),s.push(u))}return i.flatMap(l=>{let c=r(l).find(u=>a.has(u));if(!c)return[];const d=[];for(;c;)d.push([c.x/16,c.y/16,Math.round(c.top*10)/10]),c=a.get(c);return[{from:n.id,to:l.id,path:d.reverse()}]})}function GA(t,e){const[n,i]=e.map(u=>Math.round(u/16));if(n<2||i<2||n>24||i>24||Math.abs(n*16-e[0])>2||Math.abs(i*16-e[1])>2)return null;const r=kA(t,n,i,e),s=BA(r,n,i).map((u,f)=>({...u,id:f}));if(s.length<2||s.length>32)return{w:n,h:i,ports:[],routes:[]};const a=zA(r,n,i),o=s.flatMap(u=>HA(a,n*8,u,s.filter(f=>f!==u&&f.level<=u.level))),l=new Set(o.flatMap(u=>[u.from,u.to]));if(!l.size)return{w:n,h:i,ports:[],routes:[]};const c=s.filter(u=>l.has(u.id)),d=new Map(c.map((u,f)=>[u.id,f]));return{w:n,h:i,ports:c.map((u,f)=>({...u,id:f})),routes:o.map(u=>({...u,from:d.get(u.from),to:d.get(u.to)}))}}function mp(t,e=GA(t.mesh,t.dims)){const n={...t,analysis:2,shape:"network",pending:!0,graph:e};if(!e)return n;const{ports:i,routes:r}=e,s=r.filter(c=>i[c.from].level>i[c.to].level),a=i.filter(c=>r.some(d=>d.from===c.id)).sort((c,d)=>(c.dir+2)%4-(d.dir+2)%4)[0],o=s.length?s:r.filter(c=>c.from===(a==null?void 0:a.id)),l=i.map(c=>({...c,role:o.some(d=>d.from===c.id)?"in":o.some(d=>d.to===c.id)?"out":"off"}));return Pv(n,l,!1)}function Pv(t,e,n=!0){const i=e.filter(M=>M.role==="in"),r=e.filter(M=>M.role==="out"),s=t.graph.routes.filter(M=>{var P,C;return((P=e[M.from])==null?void 0:P.role)==="in"&&((C=e[M.to])==null?void 0:C.role)==="out"}),a=!i.length||!r.length||i.some(M=>!s.some(P=>P.from===M.id))||r.some(M=>!s.some(P=>P.to===M.id)),o=a?0:Math.max(...i.map(M=>M.level))-Math.min(...r.map(M=>M.level)),l={...t.graph,ports:e},c={...t,channel:void 0,manual:n,graph:l,drop:o,pending:a,shape:"network",length:l.w,extra:0};if(a||i.length!==1||r.length!==1||r[0].level!==0)return c;const[d]=i,[u]=r,f=M=>M.xy[M.dir%2]===[l.w,l.h,0,0][M.dir];if(!f(d)||!f(u))return c;const p=(d.dir+2)%4,m=([M,P])=>{const C=M-d.xy[0],D=P-d.xy[1];return[C*zs[p][0]+D*zs[p][1],1-C*zs[p][1]+D*zs[p][0]]},v=[[0,0],[l.w,l.h]].map(m),g=[0,1].map(M=>Math.min(...v.map(P=>P[M])));g.push(...p%2?[l.h,l.w]:[l.w,l.h]);const h=(u.dir-p+4)%4,x=m(u.xy),S=[...yo(x,(h+3)%4,1),h],y=[[0,.5],...s[0].path.filter((M,P)=>P%3===1).map(M=>m(M)),yo(x,(h+3)%4,.5)],b=y.slice(1).map((M,P)=>({line:[y[P],M]})),w=b.reduce((M,{line:[P,C]})=>M+Math.hypot(C[0]-P[0],C[1]-P[1]),0),_=h===0&&x[1]===1&&g[3]===2?"straight":"channel";return{...c,shape:_,length:g[2],extra:Math.max(0,Math.ceil((t.dims[2]-4)/Yf)-1-o),channel:{blk:g,exit:S,path:b,len:w,forward:p,offset:m([(l.w-t.dims[0]/16)/2,(l.h-t.dims[1]/16)/2])}}}class VA extends dp{constructor(e){super(e)}load(e,n,i,r){const s=this,a=new l1(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{n(s.parse(o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},i,r)}parse(e){function n(c){const d=new DataView(c),u=32/8*3+32/8*3*3+16/8,f=d.getUint32(80,!0);if(80+32/8+f*u===d.byteLength)return!0;const m=[115,111,108,105,100];for(let v=0;v<5;v++)if(i(m,d,v))return!1;return!0}function i(c,d,u){for(let f=0,p=c.length;f<p;f++)if(c[f]!==d.getUint8(u+f))return!1;return!0}function r(c){const d=new DataView(c),u=d.getUint32(80,!0);let f,p,m,v=!1,g,h,x,S,y;for(let D=0;D<=70;D++)d.getUint32(D,!1)==1129270351&&d.getUint8(D+4)==82&&d.getUint8(D+5)==61&&(v=!0,g=new Float32Array(u*3*3),h=d.getUint8(D+6)/255,x=d.getUint8(D+7)/255,S=d.getUint8(D+8)/255,y=d.getUint8(D+9)/255);const b=84,w=12*4+2,_=new ln,M=new Float32Array(u*3*3),P=new Float32Array(u*3*3),C=new Ke;for(let D=0;D<u;D++){const R=b+D*w,L=d.getFloat32(R,!0),k=d.getFloat32(R+4,!0),z=d.getFloat32(R+8,!0);if(v){const I=d.getUint16(R+48,!0);I&32768?(f=h,p=x,m=S):(f=(I&31)/31,p=(I>>5&31)/31,m=(I>>10&31)/31)}for(let I=1;I<=3;I++){const H=R+I*12,O=D*3*3+(I-1)*3;M[O]=d.getFloat32(H,!0),M[O+1]=d.getFloat32(H+4,!0),M[O+2]=d.getFloat32(H+8,!0),P[O]=L,P[O+1]=k,P[O+2]=z,v&&(C.setRGB(f,p,m,Mn),g[O]=C.r,g[O+1]=C.g,g[O+2]=C.b)}}return _.setAttribute("position",new Pn(M,3)),_.setAttribute("normal",new Pn(P,3)),v&&(_.setAttribute("color",new Pn(g,3)),_.hasColors=!0,_.alpha=y),_}function s(c){const d=new ln,u=/solid([\s\S]*?)endsolid/g,f=/facet([\s\S]*?)endfacet/g,p=/solid\s(.+)/;let m=0;const v=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+v+v+v,"g"),h=new RegExp("normal"+v+v+v,"g"),x=[],S=[],y=[],b=new j;let w,_=0,M=0,P=0;for(;(w=u.exec(c))!==null;){M=P;const C=w[0],D=(w=p.exec(C))!==null?w[1]:"";for(y.push(D);(w=f.exec(C))!==null;){let k=0,z=0;const I=w[0];for(;(w=h.exec(I))!==null;)b.x=parseFloat(w[1]),b.y=parseFloat(w[2]),b.z=parseFloat(w[3]),z++;for(;(w=g.exec(I))!==null;)x.push(parseFloat(w[1]),parseFloat(w[2]),parseFloat(w[3])),S.push(b.x,b.y,b.z),k++,P++;z!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+m),k!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+m),m++}const R=M,L=P-M;d.userData.groupNames=y,d.addGroup(R,L,_),_++}return d.setAttribute("position",new Lt(x,3)),d.setAttribute("normal",new Lt(S,3)),d}function a(c){return typeof c!="string"?new TextDecoder().decode(c):c}function o(c){if(typeof c=="string"){const d=new Uint8Array(c.length);for(let u=0;u<c.length;u++)d[u]=c.charCodeAt(u)&255;return d.buffer||d}else return c}const l=o(e);return n(l)?r(l):s(a(e))}}async function WA(t){const e=new DataView(t),n=f=>e.getUint16(f,!0),i=f=>e.getUint32(f,!0),r=new TextDecoder;let s=t.byteLength-22;for(;s>=0&&s>=t.byteLength-65557&&i(s)!==101010256;)s--;if(s<0||i(s)!==101010256)throw Error("Kein lesbares 3MF-Archiv.");let a=i(s+16),o=[],l=0;for(let f=0;f<n(s+10);f++){if(i(a)!==33639248)throw Error("Archivverzeichnis nicht lesbar.");let p=r.decode(new Uint8Array(t,a+46,n(a+28))),m=i(a+42),v=n(a+10),g=i(a+20);if(a+=46+n(a+28)+n(a+30)+n(a+32),!/\.model$/i.test(p))continue;const h=m+30+n(m+26)+n(m+28);let x=new Blob([t.slice(h,h+g)]).stream();if(v===8)x=x.pipeThrough(new DecompressionStream("deflate-raw"));else if(v!==0)throw Error("Kompression nicht unterstützt.");let S=x.getReader(),y=[];for(;;){let{value:w,done:_}=await S.read();if(_)break;if(l+=w.length,l>6e7)throw await S.cancel(),Error("3MF größer als 60 MB entpackt.");y.push(w)}let b=await new Blob(y).text();if(/<model\b[^>]*\bunit=["'](?!millimeter)/i.test(b))throw Error("3MF muss Millimeter verwenden.");for(let w of b.matchAll(/\btransform=["']([^"']+)/g))if(w[1].trim().split(/\s+/).map(Number).slice(0,9).join()!=="1,0,0,0,1,0,0,0,1")throw Error("Bitte ohne Drehung oder Skalierung als STL exportieren.");for(let w of b.matchAll(/<mesh\b[^>]*>([\s\S]*?)<\/mesh>/gi))o.push(w[1])}if(o.length!==1)throw Error("Bitte ein einzelnes Netz als STL oder 3MF wählen.");const c=[],d=[];function u(f,p){let m=f.match(new RegExp("\\b"+p+`\\s*=\\s*["']([^"']+)`));return m?Number(m[1]):NaN}for(let f of o[0].matchAll(/<vertex\s[^>]*>/g))for(let p of["x","y","z"])c.push(u(f[0],p));for(let f of o[0].matchAll(/<triangle\s[^>]*>/g)){if(d.length>=54e5)throw Error("Mehr als 600.000 Dreiecke.");for(let p of["v1","v2","v3"]){let m=3*u(f[0],p);d.push(c[m],c[m+1],c[m+2])}}return d}const Nv=2e7,Dv="Die Datei darf höchstens 20 MB groß sein.";async function jA(t){var o,l,c;let e;try{e=new URL(t.trim())}catch{}if((e==null?void 0:e.protocol)!=="https:"||e.username||e.password)throw Error("Bitte einen direkten HTTPS-Link zur Datei einfügen.");const n=await fetch(e,{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(3e4)});if(!n.ok||!n.body||(o=n.headers.get("content-type"))!=null&&o.includes("text/html"))throw Error("Kein direkter Download. Bitte die Datei lokal auswählen.");const i=n.body.getReader(),r=[];let s=0;for(;;){const{value:d,done:u}=await i.read();if(u)break;if(s+=d.byteLength,s>Nv)throw await i.cancel(),Error(Dv);r.push(d)}const a=((c=(l=n.headers.get("content-disposition"))==null?void 0:l.match(/filename="?([^";]+)/i))==null?void 0:c[1])||decodeURIComponent(e.pathname.split("/").pop())||"Druckteil";return new File(r,a)}async function XA(t){if(t.size>Nv)throw Error(Dv);const e=await t.arrayBuffer(),n=new Uint8Array(e,0,Math.min(1,e.byteLength))[0]===80&&new Uint8Array(e)[1]===75;let i;if(n)i=new Float32Array(await WA(e));else{if(e.byteLength<84)throw Error("Keine vollständige STL- oder 3MF-Datei.");i=new VA().parse(e).attributes.position.array}if(!i.length||i.length%9||i.length>54e5||!i.every(Number.isFinite))throw Error("Ungültiges oder zu großes Dreiecksnetz.");const r=[1/0,1/0,1/0],s=[-1/0,-1/0,-1/0];i.forEach((l,c)=>{r[c%3]=Math.min(r[c%3],l),s[c%3]=Math.max(s[c%3],l)});const a=s.map((l,c)=>l-r[c]);if(a.some(l=>l<=0))throw Error("Das Modell hat kein Volumen.");i.forEach((l,c)=>{i[c]=l-r[c%3]});const o={id:"print_"+crypto.randomUUID(),name:t.name.replace(/\.(stl|3mf)$/i,"").trim()||"Druckteil",dims:a,mesh:i,pending:!0,shape:null,drop:null,length:null,extra:null};return mp(o)}function KA(t,e){return t.analysis===2?{...t,mesh:e}:!t.pending&&t.shape==="straight"?{...t,mesh:e}:mp({...t,mesh:e})}function Mo(t,e){return new Promise((n,i)=>{const r=indexedDB.open("marbles-prints",1);r.onupgradeneeded=()=>r.result.createObjectStore("meshes"),r.onerror=()=>i(r.error),r.onsuccess=()=>{const s=r.result,a=s.transaction("meshes",e===void 0?"readonly":"readwrite"),o=a.objectStore("meshes"),l=e===void 0?o.get(t):e===null?o.delete(t):o.put(e,t);a.oncomplete=()=>{s.close(),n(l.result)},a.onabort=()=>{s.close(),i(a.error)}}})}const qf={exit:"Auslauf",lost:"Herausgefallen",timeout:"Zeitlimit",stuck:"Stillstand",blocked:"Einlauf blockiert"},Ju="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-sm font-bold disabled:opacity-40",$A="px-4 py-2 rounded-full bg-violet-700 text-white text-sm font-bold disabled:opacity-40",ka=t=>t.toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}),YA=()=>new Worker(new URL("/marvelous-marbles/assets/physics.worker-CeFVCmp-.js",import.meta.url),{type:"module"});function qA({runs:t,entries:e,exits:n}){if(!t.length)return null;const i=t.filter(s=>s.status==="exit"),r=Object.keys(qf).filter(s=>s!=="exit");return E.jsxs("div",{className:"space-y-3",children:[E.jsxs("div",{className:"flex flex-wrap gap-3 text-sm",children:[E.jsxs("strong",{className:"text-green-800",children:[i.length," von ",t.length," am Auslauf"]}),r.map(s=>E.jsxs("span",{children:[qf[s]," ",t.filter(a=>a.status===s).length]},s))]}),E.jsx("div",{className:"overflow-auto",children:E.jsxs("table",{className:"w-full text-sm text-center",children:[E.jsx("thead",{className:"bg-slate-100",children:E.jsxs("tr",{children:[E.jsx("th",{className:"p-2",children:"Start"}),E.jsx("th",{children:"Läufe"}),n.map((s,a)=>E.jsxs("th",{className:"p-2",children:["A",a+1]},a)),E.jsx("th",{children:"Ø Austritt"}),E.jsx("th",{children:"Ø Laufzeit*"})]})}),E.jsx("tbody",{children:e.map((s,a)=>{const o=i.filter(c=>c.inlet===a),l=(c,d)=>o.length?ka(o.reduce((u,f)=>u+f[c],0)/o.length)+d:"–";return E.jsxs("tr",{className:"border-b",children:[E.jsxs("th",{className:"p-2 text-green-800",children:["E",a+1]}),E.jsx("td",{children:t.filter(c=>c.inlet===a).length}),n.map((c,d)=>E.jsx("td",{className:"text-blue-800",children:o.filter(u=>u.outlet===d).length},d)),E.jsx("td",{children:l("final"," m/s")}),E.jsx("td",{children:l("duration"," s")})]},a)})})]})}),E.jsx("p",{className:"text-xs text-slate-500",children:"* Mittelwerte nur für erreichte Ausläufe. Die Tabelle zählt beobachtete Durchläufe. Ein leerer Auslauf kann bei anderen Startbedingungen erreichbar sein."})]})}function ZA({model:t,cacheKey:e,active:n,automatic:i,done:r,halt:s}){const[a,o]=ge.useState(0),[l,c]=ge.useState(.45),[d,u]=ge.useState(.25),[f,p]=ge.useState(!1),[m,v]=ge.useState(0),[g,h]=ge.useState(null),[x,S]=ge.useState(!1),[y,b]=ge.useState([]),[w,_]=ge.useState(!1),[M,P]=ge.useState(!1),[C,D]=ge.useState(""),R=ge.useRef(null),L=ge.useRef(!1),k=t.sockets.filter(q=>q.role==="in"),z=t.sockets.filter(q=>q.role==="out"),I=k.length*100,H=ge.useCallback(()=>{L.current=!0,p(!1)},[]);ge.useEffect(()=>{let q=!0,ee,J=[];function X(re){q&&(D(re),_(!1),S(!1),P(!1),s(),ee==null||ee.terminate())}async function le(){try{J=await Mo(e)||[]}catch{J=[]}if(q){if(b([...J]),J.length===I&&!n){r();return}ee=YA(),R.current=ee,ee.onerror=()=>X("Physik konnte nicht geladen werden. Bitte aktualisiere die Seite."),ee.onmessage=({data:re})=>{q&&(re.type==="ready"&&(P(!0),i&&J.length<I?(ee.postMessage({type:"batch",index:J.length}),_(!0)):i&&r()),re.type==="error"&&X(re.message||"Berechnung fehlgeschlagen."),re.type==="shot"&&(h(re.result),S(!1),L.current=!1,p(re.result.trace.length>0)),re.type==="trial"&&re.index===J.length+1&&(J.push(re.result),b([...J]),J.length%5===0&&Mo(e,[...J]).catch(()=>{q&&D("Ergebnisse konnten nur für diese Sitzung gespeichert werden.")}),J.length===I&&(_(!1),r())))},ee.postMessage({type:"init",model:t})}}return le().catch(re=>X(re.message)),()=>{q=!1,ee==null||ee.terminate()}},[e,t]);function O(){p(!1),S(!0),h(null),R.current.postMessage({type:"shot",inlet:a,speed:l})}function B(){R.current.postMessage({type:w?"pause":"batch",index:y.length}),_(!w),w&&s()}function W(){p(!1),L.current=!1,v(q=>q+1)}return n?E.jsxs(E.Fragment,{children:[E.jsxs("div",{className:"grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]",children:[E.jsxs("div",{children:[E.jsx(Rv,{model:t,inlet:a,trace:g==null?void 0:g.trace,playing:f,rate:d,reset:m,onFinish:H}),E.jsxs("p",{className:"text-xs mt-2 text-slate-500",children:["Ziehen zum Drehen · Scrollen zum Zoomen · ",E.jsx("b",{className:"text-green-800",children:"E Eingang"})," · ",E.jsx("b",{className:"text-blue-800",children:"A Ausgang"})]})]}),E.jsxs("div",{className:"space-y-4 text-sm",children:[E.jsx("h3",{className:"font-bold text-base",children:"Einzelkugel · Ø 24,5 mm"}),E.jsxs("label",{className:"block",children:["Einlauf",E.jsx("select",{className:"w-full p-2 mt-1 border rounded-xl",value:a,disabled:x,onChange:q=>{W(),h(null),o(+q.target.value)},children:k.map((q,ee)=>E.jsxs("option",{value:ee,children:["E",ee+1]},ee))})]}),E.jsxs("label",{className:"block",children:["Starttempo · ",E.jsxs("b",{children:[ka(l)," m/s"]}),E.jsx("input",{className:"block w-full mt-2",type:"range",min:"0",max:"1.5",step:".05",value:l,disabled:x,onChange:q=>{W(),c(+q.target.value),h(null)}})]}),E.jsxs("div",{className:"flex gap-2 flex-wrap",children:[E.jsx("button",{className:$A,disabled:!M||x,onClick:O,children:x?"Berechne …":M?"Kugel starten":"Modell laden …"}),E.jsx("button",{className:Ju,disabled:!(g!=null&&g.trace.length),onClick:()=>{L.current&&W(),p(!f)},children:f?"Pause":L.current?"Wiederholen":"Weiter"}),E.jsx("button",{className:Ju,disabled:!g,onClick:W,children:"Zurücksetzen"})]}),E.jsxs("label",{className:"block",children:["Wiedergabe",E.jsx("select",{className:"ml-2 border p-1 rounded",value:d,onChange:q=>u(+q.target.value),children:[.1,.25,.5,1].map(q=>E.jsxs("option",{value:q,children:[q.toLocaleString("de-DE"),"×"]},q))})]}),g&&E.jsxs("div",{className:"bg-amber-50 rounded-xl p-3 space-y-1",children:[E.jsxs("b",{children:[qf[g.status]," ",g.outlet>=0?"A"+(g.outlet+1):""]}),E.jsxs("p",{children:["Laufzeit ",ka(g.duration)," s"]}),E.jsxs("p",{children:["Spitze ",ka(g.peak)," m/s"]}),g.outlet>=0&&E.jsxs("p",{children:["Austritt ",ka(g.final)," m/s"]})]})]})]}),C&&E.jsx("p",{role:"alert",className:"text-red-700",children:C}),E.jsxs("div",{className:"border-t pt-4 space-y-3",children:[E.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[E.jsxs("h3",{className:"font-bold",children:["Testreihe · ",y.length," / ",I]}),y.length<I?E.jsx("button",{className:Ju,disabled:!M,onClick:B,children:w?"Pausieren":y.length?"Test fortsetzen":"Testreihe starten"}):E.jsx("b",{className:"text-green-800",children:"Abgeschlossen"})]}),E.jsx("progress",{className:"w-full accent-violet-600",value:y.length,max:I}),E.jsx("p",{className:"text-xs text-slate-600",children:"100 Läufe pro Einlauf mit 0,20 bis 1,15 m/s und fünf seitlichen Startpositionen. Nach 6 s endet ein Lauf mit Zeitlimit. Große Dateien können mehrere Minuten benötigen. Ergebnisse bleiben auf diesem Gerät."}),E.jsx(qA,{runs:y,entries:k,exits:z})]})]}):w?E.jsxs("div",{className:"rounded-xl bg-violet-50 p-3 text-sm",children:["Druckteiltest im Hintergrund · ",y.length," / ",I," · ",E.jsx("button",{className:"underline",onClick:B,children:"Pausieren"})]}):null}function QA({parts:t,active:e,selected:n,select:i}){var x;const r=ge.useMemo(()=>t.filter(S=>S.mesh&&!S.pending&&S.graph),[t]),[s,a]=ge.useState([]),[o,l]=ge.useState(!1),c=S=>Qg+"-"+S.id+"-"+S.graph.ports.map(y=>y.role).join(""),d=r.find(S=>!s.includes(c(S))),u=e&&n?n:(d==null?void 0:d.id)||((x=r[0])==null?void 0:x.id)||"r4",f=r.find(S=>S.id===u),p=f||Jg[u]?u:"r4",m=ge.useMemo(()=>f?TA(f):Cv(p),[f,p]),v=f?c(f):Qg+"-"+p,g=!!f&&!o&&!s.includes(v);ge.useEffect(()=>{e&&!n&&i(p)},[e,n,p,i]);const h=E.jsx(ZA,{model:m,active:e,automatic:g,cacheKey:v,halt:()=>l(!0),done:()=>a(S=>S.includes(v)?S:[...S,v])},v);return e?E.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-4",children:[E.jsxs("div",{className:"flex gap-3 items-center justify-between flex-wrap",children:[E.jsx("h2",{className:"text-xl font-bold",children:"Physik · Bauteiltest"}),E.jsxs("select",{"aria-label":"Bauteil testen",value:p,onChange:S=>i(S.target.value),className:"border rounded-xl px-3 py-2 max-w-full",children:[r.length>0&&E.jsx("optgroup",{label:"Druckteile",children:r.map(S=>E.jsx("option",{value:S.id,children:S.name},S.id))}),E.jsx("optgroup",{label:"Standardteile",children:Object.entries(Jg).map(([S,y])=>E.jsx("option",{value:S,children:y},S))})]})]}),E.jsxs("p",{className:"text-sm text-slate-600",children:[f?"Berechnung am vollständigen Druckmodell.":"Standardteil mit angenähertem Rinnenprofil."," Rapier simuliert Schwerkraft, Rotation und Kontakt. Reibung und Material sind Schätzwerte. Prüfe den Lauf am echten Teil."]}),h,t.length>r.length&&E.jsx("p",{className:"text-xs",children:"Für weitere Druckteile werden ein gespeichertes Modell und erkannte Ein- und Ausläufe benötigt."})]}):g?h:null}const t0=[[1,0],[0,1],[-1,0],[0,-1]],Wr=([t,e],n,i)=>[t+t0[n][0]*i,e+t0[n][1]*i];function Lv(t){const{w:e,h:n}=t.graph;return{inv:t.id,name:t.name,color:"#9333ea",size:e+"×"+n,shape:"network",blk:[0,0,e,n],drop:t.drop,len:0,mesh:t.mesh,offset:[(e-t.dims[0]/16)/2,(n-t.dims[1]/16)/2]}}function ed(t,e,n,i,r,s){var g;const a=e.blk[2],o=((g=e.exit)==null?void 0:g[2])||0,l=Wr(n,i,a/2),c=(i+o)%4,d=Wr(l,c,a/2),[u,f]=Wr(n,(i+3)%4,1),p=i%2?2:a,m=i%2?a:2,v=o?[{arc:{c:Wr(n,c,1),r:1,a0:i*90+(o===1?-90:90),a1:i*90}}]:[{line:[n,d]}];return{k:t,def:e,dir:i,ox:u,oy:f,level:r,bx:l[0]-p/2,by:l[1]-m/2,bw:p,bh:m,len:e.len,drop:e.drop,label:s,entry:n,exitPt:d,path:v,next:c}}function n0(t,e,n,i,r,s){const a=M=>({error:M}),o=M=>{var P;return Math.min(e[M]??0,((P=n[M])==null?void 0:P.max)??1/0)},l=M=>{var P;return((P=n[M])==null?void 0:P.min)??0},{w:c,h:d,ports:u,routes:f}=t.graph,p=u.filter(M=>M.role==="in"),m=u.filter(M=>M.role==="out");if(!t.mesh||t.pending)return a("Druckteil noch nicht verfügbar. Bitte den Import prüfen.");for(const[M,P]of Object.entries(n))if(![P.min??0,P.max??0].every(C=>Number.isSafeInteger(C)&&C>=0)||l(M)>o(M))return a("Bitte prüfe Mindestmenge, Höchstmenge und Bestand.");if(o(t.id)<1||o("terminal")<m.length||o("kugeln")<1)return a("Für dieses Teil werden "+m.length+" Ziele und eine Kugel benötigt.");const v=Math.max(i,c+8),g=Math.max(i,d+8),h=Math.floor((v-c)/2),x=Math.floor((g-d)/2),S=Lv(t),y=Math.max(...p.map(M=>M.level))+1,b={k:t.id,def:S,dir:0,ox:h,oy:x,bx:h,by:x,bw:c,bh:d,level:y-1,drop:t.drop,len:0,path:[],label:"Druckteil"},w=M=>[h+M.xy[0],x+M.xy[1]],_=f.filter(M=>u[M.from].role==="in"&&u[M.to].role==="out").map(M=>({...M,inlet:p.findIndex(P=>P.id===M.from)+1,outlet:m.findIndex(P=>P.id===M.to)+1}));for(let M=0;M<160;M++){let L=function(B,W=!1){const{bx:q,by:ee,bw:J,bh:X}=B,le=B.def.inv||"terminal";if((D[le]||0)>=o(le)||q<0||ee<0||q+J>v||ee+X>g)return!1;const re=[];for(let xe=q;xe<q+J;xe++)for(let de=ee;de<ee+X;de++){const Ue=xe+","+de;if(R.has(Ue)||!W&&xe>=h&&xe<h+c&&de>=x&&de<x+d)return!1;re.push(Ue)}return re.forEach(xe=>R.add(xe)),D[le]=(D[le]||0)+1,P.push(B),!0},k=function(B,W,q){const ee=B.map(J=>({k:J,score:s()+((D[r[J].inv]||0)<l(r[J].inv)?2:0)})).sort((J,X)=>X.score-J.score);for(const{k:J}of ee){const X=W(J,r[J]);if(L(X,q))return X}};const P=[],C=[],D={[t.id]:1},R=new Set;let z=!0;for(const[B,W]of m.entries()){let q=w(W),ee=W.dir,J=W.level;const X=Math.max(1,J)+(M>100?0:Math.floor(s()*(i<20?2:4)));for(let le=0;le<X;le++){const re=J?["r2","r4","r8"]:["s2","s4","s8"];le>0&&!J&&re.push("c2l","c2r");const xe=k(re,(de,Ue)=>ed(de,Ue,q,ee,J,"Auslauf "+(B+1)),le===0);if(!xe){z=!1;break}xe.outlet=B+1,J&&C.push({cell:Wr(q,ee,1).map(de=>de-1),h:J,width:2}),q=xe.exitPt,ee=xe.next,J-=xe.drop}if(!z||J||!L(ed("end",r.end,q,ee,0,"Ziel "+(B+1)))){z=!1;break}P.at(-1).outlet=B+1}if(!z)continue;P.push(b);for(const[B,W]of p.entries()){const q=w(W),ee=k(["r2","r4","r8"],(J,X)=>ed(J,X,Wr(q,W.dir,X.len),(W.dir+2)%4,W.level+1,"Einlauf "+(B+1)),!0);if(!ee){z=!1;break}ee.inlet=B+1;for(const J of ee.len===2?[1]:[1,ee.len-1]){const X=Wr(q,W.dir,J);(W.level||J===ee.len-1)&&C.push({cell:X.map(le=>le-1),h:W.level+(J===ee.len-1?1:0),width:2})}}if(!z)continue;let I=0;for(const B of P)B.def.tun&&I<l("tunnel")&&(B.tunnel=!0,I++);const H=C.reduce((B,W)=>B+W.h,0),O={...D,bricks:H,kugeln:1,tunnel:I};if(!Object.keys(n).some(B=>(O[B]||0)<l(B)||(O[B]||0)>o(B)))return{ok:!0,network:{inputs:p.length,outputs:m.length,edges:_},pieces:P,used:D,towers:C,bricks:H,startLevel:y,bbox:[0,0,v,g],name:t.name+" · "+m.length+" Ziele",tun:I,stats:{turns:D.c2||0,slides:P.filter(B=>B!==b&&B.drop).length,crossings:0,trackUsed:P.length-m.length}}}return a("Keine passende Verzweigung gefunden. Prüfe Rutschen, Geraden, Ziele und Pflichtteile oder wähle eine größere Bahn.")}function JA({parts:t,save:e,remove:n,test:i,update:r,simulate:s}){const[a,o]=ge.useState(""),[l,c]=ge.useState(!1),[d,u]=ge.useState("");async function f(p){if(l)return;c(!0);const m=[];for(const v of p)try{const g=await XA(v||await jA(a));await Mo(g.id,g.mesh).catch(()=>{throw Error("Lokaler Speicher nicht verfügbar oder voll.")}),e(g),v||o("")}catch(g){m.push((v?v.name+" – ":"")+(g instanceof TypeError||g.name==="TimeoutError"?"Download oder Import fehlgeschlagen. Bitte die STL- oder 3MF-Datei lokal auswählen.":g.message))}u(m.join(`
`)),c(!1)}return E.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-3 text-sm",children:[E.jsx("h3",{className:"font-bold text-base",children:"Eigene Druckteile"}),E.jsxs("form",{className:"flex flex-wrap gap-2",onSubmit:p=>{p.preventDefault(),f([null])},children:[E.jsx("input",{type:"url","aria-label":"Direkter Dateilink",placeholder:"https://…/teil.3mf",className:"border rounded-xl px-3 py-2 flex-1 min-w-0",value:a,required:!0,disabled:l,onChange:p=>o(p.target.value)}),E.jsx("button",{disabled:l||!a.trim(),className:"rounded-full bg-violet-700 text-white disabled:opacity-50 font-bold px-4 py-2",children:"Link importieren"}),E.jsxs("label",{className:"cursor-pointer rounded-full bg-violet-50 text-violet-800 font-bold px-4 py-2 focus-within:ring",children:["Dateien auswählen",E.jsx("input",{type:"file",accept:".stl,.3mf",multiple:!0,disabled:l,className:"sr-only",onChange:p=>{const m=Array.from(p.target.files);p.target.value="",m.length&&f(m)}})]})]}),E.jsx("p",{className:"text-xs text-slate-500",children:"STL oder 3MF · bis 20 MB je Datei · lokal auf diesem Gerät gespeichert"}),l&&E.jsx("p",{role:"status",children:"Teile werden eingelesen …"}),d&&E.jsx("p",{role:"alert",className:"text-red-700 whitespace-pre-line",children:d}),E.jsx("ul",{className:"divide-y","aria-live":"polite",children:t.map(p=>{var m;return E.jsxs("li",{className:"flex flex-wrap items-center gap-3 py-3",children:[E.jsx("strong",{className:"flex-1 break-all",children:p.name}),p.restoreFailed?E.jsx("span",{children:"Datei fehlt · Bitte neu importieren"}):p.dims&&!p.mesh?E.jsx("span",{children:"Analyse läuft …"}):p.pending?E.jsx("span",{className:"text-amber-800",children:"Anschlüsse unklar"}):E.jsx("button",{className:"rounded-full bg-violet-700 text-white px-3 py-2 font-bold",onClick:()=>i(p.id),children:"Einbauen"}),p.graph&&p.mesh&&!p.pending&&E.jsx("button",{className:"rounded-full bg-sky-100 text-sky-900 px-3 py-2 font-bold",onClick:()=>s(p.id),children:"Physik testen"}),E.jsx("button",{disabled:l,className:"text-slate-600 underline",onClick:()=>{n(p.id),Mo(p.id,null).catch(()=>{})},children:"Entfernen"}),p.mesh&&((m=p.graph)==null?void 0:m.ports.length)>0&&E.jsxs("details",{className:"basis-full text-xs",children:[E.jsx("summary",{className:"cursor-pointer text-violet-800",children:"Anschlüsse prüfen"}),E.jsx("p",{className:"my-2",children:"Draufsicht mit Ursprung links oben. Wähle je Öffnung die Verwendung. Nur geometrisch verbundene Wege sind möglich."}),p.graph.ports.map(v=>E.jsxs("label",{className:"flex justify-between py-1",children:[["Rechts","Unten","Links","Oben"][v.dir]," · ",v.xy.join(" / ")," · Ebene ",v.level,E.jsxs("select",{className:"border rounded p-1",value:v.role||"off",onChange:g=>r(Pv(p,p.graph.ports.map(h=>h.id===v.id?{...h,role:g.target.value}:h))),children:[E.jsx("option",{value:"off",children:"Unbenutzt"}),E.jsx("option",{value:"in",children:"Einlauf"}),E.jsx("option",{value:"out",children:"Auslauf"})]})]},v.id)),E.jsx("button",{className:"text-violet-800 underline",onClick:()=>r(mp(p)),children:"Automatisch erkennen"})]})]},p.id)})}),t.some(p=>p.pending)&&E.jsx("p",{className:"text-xs text-slate-600",children:"Bei diesen Teilen ist der Kugelweg noch unklar. Sie bleiben in der Liste und werden bei der Planung ausgelassen."})]})}const eR={straight:"Gerade",c2l:"Links 2×2",c2r:"Rechts 2×2",c4l:"Links 4×4",c4r:"Rechts 4×4",w6:"Kehre 6×6"};function Iv({id:t,name:e,shape:n,length:i,drop:r,extra:s,mesh:a,channel:o}){if(o)return{...o,inv:t,name:e,color:"#9333ea",shape:n,mesh:a,size:o.blk.slice(2).join("×"),w:1.6,tun:!1,drop:r,extra:s};if(!/^print_[a-z0-9_-]+$/i.test(t)||!e.trim()||!Object.hasOwn(eR,n))throw Error("Druckteil braucht eine Kennung, einen Namen und eine gültige Form.");const l=(d,u,f)=>Number.isInteger(d)&&d>=u&&d<=f;if(!l(i,2,24)||!l(r,0,3)||!l(s,0,6))throw Error("Länge 2–24 Noppen, Gefälle 0–3 und Freiraum 0–6 Ebenen wählen.");const c=n==="straight"?{blk:[0,0,i,2],exit:[i,0,0],len:i,path:[{line:[[0,.5],[i,.5]]}]}:zn.pieces[n];return{...c,inv:t,name:e.trim(),color:"#9333ea",shape:n,mesh:a,size:c.blk.slice(2).join("×")+(r?" ↓"+r:""),w:1.6,tun:!1,drop:r,extra:s}}function tR(t,{parts:e=[],limits:n={}},i){var d,u;const r=e.map(Iv),s={...zn.pieces};for(const f of r){if(s[f.inv])throw Error("Doppelte Druckteil-Kennung.");s[f.inv]=f}for(const f of Object.keys(s))s[f]=iR(f,s[f]);const a={},o={};let l=0,c=0;for(const{inv:f,name:p}of[...zn.partRows,...r]){const m=t[f]??0,{min:v=0,max:g=m}=n[f]||{};if(![m,v,g].every(x=>Number.isSafeInteger(x)&&x>=0))throw Error(p+" braucht ganze Stückzahlen ab null.");if(a[f]=Math.min(m,g),v>a[f])throw Error(p+" benötigt mindestens "+v+". Verfügbar und erlaubt sind "+a[f]+".");v&&(o[f]=v);const h=((d=Object.values(s).find(x=>x.inv===f))==null?void 0:d.drop)||0;l+=v*h,c+=a[f]*h}if(a.terminal<2||o.terminal>2)throw Error("Genau zwei Start-/Zielstücke müssen erlaubt sein.");if(!a.kugeln||o.kugeln>1)throw Error("Die Planung verwendet genau eine Kugel.");if(l>i)throw Error("Die Pflichtteile brauchen "+l+" Ebenen. Wähle eine größere Bahn oder weniger Gefälle.");if(o.tunnel>Object.values(s).filter(f=>f.tun).reduce((f,p)=>f+a[p.inv],0))throw Error("Zu wenige passende Bahnteile für die Tunneldächer.");return{defs:s,custom:r,inv:a,min:o,availableDrop:c,requiredDrop:l,brickCap:((u=n.bricks)==null?void 0:u.max)===void 0&&!o.bricks?1/0:a.bricks}}function nR(t,{min:e,brickCap:n}){const i={...t.used,tunnel:t.tun,bricks:t.bricks,kugeln:1};return t.bricks<=n&&Object.entries(e).every(([r,s])=>(i[r]||0)>=s)}function iR(t,e){var s;const n=e.blk[2],i=(s=e.exit)==null?void 0:s[2],r={...e,centered:!0};if(e.offset){const a=structuredClone(e.path);a[0].line[0]=[0,1];const[o,l]=e.exit;return a.at(-1).line[1]=[o+[0,-1,0,1][i],l+[1,0,-1,0][i]],{...r,path:a}}if(i===1||i===3){const a=i===3;return{...r,blk:[0,a?2-n:0,n,n],exit:a?[n-2,2-n,3]:[n,n,1],path:[{arc:{c:[0,a?2-n:n],r:n-1,a0:a?90:-90,a1:0}}]}}return i===2?{...r,path:[{line:[[0,1],[3,1]]},{arc:{c:[3,3],r:2,a0:-90,a1:90}},{line:[[3,5],[0,5]]}]}:{...r,path:[{line:[[t==="start"?1:0,1],[t==="end"?1:n,1]]}]}}function rR({rows:t,inv:e,limits:n,onStock:i,onLimits:r,plan:s}){function a(o,l,c){var f;const d=o.inv,u={stock:"Bestand",min:"Minimum",max:"Maximum"}[l];return E.jsx("input",{type:"number",min:"0","aria-label":u+" "+o.name,className:"w-full border rounded-lg p-1 text-center text-sm",placeholder:String(c),value:l==="stock"?e[d]??0:((f=n[d])==null?void 0:f[l])??"",onChange:p=>{const m=p.target.value===""?void 0:Number(p.target.value);l==="stock"?i({...e,[d]:m??0}):r({...n,[d]:{...n[d],[l]:m}})}})}return E.jsxs(E.Fragment,{children:[E.jsx("h3",{className:"font-bold",children:"Welche Teile sollen in die Bahn?"}),E.jsx("p",{className:"text-sm text-slate-600 my-2",children:"Minimum 1 macht ein Teil zur Pflicht. Maximum 0 schließt es aus. Leere Felder lassen den ganzen Bestand zu. Stützen sind geschätzt und werden nur bei einer Vorgabe begrenzt. Die Regeln gelten für neu berechnete Bahnen."}),E.jsx("button",{className:"text-sm text-sky-700 mb-3",onClick:()=>r({}),children:"Alle Mengenvorgaben löschen"}),E.jsxs("div",{className:"grid gap-x-2 gap-y-3 items-center text-xs",style:{gridTemplateColumns:"minmax(0,1fr) repeat(3, minmax(44px, 13%)) 12%"},children:[E.jsx("b",{children:"Bauteil"}),E.jsx("b",{children:"Bestand"}),E.jsx("b",{children:"Min."}),E.jsx("b",{children:"Max."}),E.jsx("b",{children:"Plan"}),t.map(o=>{var d,u;const l=o.inv,c=l==="bricks"?s.bricks:l==="kugeln"?1:l==="tunnel"?s.tun:((d=s.used)==null?void 0:d[l])||0;return E.jsxs(dS.Fragment,{children:[E.jsxs("div",{className:"break-words",children:[E.jsx("span",{style:{color:o.color},children:"● "}),o.name," ",!l.startsWith("print_")&&o.size,((u=n[l])==null?void 0:u.min)>0&&E.jsx("strong",{className:"block text-violet-700",children:"Pflicht"})]}),a(o,"stock",0),a(o,"min",0),a(o,"max",l==="bricks"?"≈":e[l]||0),E.jsx("strong",{className:"text-center",children:s.ok?c:"–"})]},l)})]}),s.error&&E.jsx("p",{role:"alert",className:"mt-4 text-red-700",children:s.error})]})}const Tc=[[1,0],[0,1],[-1,0],[0,-1]],ca=[[0,1],[-1,0],[0,-1],[1,0]],Yt=(t,e,n)=>[n[0]+t[0]*Tc[e][0]+t[1]*ca[e][0],n[1]+t[0]*Tc[e][1]+t[1]*ca[e][1]],i0=(t,e)=>{const n=Math.PI/180;return[t.c[0]+Math.cos(e*n)*t.r,t.c[1]+Math.sin(e*n)*t.r]},gp=(t,e)=>(t+e+4)%4,sR=(t,e)=>Math.abs(t[0]-e[0])+Math.abs(t[1]-e[1]);function Uv(t){return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Fv(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}const Zf=(t,e)=>e[Math.floor(t()*e.length)],aR=(t,e)=>{for(let n=t.length-1;n>0;n--){const i=Math.floor(e()*(n+1)),r=t[n];t[n]=t[i],t[i]=r}},Yr=zn.pieces,Ac=zn.colors,Qf=zn.sizes,oR=zn.styles,Et=zn.presets,Jf=zn.partRows,eh=["s2","s4","s8","c2r","c2l","c4r","c4l","w6","x2","r2","r4","r8","cr4r","cr4l","wr6"],th=t=>t.drop?"slide":t.exit&&t.exit[2]?"turn":"straight",lR=["Turbo","Blitz","Raketen","Achter","Schlangen","Kometen","Donner","Piraten","Drachen","Wirbel","Galaxie","Flink"],cR=["loop","schuss","schlange","sturzflug","kurve","sprint","tornado","sprung","wirbel","flitzer","rutsche","achterbahn"];function zr(t,e,n,i,r,s,a,o){const l=Tc[i],c=ca[i],d=t.blk[0],u=t.blk[1],f=t.blk[2],p=t.blk[3];if(r-t.drop<0)return null;const m=[];for(let h=0;h<f;h++)for(let x=0;x<p;x++){const S=[e+(d+h)*l[0]+(u+x)*c[0],n+(d+h)*l[1]+(u+x)*c[1]],y=S[0]+l[0]+c[0],b=S[1]+l[1]+c[1];if(Math.min(S[0],y)<0||Math.max(S[0],y)>a||Math.min(S[1],b)<0||Math.max(S[1],b)>o)return null;m.push(Math.min(S[0],y)+","+Math.min(S[1],b))}const v=Array.from({length:1+t.drop+(t.extra||0)},(h,x)=>r-t.drop+x);let g=0;for(const h of m){const x=s.get(h);if(!x)continue;let S=!1,y=!1;for(const b of x){for(const w of v){const _=Math.abs(b-w);if(_<2){y=!0;break}_>=2&&(S=!0)}if(y)break}if(y)return null;S&&(g=1)}return{cells:m,levels:v,crossing:g}}const uR=(t,e,n,i,r)=>t===0?i-e:t===1?r-n:t===2?e:n;function dR(t,e,n,i,r,s,a){const o=(a==null?void 0:a.defs)||zn.pieces,l=a?eh.concat(a.custom.map(z=>z.inv)):eh,c=(a==null?void 0:a.min)||{},d=e.grid,u=e.grid,f=new Map,p={},m=[];let v=0,g=0,h=0,x=r,S=0,y=0,b="start",w="start",_=0;const M=Math.max(5,Math.min(22,Math.round(s*3.2/r))),P=[];for(let z=0;z<r;z++)P.push(M-2+Math.floor(t()*5));const C=2+Math.floor(t()*5),D=Math.max(8,Math.floor(s*.35)),R=(z,I)=>{const H=o[z];for(const O of I.cells){let B=f.get(O);B||f.set(O,B=new Set);for(const W of I.levels)B.add(W)}if(p[H.inv||"terminal"]=(p[H.inv||"terminal"]||0)+1,m.push({k:z,ox:v,oy:g,dir:h,level:x,drop:H.drop,len:H.len,crossing:I.crossing,def:H}),b=z,w=th(H),y=Math.max(y,S),S=H.drop?0:S+H.len,H.drop&&_++,x-=H.drop,H.exit){const O=Yt([H.exit[0],H.exit[1]],h,[v,g]);v=O[0],g=O[1],h=gp(h,H.exit[2])}return!0};let L=!1;for(let z=0;z<30&&!L;z++){v=3+Math.floor(t()*(d-6)),g=3+Math.floor(t()*(u-6)),h=Math.floor(t()*4);const I=zr(o.start,v,g,h,x,f,d,u);if(!I)continue;const H=Yt([2,0],h,[v,g]);zr(o.s2,H[0],H[1],h,x,f,d,u)&&(R("start",I),L=!0)}if(!L)return null;let k=0;for(;;){if(k++,k>240)return null;const z=m.length;if(x===0&&S>=C){if(z<D)return null;const J=(p.terminal||0)<(i.terminal||0)?zr(o.end,v,g,h,0,f,d,u):null;if(J)return R("end",J),{pieces:m,used:p,occ:f,maxFlat:y,startLevel:r};if(z>=s)return null}if(x===0&&S>=C+8||z>=s+10)return null;const I=[],H=x>0?Math.max(2,P[Math.min(_,r-1)]):2,O=Math.max(.05,Math.min(1,uR(h,v,g,d,u)/10));for(const J of l){const X=o[J];if(x===0&&X.drop||(p[X.inv]||0)>=(i[X.inv]||0))continue;if(zr(X,v,g,h,x,f,d,u)){let re=X.w;(p[X.inv]||0)<c[X.inv]&&(re*=50),X.tun&&c.tunnel&&(re*=2);const xe=th(X);if(b===J?re*=.3:o[b]&&o[b].inv===X.inv&&(re*=.6),w==="straight"&&xe==="straight"&&(re*=.4),w==="turn"&&xe==="turn"&&(re*=.5),n==="kurvenreich"&&xe==="turn"&&(re*=1.7),n==="rasant"&&xe==="slide"&&(re*=1.5),x>0){const de=S/H;xe==="slide"?re*=.06+de*de*7:(re*=Math.max(.03,1-de*.9),de>1.4&&(re*=.05),S>20&&(re*=.01))}else re*=.85;I.push({k:J,w:Math.max(re*O,.001)})}}if(!I.length){if(x===0){const J=(p.terminal||0)<(i.terminal||0)?zr(o.end,v,g,h,0,f,d,u):null;if(J)return R("end",J),{pieces:m,used:p,occ:f,maxFlat:y,startLevel:r}}return null}let B=0;for(const J of I)B+=J.w;let W=t()*B,q=I[0].k;for(const J of I)if(W-=J.w,W<=0){q=J.k;break}const ee=zr(o[q],v,g,h,x,f,d,u);if(!ee)return null;R(q,ee)}}function Ov(t,e,n,i,r=0){const s=t.pieces,a=t.used,o=t.occ,l=t.maxFlat,c=t.startLevel;let d=0;if(i)for(const R of i)s[R]&&s[R].def.tun&&(s[R].tunnel=!0,d++);else{const R=s.map((k,z)=>z).filter(k=>s[k].def.tun);aR(R,n);const L=Math.min(e.tunnel||0,Math.max(r,1+Math.floor(s.length/10)));for(const k of R){if(d>=L)break;s[k].tunnel=!0,d++}}const u=[];let f=null;for(const R of s)if(R.k!=="end"&&R.level>0&&((!f||sR([R.ox,R.oy],f)>=3)&&(u.push({cell:[R.ox,R.oy],h:R.level}),f=[R.ox,R.oy]),R.len>=8)){const L=Yt([R.def.blk[0]+R.def.blk[2]-1,R.def.blk[1]],R.dir,[R.ox,R.oy]);u.push({cell:L,h:R.level})}for(const R of u){const L=o.get(R.cell[0]+","+R.cell[1]);R.shifted=L?[...L].some(k=>k<=R.h-2):!1}const p=Math.round(u.reduce((R,L)=>R+L.h,0)*1.15);let m=0;for(const R of s){const L=R.def,k=L.centered?1:.5;if(R.entry=Yt([0,k],R.dir,[R.ox,R.oy]),R.path=(L.path||[]).map(J=>J.line?{line:[Yt(J.line[0],R.dir,[R.ox,R.oy]),Yt(J.line[1],R.dir,[R.ox,R.oy])]}:{arc:{c:Yt(J.arc.c,R.dir,[R.ox,R.oy]),r:J.arc.r,a0:J.arc.a0+R.dir*90,a1:J.arc.a1+R.dir*90}}),R.k==="start")R.exitPt=Yt([2,k],R.dir,[R.ox,R.oy]);else if(R.k==="end")R.exitPt=null;else{const J=Yt([L.exit[0],L.exit[1]],R.dir,[R.ox,R.oy]),X=gp(R.dir,L.exit[2]);R.exitPt=Yt([0,k],X,J)}R.chan=[];for(const J of R.path)R.chan.push(J.line?J.line[0]:i0(J.arc,J.arc.a0));const z=R.path[R.path.length-1];z&&R.chan.push(z.line?z.line[1]:i0(z.arc,z.arc.a1)),R.chan.length||(R.chan=[R.entry]),R.t0=m,m+=R.len;const I=L.blk[0],H=L.blk[1],O=L.blk[2],B=L.blk[3],W=[[I,H],[I+O,H],[I,H+B],[I+O,H+B]].map(J=>Yt(J,R.dir,[R.ox,R.oy])),q=W.map(J=>J[0]),ee=W.map(J=>J[1]);R.bx=Math.min(...q),R.by=Math.min(...ee),R.bw=Math.max(...q)-R.bx,R.bh=Math.max(...ee)-R.by}let v=1e9,g=1e9,h=-1e9,x=-1e9;for(const R of s)v=Math.min(v,R.bx),g=Math.min(g,R.by),h=Math.max(h,R.bx+R.bw),x=Math.max(x,R.by+R.bh);const S=[[0,c]];let y=c;for(const R of s){if(R.k==="end")break;S.push([R.t0+R.len,y]),y-=R.drop,S.push([R.t0+R.len,y])}const b=s.filter(R=>R.k!=="start"&&R.k!=="end").length,w=s.filter(R=>th(R.def)==="turn").length,_=s.filter(R=>R.drop).length,M=s.reduce((R,L)=>R+L.crossing,0),P=Math.max(1,Math.min(5,Math.round((2+M*.6+d*.3+w*.05+_*.12+(c-2)*.25)*2)/2)),C=Math.max(1,Math.min(5,Math.round(1+b/14+M*.4))),D=Zf(n,lR)+"-"+Zf(n,cR);return{ok:!0,pieces:s,towers:u,bricks:p,tun:d,profile:S,travel:m,bbox:[v,g,h-v,x-g],startLevel:c,maxFlat:l,used:a,stats:{trackUsed:b,turns:w,slides:_,crossings:M,fun:P,diff:C},name:D}}function fR(t,e,n,i,r={}){var x;const s=Uv(Fv(i)),a=Qf[t],o=((x=r.parts)==null?void 0:x.filter(S=>S.shape==="network"))||[],l=o.find(S=>{var y,b;return((b=(y=r.limits)==null?void 0:y[S.id])==null?void 0:b.min)>0});if(!l&&o.length&&s()<.4){const S=Zf(s,o),y=n0(S,n,r.limits||{},a.grid,Yr,s);if(y.ok)return y}if(l)return n0(l,n,r.limits,a.grid,Yr,s);r.parts&&(r={...r,parts:r.parts.filter(S=>S.shape!=="network")});let c;try{c=tR(n,r,a.level)}catch(S){return{error:S.message}}const{inv:d,min:u,custom:f,availableDrop:p,requiredDrop:m}=c,v=[...new Set([...eh.map(S=>Yr[S].inv),...f.map(S=>S.inv)])].reduce((S,y)=>S+d[y],0),g=Math.min(a.level,p),h=Math.min(a.target,Math.max(8,v-2));if((d.terminal||0)<2||g<1||v<6)return{error:"Mit diesem Bestand kann ich keine Bahn planen: Es fehlen Start-/Zielstücke oder Rutschen. Passe unten im Tab 'Mein Bestand' an."};for(let S=0;S<250;S++){const y=f.some(w=>w.drop>1)?g-S%(g-Math.max(1,m)+1):g,b=dR(s,a,e,d,y,h+Math.floor(s()*7)-3,c);if(b){const w=Ov(b,d,s,void 0,u.tunnel);if(nR(w,c))return w}}return{error:"kein Erfolg"}}function hR(t,e,n,i,r){for(const s of[i,i+"-b",i+"-c",i+"-d",i+"-e"]){const a=fR(t,e,n,s,r);if(a.ok||a.error!=="kein Erfolg")return a}return{error:"In 1.250 Versuchen wurde keine vollständige Bahn mit diesen Vorgaben gefunden. Ändere die Größe, die Mengen oder den Bahncode."}}const r0=200,s0=100,pR=["start","end"],mR=Object.keys(Yr),gR={o:0,ost:0,e:0,east:0,0:0,s:1,süd:1,sued:1,south:1,1:1,w:2,west:2,2:2,n:3,nord:3,north:3,3:3},kv=t=>{const e=Jf.find(n=>n.inv===t);return e?e.name:t},nh=t=>typeof t=="number"&&Number.isFinite(t),Bv=(t,e)=>!!t&&!!e&&Math.abs(t[0]-e[0])<1e-6&&Math.abs(t[1]-e[1])<1e-6,td=t=>String(t).split(/[\s,]+/).filter(Boolean);function xR(t){const e=[],n=[],i={id:"",name:"",desc:"",set:"",start:null,sequence:[],tunnels:[]};let r=null;const s=(c,d)=>{for(const u of td(c)){const f=u.match(/^([A-Za-z0-9]+)(?:\*(\d+))?$/);if(!f){e.push(`Zeile ${d}: „${u}“ ist kein gültiges Teilstück (Beispiel: s8 oder c4r*2).`);continue}const p=f[2]?Number(f[2]):1;if(p<1||p>99){e.push(`Zeile ${d}: „${u}“ – die Anzahl nach * muss zwischen 1 und 99 liegen.`);continue}for(let m=0;m<p;m++)i.sequence.push(f[1])}},a=(c,d)=>{for(const u of td(c)){const f=Number(u);if(!Number.isInteger(f)||f<1){e.push(`Zeile ${d}: „${u}“ ist kein Tunnel-Index (gezählt ab Teil 1).`);continue}i.tunnels.push(f-1)}},o=(c,d)=>{const u=td(c);if(u.length!==4){e.push(`Zeile ${d}: „start:“ braucht vier Werte (Spalte Reihe Richtung Start-Ebene), z. B. „start: 0 0 ost 7“.`);return}const f=Number(u[0]),p=Number(u[1]),m=Number(u[3]),v=gR[u[2].toLowerCase()];if(!Number.isInteger(f)||!Number.isInteger(p)){e.push(`Zeile ${d}: Spalte und Reihe müssen ganze Zahlen sein.`);return}if(v==null){e.push(`Zeile ${d}: Richtung „${u[2]}“ ist unbekannt (o/ost, s/süd, w/west, n/nord oder 0–3).`);return}if(!Number.isInteger(m)||m<0){e.push(`Zeile ${d}: Die Start-Ebene muss eine ganze Zahl ab 0 sein.`);return}i.start=[f,p,v,m]};String(t||"").split(/\r?\n/).forEach((c,d)=>{const u=d+1,f=c.replace(/#.*$/,"").trim();if(!f)return;const p=f.match(/^([^\s:]+)\s*:\s*(.*)$/);if(p){const m=p[1].toLowerCase(),v=p[2].trim();r=null,m==="id"?i.id=v:m==="name"?i.name=v:m==="desc"||m==="beschreibung"?i.desc=v:m==="set"?i.set=v:m==="start"?(o(v,u),r="start"):m==="teile"||m==="strecke"||m==="sequenz"?(r="teile",s(v,u)):m==="tunnel"||m==="tunnels"?(r="tunnel",a(v,u)):e.push(`Zeile ${u}: unbekannter Schlüssel „${p[1]}“ (erlaubt: id, name, beschreibung, set, start, teile, tunnel).`);return}r==="teile"?s(f,u):r==="tunnel"?a(f,u):r==="start"?o(f,u):e.push(`Zeile ${u}: „${f}“ steht ohne Schlüssel da – erwartet wird z. B. „teile: …“.`)}),i.id||e.push("Es fehlt die Kennung („id: …“)."),i.name||e.push("Es fehlt der Anzeigename („name: …“)."),i.set||e.push(`Es fehlt das Set („set: …“, bekannt: ${Object.keys(Et).join(", ")}).`),i.start||e.push("Es fehlt die Startposition („start: Spalte Reihe Richtung Ebene“)."),i.sequence.length||e.push("Es fehlt die Teilefolge („teile: start … end“)."),i.desc||n.push("Ohne Beschreibung („beschreibung: …“) bleibt die Modellkarte leer.");const l=zv(i);return{ok:!e.length&&l.ok,model:i,trace:l,errors:[...e,...l.errors],warnings:[...n,...l.warnings]}}function zv(t){const e=[],n=[],i={ok:!1,errors:e,warnings:n,pieces:[],used:{},maxFlat:0,maxFlatRun:0,crossings:0,travel:0,drops:0},r=Array.isArray(t&&t.sequence)?t.sequence:[],s=t&&Et[t.set];s||e.push(`Das Set „${t&&t.set}“ ist unbekannt.`);const a=s?s.inv:{},o=t&&t.start,l=Array.isArray(o)&&o.length===4&&o.every(nh)&&Number.isInteger(o[3])&&o[3]>=0;if(l||e.push("Die Startposition fehlt oder ist unvollständig (Spalte, Reihe, Richtung, Start-Ebene)."),!r.length)return e.push("Die Teilefolge ist leer."),i;const c=[...new Set(r.filter(D=>!Yr[D]))];for(const D of c)e.push(`Unbekanntes Teil „${D}“ (bekannt: ${mR.join(", ")}).`);if(c.length||(r[0]!=="start"&&e.push(`Die Folge muss mit dem Startstück beginnen, Teil 1 ist aber „${r[0]}“.`),r[r.length-1]!=="end"&&e.push(`Die Folge muss mit dem Zielstück enden, das letzte Teil ist aber „${r[r.length-1]}“.`),r.forEach((D,R)=>{pR.includes(D)&&!(D==="start"&&R===0||D==="end"&&R===r.length-1)&&e.push(`Teil ${R+1}: „${D}“ darf nur als erstes (start) bzw. letztes (end) Teil stehen.`)}),e.length||!l))return i;const d=new Map,u={},f=[];let p=o[0]+s0,m=o[1]+s0,v=o[2],g=o[3];const h=g;let x=0,S=0,y=0,b=0,w=0,_=null;for(let D=0;D<r.length;D++){const R=r[D],L=Yr[R],k=zr(L,p,m,v,g,d,r0,r0);if(!k){const z=g-L.drop<0?`sie rutscht unter Ebene 0 (Ebene ${g}, Rutsche senkt um 1)`:"sie kollidiert mit einem anderen Teil oder verlässt das Raster";return e.push(`Teil ${D+1} (${L.name}, „${R}“): passt nicht – ${z}. Vorherige Teile: ${r.slice(0,D).join(" ")}`),{...i,pieces:f,used:u}}D>0&&!Bv(Yt([0,.5],v,[p,m]),_)&&e.push(`Teil ${D+1} (${L.name}): Der Laufkanal schließt nicht an Teil ${D} an – dort endet der Kanal nicht am Einstieg dieses Teils.`),D<r.length-1&&!L.exit&&e.push(`Teil ${D+1} (${L.name}): hat keinen Ausgang, die Folge kann nicht weitergehen.`);for(const z of k.cells){let I=d.get(z);I||d.set(z,I=new Set);for(const H of k.levels)I.add(H)}if(u[L.inv||"terminal"]=(u[L.inv||"terminal"]||0)+1,f.push({k:R,ox:p,oy:m,dir:v,level:g,drop:L.drop,len:L.len,crossing:k.crossing,def:L,cells:k.cells.map(z=>z.split(",").map(Number))}),b+=k.crossing,S=Math.max(S,x),x=L.drop?0:x+L.len,L.drop&&y++,w+=L.len,g-=L.drop,L.exit){const z=Yt([L.exit[0],L.exit[1]],v,[p,m]),I=gp(v,L.exit[2]);_=Yt([0,.5],I,z),p=z[0],m=z[1],v=I}else _=null}g!==0&&e.push(g>0?`Die Bahn endet auf Ebene ${g} statt auf 0: Bei Start-Ebene ${h} fehlen ${g} Rutsche(n).`:`Die Bahn rutscht unter Ebene 0 (Ende auf Ebene ${g}).`),h===0&&n.push("Start-Ebene 0: Ohne Gefälle rollt die Kugel nicht von selbst."),h>20&&n.push(`Höchster Turm: ${h} Bausteine (rund ${Math.round(h*1.9)} cm) – baut ihn an eine Wand und mit breiten Stützen.`);for(const D of Object.keys(u)){const R=u[D],L=a[D]||0;R>L&&e.push(`Bestand: ${R}× ${kv(D)} nötig, im Set „${t.set}“ sind nur ${L}.`)}const M=Math.max(S,x);M>40?n.push(`${Math.round(M)} Noppen ohne Gefälle am Stück (rund ${Math.round(M*1.6)} cm): Die Kugel wird dort sehr langsam, besser eine zusätzliche Rutsche einbauen.`):M>24&&n.push(`${Math.round(M)} Noppen ohne Gefälle am Stück: Die Kugel wird dort sichtbar langsamer.`);const P=Array.isArray(t.tunnels)?t.tunnels:[],C=new Set;for(const D of P){if(!Number.isInteger(D)||D<0||D>=f.length){e.push(`Tunnel-Index ${D+1}: Es gibt nur ${f.length} Teile.`);continue}if(C.has(D)){n.push(`Tunnel-Index ${D+1} ist doppelt angegeben.`);continue}C.add(D);const R=f[D];R.def.tun||e.push(`Tunnel-Index ${D+1} (${R.def.name}): Auf dieses Teil passt kein Tunneldach – nur mittlere/lange Bahnen und Rutschen.`)}return C.size>(a.tunnel||0)&&e.push(`Bestand: ${C.size} Tunneldächer eingeplant, im Set „${t.set}“ sind nur ${a.tunnel||0}.`),C.size>0&&C.size<2&&f.length>20&&n.push("Nur ein Tunneldach auf dieser langen Bahn – es gäbe mehr Spannung."),{ok:!e.length,errors:e,warnings:n,pieces:f,used:u,startLevel:h,maxFlat:S,maxFlatRun:M,crossings:b,travel:w,drops:y,occupancy:d}}function _R(t,e){const n=[],i=[],r=u=>({ok:!n.length,errors:n,warnings:i,...u});if(!t||!t.ok)return n.push(t&&t.error||"Der Plan ist unvollständig."),r({});const s=t.pieces||[];if(!s.length)return n.push("Der Plan enthält keine Teile."),r({});s[0].k!=="start"&&n.push(`Der Plan beginnt mit „${s[0].k}“ statt mit dem Startstück.`),s[s.length-1].k!=="end"&&n.push(`Der Plan endet mit „${s[s.length-1].k}“ statt mit dem Zielstück.`);let a=t.startLevel;for(let u=0;u<s.length;u++){const f=s[u],p=Yr[f.k];if(!p){n.push(`Teil ${u+1}: unbekanntes Teil „${f.k}“.`);continue}f.level!==a&&n.push(`Teil ${u+1} (${p.name}): liegt auf Ebene ${f.level}, erwartet war ${a}.`),f.drop!==p.drop&&n.push(`Teil ${u+1} (${p.name}): Gefälle ${f.drop} passt nicht zum Katalog (${p.drop}).`),(!nh(f.ox)||!nh(f.oy))&&n.push(`Teil ${u+1} (${p.name}): Position fehlt.`),a-=f.drop;const m=s[u+1];m&&(f.exitPt?Bv(f.exitPt,m.entry)||n.push(`Teil ${u+1} → ${u+2}: Der Laufkanal hat eine Lücke (Ausgang trifft den Einstieg nicht).`):n.push(`Teil ${u+1} (${p.name}): Ausgang fehlt, obwohl Teil ${u+2} folgt.`),Math.abs(f.level-m.level)>1&&n.push(`Teil ${u+1} → ${u+2}: Ebenensprung von ${f.level} auf ${m.level}.`))}a!==0&&n.push(`Der Plan endet auf Ebene ${a} statt auf 0.`);const o=t.profile||[];(!o.length||o[o.length-1][1]!==0)&&n.push("Das Höhenprofil endet nicht auf Ebene 0.");for(let u=1;u<o.length;u++)if(o[u][1]>o[u-1][1]){n.push("Das Höhenprofil steigt an – die Kugel müsste bergauf.");break}const l=t.bbox||[0,0,0,0];l[2]>0&&l[3]>0||n.push("Die Bounding-Box der Bahn ist leer.");for(const u of s)if(u.bx<l[0]-1e-6||u.by<l[1]-1e-6||u.bx+u.bw>l[0]+l[2]+1e-6||u.by+u.bh>l[1]+l[3]+1e-6){n.push(`Teil „${u.k}“ liegt außerhalb der Bounding-Box.`);break}const c=t.stats||{};if(c.trackUsed!==s.length-2&&n.push(`Statistik: ${c.trackUsed} Bahnelemente gezählt, ${s.length-2} im Plan.`),c.crossings!==s.filter(u=>u.crossing).length&&n.push("Statistik: Die Zahl der Über-/Unterführungen passt nicht zum Plan."),t.travel>0||n.push("Die Kugel hätte keine Strecke zu rollen."),!Array.isArray(t.towers))n.push("Die Stütztürme fehlen im Plan.");else for(const u of t.towers)u.h>0||n.push("Ein Stützturm hat die Höhe 0."),Array.isArray(u.cell)||n.push("Ein Stützturm hat keine Position.");const d=e||(t.set&&Et[t.set]?Et[t.set].inv:null);if(d){for(const u of Object.keys(t.used||{}))(t.used[u]||0)>(d[u]||0)&&n.push(`Bestand: ${t.used[u]}× ${kv(u)} im Plan, nur ${d[u]||0} im Set.`);(t.tun||0)>(d.tunnel||0)&&n.push(`Bestand: ${t.tun} Tunneldächer, nur ${d.tunnel||0} im Set.`)}return t.maxFlat>40?i.push(`Lange Flachstrecke (${Math.round(t.maxFlat)} Noppen) – die Kugel wird dort sehr langsam.`):t.maxFlat>24&&i.push(`Flachstrecke von ${Math.round(t.maxFlat)} Noppen – die Kugel wird dort langsamer.`),r({})}const vR=[`
# Wolkenkratzer: 211 Teile, 32 Etagen
id: wolkenkratzer
name: Wolkenkratzer
beschreibung: Die höchste Bahn der Sammlung: 32 Etagen, 211 Teile und 180 Über-/Unterführungen. Die Kugel karrt Etage für Etage um die eigene Achse nach unten – ein Bauwerk für die ganze Sammlung XXL.
set: xxl-sammlung
start: 0 0 ost 32
tunnel: 2 36 59 84 111 135 159 168 176 183 192 200
teile: start s4 s2 s2 s4 s2 s4 r2 s2 s4 s2 s2 s2 s2
  s2 wr6 s4 s2 s2 s2 s2 s2 s2 s2 r2 s2 s2 s4
  s2 s4 s2 wr6 s2 s2 s2 s4 s2 s2 s4 r4 s2 s2
  s2 s2 s2 s2 s2 wr6 s2 s4 s2 s4 s2 s2 s4 r2
  s2 s4 s4 s2 s2 wr6 s2 s4 s2 s2 s2 s2 s4 r4
  s2 s2 s2 s2 s2 s2 s2 wr6 s4 s4 s2 s4 s2 s4
  r4 s2 s2 s2 s2 s4 wr6 s2 s2 s2 s2 s2 s2 s2
  s2 s4 r4 s2 s4 s2 s4 wr6 s2 s2 s2 s2 s4 s2
  s4 r4 s2 s2 s2 s4 s2 s2 wr6 s2 s4 s4 s2 s2
  s2 s2 r2 s2 s4 s2 s2 s2 s4 wr6 s2 s2 s2 s2
  s2 s2 s2 s4 r2 s2 s2 s2 s2 s2 s2 s2 s4 wr6
  s4 s4 s4 s4 s4 r2 s4 s4 s4 s4 wr6 s4 s4 s4
  s4 s4 r4 s4 s4 s4 wr6 s4 s4 s4 s4 s4 r4 s4
  s4 s4 wr6 s4 s4 s4 s4 s4 r2 s4 s4 s4 s4 wr6
  s4 s4 s4 s4 s4 r4 s8 s8 wr6 s8 s8 r2 s8 r2
  end
`,`
# Etagen-Karussell: 212 Teile, 30 Etagen
id: etagen-karussell
name: Etagen-Karussell
beschreibung: 30 Etagen und 212 Teile: breite Reihen, kurze Rutschen, 58 cm hoch. Das Karussell dreht sich Etage für Etage nach unten, mit 179 Über- und Unterführungen.
set: xxl-sammlung
start: 0 0 ost 30
tunnel: 7 22 33 45 69 94 117 147 154 159 165 171 177 182 188 193
teile: start s2 s2 s2 s2 s2 s4 s2 s4 r4 s2 s2 s2 s2
  s4 s2 s4 wr6 s2 s2 s2 s4 s2 s2 s2 s4 r4 s2
  s2 s2 s4 s4 s4 wr6 s2 s2 s2 s2 s2 s4 s4 s4
  r4 s2 s4 s4 s4 wr6 s2 s4 s2 s2 s2 s2 s4 s2
  r2 s2 s2 s2 s2 s2 s2 s2 s2 s2 wr6 s2 s4 s2
  s2 s2 s2 s4 s2 r4 s2 s2 s2 s2 s2 s2 s2 s2
  wr6 s2 s4 s2 s2 s4 s2 s2 s2 r4 s2 s2 s4 s2
  s4 s2 wr6 s2 s2 s2 s4 s2 s2 s2 s2 s2 r2 s2
  s2 s2 s4 s2 s4 s2 wr6 s2 s2 s2 s2 s2 s2 s4
  s4 r2 s2 s2 s2 s2 s4 s2 s2 s2 wr6 s2 s2 s2
  s2 s2 s2 s2 s4 s2 r4 s2 s4 s4 s4 s4 wr6 s4
  s4 s4 s4 s4 r4 s4 s4 s4 s4 wr6 s4 s4 s4 s4
  s4 r2 s4 s4 s4 s4 s4 wr6 s4 s4 s4 s4 s4 r4
  s4 s4 s4 s4 wr6 s4 s4 s4 s4 s4 r4 s4 s4 s4
  s4 wr6 s4 s8 s8 r2 s8 s8 wr6 s8 s8 r4 s8 r2
  s8 end
`,`
# Tunnel-Turm: 206 Teile, 28 Etagen
id: tunnel-turm
name: Tunnel-Turm
beschreibung: 206 Teile, 28 Etagen, über 30 Tunneldächer: Auf dieser Bahn verschwindet die Kugel fast in jeder Etage einmal im Dunkeln. Der kürzeste der drei Riesen, aber der tunnelreichste.
set: xxl-sammlung
start: 0 0 ost 28
tunnel: 3 12 21 23 30 37 39 43 52 57 70 75 79 86 90 101 107 113 128 134 143 150 156 161 166 168 170 173 175 178 180 183
teile: start s2 s4 s2 s4 s2 s2 s2 s2 r2 s2 s4 s2 s2
  s4 s2 s2 wr6 s2 s2 s4 s4 s4 s2 s4 r2 s2 s2
  s2 s4 s2 s2 s2 wr6 s4 s2 s4 s4 s4 s2 r4 s2
  s4 s2 s2 s2 s4 wr6 s2 s2 s2 s4 s2 s4 s2 s2
  r4 s2 s2 s2 s2 s4 s2 s2 wr6 s2 s2 s2 s2 s4
  s4 s2 s2 r2 s4 s2 s4 s2 s4 s2 wr6 s4 s2 s2
  s2 s4 s2 s2 s4 r4 s4 s2 s2 s2 s2 s2 wr6 s2
  s2 s2 s4 s2 s2 s2 s4 r2 s4 s2 s4 s2 s2 s2
  s4 wr6 s2 s2 s4 s2 s2 s2 s2 s2 s2 r2 s2 s2
  s2 s4 s2 s4 s2 wr6 s2 s4 s2 s2 s2 s2 s4 s2
  r2 s2 s4 s2 s2 s2 s2 s4 wr6 s4 s4 s2 s2 s2
  s2 s4 r4 s2 s2 s2 s4 s4 s2 wr6 s2 s4 s4 s4
  s4 s4 r2 s4 s4 s4 s4 wr6 s4 s4 s4 s4 s4 r2
  s4 s4 s4 s4 s4 wr6 s4 s4 s4 s4 s4 r4 s4 s4
  s4 s4 wr6 s8 s8 r2 s8 s8 r4 end
`],SR=[{id:"erste-runde",name:"Erste Runde",desc:"Kleine Treppen-Bahn für den Anfang: zwei Rutschen, vier Kurven, ganz ohne Kreuzungen.",set:"mini45",start:[0,0,0,2],sequence:["start","s2","c2r","r2","c2l","s2","c2r","r2","c2l","end"],tunnels:[]},{id:"schlangenweg",name:"Schlangenweg",desc:"Schlängelt sich über drei Ebenen, mit großer Kehre und weiten Kurven.",set:"basis123",start:[0,0,0,3],sequence:["start","s4","c4r","r4","c4l","s2","w6","r4","c4l","s2","r2","c2r","s2","end"],tunnels:[3,7]},{id:"wilde-achterbahn",name:"Wilde Achterbahn",desc:"Vier Ebenen, Wenderutsche und mehrere Über-/Unterführungen – hier kreuzt sich die Bahn selbst!",set:"maxi213",start:[0,0,0,4],sequence:["start","s8","cr4r","s4","wr6","r4","c4r","s2","cr4l","s2","end"],tunnels:[1]},{id:"tunnel-strecke",name:"Tunnel-Strecke",desc:"Lange Geraden, drei Tunnel und ein Kreuzungs-Teil: Zum Schluss fährt die Kugel unter der Start-Geraden hindurch!",set:"maxi213",start:[0,0,0,3],sequence:["start","s8","x2","r4","c4r","s4","r2","c2r","s4","r4","c2r","s2","s8","c2l","s2","end"],tunnels:[1,5,9]},{id:"mega-wirbel",name:"Mega-Wirbel",desc:"Fünf Ebenen spiralförmig ineinander: Die Bahn windet sich um sich selbst nach unten.",set:"mega585",start:[0,0,0,5],sequence:["start","s8","c4r","r4","c4r","r4","c4r","r4","c4r","r2","c2r","r2","c2l","s2","end"],tunnels:[1]}];function yR(){return vR.map((t,e)=>{const n=xR(t),i={...n.model,parsed:n};return n.ok||(i.id=i.id||"bahn-"+(e+1),i.name=i.name||"Bahn "+(e+1),i.desc=i.desc||"Diese Bahn konnte nicht gelesen werden.",i.set=Et[i.set]?i.set:"mega585"),i})}const MR=[...SR,...yR()];function ER(t){if(t.parsed&&!t.parsed.ok)return{error:"Bahn-Notation: "+t.parsed.errors.join(" ")};const e=Et[t.set];if(!e)return{error:"Modell „"+t.name+"“: Das Set „"+t.set+"“ ist unbekannt."};const n=e.inv,i=zv(t);if(!i.ok)return{error:"Modell „"+t.name+"“: "+i.errors.join(" ")};const r=Uv(Fv(t.id)),s=Ov({pieces:i.pieces,used:i.used,occ:i.occupancy,maxFlat:i.maxFlat,startLevel:i.startLevel},n,r,t.tunnels);s.name=t.name;const a=s.bbox[0],o=s.bbox[1],l=d=>[d[0]-a,d[1]-o];for(const d of s.pieces)d.ox-=a,d.oy-=o,d.entry=l(d.entry),d.exitPt&&(d.exitPt=l(d.exitPt)),d.chan=d.chan.map(l),d.path=d.path.map(u=>u.line?{line:[l(u.line[0]),l(u.line[1])]}:{arc:{c:l(u.arc.c),r:u.arc.r,a0:u.arc.a0,a1:u.arc.a1}}),d.cells=d.cells.map(l),d.bx-=a,d.by-=o;for(const d of s.towers)d.cell=l(d.cell);s.bbox=[0,0,s.bbox[2],s.bbox[3]];const c=_R(s,n);return c.ok?(s.checks={ok:c.ok,errors:c.errors,warnings:c.warnings},s.isModel=!0,s.modelId=t.id,s.modelDesc=t.desc,s.set=t.set,s):{error:"Modell „"+t.name+"“ ist nicht baubar: "+c.errors.join(" ")}}const an=as/ft,Sr=In/ft,Kl=an,a0=.24,o0=.17,$l=Kf/(2*ft),l0=.9,nd=an-.04,Eo=new j(0,0,1),Hv=(t,e,n)=>Math.max(e,Math.min(n,t));function wR(t){const e=[],n=[0];let i=0;const r=(o,l)=>{if(e.length){const c=e[e.length-1],d=Math.hypot(o-c[0],l-c[1]);if(d<1e-6)return;i+=d}e.push([o,l]),n.push(i)};for(const o of t.path||[])if(o.line){const l=o.line[0],c=o.line[1],d=Math.hypot(c[0]-l[0],c[1]-l[1]),u=Math.max(1,Math.ceil(d/.4));for(let f=e.length?1:0;f<=u;f++)r(l[0]+(c[0]-l[0])*f/u,l[1]+(c[1]-l[1])*f/u)}else if(o.arc){const{c:l,r:c,a0:d,a1:u}=o.arc,f=Math.abs(u-d),p=Math.max(4,Math.ceil(f/5)),m=Math.PI/180;for(let v=e.length?1:0;v<=p;v++){const g=(d+(u-d)*v/p)*m;r(l[0]+Math.cos(g)*c,l[1]+Math.sin(g)*c)}}const s=t.level*an+Sr,a=e.map((o,l)=>{const c=i>0?n[l]/i:0;return{p:new j(o[0],o[1],s-t.drop*c*an),t:null}});for(let o=0;o<a.length;o++){const l=a[Math.max(0,o-1)],c=a[Math.min(a.length-1,o+1)];a[o].t=c.p.clone().sub(l.p).normalize()}return{pts:a,total:i}}function bR(){return Av().map(([t,e])=>[t/ft,e/ft])}function TR(t,e){const n=[],i=[],r=t.length,s=e.length;for(let l=0;l<r;l++){const c=t[l],d=new j().crossVectors(Eo,c.t).normalize();for(let u=0;u<s;u++){const f=c.p.clone().addScaledVector(d,e[u][0]).addScaledVector(Eo,e[u][1]);n.push(f.x,f.y,f.z)}}for(let l=0;l<r-1;l++)for(let c=0;c<s;c++){const d=l*s+c,u=l*s+(c+1)%s,f=(l+1)*s+(c+1)%s,p=(l+1)*s+c;i.push(d,u,f,d,f,p)}const a=e.map(l=>new Oe(l[0],l[1])),o=cp.triangulateShape(a,[]);for(const l of o)i.push(l[0],l[2],l[1]),i.push((r-1)*s+l[0],(r-1)*s+l[1],(r-1)*s+l[2]);return{positions:n,indices:i}}function Gv(t,e){const{positions:n,indices:i}=TR(t,e),r=new ln;return r.setAttribute("position",new Lt(n,3)),r.setIndex(i),r.computeVertexNormals(),r}function c0(t,e,n){const r=Hv(n/(e||1),0,1)*(t.length-1),s=Math.min(t.length-2,Math.floor(r)),a=r-s,o=t[s],l=t[s+1];return{p:o.p.clone().lerp(l.p,a),t:o.t.clone().lerp(l.t,a).normalize()}}function AR(){const t=new qs(a0,a0,o0,14);return t.translate(0,0,o0/2),t.rotateX(Math.PI/2),t}const Vv=AR();function xp(t,e,n,i,r){const s=new vt(Vv,r);s.position.set(e,n,i),s.castShadow=!0,t.add(s)}function RR(t,e,n,i){const r=new Mi,s=Math.min(1.05,n/3),a=n/2-s,o=n/2+s,l=10,c=[];for(let h=0;h<=l;h++){const x=c0(e,n,a+(o-a)*(h/l));c.push({p:x.p.clone().addScaledVector(Eo,.1),t:x.t})}const d=Kl-Sr-.06,u=d+1.18,f=14/ft,p=14/ft,m=[[-1,u],[1,u],[1,d],[f,d]];for(let h=0;h<=8;h++){const x=h/8*Math.PI;m.push([Math.cos(x)*f,d+Math.sin(x)*p])}m.push([-1,d]);const v=Gv(c,m),g=new vt(v,i);g.castShadow=!0,g.receiveShadow=!0,r.add(g);for(const h of[.18,.5,.82]){const x=c0(e,n,a+(o-a)*h),S=new j().crossVectors(Eo,x.t).normalize();for(const y of[-.5,.5])xp(r,x.p.x+S.x*y,x.p.y+S.y*y,x.p.z+.1+u,i)}return r}function CR(t,e,n){const i=Yt([3,3],e.dir,[e.ox,e.oy]),r=(e.level-e.drop)*an,s=new vt(new Ri(1.8,1.8,Kl),n);s.position.set(i[0],i[1],r+Kl/2),s.castShadow=!0,s.receiveShadow=!0,t.add(s);for(const a of[-.45,.45])for(const o of[-.45,.45])xp(t,i[0]+a,i[1]+o,r+Kl,n)}function PR(t,e){const n=new Mi,i=(t.k==="start"?t.level:0)*an+Sr,r=t.bx+t.bw/2,s=t.by+t.bh/2,a=new vt(new Ri(t.bw,t.bh,Sr),e);if(a.position.set(r,s,i-Sr/2),a.castShadow=!0,a.receiveShadow=!0,n.add(a),t.k==="start"){const o=new vt(new up(.88,.13,10,24),e);o.rotation.x=Math.PI/2,o.position.set(r,s,i+.42),o.castShadow=!0,n.add(o);const l=new vt(new qs(.5,.44,.16,20),e);l.position.set(r,s,i+.26),n.add(l)}else{const o=new vt(new qs(.88,.88,.55,24,1,!0),e);o.position.set(r,s,i+.28+.275),o.castShadow=!0,n.add(o);const l=new vt(new qs(.88,.88,.1,24),e);l.position.set(r,s,i+.33),l.receiveShadow=!0,n.add(l)}return n}function NR(t,e){const n=new Mi,i=t.width||1,r=t.cell[0]+i/2,s=t.cell[1]+i/2;for(let o=0;o<t.h;o++){const l=new vt(new Ri(l0*i,l0*i,nd),e);l.position.set(r,s,o*an+nd/2),l.castShadow=!0,l.receiveShadow=!0,n.add(l)}const a=t.h*an-(an-nd);for(const o of[-.22,.22])for(const l of[-.22,.22])xp(n,r+o*i,s+l*i,a,e);return n}function DR(t){const e=new Mi,n=new Kr({color:"#008D36",roughness:.85}),i=.6,[r,s,a,o]=t.bbox,l=a+2*i,c=o+2*i,d=new vt(new Ri(l,c,.35),n);d.position.set(r+a/2,s+o/2,-.175),d.receiveShadow=!0,e.add(d);const u=new Set;for(const v of t.pieces){if(v.level-v.drop>0)continue;Tc[v.dir],ca[v.dir];const h=v.def.blk[0],x=v.def.blk[1],S=v.def.blk[2],y=v.def.blk[3];for(let b=0;b<S;b++)for(let w=0;w<y;w++){const _=Yt([h+b,x+w],v.dir,[v.ox,v.oy]);u.add(_[0]+","+_[1])}}const f=[];for(let v=Math.floor(r-i);v<r+a+i;v++)for(let g=Math.floor(s-i);g<s+o+i;g++)u.has(v+","+g)||f.push([v+.5,g+.5]);const p=new DE(Vv,n,f.length),m=new ht;return f.forEach((v,g)=>{m.makeTranslation(v[0],v[1],0),p.setMatrixAt(g,m)}),p.castShadow=!0,p.receiveShadow=!0,e.add(p),e}function LR(t,e){const n=e||{},i=new Mi,r=[],s=[],a=[];if(i.add(DR(t)),n.showTowers!==!1){const o=new Kr({color:"#F4F4F0",roughness:.7});for(const l of t.towers)i.add(NR(l,o))}if(t.pieces.forEach((o,l)=>{const c=o.k==="start"||o.k==="end"?Ac.start:o.def.color||Ac[o.k],d=new Kr({color:c,roughness:.45,metalness:.02}),u=new Mi;if(u.userData={index:l,mat:d},o.k==="start"||o.k==="end")u.add(PR(o,d));else if(o.def.shape==="network"){const f=new ln;f.setAttribute("position",new Pn(o.def.mesh,3)),f.computeVertexNormals();const p=new vt(f,d);p.scale.set(1/ft,1/ft,1/ft),p.position.set(o.bx+o.def.offset[0],o.by+o.def.offset[1],0),u.add(p)}else{const{pts:f,total:p}=wR(o);let m;o.def.mesh?(m=new ln,m.setAttribute("position",new Pn(o.def.mesh.slice(),3)),o.def.offset&&(m.scale(1/ft,1/ft,1/ft),m.rotateZ(-o.def.forward*Math.PI/2),m.translate(o.def.offset[0],o.def.offset[1],-o.drop*an)),o.def.offset||m.scale(1,1,an),m.rotateZ(o.dir*Math.PI/2),m.translate(o.ox,o.oy,o.level*an),m.computeVertexNormals()):m=Gv(f,bR());const v=new vt(m,d);if(v.castShadow=!0,v.receiveShadow=!0,u.add(v),!o.def.mesh&&(o.k==="w6"||o.k==="wr6"||o.def.shape==="w6")&&CR(u,o,d),o.def.cross)for(const h of[[1,0],[1,2]]){const x=Yt(h,o.dir,[o.ox,o.oy]),S=o.level*an+Sr,y=new vt(new Ri(1.55,.3,.05),d);y.position.set(x[0],x[1],S+.02),y.rotation.z=Math.atan2(ca[o.dir][1],ca[o.dir][0]),u.add(y)}if(o.tunnel){const h=new Kr({color:"#607D8B",roughness:.55});u.add(RR(o,f,p,h))}const g=Math.max(1,Math.floor(f.length/24));for(let h=0;h<f.length;h+=g){const x=f[h].p.clone().addScaledVector(Eo,$l),S=s[s.length-1];(!S||S.x!==x.x||S.y!==x.y||S.z!==x.z)&&(s.push(x),a.push(l))}}if(o.k==="start"){const f=new j(o.bx+o.bw/2,o.by+o.bh/2,o.level*an+Sr+$l);s.push(f,f.clone().add(new j(.9,0,0))),a.push(l,l)}if(o.k==="end"){const f=new j(o.bx+o.bw/2,o.by+o.bh/2,Sr+$l);s.push(f),a.push(l)}i.add(u),r.push(u)}),t.network){const o=t.network.edges[n.routeIndex]||t.network.edges[0],l=t.pieces.findIndex(p=>p.def.shape==="network"),c=t.pieces[l],d=[],u=[],f=p=>a.forEach((m,v)=>{p(t.pieces[m])&&(d.push(s[v]),u.push(m))});f(p=>p.inlet===o.inlet);for(const[p,m,v]of o.path)d.push(new j(p+c.bx,m+c.by,v/ft)),u.push(l);return f(p=>p.outlet===o.outlet),{root:i,pieceGroups:r,marblePts:d,marbleIdx:u}}return{root:i,pieceGroups:r,marblePts:s,marbleIdx:a}}function IR(t){const e=[0];for(let i=1;i<t.length;i++)e.push(e[i-1]+t[i].distanceTo(t[i-1]));return{total:e[e.length-1]||1,cum:e,posAt(i){const r=Hv(i,0,this.total);let s=1;for(;s<e.length-1&&e[s]<r;)s++;const a=e[s]-e[s-1]||1,o=(r-e[s-1])/a;return new j().lerpVectors(t[s-1],t[s],o)}}}const id=(t,e,n)=>Math.max(e,Math.min(n,t));function rd({plan:t,routeIndex:e=0,az:n=0,el:i=28,zoom:r=1,marble:s=!0,showTowers:a=!0,upto:o,hl:l,mini:c=!1}){const d=ge.useRef(null),u=ge.useRef({}).current;ge.useEffect(()=>{const p=d.current;if(!p)return;const m=new bv({antialias:!0});m.setPixelRatio(Math.min(window.devicePixelRatio,2)),m.shadowMap.enabled=!0,m.shadowMap.type=b_,m.outputColorSpace=Mn,p.appendChild(m.domElement);const v=new q_;v.background=new Ke("#F2F7FA"),v.fog=new op("#F2F7FA",90,220);const g=new Xn(42,1,.1,500),h=new uv("#dfeaf5","#cbb9a4",1.05);v.add(h);const x=new jf("#fff4e0",1.5);x.position.set(18,26,12),x.castShadow=!0,x.shadow.mapSize.set(2048,2048),x.shadow.camera.near=1,x.shadow.camera.far=140;const S=34;x.shadow.camera.left=-S,x.shadow.camera.right=S,x.shadow.camera.top=S,x.shadow.camera.bottom=-S,x.shadow.bias=-4e-4,v.add(x);const y=new jf("#cfe3ff",.45);y.position.set(-14,18,-10),v.add(y);const b=new vt(new Xc($l,24,18),new Kr({color:"#33424E",roughness:.25,metalness:.15}));b.castShadow=!0,b.visible=!1,v.add(b),Object.assign(u,{renderer:m,scene:v,camera:g,marbleMesh:b,group:null,track:null,dist:0,speed:5.5,center:null,baseDist:40});const w=()=>{const D=p.clientWidth,R=p.clientHeight||400;D&&(m.setSize(D,R),g.aspect=D/R,g.updateProjectionMatrix())},_=new ResizeObserver(w);_.observe(p),w();let M=0;const P=new f1,C=()=>{M=requestAnimationFrame(C);const D=Math.min(P.getDelta(),.05);u.track&&b.visible&&(u.dist=(u.dist+u.speed*D)%Math.max(u.builtDist||u.track.total,.001),b.position.copy(u.track.posAt(u.dist))),m.render(v,g)};return C(),()=>{cancelAnimationFrame(M),_.disconnect(),u.group&&u0(u.group),m.dispose(),p.removeChild(m.domElement),u.group=null,u.center=null}},[u]),ge.useEffect(()=>{if(!t||!t.ok||!u.scene)return;u.group&&(u.scene.remove(u.group),u0(u.group));const p=LR(t,{showTowers:a,routeIndex:e});p.root.rotation.x=-Math.PI/2,u.scene.add(p.root),u.group=p.root,u.pieceGroups=p.pieceGroups;const m=p.marblePts.map(S=>new j(S.x,S.y,S.z).applyAxisAngle(new j(1,0,0),-Math.PI/2));u.track=IR(m),u.marbleIdx=p.marbleIdx,u.dist=0,u.builtDist=u.track.total;const[v,g,h,x]=t.bbox;u.center=new j(v+h/2,t.startLevel*an/2,g+x/2).applyAxisAngle(new j(1,0,0),-Math.PI/2),u.baseDist=Math.max(h,x,t.startLevel*an)*1.55+6},[t,a,u,e]);const f=p=>{if(!u.track||!u.marbleIdx)return 1/0;if(p==null)return u.track.total;let m=0;for(let v=0;v<u.marbleIdx.length;v++)u.marbleIdx[v]<=p&&(m=u.track.cum[v]);return m};return ge.useEffect(()=>{if(!u.center||!u.camera)return;const p=u.center,m=u.baseDist*id(r,.35,3),v=(n%(2*Math.PI)+2*Math.PI)%(2*Math.PI),g=id(i,3,88)*Math.PI/180,h=new j(Math.sin(v)*Math.cos(g),Math.sin(g),Math.cos(v)*Math.cos(g));u.camera.position.copy(p).addScaledVector(h,m),u.camera.up.set(0,1,0),u.camera.lookAt(p)},[n,i,r,t,u]),ge.useEffect(()=>{const p=o??1/0;if(u.pieceGroups)for(const m of u.pieceGroups){const v=m.userData.index<=p,g=m.userData.mat;g.transparent=!v||l!=null,g.opacity=v?l!=null&&m.userData.index!==l?.35:1:.1,g.depthWrite=v,l!=null&&m.userData.index===l?(g.emissive=new Ke("#FF9800"),g.emissiveIntensity=.45):(g.emissive=new Ke("#000000"),g.emissiveIntensity=0),g.needsUpdate=!0}u.track&&t&&(u.builtDist=o==null?u.track.total:f(id(p,0,t.pieces.length-1)),u.dist=0)},[o,l,t,u]),ge.useEffect(()=>{u.marbleMesh&&(u.marbleMesh.visible=!!s&&t&&t.ok&&(o==null||o>=1))},[s,t,o,u]),E.jsx("div",{ref:d,className:"w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#F2F7FA]",style:c?{height:170}:{height:"min(72vh, 620px)",minHeight:320}})}function u0(t){t.traverse(e=>{e.geometry&&e.geometry.dispose&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose&&i.dispose())})}const UR=t=>{let e="",n=t+1;for(;n>0;)n--,e=String.fromCharCode(65+n%26)+e,n=Math.floor(n/26);return e},d0=t=>"Spalte "+UR(t[0])+", Reihe "+(t[1]+1),FR=["nach Osten →","nach Süden ↓","nach Westen ←","nach Norden ↑"],sd={anleitung:{label:"🏗️ Anleitung",az:.61,el:28,hint:"Schräge Ansicht wie in der Bauanleitung"},draufsicht:{label:"🗺️ Draufsicht",az:0,el:88,hint:"Von oben, wie ein Bauplan"},vogel:{label:"🦅 Vogelperspektive",az:2.2,el:55,hint:"Steil von oben schräg"},seite:{label:"👀 Seitansicht",az:Math.PI/2,el:8,hint:"Fast auf Augenhöhe"}};function OR({plan:t}){const e=t.profile,n=Math.max(2,t.startLevel),i=o=>8+o/Math.max(1,t.travel)*284,r=o=>82-o/n*70,s=e.map(o=>i(o[0])+","+r(o[1])).join(" "),a="8,84 "+s+" "+i(t.travel)+",84";return E.jsxs("svg",{viewBox:"0 0 300 92",className:"w-full h-auto",children:[E.jsx("rect",{x:0,y:0,width:300,height:92,fill:"transparent"}),E.jsx("polygon",{points:a,fill:"#66BB6A33"}),E.jsx("polyline",{points:s,fill:"none",stroke:"#43A047",strokeWidth:2.2,strokeLinejoin:"round"}),e.filter((o,l)=>l>0&&o[1]<e[l-1][1]).map((o,l)=>E.jsx("circle",{cx:i(o[0]),cy:r(o[1]),r:2.4,fill:"#2E7D32"},l)),[0,...Array(n).keys()].filter((o,l,c)=>c.indexOf(o)===l).map(o=>E.jsx("text",{x:3,y:r(o)+3,fontSize:8,fill:"#78909C",children:o},o)),E.jsxs("text",{x:8,y:10,fontSize:9,fill:"#455A64",fontWeight:"bold",children:["Höhenprofil: Start auf Ebene ",t.startLevel]}),E.jsx("text",{x:292,y:90,fontSize:9,fill:"#455A64",textAnchor:"end",children:"Ziel: Ebene 0"})]})}const ad=({v:t,label:e})=>E.jsxs("span",{className:"whitespace-nowrap",children:[E.jsx("span",{className:"text-amber-500",children:"★".repeat(Math.round(t))}),E.jsx("span",{className:"text-slate-300",children:"★".repeat(5-Math.round(t))}),e?E.jsx("span",{className:"ml-1 text-xs text-slate-500",children:e}):null]}),jt=({children:t,tone:e})=>E.jsx("span",{className:"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold "+(e||"bg-slate-100 text-slate-700"),children:t});function kR(){try{const t=localStorage.getItem("hubelino-gen-v1");if(t)return JSON.parse(t)}catch{}return null}function BR(t){try{localStorage.setItem("hubelino-gen-v1",JSON.stringify(t,(e,n)=>e==="mesh"||e==="restoreFailed"?void 0:n))}catch{}}const od=()=>Math.random().toString(36).slice(2,8);function zR(){var un,V,dn,ct,ut;const t=ge.useMemo(kR,[]),[e,n]=ge.useState((t==null?void 0:t.size)||"gross"),[i,r]=ge.useState((t==null?void 0:t.style)||"gemischt"),s=t?Et[t.presetId]?t.presetId:"custom":"maxi213",[a,o]=ge.useState(s),[l,c]=ge.useState((t==null?void 0:t.inv)||(Et[s]||Et.maxi213).inv),[d,u]=ge.useState((t==null?void 0:t.parts)||[]),f=ge.useMemo(()=>d.filter(U=>!U.pending&&(!U.dims||U.mesh)),[d]),p=[...Jf,...f.map(U=>U.shape==="network"?Lv(U):Iv(U))];ge.useEffect(()=>{let U=!0;const fe=d.filter(Me=>!Me.mesh&&Me.dims&&!Me.restoreFailed);if(fe.length)return Promise.all(fe.map(async Me=>{try{const Ce=await Mo(Me.id);if(Ce)return KA(Me,Ce)}catch{}return{...Me,restoreFailed:!0}})).then(Me=>{U&&u(Ce=>Ce.map(N=>Me.find(T=>T.id===N.id)||N))}),()=>{U=!1}},[d]);const[m,v]=ge.useState((t==null?void 0:t.limits)||{}),[g,h]=ge.useState((t==null?void 0:t.seed)||od()),[x,S]=ge.useState(""),[y,b]=ge.useState("plan"),[w,_]=ge.useState((t==null?void 0:t.marbleOn)!==!1),[M,P]=ge.useState((t==null?void 0:t.persp)||((t==null?void 0:t.view)==="2d"?"draufsicht":"anleitung")),[C,D]=ge.useState(null),[R,L]=ge.useState(null),[k,z]=ge.useState(1),[I,H]=ge.useState(null),[O,B]=ge.useState((t==null?void 0:t.history)||[]),[W,q]=ge.useState(""),[ee,J]=ge.useState((t==null?void 0:t.modelId)||null),[X,le]=ge.useState(0),[re,xe]=ge.useState(0),de=sd[M]||sd.anleitung,Ue=C??de.az,Mt=R??de.el,Fe=U=>{P(U),D(null),L(null)},Je=(U,fe)=>{P(null),D(((Ue+U)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)),L(Math.max(5,Math.min(88,Mt+fe)))};ge.useEffect(()=>{BR({size:e,style:i,presetId:a,inv:l,parts:d,limits:m,seed:g,marbleOn:w,persp:M,zoom:k,history:O,modelId:ee})},[e,i,a,l,d,m,g,w,M,k,O,ee]),ge.useEffect(()=>{if(!W)return;const U=setTimeout(()=>q(""),3e3);return()=>clearTimeout(U)},[W]);const lt=ge.useMemo(()=>{if(d.some(U=>U.dims&&!U.mesh&&!U.restoreFailed))return{error:"Druckteile werden lokal eingelesen …"};if(d.some(U=>{var fe;return(U.pending||U.restoreFailed)&&((fe=m[U.id])==null?void 0:fe.min)>0}))return{error:"Ein Pflichtteil ist noch nicht planbar. Prüfe den Import unter Mein Bestand."};try{return hR(e,i,l,g,{limits:m,parts:f})}catch(U){return{error:"Unerwarteter Fehler: "+U.message}}},[e,i,l,d,m,g]),Xe=ge.useMemo(()=>MR.map(U=>{try{return{model:U,plan:ER(U)}}catch(fe){return{model:U,plan:{error:"Unerwarteter Fehler: "+fe.message}}}}),[]),Rt=Xe.find(U=>U.model.id===ee)||null,Be=Rt?Rt.model:null,ce=Rt?Rt.plan:lt;ge.useEffect(()=>{xe(0),le(0)},[ce]);const nt=Be&&Et[Be.set]?Et[Be.set].inv:l;ge.useEffect(()=>{H(null)},[ce]),ge.useEffect(()=>{y==="check"&&(Be||!ce.ok)&&b("plan")},[y,Be,ce]);const vn=U=>{o(U),c({...Et[U].inv,...Object.fromEntries(d.map(fe=>[fe.id,l[fe.id]]))})},It=U=>{!ce.ok||Be||(B([{name:ce.name,seed:g,size:e,style:i,parts:d,limits:m,inv:l,presetId:a,verdict:U,ts:Date.now()},...O].slice(0,30)),q(U==="ok"?"Toll! Die Bahn ist im Verlauf gespeichert, ihr könnt sie dort wieder öffnen.":"Notiert! Die Bahn ist im Verlauf gespeichert."))},cn=U=>ce.ok&&ce.used[U]||0,Sn=[{id:"plan",label:"🗺️ Bauplan"},...!Be&&ce.ok?[{id:"check",label:"🔬 Bahn prüfen"}]:[],{id:"physics",label:"⚙️ Physik"},{id:"models",label:"📖 Fertige Anleitungen"},{id:"steps",label:"🧱 Schritt für Schritt"},{id:"parts",label:"📋 Stückliste"},{id:"inv",label:"🧰 Mein Bestand"},{id:"hist",label:"📜 Verlauf"}];return E.jsx("div",{className:"min-h-screen bg-gradient-to-b from-sky-50 via-amber-50 to-emerald-50 text-slate-800",children:E.jsxs("div",{className:"max-w-5xl mx-auto px-4 py-6 space-y-5",children:[E.jsxs("header",{className:"flex flex-wrap items-center gap-3",children:[E.jsx("div",{className:"text-4xl",children:"🎢"}),E.jsxs("div",{className:"flex-1 min-w-[240px]",children:[E.jsx("h1",{className:"text-2xl font-extrabold tracking-tight",children:"Marvelous Marbles"}),E.jsx("p",{className:"text-sm text-slate-500",children:"Zufällige Kugelbahn-Baupläne, die genau in euer Set passen. Nie wieder ohne Anleitung bauen!"})]}),E.jsx("button",{onClick:()=>{h(od()),q(""),J(null)},className:"rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold px-5 py-2.5 shadow transition",children:"🎲 Neue Bahn"})]}),Be?E.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-wrap gap-3 items-center",children:[E.jsx("div",{className:"text-3xl",children:"📖"}),E.jsxs("div",{className:"flex-1 min-w-[240px]",children:[E.jsxs("div",{className:"font-extrabold",children:["Fertige Anleitung: „",Be.name,"“"]}),E.jsx("div",{className:"text-sm text-slate-500",children:Be.desc}),E.jsxs("div",{className:"text-xs text-slate-400 mt-0.5",children:["Passend für: ",(un=Et[Be.set])==null?void 0:un.label]})]}),E.jsxs("label",{className:"flex items-center gap-1.5 text-sm text-slate-600 select-none cursor-pointer",children:[E.jsx("input",{type:"checkbox",checked:w,onChange:U=>_(U.target.checked)}),"🟡 Kugel"]}),E.jsx("button",{onClick:()=>b("models"),className:"rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2 text-sm",children:"📖 Übersicht"}),E.jsx("button",{onClick:()=>J(null),className:"rounded-full bg-slate-800 hover:bg-slate-700 text-white font-bold px-4 py-2 text-sm",children:"✖ Schließen"})]}):E.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-wrap gap-4 items-end",children:[E.jsxs("div",{children:[E.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Größe"}),E.jsx("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",children:Object.entries(Qf).map(([U,fe])=>E.jsxs("button",{onClick:()=>n(U),className:"px-3.5 py-2 text-sm font-semibold "+(e===U?"bg-slate-800 text-white":"bg-white text-slate-600 hover:bg-slate-50"),children:[fe.emoji," ",fe.label]},U))})]}),E.jsxs("div",{children:[E.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Stil"}),E.jsx("select",{value:i,onChange:U=>r(U.target.value),className:"rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold bg-white",children:Object.entries(oR).map(([U,fe])=>E.jsx("option",{value:U,children:fe},U))})]}),E.jsxs("div",{children:[E.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Mein Set"}),E.jsxs("select",{value:a,onChange:U=>vn(U.target.value),className:"rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold bg-white max-w-[260px]",children:[Object.entries(Et).map(([U,fe])=>E.jsx("option",{value:U,children:fe.label},U)),a==="custom"?E.jsx("option",{value:"custom",children:"Eigener Bestand"}):null]})]}),E.jsxs("div",{children:[E.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Code der Bahn"}),E.jsxs("div",{className:"flex items-center gap-2",children:[E.jsx("input",{value:g,onChange:U=>h(U.target.value||"x"),className:"rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono w-28 bg-white"}),E.jsxs("label",{className:"flex items-center gap-1.5 text-sm text-slate-600 select-none cursor-pointer",children:[E.jsx("input",{type:"checkbox",checked:w,onChange:U=>_(U.target.checked)}),"🟡 Kugel"]})]})]})]}),W?E.jsx("div",{className:"rounded-xl bg-emerald-100 text-emerald-800 text-sm font-semibold px-4 py-2.5",children:W}):null,E.jsx("div",{className:"flex flex-wrap gap-2",children:Sn.map(U=>E.jsx("button",{onClick:()=>b(U.id),className:"rounded-full px-4 py-2 text-sm font-bold transition "+(y===U.id?"bg-slate-800 text-white shadow":"bg-white text-slate-600 hover:bg-slate-100"),children:U.label},U.id))}),y==="check"&&ce.ok&&!Be?E.jsx(FA,{plan:ce,seed:g}):E.jsx(QA,{active:y==="physics",parts:d,selected:x,select:S}),ce.error&&y!=="physics"?E.jsxs("div",{className:"bg-white rounded-2xl shadow p-6",children:[E.jsx("div",{className:"text-3xl mb-2",children:"🤔"}),E.jsx("h2",{className:"font-bold text-lg mb-1",children:Be?"Diese fertige Anleitung ist leider fehlerhaft":"Hier ist der Generator nicht losgefahren"}),E.jsx("p",{className:"text-sm text-slate-600 mb-4",children:ce.error}),E.jsx("div",{className:"flex gap-2",children:Be?E.jsx("button",{onClick:()=>{J(null),b("models")},className:"rounded-full bg-slate-800 text-white font-bold px-4 py-2 text-sm",children:"📖 Zur Übersicht"}):E.jsxs(E.Fragment,{children:[E.jsx("button",{onClick:()=>h(od()),className:"rounded-full bg-amber-400 hover:bg-amber-300 font-bold px-4 py-2 text-sm",children:"🎲 Neue Bahn"}),E.jsx("button",{onClick:()=>b("inv"),className:"rounded-full bg-slate-800 text-white font-bold px-4 py-2 text-sm",children:"Bestand prüfen"})]})})]}):null,y==="plan"&&ce.ok?E.jsxs("div",{className:"space-y-5",children:[E.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[E.jsxs("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2 mb-3",children:[E.jsxs("h2",{className:"text-xl font-extrabold",children:["„",ce.name,"“"]}),ce.network?E.jsxs(jt,{children:["Einläufe ",ce.network.inputs," · Ziele ",ce.network.outputs]}):E.jsxs(E.Fragment,{children:[E.jsxs(jt,{tone:"bg-emerald-100 text-emerald-700",children:[E.jsx(ad,{v:ce.stats.fun})," Spannung"]}),E.jsxs(jt,{tone:"bg-sky-100 text-sky-700",children:["Schwierigkeit: ",E.jsx(ad,{v:ce.stats.diff})]})]}),Be?E.jsxs(jt,{tone:"bg-sky-100 text-sky-700",children:["Set: ",(V=Et[Be.set])==null?void 0:V.label]}):E.jsxs(jt,{children:["Code: ",E.jsx("span",{className:"font-mono",children:g})]})]}),E.jsxs("div",{className:"flex flex-wrap gap-2 mb-4 text-xs",children:[E.jsxs(jt,{tone:"bg-amber-100 text-amber-800",children:[ce.pieces.length," Bauteile"]}),E.jsxs(jt,{tone:"bg-amber-100 text-amber-800",children:["Start: Ebene ",ce.startLevel," (",ce.startLevel," Bausteine hoch)"]}),E.jsxs(jt,{tone:"bg-amber-100 text-amber-800",children:[ce.stats.turns," Kurven & Kehren"]}),E.jsxs(jt,{tone:"bg-amber-100 text-amber-800",children:[ce.stats.slides," Rutschen"]}),ce.stats.crossings>0?E.jsxs(jt,{tone:"bg-purple-100 text-purple-700",children:[ce.stats.crossings,"× Über-/Unterführung!"]}):null,ce.tun>0?E.jsxs(jt,{tone:"bg-blue-100 text-blue-700",children:[ce.tun," Tunnel"]}):null,E.jsxs(jt,{tone:"bg-orange-100 text-orange-800",children:[ce.towers.length," Stütztürme (ca. ",ce.bricks," Bausteine)"]})]}),E.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-4",children:[E.jsx("div",{className:"flex flex-wrap rounded-xl overflow-hidden border border-slate-200",children:Object.entries(sd).map(([U,fe])=>E.jsx("button",{onClick:()=>Fe(U),title:fe.hint,className:"px-3.5 py-2 text-sm font-semibold border-l border-slate-200 first:border-l-0 "+(M===U?"bg-slate-800 text-white":"bg-white text-slate-600 hover:bg-slate-50"),children:fe.label},U))}),E.jsxs("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",title:"Ansicht drehen",children:[E.jsx("button",{onClick:()=>Je(-Math.PI/12,0),title:"Nach links drehen",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50",children:"⟲"}),E.jsx("button",{onClick:()=>Je(Math.PI/12,0),title:"Nach rechts drehen",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⟳"}),E.jsx("button",{onClick:()=>Je(0,10),title:"Höher / von oben",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⬆︎"}),E.jsx("button",{onClick:()=>Je(0,-10),title:"Tiefer / auf Augenhöhe",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⬇︎"}),E.jsx("button",{onClick:()=>z(U=>Math.max(.4,U*.85)),title:"Näher ran",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"➕"}),E.jsx("button",{onClick:()=>z(U=>Math.min(3,U*1.18)),title:"Weiter weg",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"➖"})]}),E.jsx("span",{className:"text-xs text-slate-400",children:"Echte 3D-Ansicht (Three.js): Perspektive wählen oder mit den Pfeilen drehen – die Draufsicht ist eine Perspektive davon."})]}),E.jsxs("div",{children:[E.jsx(rd,{plan:ce,az:Ue,el:Mt,zoom:k,routeIndex:X,marble:w&&(!ce.network||I==null||I>=ce.pieces.length),showTowers:!0,upto:I}),E.jsxs("div",{className:"mt-3 flex items-center gap-3",children:[E.jsx("span",{className:"text-xs font-semibold text-slate-600 shrink-0",children:"🏗️ Baustand:"}),E.jsx("input",{type:"range",min:0,max:ce.pieces.length,value:I??ce.pieces.length,onChange:U=>H(+U.target.value),className:"w-full max-w-md accent-slate-800"}),E.jsxs("span",{className:"text-xs text-slate-500 shrink-0",children:["Schritt ",I??ce.pieces.length," von ",ce.pieces.length,I!=null&&I<ce.pieces.length?" – Rest als Schatten":""]})]})]}),E.jsxs("div",{className:"mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500",children:[E.jsxs("span",{children:[E.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#F5C400] align-middle"})," Bahnen & Kreuzung"]}),E.jsxs("span",{children:[E.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#E30613] align-middle"})," Kurven"]}),E.jsxs("span",{children:[E.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#0061A8] align-middle"})," Kehren & Kurvenrutschen"]}),E.jsxs("span",{children:[E.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#008D36] align-middle"})," Rutschen & Wenderutschen"]}),E.jsxs("span",{children:[E.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#607D8B] align-middle"})," Tunneldach"]}),E.jsxs("span",{children:[E.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#90A4AE] align-middle"})," Start/Ziel"]}),E.jsxs("span",{children:[E.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-white border border-slate-300 align-middle"})," Stützturm aus weißen Bausteinen (Zahl = Höhe)"]}),ce.network?E.jsx("span",{children:"Violett zeigt dein Druckteil. Die Kugel folgt einem möglichen Weg. Tempo und Ausgang sind nicht vorhergesagt."}):E.jsx("span",{children:"Die Animation zeigt den geplanten Weg. Im Tab „Physik“ kannst du einzelne Teile prüfen."})]})]}),ce.network?E.jsxs("div",{className:"rounded-2xl bg-violet-50 p-5 text-sm",children:[E.jsxs("label",{className:"block font-bold mb-2",children:["Kugelweg ansehen",E.jsx("select",{className:"ml-2 border rounded p-1",value:X,onChange:U=>{le(Number(U.target.value)),H(null),_(!0)},children:ce.network.edges.map((U,fe)=>E.jsxs("option",{value:fe,children:["Einlauf ",U.inlet," → Ziel ",U.outlet]},fe))})]}),"Platzbedarf mit Rand: ",ce.bbox[2]," × ",ce.bbox[3]," Noppen. Starte die Kugel an einer Einlaufrutsche. Die Analyse findet ",ce.network.edges.length," mögliche Verbindungen. Welche die Kugel nimmt, zeigt erst der echte Versuch. Zum Ausschließen unter „Mein Bestand“ das Minimum löschen und Maximum 0 setzen."]}):E.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[E.jsx("h3",{className:"font-bold mb-2",children:"Höhenprofil"}),E.jsx(OR,{plan:ce}),E.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"Jeder grüne Punkt ist eine Rutsche: Die Kugel fällt dabei um eine Baustein-Höhe."})]}),E.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[E.jsx("h3",{className:"font-bold mb-3",children:"🔍 Kugel-Check"}),E.jsxs("ul",{className:"space-y-2 text-sm",children:[ce.network?E.jsxs("li",{children:["Entwurf mit ",ce.network.outputs," Ausläufen. Bitte prüfe die Anschlüsse, die Stützen und den Kugellauf am echten Modell."]}):E.jsxs(E.Fragment,{children:[E.jsxs("li",{className:"flex gap-2",children:[E.jsx("span",{children:"✅"}),E.jsxs("span",{children:["Die Bahn führt stetig abwärts, von Ebene ",ce.startLevel," bis Ebene 0. Die Kugel muss nie bergauf."]})]}),E.jsxs("li",{className:"flex gap-2",children:[E.jsx("span",{children:"✅"}),E.jsxs("span",{children:["Alle ",ce.stats.trackUsed," Bahnelemente + Start und Ziel ",Be?"passen komplett in euer Set ("+(((dn=Et[Be.set])==null?void 0:dn.label)||"")+")":"stammen aus eurem Bestand, nichts fehlt","."]})]}),E.jsxs("li",{className:"flex gap-2",children:[E.jsx("span",{children:"✅"}),E.jsx("span",{children:"Die belegten Rasterfelder wurden bei der Planung geprüft. Den Kugellauf kannst du bei generierten Bahnen unter „Bahn prüfen“ testen."})]}),ce.stats.crossings>0?E.jsxs("li",{className:"flex gap-2",children:[E.jsx("span",{children:"🤩"}),E.jsxs("span",{children:["Spannend: Die Kugel fährt ",ce.stats.crossings===1?"einmal":ce.stats.crossings+"mal"," unter einer anderen Bahnebene hindurch oder darüber hinweg!"]})]}):null,ce.maxFlat>24?E.jsxs("li",{className:"flex gap-2",children:[E.jsx("span",{children:"⚠️"}),E.jsxs("span",{children:["Längere flache Strecke (",Math.round(ce.maxFlat)," Noppen ohne Gefälle): Die Kugel wird dort sichtbar langsamer. Wenn ihr mehr Schwung wollt, baut an der Stelle eine Extra-Rutsche ein."]})]}):E.jsxs("li",{className:"flex gap-2",children:[E.jsx("span",{children:"✅"}),E.jsx("span",{children:"Die flachen Zwischenstrecken sind kurz genug, damit die Kugel gut in Schwung bleibt."})]}),(ct=ce.checks)!=null&&ct.ok?E.jsxs("li",{className:"flex gap-2",children:[E.jsx("span",{children:"✅"}),E.jsxs("span",{children:["Automatisch nachgerechnet: Alle ",ce.pieces.length," Teile schließen lückenlos aneinander an, keines kollidiert, und die Kugel kommt genau auf Ebene 0 an."]})]}):null]}),nt.bricks>0&&ce.bricks>nt.bricks?E.jsxs("li",{className:"flex gap-2",children:[E.jsx("span",{children:"⚠️"}),E.jsxs("span",{children:["Für die Stütztürme braucht ihr ca. ",ce.bricks," Bausteine, im Set sind ",nt.bricks,". Ergänzt einfach mit euren übrigen Duplo-Steinen."]})]}):nt.bricks===0?E.jsxs("li",{className:"flex gap-2",children:[E.jsx("span",{children:"ℹ️"}),E.jsxs("span",{children:["Für die ",ce.towers.length," Stütztürme braucht ihr ca. ",ce.bricks," Bausteine: Nutzt dafür eure vorhandenen Klemmbausteine (Duplo)."]})]}):E.jsxs("li",{className:"flex gap-2",children:[E.jsx("span",{children:"✅"}),E.jsxs("span",{children:["Stütztürme: ca. ",ce.bricks," von ",nt.bricks," Bausteinen werden gebraucht."]})]})]}),Be?null:E.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2",children:[E.jsx("span",{className:"text-sm font-semibold mr-1",children:"Habt ihr sie gebaut? Wie war sie?"}),E.jsx("button",{onClick:()=>It("ok"),className:"rounded-full bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-bold px-4 py-2",children:"🏆 Läuft super!"}),E.jsx("button",{onClick:()=>It("fix"),className:"rounded-full bg-orange-500 hover:bg-orange-400 text-white text-sm font-bold px-4 py-2",children:"🔧 Muss umgebaut werden"})]})]}),E.jsxs("div",{className:"bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 leading-relaxed",children:[E.jsx("b",{children:"Tipp zum Bauen:"})," Legt zuerst die Grundplatte(n) oder baut frei auf dem Tisch. Die weißen Türme im Plan zeigen, wo Stütztürme stehen (Zahl = Höhe in Bausteinen). Rutscht eine Bahn unter einer anderen hindurch, steht der Turm etwas versetzt daneben. Und: Der Plan ist ein Vorschlag, wenn etwas nicht sofort klappt, darf die Bahn ruhig leicht abweichen, Hauptsache, die Kugel rollt!"]})]}):null,y==="models"?E.jsxs("div",{className:"space-y-5",children:[E.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[E.jsx("h3",{className:"font-bold mb-1",children:"📖 Fertige Bauanleitungen"}),E.jsx("p",{className:"text-sm text-slate-600 mb-2",children:"Feste Modelle zum Nachbauen – ganz ohne Würfeln. Wählt eine Anleitung aus, seht euch das fertige Bauwerk in der 3D-Ansicht an und baut es Schritt für Schritt nach."}),E.jsxs("p",{className:"text-xs text-slate-500 leading-relaxed",children:["Die ",E.jsx("b",{children:"offiziellen Original-Anleitungen von Hubelino"})," (PDFs zu allen Sets) findet ihr auf"," ",E.jsx("a",{href:"https://www.hubelino.de/anleitungen/",target:"_blank",rel:"noreferrer",className:"text-sky-700 underline",children:"hubelino.de/anleitungen"}),". Sie sind urheberrechtlich geschützt und werden deshalb hier verlinkt statt kopiert. Die Modelle unten sind eigene Entwürfe im Hubelino-Stil mit denselben Teile-Farben wie im Generator."]})]}),E.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:Xe.map(({model:U,plan:fe})=>{var Me,Ce,N,T;return E.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-col",children:[E.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-1",children:[E.jsx("span",{className:"font-bold",children:U.name}),fe.ok?E.jsx(ad,{v:fe.stats.diff,label:"Schwierigkeit"}):null,Be&&Be.id===U.id?E.jsx(jt,{tone:"bg-emerald-100 text-emerald-700",children:"geöffnet"}):null]}),E.jsx("p",{className:"text-xs text-slate-500 mb-2",children:U.desc}),fe.ok?E.jsxs(E.Fragment,{children:[E.jsx(rd,{plan:fe,mini:!0,az:.61,el:32,zoom:1.15,marble:!1,showTowers:!0}),E.jsxs("div",{className:"flex flex-wrap gap-1.5 my-2 text-[11px]",children:[E.jsxs(jt,{tone:"bg-amber-100 text-amber-800",children:[fe.pieces.length," Bauteile"]}),E.jsxs(jt,{tone:"bg-amber-100 text-amber-800",children:["Start: Ebene ",fe.startLevel]}),fe.stats.crossings>0?E.jsxs(jt,{tone:"bg-purple-100 text-purple-700",children:[fe.stats.crossings,"× Über-/Unterführung"]}):null,fe.tun>0?E.jsxs(jt,{tone:"bg-blue-100 text-blue-700",children:[fe.tun," Tunnel"]}):null,(Me=fe.checks)!=null&&Me.ok?E.jsx(jt,{tone:"bg-emerald-100 text-emerald-700",children:"✅ geprüft"}):null]}),(N=(Ce=fe.checks)==null?void 0:Ce.warnings)!=null&&N.length?E.jsxs("p",{className:"text-[11px] text-amber-600 mb-2",children:["⚠ ",fe.checks.warnings[0]]}):null,E.jsxs("div",{className:"text-xs text-slate-400 mb-2",children:["Passt in: ",(T=Et[U.set])==null?void 0:T.label]}),E.jsx("button",{onClick:()=>{J(U.id),b("plan")},className:"mt-auto rounded-full bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold px-4 py-2",children:"▶ Anleitung ansehen"})]}):E.jsxs("p",{className:"text-sm text-red-500",children:["⚠️ ",fe.error]})]},U.id)})})]}):null,y==="steps"&&ce.ok?E.jsxs("div",{className:"space-y-5",children:[E.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[E.jsxs("h3",{className:"font-bold mb-2",children:["So baut ihr die „",ce.name,"“"]}),E.jsxs("ol",{className:"list-decimal ml-5 text-sm space-y-1 text-slate-600",children:[E.jsx("li",{children:"Sucht euch die Teile aus der Stückliste zusammen (Tab Stückliste)."}),E.jsx("li",{children:ce.network?"Baut die Ausläufe mit Zielen. Setzt das Druckteil dazwischen und stützt die Einlaufrutschen ab.":"Baut zuerst alle Stütztürme. Steckt dann die Bahnelemente der Reihe nach, vom Start zum Ziel."}),E.jsx("li",{children:"Die Positionsangabe zeigt, wo das Teil liegt: Spalte = Buchstabe (von links), Reihe = Zahl (von oben). Klickt eine Schritt-Karte an, dann zeigt die 3D-Ansicht oben das Teil orange hervorgehoben und die bisher gebaute Bahn."}),!ce.network&&E.jsx("li",{children:"Zuletzt Tunneldächer aufstecken, Kugel aufs Startstück, los geht's!"})]})]}),E.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[E.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-3",children:[E.jsxs("h3",{className:"font-bold",children:["3D-Ansicht – Schritt ",Math.min(re,ce.pieces.length-1)+1," von ",ce.pieces.length]}),E.jsxs("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",children:[E.jsx("button",{onClick:()=>xe(U=>Math.max(0,U-1)),className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50",children:"⟲ Zurück"}),E.jsx("button",{onClick:()=>xe(U=>Math.min(ce.pieces.length-1,U+1)),className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"Weiter ⟳"})]})]}),E.jsx(rd,{plan:ce,upto:Math.min(re,ce.pieces.length-1),hl:Math.min(re,ce.pieces.length-1),az:.61,el:30,zoom:1,marble:!1,showTowers:!0}),E.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"Orange: das Teil aus dem gewählten Schritt. Halbtransparent: Rest der Bahn, der noch fehlt."})]}),E.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[E.jsxs("h3",{className:"font-bold mb-3",children:["Phase 1: Stütztürme (",ce.towers.length," Stück, ca. ",ce.bricks," Bausteine)"]}),E.jsx("div",{className:"grid sm:grid-cols-2 gap-2",children:ce.towers.map((U,fe)=>E.jsxs("div",{className:"flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-sm",children:[E.jsxs("span",{className:"font-bold text-amber-700",children:[fe+1,"."]}),E.jsxs("span",{children:["Turm aus ",E.jsx("b",{children:U.h})," Bausteinen bei ",E.jsx("b",{children:d0(U.cell)})]}),U.shifted?E.jsx("span",{className:"text-xs text-red-500 font-semibold",children:"⚠ läuft Bahn drunter: versetzen"}):null]},fe))}),E.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"Tipp: Türme aus 2×2 oder 2×4 Steinen, oben eine flache Auflagefläche. Bei langen Bahnen mittig einen Extra-Stein, wenn etwas wackelt."})]}),E.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:ce.pieces.map((U,fe)=>{const Me=fe+1,Ce=U.k==="start"||U.k==="end"?Ac.start:U.def.color||Ac[U.k],N=U.k==="start",T=U.k==="end";return E.jsxs("div",{onClick:()=>xe(fe),className:"bg-white rounded-2xl shadow p-4 cursor-pointer transition "+(re===fe?"ring-2 ring-orange-400":"hover:shadow-md"),children:[E.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[E.jsx("span",{className:"w-7 h-7 rounded-full bg-slate-800 text-white text-xs font-bold flex items-center justify-center shrink-0",children:Me}),E.jsx("span",{className:"w-3.5 h-3.5 rounded-sm shrink-0",style:{background:Ce}}),E.jsxs("span",{className:"font-bold text-sm",children:[U.label&&U.label+" · ",N?"Startstück auf den höchsten Turm":T?"Zielstück: Kugel fängt hier":"1× "+U.def.name+" ("+U.def.size+")"]})]}),E.jsxs("div",{className:"text-xs text-slate-600 space-y-0.5",children:[E.jsxs("div",{children:["📍 Position: ",E.jsx("b",{children:d0([U.ox,U.oy])})]}),T?null:E.jsxs("div",{children:["🧭 Ausrichtung: ",E.jsx("b",{children:FR[U.dir]})]}),E.jsxs("div",{children:["📶 Ebene: ",E.jsx("b",{children:U.drop?U.level+" → "+(U.level-U.drop):""+U.level})]}),U.tunnel?E.jsx("div",{className:"text-blue-700 font-semibold",children:"🚇 Danach das Tunneldach aufstecken!"}):null]})]},fe)})})]}):null,y==="parts"&&ce.ok?E.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[E.jsxs("h3",{className:"font-bold mb-3",children:["Stückliste für die „",ce.name,"“"]}),Be?E.jsxs("p",{className:"text-xs text-slate-500 mb-2",children:["Das Modell passt komplett in: ",E.jsx("b",{children:(ut=Et[Be.set])==null?void 0:ut.label})]}):null,E.jsxs("table",{className:"w-full text-sm",children:[E.jsx("thead",{children:E.jsxs("tr",{className:"text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100",children:[E.jsx("th",{className:"py-2",children:"Teil"}),E.jsx("th",{className:"py-2",children:"Größe"}),E.jsx("th",{className:"py-2 text-center",children:"gebraucht"}),E.jsx("th",{className:"py-2 text-center",children:Be?"im Set":"im Bestand"}),E.jsx("th",{className:"py-2"})]})}),E.jsx("tbody",{children:(Be?Jf:p).map(U=>{const fe=U.inv==="bricks",Me=U.inv==="kugeln",Ce=fe?ce.bricks:Me?1:U.inv==="tunnel"?ce.tun:cn(U.inv),N=nt[U.inv]||0;if(!(Ce>0||!fe&&!Me))return null;const K=fe&&N===0||N>=Ce;return E.jsxs("tr",{className:"border-b border-slate-50",children:[E.jsxs("td",{className:"py-2 flex items-center gap-2",children:[E.jsx("span",{className:"w-3.5 h-3.5 rounded-sm border border-slate-300",style:{background:U.color}}),U.name]}),E.jsx("td",{className:"py-2 text-slate-500",children:U.size}),E.jsx("td",{className:"py-2 text-center font-bold",children:fe?"ca. "+Ce:Ce}),E.jsx("td",{className:"py-2 text-center text-slate-500",children:N===0?fe?"0 (Duplo ergänzen)":"0":N}),E.jsx("td",{className:"py-2 text-center",children:K?"✅":"⚠️"})]},U.inv)})})]}),E.jsx("p",{className:"text-xs text-slate-500 mt-3",children:"Legt alle Teile bereit, bevor ihr anfangt: Dann geht das Bauen viel schneller. Die Kugeln sind natürlich nur zum Spielen, nicht zum Verbauen. 😉"})]}):null,y==="inv"?E.jsxs("div",{className:"space-y-4",children:[E.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[E.jsx("h3",{className:"font-bold mb-1",children:"Was habt ihr zu Hause?"}),E.jsx("p",{className:"text-sm text-slate-600 mb-3",children:"Wählt ein Set als Vorlage oder zählt eure Teile und stellt die Zahlen unten ein. Der Generator baut nur mit dem, was ihr wirklich habt."}),E.jsxs("div",{className:"flex flex-wrap gap-2",children:[Object.entries(Et).map(([U,fe])=>E.jsx("button",{onClick:()=>vn(U),className:"rounded-full px-4 py-2 text-sm font-semibold "+(a===U?"bg-slate-800 text-white":"bg-slate-100 hover:bg-slate-200 text-slate-700"),children:fe.label},U)),a==="custom"?E.jsx("span",{className:"rounded-full px-4 py-2 text-sm font-semibold bg-slate-800 text-white",children:"Eigener Bestand"}):null]}),Et[a]?E.jsxs("p",{className:"text-xs text-slate-500 mt-2",children:[Et[a].official===!1?"Empfohlene Sammlung":"Offizieller Set-Inhalt"," (",Et[a].label,"): ",Et[a].desc]}):null]}),E.jsx(JA,{simulate:U=>{S(U),b("physics")},parts:d,update:U=>{u(fe=>fe.map(Me=>Me.id===U.id?U:Me)),J(null)},test:U=>{v(fe=>({...fe,[U]:{min:1,max:1}})),J(null),b("plan")},save:U=>{u(fe=>[...fe,U]),S(U.id),c(fe=>({...fe,[U.id]:1})),J(null)},remove:U=>{const fe={...l},Me={...m};delete fe[U],delete Me[U],u(d.filter(Ce=>Ce.id!==U)),c(fe),v(Me),J(null)}}),E.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[E.jsx(rR,{rows:p,inv:l,limits:m,plan:lt,onStock:U=>{o("custom"),c(U),J(null)},onLimits:U=>{v(U),J(null)}}),E.jsx("p",{className:"text-xs text-slate-500 mt-3",children:"Hinweis: Die Set-Vorlagen sind die Kugelbahn-Sets von hubelino.de, Stückzahlen aus den Set-Inhaltsangaben des Herstellers. Die kurze, mittlere und lange Bahn entspricht dabei der 4er-, 8er- und 16er-Bahn. Erweiterungen mit Sonderteilen (Trichter, Katapult, Schwinge, Wippe, Weiche, Kugelpumpe) verbaut der Generator nicht. Wenn euer Set anders aussieht (z.B. das neuere pi-System mit anderen Bahnelementen), stellt die Zahlen einfach um. Bei Bausteinen zählt: Jeder Klemmbaustein zählt, auch Duplo von anderen Marken."})]})]}):null,y==="hist"?E.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[E.jsx("h3",{className:"font-bold mb-1",children:"Eure gebauten Bahnen"}),E.jsx("p",{className:"text-sm text-slate-600 mb-4",children:"Nach dem Bauen könnt ihr im Bauplan-Tab bewerten, dann landet die Bahn hier. Der Code benötigt denselben Bestand und dieselben Vorgaben."}),O.length===0?E.jsx("p",{className:"text-sm text-slate-400",children:"Noch nichts gebaut. Los geht's mit „Neue Bahn“! 🎲"}):E.jsx("div",{className:"space-y-2",children:O.map((U,fe)=>{var Me;return E.jsxs("div",{className:"flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 px-4 py-3",children:[E.jsx("span",{className:"text-lg",children:U.verdict==="ok"?"🏆":"🔧"}),E.jsxs("div",{className:"flex-1 min-w-[140px]",children:[E.jsxs("div",{className:"font-bold text-sm",children:["„",U.name,"“"]}),E.jsxs("div",{className:"text-xs text-slate-400",children:[((Me=Qf[U.size])==null?void 0:Me.label)||U.size," · Code ",E.jsx("span",{className:"font-mono",children:U.seed})," · ",new Date(U.ts).toLocaleDateString("de-DE")]})]}),E.jsx("button",{onClick:()=>{U.inv&&(u(U.parts||[]),c(U.inv),o(U.presetId),v(U.limits||{})),n(U.size),r(U.style||"gemischt"),h(U.seed),J(null),b("plan")},className:"rounded-full bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-3.5 py-2",children:"Nochmal bauen"})]},fe)})})]}):null,E.jsx("footer",{className:"text-center text-xs text-slate-400 pt-2 pb-6",children:"Inoffizielles Fan-Tool für Kugelbahn-Fans. Hubelino ist eine Marke der Hubelino GmbH, dieses Tool steht in keiner Verbindung dazu. Alle Pläne sind Vorschläge: Stütztürme immer so bauen, dass nichts kippen kann."})]})})}w_(document.getElementById("root")).render(E.jsx(zR,{}));
