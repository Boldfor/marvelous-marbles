var US=Object.defineProperty;var FS=(t,e,n)=>e in t?US(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var Wo=(t,e,n)=>FS(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function OS(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var $0={exports:{}},Wc={},Y0={exports:{}},st={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lo=Symbol.for("react.element"),BS=Symbol.for("react.portal"),zS=Symbol.for("react.fragment"),HS=Symbol.for("react.strict_mode"),GS=Symbol.for("react.profiler"),VS=Symbol.for("react.provider"),WS=Symbol.for("react.context"),jS=Symbol.for("react.forward_ref"),XS=Symbol.for("react.suspense"),KS=Symbol.for("react.memo"),$S=Symbol.for("react.lazy"),im=Symbol.iterator;function YS(t){return t===null||typeof t!="object"?null:(t=im&&t[im]||t["@@iterator"],typeof t=="function"?t:null)}var Z0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},q0=Object.assign,J0={};function da(t,e,n){this.props=t,this.context=e,this.refs=J0,this.updater=n||Z0}da.prototype.isReactComponent={};da.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};da.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Q0(){}Q0.prototype=da.prototype;function Eh(t,e,n){this.props=t,this.context=e,this.refs=J0,this.updater=n||Z0}var bh=Eh.prototype=new Q0;bh.constructor=Eh;q0(bh,da.prototype);bh.isPureReactComponent=!0;var rm=Array.isArray,ex=Object.prototype.hasOwnProperty,Th={current:null},tx={key:!0,ref:!0,__self:!0,__source:!0};function nx(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)ex.call(e,i)&&!tx.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Lo,type:t,key:s,ref:a,props:r,_owner:Th.current}}function ZS(t,e){return{$$typeof:Lo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Ah(t){return typeof t=="object"&&t!==null&&t.$$typeof===Lo}function qS(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var sm=/\/+/g;function hu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?qS(""+t.key):e.toString(36)}function Fl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Lo:case BS:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+hu(a,0):i,rm(r)?(n="",t!=null&&(n=t.replace(sm,"$&/")+"/"),Fl(r,e,n,"",function(c){return c})):r!=null&&(Ah(r)&&(r=ZS(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(sm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",rm(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+hu(s,o);a+=Fl(s,e,n,l,r)}else if(l=YS(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+hu(s,o++),a+=Fl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function jo(t,e,n){if(t==null)return t;var i=[],r=0;return Fl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function JS(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Mn={current:null},Ol={transition:null},QS={ReactCurrentDispatcher:Mn,ReactCurrentBatchConfig:Ol,ReactCurrentOwner:Th};function ix(){throw Error("act(...) is not supported in production builds of React.")}st.Children={map:jo,forEach:function(t,e,n){jo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return jo(t,function(){e++}),e},toArray:function(t){return jo(t,function(e){return e})||[]},only:function(t){if(!Ah(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};st.Component=da;st.Fragment=zS;st.Profiler=GS;st.PureComponent=Eh;st.StrictMode=HS;st.Suspense=XS;st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=QS;st.act=ix;st.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=q0({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Th.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)ex.call(e,l)&&!tx.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:Lo,type:t.type,key:r,ref:s,props:i,_owner:a}};st.createContext=function(t){return t={$$typeof:WS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:VS,_context:t},t.Consumer=t};st.createElement=nx;st.createFactory=function(t){var e=nx.bind(null,t);return e.type=t,e};st.createRef=function(){return{current:null}};st.forwardRef=function(t){return{$$typeof:jS,render:t}};st.isValidElement=Ah;st.lazy=function(t){return{$$typeof:$S,_payload:{_status:-1,_result:t},_init:JS}};st.memo=function(t,e){return{$$typeof:KS,type:t,compare:e===void 0?null:e}};st.startTransition=function(t){var e=Ol.transition;Ol.transition={};try{t()}finally{Ol.transition=e}};st.unstable_act=ix;st.useCallback=function(t,e){return Mn.current.useCallback(t,e)};st.useContext=function(t){return Mn.current.useContext(t)};st.useDebugValue=function(){};st.useDeferredValue=function(t){return Mn.current.useDeferredValue(t)};st.useEffect=function(t,e){return Mn.current.useEffect(t,e)};st.useId=function(){return Mn.current.useId()};st.useImperativeHandle=function(t,e,n){return Mn.current.useImperativeHandle(t,e,n)};st.useInsertionEffect=function(t,e){return Mn.current.useInsertionEffect(t,e)};st.useLayoutEffect=function(t,e){return Mn.current.useLayoutEffect(t,e)};st.useMemo=function(t,e){return Mn.current.useMemo(t,e)};st.useReducer=function(t,e,n){return Mn.current.useReducer(t,e,n)};st.useRef=function(t){return Mn.current.useRef(t)};st.useState=function(t){return Mn.current.useState(t)};st.useSyncExternalStore=function(t,e,n){return Mn.current.useSyncExternalStore(t,e,n)};st.useTransition=function(){return Mn.current.useTransition()};st.version="18.3.1";Y0.exports=st;var _e=Y0.exports;const Rh=OS(_e);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ey=_e,ty=Symbol.for("react.element"),ny=Symbol.for("react.fragment"),iy=Object.prototype.hasOwnProperty,ry=ey.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,sy={key:!0,ref:!0,__self:!0,__source:!0};function rx(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)iy.call(e,i)&&!sy.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:ty,type:t,key:s,ref:a,props:r,_owner:ry.current}}Wc.Fragment=ny;Wc.jsx=rx;Wc.jsxs=rx;$0.exports=Wc;var y=$0.exports,sx={exports:{}},Vn={},ax={exports:{}},ox={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(B,k){var X=B.length;B.push(k);e:for(;0<X;){var V=X-1>>>1,J=B[V];if(0<r(J,k))B[V]=k,B[X]=J,X=V;else break e}}function n(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var k=B[0],X=B.pop();if(X!==k){B[0]=X;e:for(var V=0,J=B.length,q=J>>>1;V<q;){var K=2*(V+1)-1,re=B[K],ie=K+1,oe=B[ie];if(0>r(re,X))ie<J&&0>r(oe,re)?(B[V]=oe,B[ie]=X,V=ie):(B[V]=re,B[K]=X,V=K);else if(ie<J&&0>r(oe,X))B[V]=oe,B[ie]=X,V=ie;else break e}}return k}function r(B,k){var X=B.sortIndex-k.sortIndex;return X!==0?X:B.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],f=1,u=null,d=3,h=!1,m=!1,x=!1,g=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(B){for(var k=n(c);k!==null;){if(k.callback===null)i(c);else if(k.startTime<=B)i(c),k.sortIndex=k.expirationTime,e(l,k);else break;k=n(c)}}function w(B){if(x=!1,S(B),!m)if(n(l)!==null)m=!0,H(b);else{var k=n(c);k!==null&&G(w,k.startTime-B)}}function b(B,k){m=!1,x&&(x=!1,p(M),M=-1),h=!0;var X=d;try{for(S(k),u=n(l);u!==null&&(!(u.expirationTime>k)||B&&!C());){var V=u.callback;if(typeof V=="function"){u.callback=null,d=u.priorityLevel;var J=V(u.expirationTime<=k);k=t.unstable_now(),typeof J=="function"?u.callback=J:u===n(l)&&i(l),S(k)}else i(l);u=n(l)}if(u!==null)var q=!0;else{var K=n(c);K!==null&&G(w,K.startTime-k),q=!1}return q}finally{u=null,d=X,h=!1}}var E=!1,_=null,M=-1,N=5,T=-1;function C(){return!(t.unstable_now()-T<N)}function R(){if(_!==null){var B=t.unstable_now();T=B;var k=!0;try{k=_(!0,B)}finally{k?D():(E=!1,_=null)}}else E=!1}var D;if(typeof v=="function")D=function(){v(R)};else if(typeof MessageChannel<"u"){var U=new MessageChannel,O=U.port2;U.port1.onmessage=R,D=function(){O.postMessage(null)}}else D=function(){g(R,0)};function H(B){_=B,E||(E=!0,D())}function G(B,k){M=g(function(){B(t.unstable_now())},k)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(B){B.callback=null},t.unstable_continueExecution=function(){m||h||(m=!0,H(b))},t.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<B?Math.floor(1e3/B):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(B){switch(d){case 1:case 2:case 3:var k=3;break;default:k=d}var X=d;d=k;try{return B()}finally{d=X}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(B,k){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var X=d;d=B;try{return k()}finally{d=X}},t.unstable_scheduleCallback=function(B,k,X){var V=t.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?V+X:V):X=V,B){case 1:var J=-1;break;case 2:J=250;break;case 5:J=1073741823;break;case 4:J=1e4;break;default:J=5e3}return J=X+J,B={id:f++,callback:k,priorityLevel:B,startTime:X,expirationTime:J,sortIndex:-1},X>V?(B.sortIndex=X,e(c,B),n(l)===null&&B===n(c)&&(x?(p(M),M=-1):x=!0,G(w,X-V))):(B.sortIndex=J,e(l,B),m||h||(m=!0,H(b))),B},t.unstable_shouldYield=C,t.unstable_wrapCallback=function(B){var k=d;return function(){var X=d;d=k;try{return B.apply(this,arguments)}finally{d=X}}}})(ox);ax.exports=ox;var ay=ax.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oy=_e,zn=ay;function Se(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var lx=new Set,eo={};function cs(t,e){Qs(t,e),Qs(t+"Capture",e)}function Qs(t,e){for(eo[t]=e,t=0;t<e.length;t++)lx.add(e[t])}var $i=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Td=Object.prototype.hasOwnProperty,ly=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,am={},om={};function cy(t){return Td.call(om,t)?!0:Td.call(am,t)?!1:ly.test(t)?om[t]=!0:(am[t]=!0,!1)}function uy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function dy(t,e,n,i){if(e===null||typeof e>"u"||uy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function wn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var rn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){rn[t]=new wn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];rn[e]=new wn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){rn[t]=new wn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){rn[t]=new wn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){rn[t]=new wn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){rn[t]=new wn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){rn[t]=new wn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){rn[t]=new wn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){rn[t]=new wn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Ch=/[\-:]([a-z])/g;function Ph(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Ch,Ph);rn[e]=new wn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Ch,Ph);rn[e]=new wn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Ch,Ph);rn[e]=new wn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){rn[t]=new wn(t,1,!1,t.toLowerCase(),null,!1,!1)});rn.xlinkHref=new wn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){rn[t]=new wn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Nh(t,e,n,i){var r=rn.hasOwnProperty(e)?rn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(dy(e,n,r,i)&&(n=null),i||r===null?cy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Qi=oy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Xo=Symbol.for("react.element"),Cs=Symbol.for("react.portal"),Ps=Symbol.for("react.fragment"),Dh=Symbol.for("react.strict_mode"),Ad=Symbol.for("react.profiler"),cx=Symbol.for("react.provider"),ux=Symbol.for("react.context"),Lh=Symbol.for("react.forward_ref"),Rd=Symbol.for("react.suspense"),Cd=Symbol.for("react.suspense_list"),Ih=Symbol.for("react.memo"),or=Symbol.for("react.lazy"),dx=Symbol.for("react.offscreen"),lm=Symbol.iterator;function xa(t){return t===null||typeof t!="object"?null:(t=lm&&t[lm]||t["@@iterator"],typeof t=="function"?t:null)}var It=Object.assign,pu;function Da(t){if(pu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);pu=e&&e[1]||""}return`
`+pu+t}var mu=!1;function gu(t,e){if(!t||mu)return"";mu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{mu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Da(t):""}function fy(t){switch(t.tag){case 5:return Da(t.type);case 16:return Da("Lazy");case 13:return Da("Suspense");case 19:return Da("SuspenseList");case 0:case 2:case 15:return t=gu(t.type,!1),t;case 11:return t=gu(t.type.render,!1),t;case 1:return t=gu(t.type,!0),t;default:return""}}function Pd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ps:return"Fragment";case Cs:return"Portal";case Ad:return"Profiler";case Dh:return"StrictMode";case Rd:return"Suspense";case Cd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case ux:return(t.displayName||"Context")+".Consumer";case cx:return(t._context.displayName||"Context")+".Provider";case Lh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ih:return e=t.displayName||null,e!==null?e:Pd(t.type)||"Memo";case or:e=t._payload,t=t._init;try{return Pd(t(e))}catch{}}return null}function hy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Pd(e);case 8:return e===Dh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function br(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function fx(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function py(t){var e=fx(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ko(t){t._valueTracker||(t._valueTracker=py(t))}function hx(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=fx(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function cc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Nd(t,e){var n=e.checked;return It({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function cm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=br(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function px(t,e){e=e.checked,e!=null&&Nh(t,"checked",e,!1)}function Dd(t,e){px(t,e);var n=br(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Ld(t,e.type,n):e.hasOwnProperty("defaultValue")&&Ld(t,e.type,br(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function um(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Ld(t,e,n){(e!=="number"||cc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var La=Array.isArray;function Vs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+br(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Id(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Se(91));return It({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function dm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Se(92));if(La(n)){if(1<n.length)throw Error(Se(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:br(n)}}function mx(t,e){var n=br(e.value),i=br(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function fm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function gx(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function kd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?gx(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var $o,xx=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for($o=$o||document.createElement("div"),$o.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=$o.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function to(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var za={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},my=["Webkit","ms","Moz","O"];Object.keys(za).forEach(function(t){my.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),za[e]=za[t]})});function vx(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||za.hasOwnProperty(t)&&za[t]?(""+e).trim():e+"px"}function _x(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=vx(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var gy=It({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ud(t,e){if(e){if(gy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Se(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Se(62))}}function Fd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Od=null;function kh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Bd=null,Ws=null,js=null;function hm(t){if(t=Uo(t)){if(typeof Bd!="function")throw Error(Se(280));var e=t.stateNode;e&&(e=Yc(e),Bd(t.stateNode,t.type,e))}}function Sx(t){Ws?js?js.push(t):js=[t]:Ws=t}function yx(){if(Ws){var t=Ws,e=js;if(js=Ws=null,hm(t),e)for(t=0;t<e.length;t++)hm(e[t])}}function Mx(t,e){return t(e)}function wx(){}var xu=!1;function Ex(t,e,n){if(xu)return t(e,n);xu=!0;try{return Mx(t,e,n)}finally{xu=!1,(Ws!==null||js!==null)&&(wx(),yx())}}function no(t,e){var n=t.stateNode;if(n===null)return null;var i=Yc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Se(231,e,typeof n));return n}var zd=!1;if($i)try{var va={};Object.defineProperty(va,"passive",{get:function(){zd=!0}}),window.addEventListener("test",va,va),window.removeEventListener("test",va,va)}catch{zd=!1}function xy(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(f){this.onError(f)}}var Ha=!1,uc=null,dc=!1,Hd=null,vy={onError:function(t){Ha=!0,uc=t}};function _y(t,e,n,i,r,s,a,o,l){Ha=!1,uc=null,xy.apply(vy,arguments)}function Sy(t,e,n,i,r,s,a,o,l){if(_y.apply(this,arguments),Ha){if(Ha){var c=uc;Ha=!1,uc=null}else throw Error(Se(198));dc||(dc=!0,Hd=c)}}function us(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function bx(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function pm(t){if(us(t)!==t)throw Error(Se(188))}function yy(t){var e=t.alternate;if(!e){if(e=us(t),e===null)throw Error(Se(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return pm(r),t;if(s===i)return pm(r),e;s=s.sibling}throw Error(Se(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(Se(189))}}if(n.alternate!==i)throw Error(Se(190))}if(n.tag!==3)throw Error(Se(188));return n.stateNode.current===n?t:e}function Tx(t){return t=yy(t),t!==null?Ax(t):null}function Ax(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Ax(t);if(e!==null)return e;t=t.sibling}return null}var Rx=zn.unstable_scheduleCallback,mm=zn.unstable_cancelCallback,My=zn.unstable_shouldYield,wy=zn.unstable_requestPaint,Bt=zn.unstable_now,Ey=zn.unstable_getCurrentPriorityLevel,Uh=zn.unstable_ImmediatePriority,Cx=zn.unstable_UserBlockingPriority,fc=zn.unstable_NormalPriority,by=zn.unstable_LowPriority,Px=zn.unstable_IdlePriority,jc=null,bi=null;function Ty(t){if(bi&&typeof bi.onCommitFiberRoot=="function")try{bi.onCommitFiberRoot(jc,t,void 0,(t.current.flags&128)===128)}catch{}}var di=Math.clz32?Math.clz32:Cy,Ay=Math.log,Ry=Math.LN2;function Cy(t){return t>>>=0,t===0?32:31-(Ay(t)/Ry|0)|0}var Yo=64,Zo=4194304;function Ia(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function hc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Ia(o):(s&=a,s!==0&&(i=Ia(s)))}else a=n&~r,a!==0?i=Ia(a):s!==0&&(i=Ia(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-di(e),r=1<<n,i|=t[n],e&=~r;return i}function Py(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ny(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-di(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=Py(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function Gd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Nx(){var t=Yo;return Yo<<=1,!(Yo&4194240)&&(Yo=64),t}function vu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Io(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-di(e),t[e]=n}function Dy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-di(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Fh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-di(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var vt=0;function Dx(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Lx,Oh,Ix,kx,Ux,Vd=!1,qo=[],gr=null,xr=null,vr=null,io=new Map,ro=new Map,cr=[],Ly="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function gm(t,e){switch(t){case"focusin":case"focusout":gr=null;break;case"dragenter":case"dragleave":xr=null;break;case"mouseover":case"mouseout":vr=null;break;case"pointerover":case"pointerout":io.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ro.delete(e.pointerId)}}function _a(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Uo(e),e!==null&&Oh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Iy(t,e,n,i,r){switch(e){case"focusin":return gr=_a(gr,t,e,n,i,r),!0;case"dragenter":return xr=_a(xr,t,e,n,i,r),!0;case"mouseover":return vr=_a(vr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return io.set(s,_a(io.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ro.set(s,_a(ro.get(s)||null,t,e,n,i,r)),!0}return!1}function Fx(t){var e=Xr(t.target);if(e!==null){var n=us(e);if(n!==null){if(e=n.tag,e===13){if(e=bx(n),e!==null){t.blockedOn=e,Ux(t.priority,function(){Ix(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Bl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Wd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Od=i,n.target.dispatchEvent(i),Od=null}else return e=Uo(n),e!==null&&Oh(e),t.blockedOn=n,!1;e.shift()}return!0}function xm(t,e,n){Bl(t)&&n.delete(e)}function ky(){Vd=!1,gr!==null&&Bl(gr)&&(gr=null),xr!==null&&Bl(xr)&&(xr=null),vr!==null&&Bl(vr)&&(vr=null),io.forEach(xm),ro.forEach(xm)}function Sa(t,e){t.blockedOn===e&&(t.blockedOn=null,Vd||(Vd=!0,zn.unstable_scheduleCallback(zn.unstable_NormalPriority,ky)))}function so(t){function e(r){return Sa(r,t)}if(0<qo.length){Sa(qo[0],t);for(var n=1;n<qo.length;n++){var i=qo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(gr!==null&&Sa(gr,t),xr!==null&&Sa(xr,t),vr!==null&&Sa(vr,t),io.forEach(e),ro.forEach(e),n=0;n<cr.length;n++)i=cr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<cr.length&&(n=cr[0],n.blockedOn===null);)Fx(n),n.blockedOn===null&&cr.shift()}var Xs=Qi.ReactCurrentBatchConfig,pc=!0;function Uy(t,e,n,i){var r=vt,s=Xs.transition;Xs.transition=null;try{vt=1,Bh(t,e,n,i)}finally{vt=r,Xs.transition=s}}function Fy(t,e,n,i){var r=vt,s=Xs.transition;Xs.transition=null;try{vt=4,Bh(t,e,n,i)}finally{vt=r,Xs.transition=s}}function Bh(t,e,n,i){if(pc){var r=Wd(t,e,n,i);if(r===null)Ru(t,e,i,mc,n),gm(t,i);else if(Iy(r,t,e,n,i))i.stopPropagation();else if(gm(t,i),e&4&&-1<Ly.indexOf(t)){for(;r!==null;){var s=Uo(r);if(s!==null&&Lx(s),s=Wd(t,e,n,i),s===null&&Ru(t,e,i,mc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Ru(t,e,i,null,n)}}var mc=null;function Wd(t,e,n,i){if(mc=null,t=kh(i),t=Xr(t),t!==null)if(e=us(t),e===null)t=null;else if(n=e.tag,n===13){if(t=bx(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return mc=t,null}function Ox(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ey()){case Uh:return 1;case Cx:return 4;case fc:case by:return 16;case Px:return 536870912;default:return 16}default:return 16}}var hr=null,zh=null,zl=null;function Bx(){if(zl)return zl;var t,e=zh,n=e.length,i,r="value"in hr?hr.value:hr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return zl=r.slice(t,1<i?1-i:void 0)}function Hl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Jo(){return!0}function vm(){return!1}function Wn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Jo:vm,this.isPropagationStopped=vm,this}return It(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Jo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Jo)},persist:function(){},isPersistent:Jo}),e}var fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hh=Wn(fa),ko=It({},fa,{view:0,detail:0}),Oy=Wn(ko),_u,Su,ya,Xc=It({},ko,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ya&&(ya&&t.type==="mousemove"?(_u=t.screenX-ya.screenX,Su=t.screenY-ya.screenY):Su=_u=0,ya=t),_u)},movementY:function(t){return"movementY"in t?t.movementY:Su}}),_m=Wn(Xc),By=It({},Xc,{dataTransfer:0}),zy=Wn(By),Hy=It({},ko,{relatedTarget:0}),yu=Wn(Hy),Gy=It({},fa,{animationName:0,elapsedTime:0,pseudoElement:0}),Vy=Wn(Gy),Wy=It({},fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),jy=Wn(Wy),Xy=It({},fa,{data:0}),Sm=Wn(Xy),Ky={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$y={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Yy[t])?!!e[t]:!1}function Gh(){return Zy}var qy=It({},ko,{key:function(t){if(t.key){var e=Ky[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?$y[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gh,charCode:function(t){return t.type==="keypress"?Hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Jy=Wn(qy),Qy=It({},Xc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ym=Wn(Qy),eM=It({},ko,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gh}),tM=Wn(eM),nM=It({},fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),iM=Wn(nM),rM=It({},Xc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),sM=Wn(rM),aM=[9,13,27,32],Vh=$i&&"CompositionEvent"in window,Ga=null;$i&&"documentMode"in document&&(Ga=document.documentMode);var oM=$i&&"TextEvent"in window&&!Ga,zx=$i&&(!Vh||Ga&&8<Ga&&11>=Ga),Mm=" ",wm=!1;function Hx(t,e){switch(t){case"keyup":return aM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gx(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ns=!1;function lM(t,e){switch(t){case"compositionend":return Gx(e);case"keypress":return e.which!==32?null:(wm=!0,Mm);case"textInput":return t=e.data,t===Mm&&wm?null:t;default:return null}}function cM(t,e){if(Ns)return t==="compositionend"||!Vh&&Hx(t,e)?(t=Bx(),zl=zh=hr=null,Ns=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return zx&&e.locale!=="ko"?null:e.data;default:return null}}var uM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Em(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!uM[t.type]:e==="textarea"}function Vx(t,e,n,i){Sx(i),e=gc(e,"onChange"),0<e.length&&(n=new Hh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Va=null,ao=null;function dM(t){ev(t,0)}function Kc(t){var e=Is(t);if(hx(e))return t}function fM(t,e){if(t==="change")return e}var Wx=!1;if($i){var Mu;if($i){var wu="oninput"in document;if(!wu){var bm=document.createElement("div");bm.setAttribute("oninput","return;"),wu=typeof bm.oninput=="function"}Mu=wu}else Mu=!1;Wx=Mu&&(!document.documentMode||9<document.documentMode)}function Tm(){Va&&(Va.detachEvent("onpropertychange",jx),ao=Va=null)}function jx(t){if(t.propertyName==="value"&&Kc(ao)){var e=[];Vx(e,ao,t,kh(t)),Ex(dM,e)}}function hM(t,e,n){t==="focusin"?(Tm(),Va=e,ao=n,Va.attachEvent("onpropertychange",jx)):t==="focusout"&&Tm()}function pM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Kc(ao)}function mM(t,e){if(t==="click")return Kc(e)}function gM(t,e){if(t==="input"||t==="change")return Kc(e)}function xM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var hi=typeof Object.is=="function"?Object.is:xM;function oo(t,e){if(hi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Td.call(e,r)||!hi(t[r],e[r]))return!1}return!0}function Am(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Rm(t,e){var n=Am(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Am(n)}}function Xx(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Xx(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Kx(){for(var t=window,e=cc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=cc(t.document)}return e}function Wh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function vM(t){var e=Kx(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Xx(n.ownerDocument.documentElement,n)){if(i!==null&&Wh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Rm(n,s);var a=Rm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var _M=$i&&"documentMode"in document&&11>=document.documentMode,Ds=null,jd=null,Wa=null,Xd=!1;function Cm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Xd||Ds==null||Ds!==cc(i)||(i=Ds,"selectionStart"in i&&Wh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Wa&&oo(Wa,i)||(Wa=i,i=gc(jd,"onSelect"),0<i.length&&(e=new Hh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ds)))}function Qo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ls={animationend:Qo("Animation","AnimationEnd"),animationiteration:Qo("Animation","AnimationIteration"),animationstart:Qo("Animation","AnimationStart"),transitionend:Qo("Transition","TransitionEnd")},Eu={},$x={};$i&&($x=document.createElement("div").style,"AnimationEvent"in window||(delete Ls.animationend.animation,delete Ls.animationiteration.animation,delete Ls.animationstart.animation),"TransitionEvent"in window||delete Ls.transitionend.transition);function $c(t){if(Eu[t])return Eu[t];if(!Ls[t])return t;var e=Ls[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in $x)return Eu[t]=e[n];return t}var Yx=$c("animationend"),Zx=$c("animationiteration"),qx=$c("animationstart"),Jx=$c("transitionend"),Qx=new Map,Pm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Pr(t,e){Qx.set(t,e),cs(e,[t])}for(var bu=0;bu<Pm.length;bu++){var Tu=Pm[bu],SM=Tu.toLowerCase(),yM=Tu[0].toUpperCase()+Tu.slice(1);Pr(SM,"on"+yM)}Pr(Yx,"onAnimationEnd");Pr(Zx,"onAnimationIteration");Pr(qx,"onAnimationStart");Pr("dblclick","onDoubleClick");Pr("focusin","onFocus");Pr("focusout","onBlur");Pr(Jx,"onTransitionEnd");Qs("onMouseEnter",["mouseout","mouseover"]);Qs("onMouseLeave",["mouseout","mouseover"]);Qs("onPointerEnter",["pointerout","pointerover"]);Qs("onPointerLeave",["pointerout","pointerover"]);cs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));cs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));cs("onBeforeInput",["compositionend","keypress","textInput","paste"]);cs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));cs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));cs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ka="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),MM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ka));function Nm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Sy(i,e,void 0,t),t.currentTarget=null}function ev(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Nm(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Nm(r,o,c),s=l}}}if(dc)throw t=Hd,dc=!1,Hd=null,t}function Tt(t,e){var n=e[qd];n===void 0&&(n=e[qd]=new Set);var i=t+"__bubble";n.has(i)||(tv(e,t,2,!1),n.add(i))}function Au(t,e,n){var i=0;e&&(i|=4),tv(n,t,i,e)}var el="_reactListening"+Math.random().toString(36).slice(2);function lo(t){if(!t[el]){t[el]=!0,lx.forEach(function(n){n!=="selectionchange"&&(MM.has(n)||Au(n,!1,t),Au(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[el]||(e[el]=!0,Au("selectionchange",!1,e))}}function tv(t,e,n,i){switch(Ox(e)){case 1:var r=Uy;break;case 4:r=Fy;break;default:r=Bh}n=r.bind(null,e,n,t),r=void 0,!zd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Ru(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Xr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Ex(function(){var c=s,f=kh(n),u=[];e:{var d=Qx.get(t);if(d!==void 0){var h=Hh,m=t;switch(t){case"keypress":if(Hl(n)===0)break e;case"keydown":case"keyup":h=Jy;break;case"focusin":m="focus",h=yu;break;case"focusout":m="blur",h=yu;break;case"beforeblur":case"afterblur":h=yu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=_m;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=zy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=tM;break;case Yx:case Zx:case qx:h=Vy;break;case Jx:h=iM;break;case"scroll":h=Oy;break;case"wheel":h=sM;break;case"copy":case"cut":case"paste":h=jy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=ym}var x=(e&4)!==0,g=!x&&t==="scroll",p=x?d!==null?d+"Capture":null:d;x=[];for(var v=c,S;v!==null;){S=v;var w=S.stateNode;if(S.tag===5&&w!==null&&(S=w,p!==null&&(w=no(v,p),w!=null&&x.push(co(v,w,S)))),g)break;v=v.return}0<x.length&&(d=new h(d,m,null,n,f),u.push({event:d,listeners:x}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",d&&n!==Od&&(m=n.relatedTarget||n.fromElement)&&(Xr(m)||m[Yi]))break e;if((h||d)&&(d=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,h?(m=n.relatedTarget||n.toElement,h=c,m=m?Xr(m):null,m!==null&&(g=us(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(h=null,m=c),h!==m)){if(x=_m,w="onMouseLeave",p="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(x=ym,w="onPointerLeave",p="onPointerEnter",v="pointer"),g=h==null?d:Is(h),S=m==null?d:Is(m),d=new x(w,v+"leave",h,n,f),d.target=g,d.relatedTarget=S,w=null,Xr(f)===c&&(x=new x(p,v+"enter",m,n,f),x.target=S,x.relatedTarget=g,w=x),g=w,h&&m)t:{for(x=h,p=m,v=0,S=x;S;S=fs(S))v++;for(S=0,w=p;w;w=fs(w))S++;for(;0<v-S;)x=fs(x),v--;for(;0<S-v;)p=fs(p),S--;for(;v--;){if(x===p||p!==null&&x===p.alternate)break t;x=fs(x),p=fs(p)}x=null}else x=null;h!==null&&Dm(u,d,h,x,!1),m!==null&&g!==null&&Dm(u,g,m,x,!0)}}e:{if(d=c?Is(c):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var b=fM;else if(Em(d))if(Wx)b=gM;else{b=pM;var E=hM}else(h=d.nodeName)&&h.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(b=mM);if(b&&(b=b(t,c))){Vx(u,b,n,f);break e}E&&E(t,d,c),t==="focusout"&&(E=d._wrapperState)&&E.controlled&&d.type==="number"&&Ld(d,"number",d.value)}switch(E=c?Is(c):window,t){case"focusin":(Em(E)||E.contentEditable==="true")&&(Ds=E,jd=c,Wa=null);break;case"focusout":Wa=jd=Ds=null;break;case"mousedown":Xd=!0;break;case"contextmenu":case"mouseup":case"dragend":Xd=!1,Cm(u,n,f);break;case"selectionchange":if(_M)break;case"keydown":case"keyup":Cm(u,n,f)}var _;if(Vh)e:{switch(t){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Ns?Hx(t,n)&&(M="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(zx&&n.locale!=="ko"&&(Ns||M!=="onCompositionStart"?M==="onCompositionEnd"&&Ns&&(_=Bx()):(hr=f,zh="value"in hr?hr.value:hr.textContent,Ns=!0)),E=gc(c,M),0<E.length&&(M=new Sm(M,t,null,n,f),u.push({event:M,listeners:E}),_?M.data=_:(_=Gx(n),_!==null&&(M.data=_)))),(_=oM?lM(t,n):cM(t,n))&&(c=gc(c,"onBeforeInput"),0<c.length&&(f=new Sm("onBeforeInput","beforeinput",null,n,f),u.push({event:f,listeners:c}),f.data=_))}ev(u,e)})}function co(t,e,n){return{instance:t,listener:e,currentTarget:n}}function gc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=no(t,n),s!=null&&i.unshift(co(t,s,r)),s=no(t,e),s!=null&&i.push(co(t,s,r))),t=t.return}return i}function fs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Dm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=no(n,s),l!=null&&a.unshift(co(n,l,o))):r||(l=no(n,s),l!=null&&a.push(co(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var wM=/\r\n?/g,EM=/\u0000|\uFFFD/g;function Lm(t){return(typeof t=="string"?t:""+t).replace(wM,`
`).replace(EM,"")}function tl(t,e,n){if(e=Lm(e),Lm(t)!==e&&n)throw Error(Se(425))}function xc(){}var Kd=null,$d=null;function Yd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Zd=typeof setTimeout=="function"?setTimeout:void 0,bM=typeof clearTimeout=="function"?clearTimeout:void 0,Im=typeof Promise=="function"?Promise:void 0,TM=typeof queueMicrotask=="function"?queueMicrotask:typeof Im<"u"?function(t){return Im.resolve(null).then(t).catch(AM)}:Zd;function AM(t){setTimeout(function(){throw t})}function Cu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),so(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);so(e)}function _r(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function km(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ha=Math.random().toString(36).slice(2),yi="__reactFiber$"+ha,uo="__reactProps$"+ha,Yi="__reactContainer$"+ha,qd="__reactEvents$"+ha,RM="__reactListeners$"+ha,CM="__reactHandles$"+ha;function Xr(t){var e=t[yi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Yi]||n[yi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=km(t);t!==null;){if(n=t[yi])return n;t=km(t)}return e}t=n,n=t.parentNode}return null}function Uo(t){return t=t[yi]||t[Yi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Is(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Se(33))}function Yc(t){return t[uo]||null}var Jd=[],ks=-1;function Nr(t){return{current:t}}function Rt(t){0>ks||(t.current=Jd[ks],Jd[ks]=null,ks--)}function Et(t,e){ks++,Jd[ks]=t.current,t.current=e}var Tr={},hn=Nr(Tr),Pn=Nr(!1),Qr=Tr;function ea(t,e){var n=t.type.contextTypes;if(!n)return Tr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Nn(t){return t=t.childContextTypes,t!=null}function vc(){Rt(Pn),Rt(hn)}function Um(t,e,n){if(hn.current!==Tr)throw Error(Se(168));Et(hn,e),Et(Pn,n)}function nv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Se(108,hy(t)||"Unknown",r));return It({},n,i)}function _c(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Tr,Qr=hn.current,Et(hn,t),Et(Pn,Pn.current),!0}function Fm(t,e,n){var i=t.stateNode;if(!i)throw Error(Se(169));n?(t=nv(t,e,Qr),i.__reactInternalMemoizedMergedChildContext=t,Rt(Pn),Rt(hn),Et(hn,t)):Rt(Pn),Et(Pn,n)}var Fi=null,Zc=!1,Pu=!1;function iv(t){Fi===null?Fi=[t]:Fi.push(t)}function PM(t){Zc=!0,iv(t)}function Dr(){if(!Pu&&Fi!==null){Pu=!0;var t=0,e=vt;try{var n=Fi;for(vt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Fi=null,Zc=!1}catch(r){throw Fi!==null&&(Fi=Fi.slice(t+1)),Rx(Uh,Dr),r}finally{vt=e,Pu=!1}}return null}var Us=[],Fs=0,Sc=null,yc=0,Xn=[],Kn=0,es=null,zi=1,Hi="";function Gr(t,e){Us[Fs++]=yc,Us[Fs++]=Sc,Sc=t,yc=e}function rv(t,e,n){Xn[Kn++]=zi,Xn[Kn++]=Hi,Xn[Kn++]=es,es=t;var i=zi;t=Hi;var r=32-di(i)-1;i&=~(1<<r),n+=1;var s=32-di(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,zi=1<<32-di(e)+r|n<<r|i,Hi=s+t}else zi=1<<s|n<<r|i,Hi=t}function jh(t){t.return!==null&&(Gr(t,1),rv(t,1,0))}function Xh(t){for(;t===Sc;)Sc=Us[--Fs],Us[Fs]=null,yc=Us[--Fs],Us[Fs]=null;for(;t===es;)es=Xn[--Kn],Xn[Kn]=null,Hi=Xn[--Kn],Xn[Kn]=null,zi=Xn[--Kn],Xn[Kn]=null}var Bn=null,On=null,Pt=!1,ci=null;function sv(t,e){var n=Zn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Om(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Bn=t,On=_r(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Bn=t,On=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=es!==null?{id:zi,overflow:Hi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Zn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Bn=t,On=null,!0):!1;default:return!1}}function Qd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ef(t){if(Pt){var e=On;if(e){var n=e;if(!Om(t,e)){if(Qd(t))throw Error(Se(418));e=_r(n.nextSibling);var i=Bn;e&&Om(t,e)?sv(i,n):(t.flags=t.flags&-4097|2,Pt=!1,Bn=t)}}else{if(Qd(t))throw Error(Se(418));t.flags=t.flags&-4097|2,Pt=!1,Bn=t}}}function Bm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Bn=t}function nl(t){if(t!==Bn)return!1;if(!Pt)return Bm(t),Pt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Yd(t.type,t.memoizedProps)),e&&(e=On)){if(Qd(t))throw av(),Error(Se(418));for(;e;)sv(t,e),e=_r(e.nextSibling)}if(Bm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Se(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){On=_r(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}On=null}}else On=Bn?_r(t.stateNode.nextSibling):null;return!0}function av(){for(var t=On;t;)t=_r(t.nextSibling)}function ta(){On=Bn=null,Pt=!1}function Kh(t){ci===null?ci=[t]:ci.push(t)}var NM=Qi.ReactCurrentBatchConfig;function Ma(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Se(309));var i=n.stateNode}if(!i)throw Error(Se(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(Se(284));if(!n._owner)throw Error(Se(290,t))}return t}function il(t,e){throw t=Object.prototype.toString.call(e),Error(Se(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function zm(t){var e=t._init;return e(t._payload)}function ov(t){function e(p,v){if(t){var S=p.deletions;S===null?(p.deletions=[v],p.flags|=16):S.push(v)}}function n(p,v){if(!t)return null;for(;v!==null;)e(p,v),v=v.sibling;return null}function i(p,v){for(p=new Map;v!==null;)v.key!==null?p.set(v.key,v):p.set(v.index,v),v=v.sibling;return p}function r(p,v){return p=wr(p,v),p.index=0,p.sibling=null,p}function s(p,v,S){return p.index=S,t?(S=p.alternate,S!==null?(S=S.index,S<v?(p.flags|=2,v):S):(p.flags|=2,v)):(p.flags|=1048576,v)}function a(p){return t&&p.alternate===null&&(p.flags|=2),p}function o(p,v,S,w){return v===null||v.tag!==6?(v=Fu(S,p.mode,w),v.return=p,v):(v=r(v,S),v.return=p,v)}function l(p,v,S,w){var b=S.type;return b===Ps?f(p,v,S.props.children,w,S.key):v!==null&&(v.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===or&&zm(b)===v.type)?(w=r(v,S.props),w.ref=Ma(p,v,S),w.return=p,w):(w=$l(S.type,S.key,S.props,null,p.mode,w),w.ref=Ma(p,v,S),w.return=p,w)}function c(p,v,S,w){return v===null||v.tag!==4||v.stateNode.containerInfo!==S.containerInfo||v.stateNode.implementation!==S.implementation?(v=Ou(S,p.mode,w),v.return=p,v):(v=r(v,S.children||[]),v.return=p,v)}function f(p,v,S,w,b){return v===null||v.tag!==7?(v=qr(S,p.mode,w,b),v.return=p,v):(v=r(v,S),v.return=p,v)}function u(p,v,S){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Fu(""+v,p.mode,S),v.return=p,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Xo:return S=$l(v.type,v.key,v.props,null,p.mode,S),S.ref=Ma(p,null,v),S.return=p,S;case Cs:return v=Ou(v,p.mode,S),v.return=p,v;case or:var w=v._init;return u(p,w(v._payload),S)}if(La(v)||xa(v))return v=qr(v,p.mode,S,null),v.return=p,v;il(p,v)}return null}function d(p,v,S,w){var b=v!==null?v.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return b!==null?null:o(p,v,""+S,w);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Xo:return S.key===b?l(p,v,S,w):null;case Cs:return S.key===b?c(p,v,S,w):null;case or:return b=S._init,d(p,v,b(S._payload),w)}if(La(S)||xa(S))return b!==null?null:f(p,v,S,w,null);il(p,S)}return null}function h(p,v,S,w,b){if(typeof w=="string"&&w!==""||typeof w=="number")return p=p.get(S)||null,o(v,p,""+w,b);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case Xo:return p=p.get(w.key===null?S:w.key)||null,l(v,p,w,b);case Cs:return p=p.get(w.key===null?S:w.key)||null,c(v,p,w,b);case or:var E=w._init;return h(p,v,S,E(w._payload),b)}if(La(w)||xa(w))return p=p.get(S)||null,f(v,p,w,b,null);il(v,w)}return null}function m(p,v,S,w){for(var b=null,E=null,_=v,M=v=0,N=null;_!==null&&M<S.length;M++){_.index>M?(N=_,_=null):N=_.sibling;var T=d(p,_,S[M],w);if(T===null){_===null&&(_=N);break}t&&_&&T.alternate===null&&e(p,_),v=s(T,v,M),E===null?b=T:E.sibling=T,E=T,_=N}if(M===S.length)return n(p,_),Pt&&Gr(p,M),b;if(_===null){for(;M<S.length;M++)_=u(p,S[M],w),_!==null&&(v=s(_,v,M),E===null?b=_:E.sibling=_,E=_);return Pt&&Gr(p,M),b}for(_=i(p,_);M<S.length;M++)N=h(_,p,M,S[M],w),N!==null&&(t&&N.alternate!==null&&_.delete(N.key===null?M:N.key),v=s(N,v,M),E===null?b=N:E.sibling=N,E=N);return t&&_.forEach(function(C){return e(p,C)}),Pt&&Gr(p,M),b}function x(p,v,S,w){var b=xa(S);if(typeof b!="function")throw Error(Se(150));if(S=b.call(S),S==null)throw Error(Se(151));for(var E=b=null,_=v,M=v=0,N=null,T=S.next();_!==null&&!T.done;M++,T=S.next()){_.index>M?(N=_,_=null):N=_.sibling;var C=d(p,_,T.value,w);if(C===null){_===null&&(_=N);break}t&&_&&C.alternate===null&&e(p,_),v=s(C,v,M),E===null?b=C:E.sibling=C,E=C,_=N}if(T.done)return n(p,_),Pt&&Gr(p,M),b;if(_===null){for(;!T.done;M++,T=S.next())T=u(p,T.value,w),T!==null&&(v=s(T,v,M),E===null?b=T:E.sibling=T,E=T);return Pt&&Gr(p,M),b}for(_=i(p,_);!T.done;M++,T=S.next())T=h(_,p,M,T.value,w),T!==null&&(t&&T.alternate!==null&&_.delete(T.key===null?M:T.key),v=s(T,v,M),E===null?b=T:E.sibling=T,E=T);return t&&_.forEach(function(R){return e(p,R)}),Pt&&Gr(p,M),b}function g(p,v,S,w){if(typeof S=="object"&&S!==null&&S.type===Ps&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Xo:e:{for(var b=S.key,E=v;E!==null;){if(E.key===b){if(b=S.type,b===Ps){if(E.tag===7){n(p,E.sibling),v=r(E,S.props.children),v.return=p,p=v;break e}}else if(E.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===or&&zm(b)===E.type){n(p,E.sibling),v=r(E,S.props),v.ref=Ma(p,E,S),v.return=p,p=v;break e}n(p,E);break}else e(p,E);E=E.sibling}S.type===Ps?(v=qr(S.props.children,p.mode,w,S.key),v.return=p,p=v):(w=$l(S.type,S.key,S.props,null,p.mode,w),w.ref=Ma(p,v,S),w.return=p,p=w)}return a(p);case Cs:e:{for(E=S.key;v!==null;){if(v.key===E)if(v.tag===4&&v.stateNode.containerInfo===S.containerInfo&&v.stateNode.implementation===S.implementation){n(p,v.sibling),v=r(v,S.children||[]),v.return=p,p=v;break e}else{n(p,v);break}else e(p,v);v=v.sibling}v=Ou(S,p.mode,w),v.return=p,p=v}return a(p);case or:return E=S._init,g(p,v,E(S._payload),w)}if(La(S))return m(p,v,S,w);if(xa(S))return x(p,v,S,w);il(p,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,v!==null&&v.tag===6?(n(p,v.sibling),v=r(v,S),v.return=p,p=v):(n(p,v),v=Fu(S,p.mode,w),v.return=p,p=v),a(p)):n(p,v)}return g}var na=ov(!0),lv=ov(!1),Mc=Nr(null),wc=null,Os=null,$h=null;function Yh(){$h=Os=wc=null}function Zh(t){var e=Mc.current;Rt(Mc),t._currentValue=e}function tf(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Ks(t,e){wc=t,$h=Os=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Rn=!0),t.firstContext=null)}function Jn(t){var e=t._currentValue;if($h!==t)if(t={context:t,memoizedValue:e,next:null},Os===null){if(wc===null)throw Error(Se(308));Os=t,wc.dependencies={lanes:0,firstContext:t}}else Os=Os.next=t;return e}var Kr=null;function qh(t){Kr===null?Kr=[t]:Kr.push(t)}function cv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,qh(e)):(n.next=r.next,r.next=n),e.interleaved=n,Zi(t,i)}function Zi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var lr=!1;function Jh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function uv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Wi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Sr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ft&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Zi(t,n)}return r=i.interleaved,r===null?(e.next=e,qh(i)):(e.next=r.next,r.next=e),i.interleaved=e,Zi(t,n)}function Gl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Fh(t,n)}}function Hm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Ec(t,e,n,i){var r=t.updateQueue;lr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==a&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(s!==null){var u=r.baseState;a=0,f=c=l=null,o=s;do{var d=o.lane,h=o.eventTime;if((i&d)===d){f!==null&&(f=f.next={eventTime:h,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=t,x=o;switch(d=e,h=n,x.tag){case 1:if(m=x.payload,typeof m=="function"){u=m.call(h,u,d);break e}u=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=x.payload,d=typeof m=="function"?m.call(h,u,d):m,d==null)break e;u=It({},u,d);break e;case 2:lr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[o]:d.push(o))}else h={eventTime:h,lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=h,l=u):f=f.next=h,a|=d;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;d=o,o=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(f===null&&(l=u),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ns|=a,t.lanes=a,t.memoizedState=u}}function Gm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Se(191,r));r.call(i)}}}var Fo={},Ti=Nr(Fo),fo=Nr(Fo),ho=Nr(Fo);function $r(t){if(t===Fo)throw Error(Se(174));return t}function Qh(t,e){switch(Et(ho,e),Et(fo,t),Et(Ti,Fo),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:kd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=kd(e,t)}Rt(Ti),Et(Ti,e)}function ia(){Rt(Ti),Rt(fo),Rt(ho)}function dv(t){$r(ho.current);var e=$r(Ti.current),n=kd(e,t.type);e!==n&&(Et(fo,t),Et(Ti,n))}function ep(t){fo.current===t&&(Rt(Ti),Rt(fo))}var Nt=Nr(0);function bc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Nu=[];function tp(){for(var t=0;t<Nu.length;t++)Nu[t]._workInProgressVersionPrimary=null;Nu.length=0}var Vl=Qi.ReactCurrentDispatcher,Du=Qi.ReactCurrentBatchConfig,ts=0,Lt=null,Xt=null,qt=null,Tc=!1,ja=!1,po=0,DM=0;function ln(){throw Error(Se(321))}function np(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!hi(t[n],e[n]))return!1;return!0}function ip(t,e,n,i,r,s){if(ts=s,Lt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Vl.current=t===null||t.memoizedState===null?UM:FM,t=n(i,r),ja){s=0;do{if(ja=!1,po=0,25<=s)throw Error(Se(301));s+=1,qt=Xt=null,e.updateQueue=null,Vl.current=OM,t=n(i,r)}while(ja)}if(Vl.current=Ac,e=Xt!==null&&Xt.next!==null,ts=0,qt=Xt=Lt=null,Tc=!1,e)throw Error(Se(300));return t}function rp(){var t=po!==0;return po=0,t}function _i(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return qt===null?Lt.memoizedState=qt=t:qt=qt.next=t,qt}function Qn(){if(Xt===null){var t=Lt.alternate;t=t!==null?t.memoizedState:null}else t=Xt.next;var e=qt===null?Lt.memoizedState:qt.next;if(e!==null)qt=e,Xt=t;else{if(t===null)throw Error(Se(310));Xt=t,t={memoizedState:Xt.memoizedState,baseState:Xt.baseState,baseQueue:Xt.baseQueue,queue:Xt.queue,next:null},qt===null?Lt.memoizedState=qt=t:qt=qt.next=t}return qt}function mo(t,e){return typeof e=="function"?e(t):e}function Lu(t){var e=Qn(),n=e.queue;if(n===null)throw Error(Se(311));n.lastRenderedReducer=t;var i=Xt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var f=c.lane;if((ts&f)===f)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var u={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=u,a=i):l=l.next=u,Lt.lanes|=f,ns|=f}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,hi(i,e.memoizedState)||(Rn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Lt.lanes|=s,ns|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Iu(t){var e=Qn(),n=e.queue;if(n===null)throw Error(Se(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);hi(s,e.memoizedState)||(Rn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function fv(){}function hv(t,e){var n=Lt,i=Qn(),r=e(),s=!hi(i.memoizedState,r);if(s&&(i.memoizedState=r,Rn=!0),i=i.queue,sp(gv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||qt!==null&&qt.memoizedState.tag&1){if(n.flags|=2048,go(9,mv.bind(null,n,i,r,e),void 0,null),Jt===null)throw Error(Se(349));ts&30||pv(n,e,r)}return r}function pv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Lt.updateQueue,e===null?(e={lastEffect:null,stores:null},Lt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function mv(t,e,n,i){e.value=n,e.getSnapshot=i,xv(e)&&vv(t)}function gv(t,e,n){return n(function(){xv(e)&&vv(t)})}function xv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!hi(t,n)}catch{return!0}}function vv(t){var e=Zi(t,1);e!==null&&fi(e,t,1,-1)}function Vm(t){var e=_i();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:mo,lastRenderedState:t},e.queue=t,t=t.dispatch=kM.bind(null,Lt,t),[e.memoizedState,t]}function go(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Lt.updateQueue,e===null?(e={lastEffect:null,stores:null},Lt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function _v(){return Qn().memoizedState}function Wl(t,e,n,i){var r=_i();Lt.flags|=t,r.memoizedState=go(1|e,n,void 0,i===void 0?null:i)}function qc(t,e,n,i){var r=Qn();i=i===void 0?null:i;var s=void 0;if(Xt!==null){var a=Xt.memoizedState;if(s=a.destroy,i!==null&&np(i,a.deps)){r.memoizedState=go(e,n,s,i);return}}Lt.flags|=t,r.memoizedState=go(1|e,n,s,i)}function Wm(t,e){return Wl(8390656,8,t,e)}function sp(t,e){return qc(2048,8,t,e)}function Sv(t,e){return qc(4,2,t,e)}function yv(t,e){return qc(4,4,t,e)}function Mv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function wv(t,e,n){return n=n!=null?n.concat([t]):null,qc(4,4,Mv.bind(null,e,t),n)}function ap(){}function Ev(t,e){var n=Qn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&np(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function bv(t,e){var n=Qn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&np(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Tv(t,e,n){return ts&21?(hi(n,e)||(n=Nx(),Lt.lanes|=n,ns|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Rn=!0),t.memoizedState=n)}function LM(t,e){var n=vt;vt=n!==0&&4>n?n:4,t(!0);var i=Du.transition;Du.transition={};try{t(!1),e()}finally{vt=n,Du.transition=i}}function Av(){return Qn().memoizedState}function IM(t,e,n){var i=Mr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Rv(t))Cv(e,n);else if(n=cv(t,e,n,i),n!==null){var r=vn();fi(n,t,i,r),Pv(n,e,i)}}function kM(t,e,n){var i=Mr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Rv(t))Cv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,hi(o,a)){var l=e.interleaved;l===null?(r.next=r,qh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=cv(t,e,r,i),n!==null&&(r=vn(),fi(n,t,i,r),Pv(n,e,i))}}function Rv(t){var e=t.alternate;return t===Lt||e!==null&&e===Lt}function Cv(t,e){ja=Tc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Pv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Fh(t,n)}}var Ac={readContext:Jn,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useInsertionEffect:ln,useLayoutEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useMutableSource:ln,useSyncExternalStore:ln,useId:ln,unstable_isNewReconciler:!1},UM={readContext:Jn,useCallback:function(t,e){return _i().memoizedState=[t,e===void 0?null:e],t},useContext:Jn,useEffect:Wm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Wl(4194308,4,Mv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Wl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Wl(4,2,t,e)},useMemo:function(t,e){var n=_i();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=_i();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=IM.bind(null,Lt,t),[i.memoizedState,t]},useRef:function(t){var e=_i();return t={current:t},e.memoizedState=t},useState:Vm,useDebugValue:ap,useDeferredValue:function(t){return _i().memoizedState=t},useTransition:function(){var t=Vm(!1),e=t[0];return t=LM.bind(null,t[1]),_i().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Lt,r=_i();if(Pt){if(n===void 0)throw Error(Se(407));n=n()}else{if(n=e(),Jt===null)throw Error(Se(349));ts&30||pv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Wm(gv.bind(null,i,s,t),[t]),i.flags|=2048,go(9,mv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=_i(),e=Jt.identifierPrefix;if(Pt){var n=Hi,i=zi;n=(i&~(1<<32-di(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=po++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=DM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},FM={readContext:Jn,useCallback:Ev,useContext:Jn,useEffect:sp,useImperativeHandle:wv,useInsertionEffect:Sv,useLayoutEffect:yv,useMemo:bv,useReducer:Lu,useRef:_v,useState:function(){return Lu(mo)},useDebugValue:ap,useDeferredValue:function(t){var e=Qn();return Tv(e,Xt.memoizedState,t)},useTransition:function(){var t=Lu(mo)[0],e=Qn().memoizedState;return[t,e]},useMutableSource:fv,useSyncExternalStore:hv,useId:Av,unstable_isNewReconciler:!1},OM={readContext:Jn,useCallback:Ev,useContext:Jn,useEffect:sp,useImperativeHandle:wv,useInsertionEffect:Sv,useLayoutEffect:yv,useMemo:bv,useReducer:Iu,useRef:_v,useState:function(){return Iu(mo)},useDebugValue:ap,useDeferredValue:function(t){var e=Qn();return Xt===null?e.memoizedState=t:Tv(e,Xt.memoizedState,t)},useTransition:function(){var t=Iu(mo)[0],e=Qn().memoizedState;return[t,e]},useMutableSource:fv,useSyncExternalStore:hv,useId:Av,unstable_isNewReconciler:!1};function oi(t,e){if(t&&t.defaultProps){e=It({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function nf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:It({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Jc={isMounted:function(t){return(t=t._reactInternals)?us(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=vn(),r=Mr(t),s=Wi(i,r);s.payload=e,n!=null&&(s.callback=n),e=Sr(t,s,r),e!==null&&(fi(e,t,r,i),Gl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=vn(),r=Mr(t),s=Wi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Sr(t,s,r),e!==null&&(fi(e,t,r,i),Gl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=vn(),i=Mr(t),r=Wi(n,i);r.tag=2,e!=null&&(r.callback=e),e=Sr(t,r,i),e!==null&&(fi(e,t,i,n),Gl(e,t,i))}};function jm(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!oo(n,i)||!oo(r,s):!0}function Nv(t,e,n){var i=!1,r=Tr,s=e.contextType;return typeof s=="object"&&s!==null?s=Jn(s):(r=Nn(e)?Qr:hn.current,i=e.contextTypes,s=(i=i!=null)?ea(t,r):Tr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Jc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Xm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Jc.enqueueReplaceState(e,e.state,null)}function rf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Jh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Jn(s):(s=Nn(e)?Qr:hn.current,r.context=ea(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(nf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Jc.enqueueReplaceState(r,r.state,null),Ec(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ra(t,e){try{var n="",i=e;do n+=fy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function ku(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function sf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var BM=typeof WeakMap=="function"?WeakMap:Map;function Dv(t,e,n){n=Wi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Cc||(Cc=!0,mf=i),sf(t,e)},n}function Lv(t,e,n){n=Wi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){sf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){sf(t,e),typeof i!="function"&&(yr===null?yr=new Set([this]):yr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Km(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new BM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=QM.bind(null,t,e,n),e.then(t,t))}function $m(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Ym(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Wi(-1,1),e.tag=2,Sr(n,e,1))),n.lanes|=1),t)}var zM=Qi.ReactCurrentOwner,Rn=!1;function gn(t,e,n,i){e.child=t===null?lv(e,null,n,i):na(e,t.child,n,i)}function Zm(t,e,n,i,r){n=n.render;var s=e.ref;return Ks(e,r),i=ip(t,e,n,i,s,r),n=rp(),t!==null&&!Rn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,qi(t,e,r)):(Pt&&n&&jh(e),e.flags|=1,gn(t,e,i,r),e.child)}function qm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!pp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Iv(t,e,s,i,r)):(t=$l(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:oo,n(a,i)&&t.ref===e.ref)return qi(t,e,r)}return e.flags|=1,t=wr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Iv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(oo(s,i)&&t.ref===e.ref)if(Rn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Rn=!0);else return e.lanes=t.lanes,qi(t,e,r)}return af(t,e,n,i,r)}function kv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Et(zs,Un),Un|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Et(zs,Un),Un|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Et(zs,Un),Un|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Et(zs,Un),Un|=i;return gn(t,e,r,n),e.child}function Uv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function af(t,e,n,i,r){var s=Nn(n)?Qr:hn.current;return s=ea(e,s),Ks(e,r),n=ip(t,e,n,i,s,r),i=rp(),t!==null&&!Rn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,qi(t,e,r)):(Pt&&i&&jh(e),e.flags|=1,gn(t,e,n,r),e.child)}function Jm(t,e,n,i,r){if(Nn(n)){var s=!0;_c(e)}else s=!1;if(Ks(e,r),e.stateNode===null)jl(t,e),Nv(e,n,i),rf(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=Jn(c):(c=Nn(n)?Qr:hn.current,c=ea(e,c));var f=n.getDerivedStateFromProps,u=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function";u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Xm(e,a,i,c),lr=!1;var d=e.memoizedState;a.state=d,Ec(e,i,a,r),l=e.memoizedState,o!==i||d!==l||Pn.current||lr?(typeof f=="function"&&(nf(e,n,f,i),l=e.memoizedState),(o=lr||jm(e,n,o,i,d,l,c))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,uv(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:oi(e.type,o),a.props=c,u=e.pendingProps,d=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=Jn(l):(l=Nn(n)?Qr:hn.current,l=ea(e,l));var h=n.getDerivedStateFromProps;(f=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==u||d!==l)&&Xm(e,a,i,l),lr=!1,d=e.memoizedState,a.state=d,Ec(e,i,a,r);var m=e.memoizedState;o!==u||d!==m||Pn.current||lr?(typeof h=="function"&&(nf(e,n,h,i),m=e.memoizedState),(c=lr||jm(e,n,c,i,d,m,l)||!1)?(f||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return of(t,e,n,i,s,r)}function of(t,e,n,i,r,s){Uv(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Fm(e,n,!1),qi(t,e,s);i=e.stateNode,zM.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=na(e,t.child,null,s),e.child=na(e,null,o,s)):gn(t,e,o,s),e.memoizedState=i.state,r&&Fm(e,n,!0),e.child}function Fv(t){var e=t.stateNode;e.pendingContext?Um(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Um(t,e.context,!1),Qh(t,e.containerInfo)}function Qm(t,e,n,i,r){return ta(),Kh(r),e.flags|=256,gn(t,e,n,i),e.child}var lf={dehydrated:null,treeContext:null,retryLane:0};function cf(t){return{baseLanes:t,cachePool:null,transitions:null}}function Ov(t,e,n){var i=e.pendingProps,r=Nt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Et(Nt,r&1),t===null)return ef(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=tu(a,i,0,null),t=qr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=cf(n),e.memoizedState=lf,t):op(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return HM(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=wr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=wr(o,s):(s=qr(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?cf(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=lf,i}return s=t.child,t=s.sibling,i=wr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function op(t,e){return e=tu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function rl(t,e,n,i){return i!==null&&Kh(i),na(e,t.child,null,n),t=op(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function HM(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=ku(Error(Se(422))),rl(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=tu({mode:"visible",children:i.children},r,0,null),s=qr(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&na(e,t.child,null,a),e.child.memoizedState=cf(a),e.memoizedState=lf,s);if(!(e.mode&1))return rl(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(Se(419)),i=ku(s,i,void 0),rl(t,e,a,i)}if(o=(a&t.childLanes)!==0,Rn||o){if(i=Jt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Zi(t,r),fi(i,t,r,-1))}return hp(),i=ku(Error(Se(421))),rl(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=e1.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,On=_r(r.nextSibling),Bn=e,Pt=!0,ci=null,t!==null&&(Xn[Kn++]=zi,Xn[Kn++]=Hi,Xn[Kn++]=es,zi=t.id,Hi=t.overflow,es=e),e=op(e,i.children),e.flags|=4096,e)}function eg(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),tf(t.return,e,n)}function Uu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Bv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(gn(t,e,i.children,n),i=Nt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&eg(t,n,e);else if(t.tag===19)eg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Et(Nt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&bc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Uu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&bc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Uu(e,!0,n,null,s);break;case"together":Uu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function jl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function qi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ns|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Se(153));if(e.child!==null){for(t=e.child,n=wr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=wr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function GM(t,e,n){switch(e.tag){case 3:Fv(e),ta();break;case 5:dv(e);break;case 1:Nn(e.type)&&_c(e);break;case 4:Qh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Et(Mc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Et(Nt,Nt.current&1),e.flags|=128,null):n&e.child.childLanes?Ov(t,e,n):(Et(Nt,Nt.current&1),t=qi(t,e,n),t!==null?t.sibling:null);Et(Nt,Nt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Bv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Et(Nt,Nt.current),i)break;return null;case 22:case 23:return e.lanes=0,kv(t,e,n)}return qi(t,e,n)}var zv,uf,Hv,Gv;zv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};uf=function(){};Hv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,$r(Ti.current);var s=null;switch(n){case"input":r=Nd(t,r),i=Nd(t,i),s=[];break;case"select":r=It({},r,{value:void 0}),i=It({},i,{value:void 0}),s=[];break;case"textarea":r=Id(t,r),i=Id(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=xc)}Ud(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(eo.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(eo.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Tt("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};Gv=function(t,e,n,i){n!==i&&(e.flags|=4)};function wa(t,e){if(!Pt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function cn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function VM(t,e,n){var i=e.pendingProps;switch(Xh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return cn(e),null;case 1:return Nn(e.type)&&vc(),cn(e),null;case 3:return i=e.stateNode,ia(),Rt(Pn),Rt(hn),tp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(nl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ci!==null&&(vf(ci),ci=null))),uf(t,e),cn(e),null;case 5:ep(e);var r=$r(ho.current);if(n=e.type,t!==null&&e.stateNode!=null)Hv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Se(166));return cn(e),null}if(t=$r(Ti.current),nl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[yi]=e,i[uo]=s,t=(e.mode&1)!==0,n){case"dialog":Tt("cancel",i),Tt("close",i);break;case"iframe":case"object":case"embed":Tt("load",i);break;case"video":case"audio":for(r=0;r<ka.length;r++)Tt(ka[r],i);break;case"source":Tt("error",i);break;case"img":case"image":case"link":Tt("error",i),Tt("load",i);break;case"details":Tt("toggle",i);break;case"input":cm(i,s),Tt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Tt("invalid",i);break;case"textarea":dm(i,s),Tt("invalid",i)}Ud(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&tl(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&tl(i.textContent,o,t),r=["children",""+o]):eo.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Tt("scroll",i)}switch(n){case"input":Ko(i),um(i,s,!0);break;case"textarea":Ko(i),fm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=xc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=gx(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[yi]=e,t[uo]=i,zv(t,e,!1,!1),e.stateNode=t;e:{switch(a=Fd(n,i),n){case"dialog":Tt("cancel",t),Tt("close",t),r=i;break;case"iframe":case"object":case"embed":Tt("load",t),r=i;break;case"video":case"audio":for(r=0;r<ka.length;r++)Tt(ka[r],t);r=i;break;case"source":Tt("error",t),r=i;break;case"img":case"image":case"link":Tt("error",t),Tt("load",t),r=i;break;case"details":Tt("toggle",t),r=i;break;case"input":cm(t,i),r=Nd(t,i),Tt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=It({},i,{value:void 0}),Tt("invalid",t);break;case"textarea":dm(t,i),r=Id(t,i),Tt("invalid",t);break;default:r=i}Ud(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?_x(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&xx(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&to(t,l):typeof l=="number"&&to(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(eo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Tt("scroll",t):l!=null&&Nh(t,s,l,a))}switch(n){case"input":Ko(t),um(t,i,!1);break;case"textarea":Ko(t),fm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+br(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Vs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Vs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=xc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return cn(e),null;case 6:if(t&&e.stateNode!=null)Gv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Se(166));if(n=$r(ho.current),$r(Ti.current),nl(e)){if(i=e.stateNode,n=e.memoizedProps,i[yi]=e,(s=i.nodeValue!==n)&&(t=Bn,t!==null))switch(t.tag){case 3:tl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&tl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[yi]=e,e.stateNode=i}return cn(e),null;case 13:if(Rt(Nt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Pt&&On!==null&&e.mode&1&&!(e.flags&128))av(),ta(),e.flags|=98560,s=!1;else if(s=nl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Se(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Se(317));s[yi]=e}else ta(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;cn(e),s=!1}else ci!==null&&(vf(ci),ci=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Nt.current&1?Kt===0&&(Kt=3):hp())),e.updateQueue!==null&&(e.flags|=4),cn(e),null);case 4:return ia(),uf(t,e),t===null&&lo(e.stateNode.containerInfo),cn(e),null;case 10:return Zh(e.type._context),cn(e),null;case 17:return Nn(e.type)&&vc(),cn(e),null;case 19:if(Rt(Nt),s=e.memoizedState,s===null)return cn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)wa(s,!1);else{if(Kt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=bc(t),a!==null){for(e.flags|=128,wa(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Et(Nt,Nt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Bt()>sa&&(e.flags|=128,i=!0,wa(s,!1),e.lanes=4194304)}else{if(!i)if(t=bc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),wa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Pt)return cn(e),null}else 2*Bt()-s.renderingStartTime>sa&&n!==1073741824&&(e.flags|=128,i=!0,wa(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Bt(),e.sibling=null,n=Nt.current,Et(Nt,i?n&1|2:n&1),e):(cn(e),null);case 22:case 23:return fp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Un&1073741824&&(cn(e),e.subtreeFlags&6&&(e.flags|=8192)):cn(e),null;case 24:return null;case 25:return null}throw Error(Se(156,e.tag))}function WM(t,e){switch(Xh(e),e.tag){case 1:return Nn(e.type)&&vc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ia(),Rt(Pn),Rt(hn),tp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return ep(e),null;case 13:if(Rt(Nt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Se(340));ta()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Rt(Nt),null;case 4:return ia(),null;case 10:return Zh(e.type._context),null;case 22:case 23:return fp(),null;case 24:return null;default:return null}}var sl=!1,fn=!1,jM=typeof WeakSet=="function"?WeakSet:Set,Ne=null;function Bs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Ut(t,e,i)}else n.current=null}function df(t,e,n){try{n()}catch(i){Ut(t,e,i)}}var tg=!1;function XM(t,e){if(Kd=pc,t=Kx(),Wh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,f=0,u=t,d=null;t:for(;;){for(var h;u!==n||r!==0&&u.nodeType!==3||(o=a+r),u!==s||i!==0&&u.nodeType!==3||(l=a+i),u.nodeType===3&&(a+=u.nodeValue.length),(h=u.firstChild)!==null;)d=u,u=h;for(;;){if(u===t)break t;if(d===n&&++c===r&&(o=a),d===s&&++f===i&&(l=a),(h=u.nextSibling)!==null)break;u=d,d=u.parentNode}u=h}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for($d={focusedElem:t,selectionRange:n},pc=!1,Ne=e;Ne!==null;)if(e=Ne,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ne=t;else for(;Ne!==null;){e=Ne;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var x=m.memoizedProps,g=m.memoizedState,p=e.stateNode,v=p.getSnapshotBeforeUpdate(e.elementType===e.type?x:oi(e.type,x),g);p.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Se(163))}}catch(w){Ut(e,e.return,w)}if(t=e.sibling,t!==null){t.return=e.return,Ne=t;break}Ne=e.return}return m=tg,tg=!1,m}function Xa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&df(e,n,s)}r=r.next}while(r!==i)}}function Qc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function ff(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Vv(t){var e=t.alternate;e!==null&&(t.alternate=null,Vv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[yi],delete e[uo],delete e[qd],delete e[RM],delete e[CM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Wv(t){return t.tag===5||t.tag===3||t.tag===4}function ng(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Wv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function hf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=xc));else if(i!==4&&(t=t.child,t!==null))for(hf(t,e,n),t=t.sibling;t!==null;)hf(t,e,n),t=t.sibling}function pf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(pf(t,e,n),t=t.sibling;t!==null;)pf(t,e,n),t=t.sibling}var Qt=null,li=!1;function tr(t,e,n){for(n=n.child;n!==null;)jv(t,e,n),n=n.sibling}function jv(t,e,n){if(bi&&typeof bi.onCommitFiberUnmount=="function")try{bi.onCommitFiberUnmount(jc,n)}catch{}switch(n.tag){case 5:fn||Bs(n,e);case 6:var i=Qt,r=li;Qt=null,tr(t,e,n),Qt=i,li=r,Qt!==null&&(li?(t=Qt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Qt.removeChild(n.stateNode));break;case 18:Qt!==null&&(li?(t=Qt,n=n.stateNode,t.nodeType===8?Cu(t.parentNode,n):t.nodeType===1&&Cu(t,n),so(t)):Cu(Qt,n.stateNode));break;case 4:i=Qt,r=li,Qt=n.stateNode.containerInfo,li=!0,tr(t,e,n),Qt=i,li=r;break;case 0:case 11:case 14:case 15:if(!fn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&df(n,e,a),r=r.next}while(r!==i)}tr(t,e,n);break;case 1:if(!fn&&(Bs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Ut(n,e,o)}tr(t,e,n);break;case 21:tr(t,e,n);break;case 22:n.mode&1?(fn=(i=fn)||n.memoizedState!==null,tr(t,e,n),fn=i):tr(t,e,n);break;default:tr(t,e,n)}}function ig(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new jM),e.forEach(function(i){var r=t1.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ni(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:Qt=o.stateNode,li=!1;break e;case 3:Qt=o.stateNode.containerInfo,li=!0;break e;case 4:Qt=o.stateNode.containerInfo,li=!0;break e}o=o.return}if(Qt===null)throw Error(Se(160));jv(s,a,r),Qt=null,li=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Ut(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Xv(e,t),e=e.sibling}function Xv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ni(e,t),mi(t),i&4){try{Xa(3,t,t.return),Qc(3,t)}catch(x){Ut(t,t.return,x)}try{Xa(5,t,t.return)}catch(x){Ut(t,t.return,x)}}break;case 1:ni(e,t),mi(t),i&512&&n!==null&&Bs(n,n.return);break;case 5:if(ni(e,t),mi(t),i&512&&n!==null&&Bs(n,n.return),t.flags&32){var r=t.stateNode;try{to(r,"")}catch(x){Ut(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&px(r,s),Fd(o,a);var c=Fd(o,s);for(a=0;a<l.length;a+=2){var f=l[a],u=l[a+1];f==="style"?_x(r,u):f==="dangerouslySetInnerHTML"?xx(r,u):f==="children"?to(r,u):Nh(r,f,u,c)}switch(o){case"input":Dd(r,s);break;case"textarea":mx(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var h=s.value;h!=null?Vs(r,!!s.multiple,h,!1):d!==!!s.multiple&&(s.defaultValue!=null?Vs(r,!!s.multiple,s.defaultValue,!0):Vs(r,!!s.multiple,s.multiple?[]:"",!1))}r[uo]=s}catch(x){Ut(t,t.return,x)}}break;case 6:if(ni(e,t),mi(t),i&4){if(t.stateNode===null)throw Error(Se(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){Ut(t,t.return,x)}}break;case 3:if(ni(e,t),mi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{so(e.containerInfo)}catch(x){Ut(t,t.return,x)}break;case 4:ni(e,t),mi(t);break;case 13:ni(e,t),mi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(up=Bt())),i&4&&ig(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(fn=(c=fn)||f,ni(e,t),fn=c):ni(e,t),mi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!f&&t.mode&1)for(Ne=t,f=t.child;f!==null;){for(u=Ne=f;Ne!==null;){switch(d=Ne,h=d.child,d.tag){case 0:case 11:case 14:case 15:Xa(4,d,d.return);break;case 1:Bs(d,d.return);var m=d.stateNode;if(typeof m.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(x){Ut(i,n,x)}}break;case 5:Bs(d,d.return);break;case 22:if(d.memoizedState!==null){sg(u);continue}}h!==null?(h.return=d,Ne=h):sg(u)}f=f.sibling}e:for(f=null,u=t;;){if(u.tag===5){if(f===null){f=u;try{r=u.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=u.stateNode,l=u.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=vx("display",a))}catch(x){Ut(t,t.return,x)}}}else if(u.tag===6){if(f===null)try{u.stateNode.nodeValue=c?"":u.memoizedProps}catch(x){Ut(t,t.return,x)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===t)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;f===u&&(f=null),u=u.return}f===u&&(f=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:ni(e,t),mi(t),i&4&&ig(t);break;case 21:break;default:ni(e,t),mi(t)}}function mi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Wv(n)){var i=n;break e}n=n.return}throw Error(Se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(to(r,""),i.flags&=-33);var s=ng(t);pf(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=ng(t);hf(t,o,a);break;default:throw Error(Se(161))}}catch(l){Ut(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function KM(t,e,n){Ne=t,Kv(t)}function Kv(t,e,n){for(var i=(t.mode&1)!==0;Ne!==null;){var r=Ne,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||sl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||fn;o=sl;var c=fn;if(sl=a,(fn=l)&&!c)for(Ne=r;Ne!==null;)a=Ne,l=a.child,a.tag===22&&a.memoizedState!==null?ag(r):l!==null?(l.return=a,Ne=l):ag(r);for(;s!==null;)Ne=s,Kv(s),s=s.sibling;Ne=r,sl=o,fn=c}rg(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ne=s):rg(t)}}function rg(t){for(;Ne!==null;){var e=Ne;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:fn||Qc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!fn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:oi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Gm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Gm(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var f=c.memoizedState;if(f!==null){var u=f.dehydrated;u!==null&&so(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Se(163))}fn||e.flags&512&&ff(e)}catch(d){Ut(e,e.return,d)}}if(e===t){Ne=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ne=n;break}Ne=e.return}}function sg(t){for(;Ne!==null;){var e=Ne;if(e===t){Ne=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ne=n;break}Ne=e.return}}function ag(t){for(;Ne!==null;){var e=Ne;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Qc(4,e)}catch(l){Ut(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ut(e,r,l)}}var s=e.return;try{ff(e)}catch(l){Ut(e,s,l)}break;case 5:var a=e.return;try{ff(e)}catch(l){Ut(e,a,l)}}}catch(l){Ut(e,e.return,l)}if(e===t){Ne=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ne=o;break}Ne=e.return}}var $M=Math.ceil,Rc=Qi.ReactCurrentDispatcher,lp=Qi.ReactCurrentOwner,qn=Qi.ReactCurrentBatchConfig,ft=0,Jt=null,Vt=null,nn=0,Un=0,zs=Nr(0),Kt=0,xo=null,ns=0,eu=0,cp=0,Ka=null,An=null,up=0,sa=1/0,Ui=null,Cc=!1,mf=null,yr=null,al=!1,pr=null,Pc=0,$a=0,gf=null,Xl=-1,Kl=0;function vn(){return ft&6?Bt():Xl!==-1?Xl:Xl=Bt()}function Mr(t){return t.mode&1?ft&2&&nn!==0?nn&-nn:NM.transition!==null?(Kl===0&&(Kl=Nx()),Kl):(t=vt,t!==0||(t=window.event,t=t===void 0?16:Ox(t.type)),t):1}function fi(t,e,n,i){if(50<$a)throw $a=0,gf=null,Error(Se(185));Io(t,n,i),(!(ft&2)||t!==Jt)&&(t===Jt&&(!(ft&2)&&(eu|=n),Kt===4&&ur(t,nn)),Dn(t,i),n===1&&ft===0&&!(e.mode&1)&&(sa=Bt()+500,Zc&&Dr()))}function Dn(t,e){var n=t.callbackNode;Ny(t,e);var i=hc(t,t===Jt?nn:0);if(i===0)n!==null&&mm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&mm(n),e===1)t.tag===0?PM(og.bind(null,t)):iv(og.bind(null,t)),TM(function(){!(ft&6)&&Dr()}),n=null;else{switch(Dx(i)){case 1:n=Uh;break;case 4:n=Cx;break;case 16:n=fc;break;case 536870912:n=Px;break;default:n=fc}n=t_(n,$v.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function $v(t,e){if(Xl=-1,Kl=0,ft&6)throw Error(Se(327));var n=t.callbackNode;if($s()&&t.callbackNode!==n)return null;var i=hc(t,t===Jt?nn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Nc(t,i);else{e=i;var r=ft;ft|=2;var s=Zv();(Jt!==t||nn!==e)&&(Ui=null,sa=Bt()+500,Zr(t,e));do try{qM();break}catch(o){Yv(t,o)}while(!0);Yh(),Rc.current=s,ft=r,Vt!==null?e=0:(Jt=null,nn=0,e=Kt)}if(e!==0){if(e===2&&(r=Gd(t),r!==0&&(i=r,e=xf(t,r))),e===1)throw n=xo,Zr(t,0),ur(t,i),Dn(t,Bt()),n;if(e===6)ur(t,i);else{if(r=t.current.alternate,!(i&30)&&!YM(r)&&(e=Nc(t,i),e===2&&(s=Gd(t),s!==0&&(i=s,e=xf(t,s))),e===1))throw n=xo,Zr(t,0),ur(t,i),Dn(t,Bt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Se(345));case 2:Vr(t,An,Ui);break;case 3:if(ur(t,i),(i&130023424)===i&&(e=up+500-Bt(),10<e)){if(hc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){vn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Zd(Vr.bind(null,t,An,Ui),e);break}Vr(t,An,Ui);break;case 4:if(ur(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-di(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Bt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*$M(i/1960))-i,10<i){t.timeoutHandle=Zd(Vr.bind(null,t,An,Ui),i);break}Vr(t,An,Ui);break;case 5:Vr(t,An,Ui);break;default:throw Error(Se(329))}}}return Dn(t,Bt()),t.callbackNode===n?$v.bind(null,t):null}function xf(t,e){var n=Ka;return t.current.memoizedState.isDehydrated&&(Zr(t,e).flags|=256),t=Nc(t,e),t!==2&&(e=An,An=n,e!==null&&vf(e)),t}function vf(t){An===null?An=t:An.push.apply(An,t)}function YM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!hi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ur(t,e){for(e&=~cp,e&=~eu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-di(e),i=1<<n;t[n]=-1,e&=~i}}function og(t){if(ft&6)throw Error(Se(327));$s();var e=hc(t,0);if(!(e&1))return Dn(t,Bt()),null;var n=Nc(t,e);if(t.tag!==0&&n===2){var i=Gd(t);i!==0&&(e=i,n=xf(t,i))}if(n===1)throw n=xo,Zr(t,0),ur(t,e),Dn(t,Bt()),n;if(n===6)throw Error(Se(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Vr(t,An,Ui),Dn(t,Bt()),null}function dp(t,e){var n=ft;ft|=1;try{return t(e)}finally{ft=n,ft===0&&(sa=Bt()+500,Zc&&Dr())}}function is(t){pr!==null&&pr.tag===0&&!(ft&6)&&$s();var e=ft;ft|=1;var n=qn.transition,i=vt;try{if(qn.transition=null,vt=1,t)return t()}finally{vt=i,qn.transition=n,ft=e,!(ft&6)&&Dr()}}function fp(){Un=zs.current,Rt(zs)}function Zr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,bM(n)),Vt!==null)for(n=Vt.return;n!==null;){var i=n;switch(Xh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&vc();break;case 3:ia(),Rt(Pn),Rt(hn),tp();break;case 5:ep(i);break;case 4:ia();break;case 13:Rt(Nt);break;case 19:Rt(Nt);break;case 10:Zh(i.type._context);break;case 22:case 23:fp()}n=n.return}if(Jt=t,Vt=t=wr(t.current,null),nn=Un=e,Kt=0,xo=null,cp=eu=ns=0,An=Ka=null,Kr!==null){for(e=0;e<Kr.length;e++)if(n=Kr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}Kr=null}return t}function Yv(t,e){do{var n=Vt;try{if(Yh(),Vl.current=Ac,Tc){for(var i=Lt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Tc=!1}if(ts=0,qt=Xt=Lt=null,ja=!1,po=0,lp.current=null,n===null||n.return===null){Kt=1,xo=e,Vt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=nn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,f=o,u=f.tag;if(!(f.mode&1)&&(u===0||u===11||u===15)){var d=f.alternate;d?(f.updateQueue=d.updateQueue,f.memoizedState=d.memoizedState,f.lanes=d.lanes):(f.updateQueue=null,f.memoizedState=null)}var h=$m(a);if(h!==null){h.flags&=-257,Ym(h,a,o,s,e),h.mode&1&&Km(s,c,e),e=h,l=c;var m=e.updateQueue;if(m===null){var x=new Set;x.add(l),e.updateQueue=x}else m.add(l);break e}else{if(!(e&1)){Km(s,c,e),hp();break e}l=Error(Se(426))}}else if(Pt&&o.mode&1){var g=$m(a);if(g!==null){!(g.flags&65536)&&(g.flags|=256),Ym(g,a,o,s,e),Kh(ra(l,o));break e}}s=l=ra(l,o),Kt!==4&&(Kt=2),Ka===null?Ka=[s]:Ka.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=Dv(s,l,e);Hm(s,p);break e;case 1:o=l;var v=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(yr===null||!yr.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var w=Lv(s,o,e);Hm(s,w);break e}}s=s.return}while(s!==null)}Jv(n)}catch(b){e=b,Vt===n&&n!==null&&(Vt=n=n.return);continue}break}while(!0)}function Zv(){var t=Rc.current;return Rc.current=Ac,t===null?Ac:t}function hp(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),Jt===null||!(ns&268435455)&&!(eu&268435455)||ur(Jt,nn)}function Nc(t,e){var n=ft;ft|=2;var i=Zv();(Jt!==t||nn!==e)&&(Ui=null,Zr(t,e));do try{ZM();break}catch(r){Yv(t,r)}while(!0);if(Yh(),ft=n,Rc.current=i,Vt!==null)throw Error(Se(261));return Jt=null,nn=0,Kt}function ZM(){for(;Vt!==null;)qv(Vt)}function qM(){for(;Vt!==null&&!My();)qv(Vt)}function qv(t){var e=e_(t.alternate,t,Un);t.memoizedProps=t.pendingProps,e===null?Jv(t):Vt=e,lp.current=null}function Jv(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=WM(n,e),n!==null){n.flags&=32767,Vt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Kt=6,Vt=null;return}}else if(n=VM(n,e,Un),n!==null){Vt=n;return}if(e=e.sibling,e!==null){Vt=e;return}Vt=e=t}while(e!==null);Kt===0&&(Kt=5)}function Vr(t,e,n){var i=vt,r=qn.transition;try{qn.transition=null,vt=1,JM(t,e,n,i)}finally{qn.transition=r,vt=i}return null}function JM(t,e,n,i){do $s();while(pr!==null);if(ft&6)throw Error(Se(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Se(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Dy(t,s),t===Jt&&(Vt=Jt=null,nn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||al||(al=!0,t_(fc,function(){return $s(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=qn.transition,qn.transition=null;var a=vt;vt=1;var o=ft;ft|=4,lp.current=null,XM(t,n),Xv(n,t),vM($d),pc=!!Kd,$d=Kd=null,t.current=n,KM(n),wy(),ft=o,vt=a,qn.transition=s}else t.current=n;if(al&&(al=!1,pr=t,Pc=r),s=t.pendingLanes,s===0&&(yr=null),Ty(n.stateNode),Dn(t,Bt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Cc)throw Cc=!1,t=mf,mf=null,t;return Pc&1&&t.tag!==0&&$s(),s=t.pendingLanes,s&1?t===gf?$a++:($a=0,gf=t):$a=0,Dr(),null}function $s(){if(pr!==null){var t=Dx(Pc),e=qn.transition,n=vt;try{if(qn.transition=null,vt=16>t?16:t,pr===null)var i=!1;else{if(t=pr,pr=null,Pc=0,ft&6)throw Error(Se(331));var r=ft;for(ft|=4,Ne=t.current;Ne!==null;){var s=Ne,a=s.child;if(Ne.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Ne=c;Ne!==null;){var f=Ne;switch(f.tag){case 0:case 11:case 15:Xa(8,f,s)}var u=f.child;if(u!==null)u.return=f,Ne=u;else for(;Ne!==null;){f=Ne;var d=f.sibling,h=f.return;if(Vv(f),f===c){Ne=null;break}if(d!==null){d.return=h,Ne=d;break}Ne=h}}}var m=s.alternate;if(m!==null){var x=m.child;if(x!==null){m.child=null;do{var g=x.sibling;x.sibling=null,x=g}while(x!==null)}}Ne=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ne=a;else e:for(;Ne!==null;){if(s=Ne,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Xa(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Ne=p;break e}Ne=s.return}}var v=t.current;for(Ne=v;Ne!==null;){a=Ne;var S=a.child;if(a.subtreeFlags&2064&&S!==null)S.return=a,Ne=S;else e:for(a=v;Ne!==null;){if(o=Ne,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Qc(9,o)}}catch(b){Ut(o,o.return,b)}if(o===a){Ne=null;break e}var w=o.sibling;if(w!==null){w.return=o.return,Ne=w;break e}Ne=o.return}}if(ft=r,Dr(),bi&&typeof bi.onPostCommitFiberRoot=="function")try{bi.onPostCommitFiberRoot(jc,t)}catch{}i=!0}return i}finally{vt=n,qn.transition=e}}return!1}function lg(t,e,n){e=ra(n,e),e=Dv(t,e,1),t=Sr(t,e,1),e=vn(),t!==null&&(Io(t,1,e),Dn(t,e))}function Ut(t,e,n){if(t.tag===3)lg(t,t,n);else for(;e!==null;){if(e.tag===3){lg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(yr===null||!yr.has(i))){t=ra(n,t),t=Lv(e,t,1),e=Sr(e,t,1),t=vn(),e!==null&&(Io(e,1,t),Dn(e,t));break}}e=e.return}}function QM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=vn(),t.pingedLanes|=t.suspendedLanes&n,Jt===t&&(nn&n)===n&&(Kt===4||Kt===3&&(nn&130023424)===nn&&500>Bt()-up?Zr(t,0):cp|=n),Dn(t,e)}function Qv(t,e){e===0&&(t.mode&1?(e=Zo,Zo<<=1,!(Zo&130023424)&&(Zo=4194304)):e=1);var n=vn();t=Zi(t,e),t!==null&&(Io(t,e,n),Dn(t,n))}function e1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Qv(t,n)}function t1(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Se(314))}i!==null&&i.delete(e),Qv(t,n)}var e_;e_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Pn.current)Rn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Rn=!1,GM(t,e,n);Rn=!!(t.flags&131072)}else Rn=!1,Pt&&e.flags&1048576&&rv(e,yc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;jl(t,e),t=e.pendingProps;var r=ea(e,hn.current);Ks(e,n),r=ip(null,e,i,t,r,n);var s=rp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Nn(i)?(s=!0,_c(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Jh(e),r.updater=Jc,e.stateNode=r,r._reactInternals=e,rf(e,i,t,n),e=of(null,e,i,!0,s,n)):(e.tag=0,Pt&&s&&jh(e),gn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(jl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=i1(i),t=oi(i,t),r){case 0:e=af(null,e,i,t,n);break e;case 1:e=Jm(null,e,i,t,n);break e;case 11:e=Zm(null,e,i,t,n);break e;case 14:e=qm(null,e,i,oi(i.type,t),n);break e}throw Error(Se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:oi(i,r),af(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:oi(i,r),Jm(t,e,i,r,n);case 3:e:{if(Fv(e),t===null)throw Error(Se(387));i=e.pendingProps,s=e.memoizedState,r=s.element,uv(t,e),Ec(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ra(Error(Se(423)),e),e=Qm(t,e,i,n,r);break e}else if(i!==r){r=ra(Error(Se(424)),e),e=Qm(t,e,i,n,r);break e}else for(On=_r(e.stateNode.containerInfo.firstChild),Bn=e,Pt=!0,ci=null,n=lv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ta(),i===r){e=qi(t,e,n);break e}gn(t,e,i,n)}e=e.child}return e;case 5:return dv(e),t===null&&ef(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Yd(i,r)?a=null:s!==null&&Yd(i,s)&&(e.flags|=32),Uv(t,e),gn(t,e,a,n),e.child;case 6:return t===null&&ef(e),null;case 13:return Ov(t,e,n);case 4:return Qh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=na(e,null,i,n):gn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:oi(i,r),Zm(t,e,i,r,n);case 7:return gn(t,e,e.pendingProps,n),e.child;case 8:return gn(t,e,e.pendingProps.children,n),e.child;case 12:return gn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Et(Mc,i._currentValue),i._currentValue=a,s!==null)if(hi(s.value,a)){if(s.children===r.children&&!Pn.current){e=qi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Wi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var f=c.pending;f===null?l.next=l:(l.next=f.next,f.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),tf(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(Se(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),tf(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}gn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ks(e,n),r=Jn(r),i=i(r),e.flags|=1,gn(t,e,i,n),e.child;case 14:return i=e.type,r=oi(i,e.pendingProps),r=oi(i.type,r),qm(t,e,i,r,n);case 15:return Iv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:oi(i,r),jl(t,e),e.tag=1,Nn(i)?(t=!0,_c(e)):t=!1,Ks(e,n),Nv(e,i,r),rf(e,i,r,n),of(null,e,i,!0,t,n);case 19:return Bv(t,e,n);case 22:return kv(t,e,n)}throw Error(Se(156,e.tag))};function t_(t,e){return Rx(t,e)}function n1(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,e,n,i){return new n1(t,e,n,i)}function pp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function i1(t){if(typeof t=="function")return pp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Lh)return 11;if(t===Ih)return 14}return 2}function wr(t,e){var n=t.alternate;return n===null?(n=Zn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function $l(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")pp(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Ps:return qr(n.children,r,s,e);case Dh:a=8,r|=8;break;case Ad:return t=Zn(12,n,e,r|2),t.elementType=Ad,t.lanes=s,t;case Rd:return t=Zn(13,n,e,r),t.elementType=Rd,t.lanes=s,t;case Cd:return t=Zn(19,n,e,r),t.elementType=Cd,t.lanes=s,t;case dx:return tu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case cx:a=10;break e;case ux:a=9;break e;case Lh:a=11;break e;case Ih:a=14;break e;case or:a=16,i=null;break e}throw Error(Se(130,t==null?t:typeof t,""))}return e=Zn(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function qr(t,e,n,i){return t=Zn(7,t,i,e),t.lanes=n,t}function tu(t,e,n,i){return t=Zn(22,t,i,e),t.elementType=dx,t.lanes=n,t.stateNode={isHidden:!1},t}function Fu(t,e,n){return t=Zn(6,t,null,e),t.lanes=n,t}function Ou(t,e,n){return e=Zn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function r1(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=vu(0),this.expirationTimes=vu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function mp(t,e,n,i,r,s,a,o,l){return t=new r1(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Zn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Jh(s),t}function s1(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Cs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function n_(t){if(!t)return Tr;t=t._reactInternals;e:{if(us(t)!==t||t.tag!==1)throw Error(Se(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Nn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Se(171))}if(t.tag===1){var n=t.type;if(Nn(n))return nv(t,n,e)}return e}function i_(t,e,n,i,r,s,a,o,l){return t=mp(n,i,!0,t,r,s,a,o,l),t.context=n_(null),n=t.current,i=vn(),r=Mr(n),s=Wi(i,r),s.callback=e??null,Sr(n,s,r),t.current.lanes=r,Io(t,r,i),Dn(t,i),t}function nu(t,e,n,i){var r=e.current,s=vn(),a=Mr(r);return n=n_(n),e.context===null?e.context=n:e.pendingContext=n,e=Wi(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Sr(r,e,a),t!==null&&(fi(t,r,a,s),Gl(t,r,a)),a}function Dc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function cg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function gp(t,e){cg(t,e),(t=t.alternate)&&cg(t,e)}function a1(){return null}var r_=typeof reportError=="function"?reportError:function(t){console.error(t)};function xp(t){this._internalRoot=t}iu.prototype.render=xp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Se(409));nu(t,e,null,null)};iu.prototype.unmount=xp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;is(function(){nu(null,t,null,null)}),e[Yi]=null}};function iu(t){this._internalRoot=t}iu.prototype.unstable_scheduleHydration=function(t){if(t){var e=kx();t={blockedOn:null,target:t,priority:e};for(var n=0;n<cr.length&&e!==0&&e<cr[n].priority;n++);cr.splice(n,0,t),n===0&&Fx(t)}};function vp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ru(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function ug(){}function o1(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Dc(a);s.call(c)}}var a=i_(e,i,t,0,null,!1,!1,"",ug);return t._reactRootContainer=a,t[Yi]=a.current,lo(t.nodeType===8?t.parentNode:t),is(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=Dc(l);o.call(c)}}var l=mp(t,0,!1,null,null,!1,!1,"",ug);return t._reactRootContainer=l,t[Yi]=l.current,lo(t.nodeType===8?t.parentNode:t),is(function(){nu(e,l,n,i)}),l}function su(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Dc(a);o.call(l)}}nu(e,a,t,r)}else a=o1(n,e,t,r,i);return Dc(a)}Lx=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ia(e.pendingLanes);n!==0&&(Fh(e,n|1),Dn(e,Bt()),!(ft&6)&&(sa=Bt()+500,Dr()))}break;case 13:is(function(){var i=Zi(t,1);if(i!==null){var r=vn();fi(i,t,1,r)}}),gp(t,1)}};Oh=function(t){if(t.tag===13){var e=Zi(t,134217728);if(e!==null){var n=vn();fi(e,t,134217728,n)}gp(t,134217728)}};Ix=function(t){if(t.tag===13){var e=Mr(t),n=Zi(t,e);if(n!==null){var i=vn();fi(n,t,e,i)}gp(t,e)}};kx=function(){return vt};Ux=function(t,e){var n=vt;try{return vt=t,e()}finally{vt=n}};Bd=function(t,e,n){switch(e){case"input":if(Dd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Yc(i);if(!r)throw Error(Se(90));hx(i),Dd(i,r)}}}break;case"textarea":mx(t,n);break;case"select":e=n.value,e!=null&&Vs(t,!!n.multiple,e,!1)}};Mx=dp;wx=is;var l1={usingClientEntryPoint:!1,Events:[Uo,Is,Yc,Sx,yx,dp]},Ea={findFiberByHostInstance:Xr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},c1={bundleType:Ea.bundleType,version:Ea.version,rendererPackageName:Ea.rendererPackageName,rendererConfig:Ea.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Qi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Tx(t),t===null?null:t.stateNode},findFiberByHostInstance:Ea.findFiberByHostInstance||a1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ol=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ol.isDisabled&&ol.supportsFiber)try{jc=ol.inject(c1),bi=ol}catch{}}Vn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=l1;Vn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vp(e))throw Error(Se(200));return s1(t,e,null,n)};Vn.createRoot=function(t,e){if(!vp(t))throw Error(Se(299));var n=!1,i="",r=r_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=mp(t,1,!1,null,null,n,!1,i,r),t[Yi]=e.current,lo(t.nodeType===8?t.parentNode:t),new xp(e)};Vn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Se(188)):(t=Object.keys(t).join(","),Error(Se(268,t)));return t=Tx(e),t=t===null?null:t.stateNode,t};Vn.flushSync=function(t){return is(t)};Vn.hydrate=function(t,e,n){if(!ru(e))throw Error(Se(200));return su(null,t,e,!0,n)};Vn.hydrateRoot=function(t,e,n){if(!vp(t))throw Error(Se(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=r_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=i_(e,null,t,1,n??null,r,!1,s,a),t[Yi]=e.current,lo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new iu(e)};Vn.render=function(t,e,n){if(!ru(e))throw Error(Se(200));return su(null,t,e,!1,n)};Vn.unmountComponentAtNode=function(t){if(!ru(t))throw Error(Se(40));return t._reactRootContainer?(is(function(){su(null,null,t,!1,function(){t._reactRootContainer=null,t[Yi]=null})}),!0):!1};Vn.unstable_batchedUpdates=dp;Vn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!ru(n))throw Error(Se(200));if(t==null||t._reactInternals===void 0)throw Error(Se(38));return su(t,e,n,!1,i)};Vn.version="18.3.1-next-f1338f8080-20240426";function s_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s_)}catch(t){console.error(t)}}s_(),sx.exports=Vn;var u1=sx.exports,a_,dg=u1;a_=dg.createRoot,dg.hydrateRoot;const d1={start:{name:"Startstück",size:"2×2",blk:[0,0,2,2],exit:[2,0,0],drop:0,len:0,path:[{line:[[1,1],[2,.5]]}]},end:{name:"Zielstück",size:"2×2",blk:[0,0,2,2],exit:null,drop:0,len:1,path:[{line:[[0,.5],[1,1]]}]},s2:{name:"Kurze Bahn",size:"2×2",inv:"s2",w:1.2,blk:[0,0,2,2],exit:[2,0,0],drop:0,len:2,path:[{line:[[0,.5],[2,.5]]}]},s4:{name:"Mittlere Bahn",size:"4×2",inv:"s4",w:1.5,blk:[0,0,4,2],exit:[4,0,0],drop:0,len:4,tun:1,path:[{line:[[0,.5],[4,.5]]}]},s8:{name:"Lange Bahn",size:"8×2",inv:"s8",w:1.3,blk:[0,0,8,2],exit:[8,0,0],drop:0,len:8,tun:1,path:[{line:[[0,.5],[8,.5]]}]},c2r:{name:"Kurve",size:"2×2",inv:"c2",w:2.4,blk:[0,0,2,2],exit:[1,2,1],drop:0,len:2.2,path:[{arc:{c:[0,1],r:.5,a0:270,a1:360}},{line:[[.5,1],[.5,2]]}]},c2l:{name:"Kurve",size:"2×2",inv:"c2",w:2.4,blk:[0,-1,2,2],exit:[1,-1,3],drop:0,len:2.2,path:[{line:[[0,.5],[1,.5]]},{arc:{c:[1,0],r:.5,a0:90,a1:0}},{line:[[1.5,0],[1.5,-1]]}]},c4r:{name:"Große Kurve",size:"4×4",inv:"c4",w:2.8,blk:[0,0,4,4],exit:[3,4,1],drop:0,len:4.5,path:[{line:[[0,.5],[.5,.5]]},{arc:{c:[.5,2.5],r:2,a0:270,a1:360}},{line:[[2.5,2.5],[2.5,4]]}]},c4l:{name:"Große Kurve",size:"4×4",inv:"c4",w:2.8,blk:[0,-3,4,4],exit:[3,-3,3],drop:0,len:4.5,path:[{line:[[0,.5],[1.5,.5]]},{arc:{c:[1.5,-1.5],r:2,a0:90,a1:0}},{line:[[3.5,-1.5],[3.5,-3]]}]},w6:{name:"Kehre",size:"6×6",inv:"w6",w:2,blk:[0,0,6,6],exit:[0,6,2],drop:0,len:9,path:[{line:[[0,.5],[3,.5]]},{arc:{c:[3,3],r:2.5,a0:270,a1:450}},{line:[[3,5.5],[0,5.5]]}]},x2:{name:"Kreuzung",size:"2×2",inv:"x2",w:1.6,blk:[0,0,2,2],exit:[2,0,0],drop:0,len:2,cross:1,path:[{line:[[0,.5],[2,.5]]}]},r2:{name:"Kurze Rutsche",size:"2×2",inv:"r2",w:1.8,blk:[0,0,2,2],exit:[2,0,0],drop:1,len:2,path:[{line:[[0,.5],[2,.5]]}]},r4:{name:"Mittlere Rutsche",size:"4×2",inv:"r4",w:2.4,blk:[0,0,4,2],exit:[4,0,0],drop:1,len:4,tun:1,path:[{line:[[0,.5],[4,.5]]}]},r8:{name:"Lange Rutsche",size:"8×2",inv:"r8",w:2.2,blk:[0,0,8,2],exit:[8,0,0],drop:1,len:8,tun:1,path:[{line:[[0,.5],[8,.5]]}]},cr4r:{name:"Kurvenrutsche",size:"4×4",inv:"cr4",w:2.6,blk:[0,0,4,4],exit:[3,4,1],drop:1,len:4.5,path:[{line:[[0,.5],[.5,.5]]},{arc:{c:[.5,2.5],r:2,a0:270,a1:360}},{line:[[2.5,2.5],[2.5,4]]}]},cr4l:{name:"Kurvenrutsche",size:"4×4",inv:"cr4",w:2.6,blk:[0,-3,4,4],exit:[3,-3,3],drop:1,len:4.5,path:[{line:[[0,.5],[1.5,.5]]},{arc:{c:[1.5,-1.5],r:2,a0:90,a1:0}},{line:[[3.5,-1.5],[3.5,-3]]}]},wr6:{name:"Wenderutsche",size:"6×6",inv:"wr6",w:2,blk:[0,0,6,6],exit:[0,6,2],drop:1,len:9,path:[{line:[[0,.5],[3,.5]]},{arc:{c:[3,3],r:2.5,a0:270,a1:450}},{line:[[3,5.5],[0,5.5]]}]}},f1={s2:"#F5C400",s4:"#F5C400",s8:"#F5C400",c2r:"#E30613",c2l:"#E30613",c4r:"#E30613",c4l:"#E30613",w6:"#0061A8",x2:"#F5C400",r2:"#008D36",r4:"#008D36",r8:"#008D36",cr4r:"#0061A8",cr4l:"#0061A8",wr6:"#008D36",start:"#90A4AE",end:"#90A4AE"},h1={klein:{label:"Klein",emoji:"🐭",level:3,target:16,grid:14},mittel:{label:"Mittel",emoji:"🦊",level:5,target:30,grid:22},gross:{label:"Groß",emoji:"🐲",level:7,target:48,grid:30}},p1={gemischt:"Gemischt",kurvenreich:"Kurvenreich",rasant:"Rasant"},m1={mini45:{short:"Mini",parts:45,plates:1,label:"Baukasten mini (45 Teile)",desc:"45 Teile: 21 Bahnelemente, 21 Bausteine, 1 Grundplatte, 2 Kugeln",inv:{rocker:0,switch:0,s2:2,s4:2,s8:0,c2:6,c4:2,w6:0,x2:0,r2:3,r4:2,r8:0,cr4:0,wr6:0,tunnel:2,terminal:2,bricks:21,kugeln:2}},basis123:{short:"Basis",parts:123,plates:2,label:"Baukasten basis (123 Teile)",desc:"123 Teile: 50 Bahnelemente, 67 Bausteine, 2 Grundplatten, 4 Kugeln",inv:{rocker:0,switch:0,s2:8,s4:2,s8:3,c2:6,c4:7,w6:5,x2:1,r2:3,r4:8,r8:0,cr4:0,wr6:0,tunnel:4,terminal:3,bricks:67,kugeln:4}},maxi213:{brickStock:{1:20,2:44,3:16,4:20,6:8,8:8,tiles:2},short:"Maxi",parts:213,plates:1,label:"Baukasten maxi (213 Teile)",desc:"213 Teile: 90 Bahnelemente, 118 Bausteine, 1 Grundplatte, 4 Kugeln",inv:{rocker:0,switch:0,s2:12,s4:8,s8:4,c2:12,c4:8,w6:5,x2:1,r2:4,r4:8,r8:0,cr4:8,wr6:8,tunnel:8,terminal:4,bricks:118,kugeln:4}},mega585:{brickStock:{1:84,2:146,3:52,4:43,6:23,8:25,tiles:4},short:"Mega",parts:585,plates:2,label:"Baukasten mega (585 Teile)",desc:"585 Teile: 162 Bahnelemente, 377 Bausteine, 18 Sonderbauteile, 2 Grundplatten, 26 Kugeln",inv:{rocker:2,switch:3,s2:19,s4:14,s8:12,c2:26,c4:13,w6:6,x2:1,r2:17,r4:14,r8:0,cr4:18,wr6:2,tunnel:16,terminal:4,bricks:377,kugeln:26}},bahnelemente55:{short:"Bahnelemente 55",parts:55,plates:0,label:"55-teiliges Bahnelemente Set",desc:"55 Teile: 51 Bahnelemente, 4 Kugeln (ohne Bausteine und Grundplatte)",inv:{rocker:0,switch:0,s2:8,s4:2,s8:4,c2:6,c4:8,w6:5,x2:1,r2:2,r4:8,r8:0,cr4:0,wr6:0,tunnel:4,terminal:3,bricks:0,kugeln:4}},bahnelemente128:{short:"Bahnelemente 128",parts:128,plates:0,label:"128-teiliges Bahnelemente Set",desc:"128 Teile: 124 Bahnelemente, 4 Kugeln (ohne Bausteine und Grundplatte)",inv:{rocker:0,switch:0,s2:12,s4:8,s8:8,c2:16,c4:12,w6:8,x2:2,r2:10,r4:12,r8:0,cr4:16,wr6:8,tunnel:8,terminal:4,bricks:0,kugeln:4}},"xxl-sammlung":{short:"Sammlung XXL",parts:0,plates:0,label:"Sammlung XXL (4× mega + 2× Bahnelemente 128)",desc:"Empfehlung für die Riesigen Bahnen: 4× Baukasten mega und 2× Bahnelemente-Set 128 = 792 Bahnelemente, rund 3200 Bausteine für die hohen Stütztürme, 24 Start-/Zielstücke, 80 Tunneldächer, 112 Kugeln. Kein offizielles Set, sondern die Sammlung, für die die Riesigen Bahnen gerechnet sind. Für die Grundfläche (bis 56 x 6 Noppen) braucht ihr mehrere große Grundplatten (24 x 24 Noppen) nebeneinander – Grundplatten sind in keinem Set enthalten.",official:!1,inv:{rocker:0,switch:0,s2:100,s4:72,s8:64,c2:136,c4:76,w6:40,x2:8,r2:88,r4:80,r8:0,cr4:104,wr6:24,tunnel:80,terminal:24,bricks:3200,kugeln:112}}},g1=[{inv:"rocker",name:"Wippe (mehrstöckig)",size:"10×2",color:"#db2777"},{inv:"switch",name:"Weiche (mehrstöckig)",size:"2×2",color:"#f97316"},{inv:"s2",name:"Kurze Bahn",size:"2×2",color:"#F5C400"},{inv:"s4",name:"Mittlere Bahn",size:"4×2",color:"#F5C400"},{inv:"s8",name:"Lange Bahn",size:"8×2",color:"#F5C400"},{inv:"c2",name:"Kurve",size:"2×2",color:"#E30613"},{inv:"c4",name:"Große Kurve",size:"4×4",color:"#E30613"},{inv:"w6",name:"Kehre (180°)",size:"6×6",color:"#0061A8"},{inv:"x2",name:"Kreuzung",size:"2×2",color:"#F5C400"},{inv:"r2",name:"Kurze Rutsche",size:"2×2",color:"#008D36"},{inv:"r4",name:"Mittlere Rutsche",size:"4×2",color:"#008D36"},{inv:"r8",name:"Lange Rutsche",size:"8×2",color:"#008D36"},{inv:"cr4",name:"Kurvenrutsche",size:"4×4",color:"#0061A8"},{inv:"wr6",name:"Wenderutsche (180°)",size:"6×6",color:"#008D36"},{inv:"tunnel",name:"Tunneldach",size:"3×2",color:"#607D8B"},{inv:"terminal",name:"Start-/Zielstück",size:"2×2",color:"#90A4AE"},{inv:"bricks",name:"Bausteine (für Stütztürme)",size:"-",color:"#F4F4F0"},{inv:"kugeln",name:"Kugeln",size:"-",color:"#CFD8DC"}],yn={pieces:d1,colors:f1,sizes:h1,styles:p1,presets:m1,partRows:g1},au=[1,2,3,4,6,8];function _f(t){const e={1:0,2:0,3:0,4:0,6:0,8:0,tiles:0};for(const[n,i]of Object.entries(t||{})){const r=yn.presets[n];if(!(!i||!(r!=null&&r.inv.bricks))){if(!r.brickStock)return null;for(const s of Object.keys(e))e[s]+=r.brickStock[s]*i}}return au.some(n=>e[n])?e:null}function x1(t){var r;if((r=t.network)!=null&&r.layered)return t.towers;const e=new Map;for(const s of t.pieces)if(s.def.shape!=="network")for(let a=s.bx;a<s.bx+s.bw;a++)for(let o=s.by;o<s.by+s.bh;o++){const l=a+","+o;e.set(l,Math.min(e.get(l)??1/0,s.level-s.drop))}if(!t.network){const s=[];for(const a of t.pieces){const o=a.level-a.drop;if(!o)continue;const l=[];for(let d=a.bx;d<=a.bx+a.bw-2;d++)for(let h=a.by;h<=a.by+a.bh-2;h++)[[d,h],[d+1,h],[d,h+1],[d+1,h+1]].every(m=>e.get(m.join())===o)&&l.push([d,h]);if(!l.length)return null;const c=([d,h],[m,x])=>(d+1-m)**2+(h+1-x)**2,f=d=>l.sort((h,m)=>c(h,d)-c(m,d))[0],u=f(a.entry);if(s.push({cell:u,h:o,width:2}),a.exitPt&&a.len>=4){const d=f(a.exitPt);(Math.abs(d[0]-u[0])>=2||Math.abs(d[1]-u[1])>=2)&&s.push({cell:d,h:o,width:2})}}return s}const n=new Set,i=[];for(const s of t.towers){const[a,o]=s.cell;let l=s.h;for(let c=a;c<a+2;c++)for(let f=o;f<o+2;f++){const u=c+","+f;if(n.has(u)||c<0||f<0||c>=t.bbox[2]||f>=t.bbox[3])return null;n.add(u),l=Math.min(l,e.get(u)??l)}l>0&&i.push({...s,h:l})}return i}function v1(t,e,n=0,i=1/0){const r=[];for(const{cell:[f,u],h:d,base:h=0}of t)for(let m=h;m<d;m++)r.push({x:f,y:u,z:m});const s=(f,u,d)=>f+","+u+","+d,a=r.map(f=>s(f.x,f.y,f.z)),o=new Map(a.map((f,u)=>[f,u]));if(o.size!==r.length)return null;const l=[];for(const[f,u]of r.entries())for(const d of[!1,!0]){const h=[f];for(let m=1;m<=3;m++){const x=o.get(s(u.x+(d?0:2*m),u.y+(d?2*m:0),u.z));if(x===void 0)break;h.push(x),l.push({...u,vertical:d,ids:[...h],n:h.length*2})}}let c;for(let f=0;f<6;f++){let m=function({x,y:g,z:p},v,S,w=0){u[v]--,d.push({x:x+(S?0:w),y:g+(S?w:0),z:p,w:S?2:v,h:S?v:2,n:v})};const u={...e},d=[],h=new Set;for(const x of l){const g=!x.vertical&&Math.floor(x.x/20)!==Math.floor((x.x+x.n-1)/20);x.score=x.n*4+(g?3:0)+((x.z+f)%2===Number(x.vertical)?2:0)+(x.z+Math.floor((x.vertical?x.y:x.x)/2)+f)%2+(f%3===0?-x.z:f%3===1?x.z:0)*.05}l.sort((x,g)=>g.score-x.score);for(const x of l)if(!x.ids.some(g=>h.has(g))){if(u[x.n]&&d.length+r.length-h.size-x.ids.length+1>=n)m(x,x.n,x.vertical);else if(x.n===6&&u[3]>=2&&d.length+r.length-h.size-1>=n)m(x,3,x.vertical),m(x,3,x.vertical,3);else if(x.n===4&&u[3]&&u[1]&&(f<2||!u[4])){const g=x.z%2?1:3;m(x,g,x.vertical),m(x,4-g,x.vertical,g)}else continue;for(const g of x.ids)h.add(g)}for(const[x,g]of r.entries())if(!h.has(x)){if(u[2])m(g,2,!1);else if(u[1]>=2)m(g,1,!!(g.z%2)),m(g,1,!!(g.z%2),1);else break;h.add(x)}h.size!==r.length||d.length<n||d.length>i||(!c||d.length<c.length)&&(c=d)}return(c==null?void 0:c.sort((f,u)=>f.z-u.z||f.y-u.y||f.x-u.x))??null}function Oo(t,e,n,i){const r=x1(t);if(!r)return!1;const s=v1(r,e,n,i);if(!(s!=null&&s.length))return!1;const a=Object.fromEntries(au.map(o=>[o,0]));for(const o of s)a[o.n]++;return t.supports={stock:e,used:a,blocks:s},t.towers=r,t.bricks=s.length,!0}const Sf={1:"#a34415",2:"#2259aa",3:"#007269",4:"#7341b3",6:"#a52561",8:"#334155"},Yl=t=>t===1?"1×2":"2×"+t,Lc=t=>t<26?String.fromCharCode(65+t):Lc(Math.floor(t/26)-1)+Lc(t%26),fg=t=>Lc(t.x)+(t.y+1),hg=t=>t.w===t.h?"–":t.w>t.h?"waagerecht":"senkrecht";function _1({supports:{stock:t,used:e}}){return y.jsxs("div",{className:"mt-4",children:[y.jsx("h3",{className:"font-bold",children:"Steinformate der Unterkonstruktion"}),y.jsxs("table",{className:"w-full text-center text-sm mt-2",children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{className:"text-left",children:"Format"}),y.jsx("th",{children:"Benötigt"}),y.jsx("th",{children:"Aus Sets"}),y.jsx("th",{children:"Übrig"})]})}),y.jsx("tbody",{children:au.map(n=>y.jsxs("tr",{className:"border-t",children:[y.jsx("th",{className:"py-1 text-left",style:{color:Sf[n]},children:Yl(n)}),y.jsx("td",{children:e[n]}),y.jsx("td",{children:t[n]}),y.jsx("td",{children:t[n]-e[n]})]},n))})]}),y.jsxs("p",{className:"text-xs mt-2 text-slate-600",children:[t.tiles," glatte Decksteine bleiben unverbaut. Die Formate stammen aus den Setlisten. Manuelle Änderungen der Gesamtzahl begrenzen die Menge, ergänzen aber keine Formate."]})]})}function S1({plan:t}){var u;const[e,n]=_e.useState(0),{blocks:i}=t.supports,r=i.at(-1).z+1,s=Math.min(e,r-1),a=i.filter(d=>d.z===s),[o,l,c,f]=t.bbox;return y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5 space-y-3",children:[y.jsxs("h3",{className:"font-bold",children:["Unterkonstruktion · ",i.length," Steine"]}),y.jsx("p",{className:"text-sm",children:"Beginne auf der Grundplatte mit Lage 1. Die Zahlen im Raster sind die Steinnummern dieser Lage. Die Position bezeichnet die linke obere Noppe."}),y.jsx("div",{className:"flex flex-wrap gap-2",children:Array.from({length:r},(d,h)=>y.jsxs("button",{"aria-pressed":h===s,onClick:()=>n(h),className:"rounded-full text-sm font-bold px-3 py-2 "+(h===s?"bg-slate-800 text-white":"bg-slate-100"),children:["Lage ",h+1]},h))}),y.jsxs("div",{className:"flex flex-wrap gap-3 text-sm font-bold",children:[y.jsxs("span",{children:[a.length," Steine"]}),au.map(d=>{const h=a.filter(m=>m.n===d).length;return h?y.jsxs("span",{style:{color:Sf[d]},children:[h," × ",Yl(d)]},d):null})]}),y.jsx("div",{className:"overflow-auto",children:y.jsxs("svg",{className:"w-full",style:{minWidth:c*17},viewBox:[-2,-1.7,c+2.2,f+2].join(" "),role:"img","aria-label":"Stützen in Lage "+(s+1),children:[y.jsx("defs",{children:y.jsx("pattern",{id:"studGrid",width:"1",height:"1",patternUnits:"userSpaceOnUse",children:y.jsx("rect",{width:"1",height:"1",fill:"#f1f5f9",stroke:"#cbd5e1",strokeWidth:".04"})})}),y.jsx("rect",{width:c,height:f,fill:"url(#studGrid)"}),y.jsxs("g",{fontSize:".6",textAnchor:"middle",fill:"#334155",children:[Array.from({length:c},(d,h)=>y.jsx("text",{x:h+.5,y:-.4,children:Lc(h+o)},h)),Array.from({length:f},(d,h)=>y.jsx("text",{x:-1,y:h+.72,children:h+l+1},h))]}),Array.from({length:(((u=t.network)==null?void 0:u.plates)||1)-1},(d,h)=>y.jsx("rect",{x:20*(h+1)-.06,width:".12",height:f,fill:"#64748b"},h)),y.jsx("g",{transform:"translate("+-o+" "+-l+")",children:a.map((d,h)=>y.jsxs("g",{children:[y.jsxs("title",{children:[fg(d)," · ",Yl(d.n)," · ",hg(d)]}),y.jsx("rect",{x:d.x+.04,y:d.y+.04,width:d.w-.08,height:d.h-.08,rx:".16",fill:Sf[d.n]}),y.jsx("text",{x:d.x+d.w/2,y:d.y+d.h/2,fill:"white",textAnchor:"middle",dominantBaseline:"central",fontWeight:"bold",fontSize:d.w===1?".58":".75",children:h+1})]},h))})]})}),y.jsxs("details",{children:[y.jsxs("summary",{className:"text-sm font-bold cursor-pointer",children:["Positionen für Lage ",s+1]}),y.jsx("div",{className:"grid gap-1 md:grid-cols-3 text-xs mt-3",children:a.map((d,h)=>y.jsxs("div",{className:"rounded bg-slate-50 p-2",children:[y.jsxs("b",{children:[h+1,". ",fg(d)]})," · ",Yl(d.n)," ",hg(d)]},h))})]})]})}const _p=yn.presets,Ic=Object.keys(_p),o_=[...new Set(Object.values(_p).flatMap(t=>Object.keys(t.inv)))];function yf(t,e={}){const n={...e};for(const i of o_){const r=Ic.reduce((s,a)=>s+(t[a]||0)*(_p[a].inv[i]||0),0);n[i]=Math.max(0,r+(e[i]||0))}return n}function l_(t,e,n={}){const i=yf(t),r=yf(t,n),s={...n};for(const[a,o]of Object.entries(e)){if(r[a]===o)continue;const l=o-(i[a]||0);l===0?delete s[a]:s[a]=l}return s}function pg(t){const e=(t==null?void 0:t.presetId)??(t!=null&&t.inv?"custom":"maxi213"),n=(t==null?void 0:t.counts)??(Ic.includes(e)?{[e]:1}:{});return{counts:n,extras:(t==null?void 0:t.extras)??l_(n,(t==null?void 0:t.inv)||{})}}const mg=o_;function Sp(t,e,n,i){const r=Array.from({length:t*e},()=>[]),s=[],a={},o=[],l=()=>o.length;function c(d){for(;o.length>d;)o.pop()()}function f([d,h],m){if(!m)return!0;const x=[0,1,t,t+1].map(v=>r[h*t+d+v]);let g=0,p;for(const v of x)for(const S of v)if(!(S.lo>=m)){if(S.hi>m)return!1;S.hi>g&&(g=S.hi,p=S.q)}if(g&&!(p!=null&&p.def.tun))return!1;if(p){if(!x.every(S=>S.some(w=>w.q===p)))return!1;const v=p.dir%2?h+1-p.by-p.bh/2:d+1-p.bx-p.bw/2;if(Math.abs(v)>(p.k==="s8"?2:.5)||p.tunnel||(a.tunnel||0)>=i("tunnel"))return!1;p.tunnel=p.bearing=!0,p.shift=v*(p.dir>=2?-1:1),a.tunnel=(a.tunnel||0)+1,o.push(()=>{delete p.shift,delete p.tunnel,delete p.bearing,a.tunnel--})}if(g<m){s.push({cell:[d,h],width:2,base:g,h:m});for(const v of x)v.push({lo:g,hi:m});o.push(()=>{s.pop();for(const v of x)v.pop()})}return!0}function u(d,h=!1){const{bx:m,by:x,bw:g,bh:p,level:v,drop:S}=d,w=v-S,b=v+(d.k==="rocker"?3:2),E=d.def.inv||"terminal";if(w<0||m<0||x<0||m+g>t||x+p>e||(a[E]||0)>=i(E))return!1;const _=new Set,M=[];let N=1;for(let D=m;D<m+g;D++)for(let U=x;U<x+p;U++){if(!h&&D>=n.bx&&D<n.bx+n.bw&&U>=n.by&&U<n.by+n.bh)return!1;const O=r[U*t+D];let H=1;for(const G of O){if(w<G.hi&&b>G.lo)return!1;if(G.q){H++;const B=G.q;B.dir===B.next&&d.dir===d.next&&B.dir%2!==d.dir%2&&(B.dir%2?B.entry[0]>m&&B.entry[0]<m+g:B.entry[1]>x&&B.entry[1]<x+p)&&(d.dir%2?d.entry[0]>B.bx&&d.entry[0]<B.bx+B.bw:d.entry[1]>B.by&&d.entry[1]<B.by+B.bh)&&_.add(B)}}N=Math.max(N,H),M.push(O)}const T=l(),C=(D,U)=>f([D[0]-1+[1,0,-1,0][U],D[1]-1+[0,1,0,-1][U]],w);if(!(d.k==="rocker"?f([m+g/2-1,x+p/2-1],w):C(d.entry,d.dir)||d.def.blk[2]===4&&d.dir===d.next&&f([m+g/2-1,x+p/2-1],w)||d.def.blk[2]===4&&d.dir===d.next&&C(d.exitPt,(d.next+2)%4))||d.k!=="rocker"&&(d.def.blk[2]>=8||d.dir!==d.next&&d.def.blk[2]>=4)&&!C(d.exitPt,(d.next+2)%4))return c(T),!1;d.crossing=_.size,d.depth=N;for(const D of M)D.push({lo:w,hi:b,q:d});return a[E]=(a[E]||0)+1,o.push(()=>{for(const D of M)D.pop();--a[E]||delete a[E]}),!0}return{place:u,mark:l,rollback:c,pad:f,towers:s,used:a}}const gg=[[1,0],[0,1],[-1,0],[0,-1]],nr=([t,e],n,i)=>[t+gg[n][0]*i,e+gg[n][1]*i],xg=t=>(t+2)%4;function vo(t,e,n,i,r,s){var N;const a=e.blk[2],o=((N=e.exit)==null?void 0:N[2])||0,l=(i+o)%4,c=o?nr(nr(n,i,a-1),l,a-1):nr(n,i,a),f=o?nr(nr(n,i,a/2),l,a/2-1):nr(n,i,a/2),u=o||i%2===0?a:2,d=o||i%2?a:2,{inlet:h,outlet:m}=s,x=h?c:n,g=h?n:c,p=h?xg(l):i,v=h?xg(i):l,S=v===(p+1)%4,w=p*90+(S?-90:90),b=o?[{arc:{c:nr(x,v,a-1),r:a-1,a0:w,a1:p*90}}]:[{line:[x,g]}],[E,_]=nr(x,(p+3)%4,1);return{k:h&&o?t.slice(0,-1)+(S?"r":"l"):t,dir:p,next:v,entry:x,exitPt:g,path:b,ox:E,oy:_,bx:f[0]-u/2,by:f[1]-d/2,bw:u,bh:d,level:r+(h?e.drop:0),drop:e.drop,len:e.len,inlet:h,outlet:m,label:h?"Einlauf "+h:"Auslauf "+m}}function c_(t){const{mesh:e,offset:n}=t.def,{bw:i,bh:r}=t,s=new Set;for(let l=0;l<e.length;l+=3){if(e[l+2]>1)continue;const c=Math.floor(e[l]/16+n[0]),f=Math.floor(e[l+1]/16+n[1]);c>=0&&c<i&&f>=0&&f<r&&s.add(f*i+c)}const a=[];for(let l=1;l<=r-3;l++)for(let c=1;c<=i-3;c++)[0,1,i,i+1].every(f=>s.has(l*i+c+f))&&a.push([c,l]);const o=[];for(;o.length<4&&a.length;){const l=([f,u])=>Math.min(...(o.length?o:[[i/2-1,r/2-1]]).map(([d,h])=>(f-d)**2+(u-h)**2));a.sort((f,u)=>l(u)-l(f));const c=a.shift();o.every(([f,u])=>Math.abs(f-c[0])>=2||Math.abs(u-c[1])>=2)&&o.push(c)}return o.map(([l,c])=>[t.bx+l,t.by+c])}const Wr=([t,e],n,i)=>[t+[1,0,-1,0][n]*i,e+[0,1,0,-1][n]*i],_o=t=>(t+2)%4,vg=["s2","s4","s8","c2l","c2r","c4l","c4r","x2","w6"],_g=["r2","r4","r8","cr4l","cr4r","wr6"];function y1(t,e,n,i,r,s){const a=_o(i),o=Wr(n,(i+1)%4,s.inlet?-4:4),l=s.inlet?o:n,c=s.inlet?n:o,[f,u]=Wr(l,(i+3)%4,1),d=Wr(Wr(l,i,3),(i+1)%4,2),h=i*90-90;return{k:t,def:e,entry:l,exitPt:c,dir:i,next:a,ox:f,oy:u,bx:d[0]-3,by:d[1]-3,bw:6,bh:6,level:r+(s.inlet?e.drop:0),drop:e.drop,len:e.len,inlet:s.inlet,outlet:s.outlet,label:s.inlet?"Einlauf "+s.inlet:"Auslauf "+s.outlet,path:[{line:[l,Wr(l,i,3)]},{arc:{c:d,r:2,a0:h,a1:h+180}},{line:[Wr(c,i,3),c]}]}}function Zl(t,e,n,i,r,s){if(t==="w6"||t==="wr6")return y1(t,e[t],n,i,r,s);const a=vo(t,e[t],n,i,r,s);return a.def=e[a.k],a}function Sg(t,e,n){const i=a=>vo(a,{...e[a],drop:1},t.pos,t.dir,t.z,t),r=i("c2l"),s=i("c2r");return r.k="switch",r.def={...e.c2l,name:"Weiche",inv:"switch",drop:1,color:"#f97316",shape:"c2l"},r.fork={next:s.next,path:s.path,exitPt:s.exitPt,def:{...r.def,shape:"c2r"}},r.goals=[t.outlet,n],r}function Bu(t,e){t.pos=t.inlet?e.entry:e.exitPt,t.dir=t.inlet?_o(e.dir):e.next,t.z+=t.inlet?e.drop:-e.drop,t.path.push(e)}function u_({formats:t,wr6Stock:e,part:n,inputs:i,outputs:r,edges:s,hub:a,cap:o,need:l,limits:c,defs:f,rng:u,style:d,grid:h,plates:m}){const x=Math.min(m,h<20?1:h<30?2:3),g=x*20,p=28;if(!t||!x||a.bw+8>g||a.bh+8>p||!i.length||!r.length)return;const v=!!a.factory,S=d==="langstrecke";if(S&&i.length>1){const C=new Set(r.map((D,U)=>U+1)),R=[];for(;C.size;){const U=i.map((O,H)=>({i:H,goals:s.filter(G=>G.inlet===H+1&&C.has(G.outlet))})).sort((O,H)=>H.goals.length-O.goals.length)[0];if(!U.goals.length)return;R.push(U.i);for(const O of U.goals)C.delete(O.outlet)}i=R.map(D=>i[D]),s=s.filter(D=>R.includes(D.inlet-1)).map(D=>({...D,inlet:R.indexOf(D.inlet-1)+1}))}const w=v?0:Math.min(r.length,o("switch"),o("terminal")-r.length);if(w+Number(v)<l("switch"))return;const b=d==="rasant",E=d==="kurvenreich",_=v?[[0,0]]:c_({...a,bx:0,by:0});let M,N=-1/0;const T=[];for(let C=0;C<(v?36:145);C++){let He=function(ge){if(ge===$e.length)return!0;const{a:we}=$e[ge],nt=Math.max(we.path.length+2,(S&&we.inlet?pe+x*6:pe)-(we.inlet?3:we.parent?5:we.path.length>1?3:0)),Be=we.inlet?Math.min(nt-2,S?Math.ceil(nt/4):x+1+(b?1:0)):we.z,et=new Set;for(let z=0;z<Be;z++)et.add(we.inlet?nt-1-Math.round(z*(nt-2)/(Be-.6)):we.path.length+Math.floor((z+.32)*(nt-we.path.length)/Be));const ot=[],ht=[],_t=$e.slice(ge+1).map(({a:z})=>Wr(z.pos,z.dir,1)),ut=we.inlet?we.inlet<=ie?"start":"s2":"end";for(let z=0;z<2&&Me>0;z++){let Fe=function(Ye,ve,lt,De){if(--ee<0||--Me<0)return!1;const ze=De===nt,I=De>=(S&&we.inlet?Math.floor(nt*.72):5)&&(we.inlet?lt>=we.z+2:lt===0),A=ze?[ut]:[...et.has(De)?we.inlet?[..._g,...vg]:_g:vg,...I?[ut]:[]],Z=[],le=k.tunnel||0;for(const[$,ue]of A.entries()){const me=ze||I&&$===A.length-1,L=f[ue].inv||"terminal";if((k[L]||0)>=o(L))continue;const W=Zl(ue,f,Ye,ve,lt,we);if(_t.some(([se,de])=>se+1>W.bx&&se-1<W.bx+W.bw&&de+1>W.by&&de-1<W.by+W.bh))continue;const ce=W.next!==W.dir,ye=(ue==="x2"?-.45:0)+(et.has(De)&&!W.drop?-2:0)+(ce?E?.24:b?-.12:.06:0)+(ue.startsWith("w")?-.02:0)+(ue==="s8"?we.inlet?.3:-.2:0)+((k[L]||0)<l(L)?4:0);let F=0;if(we.inlet){const se=V();if(!X(W))continue;F=W.crossing*.75+((k.tunnel||0)>le?1:0),J(se)}Z.push({q:W,stop:me,s:me?-1:u()+ye+F})}Z.sort(($,ue)=>ue.s-$.s);for(const{q:$,stop:ue}of Z){const me=V();if(!X($))continue;ht.push($);const L=ue||Fe(we.inlet?$.entry:$.exitPt,we.inlet?_o($.dir):$.next,lt+(we.inlet?$.drop:-$.drop),De+1);if(ue){we.inlet&&ut==="s2"&&($.openStart=!0,$.label="Offener Start "+we.inlet);const W=ht.length+ht.reduce((ce,ye)=>ce+6*ye.crossing+ +(ye.depth>1)+(ye.k.startsWith("w")?1:0)+ye.len*.04,0)+2*(k.tunnel||0);ot.push({path:[...ht],value:W})}if(ht.pop(),J(me),L)return!0;if(Me<0)break}return!1},ee=S?68:35;Fe(we.pos,we.dir,we.z,we.path.length)}for(const z of ot.sort((ee,Fe)=>Fe.value-ee.value)){const ee=V();if(z.path.every(Fe=>X(Fe))&&(we.tail=z.path,He(ge+1)))return!0;if(J(ee),Me<0)break}return!1};const R=v?x+1:x>=3?2:1,D=C%3?0:Math.floor(u()*5)*2-4,U=g/2-Math.floor(a.bw/2)+D,O=p/2-Math.floor(a.bh/2),H={...a,ox:U,oy:O,bx:U,by:O,base:R,level:a.level+R};v&&Object.assign(H,Sg({pos:[U,O+1],dir:0,z:R+1,outlet:1},f,2),{label:"Zentrale Weiche",outlet:void 0});const G=_.map(([ge,we])=>[ge+U,we+O]),B=Sp(g,p,H,o),{used:k,place:X,mark:V,rollback:J}=B;if(!G.length||!G.every(ge=>B.pad(ge,R)))continue;const q=v?0:Math.max(l("switch"),Math.min(w,C%8===7?1:2)),K=Math.floor(u()*r.length),re=[...r.map((ge,we)=>({p:ge,outlet:we+1})),...i.map((ge,we)=>({p:ge,inlet:we+1}))].map(ge=>({...ge,path:[],pos:[U+ge.p.xy[0],O+ge.p.xy[1]],dir:ge.p.dir,z:ge.p.level+R})),ie=Math.min(i.length,o("terminal")-r.length-q),oe=[];let Q=!1;for(const ge of re){const we=ge.outlet&&(ge.outlet-1+K)%r.length<q,Be=(we?["s4","s8","s2"]:u()<.5?["s4","s2"]:["s2","s4"]).map(et=>Zl(et,f,ge.pos,ge.dir,ge.z,ge)).find(et=>X(et,!0));if(!Be){Q=!0;break}if(Be.connector=!0,Bu(ge,Be),we){const et=r.length+1+oe.length,ot=Sg(ge,f,et);if(!X(ot)){Q=!0;break}Be.goals=ot.goals,Bu(ge,ot),oe.push({outlet:et,pos:ot.fork.exitPt,dir:ot.fork.next,z:ge.z,path:[],parent:ge.outlet})}}if(Q)continue;re.push(...oe);for(const ge of re){if(ge.inlet||!ge.parent&&ge.path.length===1)continue;const nt=["s2","s4"].map(Be=>Zl(Be,f,ge.pos,ge.dir,ge.z,ge)).find(Be=>X(Be));nt&&Bu(ge,nt)}const pe=v?x*6+5-C%3:x*5+1-C%3,$e=re.map(ge=>({a:ge,priority:(ge.inlet?C%4===0?-3:C%4===1?0:3:ge.dir%2?-.25:0)+u()})).sort((ge,we)=>ge.priority-we.priority);let Me=S?1100:640;if(!He(0))continue;re.sort((ge,we)=>(ge.outlet||1e3+ge.inlet)-(we.outlet||1e3+we.inlet));const fe=ge=>ge.path.concat(ge.tail),ke=[...re.filter(ge=>ge.outlet).flatMap(fe),H,...re.filter(ge=>ge.inlet).flatMap(ge=>fe(ge).reverse())];for(const[ge,we]of[[9,!0],[14,!0],[9,!1],[14,!1],[0,!1]]){const nt=M1(ke,H,G,g,p,o,l,f,ge,we);if(!nt)continue;const{pieces:Be,space:et,risk:ot}=nt,{used:ht}=et,_t=ht.tunnel||0;let ut=_t;for(const $ of Be)ut<l("tunnel")&&$.def.tun&&!$.tunnel&&($.tunnel=!0,ut++);const z={...ht,[n.id]:1};if(delete z.tunnel,(z.wr6||0)>Math.ceil((e??1/0)/2))continue;const ee={...z,tunnel:ut,kugeln:1};if(Object.keys(c).some($=>$!=="bricks"&&$!=="rocker"&&((ee[$]||0)<l($)||(ee[$]||0)>o($))))continue;const Fe=s.flatMap($=>[{...$},...oe.filter(ue=>ue.parent===$.outlet).map(ue=>({...$,outlet:ue.outlet,via:ue.parent}))]),Ye=Fe.map($=>1+Be.filter(ue=>{var me;return!ue.factory&&(ue.inlet===$.inlet||ue.outlet===$.outlet||((me=ue.goals)==null?void 0:me.includes($.outlet)))}).length);if(!Ye.length)continue;const ve=Be.reduce(($,ue)=>$+(ue.crossing||0),0),lt=Be.filter($=>$.next!==void 0&&$.next!==$.dir&&!$.fork).length,De=Be.filter($=>$.k!==H.k&&!$.fork&&$.drop).length,ze=Math.min(...Ye),I=Math.max(...Ye),A=S?Fe.map($=>Be.reduce((ue,me)=>{var L;return ue+(me.inlet===$.inlet||me.outlet===$.outlet||(L=me.goals)!=null&&L.includes($.outlet)?Ya(me):0)},0)):[0],Z=3*Math.min(...A)+A.reduce(($,ue)=>$+ue,0)/A.length+10*we-2*ot+4*ze+Ye.reduce(($,ue)=>$+ue,0)/Ye.length+ve*9+_t*10+Be.filter($=>$.depth>1).length+q*18+(ht.w6||0)+(ht.wr6||0)+lt*(E?.3:.06)+Be.length*.6;if(Z<=N)continue;const le={ok:!0,network:{factory:v,layered:!0,feet:G.length,inputs:i.length,outputs:r.length+q,edges:Fe,plates:x},pieces:Be,used:z,towers:et.towers,startLevel:Math.max(...Be.map($=>$.level)),bbox:[0,0,g,p],name:n.name+" · Mehrstöckig",tun:ut,stats:{turns:lt,slides:De,crossings:ve,structural:_t,min:ze,max:I,trackUsed:Be.length-z.terminal}};Oo(le,t,l("bricks"),o("bricks"))&&(M&&l("rocker")&&T.unshift(M),M=le,N=Z)}}if(M)for(const C of[M,...T.slice(0,3)]){const R=E1(C,{...f,rocker:w1},o,l,t,c,_);if(R)return R}}const zu={s2:"r2",s4:"r4",s8:"r8",w6:"wr6",c4l:"cr4l",c4r:"cr4r"};function M1(t,e,n,i,r,s,a,o,l,c){var g,p,v,S,w;const f=Sp(i,r,e,s);if(!n.every(b=>f.pad(b,e.base+Number(c))))return;const u=t.map(b=>{if(b===e)return{...b};const E={...b};return delete E.shift,delete E.tunnel,delete E.bearing,E}),d={};for(const b of u)d[b.def.inv]=(d[b.def.inv]||0)+1;if(c){const b=new Map;for(const M of u)M.outlet&&!M.goals&&(b.has(M.outlet)||b.set(M.outlet,[]),b.get(M.outlet).push(M));const E=new Set;for(const M of b.values()){let N=0,T=-1,C;for(let R=0;R<M.length;R++){const D=M[R],U=(g=o[zu[D.k]])==null?void 0:g.inv;if(D.drop){N=0;continue}if(!D.connector&&U&&d[D.def.inv]>a(D.def.inv)&&(d[U]||0)<s(U)){let O=0;for(let G=R+1;G<M.length&&!M[G].drop;G++)O+=M[G].len;const H=Math.min(N,O)*2+D.len;H>T&&(T=H,C=D)}N+=D.len}if(!C)return;E.add(C),d[C.def.inv]--,C.k=zu[C.k],C.def=o[C.k],C.drop=1,d[C.def.inv]=(d[C.def.inv]||0)+1}const _=new Set;for(const M of u)(M.inlet||M.k===e.k||!_.has(M.outlet))&&M.level++,E.has(M)&&_.add(M.outlet);u.find(M=>M.k===e.k).base++}let h,m=0,x=0;for(let b=u.length-1;b>=0;b--){const E=u[b];if(!E.inlet)break;const _=(h==null?void 0:h.inlet)!==E.inlet;_&&(m=0);const M=E.def.inv,N=zu[E.k],T=(p=o[N])==null?void 0:p.inv,C=((v=u[b-1])==null?void 0:v.inlet)!==E.inlet,R=((S=u[b-2])==null?void 0:S.inlet)!==E.inlet;l&&!_&&!C&&N&&!E.openStart&&d[M]>a(M)&&(d[T]||0)<s(T)&&(!(E.k==="c4l"||E.k==="c4r")||!((w=u[b-1])!=null&&w.drop))&&(m+E.len>l||R&&m>4)&&(d[M]--,d[T]=(d[T]||0)+1,E.k=N,E.def=o[N],E.drop=E.def.drop),E.level=(_?E.level-E.drop:h.level)+E.drop,m=E.drop?0:m+E.len,C&&(x+=Math.max(0,m-3)*4),x+=Math.max(0,m-14),h=E}for(const b of u.slice().sort((E,_)=>E.level-_.level))if(b.k!==e.k&&!f.place(b,b.connector))return;for(const b of u)b.outlet&&((h==null?void 0:h.outlet)!==b.outlet&&(m=0),m=b.drop?0:m+b.len,x+=Math.max(0,m-13),h=b);return{pieces:u,space:f,risk:x}}const w1={name:"Wippe",size:"10×2",inv:"rocker",blk:[0,0,10,2],drop:1,len:10,color:"#db2777"};function Ya(t){return t.k==="start"||t.k==="end"||t.openStart?1:Math.hypot(t.drop*1.2,t.path.reduce((e,n)=>e+(n.arc?n.arc.r*Math.abs(n.arc.a1-n.arc.a0)*Math.PI/180:Math.hypot(...n.line[0].map((i,r)=>i-n.line[1][r]))),0))}function yg(t){const e=t.network.edges.map(i=>{const r=t.pieces.filter(s=>{var a;return!s.factory&&(s.inlet===i.inlet||s.outlet===i.outlet||((a=s.goals)==null?void 0:a.includes(i.outlet)))});return i.cm=Math.round(r.reduce((s,a)=>s+Ya(a),0)*1.6),r.length+1}),n=t.network.edges.map(i=>i.cm);Object.assign(t.stats,{min:Math.min(...e),max:Math.max(...e),cmMin:Math.min(...n),cmMax:Math.max(...n),cmMean:n.reduce((i,r)=>i+r,0)/n.length})}function E1(t,e,n,i,r,s,a){const o=t.pieces.find(m=>m.factory||m.def.shape==="network"),[,,l,c]=t.bbox;yg(t);const f=t.stats.cmMean,u=t.pieces.filter(m=>m.openStart||m.k==="start"||m.k==="end"),d=m=>Math.min(...t.network.edges.filter(x=>m.inlet?x.inlet===m.inlet:x.outlet===m.outlet).map(x=>x.cm));u.sort((m,x)=>+!!m.inlet-+!!x.inlet||d(m)-d(x));const h=["c2l","c2r","c4l","c4r"];for(const m of u){const x=!!m.inlet,g=t.pieces.findIndex(M=>x?M.inlet===m.inlet&&(M.k==="start"||M.openStart):M.outlet===m.outlet&&M.k==="end"),p=t.pieces[g],v=[];let S=g,w=0;for(;;){S+=x?1:-1;const M=t.pieces[S];if(!M||M.connector||M.fork||M.goals||M.inlet!==p.inlet||M.outlet!==p.outlet)break;if(M.drop){if((t.used.rocker||0)<n("rocker"))for(const N of[[],...h.map(T=>[T])])for(const T of[[],["s2"],["s4"]]){const C=x?[...N,...T,"rocker","r2"]:[...N,...T,"rocker","s4"];v.push({pattern:C,j:S})}if(x)for(const N of h)for(const T of["s4","s8"]){v.push({j:S,pattern:[T,N,"r4"]},{j:S,pattern:[N,T,"r4"]},{j:S,pattern:[T,"r2"]});for(const C of h)v.push({j:S,pattern:[N,T,C,"r2"]})}if(!x&&w<12)for(const N of h)v.push({j:S,pattern:[N,"s4","r2","s4"]},{j:S,pattern:["s4",N,"r2","s4"]});break}w+=Ya(M)}const b=(...M)=>v.push({pattern:M,j:g});if(x){for(const M of h)b(M,"s4","r2"),b("s4",M,"r2"),b(M,"r2"),(t.used.rocker||0)<n("rocker")&&b(M,"rocker","r2");b("s4","r2"),b("s8","r2"),b("s8","r4");for(const M of h)b(M,"s8","r2"),b("s8",M,"r2");t.pieces[g+1].drop||b("r4"),(t.used.rocker||0)<n("rocker")&&b("rocker","r2")}else{if(w<7)for(const M of h)b(M,"s2"),b("s2",M);w<9&&(b("s4"),b("s2"))}let E,_=0;for(const{pattern:M,j:N}of v){const T=M.includes("rocker"),C=t.pieces[N];let R=x?C.exitPt:C.entry,D=x?_o(C.next):C.dir,U=C.level-(x?C.drop:0);const O=[];for(const Q of[...M,p.k]){const pe=Zl(Q,e,R,D,U,p);O.push(pe),R=x?pe.entry:pe.exitPt,D=x?_o(pe.dir):pe.next,U+=x?pe.drop:-pe.drop}if(Object.assign(O.at(-1),{openStart:p.openStart,label:p.label}),x&&O.reverse(),O.some(Q=>Q.bx<0||Q.by<0||Q.bx+Q.bw>l||Q.by+Q.bh>c))continue;const H=Math.min(g,N),G=1+Math.abs(g-N),B=t.pieces.slice(H,H+G),k=O.reduce((Q,pe)=>Q+Ya(pe),0)-B.reduce((Q,pe)=>Q+Ya(pe),0),X=k+M.length*.6+(T?25:0);if(k<=0||X<=_)continue;const V=t.pieces.slice();V.splice(H,G,...O);const J=Sp(l,c,o,n);if(!a.every(([Q,pe])=>J.pad([o.bx+Q,o.by+pe],o.base)))continue;const q=V.map(Q=>{if(Q===o)return Q;const pe={...Q};return delete pe.tunnel,delete pe.bearing,delete pe.shift,pe});if(!q.slice().sort((Q,pe)=>Q.level-pe.level).every(Q=>Q===o||J.place(Q,Q.connector)))continue;const K={...J.used,[o.k]:1},re=K.tunnel||0;delete K.tunnel;let ie=re;for(const Q of q)ie<i("tunnel")&&Q.def.tun&&!Q.tunnel&&(Q.tunnel=!0,ie++);if(ie<i("tunnel")||Object.keys(s).some(Q=>!["bricks","tunnel","kugeln","rocker"].includes(Q)&&(K[Q]||0)<i(Q)))continue;const oe={...t,pieces:q,used:K,towers:J.towers,tun:ie,startLevel:Math.max(...q.map(Q=>Q.level)),stats:{structural:re,crossings:q.reduce((Q,pe)=>Q+(pe.crossing||0),0),turns:q.filter(Q=>Q.next!==void 0&&Q.next!==Q.dir&&!Q.fork).length,slides:q.filter(Q=>Q!==o&&Q.drop&&!Q.fork&&Q.k!=="rocker").length,trackUsed:q.length-K.terminal}};Oo(oe,r,i("bricks"),n("bricks"))&&(E=oe,_=X)}E&&(t=E)}return yg(t),t.stats.beforeCm=f,(t.used.rocker||0)>=i("rocker")?t:void 0}const Mg=[[1,0],[0,1],[-1,0],[0,-1]],Za=([t,e],n,i)=>[t+Mg[n][0]*i,e+Mg[n][1]*i],kc=t=>(t+2)%4;function b1({formats:t,part:e,inputs:n,outputs:i,edges:r,hub:s,cap:a,need:o,limits:l,defs:c,rng:f,style:u,grid:d,plates:h}){const m=O=>({error:O}),x=t?Object.values(t).reduce((O,H)=>O+H,0):a("bricks"),g=n.length+i.length;if(a("terminal")<g)return m("Mehrstöckig braucht "+g+" Start- und Zielstücke. Bitte Bestand und Höchstmenge prüfen.");if(!h)return m("Mehrstöckig braucht mindestens eine große Grundplatte (20 × 28 Noppen).");const p=Math.min(h,d<20?1:d<30?2:3),v=p*20,S=28;if(s.bw+8>v||s.bh+8>S)return m("Für das Druckteil fehlen freie Ränder. Bitte eine größere Bahn wählen.");const w=p===3?2:1,b=v/2-Math.floor(s.bw/2),E=S/2-Math.floor(s.bh/2);Object.assign(s,{ox:b,oy:E,bx:b,by:E,base:w,level:s.level+w});const _=c_(s);if(_.length<1)return m("Keine tragende 2×2-Fläche an der Unterseite erkannt. Bitte den einfachen Aufbau verwenden.");const M=[...i.map((O,H)=>({p:O,outlet:H+1})),...n.map((O,H)=>({p:O,inlet:H+1}))],N=u==="rasant",T=u==="kurvenreich",C=["s2","s4","s8","c2l","c2r","c4l","c4r","x2"],R=["r2","r4","r8","cr4l","cr4r"];let D,U=-1;for(let O=0;O<48||!D&&O<110;O++){let V=function(fe,ke){ke>0&&(B.push({cell:fe,h:ke,width:2}),k+=ke)},J=function(fe,ke){const{bx:ge,by:we,bw:nt,bh:Be,level:et,drop:ot,entry:ht,exitPt:_t,dir:ut,next:z}=fe,ee=fe.def=c[fe.k],Fe=ee.inv||"terminal";if(ge<0||we<0||ge+nt>v||we+Be>S||et<ot||(H[Fe]||0)>=a(Fe))return;const Ye=[],ve=new Set;for(let I=ge;I<ge+nt;I++)for(let A=we;A<we+Be;A++){if(!ke&&I>=b&&I<b+s.bw&&A>=E&&A<E+s.bh)return;const Z=A*v+I,le=G[Z];if(le){const $=ut%2?A-we:I-ge;if(fe.k!=="s8"||$<2||$>=6||et-le.level<3||le.crossing||le.dir%2===ut%2||le.next!==le.dir||le.k==="end"||le.k==="start")return;ve.add(le)}Ye.push([Z,le])}const lt=B.length,De=k,ze=(I,A)=>V(I.map(Z=>Z-1),A);if(ze(Za(ht,ut,1),et),(ee.blk[2]>=8||ut!==z&&ee.blk[2]>=4)&&ze(Za(_t,kc(z),1),et-ot),k>x){k=De,B.length=lt;return}fe.crossing=ve.size;for(const[I]of Ye)G[I]=fe;return H[Fe]=(H[Fe]||0)+1,()=>{for(const[I,A]of Ye)G[I]=A;--H[Fe]===0&&delete H[Fe],B.length=lt,k=De}};const H={[e.id]:1},G=new Array(v*S),B=[];let k=0,X=!0;for(const fe of _)V(fe,w);const q=M.map(fe=>({...fe,path:[],pos:[b+fe.p.xy[0],E+fe.p.xy[1]],dir:fe.p.dir,z:fe.p.level+w}));for(const fe of q){for(const ke of f()<.5?["s4","s2"]:["s2","s4"]){const ge=vo(ke,c[ke],fe.pos,fe.dir,fe.z,fe);if(J(ge,!0)){fe.path.push(ge),fe.pos=fe.inlet?ge.entry:ge.exitPt;break}}if(!fe.path.length){X=!1;break}}if(!X)continue;const K=Math.max(4,p*5-Math.floor(O/10));for(const fe of q){let Be=function(et,ot,ht,_t){if(--nt<0)return!1;const ut=_t===ke?[fe.inlet?"start":"end"]:we.has(_t)?R:C,z=[];for(const ee of ut){const Fe=c[ee],Ye=Fe.inv||"terminal";if((H[Ye]||0)>=a(Ye))continue;const ve=vo(ee,Fe,et,ot,ht,fe),lt=ee.startsWith("c"),De=(lt?T?.21:N?-.12:.12:0)+(ee==="s8"&&fe.inlet?.24:0)+(ee==="x2"?.06:0)+(Fe.blk[2]===4&&lt?-.17:0);z.push({q:ve,s:f()+De+((H[Ye]||0)<o(Ye)?3:0)})}z.sort((ee,Fe)=>Fe.s-ee.s);for(const{q:ee}of z){const Fe=J(ee,!1);if(Fe){if(fe.path.push(ee),_t===ke||Be(fe.inlet?ee.entry:ee.exitPt,fe.inlet?kc(ee.dir):ee.next,ht+(fe.inlet?ee.drop:-ee.drop),_t+1))return!0;if(fe.path.pop(),Fe(),nt<0)break}}return!1};const ke=Math.max(4,K-(fe.inlet?3:0)),ge=fe.inlet?Math.min(ke-2,p+(N?2:0)):fe.z;if(ge>ke-1){X=!1;break}const we=new Set;for(let et=0;et<ge;et++)we.add(fe.inlet?ke-1-Math.round(et*(ke-2)/(ge-.7)):1+Math.floor((et+.4)*(ke-1)/ge));let nt=180;if(!Be(fe.pos,fe.dir,fe.z,1)){X=!1;break}}if(!X)continue;const re=[...q.filter(fe=>fe.outlet).flatMap(fe=>fe.path),s,...q.filter(fe=>fe.inlet).flatMap(fe=>fe.path.reverse())],ie=re.reduce((fe,ke)=>fe+(ke.crossing||0),0),oe=(H.c2||0)+(H.c4||0)+(H.cr4||0),Q=re.filter(fe=>fe.def.tun),pe=Math.min(a("tunnel"),Q.length,Math.max(o("tunnel"),Math.floor(re.length/6))),$e={...H,bricks:k,tunnel:pe,kugeln:1};if(Object.keys(l).filter(fe=>!t||fe!=="bricks").some(fe=>($e[fe]||0)<o(fe)||($e[fe]||0)>a(fe)))continue;const Me=re.length+Math.min(ie,6)*3+oe*(T?.3:.06)+k/200;if(Me<=U)continue;for(let fe=0;fe<pe;fe++)Q[Math.floor(fe*Q.length/pe)].tunnel=!0;const He={ok:!0,network:{feet:_.length,inputs:n.length,outputs:i.length,edges:r,plates:p},pieces:re,used:H,towers:B,bricks:k,startLevel:Math.max(...re.map(fe=>fe.level)),bbox:[0,0,v,S],name:e.name+" · Mehrstöckig",tun:pe,stats:{turns:oe,slides:re.filter(fe=>fe!==s&&fe.drop).length,crossings:ie,trackUsed:re.length-g}};o("bricks")||T1(He),!(t&&!Oo(He,t,o("bricks"),a("bricks")))&&(U=Me,D=He)}return D||m("Kein mehrstöckiger Plan passt. Prüfe Stützen, Pflichtmengen und Grundplatten oder wähle eine andere Größe.")}function T1(t){var n;const e=t.pieces;for(let i=0;i<e.length;i++){const r=e[i];if(!r.outlet||r.k!=="s8"||r.level===0)continue;let s=i+1;for(;["s2","s4","s8"].includes((n=e[s])==null?void 0:n.k);)s++;const a=e[s];if((a==null?void 0:a.k)!=="r4"||s-i<3)continue;const o=e.slice(i,s+1),l=h=>Za(h.entry,h.dir,1).map(m=>m-1),c=o.flatMap(h=>h.k==="s8"?[l(h),Za(h.exitPt,kc(h.dir),1).map(m=>m-1)]:[l(h)]);t.towers=t.towers.filter(h=>!c.some(([m,x])=>h.cell[0]===m&&h.cell[1]===x));let f=r.entry,u=r.level;const d=[a,...o.slice(1,-1),r];for(const[h,m]of d.entries()){const x=vo(m.k,m.def,f,r.dir,u,r);x.def=m.def,x.tunnel=m.tunnel,u&&(t.towers.push({cell:l(x),h:u,width:2}),x.k==="s8"&&t.towers.push({cell:Za(x.exitPt,kc(x.dir),1).map(g=>g-1),h:u,width:2})),e[i+h]=x,f=x.exitPt,u-=x.drop}i=s}t.bricks=t.towers.reduce((i,r)=>i+r.h,0)}function A1(t){const e=u_(t);return e||(t.need("switch")||t.need("rocker")?{error:"Keine passende Verzweigung mit den gewünschten Aktionsteilen gefunden. Prüfe Platz, Ziele und Mindestmengen."}:b1(t))}const wg=[[1,0],[0,1],[-1,0],[0,-1]],Yr=([t,e],n,i)=>[t+wg[n][0]*i,e+wg[n][1]*i];function d_(t){const{w:e,h:n}=t.graph;return{inv:t.id,name:t.name,color:"#9333ea",size:e+"×"+n,shape:"network",blk:[0,0,e,n],drop:t.drop,len:0,mesh:t.mesh,offset:[(e-t.dims[0]/16)/2,(n-t.dims[1]/16)/2]}}function Hu(t,e,n,i,r,s){var g;const a=e.blk[2],o=((g=e.exit)==null?void 0:g[2])||0,l=Yr(n,i,a/2),c=(i+o)%4,f=Yr(l,c,a/2),[u,d]=Yr(n,(i+3)%4,1),h=i%2?2:a,m=i%2?a:2,x=o?[{arc:{c:Yr(n,c,1),r:1,a0:i*90+(o===1?-90:90),a1:i*90}}]:[{line:[n,f]}];return{k:t,def:e,dir:i,ox:u,oy:d,level:r,bx:l[0]-h/2,by:l[1]-m/2,bw:h,bh:m,len:e.len,drop:e.drop,label:s,entry:n,exitPt:f,path:x,next:c}}function Eg(t,e,n,i,r,s,a,o){const l=C=>({error:C}),c=C=>{var R;return Math.min(e[C]??0,((R=n[C])==null?void 0:R.max)??1/0)},f=C=>{var R;return((R=n[C])==null?void 0:R.min)??0},{w:u,h:d,ports:h,routes:m}=t.graph,x=h.filter(C=>C.role==="in"),g=h.filter(C=>C.role==="out");if(!t.mesh||t.pending)return l("Druckteil noch nicht verfügbar. Bitte den Import prüfen.");for(const[C,R]of Object.entries(n))if(![R.min??0,R.max??0].every(D=>Number.isSafeInteger(D)&&D>=0)||f(C)>c(C))return l("Bitte prüfe Mindestmenge, Höchstmenge und Bestand.");if(c(t.id)<1||c("terminal")<g.length||c("kugeln")<1)return l("Für dieses Teil werden "+g.length+" Ziele und eine Kugel benötigt.");const p=Math.max(i,u+8),v=Math.max(i,d+8),S=Math.floor((p-u)/2),w=Math.floor((v-d)/2),b=d_(t),E=Math.max(...x.map(C=>C.level))+1,_={k:t.id,def:b,dir:0,ox:S,oy:w,bx:S,by:w,bw:u,bh:d,level:E-1,drop:t.drop,len:0,path:[],label:"Druckteil"},M=C=>[S+C.xy[0],w+C.xy[1]],N=m.filter(C=>h[C.from].role==="in"&&h[C.to].role==="out").map(C=>({...C,inlet:x.findIndex(R=>R.id===C.from)+1,outlet:g.findIndex(R=>R.id===C.to)+1})),T=_f(a==null?void 0:a.counts);if(a!=null&&a.multi)return A1({formats:T,wr6Stock:e.wr6,part:t,inputs:x,outputs:g,edges:N,hub:_,cap:c,need:f,limits:n,defs:r,rng:s,style:o,grid:i,plates:a.plates});for(let C=0;C<160;C++){let H=function(q,K=!1){const{bx:re,by:ie,bw:oe,bh:Q}=q,pe=q.def.inv||"terminal";if((U[pe]||0)>=c(pe)||re<0||ie<0||re+oe>p||ie+Q>v)return!1;const $e=[];for(let Me=re;Me<re+oe;Me++)for(let He=ie;He<ie+Q;He++){const fe=Me+","+He;if(O.has(fe)||!K&&Me>=S&&Me<S+u&&He>=w&&He<w+d)return!1;$e.push(fe)}return $e.forEach(Me=>O.add(Me)),U[pe]=(U[pe]||0)+1,R.push(q),!0},G=function(q,K,re){const ie=q.map(oe=>({k:oe,score:s()+((U[r[oe].inv]||0)<f(r[oe].inv)?2:0)})).sort((oe,Q)=>Q.score-oe.score);for(const{k:oe}of ie){const Q=K(oe,r[oe]);if(H(Q,re))return Q}};const R=[],D=[],U={[t.id]:1},O=new Set;let B=!0;for(const[q,K]of g.entries()){let re=M(K),ie=K.dir,oe=K.level;const Q=Math.max(1,oe)+(C>100?0:Math.floor(s()*(i<20?2:4)));for(let pe=0;pe<Q;pe++){const $e=oe?["r2","r4","r8"]:["s2","s4","s8"];pe>0&&!oe&&$e.push("c2l","c2r");const Me=G($e,(He,fe)=>Hu(He,fe,re,ie,oe,"Auslauf "+(q+1)),pe===0);if(!Me){B=!1;break}Me.outlet=q+1,oe&&D.push({cell:Yr(re,ie,1).map(He=>He-1),h:oe,width:2}),re=Me.exitPt,ie=Me.next,oe-=Me.drop}if(!B||oe||!H(Hu("end",r.end,re,ie,0,"Ziel "+(q+1)))){B=!1;break}R.at(-1).outlet=q+1}if(!B)continue;R.push(_);for(const[q,K]of x.entries()){const re=M(K),ie=G(["r2","r4","r8"],(oe,Q)=>Hu(oe,Q,Yr(re,K.dir,Q.len),(K.dir+2)%4,K.level+1,"Einlauf "+(q+1)),!0);if(!ie){B=!1;break}ie.inlet=q+1;for(const oe of ie.len===2?[1]:[1,ie.len-1]){const Q=Yr(re,K.dir,oe);(K.level||oe===ie.len-1)&&D.push({cell:Q.map(pe=>pe-1),h:K.level+(oe===ie.len-1?1:0),width:2})}}if(!B)continue;let k=0;for(const q of R)q.def.tun&&k<f("tunnel")&&(q.tunnel=!0,k++);const X=D.reduce((q,K)=>q+K.h,0),V={...U,bricks:X,kugeln:1,tunnel:k};if(Object.keys(n).filter(q=>!T||q!=="bricks").some(q=>(V[q]||0)<f(q)||(V[q]||0)>c(q)))continue;const J={ok:!0,network:{inputs:x.length,outputs:g.length,edges:N},pieces:R,used:U,towers:D,bricks:X,startLevel:E,bbox:[0,0,p,v],name:t.name+" · "+g.length+" Ziele",tun:k,stats:{turns:U.c2||0,slides:R.filter(q=>q!==_&&q.drop).length,crossings:0,trackUsed:R.length-g.length}};if(!T||Oo(J,T,f("bricks"),c("bricks")))return J}return l("Keine passende Verzweigung gefunden. Prüfe Rutschen, Geraden, Ziele und Pflichtteile oder wähle eine größere Bahn.")}const R1={straight:"Gerade",c2l:"Links 2×2",c2r:"Rechts 2×2",c4l:"Links 4×4",c4r:"Rechts 4×4",w6:"Kehre 6×6"};function f_({id:t,name:e,shape:n,length:i,drop:r,extra:s,mesh:a,channel:o}){if(o)return{...o,inv:t,name:e,color:"#9333ea",shape:n,mesh:a,size:o.blk.slice(2).join("×"),w:1.6,tun:!1,drop:r,extra:s};if(!/^print_[a-z0-9_-]+$/i.test(t)||!e.trim()||!Object.hasOwn(R1,n))throw Error("Druckteil braucht eine Kennung, einen Namen und eine gültige Form.");const l=(f,u,d)=>Number.isInteger(f)&&f>=u&&f<=d;if(!l(i,2,24)||!l(r,0,3)||!l(s,0,6))throw Error("Länge 2–24 Noppen, Gefälle 0–3 und Freiraum 0–6 Ebenen wählen.");const c=n==="straight"?{blk:[0,0,i,2],exit:[i,0,0],len:i,path:[{line:[[0,.5],[i,.5]]}]}:yn.pieces[n];return{...c,inv:t,name:e.trim(),color:"#9333ea",shape:n,mesh:a,size:c.blk.slice(2).join("×")+(r?" ↓"+r:""),w:1.6,tun:!1,drop:r,extra:s}}function C1(t,{parts:e=[],limits:n={}},i){var f,u;const r=e.map(f_),s={...yn.pieces};for(const d of r){if(s[d.inv])throw Error("Doppelte Druckteil-Kennung.");s[d.inv]=d}for(const d of Object.keys(s))s[d]=N1(d,s[d]);const a={},o={};let l=0,c=0;for(const{inv:d,name:h}of[...yn.partRows,...r]){const m=t[d]??0,{min:x=0,max:g=m}=n[d]||{};if(![m,x,g].every(v=>Number.isSafeInteger(v)&&v>=0))throw Error(h+" braucht ganze Stückzahlen ab null.");if(a[d]=Math.min(m,g),x>a[d])throw Error(h+" benötigt mindestens "+x+". Verfügbar und erlaubt sind "+a[d]+".");x&&(o[d]=x);const p=((f=Object.values(s).find(v=>v.inv===d))==null?void 0:f.drop)||0;l+=x*p,c+=a[d]*p}if(a.terminal<2||o.terminal>2)throw Error("Genau zwei Start-/Zielstücke müssen erlaubt sein.");if(!a.kugeln||o.kugeln>1)throw Error("Die Planung verwendet genau eine Kugel.");if(l>i)throw Error("Die Pflichtteile brauchen "+l+" Ebenen. Wähle eine größere Bahn oder weniger Gefälle.");if(o.tunnel>Object.values(s).filter(d=>d.tun).reduce((d,h)=>d+a[h.inv],0))throw Error("Zu wenige passende Bahnteile für die Tunneldächer.");return{defs:s,custom:r,inv:a,min:o,availableDrop:c,requiredDrop:l,brickCap:((u=n.bricks)==null?void 0:u.max)===void 0&&!o.bricks?1/0:a.bricks}}function P1(t,{min:e,brickCap:n}){const i={...t.used,tunnel:t.tun,bricks:t.bricks,kugeln:1};return t.bricks<=n&&Object.entries(e).every(([r,s])=>(i[r]||0)>=s)}function N1(t,e){var s;const n=e.blk[2],i=(s=e.exit)==null?void 0:s[2],r={...e,centered:!0};if(e.offset){const a=structuredClone(e.path);a[0].line[0]=[0,1];const[o,l]=e.exit;return a.at(-1).line[1]=[o+[0,-1,0,1][i],l+[1,0,-1,0][i]],{...r,path:a}}if(i===1||i===3){const a=i===3;return{...r,blk:[0,a?2-n:0,n,n],exit:a?[n-2,2-n,3]:[n,n,1],path:[{arc:{c:[0,a?2-n:n],r:n-1,a0:a?90:-90,a1:0}}]}}return i===2?{...r,path:[{line:[[0,1],[3,1]]},{arc:{c:[3,3],r:2,a0:-90,a1:90}},{line:[[3,5],[0,5]]}]}:{...r,path:[{line:[[t==="start"?1:0,1],[t==="end"?1:n,1]]}]}}const So=[[1,0],[0,1],[-1,0],[0,-1]],yo=[[0,1],[-1,0],[0,-1],[1,0]],en=(t,e,n)=>[n[0]+t[0]*So[e][0]+t[1]*yo[e][0],n[1]+t[0]*So[e][1]+t[1]*yo[e][1]],bg=(t,e)=>{const n=Math.PI/180;return[t.c[0]+Math.cos(e*n)*t.r,t.c[1]+Math.sin(e*n)*t.r]},yp=(t,e)=>(t+e+4)%4,D1=(t,e)=>Math.abs(t[0]-e[0])+Math.abs(t[1]-e[1]);function h_(t){return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function p_(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}const Mf=(t,e)=>e[Math.floor(t()*e.length)],L1=(t,e)=>{for(let n=t.length-1;n>0;n--){const i=Math.floor(e()*(n+1)),r=t[n];t[n]=t[i],t[i]=r}},mr=yn.pieces,Mo=yn.colors,wf=yn.sizes,I1=yn.styles,tn=yn.presets,Ef=yn.partRows,bf=["s2","s4","s8","c2r","c2l","c4r","c4l","w6","x2","r2","r4","r8","cr4r","cr4l","wr6"],Tf=t=>t.drop?"slide":t.exit&&t.exit[2]?"turn":"straight",k1=["Turbo","Blitz","Raketen","Achter","Schlangen","Kometen","Donner","Piraten","Drachen","Wirbel","Galaxie","Flink"],U1=["loop","schuss","schlange","sturzflug","kurve","sprint","tornado","sprung","wirbel","flitzer","rutsche","achterbahn"];function jr(t,e,n,i,r,s,a,o){const l=So[i],c=yo[i],f=t.blk[0],u=t.blk[1],d=t.blk[2],h=t.blk[3];if(r-t.drop<0)return null;const m=[];for(let p=0;p<d;p++)for(let v=0;v<h;v++){const S=[e+(f+p)*l[0]+(u+v)*c[0],n+(f+p)*l[1]+(u+v)*c[1]],w=S[0]+l[0]+c[0],b=S[1]+l[1]+c[1];if(Math.min(S[0],w)<0||Math.max(S[0],w)>a||Math.min(S[1],b)<0||Math.max(S[1],b)>o)return null;m.push(Math.min(S[0],w)+","+Math.min(S[1],b))}const x=Array.from({length:1+t.drop+(t.extra||0)},(p,v)=>r-t.drop+v);let g=0;for(const p of m){const v=s.get(p);if(!v)continue;let S=!1,w=!1;for(const b of v){for(const E of x){const _=Math.abs(b-E);if(_<2){w=!0;break}_>=2&&(S=!0)}if(w)break}if(w)return null;S&&(g=1)}return{cells:m,levels:x,crossing:g}}const F1=(t,e,n,i,r)=>t===0?i-e:t===1?r-n:t===2?e:n;function O1(t,e,n,i,r,s,a){const o=(a==null?void 0:a.defs)||yn.pieces,l=a?bf.concat(a.custom.map(O=>O.inv)):bf,c=(a==null?void 0:a.min)||{},f=e.grid,u=e.grid,d=new Map,h={},m=[];let x=0,g=0,p=0,v=r,S=0,w=0,b="start",E="start",_=0;const M=Math.max(5,Math.min(22,Math.round(s*3.2/r))),N=[];for(let O=0;O<r;O++)N.push(M-2+Math.floor(t()*5));const T=2+Math.floor(t()*5),C=Math.max(8,Math.floor(s*.35)),R=(O,H)=>{const G=o[O];for(const B of H.cells){let k=d.get(B);k||d.set(B,k=new Set);for(const X of H.levels)k.add(X)}if(h[G.inv||"terminal"]=(h[G.inv||"terminal"]||0)+1,m.push({k:O,ox:x,oy:g,dir:p,level:v,drop:G.drop,len:G.len,crossing:H.crossing,def:G}),b=O,E=Tf(G),w=Math.max(w,S),S=G.drop?0:S+G.len,G.drop&&_++,v-=G.drop,G.exit){const B=en([G.exit[0],G.exit[1]],p,[x,g]);x=B[0],g=B[1],p=yp(p,G.exit[2])}return!0};let D=!1;for(let O=0;O<30&&!D;O++){x=3+Math.floor(t()*(f-6)),g=3+Math.floor(t()*(u-6)),p=Math.floor(t()*4);const H=jr(o.start,x,g,p,v,d,f,u);if(!H)continue;const G=en([2,0],p,[x,g]);jr(o.s2,G[0],G[1],p,v,d,f,u)&&(R("start",H),D=!0)}if(!D)return null;let U=0;for(;;){if(U++,U>240)return null;const O=m.length;if(v===0&&S>=T){if(O<C)return null;const q=(h.terminal||0)<(i.terminal||0)?jr(o.end,x,g,p,0,d,f,u):null;if(q)return R("end",q),{pieces:m,used:h,occ:d,maxFlat:w,startLevel:r};if(O>=s)return null}if(v===0&&S>=T+8||O>=s+10)return null;const H=[],G=v>0?Math.max(2,N[Math.min(_,r-1)]):2,B=Math.max(.05,Math.min(1,F1(p,x,g,f,u)/10));for(const q of l){const K=o[q];if(v===0&&K.drop||(h[K.inv]||0)>=(i[K.inv]||0))continue;if(jr(K,x,g,p,v,d,f,u)){let ie=K.w;(h[K.inv]||0)<c[K.inv]&&(ie*=50),K.tun&&c.tunnel&&(ie*=2);const oe=Tf(K);if(b===q?ie*=.3:o[b]&&o[b].inv===K.inv&&(ie*=.6),E==="straight"&&oe==="straight"&&(ie*=.4),E==="turn"&&oe==="turn"&&(ie*=.5),n==="kurvenreich"&&oe==="turn"&&(ie*=1.7),n==="rasant"&&oe==="slide"&&(ie*=1.5),v>0){const Q=S/G;oe==="slide"?ie*=.06+Q*Q*7:(ie*=Math.max(.03,1-Q*.9),Q>1.4&&(ie*=.05),S>20&&(ie*=.01))}else ie*=.85;H.push({k:q,w:Math.max(ie*B,.001)})}}if(!H.length){if(v===0){const q=(h.terminal||0)<(i.terminal||0)?jr(o.end,x,g,p,0,d,f,u):null;if(q)return R("end",q),{pieces:m,used:h,occ:d,maxFlat:w,startLevel:r}}return null}let k=0;for(const q of H)k+=q.w;let X=t()*k,V=H[0].k;for(const q of H)if(X-=q.w,X<=0){V=q.k;break}const J=jr(o[V],x,g,p,v,d,f,u);if(!J)return null;R(V,J)}}function m_(t,e,n,i,r=0){const s=t.pieces,a=t.used,o=t.occ,l=t.maxFlat,c=t.startLevel;let f=0;if(i)for(const R of i)s[R]&&s[R].def.tun&&(s[R].tunnel=!0,f++);else{const R=s.map((U,O)=>O).filter(U=>s[U].def.tun);L1(R,n);const D=Math.min(e.tunnel||0,Math.max(r,1+Math.floor(s.length/10)));for(const U of R){if(f>=D)break;s[U].tunnel=!0,f++}}const u=[];let d=null;for(const R of s)if(R.k!=="end"&&R.level>0&&((!d||D1([R.ox,R.oy],d)>=3)&&(u.push({cell:[R.ox,R.oy],h:R.level}),d=[R.ox,R.oy]),R.len>=8)){const D=en([R.def.blk[0]+R.def.blk[2]-1,R.def.blk[1]],R.dir,[R.ox,R.oy]);u.push({cell:D,h:R.level})}for(const R of u){const D=o.get(R.cell[0]+","+R.cell[1]);R.shifted=D?[...D].some(U=>U<=R.h-2):!1}const h=Math.round(u.reduce((R,D)=>R+D.h,0)*1.15);let m=0;for(const R of s){const D=R.def,U=D.centered?1:.5;if(R.entry=en([0,U],R.dir,[R.ox,R.oy]),R.path=(D.path||[]).map(q=>q.line?{line:[en(q.line[0],R.dir,[R.ox,R.oy]),en(q.line[1],R.dir,[R.ox,R.oy])]}:{arc:{c:en(q.arc.c,R.dir,[R.ox,R.oy]),r:q.arc.r,a0:q.arc.a0+R.dir*90,a1:q.arc.a1+R.dir*90}}),R.k==="start")R.exitPt=en([2,U],R.dir,[R.ox,R.oy]);else if(R.k==="end")R.exitPt=null;else{const q=en([D.exit[0],D.exit[1]],R.dir,[R.ox,R.oy]),K=yp(R.dir,D.exit[2]);R.exitPt=en([0,U],K,q)}R.chan=[];for(const q of R.path)R.chan.push(q.line?q.line[0]:bg(q.arc,q.arc.a0));const O=R.path[R.path.length-1];O&&R.chan.push(O.line?O.line[1]:bg(O.arc,O.arc.a1)),R.chan.length||(R.chan=[R.entry]),R.t0=m,m+=R.len;const H=D.blk[0],G=D.blk[1],B=D.blk[2],k=D.blk[3],X=[[H,G],[H+B,G],[H,G+k],[H+B,G+k]].map(q=>en(q,R.dir,[R.ox,R.oy])),V=X.map(q=>q[0]),J=X.map(q=>q[1]);R.bx=Math.min(...V),R.by=Math.min(...J),R.bw=Math.max(...V)-R.bx,R.bh=Math.max(...J)-R.by}let x=1e9,g=1e9,p=-1e9,v=-1e9;for(const R of s)x=Math.min(x,R.bx),g=Math.min(g,R.by),p=Math.max(p,R.bx+R.bw),v=Math.max(v,R.by+R.bh);const S=[[0,c]];let w=c;for(const R of s){if(R.k==="end")break;S.push([R.t0+R.len,w]),w-=R.drop,S.push([R.t0+R.len,w])}const b=s.filter(R=>R.k!=="start"&&R.k!=="end").length,E=s.filter(R=>Tf(R.def)==="turn").length,_=s.filter(R=>R.drop).length,M=s.reduce((R,D)=>R+D.crossing,0),N=Math.max(1,Math.min(5,Math.round((2+M*.6+f*.3+E*.05+_*.12+(c-2)*.25)*2)/2)),T=Math.max(1,Math.min(5,Math.round(1+b/14+M*.4))),C=Mf(n,k1)+"-"+Mf(n,U1);return{ok:!0,pieces:s,towers:u,bricks:h,tun:f,profile:S,travel:m,bbox:[x,g,p-x,v-g],startLevel:c,maxFlat:l,used:a,stats:{trackUsed:b,turns:E,slides:_,crossings:M,fun:N,diff:T},name:C}}function B1(t,e,n,i,r={}){var S,w,b,E,_;const s=h_(p_(i)),a=wf[t],o=((S=r.parts)==null?void 0:S.filter(M=>M.shape==="network"))||[],l=o.find(M=>{var N,T;return((T=(N=r.limits)==null?void 0:N[M.id])==null?void 0:T.min)>0});if(r.multi&&!l){const M=r.limits||{},N=R=>{var D;return Math.min(n[R]||0,((D=M[R])==null?void 0:D.max)??1/0)},T=R=>{var D;return((D=M[R])==null?void 0:D.min)||0};return!N("switch")||!N("kugeln")?{error:"Für Mehrstöckig eine Weiche und Kugel erlauben oder ein verzweigtes Druckteil als Pflichtteil wählen."}:u_({formats:_f(r.counts),wr6Stock:n.wr6,part:{id:"switch",name:"Weichenbahn"},inputs:[{xy:[0,1],dir:2,level:1}],outputs:[{xy:[1,0],dir:3,level:0},{xy:[1,2],dir:1,level:0}],edges:[1,2].map(R=>({inlet:1,outlet:R,path:[]})),hub:{factory:!0,bw:2,bh:2,level:1},cap:N,need:T,limits:M,defs:mr,rng:s,style:e,grid:a.grid,plates:r.plates})||{error:"Keine passende Weichenbahn gefunden. Prüfe Stückzahlen und verfügbare Grundplatten."}}if(!r.multi&&((b=(w=r.limits)==null?void 0:w.switch)!=null&&b.min||(_=(E=r.limits)==null?void 0:E.rocker)!=null&&_.min))return{error:"Bitte für Wippen und Weichen die Option Mehrstöckig aktivieren."};if(!l&&o.length&&s()<.4){const M=Mf(s,o),N=Eg(M,n,r.limits||{},a.grid,mr,s,r,e);if(N.ok)return N}if(l)return Eg(l,n,r.limits,a.grid,mr,s,r,e);r.parts&&(r={...r,parts:r.parts.filter(M=>M.shape!=="network")});let c;try{c=C1(n,r,a.level)}catch(M){return{error:M.message}}const f=_f(r.counts),{inv:u,min:d,custom:h,availableDrop:m,requiredDrop:x}=c,g=[...new Set([...bf.map(M=>mr[M].inv),...h.map(M=>M.inv)])].reduce((M,N)=>M+u[N],0),p=Math.min(a.level,m),v=Math.min(a.target,Math.max(8,g-2));if((u.terminal||0)<2||p<1||g<6)return{error:"Mit diesem Bestand kann ich keine Bahn planen: Es fehlen Start-/Zielstücke oder Rutschen. Passe unten im Tab 'Mein Bestand' an."};for(let M=0;M<250;M++){const N=h.some(C=>C.drop>1)?p-M%(p-Math.max(1,x)+1):p,T=O1(s,a,e,u,N,v+Math.floor(s()*7)-3,c);if(T){const C=m_(T,u,s,void 0,d.tunnel);if(f&&!Oo(C,f,d.bricks||0,u.bricks))continue;if(P1(C,c))return C}}return{error:"kein Erfolg"}}function z1(t,e,n,i,r){for(const s of[i,i+"-b",i+"-c",i+"-d",i+"-e"]){const a=B1(t,e,n,s,r);if(a.ok||a.error!=="kein Erfolg")return a}return{error:"In 1.250 Versuchen wurde keine vollständige Bahn mit diesen Vorgaben gefunden. Ändere die Größe, die Mengen oder den Bahncode."}}function Tg({counts:t,extras:e,change:n,inline:i=!1}){const r=_e.useRef(null);_e.useEffect(()=>{if(i)return;const u=d=>{var h;(h=r.current)!=null&&h.contains(d.target)||(r.current.open=!1)};return document.addEventListener("pointerdown",u),()=>document.removeEventListener("pointerdown",u)},[i]);const s=Ic.filter(u=>t[u]),a=mg.some(u=>e[u]),o=s.map(u=>(t[u]>1?t[u]+"× ":"")+tn[u].short),l=s.reduce((u,d)=>u+t[d]*tn[d].plates,0);function c(u,d){const h={...t};d?h[u]=d:delete h[u],n(h,e)}const f=y.jsxs("fieldset",{className:"space-y-1 text-sm",children:[y.jsx("legend",{className:"sr-only",children:"Meine Sets"}),Ic.map(u=>{const d=tn[u],h=t[u]||0;return y.jsxs("div",{className:"flex items-center gap-1 p-2 rounded-lg "+(h?"bg-sky-50":"hover:bg-slate-50"),children:[y.jsxs("label",{className:"flex items-center gap-2 flex-1 cursor-pointer",children:[y.jsx("input",{type:"checkbox",className:"w-4 h-4 shrink-0",checked:!!h,onChange:()=>c(u,h?0:1)}),y.jsxs("span",{children:[y.jsx("b",{children:d.short}),y.jsx("span",{className:"block text-xs text-slate-600",children:d.official===!1?"Vorlage mit 3.200 Bausteinen":d.parts+" Teile · "+d.plates+" Grundplatte"+(d.plates===1?"":"n")})]})]}),y.jsx("button",{"aria-label":d.short+" entfernen",className:"rounded-full bg-white border w-8 h-8 disabled:opacity-40",disabled:!h,onClick:()=>c(u,h-1),children:"−"}),y.jsx("b",{className:"min-w-6 text-center",children:h}),y.jsx("button",{"aria-label":d.short+" hinzufügen",className:"rounded-full bg-white border w-8 h-8",onClick:()=>c(u,h+1),children:"+"})]},u)}),s.length>0&&y.jsxs("p",{className:"pt-2 font-semibold",children:[o.join(" + "),!s.includes("xxl-sammlung")&&" · "+l+" Grundplatte"+(l===1?"":"n")]}),a&&y.jsxs("div",{className:"text-xs text-slate-600 pt-1",children:["Manuelle Abweichungen werden mitgerechnet."," ",y.jsx("button",{className:"underline text-sky-800",onClick:()=>n(t,Object.fromEntries(Object.entries(e).filter(([u])=>!mg.includes(u)))),children:"Manuelle Korrekturen zurücksetzen"})]})]});return i?f:y.jsxs("details",{className:"relative",ref:r,onKeyDown:u=>{u.key==="Escape"&&(r.current.open=!1,r.current.querySelector("summary").focus())},children:[y.jsx("summary",{className:"cursor-pointer rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold bg-white max-w-[260px] break-words",children:o.length?o.join(" + ")+(a?" · angepasst":""):a?"Eigener Bestand":"Sets auswählen"}),y.jsxs("div",{className:"fixed inset-x-3 bottom-3 sm:absolute sm:inset-auto sm:top-full sm:left-1/2 sm:-translate-x-1/2 sm:w-80 mt-2 z-50 bg-white shadow-xl border rounded-2xl p-3 max-h-[75vh] overflow-auto",children:[f,y.jsx("button",{className:"w-full mt-3 rounded-full bg-slate-800 text-white py-2 text-sm font-bold",onClick:()=>{r.current.open=!1},children:"Fertig"})]})]})}function H1({settings:t,seed:e,setSeed:n,onBusy:i}){const[r,s]=_e.useState(null),a=_e.useRef(null);function o(){var c;(c=a.current)==null||c.terminate(),a.current=null,i(!1)}_e.useEffect(()=>(s(c=>(c==null?void 0:c.settings)===t&&c.current===e?c:null),o),[t,e]);function l(){const c={settings:t,current:e,original:e};s({...c,busy:!0,rows:[]}),i(!0);function f(u){o(),s({...c,message:u,rows:[]})}try{const u=a.current=new Worker(new URL("/marvelous-marbles/assets/physics.worker-BTkDjyPI.js",import.meta.url),{type:"module"});u.onerror=()=>{a.current===u&&f("Die Simulation konnte nicht gestartet werden.")},u.onmessage=({data:d})=>{if(a.current===u&&(d.type==="progress"&&s({...c,busy:!0,...d.progress}),d.type==="error"&&f(d.message),d.type==="selection")){o();const{winner:h,rows:m}=d.result,x=h??e,g=h?h===e?"Die bisherige Bahn bleibt die beste Wahl.":"Bahn "+h+" wurde übernommen.":"Keine Variante hat von jedem Start aus ein Ziel erreicht. Die bisherige Bahn bleibt erhalten.";s({...c,rows:m,current:x,winner:h,message:g}),n(x)}},u.postMessage({type:"optimize",input:{...t,seed:e}})}catch(u){f(u.message)}}return y.jsxs("section",{className:"bg-white shadow rounded-2xl p-4 space-y-3 text-sm",children:[y.jsxs("div",{className:"flex flex-wrap gap-3 items-center",children:[y.jsxs("div",{className:"flex-1 min-w-[220px]",children:[y.jsx("h2",{className:"font-bold text-base",children:"Mit Physik optimieren"}),y.jsx("p",{className:"text-slate-600",children:"Vergleicht diese Bahn mit bis zu zwei Varianten und übernimmt die beste automatisch. Fünf Geschwindigkeiten je Start, bei Weichen zwei Reihen mit wechselnden Stellungen ab links und ab rechts. Große Druckteile können mehrere Minuten dauern."})]}),r!=null&&r.busy?y.jsx("button",{className:"bg-slate-100 font-bold rounded-full px-4 py-2",onClick:()=>{o(),s(null)},children:"Suche abbrechen"}):y.jsx("button",{className:"bg-sky-700 hover:bg-sky-800 text-white font-bold rounded-full px-4 py-2",onClick:l,children:"Beste Bahn suchen"})]}),(r==null?void 0:r.busy)&&y.jsxs("div",{role:"status",children:[r.total?y.jsxs(y.Fragment,{children:[y.jsxs("b",{children:["Bahn ",r.code," · ",r.done," von ",r.total," Läufen"]}),y.jsx("progress",{className:"block w-full",value:r.done,max:r.total})]}):"Erzeuge Varianten …",y.jsx("p",{className:"text-xs",children:"Ein Tabwechsel oder geänderte Vorgaben beenden die Suche."})]}),(r==null?void 0:r.message)&&y.jsxs("div",{role:"status",className:"flex flex-wrap items-center gap-3",children:[y.jsx("b",{children:r.message}),r.current!==r.original&&y.jsxs("button",{className:"text-sky-800 underline",onClick:()=>n(r.original),children:["Zurück zu ",r.original]})]}),!!(r!=null&&r.rows.length)&&y.jsxs(y.Fragment,{children:[y.jsx("div",{className:"overflow-auto",children:y.jsxs("table",{className:"w-full text-center whitespace-nowrap",children:[y.jsx("thead",{children:y.jsx("tr",{children:["Bahncode","Im Ziel","Offen","Fehler","Treffer je Start","Erreichte Ziele","Ø Fahrweg"].map(c=>y.jsx("th",{className:"p-2",children:c},c))})}),y.jsx("tbody",{children:r.rows.map(c=>y.jsxs("tr",{className:c.code===r.winner?"bg-sky-100 font-bold":"border-t",children:[y.jsxs("td",{className:"p-2",children:[c.code,c.code===r.original?" (Ausgangsbahn)":""]}),y.jsxs("td",{children:[c.passed,"/",c.total," · ",Math.round(100*c.passed/c.total)," %"]}),y.jsx("td",{children:c.open}),y.jsx("td",{children:c.failed}),y.jsxs("td",{children:[c.hits.join(" · "),c.hits.includes(0)?" (ausgeschieden)":""]}),y.jsx("td",{children:c.goals}),y.jsx("td",{children:c.passed?Math.round(c.mean)+" cm":"–"})]},c.code))})]})}),y.jsx("p",{className:"text-xs text-slate-600",children:"Jeder Start braucht mindestens einen Treffer. Es zählen zuerst die meisten Treffer, dann der schwächste Start, weniger Fehler und mehr erreichte Ziele. Bei Gleichstand zählt der längere mittlere Kugelweg. Nach 20 Sekunden bleibt ein Lauf offen. Die Simulation ist eine Näherung."})]})]})}class g_ extends Rh.Component{constructor(){super(...arguments);Wo(this,"state",{failed:!1});Wo(this,"lost",()=>this.setState({failed:!0}))}static getDerivedStateFromError(){return{failed:!0}}componentDidMount(){this.host.addEventListener("webglcontextlost",this.lost,!0)}componentWillUnmount(){this.host.removeEventListener("webglcontextlost",this.lost,!0)}render(){return y.jsx("div",{ref:n=>{this.host=n},children:this.state.failed?y.jsxs("div",{className:"rounded-xl bg-slate-100 p-3 text-sm",children:[this.props.fallback,y.jsxs("p",{className:"mt-2",children:["Die 3D-Ansicht ist nicht verfügbar. Der Generator bleibt bedienbar."," ",y.jsx("button",{className:"underline text-sky-800",onClick:()=>this.setState({failed:!1}),children:"3D erneut versuchen"})]})]}):this.props.children})}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mp="188",Ys={ROTATE:0,DOLLY:1,PAN:2},Hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},G1=0,Ag=1,V1=2,ql=1,x_=2,Ua=3,rs=0,Ln=1,Mi=2,Zs=0,qa=1,Rg=2,Cg=3,Pg=4,W1=5,As=100,j1=101,X1=102,K1=103,$1=104,Y1=200,Z1=201,q1=202,J1=203,v_=204,__=205,Q1=206,ew=207,tw=208,nw=209,iw=210,rw=211,sw=212,aw=213,ow=214,Af=0,Rf=1,Cf=2,wo=3,Pf=4,Nf=5,Df=6,Lf=7,S_=0,lw=1,cw=2,ji=0,y_=1,M_=2,w_=3,E_=4,b_=5,T_=6,A_=7,R_=300,Ar=301,ss=302,Jl=303,Ql=304,If=1e3,Gi=1001,kf=1002,Ft=1003,Gu=1004,Ng=1005,Cn=1006,uw=1007,aa=1008,Fn=1009,C_=1010,P_=1011,Eo=1012,wp=1013,Ri=1014,Yn=1015,Ci=1016,Ep=1017,bp=1018,oa=1020,N_=35902,D_=35899,L_=1021,I_=1022,wi=1023,Ji=1026,Bi=1027,Tp=1028,Ap=1029,as=1030,Rp=1031,Cp=1033,ec=33776,tc=33777,nc=33778,ic=33779,Uf=35840,Ff=35841,Of=35842,Bf=35843,zf=36196,Hf=37492,Gf=37496,Vf=37488,Wf=37489,Uc=37490,jf=37491,Xf=37808,Kf=37809,$f=37810,Yf=37811,Zf=37812,qf=37813,Jf=37814,Qf=37815,eh=37816,th=37817,nh=37818,ih=37819,rh=37820,sh=37821,ah=36492,oh=36494,lh=36495,ch=36283,uh=36284,Fc=36285,dh=36286,dw=3200,fh=0,fw=1,dr="",bn="srgb",Oc="srgb-linear",Bc="linear",xt="srgb",Vu=7680,hw=519,pw=512,mw=513,gw=514,k_=515,xw=516,vw=517,U_=518,F_=519,_w=35044,Dg="300 es",ui=2e3,bo=2001;function Sw(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function zc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function yw(){const t=zc("canvas");return t.style.display="block",t}const Lg={};function Ig(...t){const e="THREE."+t.shift();console.log(e,...t)}function O_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Xe(...t){t=O_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function mt(...t){t=O_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Vi(...t){const e=t.join(" ");e in Lg||(Lg[e]=!0,Xe(...t))}function Mw(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const ww={[Af]:Af,[Cf]:Df,[Pf]:Pf,[wo]:Nf,[Rf]:Rf,[Df]:Cf,[Lf]:Lf,[Nf]:wo};class Lr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rc=Math.PI/180,hh=180/Math.PI;function Bo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[t&255]+un[t>>8&255]+un[t>>16&255]+un[t>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[n&63|128]+un[n>>8&255]+"-"+un[n>>16&255]+un[n>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function rt(t,e,n){return Math.max(e,Math.min(n,t))}function Ew(t,e){return(t%e+e)%e}function Wu(t,e,n){return(1-n)*t+n*e}function ph(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Pp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bw(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=Pp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Tw(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=Pp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Aw={DEG2RAD:rc},Gp=class Gp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gp.prototype.isVector2=!0;let Ve=Gp;class Rr{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],u=i[r+3],d=s[a+0],h=s[a+1],m=s[a+2],x=s[a+3];if(u!==x||l!==d||c!==h||f!==m){let g=l*d+c*h+f*m+u*x;g<0&&(d=-d,h=-h,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){const v=Math.acos(g),S=Math.sin(v);p=Math.sin(p*v)/S,o=Math.sin(o*v)/S,l=l*p+d*o,c=c*p+h*o,f=f*p+m*o,u=u*p+x*o}else{l=l*p+d*o,c=c*p+h*o,f=f*p+m*o,u=u*p+x*o;const v=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=v,c*=v,f*=v,u*=v}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],u=s[a],d=s[a+1],h=s[a+2],m=s[a+3];return e[n]=o*m+f*u+l*h-c*d,e[n+1]=l*m+f*d+c*u-o*h,e[n+2]=c*m+f*h+o*d-l*u,e[n+3]=f*m-o*u-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),u=o(s/2),d=l(i/2),h=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=d*f*u+c*h*m,this._y=c*h*u-d*f*m,this._z=c*f*m+d*h*u,this._w=c*f*u-d*h*m;break;case"YXZ":this._x=d*f*u+c*h*m,this._y=c*h*u-d*f*m,this._z=c*f*m-d*h*u,this._w=c*f*u+d*h*m;break;case"ZXY":this._x=d*f*u-c*h*m,this._y=c*h*u+d*f*m,this._z=c*f*m+d*h*u,this._w=c*f*u-d*h*m;break;case"ZYX":this._x=d*f*u-c*h*m,this._y=c*h*u+d*f*m,this._z=c*f*m-d*h*u,this._w=c*f*u+d*h*m;break;case"YZX":this._x=d*f*u+c*h*m,this._y=c*h*u+d*f*m,this._z=c*f*m-d*h*u,this._w=c*f*u-d*h*m;break;case"XZY":this._x=d*f*u-c*h*m,this._y=c*h*u-d*f*m,this._z=c*f*m+d*h*u,this._w=c*f*u+d*h*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],f=n[6],u=n[10],d=i+o+u;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(i>o&&i>u){const h=2*Math.sqrt(1+i-o-u);this._w=(f-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>u){const h=2*Math.sqrt(1+o-i-u);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+f)/h}else{const h=2*Math.sqrt(1+u-i-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Vp=class Vp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(kg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(kg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),f=2*(o*n-s*r),u=2*(s*i-a*n);return this.x=n+l*c+a*u-o*f,this.y=i+l*f+o*c-s*u,this.z=r+l*u+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this.z=rt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this.z=rt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ju.copy(this).projectOnVector(e),this.sub(ju)}reflect(e){return this.sub(ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vp.prototype.isVector3=!0;let Y=Vp;const ju=new Y,kg=new Rr,Wp=class Wp{constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],d=i[2],h=i[5],m=i[8],x=r[0],g=r[3],p=r[6],v=r[1],S=r[4],w=r[7],b=r[2],E=r[5],_=r[8];return s[0]=a*x+o*v+l*b,s[3]=a*g+o*S+l*E,s[6]=a*p+o*w+l*_,s[1]=c*x+f*v+u*b,s[4]=c*g+f*S+u*E,s[7]=c*p+f*w+u*_,s[2]=d*x+h*v+m*b,s[5]=d*g+h*S+m*E,s[8]=d*p+h*w+m*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return n*a*f-n*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,d=o*l-f*s,h=c*s-a*l,m=n*u+i*d+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=u*x,e[1]=(r*c-f*i)*x,e[2]=(o*i-r*a)*x,e[3]=d*x,e[4]=(f*n-r*l)*x,e[5]=(r*s-o*n)*x,e[6]=h*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xu.makeScale(e,n)),this}rotate(e){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xu.makeRotation(-e)),this}translate(e,n){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wp.prototype.isMatrix3=!0;let Ke=Wp;const Xu=new Ke,Ug=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fg=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rw(){const t={enabled:!0,workingColorSpace:Oc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xt&&(r.r=Xi(r.r),r.g=Xi(r.g),r.b=Xi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(r.r=qs(r.r),r.g=qs(r.g),r.b=qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===dr?Bc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Oc]:{primaries:e,whitePoint:i,transfer:Bc,toXYZ:Ug,fromXYZ:Fg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Ug,fromXYZ:Fg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),t}const ct=Rw();function Xi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function qs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let hs;class Cw{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hs===void 0&&(hs=zc("canvas")),hs.width=e.width,hs.height=e.height;const r=hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=hs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=zc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Xi(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Xi(n[i]/255)*255):n[i]=Xi(n[i]);return{data:n,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Pw=0;class Np{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pw++}),this.uuid=Bo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ku(r[a].image)):s.push(Ku(r[a]))}else s=Ku(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Ku(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Cw.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let Nw=0;const $u=new Y;class _n extends Lr{constructor(e=_n.DEFAULT_IMAGE,n=_n.DEFAULT_MAPPING,i=Gi,r=Gi,s=Cn,a=aa,o=wi,l=Fn,c=_n.DEFAULT_ANISOTROPY,f=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nw++}),this.uuid=Bo(),this.name="",this.source=new Np(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($u).x}get height(){return this.source.getSize($u).y}get depth(){return this.source.getSize($u).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Xe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Xe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==R_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case If:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case kf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case If:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case kf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=R_;_n.DEFAULT_ANISOTROPY=1;const jp=class jp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const n=rt(e.w,-1,1);this.w=2*Math.acos(n);const i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],h=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(c+1)/2,w=(h+1)/2,b=(p+1)/2,E=(f+d)/4,_=(u+x)/4,M=(m+g)/4;return S>w&&S>b?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=E/i,s=_/i):w>b?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=E/r,s=M/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=_/s,r=M/s),this.set(i,r,s,n),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(d-f)/v,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this.z=rt(this.z,e.z,n.z),this.w=rt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this.z=rt(this.z,e,n),this.w=rt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jp.prototype.isVector4=!0;let At=jp;class Dw extends Lr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new At(0,0,e,n),this.scissorTest=!1,this.viewport=new At(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new _n({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Np(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends Dw{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class B_ extends _n{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lw extends _n{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Vc=class Vc{constructor(e,n,i,r,s,a,o,l,c,f,u,d,h,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,f,u,d,h,m,x,g)}set(e,n,i,r,s,a,o,l,c,f,u,d,h,m,x,g){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=d,p[3]=h,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/ps.setFromMatrixColumn(e,0).length(),s=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*f,h=a*u,m=o*f,x=o*u;n[0]=l*f,n[4]=-l*u,n[8]=c,n[1]=h+m*c,n[5]=d-x*c,n[9]=-o*l,n[2]=x-d*c,n[6]=m+h*c,n[10]=a*l}else if(e.order==="YXZ"){const d=l*f,h=l*u,m=c*f,x=c*u;n[0]=d+x*o,n[4]=m*o-h,n[8]=a*c,n[1]=a*u,n[5]=a*f,n[9]=-o,n[2]=h*o-m,n[6]=x+d*o,n[10]=a*l}else if(e.order==="ZXY"){const d=l*f,h=l*u,m=c*f,x=c*u;n[0]=d-x*o,n[4]=-a*u,n[8]=m+h*o,n[1]=h+m*o,n[5]=a*f,n[9]=x-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const d=a*f,h=a*u,m=o*f,x=o*u;n[0]=l*f,n[4]=m*c-h,n[8]=d*c+x,n[1]=l*u,n[5]=x*c+d,n[9]=h*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const d=a*l,h=a*c,m=o*l,x=o*c;n[0]=l*f,n[4]=x-d*u,n[8]=m*u+h,n[1]=u,n[5]=a*f,n[9]=-o*f,n[2]=-c*f,n[6]=h*u+m,n[10]=d-x*u}else if(e.order==="XZY"){const d=a*l,h=a*c,m=o*l,x=o*c;n[0]=l*f,n[4]=-u,n[8]=c*f,n[1]=d*u+x,n[5]=a*f,n[9]=h*u-m,n[2]=m*u-h,n[6]=o*f,n[10]=x*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Iw,e,kw)}lookAt(e,n,i){const r=this.elements;return In.subVectors(e,n),In.lengthSq()===0&&(In.z=1),In.normalize(),ir.crossVectors(i,In),ir.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ir.crossVectors(i,In)),ir.normalize(),ll.crossVectors(In,ir),r[0]=ir.x,r[4]=ll.x,r[8]=In.x,r[1]=ir.y,r[5]=ll.y,r[9]=In.y,r[2]=ir.z,r[6]=ll.z,r[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],d=i[9],h=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],S=i[7],w=i[11],b=i[15],E=r[0],_=r[4],M=r[8],N=r[12],T=r[1],C=r[5],R=r[9],D=r[13],U=r[2],O=r[6],H=r[10],G=r[14],B=r[3],k=r[7],X=r[11],V=r[15];return s[0]=a*E+o*T+l*U+c*B,s[4]=a*_+o*C+l*O+c*k,s[8]=a*M+o*R+l*H+c*X,s[12]=a*N+o*D+l*G+c*V,s[1]=f*E+u*T+d*U+h*B,s[5]=f*_+u*C+d*O+h*k,s[9]=f*M+u*R+d*H+h*X,s[13]=f*N+u*D+d*G+h*V,s[2]=m*E+x*T+g*U+p*B,s[6]=m*_+x*C+g*O+p*k,s[10]=m*M+x*R+g*H+p*X,s[14]=m*N+x*D+g*G+p*V,s[3]=v*E+S*T+w*U+b*B,s[7]=v*_+S*C+w*O+b*k,s[11]=v*M+S*R+w*H+b*X,s[15]=v*N+S*D+w*G+b*V,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],h=e[14],m=e[3],x=e[7],g=e[11],p=e[15],v=l*h-c*d,S=o*h-c*u,w=o*d-l*u,b=a*h-c*f,E=a*d-l*f,_=a*u-o*f;return n*(x*v-g*S+p*w)-i*(m*v-g*b+p*E)+r*(m*S-x*b+p*_)-s*(m*w-x*E+g*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return n*(a*f-o*c)-i*(s*f-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],h=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=n*o-i*a,S=n*l-r*a,w=n*c-s*a,b=i*l-r*o,E=i*c-s*o,_=r*c-s*l,M=f*x-u*m,N=f*g-d*m,T=f*p-h*m,C=u*g-d*x,R=u*p-h*x,D=d*p-h*g,U=v*D-S*R+w*C+b*T-E*N+_*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/U;return e[0]=(o*D-l*R+c*C)*O,e[1]=(r*R-i*D-s*C)*O,e[2]=(x*_-g*E+p*b)*O,e[3]=(d*E-u*_-h*b)*O,e[4]=(l*T-a*D-c*N)*O,e[5]=(n*D-r*T+s*N)*O,e[6]=(g*w-m*_-p*S)*O,e[7]=(f*_-d*w+h*S)*O,e[8]=(a*R-o*T+c*M)*O,e[9]=(i*T-n*R-s*M)*O,e[10]=(m*E-x*w+p*v)*O,e[11]=(u*w-f*E-h*v)*O,e[12]=(o*N-a*C-l*M)*O,e[13]=(n*C-i*N+r*M)*O,e[14]=(x*S-m*b-g*v)*O,e[15]=(f*b-u*S+d*v)*O,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,f=a+a,u=o+o,d=s*c,h=s*f,m=s*u,x=a*f,g=a*u,p=o*u,v=l*c,S=l*f,w=l*u,b=i.x,E=i.y,_=i.z;return r[0]=(1-(x+p))*b,r[1]=(h+w)*b,r[2]=(m-S)*b,r[3]=0,r[4]=(h-w)*E,r[5]=(1-(d+p))*E,r[6]=(g+v)*E,r[7]=0,r[8]=(m+S)*_,r[9]=(g-v)*_,r[10]=(1-(d+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=ps.set(r[0],r[1],r[2]).length();const o=ps.set(r[4],r[5],r[6]).length(),l=ps.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ii.copy(this);const c=1/a,f=1/o,u=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=f,ii.elements[5]*=f,ii.elements[6]*=f,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,n.setFromRotationMatrix(ii),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=ui,l=!1){const c=this.elements,f=2*s/(n-e),u=2*s/(i-r),d=(n+e)/(n-e),h=(i+r)/(i-r);let m,x;if(l)m=s/(a-s),x=a*s/(a-s);else if(o===ui)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===bo)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=ui,l=!1){const c=this.elements,f=2/(n-e),u=2/(i-r),d=-(n+e)/(n-e),h=-(i+r)/(i-r);let m,x;if(l)m=1/(a-s),x=a/(a-s);else if(o===ui)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===bo)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Vc.prototype.isMatrix4=!0;let yt=Vc;const ps=new Y,ii=new yt,Iw=new Y(0,0,0),kw=new Y(1,1,1),ir=new Y,ll=new Y,In=new Y,Og=new yt,Bg=new Rr;class Cr{constructor(e=0,n=0,i=0,r=Cr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],u=r[2],d=r[6],h=r[10];switch(n){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Og.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Og,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Bg.setFromEuler(this),this.setFromQuaternion(Bg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cr.DEFAULT_ORDER="XYZ";class z_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Uw=0;const zg=new Y,ms=new Rr,Pi=new yt,cl=new Y,ba=new Y,Fw=new Y,Ow=new Rr,Hg=new Y(1,0,0),Gg=new Y(0,1,0),Vg=new Y(0,0,1),Wg={type:"added"},Bw={type:"removed"},gs={type:"childadded",child:null},Yu={type:"childremoved",child:null};let Zu=!0,qu=!0;class Hn extends Lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uw++}),this.uuid=Bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();const e=new Y,n=new Cr,i=new Rr,r=new Y(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new Ke}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Zu,this.matrixWorldAutoUpdate=qu,this.matrixWorldNeedsUpdate=!1,this.layers=new z_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ms.setFromAxisAngle(e,n),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,n){return ms.setFromAxisAngle(e,n),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Hg,e)}rotateY(e){return this.rotateOnAxis(Gg,e)}rotateZ(e){return this.rotateOnAxis(Vg,e)}translateOnAxis(e,n){return zg.copy(e).applyQuaternion(this.quaternion),this.position.add(zg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Hg,e)}translateY(e){return this.translateOnAxis(Gg,e)}translateZ(e){return this.translateOnAxis(Vg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?cl.copy(e):cl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(ba,cl,this.up):Pi.lookAt(cl,ba,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),ms.setFromRotationMatrix(Pi),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wg),gs.child=e,this.dispatchEvent(gs),gs.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Bw),Yu.child=e,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wg),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,Fw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,Ow,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),d=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qu=e}}Hn.DEFAULT_UP=new Y(0,1,0);class Ei extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zw={type:"move"};class Ju{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const g=n.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zw)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const H_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Qu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class tt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ct.workingColorSpace){return this.r=e,this.g=n,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ct.workingColorSpace){if(e=Ew(e,1),n=rt(n,0,1),i=rt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Qu(a,s,e+1/3),this.g=Qu(a,s,e),this.b=Qu(a,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,n=bn){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=bn){const i=H_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return ct.workingToColorSpace(dn.copy(this),e),Math.round(rt(dn.r*255,0,255))*65536+Math.round(rt(dn.g*255,0,255))*256+Math.round(rt(dn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ct.workingColorSpace){ct.workingToColorSpace(dn.copy(this),n);const i=dn.r,r=dn.g,s=dn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=ct.workingColorSpace){return ct.workingToColorSpace(dn.copy(this),n),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=bn){ct.workingToColorSpace(dn.copy(this),e);const n=dn.r,i=dn.g,r=dn.b;return e!==bn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+n,ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ri),e.getHSL(Fr),ri.s===0&&(ri.h=Fr.h),Fr.s===0&&(Fr.h=ri.h);const i=Wu(ri.h,Fr.h,n),r=Wu(ri.s,Fr.s,n),s=Wu(ri.l,Fr.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new tt;tt.NAMES=H_;class Dp{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new tt(e),this.near=n,this.far=i}clone(){return new Dp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class G_ extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cr,this.environmentIntensity=1,this.environmentRotation=new Cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const si=new Y,Ni=new Y,ed=new Y,Di=new Y,xs=new Y,vs=new Y,jg=new Y,td=new Y,nd=new Y,id=new Y,rd=new At,sd=new At,ad=new At;class fr{constructor(e=new Y,n=new Y,i=new Y){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),si.subVectors(e,n),r.cross(si);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){si.subVectors(r,n),Ni.subVectors(i,n),ed.subVectors(e,n);const a=si.dot(si),o=si.dot(Ni),l=si.dot(ed),c=Ni.dot(Ni),f=Ni.dot(ed),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,h=(c*l-o*f)*d,m=(a*f-o*l)*d;return s.set(1-h-m,m,h)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return rd.setScalar(0),sd.setScalar(0),ad.setScalar(0),rd.fromBufferAttribute(e,n),sd.fromBufferAttribute(e,i),ad.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(rd,s.x),a.addScaledVector(sd,s.y),a.addScaledVector(ad,s.z),a}static isFrontFacing(e,n,i,r){return si.subVectors(i,n),Ni.subVectors(e,n),si.cross(Ni).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),si.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return fr.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return fr.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return fr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;xs.subVectors(r,i),vs.subVectors(s,i),td.subVectors(e,i);const l=xs.dot(td),c=vs.dot(td);if(l<=0&&c<=0)return n.copy(i);nd.subVectors(e,r);const f=xs.dot(nd),u=vs.dot(nd);if(f>=0&&u<=f)return n.copy(r);const d=l*u-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),n.copy(i).addScaledVector(xs,a);id.subVectors(e,s);const h=xs.dot(id),m=vs.dot(id);if(m>=0&&h<=m)return n.copy(s);const x=h*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(vs,o);const g=f*m-h*u;if(g<=0&&u-f>=0&&h-m>=0)return jg.subVectors(s,r),o=(u-f)/(u-f+(h-m)),n.copy(r).addScaledVector(jg,o);const p=1/(g+x+d);return a=x*p,o=d*p,n.copy(i).addScaledVector(xs,a).addScaledVector(vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ds{constructor(e=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ai.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ai.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ai.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(s,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ul.copy(i.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ta),dl.subVectors(this.max,Ta),_s.subVectors(e.a,Ta),Ss.subVectors(e.b,Ta),ys.subVectors(e.c,Ta),!od(Hw,_s,Ss,ys,dl)))return!1;rr.subVectors(Ss,_s),sr.subVectors(ys,Ss),Or.subVectors(_s,ys);let n=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Or.z,Or.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Or.z,0,-Or.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Or.y,Or.x,0];return od(n,_s,Ss,ys,dl)?(fl.crossVectors(rr,sr),n=[fl.x,fl.y,fl.z],od(n,_s,Ss,ys,dl)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Li=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ai=new Y,ul=new ds,_s=new Y,Ss=new Y,ys=new Y,rr=new Y,sr=new Y,Or=new Y,Ta=new Y,dl=new Y,fl=new Y,Br=new Y,Hw=[1,0,0,0,1,0,0,0,1];function od(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Br.fromArray(t,s);const o=r.x*Math.abs(Br.x)+r.y*Math.abs(Br.y)+r.z*Math.abs(Br.z),l=e.dot(Br),c=n.dot(Br),f=i.dot(Br);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const Gt=new Y,hl=new Ve;let Gw=0;class Sn extends Lr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gw++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=_w,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=e!==void 0?Pp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)hl.fromBufferAttribute(this,n),hl.applyMatrix3(e),this.setXY(n,hl.x,hl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.applyMatrix3(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.applyMatrix4(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.applyNormalMatrix(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.transformDirection(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):bw(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Tw(e,this.array)}}class V_ extends Sn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class W_ extends Sn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class zt extends Sn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const Vw=new ds,Aa=new Y,ld=new Y;class zo{constructor(e=new Y,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Vw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Aa.subVectors(e,this.center);const n=Aa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Aa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Aa.copy(e.center).add(ld)),this.expandByPoint(Aa.copy(e.center).sub(ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ww=0;const jn=new yt,cd=new Hn,Ms=new Y,kn=new ds,Ra=new ds,gi=new Y,pl=new Y,ml=new Y;class sn extends Lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ww++}),this.uuid=Bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sw(e)?W_:V_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,n,i){return jn.makeTranslation(e,n,i),this.applyMatrix4(jn),this}scale(e,n,i){return jn.makeScale(e,n,i),this.applyMatrix4(jn),this}lookAt(e){return cd.lookAt(e),cd.updateMatrix(),this.applyMatrix4(cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];kn.setFromBufferAttribute(s),this.morphTargetsRelative?(pl.addVectors(this.boundingBox.min,kn.min),ml.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(pl),this.boundingBox.expandByPoint(ml)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(pl.addVectors(kn.min,Ra.min),ml.addVectors(kn.max,Ra.max),kn.expandByPoint(pl),kn.expandByPoint(ml)):(kn.expandByPoint(Ra.min),kn.expandByPoint(Ra.max))}kn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)gi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(gi));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)gi.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(e,c),gi.add(Ms)),r=Math.max(r,i.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new Y,l[N]=new Y;const f=new Y,u=new Y,d=new Y,h=new Ve,m=new Ve,x=new Ve,g=new Y,p=new Y;function v(N,T,C){c[N]=c[T]=c[C]=1,f.fromBufferAttribute(i,N),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),h.fromBufferAttribute(s,N),m.fromBufferAttribute(s,T),x.fromBufferAttribute(s,C),u.sub(f),d.sub(f),m.sub(h),x.sub(h);const R=1/(m.x*x.y-x.x*m.y);isFinite(R)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(R),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(R),o[N].add(g),o[T].add(g),o[C].add(g),l[N].add(p),l[T].add(p),l[C].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,T=S.length;N<T;++N){const C=S[N],R=C.start,D=C.count;for(let U=R,O=Math.min(e.count,R+D);U<O;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const w=new Y,b=new Y,E=new Y,_=new Y;function M(N){E.fromBufferAttribute(r,N),_.copy(E);const T=o[N];w.copy(T),w.sub(E.multiplyScalar(E.dot(T))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),b.crossVectors(_,T);const R=b.dot(l[N])<0?-1:1;a.setXYZW(N,w.x,w.y,w.z,R)}for(let N=0,T=i.count;N<T;++N)c[N]&&M(N);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Sn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const r=new Y,s=new Y,a=new Y,o=new Y,l=new Y,c=new Y,f=new Y,u=new Y;if(e)for(let d=0,h=e.count;d<h;d+=3){const m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,h=n.count;d<h;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)gi.fromBufferAttribute(e,n),gi.normalize(),e.setXYZ(n,gi.x,gi.y,gi.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,u=o.normalized,d=new c.constructor(l.length*f);let h=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*f;for(let p=0;p<f;p++)d[m++]=c[h++]}return new Sn(d,f,u)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new sn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let f=0,u=c.length;f<u;f++){const d=c[f],h=e(d,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){const h=c[u];f.push(h.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(n))}const s=e.morphAttributes;for(const c in s){const f=[],u=s[c];for(let d=0,h=u.length;d<h;d++)f.push(u[d].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,f=a.length;c<f;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ud=new Y,jw=new Y,Xw=new Ke;class Oi{constructor(e=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=ud.subVectors(i,n).cross(jw.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(ud),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Xw.getNormalMatrix(e),r=this.coplanarPoint(ud).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Kw=0;class Ho extends Lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kw++}),this.uuid=Bo(),this.name="",this.type="Material",this.blending=qa,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=v_,this.blendDst=__,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vu,this.stencilZFail=Vu,this.stencilZPass=Vu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Xe(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Xe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ii=new Y,dd=new Y,gl=new Y,xl=new Y;class j_{constructor(e=new Y,n=new Y(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ii.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,n),Ii.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){dd.copy(e).add(n).multiplyScalar(.5),gl.copy(n).sub(e).normalize(),xl.copy(this.origin).sub(dd);const s=e.distanceTo(n)*.5,a=-this.direction.dot(gl),o=xl.dot(this.direction),l=-xl.dot(gl),c=xl.lengthSq(),f=Math.abs(1-a*a);let u,d,h,m;if(f>0)if(u=a*l-o,d=a*o-l,m=s*f,u>=0)if(d>=-m)if(d<=m){const x=1/f;u*=x,d*=x,h=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),h=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),h=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(dd).addScaledVector(gl,d),h}intersectSphere(e,n){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);const i=Ii.dot(this.direction),r=Ii.dot(Ii)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),f>=0?(s=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=e.x-a.x,d=e.y-a.y,h=e.z-a.z,m=n.x-a.x,x=n.y-a.y,g=n.z-a.z,p=i.x-a.x,v=i.y-a.y,S=i.z-a.z,w=Math.abs(l),b=Math.abs(c),E=Math.abs(f);let _,M,N,T,C,R,D,U,O,H,G,B;if(w>=b&&w>=E?(N=l,R=u,O=m,B=p,l>=0?(_=c,M=f,T=d,C=h,D=x,U=g,H=v,G=S):(_=f,M=c,T=h,C=d,D=g,U=x,H=S,G=v)):b>=E?(N=c,R=d,O=x,B=v,c>=0?(_=f,M=l,T=h,C=u,D=g,U=m,H=S,G=p):(_=l,M=f,T=u,C=h,D=m,U=g,H=p,G=S)):(N=f,R=h,O=g,B=S,f>=0?(_=l,M=c,T=u,C=d,D=m,U=x,H=p,G=v):(_=c,M=l,T=d,C=u,D=x,U=m,H=v,G=p)),N===0)return null;const k=_/N,X=M/N,V=1/N,J=T-k*R,q=C-X*R,K=D-k*O,re=U-X*O,ie=H-k*B,oe=G-X*B,Q=ie*re-oe*K,pe=J*oe-q*ie,$e=K*q-re*J;if(r){if(Q<0||pe<0||$e<0)return null}else if((Q<0||pe<0||$e<0)&&(Q>0||pe>0||$e>0))return null;const Me=Q+pe+$e;if(Me===0)return null;const He=V*(Q*R+pe*O+$e*B);return(Me>0?He<0:He>0)?null:this.at(He/Me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $w extends Ho{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=S_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xg=new yt,zr=new j_,vl=new zo,Kg=new Y,_l=new Y,Sl=new Y,yl=new Y,$g=new Y,Yg=new Y,Zg=new Y,Ml=new Ve,wl=new Ve,El=new Ve,fd=new At,bl=new At,qg=new Y,Tl=new Y;class St extends Hn{constructor(e=new sn,n=new $w){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);const l=this.morphTargetInfluences;if(a&&l){bl.setScalar(0);for(let c=0,f=a.length;c<f;c++){const u=l[c];u!==0&&(fd.fromBufferAttribute(a[c],n),o?bl.addScaledVector(fd,u):bl.addScaledVector(fd.sub(i),u))}i.add(bl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vl.copy(i.boundingSphere),vl.applyMatrix4(s),zr.copy(e.ray).recast(e.near),!(vl.containsPoint(zr.origin)===!1&&(zr.intersectSphere(vl,Kg)===null||zr.origin.distanceToSquared(Kg)>(e.far-e.near)**2))&&(Xg.copy(s).invert(),zr.copy(e.ray).applyMatrix4(Xg),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,zr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=a[g.materialIndex],v=Math.max(g.start,h.start),S=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let w=v,b=S;w<b;w+=3){const E=o.getX(w),_=o.getX(w+1),M=o.getX(w+2);r=Al(this,p,e,i,c,f,u,E,_,M),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){const v=o.getX(g),S=o.getX(g+1),w=o.getX(g+2);r=Al(this,a,e,i,c,f,u,v,S,w),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=a[g.materialIndex],v=Math.max(g.start,h.start),S=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let w=v,b=S;w<b;w+=3){const E=w,_=w+1,M=w+2;r=Al(this,p,e,i,c,f,u,E,_,M),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){const v=g,S=g+1,w=g+2;r=Al(this,a,e,i,c,f,u,v,S,w),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function Yw(t,e,n,i,r,s,a,o){let l;if(e.side===Ln?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===rs,o),l===null)return null;Tl.copy(o),Tl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Tl);return c<n.near||c>n.far?null:{distance:c,point:Tl.clone(),object:t}}function Al(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,_l),t.getVertexAttribute("position",l,Sl),t.getVertexAttribute("position",c,yl);const f=Yw(t,e,n,i,_l,Sl,yl,qg);if(f){const u=new Y;fr.getBarycoord(qg,_l,Sl,yl,u),r&&(t.getVertexAttribute("uv",o,Ml),t.getVertexAttribute("uv",l,wl),t.getVertexAttribute("uv",c,El),f.uv=new Ve().addScaledVector(Ml,u.x).addScaledVector(wl,u.y).addScaledVector(El,u.z)),s&&(t.getVertexAttribute("uv1",o,Ml),t.getVertexAttribute("uv1",l,wl),t.getVertexAttribute("uv1",c,El),f.uv1=new Ve().addScaledVector(Ml,u.x).addScaledVector(wl,u.y).addScaledVector(El,u.z)),a&&(t.getVertexAttribute("normal",o,$g),t.getVertexAttribute("normal",l,Yg),t.getVertexAttribute("normal",c,Zg),f.normal=new Y().addScaledVector($g,u.x).addScaledVector(Yg,u.y).addScaledVector(Zg,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new Y,materialIndex:0};fr.getNormal(_l,Sl,yl,d.normal),f.face=d,f.barycoord=u}return f}class X_ extends _n{constructor(e=null,n=1,i=1,r,s,a,o,l,c=Ft,f=Ft,u,d){super(null,a,o,l,c,f,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jg extends Sn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ws=new yt,Qg=new yt,Rl=[],e0=new ds,Zw=new yt,Ca=new St,Pa=new zo;class K_ extends St{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Jg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Zw)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ds),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ws),e0.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(e0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new zo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ws),Pa.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(Pa)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(i),e.ray.intersectsSphere(Pa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ws),Qg.multiplyMatrices(i,ws),Ca.matrixWorld=Qg,Ca.raycast(e,Rl);for(let a=0,o=Rl.length;a<o;a++){const l=Rl[a];l.instanceId=s,l.object=this,n.push(l)}Rl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Jg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new X_(new Float32Array(r*this.count),r,this.count,Tp,Yn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Hr=new zo,qw=new Ve(.5,.5),Cl=new Y;class To{constructor(e=new Oi,n=new Oi,i=new Oi,r=new Oi,s=new Oi,a=new Oi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ui,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],u=s[5],d=s[6],h=s[7],m=s[8],x=s[9],g=s[10],p=s[11],v=s[12],S=s[13],w=s[14],b=s[15];if(r[0].setComponents(c-a,h-f,p-m,b-v).normalize(),r[1].setComponents(c+a,h+f,p+m,b+v).normalize(),r[2].setComponents(c+o,h+u,p+x,b+S).normalize(),r[3].setComponents(c-o,h-u,p-x,b-S).normalize(),i)r[4].setComponents(l,d,g,w).normalize(),r[5].setComponents(c-l,h-d,p-g,b-w).normalize();else if(r[4].setComponents(c-l,h-d,p-g,b-w).normalize(),n===ui)r[5].setComponents(c+l,h+d,p+g,b+w).normalize();else if(n===bo)r[5].setComponents(l,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){Hr.center.set(0,0,0);const n=qw.distanceTo(e.center);return Hr.radius=.7071067811865476+n,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Cl.x=r.normal.x>0?e.max.x:e.min.x,Cl.y=r.normal.y>0?e.max.y:e.min.y,Cl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const t0=new yt;class Lp{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];t0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new To),i[r].setFromProjectionMatrix(t0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new To),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Lp().copy(this)}}class $_ extends _n{constructor(e=[],n=Ar,i,r,s,a,o,l,c,f){super(e,n,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class la extends _n{constructor(e,n,i=Ri,r,s,a,o=Ft,l=Ft,c,f=Ji,u=1){if(f!==Ji&&f!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:u};super(d,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Np(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Y_ extends la{constructor(e,n=Ri,i=Ar,r,s,a=Ft,o=Ft,l,c=Ji){const f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,n,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Z_ extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Gn extends sn{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],f=[],u=[];let d=0,h=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(u,2));function m(x,g,p,v,S,w,b,E,_,M,N){const T=w/_,C=b/M,R=w/2,D=b/2,U=E/2,O=_+1,H=M+1;let G=0,B=0;const k=new Y;for(let X=0;X<H;X++){const V=X*C-D;for(let J=0;J<O;J++){const q=J*T-R;k[x]=q*v,k[g]=V*S,k[p]=U,c.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[p]=E>0?1:-1,f.push(k.x,k.y,k.z),u.push(J/_),u.push(1-X/M),G+=1}}for(let X=0;X<M;X++)for(let V=0;V<_;V++){const J=d+V+O*X,q=d+V+O*(X+1),K=d+(V+1)+O*(X+1),re=d+(V+1)+O*X;l.push(J,q,re),l.push(q,K,re),B+=6}o.addGroup(h,B,N),h+=B,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Js extends sn{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],u=[],d=[],h=[];let m=0;const x=[],g=i/2;let p=0;v(),a===!1&&(e>0&&S(!0),n>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(h,2));function v(){const w=new Y,b=new Y;let E=0;const _=(n-e)/i;for(let M=0;M<=s;M++){const N=[],T=M/s,C=T*(n-e)+e;for(let R=0;R<=r;R++){const D=R/r,U=D*l+o,O=Math.sin(U),H=Math.cos(U);b.x=C*O,b.y=-T*i+g,b.z=C*H,u.push(b.x,b.y,b.z),w.set(O,_,H).normalize(),d.push(w.x,w.y,w.z),h.push(D,1-T),N.push(m++)}x.push(N)}for(let M=0;M<r;M++)for(let N=0;N<s;N++){const T=x[N][M],C=x[N+1][M],R=x[N+1][M+1],D=x[N][M+1];(e>0||N!==0)&&(f.push(T,C,D),E+=3),(n>0||N!==s-1)&&(f.push(C,R,D),E+=3)}c.addGroup(p,E,0),p+=E}function S(w){const b=m,E=new Ve,_=new Y;let M=0;const N=w===!0?e:n,T=w===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,g*T,0),d.push(0,T,0),h.push(.5,.5),m++;const C=m;for(let R=0;R<=r;R++){const U=R/r*l+o,O=Math.cos(U),H=Math.sin(U);_.x=N*H,_.y=g*T,_.z=N*O,u.push(_.x,_.y,_.z),d.push(0,T,0),E.x=O*.5+.5,E.y=H*.5*T+.5,h.push(E.x,E.y),m++}for(let R=0;R<r;R++){const D=b+R,U=C+R;w===!0?f.push(U,U+1,D):f.push(U+1,U,D),M+=3}c.addGroup(p,M,w===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}function Jw(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=q_(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=iE(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let f=o,u=l;for(let d=n;d<r;d+=n){const h=t[d],m=t[d+1];h<o&&(o=h),m<l&&(l=m),h>f&&(f=h),m>u&&(u=m)}c=Math.max(f-o,u-l),c=c!==0?32767/c:0}return Ao(s,a,n,o,l,c,0),a}function q_(t,e,n,i,r){let s;if(r===pE(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=n0(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=n0(a/i|0,t[a],t[a+1],s);return s&&ca(s,s.next)&&(Co(s),s=s.next),s}function os(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(ca(n,n.next)||Dt(n.prev,n,n.next)===0)){if(Co(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Ao(t,e,n,i,r,s,a){if(!t)return;!a&&s&&lE(t,i,r,s);let o=t;for(;t.prev!==t.next;){const l=t.prev,c=t.next;if(s?eE(t,i,r,s):Qw(t)){e.push(l.i,t.i,c.i),Co(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=tE(os(t),e),Ao(t,e,n,i,r,s,2)):a===2&&nE(t,e,n,i,r,s):Ao(os(t),e,n,i,r,s,1);break}}}function Qw(t){const e=t.prev,n=t,i=t.next;if(Dt(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,f=Math.min(r,s,a),u=Math.min(o,l,c),d=Math.max(r,s,a),h=Math.max(o,l,c);let m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=d&&m.y>=u&&m.y<=h&&Fa(r,o,s,l,a,c,m.x,m.y)&&Dt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function eE(t,e,n,i){const r=t.prev,s=t,a=t.next;if(Dt(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,f=r.y,u=s.y,d=a.y,h=Math.min(o,l,c),m=Math.min(f,u,d),x=Math.max(o,l,c),g=Math.max(f,u,d),p=mh(h,m,e,n,i),v=mh(x,g,e,n,i);let S=t.prevZ,w=t.nextZ;for(;S&&S.z>=p&&w&&w.z<=v;){if(S.x>=h&&S.x<=x&&S.y>=m&&S.y<=g&&S!==r&&S!==a&&Fa(o,f,l,u,c,d,S.x,S.y)&&Dt(S.prev,S,S.next)>=0||(S=S.prevZ,w.x>=h&&w.x<=x&&w.y>=m&&w.y<=g&&w!==r&&w!==a&&Fa(o,f,l,u,c,d,w.x,w.y)&&Dt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;S&&S.z>=p;){if(S.x>=h&&S.x<=x&&S.y>=m&&S.y<=g&&S!==r&&S!==a&&Fa(o,f,l,u,c,d,S.x,S.y)&&Dt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;w&&w.z<=v;){if(w.x>=h&&w.x<=x&&w.y>=m&&w.y<=g&&w!==r&&w!==a&&Fa(o,f,l,u,c,d,w.x,w.y)&&Dt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function tE(t,e){let n=t;do{const i=n.prev,r=n.next.next;!ca(i,r)&&Q_(i,n,n.next,r)&&Ro(i,r)&&Ro(r,i)&&(e.push(i.i,n.i,r.i),Co(n),Co(n.next),n=t=r),n=n.next}while(n!==t);return os(n)}function nE(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&dE(a,o)){let l=eS(a,o);a=os(a,a.next),l=os(l,l.next),Ao(a,e,n,i,r,s,0),Ao(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function iE(t,e,n,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=q_(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(uE(c))}r.sort(rE);for(let s=0;s<r.length;s++)n=sE(r[s],n);return n}function rE(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function sE(t,e){const n=aE(t,e);if(!n)return e;const i=eS(n,t);return os(i,i.next),os(n,n.next)}function aE(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,a;if(ca(t,n))return n;do{if(ca(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>s&&(s=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let f=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&J_(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const u=Math.abs(r-n.y)/(i-n.x);Ro(n,t)&&(u<f||u===f&&(n.x>a.x||n.x===a.x&&oE(a,n)))&&(a=n,f=u)}n=n.next}while(n!==o);return a}function oE(t,e){return Dt(t.prev,t,e.prev)<0&&Dt(e.next,t,t.next)<0}function lE(t,e,n,i){let r=t;do r.z===0&&(r.z=mh(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,cE(r)}function cE(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function mh(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function uE(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function J_(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Fa(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&J_(t,e,n,i,r,s,a,o)}function dE(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!fE(t,e)&&(Ro(t,e)&&Ro(e,t)&&hE(t,e)&&(Dt(t.prev,t,e.prev)||Dt(t,e.prev,e))||ca(t,e)&&Dt(t.prev,t,t.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ca(t,e){return t.x===e.x&&t.y===e.y}function Q_(t,e,n,i){const r=Nl(Dt(t,e,n)),s=Nl(Dt(t,e,i)),a=Nl(Dt(n,i,t)),o=Nl(Dt(n,i,e));return!!(r!==s&&a!==o||r===0&&Pl(t,n,e)||s===0&&Pl(t,i,e)||a===0&&Pl(n,t,i)||o===0&&Pl(n,e,i))}function Pl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Nl(t){return t>0?1:t<0?-1:0}function fE(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Q_(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Ro(t,e){return Dt(t.prev,t,t.next)<0?Dt(t,e,t.next)>=0&&Dt(t,t.prev,e)>=0:Dt(t,e,t.prev)<0||Dt(t,t.next,e)<0}function hE(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function eS(t,e){const n=gh(t.i,t.x,t.y),i=gh(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function n0(t,e,n,i){const r=gh(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Co(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function gh(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pE(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}class mE{static triangulate(e,n,i=2){return Jw(e,n,i)}}class Ip{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Ip.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];i0(e),r0(i,e);let a=e.length;n.forEach(i0);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,r0(i,n[l]);const o=mE.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function i0(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function r0(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class ou extends sn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,u=e/o,d=n/l,h=[],m=[],x=[],g=[];for(let p=0;p<f;p++){const v=p*d-a;for(let S=0;S<c;S++){const w=S*u-s;m.push(w,-v,0),x.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const S=v+c*p,w=v+c*(p+1),b=v+1+c*(p+1),E=v+1+c*p;h.push(S,w,E),h.push(w,b,E)}this.setIndex(h),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ou(e.width,e.height,e.widthSegments,e.heightSegments)}}class lu extends sn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const f=[],u=new Y,d=new Y,h=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){const v=[],S=p/i,w=a+S*o,b=e*Math.cos(w),E=Math.sqrt(e*e-b*b);let _=0;p===0&&a===0?_=.5/n:p===i&&l===Math.PI&&(_=-.5/n);for(let M=0;M<=n;M++){const N=M/n,T=r+N*s;u.x=-E*Math.cos(T),u.y=b,u.z=E*Math.sin(T),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(N+_,1-S),v.push(c++)}f.push(v)}for(let p=0;p<i;p++)for(let v=0;v<n;v++){const S=f[p][v+1],w=f[p][v],b=f[p+1][v],E=f[p+1][v+1];(p!==0||a>0)&&h.push(S,w,E),(p!==i-1||l<Math.PI)&&h.push(w,b,E)}this.setIndex(h),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class kp extends sn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],f=[],u=[],d=new Y,h=new Y,m=new Y;for(let x=0;x<=i;x++){const g=a+x/i*o;for(let p=0;p<=r;p++){const v=p/r*s;h.x=(e+n*Math.cos(g))*Math.cos(v),h.y=(e+n*Math.cos(g))*Math.sin(v),h.z=n*Math.sin(g),c.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(h,d).normalize(),f.push(m.x,m.y,m.z),u.push(p/r),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=r;g++){const p=(r+1)*x+g-1,v=(r+1)*(x-1)+g-1,S=(r+1)*(x-1)+g,w=(r+1)*x+g;l.push(p,v,w),l.push(v,S,w)}this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ua(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(s0(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(s0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function mn(t){const e={};for(let n=0;n<t.length;n++){const i=ua(t[n]);for(const r in i)e[r]=i[r]}return e}function s0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function gE(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function tS(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const xE={clone:ua,merge:mn};var vE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_E=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ls extends Ho{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vE,this.fragmentShader=_E,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=gE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[i].value=new At().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(r.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class SE extends ls{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ki extends Ho{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yE extends Ho{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ME extends Ho{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const a0={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(o0(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!o0(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function o0(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class wE{constructor(e,n,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){const u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=c.length;u<d;u+=2){const h=c[u],m=c[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const EE=new wE;class Up{constructor(e){this.manager=e!==void 0?e:EE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Up.DEFAULT_MATERIAL_NAME="__DEFAULT";const ki={};class bE extends Error{constructor(e,n){super(e),this.response=n}}class TE extends Up{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=a0.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{n&&n(s),this.manager.itemEnd(e)},0);return}if(ki[e]!==void 0){ki[e].push({onLoad:n,onProgress:i,onError:r});return}ki[e]=[],ki[e].push({onLoad:n,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const f=ki[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=d?parseInt(d):0,m=h!==0;let x=0;const g=new ReadableStream({start(p){v();function v(){u.read().then(({done:S,value:w})=>{if(S)p.close();else{x+=w.byteLength;const b=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:h});for(let E=0,_=f.length;E<_;E++){const M=f[E];M.onProgress&&M.onProgress(b)}p.enqueue(w),v()}},S=>{p.error(S)})}}});return new Response(g)}else throw new bE(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(d);return c.arrayBuffer().then(m=>h.decode(m))}}}).then(c=>{a0.add(`file:${e}`,c);const f=ki[e];delete ki[e];for(let u=0,d=f.length;u<d;u++){const h=f[u];h.onLoad&&h.onLoad(c)}}).catch(c=>{const f=ki[e];if(f===void 0)throw this.manager.itemError(e),c;delete ki[e];for(let u=0,d=f.length;u<d;u++){const h=f[u];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class nS extends Hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class iS extends nS{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const hd=new yt,l0=new Y,c0=new Y;class AE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new To,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;l0.setFromMatrixPosition(e.matrixWorld),n.position.copy(l0),c0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(c0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){hd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(hd,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===bo||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(hd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Dl=new Y,Ll=new Rr,xi=new Y;class rS extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dl,Ll,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Ll,xi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){const r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Dl,Ll,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Ll,xi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const ar=new Y,u0=new Ve,d0=new Ve;class $n extends rS{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=hh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(rc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hh*2*Math.atan(Math.tan(rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ar.x,ar.y).multiplyScalar(-e/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ar.x,ar.y).multiplyScalar(-e/ar.z)}getViewSize(e,n){return this.getViewBounds(e,u0,d0),n.subVectors(d0,u0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(rc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class sS extends rS{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class RE extends AE{constructor(){super(new sS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xh extends nS{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new RE}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Es=-90,bs=1;class Fp extends Hn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $n(Es,bs,e,n);r.layers=this.layers,this.add(r);const s=new $n(Es,bs,e,n);s.layers=this.layers,this.add(s);const a=new $n(Es,bs,e,n);a.layers=this.layers,this.add(a);const o=new $n(Es,bs,e,n);o.layers=this.layers,this.add(o);const l=new $n(Es,bs,e,n);l.layers=this.layers,this.add(l);const c=new $n(Es,bs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(u,d,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class CE extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class PE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Xe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}class f0{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=rt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(rt(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class NE extends Lr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function h0(t,e,n,i){const r=DE(i);switch(n){case L_:return t*e;case Tp:return t*e/r.components*r.byteLength;case Ap:return t*e/r.components*r.byteLength;case as:return t*e*2/r.components*r.byteLength;case Rp:return t*e*2/r.components*r.byteLength;case I_:return t*e*3/r.components*r.byteLength;case wi:return t*e*4/r.components*r.byteLength;case Cp:return t*e*4/r.components*r.byteLength;case ec:case tc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case nc:case ic:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ff:case Bf:return Math.max(t,16)*Math.max(e,8)/4;case Uf:case Of:return Math.max(t,8)*Math.max(e,8)/2;case zf:case Hf:case Vf:case Wf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Gf:case Uc:case jf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Kf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case $f:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Yf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Zf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case qf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Jf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Qf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case nh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case ih:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case rh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case sh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case ah:case oh:case lh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case ch:case uh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Fc:case dh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function DE(t){switch(t){case Fn:case C_:return{byteLength:1,components:1};case Eo:case P_:case Ci:return{byteLength:2,components:1};case Ep:case bp:return{byteLength:2,components:4};case Ri:case wp:case Yn:return{byteLength:4,components:1};case N_:case D_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mp}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function aS(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function LE(t){const e=new WeakMap;function n(l,c){const f=l.array,u=l.usage,d=f.byteLength,h=t.createBuffer();t.bindBuffer(c,h),t.bufferData(c,f,u),l.onUploadCallback();let m;if(f instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=t.HALF_FLOAT;else if(f instanceof Uint16Array)m=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=t.SHORT;else if(f instanceof Uint32Array)m=t.UNSIGNED_INT;else if(f instanceof Int32Array)m=t.INT;else if(f instanceof Int8Array)m=t.BYTE;else if(f instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:h,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,f){const u=c.array,d=c.updateRanges;if(t.bindBuffer(f,l),d.length===0)t.bufferSubData(f,0,u);else{d.sort(r);let h=0;for(let m=1;m<d.length;m++){const x=d[h],g=d[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++h,d[h]=g)}d.length=h+1;for(let m=0,x=d.length;m<x;m++){const g=d[m];t.bufferSubData(f,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const f=e.get(l);if(f===void 0)e.set(l,n(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:s,remove:a,update:o}}var IE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kE=`#ifdef USE_ALPHAHASH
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
#endif`,UE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,BE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zE=`#ifdef USE_AOMAP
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
#endif`,HE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,GE=`#ifdef USE_BATCHING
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
#endif`,VE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,KE=`#ifdef USE_IRIDESCENCE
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
#endif`,$E=`#ifdef USE_BUMPMAP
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
#endif`,YE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ZE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,JE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,QE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ib=`#define PI 3.141592653589793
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
} // validated`,rb=`vec3 transformedNormal = objectNormal;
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
#endif`,sb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ab=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ob=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cb="gl_FragColor = linearToOutputTexel( gl_FragColor );",ub=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,db=`#ifdef USE_ENVMAP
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
#endif`,fb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hb=`#ifdef USE_ENVMAP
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
#endif`,pb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mb=`#ifdef USE_ENVMAP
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
#endif`,gb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_b=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sb=`#ifdef USE_GRADIENTMAP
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
}`,yb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bb=`#ifdef USE_ANISOTROPY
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
#endif`,Tb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ab=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pb=`PhysicalMaterial material;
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
#endif`,Nb=`uniform sampler2D dfgLUT;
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
}`,Db=`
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
#endif`,Lb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ib=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ub=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ob=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vb=`#if defined( USE_POINTS_UV )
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
#endif`,Wb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kb=`#if defined( USE_MORPHCOLORS )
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
#endif`,$b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yb=`#ifdef USE_MORPHTARGETS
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
#endif`,Zb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nT=`#ifdef USE_NORMALMAP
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
#endif`,iT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vT=`float getShadowMask() {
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
}`,_T=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ST=`#ifdef USE_SKINNING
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
#endif`,yT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,MT=`#ifdef USE_SKINNING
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
#endif`,wT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ET=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AT=`#ifdef USE_TRANSMISSION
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
#endif`,RT=`#ifdef USE_TRANSMISSION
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
#endif`,CT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const LT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IT=`uniform sampler2D t2D;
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
}`,kT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UT=`uniform float backgroundBlurriness;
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
}`,FT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BT=`#include <common>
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
}`,zT=`#if DEPTH_PACKING == 3200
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
}`,HT=`#define DISTANCE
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
}`,GT=`#define DISTANCE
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
}`,VT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jT=`uniform float scale;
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
}`,XT=`uniform vec3 diffuse;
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
}`,KT=`#include <common>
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
}`,$T=`uniform vec3 diffuse;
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
}`,YT=`#define LAMBERT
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
}`,ZT=`#define LAMBERT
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
}`,qT=`#define MATCAP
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
}`,JT=`#define MATCAP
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
}`,QT=`#define NORMAL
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
}`,e2=`#define NORMAL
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
}`,t2=`#define PHONG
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
}`,n2=`#define PHONG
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
}`,i2=`#define STANDARD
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
}`,r2=`#define STANDARD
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
}`,s2=`#define TOON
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
}`,a2=`#define TOON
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
}`,o2=`uniform float size;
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
}`,l2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,u2=`uniform vec3 color;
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
}`,d2=`uniform float rotation;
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
}`,f2=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:IE,alphahash_pars_fragment:kE,alphamap_fragment:UE,alphamap_pars_fragment:FE,alphatest_fragment:OE,alphatest_pars_fragment:BE,aomap_fragment:zE,aomap_pars_fragment:HE,batching_pars_vertex:GE,batching_vertex:VE,begin_vertex:WE,beginnormal_vertex:jE,bsdfs:XE,iridescence_fragment:KE,bumpmap_pars_fragment:$E,clipping_planes_fragment:YE,clipping_planes_pars_fragment:ZE,clipping_planes_pars_vertex:qE,clipping_planes_vertex:JE,color_fragment:QE,color_pars_fragment:eb,color_pars_vertex:tb,color_vertex:nb,common:ib,defaultnormal_vertex:rb,displacementmap_pars_vertex:sb,displacementmap_vertex:ab,emissivemap_fragment:ob,emissivemap_pars_fragment:lb,colorspace_fragment:cb,colorspace_pars_fragment:ub,envmap_fragment:db,envmap_common_pars_fragment:fb,envmap_pars_fragment:hb,envmap_pars_vertex:pb,envmap_physical_pars_fragment:bb,envmap_vertex:mb,fog_vertex:gb,fog_pars_vertex:xb,fog_fragment:vb,fog_pars_fragment:_b,gradientmap_pars_fragment:Sb,lightmap_pars_fragment:yb,lights_lambert_fragment:Mb,lights_lambert_pars_fragment:wb,lights_pars_begin:Eb,lights_toon_fragment:Tb,lights_toon_pars_fragment:Ab,lights_phong_fragment:Rb,lights_phong_pars_fragment:Cb,lights_physical_fragment:Pb,lights_physical_pars_fragment:Nb,lights_fragment_begin:Db,lights_fragment_maps:Lb,lights_fragment_end:Ib,lightprobes_pars_fragment:kb,logdepthbuf_fragment:Ub,logdepthbuf_pars_fragment:Fb,logdepthbuf_pars_vertex:Ob,logdepthbuf_vertex:Bb,map_fragment:zb,map_pars_fragment:Hb,map_particle_fragment:Gb,map_particle_pars_fragment:Vb,metalnessmap_fragment:Wb,metalnessmap_pars_fragment:jb,morphinstance_vertex:Xb,morphcolor_vertex:Kb,morphnormal_vertex:$b,morphtarget_pars_vertex:Yb,morphtarget_vertex:Zb,normal_fragment_begin:qb,normal_fragment_maps:Jb,normal_pars_fragment:Qb,normal_pars_vertex:eT,normal_vertex:tT,normalmap_pars_fragment:nT,clearcoat_normal_fragment_begin:iT,clearcoat_normal_fragment_maps:rT,clearcoat_pars_fragment:sT,iridescence_pars_fragment:aT,opaque_fragment:oT,packing:lT,premultiplied_alpha_fragment:cT,project_vertex:uT,dithering_fragment:dT,dithering_pars_fragment:fT,roughnessmap_fragment:hT,roughnessmap_pars_fragment:pT,shadowmap_pars_fragment:mT,shadowmap_pars_vertex:gT,shadowmap_vertex:xT,shadowmask_pars_fragment:vT,skinbase_vertex:_T,skinning_pars_vertex:ST,skinning_vertex:yT,skinnormal_vertex:MT,specularmap_fragment:wT,specularmap_pars_fragment:ET,tonemapping_fragment:bT,tonemapping_pars_fragment:TT,transmission_fragment:AT,transmission_pars_fragment:RT,uv_pars_fragment:CT,uv_pars_vertex:PT,uv_vertex:NT,worldpos_vertex:DT,background_vert:LT,background_frag:IT,backgroundCube_vert:kT,backgroundCube_frag:UT,cube_vert:FT,cube_frag:OT,depth_vert:BT,depth_frag:zT,distance_vert:HT,distance_frag:GT,equirect_vert:VT,equirect_frag:WT,linedashed_vert:jT,linedashed_frag:XT,meshbasic_vert:KT,meshbasic_frag:$T,meshlambert_vert:YT,meshlambert_frag:ZT,meshmatcap_vert:qT,meshmatcap_frag:JT,meshnormal_vert:QT,meshnormal_frag:e2,meshphong_vert:t2,meshphong_frag:n2,meshphysical_vert:i2,meshphysical_frag:r2,meshtoon_vert:s2,meshtoon_frag:a2,points_vert:o2,points_frag:l2,shadow_vert:c2,shadow_frag:u2,sprite_vert:d2,sprite_frag:f2};class Op extends Ai{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $_(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gn(5,5,5),s=new ls({name:"CubemapFromEquirect",uniforms:ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Zs});s.uniforms.tEquirect.value=n;const a=new St(r,s),o=n.minFilter;return n.minFilter===aa&&(n.minFilter=Cn),new Fp(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}class oS{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new Fp(1,10,null),this._boxMesh=new St(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===Ar||e.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=m0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=p0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Hc(t,e,n){return new Op(t,{minFilter:aa,generateMipmaps:e,type:Ci,colorSpace:Oc,depthBuffer:n})}function pa(t,e,n){return new ls({name:t,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:n,side:Ln,blending:Zs,depthTest:!1,depthWrite:!1})}function p0(t){return pa(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function m0(t){return pa(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const h2=256,g0=256,p2=512;class m2{constructor(e){this._cubeMapGenerator=new oS(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){const r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(ph(6/s),16),h2),o=Math.min(2*a,g0),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Hc(a,!1,!1),i.texture.minFilter=Cn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=g2());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const n=e.image,r=e.mapping===Ar||e.mapping===ss?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(ph(r),g0),p2);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function g2(){return pa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ce={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Si={basic:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:mn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:mn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new tt(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:mn([Ce.points,Ce.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:mn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:mn([Ce.common,Ce.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:mn([Ce.sprite,Ce.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:mn([Ce.common,Ce.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:mn([Ce.lights,Ce.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Si.physical={uniforms:mn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Il={r:0,b:0,g:0},x2=new yt,lS=new Ke;lS.set(-1,0,0,0,1,0,0,0,1);function v2(t,e,n,i,r,s){const a=new tt(0);let o=r===!0?0:1,l,c,f=null,u=0,d=null,h=new WeakMap,m=null;function x(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){const _=E.mapping;(_===Ar||_===ss||_===Jl||_===Ql)&&b.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(b):E=e.get(E)}return E}function g(b){const E=b.background;let _=h.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},h.set(b,_));const M=b.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==M){const N=E.image;if(!(N&&(E.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;m===null&&(m=new m2(t)),_.renderTarget=m.fromTexture(E,M,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function p(b){let E=!1;const _=x(b);_===null?S(a,o):_&&_.isColor&&(S(_,1),E=!0);const M=t.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(b,E){const _=x(E);_&&_.isCubeTexture?(c===void 0&&(c=new St(new Gn(1,1,1),new ls({name:"BackgroundCubeMaterial",uniforms:ua(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,N,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x2.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lS),c.material.toneMapped=ct.getTransfer(_.colorSpace)!==xt,(f!==_||u!==_.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=t.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new St(new ou(2,2),new ls({name:"BackgroundMaterial",uniforms:ua(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ct.getTransfer(_.colorSpace)!==xt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,f=_,u=_.version,d=t.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,E){b.getRGB(Il,tS(t)),n.buffers.color.setClear(Il.r,Il.g,Il.b,E,s)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),o=E,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,S(a,o)},render:p,addToRenderList:v,dispose:w}}function _2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(C,R,D,U,O){let H=!1;const G=u(C,U,D,R);s!==G&&(s=G,c(s.object)),H=h(C,U,D,O),H&&m(C,U,D,O),O!==null&&e.update(O,t.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,w(C,R,D,U),O!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return t.createVertexArray()}function c(C){return t.bindVertexArray(C)}function f(C){return t.deleteVertexArray(C)}function u(C,R,D,U){const O=U.wireframe===!0;let H=i[R.id];H===void 0&&(H={},i[R.id]=H);const G=C.isInstancedMesh===!0?C.id:0;let B=H[G];B===void 0&&(B={},H[G]=B);let k=B[D.id];k===void 0&&(k={},B[D.id]=k);let X=k[O];return X===void 0&&(X=d(l()),k[O]=X),X}function d(C){const R=[],D=[],U=[];for(let O=0;O<n;O++)R[O]=0,D[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:U,object:C,attributes:{},index:null}}function h(C,R,D,U){const O=s.attributes,H=R.attributes;let G=0;const B=D.getAttributes();for(const k in B)if(B[k].location>=0){const V=O[k];let J=H[k];if(J===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),V===void 0||V.attribute!==J||J&&V.data!==J.data)return!0;G++}return s.attributesNum!==G||s.index!==U}function m(C,R,D,U){const O={},H=R.attributes;let G=0;const B=D.getAttributes();for(const k in B)if(B[k].location>=0){let V=H[k];V===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(V=C.instanceColor));const J={};J.attribute=V,V&&V.data&&(J.data=V.data),O[k]=J,G++}s.attributes=O,s.attributesNum=G,s.index=U}function x(){const C=s.newAttributes;for(let R=0,D=C.length;R<D;R++)C[R]=0}function g(C){p(C,0)}function p(C,R){const D=s.newAttributes,U=s.enabledAttributes,O=s.attributeDivisors;D[C]=1,U[C]===0&&(t.enableVertexAttribArray(C),U[C]=1),O[C]!==R&&(t.vertexAttribDivisor(C,R),O[C]=R)}function v(){const C=s.newAttributes,R=s.enabledAttributes;for(let D=0,U=R.length;D<U;D++)R[D]!==C[D]&&(t.disableVertexAttribArray(D),R[D]=0)}function S(C,R,D,U,O,H,G){G===!0?t.vertexAttribIPointer(C,R,D,O,H):t.vertexAttribPointer(C,R,D,U,O,H)}function w(C,R,D,U){x();const O=U.attributes,H=D.getAttributes(),G=R.defaultAttributeValues;for(const B in H){const k=H[B];if(k.location>=0){let X=O[B];if(X===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){const V=X.normalized,J=X.itemSize,q=e.get(X);if(q===void 0)continue;const K=q.buffer,re=q.type,ie=q.bytesPerElement,oe=re===t.INT||re===t.UNSIGNED_INT||X.gpuType===wp;if(X.isInterleavedBufferAttribute){const Q=X.data,pe=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,$e=X.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let Me=0;Me<k.locationSize;Me++)p(k.location+Me,Q.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Me=0;Me<k.locationSize;Me++)g(k.location+Me);t.bindBuffer(t.ARRAY_BUFFER,K);for(let Me=0;Me<k.locationSize;Me++)S(k.location+Me,J/k.locationSize,re,V,pe*ie,($e+J/k.locationSize*Me)*ie,oe)}else{if(X.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)p(k.location+Q,X.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Q=0;Q<k.locationSize;Q++)g(k.location+Q);t.bindBuffer(t.ARRAY_BUFFER,K);for(let Q=0;Q<k.locationSize;Q++)S(k.location+Q,J/k.locationSize,re,V,J*ie,J/k.locationSize*Q*ie,oe)}}else if(G!==void 0){const V=G[B];if(V!==void 0)switch(V.length){case 2:t.vertexAttrib2fv(k.location,V);break;case 3:t.vertexAttrib3fv(k.location,V);break;case 4:t.vertexAttrib4fv(k.location,V);break;default:t.vertexAttrib1fv(k.location,V)}}}}v()}function b(){N();for(const C in i){const R=i[C];for(const D in R){const U=R[D];for(const O in U){const H=U[O];for(const G in H)f(H[G].object),delete H[G];delete U[O]}}delete i[C]}}function E(C){if(i[C.id]===void 0)return;const R=i[C.id];for(const D in R){const U=R[D];for(const O in U){const H=U[O];for(const G in H)f(H[G].object),delete H[G];delete U[O]}}delete i[C.id]}function _(C){for(const R in i){const D=i[R];for(const U in D){const O=D[U];if(O[C.id]===void 0)continue;const H=O[C.id];for(const G in H)f(H[G].object),delete H[G];delete O[C.id]}}}function M(C){for(const R in i){const D=i[R],U=C.isInstancedMesh===!0?C.id:0,O=D[U];if(O!==void 0){for(const H in O){const G=O[H];for(const B in G)f(G[B].object),delete G[B];delete O[H]}delete D[U],Object.keys(D).length===0&&delete i[R]}}}function N(){T(),a=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function S2(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,f){f!==0&&(t.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let d=0;for(let h=0;h<f;h++)d+=c[h];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function y2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==wi&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Fn&&_!==Yn&&!M&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const f=l(c);f!==c&&(Xe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:w,maxSamples:b,samples:E}}function M2(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Oi,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const h=u.length!==0||d||i!==0||r;return r=d,i=u.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=f(u,d,0)},this.setState=function(u,d,h){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=t.get(u);if(!r||m===null||m.length===0||s&&!g)s?f(null):c();else{const v=s?0:i,S=v*4;let w=p.clippingState||null;l.value=w,w=f(m,d,S,h);for(let b=0;b!==S;++b)w[b]=n[b];p.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,h,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=h+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,w=h;S!==x;++S,w+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}const x0=256,w2=3,E2=20,cS=256,uS=16,b2=3,T2=new Y,A2=new tt;class Gc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oS(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=T2}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(A2));const g=new Fp(i,r,f);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=m,e.background=x,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(x0,ph(e))}_fromTexture(e,n){e.mapping===Ar||e.mapping===ss?this._setSize(e.image.length===0?x0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Hc(e,!1,!1),i=Math.log2(e)-w2;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hc(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R2(),this._integrationMaterial=C2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/uS);for(let a=0;a<=i;a++){const o=Gc.lodToRoughness(a,i);if(a>i-b2)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(cS*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=P2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function R2(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cS}u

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
	`)}function C2(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uS}},`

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
	`)}function P2(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E2}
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
	`)}function N2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,h=!1){return d==null?null:h?a(d):s(d)}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Jl||h===Ql)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const x=new Op(m.height);return x.fromEquirectangularTexture(t,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,m=h===Jl||h===Ql,x=h===Ar||h===ss;if(m||x){let g=n.get(d);const p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Gc(t)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{const v=d.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Gc(t)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,h){return h===Jl?d.mapping=Ar:h===Ql&&(d.mapping=ss),d}function l(d){let h=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&h++;return h===m}function c(d){const h=d.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function f(d){const h=d.target;h.removeEventListener("dispose",f);const m=n.get(h);m!==void 0&&(n.delete(h),m.dispose())}function u(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function D2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Vi("WebGLRenderer: "+i+" extension not supported."),r}}}function L2(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function c(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function f(m){const x=m.attributes;for(const g in x)e.update(x[g],t.ARRAY_BUFFER)}function u(m){const x=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const v=x!==null?x.count:g.count-1,S=g.count>=65535?W_:V_,w=new S(Math.ceil(v/3)*6,1),b=w.array;if(x!==null){const _=x.array;p=x.version;for(let M=0,N=0;M<v;M+=3){const T=_[M+0],C=_[M+1],R=_[M+2];b[N++]=T,b[N++]=C,b[N++]=C,b[N++]=R,b[N++]=R,b[N++]=T}}else{p=g.version;for(let _=0,M=0;_<v;_+=3){const N=_+0,T=_+1,C=_+2;b[M++]=N,b[M++]=T,b[M++]=T,b[M++]=C,b[M++]=C,b[M++]=N}}w.version=p;const E=s.get(m);E&&e.remove(E),s.set(m,w)}function d(m){const x=s.get(m);if(x){const g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return s.get(m)}function h(){for(const m in r){const x=r[m].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:d,dispose:h}}function I2(t,e,n){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){t.drawElements(i,d,s,u*a),n.update(d,i,1)}function c(u,d,h){h!==0&&(t.drawElementsInstanced(i,d,s,u*a,h),n.update(d,i,h))}function f(u,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,h);let x=0;for(let g=0;g<h;g++)x+=d[g];n.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function k2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function U2(t,e,n){const i=new WeakMap,r=new At;function s(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let N=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();const h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let S=0;h===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let w=o.attributes.position.count*S,b=1;w>e.maxTextureSize&&(b=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const E=new Float32Array(w*b*4*u),_=new B_(E,w,b,u);_.type=Yn,_.needsUpdate=!0;const M=S*4;for(let T=0;T<u;T++){const C=g[T],R=p[T],D=v[T],U=w*b*4*T;for(let O=0;O<C.count;O++){const H=O*M;h===!0&&(r.fromBufferAttribute(C,O),E[U+H+0]=r.x,E[U+H+1]=r.y,E[U+H+2]=r.z,E[U+H+3]=0),m===!0&&(r.fromBufferAttribute(R,O),E[U+H+4]=r.x,E[U+H+5]=r.y,E[U+H+6]=r.z,E[U+H+7]=0),x===!0&&(r.fromBufferAttribute(D,O),E[U+H+8]=r.x,E[U+H+9]=r.y,E[U+H+10]=r.z,E[U+H+11]=D.itemSize===4?r.w:1)}}d={count:u,texture:_,size:new Ve(w,b)},i.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];const m=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function F2(t,e,n,i,r){let s=new WeakMap;function a(c){const f=r.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==f&&(e.update(d),s.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==f&&(h.update(),s.set(h,f))}return d}function o(){s=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:a,dispose:o}}const O2={[y_]:"LINEAR_TONE_MAPPING",[M_]:"REINHARD_TONE_MAPPING",[w_]:"CINEON_TONE_MAPPING",[E_]:"ACES_FILMIC_TONE_MAPPING",[T_]:"AGX_TONE_MAPPING",[A_]:"NEUTRAL_TONE_MAPPING",[b_]:"CUSTOM_TONE_MAPPING"};function B2(t,e,n,i,r,s){const a=new Ai(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const f=new sn;f.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new zt([0,2,0,0,2,0],2));const u=new SE({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new St(f,u),h=new sS(-1,1,1,-1,0,1);let m=null,x=null,g=!1,p,v=null,S=[],w=!1,b=performance.now();this.setSize=function(E,_){a.setSize(E,_),o!==null&&o.setSize(E,_),l!==null&&l.setSize(E,_);for(let M=0;M<S.length;M++){const N=S[M];N.setSize&&N.setSize(E,_)}},this.setEffects=function(E){S=E,w=S.length>0&&S[0].isRenderPass===!0;const _=a.width,M=a.height;S.length>0&&o===null&&(o=new Ai(_,M,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(_,M,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));const N=r===!0&&S.some(T=>T.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new la(_,M),s===!0&&(c.format=Bi,c.type=oa)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let T=0;T<S.length;T++){const C=S[T];C.setSize&&C.setSize(_,M),N&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,_){if(g||E.toneMapping===ji&&S.length===0)return!1;if(v=_,_!==null){const M=_.width,N=_.height;(a.width!==M||a.height!==N)&&this.setSize(M,N)}return w===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=ji,!0},this.hasRenderPass=function(){return w},this.end=function(E){E.toneMapping=p,g=!0;const _=performance.now(),M=(_-b)/1e3;b=_;let N=a,T=o;for(let C=0;C<S.length;C++){const R=S[C];R.enabled!==!1&&(R.render(E,T,N,M),R.needsSwap!==!1&&(N=T,T=T===o?l:o))}if(m!==E.outputColorSpace||x!==E.toneMapping){m=E.outputColorSpace,x=E.toneMapping,u.defines={},ct.getTransfer(m)===xt&&(u.defines.SRGB_TRANSFER="");const C=O2[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,E.setRenderTarget(v),E.render(d,h),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}const dS=new _n,fS=new la(1,1),hS=new Y_(1),pS=new B_,mS=new Lw,gS=new $_,v0=[],_0=[],S0=new Float32Array(16),y0=new Float32Array(9),M0=new Float32Array(4);function ma(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=v0[r];if(s===void 0&&(s=new Float32Array(r),v0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function $t(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Yt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function cu(t,e){let n=_0[e];n===void 0&&(n=new Int32Array(e),_0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function z2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function H2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2fv(this.addr,e),Yt(n,e)}}function G2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if($t(n,e))return;t.uniform3fv(this.addr,e),Yt(n,e)}}function V2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4fv(this.addr,e),Yt(n,e)}}function W2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Yt(n,e)}else{if($t(n,i))return;M0.set(i),t.uniformMatrix2fv(this.addr,!1,M0),Yt(n,i)}}function j2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Yt(n,e)}else{if($t(n,i))return;y0.set(i),t.uniformMatrix3fv(this.addr,!1,y0),Yt(n,i)}}function X2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Yt(n,e)}else{if($t(n,i))return;S0.set(i),t.uniformMatrix4fv(this.addr,!1,S0),Yt(n,i)}}function K2(t,e){const n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function $2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2iv(this.addr,e),Yt(n,e)}}function Y2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3iv(this.addr,e),Yt(n,e)}}function Z2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4iv(this.addr,e),Yt(n,e)}}function q2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function J2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2uiv(this.addr,e),Yt(n,e)}}function Q2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3uiv(this.addr,e),Yt(n,e)}}function eA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4uiv(this.addr,e),Yt(n,e)}}function uu(t){return t.version===0&&(t.compareFunction=F_,t.needsUpdate=!0),t}function tA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=uu(fS):s=dS,n.setTexture2D(e||s,r)}function nA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||mS,r)}function iA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=uu(hS):s=gS,n.setTextureCube(e||s,r)}function rA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||pS,r)}function sA(t){switch(t){case 5126:return z2;case 35664:return H2;case 35665:return G2;case 35666:return V2;case 35674:return W2;case 35675:return j2;case 35676:return X2;case 5124:case 35670:return K2;case 35667:case 35671:return $2;case 35668:case 35672:return Y2;case 35669:case 35673:return Z2;case 5125:return q2;case 36294:return J2;case 36295:return Q2;case 36296:return eA;case 35678:case 36198:case 36298:case 36306:case 35682:return tA;case 35679:case 36299:case 36307:return nA;case 35680:case 36300:case 36308:case 36293:return iA;case 36289:case 36303:case 36311:case 36292:return rA}}function aA(t,e){t.uniform1fv(this.addr,e)}function oA(t,e){const n=ma(e,this.size,2);t.uniform2fv(this.addr,n)}function lA(t,e){const n=ma(e,this.size,3);t.uniform3fv(this.addr,n)}function cA(t,e){const n=ma(e,this.size,4);t.uniform4fv(this.addr,n)}function uA(t,e){const n=ma(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function dA(t,e){const n=ma(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function fA(t,e){const n=ma(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function hA(t,e){t.uniform1iv(this.addr,e)}function pA(t,e){t.uniform2iv(this.addr,e)}function mA(t,e){t.uniform3iv(this.addr,e)}function gA(t,e){t.uniform4iv(this.addr,e)}function xA(t,e){t.uniform1uiv(this.addr,e)}function vA(t,e){t.uniform2uiv(this.addr,e)}function _A(t,e){t.uniform3uiv(this.addr,e)}function SA(t,e){t.uniform4uiv(this.addr,e)}function yA(t,e,n){const i=this.cache,r=e.length,s=cu(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=uu(fS):a=dS;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function MA(t,e,n){const i=this.cache,r=e.length,s=cu(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||mS,s[a])}function wA(t,e,n){const i=this.cache,r=e.length,s=cu(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=uu(hS):a=gS;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function EA(t,e,n){const i=this.cache,r=e.length,s=cu(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||pS,s[a])}function bA(t){switch(t){case 5126:return aA;case 35664:return oA;case 35665:return lA;case 35666:return cA;case 35674:return uA;case 35675:return dA;case 35676:return fA;case 5124:case 35670:return hA;case 35667:case 35671:return pA;case 35668:case 35672:return mA;case 35669:case 35673:return gA;case 5125:return xA;case 36294:return vA;case 36295:return _A;case 36296:return SA;case 35678:case 36198:case 36298:case 36306:case 35682:return yA;case 35679:case 36299:case 36307:return MA;case 35680:case 36300:case 36308:case 36293:return wA;case 36289:case 36303:case 36311:case 36292:return EA}}class TA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=sA(n.type)}}class AA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=bA(n.type)}}class RA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const pd=/(\w+)(\])?(\[|\.)?/g;function w0(t,e){t.seq.push(e),t.map[e.id]=e}function CA(t,e,n){const i=t.name,r=i.length;for(pd.lastIndex=0;;){const s=pd.exec(i),a=pd.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){w0(n,c===void 0?new TA(o,t,e):new AA(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new RA(o),w0(n,u)),n=u}}}class sc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);CA(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function E0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const PA=37297;let NA=0;function DA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const b0=new Ke;function LA(t){ct._getMatrix(b0,ct.workingColorSpace,t);const e=`mat3( ${b0.elements.map(n=>n.toFixed(4))} )`;switch(ct.getTransfer(t)){case Bc:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function T0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+DA(t.getShaderSource(e),o)}else return s}function IA(t,e){const n=LA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const kA={[y_]:"Linear",[M_]:"Reinhard",[w_]:"Cineon",[E_]:"ACESFilmic",[T_]:"AgX",[A_]:"Neutral",[b_]:"Custom"};function UA(t,e){const n=kA[e];return n===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const kl=new Y;function FA(){ct.getLuminanceCoefficients(kl);const t=kl.x.toFixed(4),e=kl.y.toFixed(4),n=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function BA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function zA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Oa(t){return t!==""}function A0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function R0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const HA=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(t){return t.replace(HA,GA)}function GA(t,e){const n=Je[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vh(n)}const VA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(t){return t.replace(VA,WA)}function WA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function P0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const jA={[ql]:"SHADOWMAP_TYPE_PCF",[Ua]:"SHADOWMAP_TYPE_VSM"};function XA(t){return jA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const KA={[ss]:"ENVMAP_MODE_REFRACTION"};function $A(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":KA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const YA={[S_]:"ENVMAP_BLENDING_MULTIPLY",[lw]:"ENVMAP_BLENDING_MIX",[cw]:"ENVMAP_BLENDING_ADD"};function ZA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":YA[t.combine]||"ENVMAP_BLENDING_NONE"}function qA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=XA(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=$A(n),u=ZA(n),d=OA(n),h=BA(s),m=r.createProgram();let x,g,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(Oa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(Oa).join(`
`),g.length>0&&(g+=`
`)):(x=[P0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),g=[P0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ji?"#define TONE_MAPPING":"",n.toneMapping!==ji?Je.tonemapping_pars_fragment:"",n.toneMapping!==ji?UA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,IA("linearToOutputTexel",n.outputColorSpace),FA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Oa).join(`
`)),a=vh(a),a=A0(a,n),a=R0(a,n),o=vh(o),o=A0(o,n),o=R0(o,n),a=C0(a),o=C0(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",n.glslVersion===Dg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Dg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=p+x+a,S=p+g+o,w=E0(r,r.VERTEX_SHADER,v),b=E0(r,r.FRAGMENT_SHADER,S);r.attachShader(m,w),r.attachShader(m,b),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(T){if(t.debug.checkShaderErrors){const C=r.getProgramInfoLog(m)||"",R=r.getShaderInfoLog(w)||"",D=r.getShaderInfoLog(b)||"",U=C.trim(),O=R.trim(),H=D.trim();let G=!0,B=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,w,b);else{const k=T0(r,w,"vertex"),X=T0(r,b,"fragment");mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+k+`
`+X)}else U!==""?Xe("WebGLProgram: Program Info Log:",U):(O===""||H==="")&&(B=!1);B&&(T.diagnostics={runnable:G,programLog:U,vertexShader:{log:O,prefix:x},fragmentShader:{log:H,prefix:g}})}r.deleteShader(w),r.deleteShader(b),_=new sc(r,m),M=zA(r,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(m,PA)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=NA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=b,this}let JA=0;class QA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new eR(e),n.set(e,i)),i}}class eR{constructor(e){this.id=JA++,this.code=e,this.usedTimes=0}}function tR(t){return t===as||t===Uc||t===Fc}function nR(t,e,n,i,r,s){const a=new z_,o=new QA,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,N,T,C,R){const D=T.fog,U=C.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||O,H),B=d[_.type];let k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&Xe("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));const X=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,V=X!==void 0?X.length:0;let J=0;U.morphAttributes.position!==void 0&&(J=1),U.morphAttributes.normal!==void 0&&(J=2),U.morphAttributes.color!==void 0&&(J=3);let q,K,re,ie;if(B){const Re=Si[B];q=Re.vertexShader,K=Re.fragmentShader}else{q=_.vertexShader,K=_.fragmentShader;const Re=o.getVertexShaderStage(_),qe=o.getFragmentShaderStage(_);o.update(_,Re,qe),re=Re.id,ie=qe.id}const oe=t.getRenderTarget(),Q=t.state.buffers.depth.getReversed(),pe=C.isInstancedMesh===!0,$e=C.isBatchedMesh===!0,Me=!!_.map,He=!!_.matcap,fe=!!G,ke=fe&&G.isPMREMTexture===!0,ge=!!_.aoMap,we=!!_.lightMap,nt=!!_.bumpMap&&_.wireframe===!1,Be=!!_.normalMap,et=!!_.displacementMap,ot=!!_.emissiveMap,ht=!!_.metalnessMap,_t=!!_.roughnessMap,ut=_.anisotropy>0,z=_.clearcoat>0,ee=_.diffuseRoughness>0,Fe=_.dispersion>0,Ye=_.retroreflectivity>0,ve=_.iridescence>0,lt=_.sheen>0,De=_.transmission>0,ze=ut&&!!_.anisotropyMap,I=z&&!!_.clearcoatMap,A=z&&!!_.clearcoatNormalMap,Z=z&&!!_.clearcoatRoughnessMap,le=ee&&!!_.diffuseRoughnessMap,$=ve&&!!_.iridescenceMap,ue=ve&&!!_.iridescenceThicknessMap,me=lt&&!!_.sheenColorMap,L=lt&&!!_.sheenRoughnessMap,W=!!_.specularMap,ce=!!_.specularColorMap,ye=!!_.specularIntensityMap,F=De&&!!_.transmissionMap,se=De&&!!_.thicknessMap,de=!!_.gradientMap,xe=!!_.alphaMap,Ee=_.alphaTest>0,Ae=!!_.alphaHash,We=!!_.extensions;let he=ji;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(he=t.toneMapping);const Ze=ke?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Oe={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:q,fragmentShader:K,defines:_.defines,customVertexShaderID:re,customFragmentShaderID:ie,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:$e,batchingColor:$e&&C._colorsTexture!==null,instancing:pe,instancingColor:pe&&C.instanceColor!==null,instancingMorph:pe&&C.morphTexture!==null,outputColorSpace:oe===null?t.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Me,matcap:He,envMap:fe,envMapMode:fe&&G.mapping,envMapPMREM:ke,envMapMaxLod:ke?Ze.length-1:null,envMapSize:ke?Ze[0].width:null,aoMap:ge,lightMap:we,bumpMap:nt,normalMap:Be,displacementMap:et,emissiveMap:ot,normalMapObjectSpace:Be&&_.normalMapType===fw,normalMapTangentSpace:Be&&_.normalMapType===fh,packedNormalMap:Be&&_.normalMapType===fh&&tR(_.normalMap.format),metalnessMap:ht,roughnessMap:_t,anisotropy:ut,anisotropyMap:ze,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:Z,diffuseRoughness:ee,diffuseRoughnessMap:le,dispersion:Fe,retroreflection:Ye,iridescence:ve,iridescenceMap:$,iridescenceThicknessMap:ue,sheen:lt,sheenColorMap:me,sheenRoughnessMap:L,specularMap:W,specularColorMap:ce,specularIntensityMap:ye,transmission:De,transmissionMap:F,thicknessMap:se,gradientMap:de,opaque:_.transparent===!1&&_.blending===qa&&_.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ee,alphaHash:Ae,combine:_.combine,mapUv:Me&&h(_.map.channel),aoMapUv:ge&&h(_.aoMap.channel),lightMapUv:we&&h(_.lightMap.channel),bumpMapUv:nt&&h(_.bumpMap.channel),normalMapUv:Be&&h(_.normalMap.channel),displacementMapUv:et&&h(_.displacementMap.channel),emissiveMapUv:ot&&h(_.emissiveMap.channel),metalnessMapUv:ht&&h(_.metalnessMap.channel),roughnessMapUv:_t&&h(_.roughnessMap.channel),anisotropyMapUv:ze&&h(_.anisotropyMap.channel),clearcoatMapUv:I&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:$&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:L&&h(_.sheenRoughnessMap.channel),specularMapUv:W&&h(_.specularMap.channel),specularColorMapUv:ce&&h(_.specularColorMap.channel),specularIntensityMapUv:ye&&h(_.specularIntensityMap.channel),transmissionMapUv:F&&h(_.transmissionMap.channel),thicknessMapUv:se&&h(_.thicknessMap.channel),alphaMapUv:xe&&h(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Be||ut),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Me||xe),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&Be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:J,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Re=>Re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:he,decodeVideoTexture:Me&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:ot&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Mi,flipSided:_.side===Ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:We&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&_.extensions.multiDraw===!0||$e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function x(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const N in _.defines)M.push(N),M.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(g(M,_),p(M,_)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const M=d[_.type];let N;if(M){const T=Si[M];N=xE.clone(T.uniforms)}else N=_.uniforms;return N}function S(_,M){let N=f.get(M);return N!==void 0?++N.usedTimes:(N=new qA(t,M,_,r),c.push(N),f.set(M,N)),N}function w(_){if(--_.usedTimes===0){const M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:E}}function iR(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function rR(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function N0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function D0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,m,x,g,p){let v=t[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:p},t[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=m,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=p),e++,v}function l(d,h,m,x,g,p,v){v.reversedDepth===!0&&(g=-g);const S=o(d,h,m,x,g,p);m.transmission>0?i.push(S):m.transparent===!0?r.push(S):n.push(S)}function c(d,h,m,x,g,p){const v=o(d,h,m,x,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):n.unshift(v)}function f(d,h){n.length>1&&n.sort(d||rR),i.length>1&&i.sort(h||N0),r.length>1&&r.sort(h||N0)}function u(){for(let d=e,h=t.length;d<h;d++){const m=t[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:f}}function sR(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new D0,t.set(i,[a])):r>=s.length?(a=new D0,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function aR(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new Y,color:new tt};break;case"SpotLight":n={position:new Y,direction:new Y,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new tt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":n={color:new tt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return t[e.id]=n,n}}}function oR(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let lR=0;function cR(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function uR(t){const e=new aR,n=oR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new Y,s=new yt,a=new yt;function o(c){let f=0,u=0,d=0,h=0,m=0,x=0,g=0,p=0,v=0,S=0,w=0,b=0,E=0,_=0,M=0,N=0;c.sort(cR);for(let C=0,R=c.length;C<R;C++){const D=c[C],U=D.color,O=D.intensity,H=D.distance;let G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===as?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=U.r*O,u+=U.g*O,d+=U.b*O;else if(D.isSunLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const k=D.shadow,X=n.get(D);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[m]=X,i.sunShadowMap[m]=G;const V=k.getViewportCount();for(let J=0;J<V;J++)i.sunShadowMatrix[x+J]=k.getMatrix(J),i.sunShadowCascade[x+J]=k._cascadeData[J];x+=V,m++}i.sun[h]=B,h++}else if(D.isDirectionalLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const k=D.shadow,X=n.get(D);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,i.directionalShadow[g]=X,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=D.shadow.matrix,b++}i.directional[g]=B,g++}else if(D.isSpotLight){const B=e.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(U).multiplyScalar(O),B.distance=H,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,i.spot[v]=B;const k=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,k.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[v]=k.matrix,D.castShadow){const X=n.get(D);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=G,_++}v++}else if(D.isRectAreaLight){const B=e.get(D);B.color.copy(U).multiplyScalar(O),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=B,S++}else if(D.isPointLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){const k=D.shadow,X=n.get(D);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,i.pointShadow[p]=X,i.pointShadowMap[p]=G,i.pointShadowMatrix[p]=D.shadow.matrix,E++}i.point[p]=B,p++}else if(D.isHemisphereLight){const B=e.get(D);B.skyColor.copy(D.color).multiplyScalar(O),B.groundColor.copy(D.groundColor).multiplyScalar(O),i.hemi[w]=B,w++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;const T=i.hash;(T.sunLength!==h||T.directionalLength!==g||T.pointLength!==p||T.spotLength!==v||T.rectAreaLength!==S||T.hemiLength!==w||T.numSunShadows!==m||T.numDirectionalShadows!==b||T.numPointShadows!==E||T.numSpotShadows!==_||T.numSpotMaps!==M)&&(i.sun.length=h,i.directional.length=g,i.spot.length=v,i.rectArea.length=S,i.point.length=p,i.hemi.length=w,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-N,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=N,T.sunLength=h,T.directionalLength=g,T.pointLength=p,T.spotLength=v,T.rectAreaLength=S,T.hemiLength=w,T.numSunShadows=m,T.numDirectionalShadows=b,T.numPointShadows=E,T.numSpotShadows=_,T.numSpotMaps=M,i.version=lR++)}function l(c,f){let u=0,d=0,h=0,m=0,x=0,g=0;const p=f.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){const w=c[v];if(w.isSunLight){const b=i.sun[u];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(p),u++}else if(w.isDirectionalLight){const b=i.directional[d];b.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),d++}else if(w.isSpotLight){const b=i.spot[m];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),m++}else if(w.isRectAreaLight){const b=i.rectArea[x];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(p),a.identity(),s.copy(w.matrixWorld),s.premultiply(p),a.extractRotation(s),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){const b=i.point[h];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(p),h++}else if(w.isHemisphereLight){const b=i.hemi[g];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function L0(t){const e=new uR(t),n=[],i=[],r=[];function s(u){f.camera=u,n.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function dR(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new L0(t),e.set(r,[o])):s>=a.length?(o=new L0(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const fR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hR=`uniform sampler2D shadow_pass;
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
}`,pR=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],mR=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],I0=new yt,Na=new Y,md=new Y;function gR(t,e,n){let i=new To;const r=new Ve,s=new Ve,a=new At,o=new yE,l=new ME,c={},f=n.maxTextureSize,u={[rs]:Ln,[Ln]:rs,[Mi]:Mi},d=new ls({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:fR,fragmentShader:hR}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const m=new sn;m.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new St(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ql;let p=this.type;this.render=function(E,_,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===x_&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ql);const N=t.getRenderTarget(),T=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),R=t.state;R.setBlending(Zs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const D=p!==this.type;D&&_.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=E.length;U<O;U++){const H=E[U],G=H.shadow;if(G===void 0){Xe("WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const B=G.getFrameExtents();r.multiply(B),s.copy(G.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/B.x),r.x=s.x*B.x,G.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/B.y),r.y=s.y*B.y,G.mapSize.y=s.y));const k=t.state.buffers.depth.getReversed();if(G.camera._reversedDepth=k,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ua){if(H.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ai(r.x,r.y,{format:as,type:Ci,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),G.map.texture.name=H.name+".shadowMap",G.map.depthTexture=new la(r.x,r.y,Yn),G.map.depthTexture.name=H.name+".shadowMapDepth",G.map.depthTexture.format=Ji,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ft,G.map.depthTexture.magFilter=Ft}else H.isPointLight?(G.map=new Op(r.x),G.map.depthTexture=new Y_(r.x,Ri)):(G.map=new Ai(r.x,r.y),G.map.depthTexture=new la(r.x,r.y,Ri)),G.map.depthTexture.name=H.name+".shadowMap",G.map.depthTexture.format=Ji,this.type===ql?(G.map.depthTexture.compareFunction=k?U_:k_,G.map.depthTexture.minFilter=Cn,G.map.depthTexture.magFilter=Cn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ft,G.map.depthTexture.magFilter=Ft);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const X=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();H.isPointLight!==!0&&G.updateMatrices(H,M);const V=G.camera.layers.mask&4294967294?G.camera.layers:M.layers;for(let J=0;J<X;J++){const q=G.getCamera(J);if(H.isPointLight){const K=G.camera,re=G.matrix,ie=H.distance||K.far;ie!==K.far&&(K.far=ie,K.updateProjectionMatrix()),Na.setFromMatrixPosition(H.matrixWorld),K.position.copy(Na),md.copy(K.position),md.add(pR[J]),K.up.copy(mR[J]),K.lookAt(md),K.updateMatrixWorld(),re.makeTranslation(-Na.x,-Na.y,-Na.z),I0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(I0,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)t.setRenderTarget(G.map,J),t.clear();else{J===0&&(t.setRenderTarget(G.map),t.clear());const K=G.getViewport(J);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),R.viewport(a)}i=G.getFrustum(J),w(_,M,q,H,V,this.type)}G.isPointLightShadow!==!0&&this.type===Ua&&v(G,M),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,t.setRenderTarget(N,T,C)};function v(E,_){const M=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ai(r.x,r.y,{format:as,type:Ci}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(_,null,M,d,x,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(_,null,M,h,x,null)}function S(E,_,M,N){let T=null;const C=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)T=C;else if(T=M.isPointLight===!0?l:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const R=T.uuid,D=_.uuid;let U=c[R];U===void 0&&(U={},c[R]=U);let O=U[D];O===void 0&&(O=T.clone(),U[D]=O,_.addEventListener("dispose",b)),T=O}if(T.visible=_.visible,T.wireframe=_.wireframe,N===Ua?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:u[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const R=t.properties.get(T);R.light=M}return T}function w(E,_,M,N,T,C){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Ua)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);const U=e.update(E),O=E.material;if(Array.isArray(O)){const H=U.groups;for(let G=0,B=H.length;G<B;G++){const k=H[G],X=O[k.materialIndex];if(X&&X.visible){const V=S(E,X,N,C);E.onBeforeShadow(t,E,_,M,U,V,k),t.renderBufferDirect(M,null,U,V,E,k),E.onAfterShadow(t,E,_,M,U,V,k)}}}else if(O.visible){const H=S(E,O,N,C);E.onBeforeShadow(t,E,_,M,U,H,null),t.renderBufferDirect(M,null,U,H,E,null),E.onAfterShadow(t,E,_,M,U,H,null)}}const D=E.children;for(let U=0,O=D.length;U<O;U++)w(D[U],_,M,N,T,C)}function b(E){E.target.removeEventListener("dispose",b);for(const M in c){const N=c[M],T=E.target.uuid;T in N&&(N[T].dispose(),delete N[T])}}}function xR(t,e){function n(){let F=!1;const se=new At;let de=null;const xe=new At(0,0,0,0);return{setMask:function(Ee){de!==Ee&&!F&&(t.colorMask(Ee,Ee,Ee,Ee),de=Ee)},setLocked:function(Ee){F=Ee},setClear:function(Ee,Ae,We,he,Ze){Ze===!0&&(Ee*=he,Ae*=he,We*=he),se.set(Ee,Ae,We,he),xe.equals(se)===!1&&(t.clearColor(Ee,Ae,We,he),xe.copy(se))},reset:function(){F=!1,de=null,xe.set(-1,0,0,0)}}}function i(){let F=!1,se=!1,de=null,xe=null,Ee=null;return{setReversed:function(Ae){if(se!==Ae){const We=e.get("EXT_clip_control");Ae?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),se=Ae;const he=Ee;Ee=null,this.setClear(he)}},getReversed:function(){return se},setTest:function(Ae){Ae?Q(t.DEPTH_TEST):pe(t.DEPTH_TEST)},setMask:function(Ae){de!==Ae&&!F&&(t.depthMask(Ae),de=Ae)},setFunc:function(Ae){if(se&&(Ae=ww[Ae]),xe!==Ae){switch(Ae){case Af:t.depthFunc(t.NEVER);break;case Rf:t.depthFunc(t.ALWAYS);break;case Cf:t.depthFunc(t.LESS);break;case wo:t.depthFunc(t.LEQUAL);break;case Pf:t.depthFunc(t.EQUAL);break;case Nf:t.depthFunc(t.GEQUAL);break;case Df:t.depthFunc(t.GREATER);break;case Lf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}xe=Ae}},setLocked:function(Ae){F=Ae},setClear:function(Ae){Ee!==Ae&&(Ee=Ae,se&&(Ae=1-Ae),t.clearDepth(Ae))},reset:function(){F=!1,de=null,xe=null,Ee=null,se=!1}}}function r(){let F=!1,se=null,de=null,xe=null,Ee=null,Ae=null,We=null,he=null,Ze=null;return{setTest:function(Oe){F||(Oe?Q(t.STENCIL_TEST):pe(t.STENCIL_TEST))},setMask:function(Oe){se!==Oe&&!F&&(t.stencilMask(Oe),se=Oe)},setFunc:function(Oe,Re,qe){(de!==Oe||xe!==Re||Ee!==qe)&&(t.stencilFunc(Oe,Re,qe),de=Oe,xe=Re,Ee=qe)},setOp:function(Oe,Re,qe){(Ae!==Oe||We!==Re||he!==qe)&&(t.stencilOp(Oe,Re,qe),Ae=Oe,We=Re,he=qe)},setLocked:function(Oe){F=Oe},setClear:function(Oe){Ze!==Oe&&(t.clearStencil(Oe),Ze=Oe)},reset:function(){F=!1,se=null,de=null,xe=null,Ee=null,Ae=null,We=null,he=null,Ze=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let f={},u={},d={},h=new WeakMap,m=[],x=null,g=!1,p=null,v=null,S=null,w=null,b=null,E=null,_=null,M=new tt(0,0,0),N=0,T=!1,C=null,R=null,D=null,U=null,O=null;const H=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,B=0;const k=t.getParameter(t.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=B>=2);let X=null,V={};const J=t.getParameter(t.SCISSOR_BOX),q=t.getParameter(t.VIEWPORT),K=new At().fromArray(J),re=new At().fromArray(q);function ie(F,se,de,xe){const Ee=new Uint8Array(4),Ae=t.createTexture();t.bindTexture(F,Ae),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let We=0;We<de;We++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,xe,0,t.RGBA,t.UNSIGNED_BYTE,Ee):t.texImage2D(se+We,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ee);return Ae}const oe={};oe[t.TEXTURE_2D]=ie(t.TEXTURE_2D,t.TEXTURE_2D,1),oe[t.TEXTURE_CUBE_MAP]=ie(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[t.TEXTURE_2D_ARRAY]=ie(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),oe[t.TEXTURE_3D]=ie(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(t.DEPTH_TEST),a.setFunc(wo),Be(!1),et(Ag),Q(t.CULL_FACE),we(Zs);function Q(F){f[F]!==!0&&(t.enable(F),f[F]=!0)}function pe(F){f[F]!==!1&&(t.disable(F),f[F]=!1)}function $e(F,se){return F===t.FRAMEBUFFER?d[t.DRAW_FRAMEBUFFER]===se&&d[t.READ_FRAMEBUFFER]===se?!1:(t.bindFramebuffer(t.FRAMEBUFFER,se),d[t.DRAW_FRAMEBUFFER]=se,d[t.READ_FRAMEBUFFER]=se,!0):d[F]===se?!1:(t.bindFramebuffer(F,se),d[F]=se,!0)}function Me(F){return F===t.FRAMEBUFFER&&(F=t.DRAW_FRAMEBUFFER),d[F]||null}function He(F,se){let de=m,xe=!1;if(F){de=h.get(se),de===void 0&&(de=[],h.set(se,de));const Ee=F.textures;if(de.length!==Ee.length||de[0]!==t.COLOR_ATTACHMENT0){for(let Ae=0,We=Ee.length;Ae<We;Ae++)de[Ae]=t.COLOR_ATTACHMENT0+Ae;de.length=Ee.length,xe=!0}}else de[0]!==t.BACK&&(de[0]=t.BACK,xe=!0);xe&&t.drawBuffers(de)}function fe(F){return x!==F?(t.useProgram(F),x=F,!0):!1}const ke={[As]:t.FUNC_ADD,[j1]:t.FUNC_SUBTRACT,[X1]:t.FUNC_REVERSE_SUBTRACT};ke[K1]=t.MIN,ke[$1]=t.MAX;const ge={[Y1]:t.ZERO,[Z1]:t.ONE,[q1]:t.SRC_COLOR,[v_]:t.SRC_ALPHA,[iw]:t.SRC_ALPHA_SATURATE,[tw]:t.DST_COLOR,[Q1]:t.DST_ALPHA,[J1]:t.ONE_MINUS_SRC_COLOR,[__]:t.ONE_MINUS_SRC_ALPHA,[nw]:t.ONE_MINUS_DST_COLOR,[ew]:t.ONE_MINUS_DST_ALPHA,[rw]:t.CONSTANT_COLOR,[sw]:t.ONE_MINUS_CONSTANT_COLOR,[aw]:t.CONSTANT_ALPHA,[ow]:t.ONE_MINUS_CONSTANT_ALPHA};function we(F,se,de,xe,Ee,Ae,We,he,Ze,Oe){if(F===Zs){g===!0&&(pe(t.BLEND),g=!1);return}if(g===!1&&(Q(t.BLEND),g=!0),F!==W1){if(F!==p||Oe!==T){if((v!==As||b!==As)&&(t.blendEquation(t.FUNC_ADD),v=As,b=As),Oe)switch(F){case qa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Rg:t.blendFunc(t.ONE,t.ONE);break;case Cg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Pg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:mt("WebGLState: Invalid blending: ",F);break}else switch(F){case qa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Rg:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Cg:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pg:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",F);break}S=null,w=null,E=null,_=null,M.set(0,0,0),N=0,p=F,T=Oe}return}Ee=Ee||se,Ae=Ae||de,We=We||xe,(se!==v||Ee!==b)&&(t.blendEquationSeparate(ke[se],ke[Ee]),v=se,b=Ee),(de!==S||xe!==w||Ae!==E||We!==_)&&(t.blendFuncSeparate(ge[de],ge[xe],ge[Ae],ge[We]),S=de,w=xe,E=Ae,_=We),(he.equals(M)===!1||Ze!==N)&&(t.blendColor(he.r,he.g,he.b,Ze),M.copy(he),N=Ze),p=F,T=!1}function nt(F,se){F.side===Mi?pe(t.CULL_FACE):Q(t.CULL_FACE);let de=F.side===Ln;se&&(de=!de),Be(de),F.blending===qa&&F.transparent===!1?we(Zs):we(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const xe=F.stencilWrite;o.setTest(xe),xe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ht(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(t.SAMPLE_ALPHA_TO_COVERAGE):pe(t.SAMPLE_ALPHA_TO_COVERAGE)}function Be(F){C!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),C=F)}function et(F){F!==G1?(Q(t.CULL_FACE),F!==R&&(F===Ag?t.cullFace(t.BACK):F===V1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):pe(t.CULL_FACE),R=F}function ot(F){F!==D&&(G&&t.lineWidth(F),D=F)}function ht(F,se,de){F?(Q(t.POLYGON_OFFSET_FILL),(U!==se||O!==de)&&(U=se,O=de,a.getReversed()&&(se=-se,de=-de),t.polygonOffset(se,de))):pe(t.POLYGON_OFFSET_FILL)}function _t(F){F?Q(t.SCISSOR_TEST):pe(t.SCISSOR_TEST)}function ut(F){F===void 0&&(F=t.TEXTURE0+H-1),X!==F&&(t.activeTexture(F),X=F)}function z(F,se,de){de===void 0&&(X===null?de=t.TEXTURE0+H-1:de=X);let xe=V[de];xe===void 0&&(xe={type:void 0,texture:void 0},V[de]=xe),(xe.type!==F||xe.texture!==se)&&(X!==de&&(t.activeTexture(de),X=de),t.bindTexture(F,se||oe[F]),xe.type=F,xe.texture=se)}function ee(){const F=V[X];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Fe(){try{t.compressedTexImage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function Ye(){try{t.compressedTexImage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function ve(){try{t.texSubImage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function lt(){try{t.texSubImage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function De(){try{t.compressedTexSubImage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function ze(){try{t.compressedTexSubImage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function I(){try{t.texStorage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function A(){try{t.texStorage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function Z(){try{t.texImage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function le(){try{t.texImage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function $(F){return u[F]!==void 0?u[F]:t.getParameter(F)}function ue(F,se){u[F]!==se&&(t.pixelStorei(F,se),u[F]=se)}function me(F){K.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function L(F){re.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),re.copy(F))}function W(F,se){let de=c.get(se);de===void 0&&(de=new WeakMap,c.set(se,de));let xe=de.get(F);xe===void 0&&(xe=t.getUniformBlockIndex(se,F.name),t.uniformBlockBinding(se,xe,xe),de.set(F,xe))}function ce(F,se,de){const Ee=c.get(se).get(F);l[Ee]!==de&&(t.bindBufferBase(t.UNIFORM_BUFFER,Ee,de),l[Ee]=de)}function ye(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},u={},X=null,V={},d={},l={},h=new WeakMap,m=[],x=null,g=!1,p=null,v=null,S=null,w=null,b=null,E=null,_=null,M=new tt(0,0,0),N=0,T=!1,C=null,R=null,D=null,U=null,O=null,K.set(0,0,t.canvas.width,t.canvas.height),re.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:pe,bindFramebuffer:$e,getBoundFramebuffer:Me,drawBuffers:He,useProgram:fe,setBlending:we,setMaterial:nt,setFlipSided:Be,setCullFace:et,setLineWidth:ot,setPolygonOffset:ht,setScissorTest:_t,activeTexture:ut,bindTexture:z,unbindTexture:ee,compressedTexImage2D:Fe,compressedTexImage3D:Ye,texImage2D:Z,texImage3D:le,pixelStorei:ue,getParameter:$,updateUBOMapping:W,uniformBlockBinding:ce,texStorage2D:I,texStorage3D:A,texSubImage2D:ve,texSubImage3D:lt,compressedTexSubImage2D:De,compressedTexSubImage3D:ze,scissor:me,viewport:L,reset:ye}}function vR(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,f=new WeakMap,u=new Set;let d;const h=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,A){return g?new OffscreenCanvas(I,A):zc("canvas")}function v(I,A,Z){let le=1;const $=ze(I);if(($.width>Z||$.height>Z)&&(le=Z/Math.max($.width,$.height)),le<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ue=Math.floor(le*$.width),me=Math.floor(le*$.height);d===void 0&&(d=p(ue,me));const L=A?p(ue,me):d;return L.width=ue,L.height=me,L.getContext("2d").drawImage(I,0,0,ue,me),Xe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ue+"x"+me+")."),L}else return"data"in I&&Xe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),I;return I}function S(I){return I.type===Yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function w(I){t.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?t.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(I,A,Z,le,$,ue=!1){if(I!==null){if(t[I]!==void 0)return t[I];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let me;le&&(me=e.get("EXT_texture_norm16"),me||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let L=A;if(A===t.RED&&(Z===t.FLOAT&&(L=t.R32F),Z===t.HALF_FLOAT&&(L=t.R16F),Z===t.UNSIGNED_BYTE&&(L=t.R8),Z===t.UNSIGNED_SHORT&&me&&(L=me.R16_EXT),Z===t.SHORT&&me&&(L=me.R16_SNORM_EXT)),A===t.RED_INTEGER&&(Z===t.UNSIGNED_BYTE&&(L=t.R8UI),Z===t.UNSIGNED_SHORT&&(L=t.R16UI),Z===t.UNSIGNED_INT&&(L=t.R32UI),Z===t.BYTE&&(L=t.R8I),Z===t.SHORT&&(L=t.R16I),Z===t.INT&&(L=t.R32I)),A===t.RG&&(Z===t.FLOAT&&(L=t.RG32F),Z===t.HALF_FLOAT&&(L=t.RG16F),Z===t.UNSIGNED_BYTE&&(L=t.RG8),Z===t.UNSIGNED_SHORT&&me&&(L=me.RG16_EXT),Z===t.SHORT&&me&&(L=me.RG16_SNORM_EXT)),A===t.RG_INTEGER&&(Z===t.UNSIGNED_BYTE&&(L=t.RG8UI),Z===t.UNSIGNED_SHORT&&(L=t.RG16UI),Z===t.UNSIGNED_INT&&(L=t.RG32UI),Z===t.BYTE&&(L=t.RG8I),Z===t.SHORT&&(L=t.RG16I),Z===t.INT&&(L=t.RG32I)),A===t.RGB_INTEGER&&(Z===t.UNSIGNED_BYTE&&(L=t.RGB8UI),Z===t.UNSIGNED_SHORT&&(L=t.RGB16UI),Z===t.UNSIGNED_INT&&(L=t.RGB32UI),Z===t.BYTE&&(L=t.RGB8I),Z===t.SHORT&&(L=t.RGB16I),Z===t.INT&&(L=t.RGB32I)),A===t.RGBA_INTEGER&&(Z===t.UNSIGNED_BYTE&&(L=t.RGBA8UI),Z===t.UNSIGNED_SHORT&&(L=t.RGBA16UI),Z===t.UNSIGNED_INT&&(L=t.RGBA32UI),Z===t.BYTE&&(L=t.RGBA8I),Z===t.SHORT&&(L=t.RGBA16I),Z===t.INT&&(L=t.RGBA32I)),A===t.RGB&&(Z===t.UNSIGNED_SHORT&&me&&(L=me.RGB16_EXT),Z===t.SHORT&&me&&(L=me.RGB16_SNORM_EXT),Z===t.UNSIGNED_INT_5_9_9_9_REV&&(L=t.RGB9_E5),Z===t.UNSIGNED_INT_10F_11F_11F_REV&&(L=t.R11F_G11F_B10F)),A===t.RGBA){const W=ue?Bc:ct.getTransfer($);Z===t.FLOAT&&(L=t.RGBA32F),Z===t.HALF_FLOAT&&(L=t.RGBA16F),Z===t.UNSIGNED_BYTE&&(L=W===xt?t.SRGB8_ALPHA8:t.RGBA8),Z===t.UNSIGNED_SHORT&&me&&(L=me.RGBA16_EXT),Z===t.SHORT&&me&&(L=me.RGBA16_SNORM_EXT),Z===t.UNSIGNED_SHORT_4_4_4_4&&(L=t.RGBA4),Z===t.UNSIGNED_SHORT_5_5_5_1&&(L=t.RGB5_A1)}return(L===t.R16F||L===t.R32F||L===t.RG16F||L===t.RG32F||L===t.RGBA16F||L===t.RGBA32F)&&e.get("EXT_color_buffer_float"),L}function _(I,A){let Z;return I?A===null||A===Ri||A===oa?Z=t.DEPTH24_STENCIL8:A===Yn?Z=t.DEPTH32F_STENCIL8:A===Eo&&(Z=t.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ri||A===oa?Z=t.DEPTH_COMPONENT24:A===Yn?Z=t.DEPTH_COMPONENT32F:A===Eo&&(Z=t.DEPTH_COMPONENT16),Z}function M(I,A){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ft&&I.minFilter!==Cn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function N(I){const A=new WeakRef(I);i.get(I).__ref=A,m.add(A),x.register(I,A,A)}function T(I){const A=i.get(I).__ref;A!==void 0&&(m.delete(A),x.unregister(A))}function C(I){D(I.target)}function R(I){U(I.target)}function D(I){I.removeEventListener("dispose",C),T(I),H(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&u.delete(I)}function U(I){I.removeEventListener("dispose",R),T(I),B(I)}function O(){for(const I of m){const A=I.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):D(A))}m.clear(),u.clear()}function H(I){const A=i.get(I);if(A.__webglInit===void 0)return;const Z=I.source,le=h.get(Z);if(le){const $=le[A.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(I),Object.keys(le).length===0&&h.delete(Z)}i.remove(I)}function G(I){const A=i.get(I);t.deleteTexture(A.__webglTexture);const Z=I.source,le=h.get(Z);delete le[A.__cacheKey],a.memory.textures--}function B(I){const A=i.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();const Z=I.depthTexture;if(Z&&Z.renderTarget===I&&D(Z),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let ue=0;ue<A.__webglFramebuffer[$].length;ue++)t.deleteFramebuffer(A.__webglFramebuffer[$][ue]);else t.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)t.deleteFramebuffer(A.__webglFramebuffer[$]);else t.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&t.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&t.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&t.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const le=I.textures;for(let $=0,ue=le.length;$<ue;$++){const me=i.get(le[$]);me.__webglTexture&&(t.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(le[$])}i.remove(I)}let k=0;function X(){k=0}function V(){return k}function J(I){k=I}function q(){const I=k;return I>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,I}function K(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function re(I,A){const Z=i.get(I);if(I.isVideoTexture&&lt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){const le=I.image;if(le===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{we(Z,I,A);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,Z.__webglTexture,t.TEXTURE0+A)}function ie(I,A){const Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){we(Z,I,A);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,Z.__webglTexture,t.TEXTURE0+A)}function oe(I,A){const Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){we(Z,I,A);return}n.bindTexture(t.TEXTURE_3D,Z.__webglTexture,t.TEXTURE0+A)}function Q(I,A){const Z=i.get(I);if(I.version>0&&Z.__version!==I.version){nt(Z,I,A);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture,t.TEXTURE0+A)}const pe={[If]:t.REPEAT,[Gi]:t.CLAMP_TO_EDGE,[kf]:t.MIRRORED_REPEAT},$e={[Ft]:t.NEAREST,[Gu]:t.NEAREST_MIPMAP_NEAREST,[Ng]:t.NEAREST_MIPMAP_LINEAR,[Cn]:t.LINEAR,[uw]:t.LINEAR_MIPMAP_NEAREST,[aa]:t.LINEAR_MIPMAP_LINEAR},Me={[pw]:t.NEVER,[F_]:t.ALWAYS,[mw]:t.LESS,[k_]:t.LEQUAL,[gw]:t.EQUAL,[U_]:t.GEQUAL,[xw]:t.GREATER,[vw]:t.NOTEQUAL};function He(I,A){let Z=A.magFilter,le=A.minFilter;if(A.type===Yn&&A.format!==Ji&&A.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((Z!==Ft||le!==Ft&&le!==Gu)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Ft,le=le!==Ft&&le!==Cn&&A.mipmaps.length>0?Gu:Ft),t.texParameteri(I,t.TEXTURE_WRAP_S,pe[A.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,pe[A.wrapT]),(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)&&t.texParameteri(I,t.TEXTURE_WRAP_R,pe[A.wrapR]),t.texParameteri(I,t.TEXTURE_MAG_FILTER,$e[Z]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,$e[le]),A.compareFunction&&(t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,Me[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ft||A.minFilter!==Ng&&A.minFilter!==aa||A.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function fe(I,A){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",C),N(A));const le=A.source;let $=h.get(le);$===void 0&&($={},h.set(le,$));const ue=K(A);if(ue!==I.__cacheKey){$[ue]===void 0&&($[ue]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),$[ue].usedTimes++;const me=$[I.__cacheKey];me!==void 0&&($[I.__cacheKey].usedTimes--,me.usedTimes===0&&G(A)),I.__cacheKey=ue,I.__webglTexture=$[ue].texture}return Z}function ke(I,A,Z){return Math.floor(Math.floor(I/Z)/A)}function ge(I,A,Z,le){const ue=I.updateRanges;if(ue.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,A.width,A.height,Z,le,A.data);else{ue.sort((ye,F)=>ye.start-F.start);let me=0;for(let ye=1;ye<ue.length;ye++){const F=ue[me],se=ue[ye],de=F.start+F.count,xe=ke(se.start,A.width,4),Ee=ke(F.start,A.width,4);se.start<=de+1&&xe===Ee&&ke(se.start+se.count-1,A.width,4)===xe?F.count=Math.max(F.count,se.start+se.count-F.start):(++me,ue[me]=se)}ue.length=me+1;const L=n.getParameter(t.UNPACK_ROW_LENGTH),W=n.getParameter(t.UNPACK_SKIP_PIXELS),ce=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,A.width);for(let ye=0,F=ue.length;ye<F;ye++){const se=ue[ye],de=Math.floor(se.start/4),xe=Math.ceil(se.count/4),Ee=de%A.width,Ae=Math.floor(de/A.width),We=xe,he=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ae),n.texSubImage2D(t.TEXTURE_2D,0,Ee,Ae,We,he,Z,le,A.data)}I.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,L),n.pixelStorei(t.UNPACK_SKIP_PIXELS,W),n.pixelStorei(t.UNPACK_SKIP_ROWS,ce)}}function we(I,A,Z){let le=t.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(le=t.TEXTURE_2D_ARRAY),A.isData3DTexture&&(le=t.TEXTURE_3D);const $=fe(I,A),ue=A.source;n.bindTexture(le,I.__webglTexture,t.TEXTURE0+Z);const me=i.get(ue);if(ue.version!==me.__version||$===!0){if(n.activeTexture(t.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const he=ct.getPrimaries(ct.workingColorSpace),Ze=A.colorSpace===dr?null:ct.getPrimaries(A.colorSpace),Oe=A.colorSpace===dr||he===Ze?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment);let W=v(A.image,!1,r.maxTextureSize);W=De(A,W);const ce=s.convert(A.format,A.colorSpace),ye=s.convert(A.type);let F=E(A.internalFormat,ce,ye,A.normalized,A.colorSpace,A.isVideoTexture);He(le,A);let se;const de=A.mipmaps,xe=A.isVideoTexture!==!0,Ee=me.__version===void 0||$===!0,Ae=ue.dataReady,We=M(A,W);if(A.isDepthTexture)F=_(A.format===Bi,A.type),Ee&&(xe?n.texStorage2D(t.TEXTURE_2D,1,F,W.width,W.height):n.texImage2D(t.TEXTURE_2D,0,F,W.width,W.height,0,ce,ye,null));else if(A.isDataTexture)if(de.length>0){xe&&Ee&&n.texStorage2D(t.TEXTURE_2D,We,F,de[0].width,de[0].height);for(let he=0,Ze=de.length;he<Ze;he++)se=de[he],xe?Ae&&n.texSubImage2D(t.TEXTURE_2D,he,0,0,se.width,se.height,ce,ye,se.data):n.texImage2D(t.TEXTURE_2D,he,F,se.width,se.height,0,ce,ye,se.data);A.generateMipmaps=!1}else xe?(Ee&&n.texStorage2D(t.TEXTURE_2D,We,F,W.width,W.height),Ae&&ge(A,W,ce,ye)):n.texImage2D(t.TEXTURE_2D,0,F,W.width,W.height,0,ce,ye,W.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){xe&&Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,F,de[0].width,de[0].height,W.depth);for(let he=0,Ze=de.length;he<Ze;he++)if(se=de[he],A.format!==wi)if(ce!==null)if(xe){if(Ae)if(A.layerUpdates.size>0){const Oe=h0(se.width,se.height,A.format,A.type);for(const Re of A.layerUpdates){const qe=se.data.subarray(Re*Oe/se.data.BYTES_PER_ELEMENT,(Re+1)*Oe/se.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,he,0,0,Re,se.width,se.height,1,ce,qe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,he,0,0,0,se.width,se.height,W.depth,ce,se.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,he,F,se.width,se.height,W.depth,0,se.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ae&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,he,0,0,0,se.width,se.height,W.depth,ce,ye,se.data):n.texImage3D(t.TEXTURE_2D_ARRAY,he,F,se.width,se.height,W.depth,0,ce,ye,se.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{xe&&Ee&&n.texStorage2D(t.TEXTURE_2D,We,F,de[0].width,de[0].height);for(let he=0,Ze=de.length;he<Ze;he++)se=de[he],A.format!==wi?ce!==null?xe?Ae&&n.compressedTexSubImage2D(t.TEXTURE_2D,he,0,0,se.width,se.height,ce,se.data):n.compressedTexImage2D(t.TEXTURE_2D,he,F,se.width,se.height,0,se.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ae&&n.texSubImage2D(t.TEXTURE_2D,he,0,0,se.width,se.height,ce,ye,se.data):n.texImage2D(t.TEXTURE_2D,he,F,se.width,se.height,0,ce,ye,se.data)}else if(A.isDataArrayTexture)if(xe){if(Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,F,W.width,W.height,W.depth),Ae)if(A.layerUpdates.size>0){const he=h0(W.width,W.height,A.format,A.type);for(const Ze of A.layerUpdates){const Oe=W.data.subarray(Ze*he/W.data.BYTES_PER_ELEMENT,(Ze+1)*he/W.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ze,W.width,W.height,1,ce,ye,Oe)}A.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,ce,ye,W.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,F,W.width,W.height,W.depth,0,ce,ye,W.data);else if(A.isData3DTexture)xe?(Ee&&n.texStorage3D(t.TEXTURE_3D,We,F,W.width,W.height,W.depth),Ae&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,ce,ye,W.data)):n.texImage3D(t.TEXTURE_3D,0,F,W.width,W.height,W.depth,0,ce,ye,W.data);else if(A.isFramebufferTexture){if(Ee)if(xe)n.texStorage2D(t.TEXTURE_2D,We,F,W.width,W.height);else{let he=W.width,Ze=W.height;for(let Oe=0;Oe<We;Oe++)n.texImage2D(t.TEXTURE_2D,Oe,F,he,Ze,0,ce,ye,null),he>>=1,Ze>>=1}}else if(A.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){const he=t.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==he){he.appendChild(W),u.add(A),he.onpaint=qe=>{const Ht=qe.changedElements;for(const ei of u)Ht.includes(ei.image)&&(ei.needsUpdate=!0)},he.requestPaint();return}let Ze;try{Ze=he.getElementImageDefaultSize(W)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;he.requestPaint();return}const Oe=Math.ceil(Ze.width),Re=Math.ceil(Ze.height);if(Oe===0||Re===0)return;(Ee||I.__width!==Oe||I.__height!==Re)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Oe,Re,0,t.RGBA,t.UNSIGNED_BYTE,null),I.__width=Oe,I.__height=Re),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,W,{width:Oe,height:Re}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(de.length>0){if(xe&&Ee){const he=ze(de[0]);n.texStorage2D(t.TEXTURE_2D,We,F,he.width,he.height)}for(let he=0,Ze=de.length;he<Ze;he++)se=de[he],xe?Ae&&n.texSubImage2D(t.TEXTURE_2D,he,0,0,ce,ye,se):n.texImage2D(t.TEXTURE_2D,he,F,ce,ye,se);A.generateMipmaps=!1}else if(xe){if(Ee){const he=ze(W);n.texStorage2D(t.TEXTURE_2D,We,F,he.width,he.height)}Ae&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ce,ye,W)}else n.texImage2D(t.TEXTURE_2D,0,F,ce,ye,W);S(A)&&A.mipmapsAutoUpdate===!0&&w(le),me.__version=ue.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function nt(I,A,Z){if(A.image.length!==6)return;const le=fe(I,A),$=A.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+Z);const ue=i.get($);if($.version!==ue.__version||le===!0){n.activeTexture(t.TEXTURE0+Z);const me=ct.getPrimaries(ct.workingColorSpace),L=A.colorSpace===dr?null:ct.getPrimaries(A.colorSpace),W=A.colorSpace===dr||me===L?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);const ce=A.isCompressedTexture||A.image[0].isCompressedTexture,ye=A.image[0]&&A.image[0].isDataTexture,F=[];for(let Re=0;Re<6;Re++)!ce&&!ye?F[Re]=v(A.image[Re],!0,r.maxCubemapSize):F[Re]=ye?A.image[Re].image:A.image[Re],F[Re]=De(A,F[Re]);const se=F[0],de=s.convert(A.format,A.colorSpace),xe=s.convert(A.type);let Ee=E(A.internalFormat,de,xe,A.normalized,A.colorSpace);const Ae=A.isVideoTexture!==!0,We=ue.__version===void 0||le===!0,he=$.dataReady;let Ze=M(A,se);He(t.TEXTURE_CUBE_MAP,A);let Oe;if(A.isDepthTexture){if(Ee=_(A.format===Bi,A.type),We)if(Ae)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Ee,se.width,se.height);else for(let Re=0;Re<6;Re++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,se.width,se.height,0,de,xe,null)}else if(ce){Ae&&We&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ze,Ee,se.width,se.height);for(let Re=0;Re<6;Re++){Oe=F[Re].mipmaps;for(let qe=0;qe<Oe.length;qe++){const Ht=Oe[qe];A.format!==wi?de!==null?Ae?he&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,qe,0,0,Ht.width,Ht.height,de,Ht.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,qe,Ee,Ht.width,Ht.height,0,Ht.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,qe,0,0,Ht.width,Ht.height,de,xe,Ht.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,qe,Ee,Ht.width,Ht.height,0,de,xe,Ht.data)}}}else{if(Oe=A.mipmaps,Ae&&We){Oe.length>0&&Ze++;const Re=ze(F[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ze,Ee,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(ye){Ae?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,F[Re].width,F[Re].height,de,xe,F[Re].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,F[Re].width,F[Re].height,0,de,xe,F[Re].data);for(let qe=0;qe<Oe.length;qe++){const ei=Oe[qe].image[Re].image;Ae?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,qe+1,0,0,ei.width,ei.height,de,xe,ei.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,qe+1,Ee,ei.width,ei.height,0,de,xe,ei.data)}}else{Ae?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,de,xe,F[Re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,de,xe,F[Re]);for(let qe=0;qe<Oe.length;qe++){const Ht=Oe[qe];Ae?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,qe+1,0,0,de,xe,Ht.image[Re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,qe+1,Ee,de,xe,Ht.image[Re])}}}S(A)&&A.mipmapsAutoUpdate===!0&&w(t.TEXTURE_CUBE_MAP),ue.__version=$.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Be(I,A,Z,le,$,ue){const me=s.convert(Z.format,Z.colorSpace),L=s.convert(Z.type),W=E(Z.internalFormat,me,L,Z.normalized,Z.colorSpace),ce=i.get(A),ye=i.get(Z);if(ye.__renderTarget=A,!ce.__hasExternalTextures){const F=Math.max(1,A.width>>ue),se=Math.max(1,A.height>>ue);$===t.TEXTURE_3D||$===t.TEXTURE_2D_ARRAY?n.texImage3D($,ue,W,F,se,A.depth,0,me,L,null):n.texImage2D($,ue,W,F,se,0,me,L,null)}n.bindFramebuffer(t.FRAMEBUFFER,I),ve(A)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,$,ye.__webglTexture,0,Ye(A)):($===t.TEXTURE_2D||$>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,le,$,ye.__webglTexture,ue),n.bindFramebuffer(t.FRAMEBUFFER,null)}function et(I,A,Z){if(t.bindRenderbuffer(t.RENDERBUFFER,I),A.depthBuffer){const le=A.depthTexture,$=le&&le.isDepthTexture?le.type:null,ue=_(A.stencilBuffer,$),me=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ve(A)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ye(A),ue,A.width,A.height):Z?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ye(A),ue,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,ue,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,me,t.RENDERBUFFER,I)}else{const le=A.textures;for(let $=0;$<le.length;$++){const ue=le[$],me=s.convert(ue.format,ue.colorSpace),L=s.convert(ue.type),W=E(ue.internalFormat,me,L,ue.normalized,ue.colorSpace);ve(A)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ye(A),W,A.width,A.height):Z?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ye(A),W,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,W,A.width,A.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ot(I,A,Z){const le=A.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=i.get(A.depthTexture);$.__renderTarget=A;const ue=le?A.depthTexture.image[0]:A.depthTexture.image;(!$.__webglTexture||ue.width!==A.width||ue.height!==A.height)&&(ue.width=A.width,ue.height=A.height,A.depthTexture.needsUpdate=!0),le?Q(A.depthTexture,0):re(A.depthTexture,0);const me=$.__webglTexture,L=Ye(A),W=le?t.TEXTURE_CUBE_MAP_POSITIVE_X+Z:t.TEXTURE_2D,ce=A.depthTexture.format===Bi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ji)ve(A)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,W,me,0,L):t.framebufferTexture2D(t.FRAMEBUFFER,ce,W,me,0);else if(A.depthTexture.format===Bi)ve(A)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,W,me,0,L):t.framebufferTexture2D(t.FRAMEBUFFER,ce,W,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(I){const A=i.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const le=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),le){const $=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,le.removeEventListener("dispose",$)};le.addEventListener("dispose",$),A.__depthDisposeCallback=$}A.__boundDepthTexture=le}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let le=0;le<6;le++)ot(A.__webglFramebuffer[le],I,le);else I.texture.mipmaps.length>0?ot(A.__webglFramebuffer[0],I,0):ot(A.__webglFramebuffer,I,0);else if(Z){A.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[le]),A.__webglDepthbuffer[le]===void 0)A.__webglDepthbuffer[le]=t.createRenderbuffer(),et(A.__webglDepthbuffer[le],I,!1);else{const $=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=A.__webglDepthbuffer[le];t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,$,t.RENDERBUFFER,ue)}}else if(I.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=t.createRenderbuffer(),et(A.__webglDepthbuffer,I,!1);else{const $=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=A.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,$,t.RENDERBUFFER,ue)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function _t(I,A,Z){const le=i.get(I);A!==void 0&&Be(le.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Z!==void 0&&ht(I)}function ut(I){const A=I.texture,Z=i.get(I),le=i.get(A);I.addEventListener("dispose",R),N(I);const $=I.textures,ue=I.isWebGLCubeRenderTarget===!0,me=$.length>1;if(me||(le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture()),le.__version=A.version,a.memory.textures++),ue){Z.__webglFramebuffer=[];for(let L=0;L<6;L++)if(A.mipmaps.length>0){Z.__webglFramebuffer[L]=[];for(let W=0;W<A.mipmaps.length;W++)Z.__webglFramebuffer[L][W]=t.createFramebuffer()}else Z.__webglFramebuffer[L]=t.createFramebuffer()}else{if(A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let L=0;L<A.mipmaps.length;L++)Z.__webglFramebuffer[L]=t.createFramebuffer()}else Z.__webglFramebuffer=t.createFramebuffer();if(me)for(let L=0,W=$.length;L<W;L++){const ce=i.get($[L]);ce.__webglTexture===void 0&&(ce.__webglTexture=t.createTexture(),a.memory.textures++)}if(I.samples>0&&ve(I)===!1){Z.__webglMultisampledFramebuffer=t.createFramebuffer(),Z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let L=0;L<$.length;L++){const W=$[L];Z.__webglColorRenderbuffer[L]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Z.__webglColorRenderbuffer[L]);const ce=s.convert(W.format,W.colorSpace),ye=s.convert(W.type),F=E(W.internalFormat,ce,ye,W.normalized,W.colorSpace,I.isXRRenderTarget===!0),se=Ye(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,se,F,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+L,t.RENDERBUFFER,Z.__webglColorRenderbuffer[L])}t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=t.createRenderbuffer(),et(Z.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ue){n.bindTexture(t.TEXTURE_CUBE_MAP,le.__webglTexture),He(t.TEXTURE_CUBE_MAP,A);for(let L=0;L<6;L++)if(A.mipmaps.length>0)for(let W=0;W<A.mipmaps.length;W++)Be(Z.__webglFramebuffer[L][W],I,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+L,W);else Be(Z.__webglFramebuffer[L],I,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);S(A)?w(t.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}else if(me){for(let L=0,W=$.length;L<W;L++){const ce=$[L],ye=i.get(ce);let F=t.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(F,ye.__webglTexture),He(F,ce),Be(Z.__webglFramebuffer,I,ce,t.COLOR_ATTACHMENT0+L,F,0),S(ce)&&w(F)}n.unbindTexture()}else{let L=t.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(L=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(L,le.__webglTexture),He(L,A),A.mipmaps.length>0)for(let W=0;W<A.mipmaps.length;W++)Be(Z.__webglFramebuffer[W],I,A,t.COLOR_ATTACHMENT0,L,W);else Be(Z.__webglFramebuffer,I,A,t.COLOR_ATTACHMENT0,L,0);S(A)?w(L):A.mipmaps.length>0&&t.texParameteri(L,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}I.depthBuffer&&ht(I)}function z(I){const A=I.textures;for(let Z=0,le=A.length;Z<le;Z++){const $=A[Z];if(S($)&&$.mipmapsAutoUpdate===!0){const ue=b(I),me=i.get($).__webglTexture;n.bindTexture(ue,me),w(ue),n.unbindTexture()}}}const ee=[];function Fe(I){if(I.samples>0){if(ve(I)===!1){const A=I.textures,Z=I.width,le=I.height;let $=t.COLOR_BUFFER_BIT;const ue=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=i.get(I),L=A.length>1;if(L)for(let ce=0;ce<A.length;ce++)n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ce=0;ce<A.length;ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&($|=t.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&($|=t.STENCIL_BUFFER_BIT)),L){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,me.__webglColorRenderbuffer[ce]);const ye=i.get(A[ce]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ye,0)}t.blitFramebuffer(0,0,Z,le,0,0,Z,le,$,t.NEAREST),l===!0&&(ee.length=0,ee.push(t.COLOR_ATTACHMENT0+ce),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ee.push(ue),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ee))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),L)for(let ce=0;ce<A.length;ce++){n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,me.__webglColorRenderbuffer[ce]);const ye=i.get(A[ce]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.TEXTURE_2D,ye,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const A=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[A])}}}function Ye(I){return Math.min(r.maxSamples,I.samples)}function ve(I){const A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function lt(I){const A=a.render.frame;f.get(I)!==A&&(f.set(I,A),I.update())}function De(I,A){const Z=I.colorSpace,le=I.format,$=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==Oc&&Z!==dr&&(ct.getTransfer(Z)===xt?(le!==wi||$!==Fn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",Z)),A}function ze(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=X,this.getTextureUnits=V,this.setTextureUnits=J,this.setTexture2D=re,this.setTexture2DArray=ie,this.setTexture3D=oe,this.setTextureCube=Q,this.rebindTextures=_t,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=ve,this.dispose=O}function _R(t,e){function n(i,r=dr){let s;const a=ct.getTransfer(r);if(i===Fn)return t.UNSIGNED_BYTE;if(i===Ep)return t.UNSIGNED_SHORT_4_4_4_4;if(i===bp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===N_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===D_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===C_)return t.BYTE;if(i===P_)return t.SHORT;if(i===Eo)return t.UNSIGNED_SHORT;if(i===wp)return t.INT;if(i===Ri)return t.UNSIGNED_INT;if(i===Yn)return t.FLOAT;if(i===Ci)return t.HALF_FLOAT;if(i===L_)return t.ALPHA;if(i===I_)return t.RGB;if(i===wi)return t.RGBA;if(i===Ji)return t.DEPTH_COMPONENT;if(i===Bi)return t.DEPTH_STENCIL;if(i===Tp)return t.RED;if(i===Ap)return t.RED_INTEGER;if(i===as)return t.RG;if(i===Rp)return t.RG_INTEGER;if(i===Cp)return t.RGBA_INTEGER;if(i===ec||i===tc||i===nc||i===ic)if(a===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ec)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ec)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ic)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uf||i===Ff||i===Of||i===Bf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Uf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ff)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Of)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zf||i===Hf||i===Gf||i===Vf||i===Wf||i===Uc||i===jf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zf||i===Hf)return a===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gf)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vf)return s.COMPRESSED_R11_EAC;if(i===Wf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Uc)return s.COMPRESSED_RG11_EAC;if(i===jf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xf||i===Kf||i===$f||i===Yf||i===Zf||i===qf||i===Jf||i===Qf||i===eh||i===th||i===nh||i===ih||i===rh||i===sh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xf)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kf)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$f)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yf)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zf)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qf)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jf)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qf)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eh)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===th)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nh)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ih)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rh)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sh)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ah||i===oh||i===lh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ah)return a===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ch||i===uh||i===Fc||i===dh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ch)return s.COMPRESSED_RED_RGTC1_EXT;if(i===uh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oa?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const SR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yR=`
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

}`;class MR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Z_(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ls({vertexShader:SR,fragmentShader:yR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new St(new ou(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wR extends Lr{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,d=null,h=null,m=null;const x=typeof XRWebGLBinding<"u",g=new MR,p={},v=n.getContextAttributes();let S=null,w=null;const b=[],E=[],_=new Ve;let M=null,N=null;const T=new $n;T.viewport=new At;const C=new $n;C.viewport=new At;const R=[T,C],D=new CE;let U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=b[K];return re===void 0&&(re=new Ju,b[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=b[K];return re===void 0&&(re=new Ju,b[K]=re),re.getGripSpace()},this.getHand=function(K){let re=b[K];return re===void 0&&(re=new Ju,b[K]=re),re.getHandSpace()};function H(K){const re=E.indexOf(K.inputSource);if(re===-1)return;const ie=b[re];ie!==void 0&&(ie.update(K.inputSource,K.frame,c||a),ie.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",B);for(let K=0;K<b.length;K++){const re=E[K];re!==null&&(E[K]=null,b[K].disconnect(re))}U=null,O=null,g.reset();for(const K in p)delete p[K];if(e.setRenderTarget(S),h=null,d=null,u=null,r=null,w=null,q.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),N!==null){const K=N.camera;K.fov=N.fov,K.zoom=N.zoom,K.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",G),r.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,oe=null,Q=null;v.depth&&(Q=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ie=v.stencil?Bi:Ji,oe=v.stencil?oa:Ri);const pe={colorFormat:n.RGBA8,depthFormat:Q,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Ai(d.textureWidth,d.textureHeight,{format:wi,type:Fn,depthTexture:new la(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,n,ie),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new Ai(h.framebufferWidth,h.framebufferHeight,{format:wi,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),q.setContext(r),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(K){for(let re=0;re<K.removed.length;re++){const ie=K.removed[re],oe=E.indexOf(ie);oe>=0&&(E[oe]=null,b[oe].disconnect(ie))}for(let re=0;re<K.added.length;re++){const ie=K.added[re];let oe=E.indexOf(ie);if(oe===-1){for(let pe=0;pe<b.length;pe++)if(pe>=E.length){E.push(ie),oe=pe;break}else if(E[pe]===null){E[pe]=ie,oe=pe;break}if(oe===-1)break}const Q=b[oe];Q&&Q.connect(ie)}}function k(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let re=K.near,ie=K.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(ie=g.depthFar)),D.near=C.near=T.near=re,D.far=C.far=T.far=ie,(U!==D.near||O!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,O=D.far),D.layers.mask=K.layers.mask|6,T.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;const oe=K.parent,Q=D.cameras;k(D,oe);for(let pe=0;pe<Q.length;pe++)k(Q[pe],oe);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),N===null&&K.isPerspectiveCamera&&(N={camera:K,fov:K.fov,zoom:K.zoom}),X(K,D,oe)};function X(K,re,ie){ie===null?K.matrix.copy(re.matrixWorld):(K.matrix.copy(ie.matrixWorld),K.matrix.invert(),K.matrix.multiply(re.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=hh*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(K){return p[K]};let V=null;function J(K,re){if(f=re.getViewerPose(c||a),m=re,f!==null){const ie=f.views;h!==null&&(e.setRenderTargetFramebuffer(w,h.framebuffer),e.setRenderTarget(w));let oe=!1;ie.length!==D.cameras.length&&(D.cameras.length=0,oe=!0);for(let Me=0;Me<ie.length;Me++){const He=ie[Me];let fe=null;if(h!==null)fe=h.getViewport(He);else{const ge=u.getViewSubImage(d,He);fe=ge.viewport,Me===0&&(e.setRenderTargetTextures(w,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(w))}let ke=R[Me];ke===void 0&&(ke=new $n,ke.layers.enable(Me),ke.viewport=new At,R[Me]=ke),ke.matrix.fromArray(He.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(He.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(fe.x,fe.y,fe.width,fe.height),Me===0&&(D.matrix.copy(ke.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),oe===!0&&D.cameras.push(ke)}const Q=r.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const Me=u.getDepthInformation(ie[0]);Me&&Me.isValid&&Me.texture&&g.init(Me,r.renderState)}if(Q&&Q.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Me=0;Me<ie.length;Me++){const He=ie[Me].camera;if(He){let fe=p[He];fe||(fe=new Z_,p[He]=fe);const ke=u.getCameraImage(He);fe.sourceTexture=ke}}}}for(let ie=0;ie<b.length;ie++){const oe=E[ie],Q=b[ie];oe!==null&&Q!==void 0&&Q.update(oe,re,c||a)}V&&V(K,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),m=null}const q=new aS;q.setAnimationLoop(J),this.setAnimationLoop=function(K){V=K},this.dispose=function(){}}}const ER=new yt,xS=new Ke;xS.set(-1,0,0,0,1,0,0,0,1);function bR(t,e){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,tS(t)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,v,S,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&h(g,p,w)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=e.get(p),S=v.envMap,w=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(ER.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xS),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=S*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function TR(t,e,n,i){let r={},s={};function a(v,S){const w=S.program;i.uniformBlockBinding(v,w,r[v.id])}function o(v,S){let w=r[v.id];w===void 0&&(m(v),w=l(v),r[v.id]=w,v.addEventListener("dispose",g));const b=S.program;i.updateUBOMapping(v,b);const E=e.render.frame;s[v.id]!==E&&(c(v),s[v.id]=E)}function l(v){const S=t.createBuffer(),w=v.__size,b=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,w,b),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function c(v){const S=r[v.id],w=v.uniforms,b=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let E=0,_=w.length;E<_;E++){const M=w[E];if(Array.isArray(M))for(let N=0,T=M.length;N<T;N++)f(M[N],E,N,b);else f(M,E,0,b)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(v,S,w,b){if(d(v,S,w,b)===!0){const E=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let N=0;N<_.length;N++){const T=_[N],C=x(T,!0);u(T,v.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,v.__data)}}function u(v,S,w){typeof v=="number"||typeof v=="boolean"?S[w]=v:v.isMatrix3?(S[w]=v.elements[0],S[w+1]=v.elements[1],S[w+2]=v.elements[2],S[w+3]=0,S[w+4]=v.elements[3],S[w+5]=v.elements[4],S[w+6]=v.elements[5],S[w+7]=0,S[w+8]=v.elements[6],S[w+9]=v.elements[7],S[w+10]=v.elements[8],S[w+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-w),w):v.toArray(S,w)}function d(v,S,w,b){const E=v.value,_=S+"_"+w;if(Array.isArray(E)){b[_]===void 0&&(b[_]=[]);const M=b[_];let N=!1;for(let T=0;T<E.length;T++)h(E[T],M,T)===!0&&(N=!0);return N}return h(E,b,_)}function h(v,S,w){if(S[w]===void 0)return typeof v=="number"||typeof v=="boolean"?S[w]=v:ArrayBuffer.isView(v)?S[w]=v.slice():S[w]=v.clone(),!0;{const b=S[w];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function m(v){const S=v.uniforms;let w=0;const b=16;for(let _=0,M=S.length;_<M;_++){const N=Array.isArray(S[_])?S[_]:[S[_]];for(let T=0,C=N.length;T<C;T++){const R=N[T],D=Array.isArray(R.value)?R.value:[R.value],U=Array.isArray(S[_])||Array.isArray(R.value);let O=w;for(let G=0,B=D.length;G<B;G++){const k=D[G],X=x(k,U),V=w%b,J=V%X.boundary,q=V+J;w+=J,q!==0&&b-q<X.storage&&(w+=b-q),G===0&&(O=w),w+=X.storage}const H=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new H((w-O)/Float32Array.BYTES_PER_ELEMENT),R.__offset=O}}const E=w%b;return E>0&&(w+=b-E),v.__size=w,v.__cache={},this}function x(v,S){const w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(v){const S=v.target;S.removeEventListener("dispose",g),t.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const v in r)t.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:p}}const AR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vi=null;function RR(){return vi===null&&(vi=new X_(AR,16,16,as,Ci),vi.name="DFG_LUT",vi.minFilter=Cn,vi.magFilter=Cn,vi.wrapS=Gi,vi.wrapT=Gi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}class vS{constructor(e={}){const{canvas:n=yw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Fn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const x=h,g=new Set([Cp,Rp,Ap]),p=new Set([Fn,Ri,Eo,oa,Ep,bp]),v=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,E=null;const _=[],M=[];let N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1,R=null,D=null,U=null,O=null;this._outputColorSpace=bn;let H=0,G=0,B=null,k=-1,X=null;const V=new At,J=new At;let q=null;const K=new tt(0);let re=0,ie=n.width,oe=n.height,Q=1,pe=null,$e=null;const Me=new At(0,0,ie,oe),He=new At(0,0,ie,oe);let fe=!1;const ke=new To,ge=new Lp;let we=!1,nt=!1;const Be=new yt,et=new Y,ot=new At,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _t=!1;function ut(){return B===null?Q:1}let z=i;function ee(P,j){return n.getContext(P,j)}let Fe,Ye,ve,lt,De,ze,I,A,Z,le,$,ue,me,L,W,ce,ye,F,se,de,xe,Ee,Ae;try{const P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Mp}`),n.addEventListener("webglcontextlost",Ze,!1),n.addEventListener("webglcontextrestored",Oe,!1),n.addEventListener("webglcontextcreationerror",Re,!1),z===null){const j="webgl2";if(z=ee(j,P),z===null)throw ee(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(P){throw n.removeEventListener("webglcontextlost",Ze,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",Re,!1),mt("WebGLRenderer: "+P.message),P}function We(){Fe=new D2(z),Fe.init(),xe=new _R(z,Fe),Ye=new y2(z,Fe,e,xe),ve=new xR(z,Fe),Ye.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),D=z.createFramebuffer(),U=z.createFramebuffer(),O=z.createFramebuffer(),lt=new k2(z),De=new iR,ze=new vR(z,Fe,ve,De,Ye,xe,lt),I=new N2(T),A=new LE(z),Ee=new _2(z,A),Z=new L2(z,A,lt,Ee),le=new F2(z,Z,A,Ee,lt),F=new U2(z,Ye,ze),W=new M2(De),$=new nR(T,I,Fe,Ye,Ee,W),ue=new bR(T,De),me=new sR,L=new dR(Fe),ye=new v2(T,I,ve,le,m,l),ce=new gR(T,le,Ye),Ae=new TR(z,lt,Ye,ve),se=new S2(z,Fe,lt),de=new I2(z,Fe,lt),lt.programs=$.programs,T.capabilities=Ye,T.extensions=Fe,T.properties=De,T.renderLists=me,T.shadowMap=ce,T.state=ve,T.info=lt}x!==Fn&&(N=new B2(x,n.width,n.height,o,r,s));const he=new wR(T,z);this.xr=he,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const P=Fe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Fe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(P){P===void 0||P===Q||(Q=P,this.setSize(ie,oe,!1))},this.getSize=function(P){return P.set(ie,oe)},this.setSize=function(P,j,ae=!0){if(he.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=P,oe=j,n.width=Math.floor(P*Q),n.height=Math.floor(j*Q),ae===!0&&(n.style.width=P+"px",n.style.height=j+"px"),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(ie*Q,oe*Q).floor()},this.setDrawingBufferSize=function(P,j,ae){ie=P,oe=j,Q=ae,n.width=Math.floor(P*ae),n.height=Math.floor(j*ae),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,P,j)},this.setEffects=function(P){if(x===Fn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let j=0;j<P.length;j++)if(P[j].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(V)},this.getViewport=function(P){return P.copy(Me)},this.setViewport=function(P,j,ae,te){P.isVector4?Me.set(P.x,P.y,P.z,P.w):Me.set(P,j,ae,te),ve.viewport(V.copy(Me).multiplyScalar(ut()).round())},this.getScissor=function(P){return P.copy(He)},this.setScissor=function(P,j,ae,te){P.isVector4?He.set(P.x,P.y,P.z,P.w):He.set(P,j,ae,te),ve.scissor(J.copy(He).multiplyScalar(ut()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(P){ve.setScissorTest(fe=P)},this.setOpaqueSort=function(P){pe=P},this.setTransparentSort=function(P){$e=P},this.getClearColor=function(P){return P.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,ae=!0){let te=0;if(P){let ne=!1;if(B!==null){const be=B.texture.format;ne=g.has(be)}if(ne){const be=B.texture.type,Le=p.has(be),Te=ye.getClearColor(),Pe=ye.getClearAlpha(),Ge=Te.r,je=Te.g,at=Te.b;Le?(v[0]=Ge,v[1]=je,v[2]=at,v[3]=Pe,z.clearBufferuiv(z.COLOR,0,v)):(S[0]=Ge,S[1]=je,S[2]=at,S[3]=Pe,z.clearBufferiv(z.COLOR,0,S))}else te|=z.COLOR_BUFFER_BIT}j&&(te|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(te|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&z.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),R=P},this.dispose=function(){n.removeEventListener("webglcontextlost",Ze,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",Re,!1),N!==null&&N.dispose(),ye.dispose(),me.dispose(),L.dispose(),ze.dispose(),De.dispose(),I.dispose(),le.dispose(),Z.dispose(),Ee.dispose(),Ae.dispose(),$.dispose(),he.dispose(),he.removeEventListener("sessionstart",Kp),he.removeEventListener("sessionend",$p),Ir.stop()};function Ze(P){P.preventDefault(),Ig("WebGLRenderer: Context Lost."),C=!0}function Oe(){Ig("WebGLRenderer: Context Restored."),C=!1;const P=lt.autoReset,j=ce.enabled,ae=ce.autoUpdate,te=ce.needsUpdate,ne=ce.type;We(),lt.autoReset=P,ce.enabled=j,ce.autoUpdate=ae,ce.needsUpdate=te,ce.type=ne}function Re(P){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function qe(P){const j=P.target;j.removeEventListener("dispose",qe),Ht(j)}function Ht(P){ei(P),De.remove(P)}function ei(P){const j=De.get(P).programs;j!==void 0&&(j.forEach(function(ae){$.releaseProgram(ae)}),(P.isShaderMaterial||P.isNodeMaterial)&&$.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,ae,te,ne,be){j===null&&(j=ht);const Le=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Te=LS(P,j,ae,te,ne);ve.setMaterial(te,Le);let Pe=ae.index,Ge=1;if(te.wireframe===!0){if(Pe=Z.getWireframeAttribute(ae),Pe===void 0)return;Ge=2}const je=ae.drawRange,at=ae.attributes.position;let Ue=je.start*Ge,it=(je.start+je.count)*Ge;be!==null&&(Ue=Math.max(Ue,be.start*Ge),it=Math.min(it,(be.start+be.count)*Ge)),Pe!==null?(Ue=Math.max(Ue,0),it=Math.min(it,Pe.count)):at!=null&&(Ue=Math.max(Ue,0),it=Math.min(it,at.count));const kt=it-Ue;if(kt<0||kt===1/0)return;Ee.setup(ne,te,Te,ae,Pe);let wt,Mt=se;if(Pe!==null&&(wt=A.get(Pe),Mt=de,Mt.setIndex(wt)),ne.isMesh)te.wireframe===!0?(ve.setLineWidth(te.wireframeLinewidth*ut()),Mt.setMode(z.LINES)):Mt.setMode(z.TRIANGLES);else if(ne.isLine){let an=te.linewidth;an===void 0&&(an=1),ve.setLineWidth(an*ut()),ne.isLineSegments?Mt.setMode(z.LINES):ne.isLineLoop?Mt.setMode(z.LINE_LOOP):Mt.setMode(z.LINE_STRIP)}else ne.isPoints?Mt.setMode(z.POINTS):ne.isSprite&&Mt.setMode(z.TRIANGLES);if(ne.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))Mt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const an=ne._multiDrawStarts,Ie=ne._multiDrawCounts,pn=ne._multiDrawCount,pt=Pe?A.get(Pe).bytesPerElement:1,kr=De.get(te).currentProgram.getUniforms();for(let on=0;on<pn;on++)kr.setValue(z,"_gl_DrawID",on),Mt.render(an[on]/pt,Ie[on])}else if(ne.isInstancedMesh)Mt.renderInstances(Ue,kt,ne.count);else if(ae.isInstancedBufferGeometry){const an=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ie=Math.min(ae.instanceCount,an);Mt.renderInstances(Ue,kt,Ie)}else Mt.render(Ue,kt)};function Xp(P,j,ae,te){R!==null&&P.isNodeMaterial&&R.setObject(te,P),we===!0&&W.setState(P,ae,!1),P.transparent===!0&&P.side===Mi&&P.forceSinglePass===!1?(P.side=Ln,P.needsUpdate=!0,ga(P,j,te),P.side=rs,P.needsUpdate=!0,ga(P,j,te),P.side=Mi):ga(P,j,te)}this.compile=function(P,j,ae=null){ae===null&&(ae=P),R!==null&&R.renderStart(P,j,ae),E=L.get(ae),E.init(j),M.push(E),ae.traverseVisible(function(ne){ne.isLight&&ne.layers.test(j.layers)&&(E.pushLight(ne),ne.castShadow&&E.pushShadow(ne))}),P!==ae&&P.traverseVisible(function(ne){ne.isLight&&ne.layers.test(j.layers)&&(E.pushLight(ne),ne.castShadow&&E.pushShadow(ne))}),E.setupLights(),R!==null&&R.updateLights(E.state.lightsArray),nt=this.localClippingEnabled,we=W.init(this.clippingPlanes,nt),we===!0&&W.setGlobalState(this.clippingPlanes,j),R!==null&&ce.render(E.state.shadowsArray,ae,j);const te=new Set;return P.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const be=ne.material;if(be)if(Array.isArray(be))for(let Le=0;Le<be.length;Le++){const Te=be[Le];Xp(Te,ae,j,ne),te.add(Te)}else Xp(be,ae,j,ne),te.add(be)}),E=M.pop(),R!==null&&R.renderEnd(),te},this.compileAsync=function(P,j,ae=null){const te=this.compile(P,j,ae);return new Promise(ne=>{function be(){if(te.forEach(function(Le){const Pe=De.get(Le).currentProgram;(Pe===void 0||Pe.isReady())&&te.delete(Le)}),te.size===0){ne(P);return}setTimeout(be,10)}Fe.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let du=null;function NS(P){du&&du(P)}function Kp(){Ir.stop()}function $p(){Ir.start()}const Ir=new aS;Ir.setAnimationLoop(NS),typeof self<"u"&&Ir.setContext(self),this.setAnimationLoop=function(P){du=P,he.setAnimationLoop(P),P===null?Ir.stop():Ir.start()},he.addEventListener("sessionstart",Kp),he.addEventListener("sessionend",$p),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(P,j);const ae=he.enabled===!0&&he.isPresenting===!0,te=N!==null&&(B===null||ae)&&N.begin(T,B);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(j),j=he.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,j,B),E=L.get(P,M.length),E.init(j),E.state.textureUnits=ze.getTextureUnits(),M.push(E),Be.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?ge.setFromArrayCamera(j):ke.setFromProjectionMatrix(Be,ui,j.reversedDepth),nt=this.localClippingEnabled,we=W.init(this.clippingPlanes,nt),b=me.get(P,_.length),b.init(),_.push(b),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){const Le=T.xr.getDepthSensingMesh();Le!==null&&fu(Le,j,-1/0,T.sortObjects)}fu(P,j,0,T.sortObjects),b.finish(),R!==null&&R.updateLights(E.state.lightsArray),T.sortObjects===!0&&b.sort(pe,$e),_t=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,_t&&ye.addToRenderList(b,P),this.info.autoReset===!0&&this.info.reset(),we===!0&&W.beginShadows();const ne=E.state.shadowsArray;if(ce.render(ne,P,j),we===!0&&W.endShadows(),(te&&N.hasRenderPass())===!1){const Le=b.opaque,Te=b.transmissive;if(E.setupLights(),j.isArrayCamera){const Pe=j.cameras;if(Te.length>0)for(let Ge=0,je=Pe.length;Ge<je;Ge++){const at=Pe[Ge];Zp(Le,Te,P,at)}_t&&ye.render(P);for(let Ge=0,je=Pe.length;Ge<je;Ge++){const at=Pe[Ge];Yp(b,P,at,at.viewport)}}else Te.length>0&&Zp(Le,Te,P,j),_t&&ye.render(P),Yp(b,P,j)}B!==null&&G===0&&(ze.updateMultisampleRenderTarget(B),ze.updateRenderTargetMipmap(B)),te&&N.end(T),P.isScene===!0&&P.onAfterRender(T,P,j),Ee.resetDefaultState(),k=-1,X=null,M.pop(),M.length>0?(E=M[M.length-1],ze.setTextureUnits(E.state.textureUnits),we===!0&&W.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,R!==null&&R.renderEnd()};function fu(P,j,ae,te){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)ae=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)E.pushLight(P),P.castShadow&&E.pushShadow(P);else if(P.isSprite){const Le=j.isArrayCamera?ge:ke;if(!P.frustumCulled||P.intersectsFrustum(Le)){te&&ot.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Be);const Te=le.update(P),Pe=P.material;Pe.visible&&b.push(P,Te,Pe,ae,ot.z,null,j)}}else if(P.isMesh||P.isLine||P.isPoints){const Le=j.isArrayCamera?ge:ke;if(!P.frustumCulled||P.intersectsFrustum(Le)){const Te=le.update(P),Pe=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ot.copy(P.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ot.copy(Te.boundingSphere.center)),ot.applyMatrix4(P.matrixWorld).applyMatrix4(Be)),Array.isArray(Pe)){const Ge=Te.groups;for(let je=0,at=Ge.length;je<at;je++){const Ue=Ge[je],it=Pe[Ue.materialIndex];it&&it.visible&&b.push(P,Te,it,ae,ot.z,Ue,j)}}else Pe.visible&&b.push(P,Te,Pe,ae,ot.z,null,j)}}}const be=P.children;for(let Le=0,Te=be.length;Le<Te;Le++)fu(be[Le],j,ae,te)}function Yp(P,j,ae,te){const{opaque:ne,transmissive:be,transparent:Le}=P;E.setupLightsView(ae),we===!0&&W.setGlobalState(T.clippingPlanes,ae),te&&ve.viewport(V.copy(te)),ne.length>0&&Go(ne,j,ae),be.length>0&&Go(be,j,ae),Le.length>0&&Go(Le,j,ae),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Zp(P,j,ae,te){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[te.id]===void 0){const Ue=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[te.id]=new Ai(1,1,{generateMipmaps:!0,type:Ue?Ci:Fn,minFilter:aa,samples:Math.max(4,Ye.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const be=E.state.transmissionRenderTarget[te.id],Le=te.viewport||V;be.setSize(Le.z*T.transmissionResolutionScale,Le.w*T.transmissionResolutionScale);const Te=T.getRenderTarget(),Pe=T.getActiveCubeFace(),Ge=T.getActiveMipmapLevel();T.setRenderTarget(be),T.getClearColor(K),re=T.getClearAlpha(),re<1&&T.setClearColor(16777215,.5),T.clear(),_t&&ye.render(ae);const je=T.toneMapping;T.toneMapping=ji;const at=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),E.setupLightsView(te),we===!0&&W.setGlobalState(T.clippingPlanes,te),Go(P,ae,te),ze.updateMultisampleRenderTarget(be),ze.updateRenderTargetMipmap(be),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let it=0,kt=j.length;it<kt;it++){const wt=j[it],{object:Mt,geometry:an,material:Ie,group:pn}=wt;if(Ie.side===Mi&&Mt.layers.test(te.layers)){const pt=Ie.side;Ie.side=Ln,Ie.needsUpdate=!0,qp(Mt,ae,te,an,Ie,pn),Ie.side=pt,Ie.needsUpdate=!0,Ue=!0}}Ue===!0&&(ze.updateMultisampleRenderTarget(be),ze.updateRenderTargetMipmap(be))}T.setRenderTarget(Te,Pe,Ge),T.setClearColor(K,re),at!==void 0&&(te.viewport=at),T.toneMapping=je}function Go(P,j,ae){const te=j.isScene===!0?j.overrideMaterial:null;for(let ne=0,be=P.length;ne<be;ne++){const Le=P[ne],{object:Te,geometry:Pe,group:Ge}=Le;let je=Le.material;je.allowOverride===!0&&te!==null&&(je=te),Te.layers.test(ae.layers)&&qp(Te,j,ae,Pe,je,Ge)}}function qp(P,j,ae,te,ne,be){R!==null&&ne.isNodeMaterial&&R.setObject(P,ne),P.onBeforeRender(T,j,ae,te,ne,be),P.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ne.onBeforeRender(T,j,ae,te,P,be),ne.transparent===!0&&ne.side===Mi&&ne.forceSinglePass===!1?(ne.side=Ln,ne.needsUpdate=!0,T.renderBufferDirect(ae,j,te,ne,P,be),ne.side=rs,ne.needsUpdate=!0,T.renderBufferDirect(ae,j,te,ne,P,be),ne.side=Mi):T.renderBufferDirect(ae,j,te,ne,P,be),P.onAfterRender(T,j,ae,te,ne,be)}function Jp(P){let j=0;for(const ae of P)ae.texture!==null&&j++;return j}function ga(P,j,ae){j.isScene!==!0&&(j=ht);const te=De.get(P),ne=E.state.lights,be=E.state.shadowsArray,Le=ne.state.version,Te=$.getParameters(P,ne.state,be,j,ae,E.state.lightProbeGridArray),Pe=$.getProgramCacheKey(Te);let Ge=te.programs;te.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?j.environment:null,te.fog=j.fog;const je=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;te.envMap=I.get(P.envMap||te.environment,je),te.envMapRotation=te.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,Ge===void 0&&(P.addEventListener("dispose",qe),Ge=new Map,te.programs=Ge,te.programVariants=new Map);let at=Ge.get(Pe);if(at!==void 0){if(te.currentProgram===at&&te.lightsStateVersion===Le)return em(P,Te),at}else Te.uniforms=$.getUniforms(P),R!==null&&P.isNodeMaterial&&R.build(P,ae,Te),P.onBeforeCompile(Te,T),at=$.acquireProgram(Te,Pe),Ge.set(Pe,at),te.uniforms=Te.uniforms;const Ue=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ue.clippingPlanes=W.uniform),em(P,Te),te.needsLights=kS(P),te.lightsStateVersion=Le,te.needsLights&&(Ue.ambientLightColor.value=ne.state.ambient,Ue.sunLights.value=ne.state.sun,Ue.sunLightShadows.value=ne.state.sunShadow,Ue.directionalLights.value=ne.state.directional,Ue.directionalLightShadows.value=ne.state.directionalShadow,Ue.spotLights.value=ne.state.spot,Ue.spotLightShadows.value=ne.state.spotShadow,Ue.rectAreaLights.value=ne.state.rectArea,Ue.ltc_1.value=ne.state.rectAreaLTC1,Ue.ltc_2.value=ne.state.rectAreaLTC2,Ue.pointLights.value=ne.state.point,Ue.pointLightShadows.value=ne.state.pointShadow,Ue.hemisphereLights.value=ne.state.hemi,Ue.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ue.sunShadowCascade.value=ne.state.sunShadowCascade,Ue.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ue.spotLightMatrix.value=ne.state.spotLightMatrix,Ue.spotLightMap.value=ne.state.spotLightMap,Ue.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.numLightProbeGrids=Jp(E.state.lightProbeGridArray),te.currentProgram=at,te.uniformsList=null,at}function DS(P,j,ae,te,ne){const be=De.get(P),Le=be.currentProgram.id+","+te+","+ne;let Te=be.programVariants.get(Le);return Te===void 0?(Te=ga(P,j,ae),be.programVariants.set(Le,Te)):(be.currentProgram=Te,be.uniformsList=null,be.outputColorSpace=te,be.toneMapping=ne),Te}function Qp(P){if(P.uniformsList===null){const j=P.currentProgram.getUniforms();P.uniformsList=sc.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function em(P,j){const ae=De.get(P);ae.outputColorSpace=j.outputColorSpace,ae.batching=j.batching,ae.batchingColor=j.batchingColor,ae.instancing=j.instancing,ae.instancingColor=j.instancingColor,ae.instancingMorph=j.instancingMorph,ae.skinning=j.skinning,ae.morphTargets=j.morphTargets,ae.morphNormals=j.morphNormals,ae.morphColors=j.morphColors,ae.morphTargetsCount=j.morphTargetsCount,ae.numClippingPlanes=j.numClippingPlanes,ae.numIntersection=j.numClipIntersection,ae.vertexAlphas=j.vertexAlphas,ae.vertexTangents=j.vertexTangents,ae.toneMapping=j.toneMapping}function LS(P,j,ae,te,ne){j.isScene!==!0&&(j=ht),ze.resetTextureUnits();const be=j.fog,Le=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?j.environment:null,Te=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ct.workingColorSpace,Pe=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ge=I.get(te.envMap||Le,Pe),je=te.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,at=!!ae.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ue=!!ae.morphAttributes.position,it=!!ae.morphAttributes.normal,kt=!!ae.morphAttributes.color;let wt=ji;te.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(wt=T.toneMapping);const Mt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,an=Mt!==void 0?Mt.length:0,Ie=De.get(te),pn=E.state.lights;if(we===!0&&(nt===!0||P!==X)){const bt=P===X&&te.id===k;W.setState(te,P,bt)}let pt=!1,kr=!1;te.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==pn.state.version||ne.isBatchedMesh&&Ie.batching===!1||!ne.isBatchedMesh&&Ie.batching===!0||ne.isBatchedMesh&&Ie.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Ie.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Ie.instancing===!1||!ne.isInstancedMesh&&Ie.instancing===!0||ne.isSkinnedMesh&&Ie.skinning===!1||!ne.isSkinnedMesh&&Ie.skinning===!0||ne.isInstancedMesh&&Ie.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ie.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ie.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ie.instancingMorph===!1&&ne.morphTexture!==null||Ie.envMap!==Ge||te.fog===!0&&Ie.fog!==be||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==W.numPlanes||Ie.numIntersection!==W.numIntersection)||Ie.vertexAlphas!==je||Ie.vertexTangents!==at||Ie.morphTargets!==Ue||Ie.morphNormals!==it||Ie.morphColors!==kt||Ie.morphTargetsCount!==an||Ie.numLightProbeGrids!==Jp(E.state.lightProbeGridArray)?pt=!0:(Ie.outputColorSpace!==Te||Ie.toneMapping!==wt)&&(kr=!0):(pt=!0,Ie.__version=te.version);let on=Ie.currentProgram;(pt===!0||kr===!0)&&(on=kr===!0?DS(te,j,ne,Te,wt):ga(te,j,ne),R&&te.isNodeMaterial&&R.onUpdateProgram(te,on,Ie));let Vo=!1,er=!1,Ur=!1;const dt=on.getUniforms(),Zt=Ie.uniforms;if(ve.useProgram(on.program)&&(Vo=!0,er=!0,Ur=!0),te.id!==k&&(k=te.id,er=!0),Vo||X!==P){ve.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),dt.setValue(z,"projectionMatrix",P.projectionMatrix),dt.setValue(z,"viewMatrix",P.matrixWorldInverse);const Wt=dt.map.cameraPosition;Wt!==void 0&&Wt.setValue(z,et.setFromMatrixPosition(P.matrixWorld)),Ye.logarithmicDepthBuffer&&dt.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&dt.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),X!==P&&(X=P,er=!0,Ur=!0)}if(Ie.needsLights&&(pn.state.sunShadowMap.length>0&&dt.setValue(z,"sunShadowMap",pn.state.sunShadowMap,ze),pn.state.directionalShadowMap.length>0&&dt.setValue(z,"directionalShadowMap",pn.state.directionalShadowMap,ze),pn.state.spotShadowMap.length>0&&dt.setValue(z,"spotShadowMap",pn.state.spotShadowMap,ze),pn.state.pointShadowMap.length>0&&dt.setValue(z,"pointShadowMap",pn.state.pointShadowMap,ze)),ne.isSkinnedMesh){dt.setOptional(z,ne,"bindMatrix"),dt.setOptional(z,ne,"bindMatrixInverse");const bt=ne.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),dt.setValue(z,"boneTexture",bt.boneTexture,ze))}ne.isBatchedMesh&&(dt.setOptional(z,ne,"batchingTexture"),dt.setValue(z,"batchingTexture",ne._matricesTexture,ze),dt.setOptional(z,ne,"batchingIdTexture"),dt.setValue(z,"batchingIdTexture",ne._indirectTexture,ze),dt.setOptional(z,ne,"batchingColorTexture"),ne._colorsTexture!==null&&dt.setValue(z,"batchingColorTexture",ne._colorsTexture,ze));const ti=ae.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&F.update(ne,ae,on),(er||Ie.receiveShadow!==ne.receiveShadow)&&(Ie.receiveShadow=ne.receiveShadow,dt.setValue(z,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&j.environment!==null&&(Zt.envMapIntensity.value=j.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=RR()),er){if(dt.setValue(z,"toneMappingExposure",T.toneMappingExposure),Ie.needsLights&&IS(Zt,Ur),be&&te.fog===!0&&ue.refreshFogUniforms(Zt,be),ue.refreshMaterialUniforms(Zt,te,Q,oe,E.state.transmissionRenderTarget[P.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const bt=w;let Wt=0;for(const pi of E.state.lightProbeGridArray)pi.texture!==null&&(bt.textures[Wt]=pi.texture,bt.min[Wt]=pi.boundingBox.min,bt.max[Wt]=pi.boundingBox.max,bt.resolution[Wt]=pi.resolution,bt.intensity[Wt]=pi.intensity,Wt++);for(const pi in bt)bt[pi].length=Wt;Zt.probesSH.value=bt.textures,Zt.probesMin.value=bt.min,Zt.probesMax.value=bt.max,Zt.probesResolution.value=bt.resolution,Zt.probesIntensity.value=bt.intensity}sc.upload(z,Qp(Ie),Zt,ze)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(sc.upload(z,Qp(Ie),Zt,ze),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&dt.setValue(z,"center",ne.center),dt.setValue(z,"modelViewMatrix",ne.modelViewMatrix),dt.setValue(z,"normalMatrix",ne.normalMatrix),dt.setValue(z,"modelMatrix",ne.matrixWorld),te.uniformsGroups!==void 0){const bt=te.uniformsGroups;for(let Wt=0,pi=bt.length;Wt<pi;Wt++){const nm=bt[Wt];Ae.update(nm,on),Ae.bind(nm,on)}}return on}function IS(P,j){P.ambientLightColor.needsUpdate=j,P.sunLights.needsUpdate=j,P.sunLightShadows.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function kS(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(P,j,ae){const te=De.get(P);te.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),De.get(P.texture).__webglTexture=j,De.get(P.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ae,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){const ae=De.get(P);ae.__webglFramebuffer=j,ae.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,ae=0){B=P,H=j,G=ae;let te=null,ne=!1,be=!1;if(P){const Te=De.get(P);if(Te.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(z.FRAMEBUFFER,Te.__webglFramebuffer),V.copy(P.viewport),J.copy(P.scissor),q=P.scissorTest,ve.viewport(V),ve.scissor(J),ve.setScissorTest(q),k=-1;return}else if(Te.__webglFramebuffer===void 0)ze.setupRenderTarget(P);else if(Te.__hasExternalTextures)ze.rebindTextures(P,De.get(P.texture).__webglTexture,De.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const je=P.depthTexture;if(Te.__boundDepthTexture!==je){if(je!==null&&De.has(je)&&(P.width!==je.image.width||P.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(P)}}const Pe=P.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(be=!0);const Ge=De.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ge[j])?te=Ge[j][ae]:te=Ge[j],ne=!0):P.samples>0&&ze.useMultisampledRTT(P)===!1?te=De.get(P).__webglMultisampledFramebuffer:Array.isArray(Ge)?te=Ge[ae]:te=Ge,V.copy(P.viewport),J.copy(P.scissor),q=P.scissorTest}else V.copy(Me).multiplyScalar(Q).round(),J.copy(He).multiplyScalar(Q).round(),q=fe;if(ae!==0&&(te=D),ve.bindFramebuffer(z.FRAMEBUFFER,te)&&ve.drawBuffers(P,te),ve.viewport(V),ve.scissor(J),ve.setScissorTest(q),ne){const Te=De.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+j,Te.__webglTexture,ae)}else if(be){const Te=j;for(let Pe=0;Pe<P.textures.length;Pe++){const Ge=De.get(P.textures[Pe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Pe,Ge.__webglTexture,ae,Te)}}else if(P!==null&&ae!==0){const Te=De.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,ae)}k=-1};function tm(P){const j=De.get(P);return(j.__readFormat!==P.format||j.__readType!==P.type)&&(j.__readFormat=P.format,j.__readType=P.type,j.__formatReadable=Ye.textureFormatReadable(P.format),j.__typeReadable=Ye.textureTypeReadable(P.type)),j}this.readRenderTargetPixels=function(P,j,ae,te,ne,be,Le,Te=0){if(!(P&&P.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=De.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Le!==void 0&&(Pe=Pe[Le]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){const Ge=ve.getBoundFramebuffer(z.READ_FRAMEBUFFER);ve.bindFramebuffer(z.READ_FRAMEBUFFER,Pe);try{const je=P.textures[Te],at=je.format,Ue=je.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te);const it=tm(je);if(it.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-te&&ae>=0&&ae<=P.height-ne&&z.readPixels(j,ae,te,ne,xe.convert(at),xe.convert(Ue),be)}finally{ve.bindFramebuffer(z.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(P,j,ae,te,ne,be,Le,Te=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=De.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Le!==void 0&&(Pe=Pe[Le]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(j>=0&&j<=P.width-te&&ae>=0&&ae<=P.height-ne){const Ge=ve.getBoundFramebuffer(z.READ_FRAMEBUFFER);ve.bindFramebuffer(z.READ_FRAMEBUFFER,Pe);const je=P.textures[Te],at=je.format,Ue=je.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te);const it=tm(je);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const kt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,kt),z.bufferData(z.PIXEL_PACK_BUFFER,be.byteLength,z.STREAM_READ),z.readPixels(j,ae,te,ne,xe.convert(at),xe.convert(Ue),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(z.READ_FRAMEBUFFER,Ge);const wt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Mw(z,wt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,kt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,be),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(kt),z.deleteSync(wt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,ae=0){const te=Math.pow(2,-ae),ne=Math.floor(P.image.width*te),be=Math.floor(P.image.height*te),Le=j!==null?j.x:0,Te=j!==null?j.y:0;ze.setTexture2D(P,0),ve.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ae,0,0,Le,Te,ne,be),ve.unbindTexture()},this.copyTextureToTexture=function(P,j,ae=null,te=null,ne=0,be=0){let Le,Te,Pe,Ge,je,at,Ue,it,kt;const wt=P.isCompressedTexture?P.mipmaps[be]:P.image;if(ae!==null)Le=ae.max.x-ae.min.x,Te=ae.max.y-ae.min.y,Pe=ae.isBox3?ae.max.z-ae.min.z:1,Ge=ae.min.x,je=ae.min.y,at=ae.isBox3?ae.min.z:0;else{const dt=Math.pow(2,-ne);Le=Math.floor(P.width*dt),Te=Math.floor(P.height*dt),P.isDataArrayTexture?Pe=wt.depth:P.isData3DTexture?Pe=Math.floor(wt.depth*dt):Pe=1,Ge=0,je=0,at=0}te!==null?(Ue=te.x,it=te.y,kt=te.z):(Ue=0,it=0,kt=0);const Mt=xe.convert(j.format),an=xe.convert(j.type);let Ie;j.isData3DTexture?(ze.setTexture3D(j,0),Ie=z.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(ze.setTexture2DArray(j,0),Ie=z.TEXTURE_2D_ARRAY):(ze.setTexture2D(j,0),Ie=z.TEXTURE_2D),ve.activeTexture(z.TEXTURE0),ve.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,j.flipY),ve.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),ve.pixelStorei(z.UNPACK_ALIGNMENT,j.unpackAlignment);const pn=ve.getParameter(z.UNPACK_ROW_LENGTH),pt=ve.getParameter(z.UNPACK_IMAGE_HEIGHT),kr=ve.getParameter(z.UNPACK_SKIP_PIXELS),on=ve.getParameter(z.UNPACK_SKIP_ROWS),Vo=ve.getParameter(z.UNPACK_SKIP_IMAGES);ve.pixelStorei(z.UNPACK_ROW_LENGTH,wt.width),ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt.height),ve.pixelStorei(z.UNPACK_SKIP_PIXELS,Ge),ve.pixelStorei(z.UNPACK_SKIP_ROWS,je),ve.pixelStorei(z.UNPACK_SKIP_IMAGES,at);const er=P.isDataArrayTexture||P.isData3DTexture,Ur=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){const dt=De.get(P),Zt=De.get(j),ti=De.get(dt.__renderTarget),bt=De.get(Zt.__renderTarget);ve.bindFramebuffer(z.READ_FRAMEBUFFER,ti.__webglFramebuffer),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Wt=0;Wt<Pe;Wt++)er&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,De.get(P).__webglTexture,ne,at+Wt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,De.get(j).__webglTexture,be,kt+Wt)),z.blitFramebuffer(Ge,je,Ge+Le,je+Te,Ue,it,Ue+Le,it+Te,z.DEPTH_BUFFER_BIT,z.NEAREST);ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ne!==0||P.isRenderTargetTexture||De.has(P)){const dt=De.get(P),Zt=De.get(j);ve.bindFramebuffer(z.READ_FRAMEBUFFER,U),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let ti=0;ti<Pe;ti++)er?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,dt.__webglTexture,ne,at+ti):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dt.__webglTexture,ne),Ur?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Zt.__webglTexture,be,kt+ti):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Zt.__webglTexture,be),ne!==0?z.blitFramebuffer(Ge,je,Ge+Le,je+Te,Ue,it,Ue+Le,it+Te,z.COLOR_BUFFER_BIT,z.NEAREST):Ur?z.copyTexSubImage3D(Ie,be,Ue,it,kt+ti,Ge,je,Le,Te):z.copyTexSubImage2D(Ie,be,Ue,it,Ge,je,Le,Te);ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ur?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(Ie,be,Ue,it,kt,Le,Te,Pe,Mt,an,wt.data):j.isCompressedArrayTexture?z.compressedTexSubImage3D(Ie,be,Ue,it,kt,wt.width,wt.height,Pe,Mt,wt.data):z.texSubImage3D(Ie,be,Ue,it,kt,Le,Te,Pe,Mt,an,wt):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,be,Ue,it,Le,Te,Mt,an,wt.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,be,Ue,it,wt.width,wt.height,Mt,wt.data):z.texSubImage2D(z.TEXTURE_2D,be,Ue,it,Le,Te,Mt,an,wt);ve.pixelStorei(z.UNPACK_ROW_LENGTH,pn),ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pt),ve.pixelStorei(z.UNPACK_SKIP_PIXELS,kr),ve.pixelStorei(z.UNPACK_SKIP_ROWS,on),ve.pixelStorei(z.UNPACK_SKIP_IMAGES,Vo),be===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&z.generateMipmap(Ie),ve.unbindTexture()},this.initRenderTarget=function(P){De.get(P).__webglFramebuffer===void 0&&ze.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ze.setTextureCube(P,0):P.isData3DTexture?ze.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ze.setTexture2DArray(P,0):ze.setTexture2D(P,0),ve.unbindTexture()},this.resetState=function(){H=0,G=0,B=null,ve.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),n.unpackColorSpace=ct._getUnpackColorSpace()}}const k0={type:"change"},Bp={type:"start"},_S={type:"end"},Ul=new j_,U0=new Oi,CR=Math.cos(70*Aw.DEG2RAD),jt=new Y,En=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gd=1e-6;class PR extends NE{constructor(e,n=null){super(e,n),this.state=gt.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ys.ROTATE,MIDDLE:Ys.DOLLY,RIGHT:Ys.PAN},this.touches={ONE:Hs.ROTATE,TWO:Hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new Rr,this._lastTargetPosition=new Y,this._quat=new Rr().setFromUnitVectors(e.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new f0,this._sphericalDelta=new f0,this._scale=1,this._panOffset=new Y,this._rotateStart=new Ve,this._rotateEnd=new Ve,this._rotateDelta=new Ve,this._panStart=new Ve,this._panEnd=new Ve,this._panDelta=new Ve,this._dollyStart=new Ve,this._dollyEnd=new Ve,this._dollyDelta=new Ve,this._dollyDirection=new Y,this._mouse=new Ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=DR.bind(this),this._onPointerDown=NR.bind(this),this._onPointerUp=LR.bind(this),this._onContextMenu=zR.bind(this),this._onMouseWheel=UR.bind(this),this._onKeyDown=FR.bind(this),this._onTouchStart=OR.bind(this),this._onTouchMove=BR.bind(this),this._onMouseDown=IR.bind(this),this._onMouseMove=kR.bind(this),this._interceptControlDown=HR.bind(this),this._interceptControlUp=GR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=gt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(k0),this.update(),this.state=gt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;jt.copy(n).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=En:i>Math.PI&&(i-=En),r<-Math.PI?r+=En:r>Math.PI&&(r-=En),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),n.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=jt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new Y(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new Y(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ul.origin.copy(this.object.position),Ul.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ul.direction))<CR?this.object.lookAt(this.target):(U0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ul.intersectPlane(U0,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>gd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gd||this._lastTargetPosition.distanceToSquared(this.target)>gd?(this.dispatchEvent(k0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?En/60*this.autoRotateSpeed*e:En/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){jt.setFromMatrixColumn(n,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,n){this.screenSpacePanning===!0?jt.setFromMatrixColumn(n,1):(jt.setFromMatrixColumn(n,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;jt.copy(r).sub(this.target);let s=jt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(En*this._rotateDelta.x/n.clientHeight),this._rotateUp(En*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(En*this._rotateDelta.x/n.clientHeight),this._rotateUp(En*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Ve,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function NR(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function DR(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function LR(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_S),this.state=gt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function IR(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ys.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=gt.DOLLY;break;case Ys.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=gt.ROTATE}break;case Ys.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Bp)}function kR(t){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function UR(t){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(t.preventDefault(),this.dispatchEvent(Bp),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(_S))}function FR(t){this.enabled!==!1&&this._handleKeyDown(t)}function OR(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Hs.ROTATE:if(this.enableRotate===!1){this.state=gt.NONE;break}this._handleTouchStartRotate(t),this.state=gt.TOUCH_ROTATE;break;case Hs.PAN:if(this.enablePan===!1){this.state=gt.NONE;break}this._handleTouchStartPan(t),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case Hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=gt.TOUCH_DOLLY_PAN;break;case Hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Bp)}function BR(t){switch(this._trackPointer(t),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=gt.NONE}}function zR(t){this.enabled!==!1&&t.preventDefault()}function HR(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function GR(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Qe=16,Tn=19.2,_h=24.5,xn=6,Ja=13,Sh=[[1,0],[0,1],[-1,0],[0,-1]],F0=1/240,O0="physics-1";function VR(t){const{w:e,h:n,ports:i}=t.graph,r=i.filter(s=>s.role!=="off").map(s=>({dir:s.dir,role:s.role,x:s.xy[0]*Qe+(t.dims[0]-e*Qe)/2,y:s.xy[1]*Qe+(t.dims[1]-n*Qe)/2,z:s.z}));return{mesh:t.mesh,dims:t.dims,sockets:r}}function SS(){const t=[[-16,-xn],[16,-xn],[16,Tn-xn]];for(let e=0;e<=32;e++){const n=e*Math.PI/32;t.push([Ja*Math.cos(n),Ja*(1-Math.sin(n))])}return t.push([-16,Tn-xn]),t}function WR({model:t,inlet:e,trace:n,motion:i,playing:r,rate:s,reset:a,onFinish:o,failed:l}){const c=_e.useRef(null),f=_e.useRef({});return _e.useEffect(()=>{const u=c.current,d=new G_,h=new $n(38,1,.1,1e4),m=new vS({antialias:!0});m.setPixelRatio(Math.min(2,devicePixelRatio)),m.setClearColor(15857145),u.appendChild(m.domElement);const x=new PR(h,m.domElement);h.up.set(0,0,1),x.screenSpacePanning=!1,x.enablePan=!!t.groups;const[g,p,v]=t.dims,S=Math.hypot(g,p,v),w=new Y(g/2,p/2,v/2);x.target.copy(w),h.position.copy(w).add(new Y(.55,-1.05,1.14).multiplyScalar(S)),x.update();const b=new xh(16775146,2.1);b.position.set(-2,-4,8),d.add(b,new iS(16777215,11322605,1.9));const E=new sn;E.setAttribute("position",new Sn(t.mesh,3)),E.computeVertexNormals();const _=(t.groups||[{color:7557578}]).map(({color:V,start:J,count:q},K)=>{var re;return t.groups&&!((re=t.devices)!=null&&re.some(ie=>ie.index===K))&&E.addGroup(J,q,K),new Ki({color:V,side:Mi,roughness:.65})}),M=new St(E,t.groups?_:_[0]);d.add(M);const N=[],T=[];let C=0,R=0;for(const V of t.devices||[]){const J=(q,K)=>{const re=new sn;re.setAttribute("position",new Sn(q.map((oe,Q)=>oe-K[Q%3]),3)),re.computeVertexNormals();const ie=new St(re,_[V.index]);return ie.position.fromArray(K),d.add(ie),N.push(ie),ie};if(V.kind==="rocker"){const q=J(V.mesh,V.pivot),K=new Y(V.axis.x,V.axis.y,0),re=C++;T.push((ie,oe)=>{var Q;return q.setRotationFromAxisAngle(K,((Q=ie==null?void 0:ie.angles[re])==null?void 0:Q[oe])||0)})}else{const q=R++,K=[V.x,V.y,V.sides[0][2]-8],re=V.sides.map(oe=>J(oe,K)),ie=new Y(V.a,V.b,0);T.push((oe,Q)=>{const pe=oe==null?void 0:oe.changes.find(He=>He.index===V.index&&He.frame<=Q),$e=pe?Math.min(1,(Q-pe.frame)*F0/.12):0,Me=$e>=.5?pe.right:(oe==null?void 0:oe.initial[q])??V.right;re[0].visible=!Me,re[1].visible=Me,re[Number(Me)].setRotationFromAxisAngle(ie,(Me?1:-1)*.4*Math.sin(Math.PI*$e))})}}const D=(V,J)=>T.forEach(q=>q(V,J));D(null,0);let U;t.supports&&(U=new K_(new Gn(1,1,1),new Ki({color:14870768}),t.supports.length),t.supports.forEach((V,J)=>U.setMatrixAt(J,new yt().makeScale(V.w-.5,V.h-.5,V.d-.5).setPosition(V.x,V.y,V.z))),d.add(U));const O=new St(new lu(_h/2,36,24),new Ki({color:16756224,emissive:7942912,roughness:.3}));d.add(O);const H=[];let G=0,B=0;for(const V of t.sockets){const J=document.createElement("span"),q=V.role==="in";J.textContent=q?(t.groups?"S":"E")+ ++G:(t.groups?"Z":"A")+ ++B,J.className="absolute pointer-events-none rounded-full text-white font-bold text-xs px-2 py-1",J.style.background=q?"#065f46":"#1d4ed8",u.appendChild(J);const[K,re]=Sh[V.dir];H.push([J,new Y(V.x+K*14,V.y+re*14,V.z+10)])}function k(){m.render(d,h);for(const[V,J]of H){const q=J.clone().project(h);V.style.left=(q.x+1)*50+"%",V.style.top=(1-q.y)*50+"%",V.style.transform="translate(-50%,-50%)"}}x.addEventListener("change",k);const X=new ResizeObserver(()=>{!u.clientWidth||!u.clientHeight||(m.setSize(u.clientWidth,u.clientHeight),h.aspect=u.clientWidth/u.clientHeight,h.updateProjectionMatrix(),k())});return X.observe(u),f.current={ball:O,draw:k,materials:_,pose:D,frame:0},()=>{X.disconnect(),x.dispose(),m.dispose(),N.forEach(V=>V.geometry.dispose()),E.dispose(),_.forEach(V=>V.dispose()),O.material.dispose(),O.geometry.dispose(),U&&(U.dispose(),U.geometry.dispose(),U.material.dispose()),u.replaceChildren()}},[t]),_e.useEffect(()=>{const u=f.current;u.frame=0,u.pose(i,0),u.materials.forEach((h,m)=>h.emissive.setHex(m===l?12131356:0));const d=t.sockets.filter(h=>h.role==="in")[e];n!=null&&n.length?u.ball.position.fromArray(n):u.ball.position.set(d.x,d.y,d.z+_h/2),u.draw()},[n,t,a,e,l]),_e.useEffect(()=>{if(!r||!(n!=null&&n.length))return;const u=f.current;let d=performance.now(),h;function m(x){u.frame+=Math.min(.08,(x-d)/1e3)*s/F0,d=x;const g=Math.min(Math.floor(u.frame),n.length/3-1);u.ball.position.fromArray(n,g*3),u.pose(i,g),u.draw(),g*3+3<n.length?h=requestAnimationFrame(m):o()}return h=requestAnimationFrame(m),()=>cancelAnimationFrame(h)},[r,s,n,a,t,o]),y.jsx("div",{ref:c,className:"relative overflow-hidden rounded-xl w-full",style:{height:"clamp(280px,44vh,540px)"}})}function yS(t){return y.jsx(g_,{fallback:y.jsx("p",{children:"Die Berechnung und die Ergebnistabelle funktionieren auch ohne Wiedergabe."}),children:y.jsx(WR,{...t})})}const B0=Object.fromEntries(["s2","s4","s8","r2","r4","r8","c2r","c2l","c4r","c4l","cr4r","cr4l","w6","wr6","tunnel","x2"].map(t=>{const e=yn.pieces[t];return[t,e?e.name+" "+e.size+(t.endsWith("l")?" links":t.endsWith("r")?" rechts":""):"Gerade mit Tunneldach"]}));function ac(t,e=t==="tunnel",n,i=0){const r=n||yn.pieces[t==="tunnel"?"s4":t],s=r.blk[2]*Qe,a=r.drop*Tn,o=t.startsWith("c"),l=t.endsWith("l"),c=t==="w6"||t==="wr6",f=o||c?s:32,u=[],d=[],h=(x,g,p,v,S)=>d.push({x,y:g,z:p,dir:v,role:S}),m=(x,g,p,v)=>u.push(...x,...g,...p,...x,...p,...v);if(t==="x2"){const x=(g,p)=>{const v=Math.min(Math.abs(g-16),Math.abs(p-16),Ja);return[g,p,xn+Ja-Math.sqrt(Ja**2-v**2)]};for(let g=0;g<32;g++)for(let p=0;p<32;p++)m(x(g,p),x(g+1,p),x(g+1,p+1),x(g,p+1));h(0,16,xn,2,"in"),h(32,16,xn,0,"out"),h(16,0,xn,3,"out"),h(16,32,xn,1,"out")}else{let w=function(E,_,M,N){let T=E.map(S(_));for(let C=1;C<=N;C++){const R=E.map(S(_+(M-_)*C/N));for(let D=0;D<T.length;D++){const U=(D+1)%T.length;m(T[D],T[U],R[U],R[D])}T=R}};const x=o?Math.PI/2:c?Math.PI:0,g=c?s/2-16:s-16,p=c?s/2:0,v=x?p*2+g*x:s,S=E=>{const _=E*v,M=Math.min(x,Math.max(0,(_-p)/g)),N=x?Math.min(_,p)+g*Math.sin(M)-Math.max(0,_-p-g*x):_,T=16+g*(1-Math.cos(M)),C=l?-1:1,R=t==="rocker"?xn+a*(1-1.6*E*(1-E)):xn+a*(1-E*E*(3-2*E));return([D,U])=>[(t==="rocker"?1+E*(s-2):N)-D*Math.sin(M),(l?f-T:T)+C*D*Math.cos(M),R+U]},b=SS();if(r.inv==="switch"&&(b.at(-1)[1]+=Tn,b.splice(-1,0,[-13,Tn*2-xn])),w(b,0,1,Math.ceil(v/1.5)),e){const E=[[-16,32],[16,32],[16,13]];for(let M=0;M<=24;M++)E.push([14*Math.cos(M*Math.PI/24),13+14*Math.sin(M*Math.PI/24)]);E.push([-16,13]);const _=.5+i*Qe/v;w(E,_-24/v,_+24/v,32)}h(...S(0)([0,0]),2,"in"),h(...S(1)([0,0]),c?2:o?l?3:1:0,"out")}return{mesh:new Float32Array(u),dims:[s,f,e?38+a:Tn+a],sockets:d}}const Ts=[.2,.35,.5,.65,.8];function jR(t,e=!1,n=!0){var w,b;const[i,r,s,a]=t.bbox,o=[],l=[],c=[],f=[],u=[],d=[];let h=0,m=0,x;for(const[E,_]of t.pieces.entries()){const M=e&&_.fork?{..._,..._.fork}:_,N=M.def,T=N.shape==="network",C=T?(M.base||0)*Tn:(M.level-M.drop)*Tn,[R,D]=Sh[M.dir],U=(J,q,K)=>({x:(J[0]-i)*Qe,y:(J[1]-r)*Qe,z:K,dir:q,index:E});if(M.factory&&(x=E),T)x=E;else{const J=U(M.entry,M.dir,M.level*Tn+xn);if(d[E]=J,M.k==="start"||M.openStart||M.inlet&&!t.network.plates){const q=M.k==="start"||M.openStart?14:0;f.push({...J,x:J.x+R*q,y:J.y+D*q,role:"in",dir:(M.dir+2)%4})}M.k==="end"&&u.push({...J,x:J.x+R*16,y:J.y+D*16,role:"out"})}let O,H,G,B=M.dir;if(N.offset){if(!((w=N.mesh)!=null&&w.length))throw Error("Druckmodell fehlt. Bitte erneut importieren.");O=N.mesh,B=(B-(N.forward||0)+4)%4,H=(M.ox-i+R*N.offset[0]-D*N.offset[1])*Qe,G=(M.oy-r+D*N.offset[0]+R*N.offset[1])*Qe}else{const J=N.shape||M.k,q=ac(J,!!M.tunnel,N,M.shift);O=q.mesh,H=(M.entry[0]-i)*Qe+D*q.sockets[0].y,G=(M.entry[1]-r)*Qe-R*q.sockets[0].y}const[k,X]=Sh[B],V=new Float32Array(O.length);for(let J=0;J<O.length;J+=3)V[J]=H+k*O[J]-X*O[J+1],V[J+1]=G+X*O[J]+k*O[J+1],V[J+2]=C+O[J+2],m=Math.max(m,V[J+2]);if(M.fork){const J=M.fork.def,q=ac("c2l",!1,_.def),K=ac("c2r",!1,J),re=[q,K].map(ie=>{const oe=(M.entry[0]-i)*Qe+D*ie.sockets[0].y,Q=(M.entry[1]-r)*Qe-R*ie.sockets[0].y;return ie.mesh.map((pe,$e,Me)=>$e%3===0?oe+R*pe-D*Me[$e+1]:$e%3===1?Q+D*Me[$e-1]+R*pe:C+pe)});o.push({kind:"switch",index:E,right:e,auto:n,sides:re,a:R,b:D,x:(M.bx+1-i)*Qe,y:(M.by+1-r)*Qe,after:M.goals.map(ie=>t.pieces.findIndex(oe=>oe.outlet===ie&&!oe.goals))})}M.k==="rocker"&&o.push({kind:"rocker",index:E,mesh:V,axis:{x:-D,y:R,z:0},pivot:[(M.bx+M.bw/2-i)*Qe,(M.by+M.bh/2-r)*Qe,C+Tn*.6]}),l.push({start:h/3,count:V.length/3,color:N.color||yn.colors[M.k]||"#64748b",name:N.name}),c.push(V),h+=V.length}const g=new Float32Array(h);let p=0;for(const E of c)g.set(E,p),p+=E.length;for(const E of o)if(E.kind==="switch")for(const _ of E.after)d[_].fromSwitch=!0;const v=f.map((E,_)=>u.flatMap((M,N)=>{if(!t.network)return[{goal:N,gates:d.slice(1)}];if(!t.network.edges.some(O=>O.inlet===_+1&&O.outlet===N+1))return[];const T=d.filter((O,H)=>t.pieces[H].inlet===_+1),C=t.pieces[T.at(-1).index],[R,D]=C.exitPt,U={x:(R-i)*Qe,y:(D-r)*Qe,z:(C.level-C.drop)*Tn+xn,dir:C.next,index:x};return[{goal:N,gates:[...T.slice(1),U,...d.filter((O,H)=>{var G;return!t.pieces[H].factory&&(((G=t.pieces[H].goals)==null?void 0:G.includes(N+1))||t.pieces[H].outlet===N+1)})]}]})),S=(b=t.supports)==null?void 0:b.blocks.map(E=>({x:(E.x-i+E.w/2)*Qe,y:(E.y-r+E.h/2)*Qe,z:(E.z+.5)*Tn,w:E.w*Qe,h:E.h*Qe,d:Tn}));return{mesh:g,devices:o,supports:S,dims:[s*Qe,a*Qe,m],groups:l,sockets:[...f,...u],routes:v}}const XR={lost:"Bahn verlassen",timeout:"Nach 20 s noch unterwegs",stuck:"Stecken geblieben",blocked:"Start blockiert",offroute:"Übergang verpasst"},Rs="rounded-full font-bold text-sm px-4 py-2 disabled:opacity-50 bg-slate-100 hover:bg-slate-200",KR=Rs+" !bg-sky-700 text-white hover:!bg-sky-800",xd=t=>t.toFixed(2).replace(".",",")+" m/s",z0=t=>t.status==="exit"?"Ziel "+(t.outlet+1):XR[t.status];function $R({plan:t,seed:e}){var a;const[n,i]=_e.useState(null),[r,s]=_e.useState("auto-left");return _e.useEffect(()=>{try{i({plan:t,mode:r,model:jR(t,r.endsWith("right"),r.startsWith("auto"))})}catch(o){i({plan:t,mode:r,error:o.message})}},[t,r]),(n==null?void 0:n.plan)!==t||n.mode!==r?y.jsx("p",{children:"Baue das Physikmodell …"}):n.error?y.jsx("p",{role:"alert",children:n.error}):y.jsxs(y.Fragment,{children:[((a=t.used)==null?void 0:a.switch)>0&&y.jsxs("label",{className:"block p-3 bg-orange-50 rounded-xl",children:["Weichenmodus",y.jsxs("select",{className:"mx-3 p-1 rounded",value:r,onChange:o=>s(o.target.value),children:[y.jsx("option",{value:"auto-left",children:"Automatisch · zuerst links"}),y.jsx("option",{value:"auto-right",children:"Automatisch · zuerst rechts"}),y.jsx("option",{value:"left",children:"Fest links"}),y.jsx("option",{value:"right",children:"Fest rechts"})]}),y.jsx("span",{className:"text-sm",children:"Im Automatikmodus schaltet jede befahrene Weiche einzeln um. Die Testreihe startet in der gewählten Stellung."})]}),y.jsx(YR,{model:n.model,name:t.name,seed:e},r)]})}function YR({model:t,name:e,seed:n}){var G,B;const i=_e.useRef(),r=_e.useRef(null),[s,a]=_e.useState(""),[o,l]=_e.useState(0),[c,f]=_e.useState(!1),[u,d]=_e.useState(0),[h,m]=_e.useState(.35),[x,g]=_e.useState([]),[p,v]=_e.useState(0),[S,w]=_e.useState(!1),[b,E]=_e.useState(1),[_,M]=_e.useState(0),N=t.routes.map((k,X)=>X),T=x[p],C=x.filter(k=>k.status==="exit").length;_e.useEffect(()=>()=>{var k;return(k=i.current)==null?void 0:k.terminate()},[]);function R(){var k;(k=i.current)==null||k.terminate(),i.current=null,f(!1)}function D(k){v(k),M(X=>X+1),w(!0)}function U(k){var K;const X=k?N.flatMap(re=>Ts.map(ie=>({inlet:re,speed:ie}))):[{inlet:u,speed:h}];a(""),g([]),v(0),w(!1),l(X.length),f(!0);const V=i.current=new Worker(new URL("/marvelous-marbles/assets/physics.worker-BTkDjyPI.js",import.meta.url),{type:"module"});function J(re){R(),a(re)}V.onerror=()=>J("Die Simulation konnte nicht ausgeführt werden."),V.onmessage=({data:re})=>{var ie;if(i.current===V){if(re.type==="error")return J(re.message);re.type==="shot"&&(r.current=(ie=re.result.motion)==null?void 0:ie.final,g(oe=>[...oe,re.result]),k||D(0)),X.length?V.postMessage({type:"shot",...X.shift()}):R()}};const q=(K=t.devices)==null?void 0:K.map(re=>re.kind==="switch"&&re.auto&&!k&&r.current?{...re,right:r.current[re.index]??re.right}:re);V.postMessage({type:"init",model:{...t,devices:q}})}const O=x.filter(k=>k.status==="timeout").length,H=(T==null?void 0:T.last)??t.sockets[(T==null?void 0:T.inlet)??u].index;return y.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-4",children:[y.jsxs("h2",{className:"text-xl font-extrabold",children:["Bahnprüfung · ",e," ",y.jsxs("small",{className:"text-slate-500",children:["#",n]})]}),y.jsxs("div",{className:"flex flex-wrap gap-3 items-center text-sm",children:[y.jsxs("label",{children:["Start ",y.jsx("select",{className:"rounded border p-2",value:u,disabled:c,onChange:k=>d(+k.target.value),children:N.map(k=>y.jsxs("option",{value:k,children:["S",k+1]},k))})]}),y.jsxs("label",{children:["Tempo ",y.jsx("select",{className:"rounded border p-2",value:h,disabled:c,onChange:k=>m(+k.target.value),children:Ts.map(k=>y.jsx("option",{value:k,children:xd(k)},k))})]}),y.jsx("button",{className:Rs,disabled:c,onClick:()=>U(!1),children:"Einzellauf"}),c?y.jsx("button",{className:Rs,onClick:R,children:"Abbrechen"}):y.jsxs("button",{className:KR,onClick:()=>U(!0),children:["Alle Starts prüfen · ",N.length*Ts.length," Läufe"]})]}),y.jsx("p",{className:"text-sm text-slate-600",children:"Die Testreihe prüft je Start fünf Anschubgeschwindigkeiten. Ein Lauf zählt, wenn die Kugel alle Übergänge eines Wegs der Reihe nach passiert und die Zielmitte erreicht."}),s&&y.jsx("p",{role:"alert",children:s}),o>0&&y.jsxs("div",{className:"rounded-xl p-3 "+(C===o?"bg-emerald-50":c?"bg-sky-50":"bg-amber-50"),"aria-live":"polite",children:[y.jsxs("b",{children:[c?"Prüfung läuft":x.length<o?"Unvollständig":C===o?"Alle Läufe im Ziel":O+C===x.length?"Ausgang offen":"Prüfung mit Ausfällen"," · ",x.length," von ",o," berechnet"]}),c&&y.jsx("progress",{className:"block w-full my-2",value:x.length,max:o}),x.length>0&&y.jsxs("div",{children:[C," von ",x.length," im Ziel (",Math.round(100*C/x.length)," %) · ",O," offen · ",x.length-O-C," fehlgeschlagen · Erreichte Ziele ",new Set(x.filter(k=>k.status==="exit").map(k=>k.outlet)).size," von ",t.sockets.length-N.length]})]}),y.jsx(yS,{model:t,inlet:(T==null?void 0:T.inlet)??u,trace:T==null?void 0:T.trace,motion:T==null?void 0:T.motion,playing:S,rate:b,reset:_,failed:T&&T.status!=="exit"?H:null,onFinish:()=>w(!1)}),T&&y.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-sm",children:[y.jsxs("b",{children:["S",T.inlet+1," · ",xd(T.speed)," · ",z0(T)," · ",T.duration.toFixed(2)," s · ",Math.round(T.cm||0)," cm"]}),(G=T.motion)==null?void 0:G.changes.map(k=>y.jsxs("span",{children:["Weiche #",k.index+1," → ",k.right?"rechts":"links"]},k.index)),(B=T.motion)==null?void 0:B.peak.map((k,X)=>k>.005&&y.jsxs("span",{children:["Wippe ",X+1," · ",(k*180/Math.PI).toFixed(1),"°"]},"w"+X)),T.status!=="exit"&&y.jsxs("span",{className:"text-red-700",children:["Zuletzt erreicht · Teil ",H+1," (",t.groups[H].name,")"]}),!!T.trace.length&&y.jsxs(y.Fragment,{children:[y.jsx("button",{className:Rs,onClick:()=>D(p),children:"Von vorn"}),y.jsx("button",{className:Rs,onClick:()=>w(!S),children:S?"Pause":"Abspielen"}),y.jsx("button",{className:Rs,onClick:()=>E(b===1?.25:1),children:b===1?"Zeitlupe":"Normaltempo"})]})]}),x.length>0&&y.jsxs("div",{className:"overflow-auto",children:[y.jsx("h3",{className:"font-bold mb-2",children:"Lauf zur Wiedergabe auswählen"}),y.jsxs("table",{className:"text-sm w-full",children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Start"}),(o===1?[x[0].speed]:Ts).map(k=>y.jsx("th",{children:xd(k)},k))]})}),y.jsx("tbody",{children:(o===1?[x[0].inlet]:N).map(k=>y.jsxs("tr",{children:[y.jsxs("th",{children:["S",k+1]}),(o===1?[0]:Ts.map((X,V)=>k*Ts.length+V)).map(X=>{const V=x[X];return y.jsx("td",{className:"text-center p-1",children:V?y.jsx("button",{onClick:()=>D(X),className:"w-full rounded-lg p-2 "+(V.status==="exit"?"bg-emerald-100 text-emerald-900":"bg-amber-100 text-amber-900")+(p===X?" ring-2 ring-slate-700":""),children:z0(V)}):"–"},X)})]},k))})]})]}),y.jsxs("p",{className:"text-xs text-slate-500",children:["Modelltest mit einer 24,5-mm-Kugel. Die Weiche wechselt nach der Durchfahrt zwischen zwei Rinnen. Wippen kippen unter Kugellast. Maße, Masse und Rückstellung sind Näherungen. Standardrinnen, Start und Ziel sind angenähert. Importierte Modelle mit erkannten Anschlüssen verwenden die Druckgeometrie. ",t.supports?"Die Stützsteine sind feste Hindernisse. Die Standfestigkeit bleibt ungeprüft.":"Stütztürme sind nicht simuliert."," Drucktoleranzen und die Rückhaltung im Ziel werden nicht geprüft. Ein Zeitlimit lässt den Ausgang offen."]})]})}function ZR(t,e,n,i){const r=e*8,s=n*8,a=Array.from({length:r*s},()=>[]),o=(e*16-i[0])/2,l=(n*16-i[1])/2;let c=25e6;for(let f=0;f<t.length;f+=9){const u=t[f]+o,d=t[f+1]+l,h=t[f+2],m=t[f+3]-t[f],x=t[f+4]-t[f+1],g=t[f+6]-t[f],p=t[f+7]-t[f+1],v=m*p-x*g;if(Math.abs(v)<1e-8)continue;const S=Math.max(0,Math.ceil((u+Math.min(0,m,g)-1)/2)),w=Math.min(r-1,(u+Math.max(0,m,g)-1)/2),b=Math.max(0,Math.ceil((d+Math.min(0,x,p)-1)/2)),E=Math.min(s-1,(d+Math.max(0,x,p)-1)/2);if(c-=Math.max(0,Math.floor(E)-b+1)*Math.max(0,Math.floor(w)-S+1),c<0)throw Error("Zu viele überlagerte Dreiecke für die lokale Auswertung.");for(let _=b;_<=E;_++)for(let M=S;M<=w;M++){const N=M*2+1-u,T=_*2+1-d,C=(N*p-T*g)/v,R=(T*m-N*x)/v;C>=-1e-6&&R>=-1e-6&&C+R<=1.000001&&a[_*r+M].push(h+C*(t[f+5]-h)+R*(t[f+8]-h))}}for(const f of a){f.sort((d,h)=>d-h);let u=0;for(const d of f)(!u||d-f[u-1]>.01)&&(f[u++]=d);if(f.length=u,u>100)throw Error("Zu viele Schichten im Modell.")}return(f,u)=>f>=0&&u>=0&&f<e*16&&u<n*16?a[Math.floor(u/2)*r+Math.floor(f/2)]:[]}const Gs=[[1,0],[0,1],[-1,0],[0,-1]],Po=([t,e],n,i)=>[t+Gs[n][0]*i,e+Gs[n][1]*i],yh=19.2,Jr=11.5;function qR(t,e,n){const i=[];for(let r=0;r<4;r++){const s=r%2?e:n,a=r%2?n:e;for(let o=1;o<s;o++)for(let l=0;l<a/2;l++){const c=[[e-l,o],[o,n-l],[l,o],[o,l]][r],f=(d,h=0)=>t(...Po(Po(c.map(m=>16*m),r,-d),(r+1)%4,h)),u=f(3);for(let d=u.length-1;d>=0;d--){const h=u[d],m=Math.max(0,Math.round((h-6)/yh));if(u[d+1]-h<2*Jr||Math.abs(h-6-m*yh)>7||![3,7].every(g=>{const p=f(g).find(v=>Math.abs(v-h)<4);return p!==void 0&&[-12,12].every(v=>f(g,v).some(S=>S>p+1.6&&S<p+20))}))continue;let x=!0;for(let g=-1;g>=-16*l;g-=2)for(const p of[-11,0,11])f(g,p).some(v=>v>h-4&&v<h+21)&&(x=!1);x&&!i.some(g=>g.dir===r&&g.level===m&&g.xy[r%2?0:1]===o)&&i.push({xy:c,dir:r,level:m,z:h})}}}return i}function JR(t,e,n){const i=e*8,r=n*8,s=[];for(let a=-5;a<=5;a++)for(let o=-5;o<=5;o++){const l=Jr**2-4*(a*a+o*o);l>0&&s.push([2*a,2*o,Math.sqrt(l)])}return Array.from({length:i*r},(a,o)=>{const l=o%i*2+1,c=Math.floor(o/i)*2+1,f=t(l,c);if(!f.length)return[];const u=[];for(const[m,x,g]of s){const p=t(l+m,c+x);for(let v=0;v<p.length;v++)u.push([p[v]-g,p[v]+g])}u.sort((m,x)=>m[0]-x[0]);const d=[];let h=-1/0;for(const[m,x]of u)m>h+.3&&h>=Jr&&f.some(g=>g<=h-Jr+.1&&g>=h-34)&&d.push({x:l,y:c,i:o,top:h,ceiling:m}),h=Math.max(h,x);return d.push({x:l,y:c,i:o,top:h,ceiling:1/0}),d})}function QR(t,e,n,i){function r(l){const[c,f]=Po(l.xy.map(d=>d*16),l.dir,-3),u=[];for(const d of[-1,1])for(const h of[-1,1]){const m=t[Math.floor((f+h)/2)*e+Math.floor((c+d)/2)];for(const x of m||[])Math.abs(x.top-l.z-Jr)<5&&u.push(x)}return u}const s=r(n),a=new Map(s.map(l=>[l,null])),o=new Map(s.map(l=>[l,l.top]));for(let l=0;l<s.length;l++){const c=s[l];for(const f of[1,-1,e,-e,e+1,e-1,1-e,-1-e])for(const u of t[c.i+f]||[])a.has(u)||Math.abs(c.x-u.x)>2||u.top>c.top+1.15||u.top>o.get(c)+3.5||u.top>n.z+Jr+3.2||c.top>u.ceiling+1||c.top-u.top>2*Jr||(o.set(u,Math.min(o.get(c),u.top)),a.set(u,c),s.push(u))}return i.flatMap(l=>{let c=r(l).find(u=>a.has(u));if(!c)return[];const f=[];for(;c;)f.push([c.x/16,c.y/16,Math.round(c.top*10)/10]),c=a.get(c);return[{from:n.id,to:l.id,path:f.reverse()}]})}function eC(t,e){const[n,i]=e.map(u=>Math.round(u/16));if(n<2||i<2||n>24||i>24||Math.abs(n*16-e[0])>2||Math.abs(i*16-e[1])>2)return null;const r=ZR(t,n,i,e),s=qR(r,n,i).map((u,d)=>({...u,id:d}));if(s.length<2||s.length>32)return{w:n,h:i,ports:[],routes:[]};const a=JR(r,n,i),o=s.flatMap(u=>QR(a,n*8,u,s.filter(d=>d!==u&&d.level<=u.level))),l=new Set(o.flatMap(u=>[u.from,u.to]));if(!l.size)return{w:n,h:i,ports:[],routes:[]};const c=s.filter(u=>l.has(u.id)),f=new Map(c.map((u,d)=>[u.id,d]));return{w:n,h:i,ports:c.map((u,d)=>({...u,id:d})),routes:o.map(u=>({...u,from:f.get(u.from),to:f.get(u.to)}))}}function zp(t,e=eC(t.mesh,t.dims)){const n={...t,analysis:2,shape:"network",pending:!0,graph:e};if(!e)return n;const{ports:i,routes:r}=e,s=r.filter(c=>i[c.from].level>i[c.to].level),a=i.filter(c=>r.some(f=>f.from===c.id)).sort((c,f)=>(c.dir+2)%4-(f.dir+2)%4)[0],o=s.length?s:r.filter(c=>c.from===(a==null?void 0:a.id)),l=i.map(c=>({...c,role:o.some(f=>f.from===c.id)?"in":o.some(f=>f.to===c.id)?"out":"off"}));return MS(n,l,!1)}function MS(t,e,n=!0){const i=e.filter(M=>M.role==="in"),r=e.filter(M=>M.role==="out"),s=t.graph.routes.filter(M=>{var N,T;return((N=e[M.from])==null?void 0:N.role)==="in"&&((T=e[M.to])==null?void 0:T.role)==="out"}),a=!i.length||!r.length||i.some(M=>!s.some(N=>N.from===M.id))||r.some(M=>!s.some(N=>N.to===M.id)),o=a?0:Math.max(...i.map(M=>M.level))-Math.min(...r.map(M=>M.level)),l={...t.graph,ports:e},c={...t,channel:void 0,manual:n,graph:l,drop:o,pending:a,shape:"network",length:l.w,extra:0};if(a||i.length!==1||r.length!==1||r[0].level!==0)return c;const[f]=i,[u]=r,d=M=>M.xy[M.dir%2]===[l.w,l.h,0,0][M.dir];if(!d(f)||!d(u))return c;const h=(f.dir+2)%4,m=([M,N])=>{const T=M-f.xy[0],C=N-f.xy[1];return[T*Gs[h][0]+C*Gs[h][1],1-T*Gs[h][1]+C*Gs[h][0]]},x=[[0,0],[l.w,l.h]].map(m),g=[0,1].map(M=>Math.min(...x.map(N=>N[M])));g.push(...h%2?[l.h,l.w]:[l.w,l.h]);const p=(u.dir-h+4)%4,v=m(u.xy),S=[...Po(v,(p+3)%4,1),p],w=[[0,.5],...s[0].path.filter((M,N)=>N%3===1).map(M=>m(M)),Po(v,(p+3)%4,.5)],b=w.slice(1).map((M,N)=>({line:[w[N],M]})),E=b.reduce((M,{line:[N,T]})=>M+Math.hypot(T[0]-N[0],T[1]-N[1]),0),_=p===0&&v[1]===1&&g[3]===2?"straight":"channel";return{...c,shape:_,length:g[2],extra:Math.max(0,Math.ceil((t.dims[2]-4)/yh)-1-o),channel:{blk:g,exit:S,path:b,len:E,forward:h,offset:m([(l.w-t.dims[0]/16)/2,(l.h-t.dims[1]/16)/2])}}}class tC extends Up{constructor(e){super(e)}load(e,n,i,r){const s=this,a=new TE(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{n(s.parse(o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},i,r)}parse(e){function n(c){const f=new DataView(c),u=32/8*3+32/8*3*3+16/8,d=f.getUint32(80,!0);if(80+32/8+d*u===f.byteLength)return!0;const m=[115,111,108,105,100];for(let x=0;x<5;x++)if(i(m,f,x))return!1;return!0}function i(c,f,u){for(let d=0,h=c.length;d<h;d++)if(c[d]!==f.getUint8(u+d))return!1;return!0}function r(c){const f=new DataView(c),u=f.getUint32(80,!0);let d,h,m,x=!1,g,p,v,S,w;for(let C=0;C<=70;C++)f.getUint32(C,!1)==1129270351&&f.getUint8(C+4)==82&&f.getUint8(C+5)==61&&(x=!0,g=new Float32Array(u*3*3),p=f.getUint8(C+6)/255,v=f.getUint8(C+7)/255,S=f.getUint8(C+8)/255,w=f.getUint8(C+9)/255);const b=84,E=12*4+2,_=new sn,M=new Float32Array(u*3*3),N=new Float32Array(u*3*3),T=new tt;for(let C=0;C<u;C++){const R=b+C*E,D=f.getFloat32(R,!0),U=f.getFloat32(R+4,!0),O=f.getFloat32(R+8,!0);if(x){const H=f.getUint16(R+48,!0);H&32768?(d=p,h=v,m=S):(d=(H&31)/31,h=(H>>5&31)/31,m=(H>>10&31)/31)}for(let H=1;H<=3;H++){const G=R+H*12,B=C*3*3+(H-1)*3;M[B]=f.getFloat32(G,!0),M[B+1]=f.getFloat32(G+4,!0),M[B+2]=f.getFloat32(G+8,!0),N[B]=D,N[B+1]=U,N[B+2]=O,x&&(T.setRGB(d,h,m,bn),g[B]=T.r,g[B+1]=T.g,g[B+2]=T.b)}}return _.setAttribute("position",new Sn(M,3)),_.setAttribute("normal",new Sn(N,3)),x&&(_.setAttribute("color",new Sn(g,3)),_.hasColors=!0,_.alpha=w),_}function s(c){const f=new sn,u=/solid([\s\S]*?)endsolid/g,d=/facet([\s\S]*?)endfacet/g,h=/solid\s(.+)/;let m=0;const x=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+x+x+x,"g"),p=new RegExp("normal"+x+x+x,"g"),v=[],S=[],w=[],b=new Y;let E,_=0,M=0,N=0;for(;(E=u.exec(c))!==null;){M=N;const T=E[0],C=(E=h.exec(T))!==null?E[1]:"";for(w.push(C);(E=d.exec(T))!==null;){let U=0,O=0;const H=E[0];for(;(E=p.exec(H))!==null;)b.x=parseFloat(E[1]),b.y=parseFloat(E[2]),b.z=parseFloat(E[3]),O++;for(;(E=g.exec(H))!==null;)v.push(parseFloat(E[1]),parseFloat(E[2]),parseFloat(E[3])),S.push(b.x,b.y,b.z),U++,N++;O!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+m),U!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+m),m++}const R=M,D=N-M;f.userData.groupNames=w,f.addGroup(R,D,_),_++}return f.setAttribute("position",new zt(v,3)),f.setAttribute("normal",new zt(S,3)),f}function a(c){return typeof c!="string"?new TextDecoder().decode(c):c}function o(c){if(typeof c=="string"){const f=new Uint8Array(c.length);for(let u=0;u<c.length;u++)f[u]=c.charCodeAt(u)&255;return f.buffer||f}else return c}const l=o(e);return n(l)?r(l):s(a(e))}}async function nC(t){const e=new DataView(t),n=d=>e.getUint16(d,!0),i=d=>e.getUint32(d,!0),r=new TextDecoder;let s=t.byteLength-22;for(;s>=0&&s>=t.byteLength-65557&&i(s)!==101010256;)s--;if(s<0||i(s)!==101010256)throw Error("Kein lesbares 3MF-Archiv.");let a=i(s+16),o=[],l=0;for(let d=0;d<n(s+10);d++){if(i(a)!==33639248)throw Error("Archivverzeichnis nicht lesbar.");let h=r.decode(new Uint8Array(t,a+46,n(a+28))),m=i(a+42),x=n(a+10),g=i(a+20);if(a+=46+n(a+28)+n(a+30)+n(a+32),!/\.model$/i.test(h))continue;const p=m+30+n(m+26)+n(m+28);let v=new Blob([t.slice(p,p+g)]).stream();if(x===8)v=v.pipeThrough(new DecompressionStream("deflate-raw"));else if(x!==0)throw Error("Kompression nicht unterstützt.");let S=v.getReader(),w=[];for(;;){let{value:E,done:_}=await S.read();if(_)break;if(l+=E.length,l>6e7)throw await S.cancel(),Error("3MF größer als 60 MB entpackt.");w.push(E)}let b=await new Blob(w).text();if(/<model\b[^>]*\bunit=["'](?!millimeter)/i.test(b))throw Error("3MF muss Millimeter verwenden.");for(let E of b.matchAll(/\btransform=["']([^"']+)/g))if(E[1].trim().split(/\s+/).map(Number).slice(0,9).join()!=="1,0,0,0,1,0,0,0,1")throw Error("Bitte ohne Drehung oder Skalierung als STL exportieren.");for(let E of b.matchAll(/<mesh\b[^>]*>([\s\S]*?)<\/mesh>/gi))o.push(E[1])}if(o.length!==1)throw Error("Bitte ein einzelnes Netz als STL oder 3MF wählen.");const c=[],f=[];function u(d,h){let m=d.match(new RegExp("\\b"+h+`\\s*=\\s*["']([^"']+)`));return m?Number(m[1]):NaN}for(let d of o[0].matchAll(/<vertex\s[^>]*>/g))for(let h of["x","y","z"])c.push(u(d[0],h));for(let d of o[0].matchAll(/<triangle\s[^>]*>/g)){if(f.length>=54e5)throw Error("Mehr als 600.000 Dreiecke.");for(let h of["v1","v2","v3"]){let m=3*u(d[0],h);f.push(c[m],c[m+1],c[m+2])}}return f}const wS=2e7,ES="Die Datei darf höchstens 20 MB groß sein.";async function iC(t){var o,l,c;let e;try{e=new URL(t.trim())}catch{}if((e==null?void 0:e.protocol)!=="https:"||e.username||e.password)throw Error("Bitte einen direkten HTTPS-Link zur Datei einfügen.");const n=await fetch(e,{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(3e4)});if(!n.ok||!n.body||(o=n.headers.get("content-type"))!=null&&o.includes("text/html"))throw Error("Kein direkter Download. Bitte die Datei lokal auswählen.");const i=n.body.getReader(),r=[];let s=0;for(;;){const{value:f,done:u}=await i.read();if(u)break;if(s+=f.byteLength,s>wS)throw await i.cancel(),Error(ES);r.push(f)}const a=((c=(l=n.headers.get("content-disposition"))==null?void 0:l.match(/filename="?([^";]+)/i))==null?void 0:c[1])||decodeURIComponent(e.pathname.split("/").pop())||"Druckteil";return new File(r,a)}async function rC(t){if(t.size>wS)throw Error(ES);const e=await t.arrayBuffer(),n=new Uint8Array(e,0,Math.min(1,e.byteLength))[0]===80&&new Uint8Array(e)[1]===75;let i;if(n)i=new Float32Array(await nC(e));else{if(e.byteLength<84)throw Error("Keine vollständige STL- oder 3MF-Datei.");i=new tC().parse(e).attributes.position.array}if(!i.length||i.length%9||i.length>54e5||!i.every(Number.isFinite))throw Error("Ungültiges oder zu großes Dreiecksnetz.");const r=[1/0,1/0,1/0],s=[-1/0,-1/0,-1/0];i.forEach((l,c)=>{r[c%3]=Math.min(r[c%3],l),s[c%3]=Math.max(s[c%3],l)});const a=s.map((l,c)=>l-r[c]);if(a.some(l=>l<=0))throw Error("Das Modell hat kein Volumen.");i.forEach((l,c)=>{i[c]=l-r[c%3]});const o={id:"print_"+crypto.randomUUID(),name:t.name.replace(/\.(stl|3mf)$/i,"").trim()||"Druckteil",dims:a,mesh:i,pending:!0,shape:null,drop:null,length:null,extra:null};return zp(o)}function sC(t,e){return t.analysis===2?{...t,mesh:e}:!t.pending&&t.shape==="straight"?{...t,mesh:e}:zp({...t,mesh:e})}function No(t,e){return new Promise((n,i)=>{const r=indexedDB.open("marbles-prints",1);r.onupgradeneeded=()=>r.result.createObjectStore("meshes"),r.onerror=()=>i(r.error),r.onsuccess=()=>{const s=r.result,a=s.transaction("meshes",e===void 0?"readonly":"readwrite"),o=a.objectStore("meshes"),l=e===void 0?o.get(t):e===null?o.delete(t):o.put(e,t);a.oncomplete=()=>{s.close(),n(l.result)},a.onabort=()=>{s.close(),i(a.error)}}})}const Mh={exit:"Auslauf",lost:"Herausgefallen",timeout:"Zeitlimit",stuck:"Stillstand",blocked:"Einlauf blockiert"},vd="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-sm font-bold disabled:opacity-40",aC="px-4 py-2 rounded-full bg-violet-700 text-white text-sm font-bold disabled:opacity-40",Ba=t=>t.toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}),oC=()=>new Worker(new URL("/marvelous-marbles/assets/physics.worker-BTkDjyPI.js",import.meta.url),{type:"module"});function lC({runs:t,entries:e,exits:n}){if(!t.length)return null;const i=t.filter(s=>s.status==="exit"),r=Object.keys(Mh).filter(s=>s!=="exit");return y.jsxs("div",{className:"space-y-3",children:[y.jsxs("div",{className:"flex flex-wrap gap-3 text-sm",children:[y.jsxs("strong",{className:"text-green-800",children:[i.length," von ",t.length," am Auslauf"]}),r.map(s=>y.jsxs("span",{children:[Mh[s]," ",t.filter(a=>a.status===s).length]},s))]}),y.jsx("div",{className:"overflow-auto",children:y.jsxs("table",{className:"w-full text-sm text-center",children:[y.jsx("thead",{className:"bg-slate-100",children:y.jsxs("tr",{children:[y.jsx("th",{className:"p-2",children:"Start"}),y.jsx("th",{children:"Läufe"}),n.map((s,a)=>y.jsxs("th",{className:"p-2",children:["A",a+1]},a)),y.jsx("th",{children:"Ø Austritt"}),y.jsx("th",{children:"Ø Laufzeit*"})]})}),y.jsx("tbody",{children:e.map((s,a)=>{const o=i.filter(c=>c.inlet===a),l=(c,f)=>o.length?Ba(o.reduce((u,d)=>u+d[c],0)/o.length)+f:"–";return y.jsxs("tr",{className:"border-b",children:[y.jsxs("th",{className:"p-2 text-green-800",children:["E",a+1]}),y.jsx("td",{children:t.filter(c=>c.inlet===a).length}),n.map((c,f)=>y.jsx("td",{className:"text-blue-800",children:o.filter(u=>u.outlet===f).length},f)),y.jsx("td",{children:l("final"," m/s")}),y.jsx("td",{children:l("duration"," s")})]},a)})})]})}),y.jsx("p",{className:"text-xs text-slate-500",children:"* Mittelwerte nur für erreichte Ausläufe. Die Tabelle zählt beobachtete Durchläufe. Ein leerer Auslauf kann bei anderen Startbedingungen erreichbar sein."})]})}function cC({model:t,cacheKey:e,active:n,automatic:i,done:r,halt:s}){const[a,o]=_e.useState(0),[l,c]=_e.useState(.45),[f,u]=_e.useState(.25),[d,h]=_e.useState(!1),[m,x]=_e.useState(0),[g,p]=_e.useState(null),[v,S]=_e.useState(!1),[w,b]=_e.useState([]),[E,_]=_e.useState(!1),[M,N]=_e.useState(!1),[T,C]=_e.useState(""),R=_e.useRef(null),D=_e.useRef(!1),U=t.sockets.filter(V=>V.role==="in"),O=t.sockets.filter(V=>V.role==="out"),H=U.length*100,G=_e.useCallback(()=>{D.current=!0,h(!1)},[]);_e.useEffect(()=>{let V=!0,J,q=[];function K(ie){V&&(C(ie),_(!1),S(!1),N(!1),s(),J==null||J.terminate())}async function re(){try{q=await No(e)||[]}catch{q=[]}if(V){if(b([...q]),q.length===H&&!n){r();return}J=oC(),R.current=J,J.onerror=()=>K("Physik konnte nicht geladen werden. Bitte aktualisiere die Seite."),J.onmessage=({data:ie})=>{V&&(ie.type==="ready"&&(N(!0),i&&q.length<H?(J.postMessage({type:"batch",index:q.length}),_(!0)):i&&r()),ie.type==="error"&&K(ie.message||"Berechnung fehlgeschlagen."),ie.type==="shot"&&(p(ie.result),S(!1),D.current=!1,h(ie.result.trace.length>0)),ie.type==="trial"&&ie.index===q.length+1&&(q.push(ie.result),b([...q]),q.length%5===0&&No(e,[...q]).catch(()=>{V&&C("Ergebnisse konnten nur für diese Sitzung gespeichert werden.")}),q.length===H&&(_(!1),r())))},J.postMessage({type:"init",model:t})}}return re().catch(ie=>K(ie.message)),()=>{V=!1,J==null||J.terminate()}},[e,t]);function B(){h(!1),S(!0),p(null),R.current.postMessage({type:"shot",inlet:a,speed:l})}function k(){R.current.postMessage({type:E?"pause":"batch",index:w.length}),_(!E),E&&s()}function X(){h(!1),D.current=!1,x(V=>V+1)}return n?y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]",children:[y.jsxs("div",{children:[y.jsx(yS,{model:t,inlet:a,trace:g==null?void 0:g.trace,playing:d,rate:f,reset:m,onFinish:G}),y.jsxs("p",{className:"text-xs mt-2 text-slate-500",children:["Ziehen zum Drehen · Scrollen zum Zoomen · ",y.jsx("b",{className:"text-green-800",children:"E Eingang"})," · ",y.jsx("b",{className:"text-blue-800",children:"A Ausgang"})]})]}),y.jsxs("div",{className:"space-y-4 text-sm",children:[y.jsx("h3",{className:"font-bold text-base",children:"Einzelkugel · Ø 24,5 mm"}),y.jsxs("label",{className:"block",children:["Einlauf",y.jsx("select",{className:"w-full p-2 mt-1 border rounded-xl",value:a,disabled:v,onChange:V=>{X(),p(null),o(+V.target.value)},children:U.map((V,J)=>y.jsxs("option",{value:J,children:["E",J+1]},J))})]}),y.jsxs("label",{className:"block",children:["Starttempo · ",y.jsxs("b",{children:[Ba(l)," m/s"]}),y.jsx("input",{className:"block w-full mt-2",type:"range",min:"0",max:"1.5",step:".05",value:l,disabled:v,onChange:V=>{X(),c(+V.target.value),p(null)}})]}),y.jsxs("div",{className:"flex gap-2 flex-wrap",children:[y.jsx("button",{className:aC,disabled:!M||v,onClick:B,children:v?"Berechne …":M?"Kugel starten":"Modell laden …"}),y.jsx("button",{className:vd,disabled:!(g!=null&&g.trace.length),onClick:()=>{D.current&&X(),h(!d)},children:d?"Pause":D.current?"Wiederholen":"Weiter"}),y.jsx("button",{className:vd,disabled:!g,onClick:X,children:"Zurücksetzen"})]}),y.jsxs("label",{className:"block",children:["Wiedergabe",y.jsx("select",{className:"ml-2 border p-1 rounded",value:f,onChange:V=>u(+V.target.value),children:[.1,.25,.5,1].map(V=>y.jsxs("option",{value:V,children:[V.toLocaleString("de-DE"),"×"]},V))})]}),g&&y.jsxs("div",{className:"bg-amber-50 rounded-xl p-3 space-y-1",children:[y.jsxs("b",{children:[Mh[g.status]," ",g.outlet>=0?"A"+(g.outlet+1):""]}),y.jsxs("p",{children:["Laufzeit ",Ba(g.duration)," s"]}),y.jsxs("p",{children:["Spitze ",Ba(g.peak)," m/s"]}),g.outlet>=0&&y.jsxs("p",{children:["Austritt ",Ba(g.final)," m/s"]})]})]})]}),T&&y.jsx("p",{role:"alert",className:"text-red-700",children:T}),y.jsxs("div",{className:"border-t pt-4 space-y-3",children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[y.jsxs("h3",{className:"font-bold",children:["Testreihe · ",w.length," / ",H]}),w.length<H?y.jsx("button",{className:vd,disabled:!M,onClick:k,children:E?"Pausieren":w.length?"Test fortsetzen":"Testreihe starten"}):y.jsx("b",{className:"text-green-800",children:"Abgeschlossen"})]}),y.jsx("progress",{className:"w-full accent-violet-600",value:w.length,max:H}),y.jsx("p",{className:"text-xs text-slate-600",children:"100 Läufe pro Einlauf mit 0,20 bis 1,15 m/s und fünf seitlichen Startpositionen. Nach 6 s endet ein Lauf mit Zeitlimit. Große Dateien können mehrere Minuten benötigen. Ergebnisse bleiben auf diesem Gerät."}),y.jsx(lC,{runs:w,entries:U,exits:O})]})]}):E?y.jsxs("div",{className:"rounded-xl bg-violet-50 p-3 text-sm",children:["Druckteiltest im Hintergrund · ",w.length," / ",H," · ",y.jsx("button",{className:"underline",onClick:k,children:"Pausieren"})]}):null}function uC({parts:t,active:e,selected:n,select:i}){var v;const r=_e.useMemo(()=>t.filter(S=>S.mesh&&!S.pending&&S.graph),[t]),[s,a]=_e.useState([]),[o,l]=_e.useState(!1),c=S=>O0+"-"+S.id+"-"+S.graph.ports.map(w=>w.role).join(""),f=r.find(S=>!s.includes(c(S))),u=e&&n?n:(f==null?void 0:f.id)||((v=r[0])==null?void 0:v.id)||"r4",d=r.find(S=>S.id===u),h=d||B0[u]?u:"r4",m=_e.useMemo(()=>d?VR(d):ac(h),[d,h]),x=d?c(d):O0+"-"+h,g=!!d&&!o&&!s.includes(x);_e.useEffect(()=>{e&&!n&&i(h)},[e,n,h,i]);const p=y.jsx(cC,{model:m,active:e,automatic:g,cacheKey:x,halt:()=>l(!0),done:()=>a(S=>S.includes(x)?S:[...S,x])},x);return e?y.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-4",children:[y.jsxs("div",{className:"flex gap-3 items-center justify-between flex-wrap",children:[y.jsx("h2",{className:"text-xl font-bold",children:"Physik · Bauteiltest"}),y.jsxs("select",{"aria-label":"Bauteil testen",value:h,onChange:S=>i(S.target.value),className:"border rounded-xl px-3 py-2 max-w-full",children:[r.length>0&&y.jsx("optgroup",{label:"Druckteile",children:r.map(S=>y.jsx("option",{value:S.id,children:S.name},S.id))}),y.jsx("optgroup",{label:"Standardteile",children:Object.entries(B0).map(([S,w])=>y.jsx("option",{value:S,children:w},S))})]})]}),y.jsxs("p",{className:"text-sm text-slate-600",children:[d?"Berechnung am vollständigen Druckmodell.":"Standardteil mit angenähertem Rinnenprofil."," Rapier simuliert Schwerkraft, Rotation und Kontakt. Reibung und Material sind Schätzwerte. Prüfe den Lauf am echten Teil."]}),p,t.length>r.length&&y.jsx("p",{className:"text-xs",children:"Für weitere Druckteile werden ein gespeichertes Modell und erkannte Ein- und Ausläufe benötigt."})]}):g?p:null}function dC({parts:t,save:e,remove:n,test:i,update:r,simulate:s}){const[a,o]=_e.useState(""),[l,c]=_e.useState(!1),[f,u]=_e.useState("");async function d(h){if(l)return;c(!0);const m=[];for(const x of h)try{const g=await rC(x||await iC(a));await No(g.id,g.mesh).catch(()=>{throw Error("Lokaler Speicher nicht verfügbar oder voll.")}),e(g),x||o("")}catch(g){m.push((x?x.name+" – ":"")+(g instanceof TypeError||g.name==="TimeoutError"?"Download oder Import fehlgeschlagen. Bitte die STL- oder 3MF-Datei lokal auswählen.":g.message))}u(m.join(`
`)),c(!1)}return y.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-3 text-sm",children:[y.jsx("h3",{className:"font-bold text-base",children:"Eigene Druckteile"}),y.jsxs("form",{className:"flex flex-wrap gap-2",onSubmit:h=>{h.preventDefault(),d([null])},children:[y.jsx("input",{type:"url","aria-label":"Direkter Dateilink",placeholder:"https://…/teil.3mf",className:"border rounded-xl px-3 py-2 flex-1 min-w-0",value:a,required:!0,disabled:l,onChange:h=>o(h.target.value)}),y.jsx("button",{disabled:l||!a.trim(),className:"rounded-full bg-violet-700 text-white disabled:opacity-50 font-bold px-4 py-2",children:"Link importieren"}),y.jsxs("label",{className:"cursor-pointer rounded-full bg-violet-50 text-violet-800 font-bold px-4 py-2 focus-within:ring",children:["Dateien auswählen",y.jsx("input",{type:"file",accept:".stl,.3mf",multiple:!0,disabled:l,className:"sr-only",onChange:h=>{const m=Array.from(h.target.files);h.target.value="",m.length&&d(m)}})]})]}),y.jsx("p",{className:"text-xs text-slate-500",children:"STL oder 3MF · bis 20 MB je Datei · lokal auf diesem Gerät gespeichert"}),l&&y.jsx("p",{role:"status",children:"Teile werden eingelesen …"}),f&&y.jsx("p",{role:"alert",className:"text-red-700 whitespace-pre-line",children:f}),y.jsx("ul",{className:"divide-y","aria-live":"polite",children:t.map(h=>{var m;return y.jsxs("li",{className:"flex flex-wrap items-center gap-3 py-3",children:[y.jsx("strong",{className:"flex-1 break-all",children:h.name}),h.restoreFailed?y.jsx("span",{children:"Datei fehlt · Bitte neu importieren"}):h.dims&&!h.mesh?y.jsx("span",{children:"Analyse läuft …"}):h.pending?y.jsx("span",{className:"text-amber-800",children:"Anschlüsse unklar"}):y.jsx("button",{className:"rounded-full bg-violet-700 text-white px-3 py-2 font-bold",onClick:()=>i(h.id),children:"Einbauen"}),h.graph&&h.mesh&&!h.pending&&y.jsx("button",{className:"rounded-full bg-sky-100 text-sky-900 px-3 py-2 font-bold",onClick:()=>s(h.id),children:"Physik testen"}),y.jsx("button",{disabled:l,className:"text-slate-600 underline",onClick:()=>{n(h.id),No(h.id,null).catch(()=>{})},children:"Entfernen"}),h.mesh&&((m=h.graph)==null?void 0:m.ports.length)>0&&y.jsxs("details",{className:"basis-full text-xs",children:[y.jsx("summary",{className:"cursor-pointer text-violet-800",children:"Anschlüsse prüfen"}),y.jsx("p",{className:"my-2",children:"Draufsicht mit Ursprung links oben. Wähle je Öffnung die Verwendung. Nur geometrisch verbundene Wege sind möglich."}),h.graph.ports.map(x=>y.jsxs("label",{className:"flex justify-between py-1",children:[["Rechts","Unten","Links","Oben"][x.dir]," · ",x.xy.join(" / ")," · Ebene ",x.level,y.jsxs("select",{className:"border rounded p-1",value:x.role||"off",onChange:g=>r(MS(h,h.graph.ports.map(p=>p.id===x.id?{...p,role:g.target.value}:p))),children:[y.jsx("option",{value:"off",children:"Unbenutzt"}),y.jsx("option",{value:"in",children:"Einlauf"}),y.jsx("option",{value:"out",children:"Auslauf"})]})]},x.id)),y.jsx("button",{className:"text-violet-800 underline",onClick:()=>r(zp(h)),children:"Automatisch erkennen"})]})]},h.id)})}),t.some(h=>h.pending)&&y.jsx("p",{className:"text-xs text-slate-600",children:"Bei diesen Teilen ist der Kugelweg noch unklar. Sie bleiben in der Liste und werden bei der Planung ausgelassen."})]})}function fC({rows:t,inv:e,limits:n,onStock:i,onLimits:r,plan:s}){function a(o,l,c){var d;const f=o.inv,u={stock:"Bestand",min:"Minimum",max:"Maximum"}[l];return y.jsx("input",{type:"number",min:"0","aria-label":u+" "+o.name,className:"w-full border rounded-lg p-1 text-center text-sm",placeholder:String(c),value:l==="stock"?e[f]??0:((d=n[f])==null?void 0:d[l])??"",onChange:h=>{const m=h.target.value===""?void 0:Number(h.target.value);l==="stock"?i({...e,[f]:m??0}):r({...n,[f]:{...n[f],[l]:m}})}})}return y.jsxs(y.Fragment,{children:[y.jsx("h3",{className:"font-bold",children:"Welche Teile sollen in die Bahn?"}),y.jsxs("p",{className:"text-sm text-slate-600 my-2",children:["Minimum 1 macht ein Teil zur Pflicht. Maximum 0 schließt es aus. Leere Felder lassen den ganzen Bestand zu. ",s.supports?"Die Stützsteine sind nach Format in der Stückliste aufgeschlüsselt.":"Die Stützen sind geschätzt.","Die Regeln gelten für neu berechnete Bahnen."]}),y.jsx("button",{className:"text-sm text-sky-700 mb-3",onClick:()=>r({}),children:"Alle Mengenvorgaben löschen"}),y.jsxs("div",{className:"grid gap-x-2 gap-y-3 items-center text-xs",style:{gridTemplateColumns:"minmax(0,1fr) repeat(3, minmax(44px, 13%)) 12%"},children:[y.jsx("b",{children:"Bauteil"}),y.jsx("b",{children:"Bestand"}),y.jsx("b",{children:"Min."}),y.jsx("b",{children:"Max."}),y.jsx("b",{children:"Plan"}),t.map(o=>{var f,u;const l=o.inv,c=l==="bricks"?s.bricks:l==="kugeln"?1:l==="tunnel"?s.tun:((f=s.used)==null?void 0:f[l])||0;return y.jsxs(Rh.Fragment,{children:[y.jsxs("div",{className:"break-words",children:[y.jsx("span",{style:{color:o.color},children:"● "}),o.name," ",!l.startsWith("print_")&&o.size,((u=n[l])==null?void 0:u.min)>0&&y.jsx("strong",{className:"block text-violet-700",children:"Pflicht"})]}),a(o,"stock",0),a(o,"min",0),a(o,"max",l==="bricks"?"≈":e[l]||0),y.jsx("strong",{className:"text-center",children:s.ok?c:"–"})]},l)})]}),s.error&&y.jsx("p",{role:"alert",className:"mt-4 text-red-700",children:s.error})]})}const H0=200,G0=100,hC=["start","end"],pC=Object.keys(mr),mC={o:0,ost:0,e:0,east:0,0:0,s:1,süd:1,sued:1,south:1,1:1,w:2,west:2,2:2,n:3,nord:3,north:3,3:3},bS=t=>{const e=Ef.find(n=>n.inv===t);return e?e.name:t},wh=t=>typeof t=="number"&&Number.isFinite(t),TS=(t,e)=>!!t&&!!e&&Math.abs(t[0]-e[0])<1e-6&&Math.abs(t[1]-e[1])<1e-6,_d=t=>String(t).split(/[\s,]+/).filter(Boolean);function gC(t){const e=[],n=[],i={id:"",name:"",desc:"",set:"",start:null,sequence:[],tunnels:[]};let r=null;const s=(c,f)=>{for(const u of _d(c)){const d=u.match(/^([A-Za-z0-9]+)(?:\*(\d+))?$/);if(!d){e.push(`Zeile ${f}: „${u}“ ist kein gültiges Teilstück (Beispiel: s8 oder c4r*2).`);continue}const h=d[2]?Number(d[2]):1;if(h<1||h>99){e.push(`Zeile ${f}: „${u}“ – die Anzahl nach * muss zwischen 1 und 99 liegen.`);continue}for(let m=0;m<h;m++)i.sequence.push(d[1])}},a=(c,f)=>{for(const u of _d(c)){const d=Number(u);if(!Number.isInteger(d)||d<1){e.push(`Zeile ${f}: „${u}“ ist kein Tunnel-Index (gezählt ab Teil 1).`);continue}i.tunnels.push(d-1)}},o=(c,f)=>{const u=_d(c);if(u.length!==4){e.push(`Zeile ${f}: „start:“ braucht vier Werte (Spalte Reihe Richtung Start-Ebene), z. B. „start: 0 0 ost 7“.`);return}const d=Number(u[0]),h=Number(u[1]),m=Number(u[3]),x=mC[u[2].toLowerCase()];if(!Number.isInteger(d)||!Number.isInteger(h)){e.push(`Zeile ${f}: Spalte und Reihe müssen ganze Zahlen sein.`);return}if(x==null){e.push(`Zeile ${f}: Richtung „${u[2]}“ ist unbekannt (o/ost, s/süd, w/west, n/nord oder 0–3).`);return}if(!Number.isInteger(m)||m<0){e.push(`Zeile ${f}: Die Start-Ebene muss eine ganze Zahl ab 0 sein.`);return}i.start=[d,h,x,m]};String(t||"").split(/\r?\n/).forEach((c,f)=>{const u=f+1,d=c.replace(/#.*$/,"").trim();if(!d)return;const h=d.match(/^([^\s:]+)\s*:\s*(.*)$/);if(h){const m=h[1].toLowerCase(),x=h[2].trim();r=null,m==="id"?i.id=x:m==="name"?i.name=x:m==="desc"||m==="beschreibung"?i.desc=x:m==="set"?i.set=x:m==="start"?(o(x,u),r="start"):m==="teile"||m==="strecke"||m==="sequenz"?(r="teile",s(x,u)):m==="tunnel"||m==="tunnels"?(r="tunnel",a(x,u)):e.push(`Zeile ${u}: unbekannter Schlüssel „${h[1]}“ (erlaubt: id, name, beschreibung, set, start, teile, tunnel).`);return}r==="teile"?s(d,u):r==="tunnel"?a(d,u):r==="start"?o(d,u):e.push(`Zeile ${u}: „${d}“ steht ohne Schlüssel da – erwartet wird z. B. „teile: …“.`)}),i.id||e.push("Es fehlt die Kennung („id: …“)."),i.name||e.push("Es fehlt der Anzeigename („name: …“)."),i.set||e.push(`Es fehlt das Set („set: …“, bekannt: ${Object.keys(tn).join(", ")}).`),i.start||e.push("Es fehlt die Startposition („start: Spalte Reihe Richtung Ebene“)."),i.sequence.length||e.push("Es fehlt die Teilefolge („teile: start … end“)."),i.desc||n.push("Ohne Beschreibung („beschreibung: …“) bleibt die Modellkarte leer.");const l=AS(i);return{ok:!e.length&&l.ok,model:i,trace:l,errors:[...e,...l.errors],warnings:[...n,...l.warnings]}}function AS(t){const e=[],n=[],i={ok:!1,errors:e,warnings:n,pieces:[],used:{},maxFlat:0,maxFlatRun:0,crossings:0,travel:0,drops:0},r=Array.isArray(t&&t.sequence)?t.sequence:[],s=t&&tn[t.set];s||e.push(`Das Set „${t&&t.set}“ ist unbekannt.`);const a=s?s.inv:{},o=t&&t.start,l=Array.isArray(o)&&o.length===4&&o.every(wh)&&Number.isInteger(o[3])&&o[3]>=0;if(l||e.push("Die Startposition fehlt oder ist unvollständig (Spalte, Reihe, Richtung, Start-Ebene)."),!r.length)return e.push("Die Teilefolge ist leer."),i;const c=[...new Set(r.filter(C=>!mr[C]))];for(const C of c)e.push(`Unbekanntes Teil „${C}“ (bekannt: ${pC.join(", ")}).`);if(c.length||(r[0]!=="start"&&e.push(`Die Folge muss mit dem Startstück beginnen, Teil 1 ist aber „${r[0]}“.`),r[r.length-1]!=="end"&&e.push(`Die Folge muss mit dem Zielstück enden, das letzte Teil ist aber „${r[r.length-1]}“.`),r.forEach((C,R)=>{hC.includes(C)&&!(C==="start"&&R===0||C==="end"&&R===r.length-1)&&e.push(`Teil ${R+1}: „${C}“ darf nur als erstes (start) bzw. letztes (end) Teil stehen.`)}),e.length||!l))return i;const f=new Map,u={},d=[];let h=o[0]+G0,m=o[1]+G0,x=o[2],g=o[3];const p=g;let v=0,S=0,w=0,b=0,E=0,_=null;for(let C=0;C<r.length;C++){const R=r[C],D=mr[R],U=jr(D,h,m,x,g,f,H0,H0);if(!U){const O=g-D.drop<0?`sie rutscht unter Ebene 0 (Ebene ${g}, Rutsche senkt um 1)`:"sie kollidiert mit einem anderen Teil oder verlässt das Raster";return e.push(`Teil ${C+1} (${D.name}, „${R}“): passt nicht – ${O}. Vorherige Teile: ${r.slice(0,C).join(" ")}`),{...i,pieces:d,used:u}}C>0&&!TS(en([0,.5],x,[h,m]),_)&&e.push(`Teil ${C+1} (${D.name}): Der Laufkanal schließt nicht an Teil ${C} an – dort endet der Kanal nicht am Einstieg dieses Teils.`),C<r.length-1&&!D.exit&&e.push(`Teil ${C+1} (${D.name}): hat keinen Ausgang, die Folge kann nicht weitergehen.`);for(const O of U.cells){let H=f.get(O);H||f.set(O,H=new Set);for(const G of U.levels)H.add(G)}if(u[D.inv||"terminal"]=(u[D.inv||"terminal"]||0)+1,d.push({k:R,ox:h,oy:m,dir:x,level:g,drop:D.drop,len:D.len,crossing:U.crossing,def:D,cells:U.cells.map(O=>O.split(",").map(Number))}),b+=U.crossing,S=Math.max(S,v),v=D.drop?0:v+D.len,D.drop&&w++,E+=D.len,g-=D.drop,D.exit){const O=en([D.exit[0],D.exit[1]],x,[h,m]),H=yp(x,D.exit[2]);_=en([0,.5],H,O),h=O[0],m=O[1],x=H}else _=null}g!==0&&e.push(g>0?`Die Bahn endet auf Ebene ${g} statt auf 0: Bei Start-Ebene ${p} fehlen ${g} Rutsche(n).`:`Die Bahn rutscht unter Ebene 0 (Ende auf Ebene ${g}).`),p===0&&n.push("Start-Ebene 0: Ohne Gefälle rollt die Kugel nicht von selbst."),p>20&&n.push(`Höchster Turm: ${p} Bausteine (rund ${Math.round(p*1.9)} cm) – baut ihn an eine Wand und mit breiten Stützen.`);for(const C of Object.keys(u)){const R=u[C],D=a[C]||0;R>D&&e.push(`Bestand: ${R}× ${bS(C)} nötig, im Set „${t.set}“ sind nur ${D}.`)}const M=Math.max(S,v);M>40?n.push(`${Math.round(M)} Noppen ohne Gefälle am Stück (rund ${Math.round(M*1.6)} cm): Die Kugel wird dort sehr langsam, besser eine zusätzliche Rutsche einbauen.`):M>24&&n.push(`${Math.round(M)} Noppen ohne Gefälle am Stück: Die Kugel wird dort sichtbar langsamer.`);const N=Array.isArray(t.tunnels)?t.tunnels:[],T=new Set;for(const C of N){if(!Number.isInteger(C)||C<0||C>=d.length){e.push(`Tunnel-Index ${C+1}: Es gibt nur ${d.length} Teile.`);continue}if(T.has(C)){n.push(`Tunnel-Index ${C+1} ist doppelt angegeben.`);continue}T.add(C);const R=d[C];R.def.tun||e.push(`Tunnel-Index ${C+1} (${R.def.name}): Auf dieses Teil passt kein Tunneldach – nur mittlere/lange Bahnen und Rutschen.`)}return T.size>(a.tunnel||0)&&e.push(`Bestand: ${T.size} Tunneldächer eingeplant, im Set „${t.set}“ sind nur ${a.tunnel||0}.`),T.size>0&&T.size<2&&d.length>20&&n.push("Nur ein Tunneldach auf dieser langen Bahn – es gäbe mehr Spannung."),{ok:!e.length,errors:e,warnings:n,pieces:d,used:u,startLevel:p,maxFlat:S,maxFlatRun:M,crossings:b,travel:E,drops:w,occupancy:f}}function xC(t,e){const n=[],i=[],r=u=>({ok:!n.length,errors:n,warnings:i,...u});if(!t||!t.ok)return n.push(t&&t.error||"Der Plan ist unvollständig."),r({});const s=t.pieces||[];if(!s.length)return n.push("Der Plan enthält keine Teile."),r({});s[0].k!=="start"&&n.push(`Der Plan beginnt mit „${s[0].k}“ statt mit dem Startstück.`),s[s.length-1].k!=="end"&&n.push(`Der Plan endet mit „${s[s.length-1].k}“ statt mit dem Zielstück.`);let a=t.startLevel;for(let u=0;u<s.length;u++){const d=s[u],h=mr[d.k];if(!h){n.push(`Teil ${u+1}: unbekanntes Teil „${d.k}“.`);continue}d.level!==a&&n.push(`Teil ${u+1} (${h.name}): liegt auf Ebene ${d.level}, erwartet war ${a}.`),d.drop!==h.drop&&n.push(`Teil ${u+1} (${h.name}): Gefälle ${d.drop} passt nicht zum Katalog (${h.drop}).`),(!wh(d.ox)||!wh(d.oy))&&n.push(`Teil ${u+1} (${h.name}): Position fehlt.`),a-=d.drop;const m=s[u+1];m&&(d.exitPt?TS(d.exitPt,m.entry)||n.push(`Teil ${u+1} → ${u+2}: Der Laufkanal hat eine Lücke (Ausgang trifft den Einstieg nicht).`):n.push(`Teil ${u+1} (${h.name}): Ausgang fehlt, obwohl Teil ${u+2} folgt.`),Math.abs(d.level-m.level)>1&&n.push(`Teil ${u+1} → ${u+2}: Ebenensprung von ${d.level} auf ${m.level}.`))}a!==0&&n.push(`Der Plan endet auf Ebene ${a} statt auf 0.`);const o=t.profile||[];(!o.length||o[o.length-1][1]!==0)&&n.push("Das Höhenprofil endet nicht auf Ebene 0.");for(let u=1;u<o.length;u++)if(o[u][1]>o[u-1][1]){n.push("Das Höhenprofil steigt an – die Kugel müsste bergauf.");break}const l=t.bbox||[0,0,0,0];l[2]>0&&l[3]>0||n.push("Die Bounding-Box der Bahn ist leer.");for(const u of s)if(u.bx<l[0]-1e-6||u.by<l[1]-1e-6||u.bx+u.bw>l[0]+l[2]+1e-6||u.by+u.bh>l[1]+l[3]+1e-6){n.push(`Teil „${u.k}“ liegt außerhalb der Bounding-Box.`);break}const c=t.stats||{};if(c.trackUsed!==s.length-2&&n.push(`Statistik: ${c.trackUsed} Bahnelemente gezählt, ${s.length-2} im Plan.`),c.crossings!==s.filter(u=>u.crossing).length&&n.push("Statistik: Die Zahl der Über-/Unterführungen passt nicht zum Plan."),t.travel>0||n.push("Die Kugel hätte keine Strecke zu rollen."),!Array.isArray(t.towers))n.push("Die Stütztürme fehlen im Plan.");else for(const u of t.towers)u.h>0||n.push("Ein Stützturm hat die Höhe 0."),Array.isArray(u.cell)||n.push("Ein Stützturm hat keine Position.");const f=e||(t.set&&tn[t.set]?tn[t.set].inv:null);if(f){for(const u of Object.keys(t.used||{}))(t.used[u]||0)>(f[u]||0)&&n.push(`Bestand: ${t.used[u]}× ${bS(u)} im Plan, nur ${f[u]||0} im Set.`);(t.tun||0)>(f.tunnel||0)&&n.push(`Bestand: ${t.tun} Tunneldächer, nur ${f.tunnel||0} im Set.`)}return t.maxFlat>40?i.push(`Lange Flachstrecke (${Math.round(t.maxFlat)} Noppen) – die Kugel wird dort sehr langsam.`):t.maxFlat>24&&i.push(`Flachstrecke von ${Math.round(t.maxFlat)} Noppen – die Kugel wird dort langsamer.`),r({})}const vC=[`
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
`],_C=[{id:"erste-runde",name:"Erste Runde",desc:"Kleine Treppen-Bahn für den Anfang: zwei Rutschen, vier Kurven, ganz ohne Kreuzungen.",set:"mini45",start:[0,0,0,2],sequence:["start","s2","c2r","r2","c2l","s2","c2r","r2","c2l","end"],tunnels:[]},{id:"schlangenweg",name:"Schlangenweg",desc:"Schlängelt sich über drei Ebenen, mit großer Kehre und weiten Kurven.",set:"basis123",start:[0,0,0,3],sequence:["start","s4","c4r","r4","c4l","s2","w6","r4","c4l","s2","r2","c2r","s2","end"],tunnels:[3,7]},{id:"wilde-achterbahn",name:"Wilde Achterbahn",desc:"Vier Ebenen, Wenderutsche und mehrere Über-/Unterführungen – hier kreuzt sich die Bahn selbst!",set:"maxi213",start:[0,0,0,4],sequence:["start","s8","cr4r","s4","wr6","r4","c4r","s2","cr4l","s2","end"],tunnels:[1]},{id:"tunnel-strecke",name:"Tunnel-Strecke",desc:"Lange Geraden, drei Tunnel und ein Kreuzungs-Teil: Zum Schluss fährt die Kugel unter der Start-Geraden hindurch!",set:"maxi213",start:[0,0,0,3],sequence:["start","s8","x2","r4","c4r","s4","r2","c2r","s4","r4","c2r","s2","s8","c2l","s2","end"],tunnels:[1,5,9]},{id:"mega-wirbel",name:"Mega-Wirbel",desc:"Fünf Ebenen spiralförmig ineinander: Die Bahn windet sich um sich selbst nach unten.",set:"mega585",start:[0,0,0,5],sequence:["start","s8","c4r","r4","c4r","r4","c4r","r4","c4r","r2","c2r","r2","c2l","s2","end"],tunnels:[1]}];function SC(){return vC.map((t,e)=>{const n=gC(t),i={...n.model,parsed:n};return n.ok||(i.id=i.id||"bahn-"+(e+1),i.name=i.name||"Bahn "+(e+1),i.desc=i.desc||"Diese Bahn konnte nicht gelesen werden.",i.set=tn[i.set]?i.set:"mega585"),i})}const yC=[..._C,...SC()];function MC(t){if(t.parsed&&!t.parsed.ok)return{error:"Bahn-Notation: "+t.parsed.errors.join(" ")};const e=tn[t.set];if(!e)return{error:"Modell „"+t.name+"“: Das Set „"+t.set+"“ ist unbekannt."};const n=e.inv,i=AS(t);if(!i.ok)return{error:"Modell „"+t.name+"“: "+i.errors.join(" ")};const r=h_(p_(t.id)),s=m_({pieces:i.pieces,used:i.used,occ:i.occupancy,maxFlat:i.maxFlat,startLevel:i.startLevel},n,r,t.tunnels);s.name=t.name;const a=s.bbox[0],o=s.bbox[1],l=f=>[f[0]-a,f[1]-o];for(const f of s.pieces)f.ox-=a,f.oy-=o,f.entry=l(f.entry),f.exitPt&&(f.exitPt=l(f.exitPt)),f.chan=f.chan.map(l),f.path=f.path.map(u=>u.line?{line:[l(u.line[0]),l(u.line[1])]}:{arc:{c:l(u.arc.c),r:u.arc.r,a0:u.arc.a0,a1:u.arc.a1}}),f.cells=f.cells.map(l),f.bx-=a,f.by-=o;for(const f of s.towers)f.cell=l(f.cell);s.bbox=[0,0,s.bbox[2],s.bbox[3]];const c=xC(s,n);return c.ok?(s.checks={ok:c.ok,errors:c.errors,warnings:c.warnings},s.isModel=!0,s.modelId=t.id,s.modelDesc=t.desc,s.set=t.set,s):{error:"Modell „"+t.name+"“ ist nicht baubar: "+c.errors.join(" ")}}const Ot=Tn/Qe,Er=xn/Qe,oc=Ot,V0=.24,W0=.17,lc=_h/(2*Qe),j0=.9,Qa=Ot-.04,Do=new Y(0,0,1),RS=(t,e,n)=>Math.max(e,Math.min(n,t));function wC(t){const e=[],n=[0];let i=0;const r=(o,l)=>{if(e.length){const c=e[e.length-1],f=Math.hypot(o-c[0],l-c[1]);if(f<1e-6)return;i+=f}e.push([o,l]),n.push(i)};for(const o of t.path||[])if(o.line){const l=o.line[0],c=o.line[1],f=Math.hypot(c[0]-l[0],c[1]-l[1]),u=Math.max(1,Math.ceil(f/.4));for(let d=e.length?1:0;d<=u;d++)r(l[0]+(c[0]-l[0])*d/u,l[1]+(c[1]-l[1])*d/u)}else if(o.arc){const{c:l,r:c,a0:f,a1:u}=o.arc,d=Math.abs(u-f),h=Math.max(4,Math.ceil(d/5)),m=Math.PI/180;for(let x=e.length?1:0;x<=h;x++){const g=(f+(u-f)*x/h)*m;r(l[0]+Math.cos(g)*c,l[1]+Math.sin(g)*c)}}const s=t.level*Ot+Er,a=e.map((o,l)=>{const c=i>0?n[l]/i:0;return{p:new Y(o[0],o[1],s-(t.k==="rocker"?1.6*c*(1-c)*Ot:t.drop*c*Ot)),t:null}});for(let o=0;o<a.length;o++){const l=a[Math.max(0,o-1)],c=a[Math.min(a.length-1,o+1)];a[o].t=c.p.clone().sub(l.p).normalize()}return{pts:a,total:i}}function EC(){return SS().map(([t,e])=>[t/Qe,e/Qe])}function bC(t,e){const n=[],i=[],r=t.length,s=e.length;for(let l=0;l<r;l++){const c=t[l],f=new Y().crossVectors(Do,c.t).normalize();for(let u=0;u<s;u++){const d=c.p.clone().addScaledVector(f,e[u][0]).addScaledVector(Do,e[u][1]);n.push(d.x,d.y,d.z)}}for(let l=0;l<r-1;l++)for(let c=0;c<s;c++){const f=l*s+c,u=l*s+(c+1)%s,d=(l+1)*s+(c+1)%s,h=(l+1)*s+c;i.push(f,u,d,f,d,h)}const a=e.map(l=>new Ve(l[0],l[1])),o=Ip.triangulateShape(a,[]);for(const l of o)i.push(l[0],l[2],l[1]),i.push((r-1)*s+l[0],(r-1)*s+l[1],(r-1)*s+l[2]);return{positions:n,indices:i}}function CS(t,e,n){const{positions:i,indices:r}=bC(t,e);if(n!=null)for(let a=0;a<i.length;a+=e.length*3)i[a+2]=n,i[a+5]=n;const s=new sn;return s.setAttribute("position",new zt(i,3)),s.setIndex(r),s.computeVertexNormals(),s}function X0(t,e,n){const r=RS(n/(e||1),0,1)*(t.length-1),s=Math.min(t.length-2,Math.floor(r)),a=r-s,o=t[s],l=t[s+1];return{p:o.p.clone().lerp(l.p,a),t:o.t.clone().lerp(l.t,a).normalize()}}function TC(){const t=new Js(V0,V0,W0,14);return t.translate(0,0,W0/2),t.rotateX(Math.PI/2),t}const PS=TC();function Hp(t,e,n,i,r){const s=new St(PS,r);s.position.set(e,n,i),s.castShadow=!0,t.add(s)}function AC(t,e,n,i){const r=new Ei,s=Math.min(1.5,n/2),a=n/2+(t.shift||0),o=a-s,l=a+s,c=10,f=[];for(let v=0;v<=c;v++){const S=X0(e,n,o+(l-o)*(v/c));f.push({p:S.p.clone().addScaledVector(Do,.1),t:S.t})}const u=oc-Er-.06,d=u+1.18,h=14/Qe,m=14/Qe,x=[[-1,d],[1,d],[1,u],[h,u]];for(let v=0;v<=8;v++){const S=v/8*Math.PI;x.push([Math.cos(S)*h,u+Math.sin(S)*m])}x.push([-1,u]);const g=CS(f,x),p=new St(g,i);p.castShadow=!0,p.receiveShadow=!0,r.add(p);for(const v of[.18,.5,.82]){const S=X0(e,n,o+(l-o)*v),w=new Y().crossVectors(Do,S.t).normalize();for(const b of[-.5,.5])Hp(r,S.p.x+w.x*b,S.p.y+w.y*b,S.p.z+.1+d,i)}return r}function RC(t,e,n){const i=en([3,3],e.dir,[e.ox,e.oy]),r=(e.level-e.drop)*Ot,s=new St(new Gn(1.8,1.8,oc),n);s.position.set(i[0],i[1],r+oc/2),s.castShadow=!0,s.receiveShadow=!0,t.add(s);for(const a of[-.45,.45])for(const o of[-.45,.45])Hp(t,i[0]+a,i[1]+o,r+oc,n)}function CC(t,e){const n=new Ei,i=(t.k==="start"?t.level:0)*Ot+Er,r=t.bx+t.bw/2,s=t.by+t.bh/2,a=new St(new Gn(t.bw,t.bh,Er),e);if(a.position.set(r,s,i-Er/2),a.castShadow=!0,a.receiveShadow=!0,n.add(a),t.k==="start"){const o=new St(new kp(.88,.13,10,24),e);o.rotation.x=Math.PI/2,o.position.set(r,s,i+.42),o.castShadow=!0,n.add(o);const l=new St(new Js(.5,.44,.16,20),e);l.position.set(r,s,i+.26),n.add(l)}else{const o=new St(new Js(.88,.88,.55,24,1,!0),e);o.position.set(r,s,i+.28+.275),o.castShadow=!0,n.add(o);const l=new St(new Js(.88,.88,.1,24),e);l.position.set(r,s,i+.33),l.receiveShadow=!0,n.add(l)}return n}function PC(t,e){const n=new Ei,i=t.width||1,r=t.cell[0]+i/2,s=t.cell[1]+i/2;for(let o=0;o<t.h;o++){const l=new St(new Gn(j0*i,j0*i,Qa),e);l.position.set(r,s,o*Ot+Qa/2),l.castShadow=!0,l.receiveShadow=!0,n.add(l)}const a=t.h*Ot-(Ot-Qa);for(const o of[-.22,.22])for(const l of[-.22,.22])Hp(n,r+o*i,s+l*i,a,e);return n}function NC(t){var x,g,p,v;const e=new Ei,n=new Ki({color:"#008D36",roughness:.85}),i=(x=t.network)!=null&&x.plates?0:.6,[r,s,a,o]=t.bbox,l=a+2*i,c=o+2*i,f=new St(new Gn(l,c,.35),n);if(f.position.set(r+a/2,s+o/2,-.175),f.receiveShadow=!0,e.add(f),(g=t.network)!=null&&g.plates)for(let S=1;S<t.network.plates;S++){const w=new St(new Gn(.07,o,.02),new Ki({color:"#064e3b"}));w.position.set(20*S,o/2,0),e.add(w)}const u=new Set;if(t.supports||(p=t.network)!=null&&p.plates)for(const S of t.towers)for(let w=0;w<S.width;w++)for(let b=0;b<S.width;b++)u.add(S.cell[0]+w+","+(S.cell[1]+b));for(const S of t.pieces){if(S.level-S.drop>0)continue;if((v=t.network)!=null&&v.plates){for(let N=S.bx;N<S.bx+S.bw;N++)for(let T=S.by;T<S.by+S.bh;T++)u.add(N+","+T);continue}const b=S.def.blk[0],E=S.def.blk[1],_=S.def.blk[2],M=S.def.blk[3];for(let N=0;N<_;N++)for(let T=0;T<M;T++){const C=en([b+N,E+T],S.dir,[S.ox,S.oy]);u.add(C[0]+","+C[1])}}const d=[];for(let S=Math.floor(r-i);S<r+a+i;S++)for(let w=Math.floor(s-i);w<s+o+i;w++)u.has(S+","+w)||d.push([S+.5,w+.5]);const h=new K_(PS,n,d.length),m=new yt;return d.forEach((S,w)=>{m.makeTranslation(S[0],S[1],0),h.setMatrixAt(w,m)}),h.castShadow=!0,h.receiveShadow=!0,e.add(h),e}function DC(t,e){const n=e||{},i=new Ei,r=[],s=[],a=[];if(i.add(NC(t)),n.showTowers!==!1){const o=new Ki({color:"#F4F4F0",roughness:.7});if(t.supports)for(const l of t.supports.blocks){const c=new St(new Gn(l.w-.04,l.h-.04,Qa),o);c.position.set(l.x+l.w/2,l.y+l.h/2,l.z*Ot+Qa/2),c.castShadow=!0,c.receiveShadow=!0,i.add(c)}else for(const l of t.towers)i.add(PC(l,o))}if(t.pieces.forEach((o,l)=>{var d;o.fork&&((d=t.network.edges[n.routeIndex])==null?void 0:d.outlet)===o.goals[1]&&(o={...o,...o.fork});const c=o.k==="start"||o.k==="end"?Mo.start:o.def.color||Mo[o.k],f=new Ki({color:c,roughness:.45,metalness:.02}),u=new Ei;if(u.userData={index:l,mat:f},o.k==="start"||o.k==="end")u.add(CC(o,f));else if(o.def.shape==="network"){const h=new sn;h.setAttribute("position",new Sn(o.def.mesh,3)),h.computeVertexNormals();const m=new St(h,f);m.scale.set(1/Qe,1/Qe,1/Qe),m.position.set(o.bx+o.def.offset[0],o.by+o.def.offset[1],(o.base||0)*Ot),u.add(m)}else{const{pts:h,total:m}=wC(o);let x;o.def.mesh?(x=new sn,x.setAttribute("position",new Sn(o.def.mesh.slice(),3)),o.def.offset&&(x.scale(1/Qe,1/Qe,1/Qe),x.rotateZ(-o.def.forward*Math.PI/2),x.translate(o.def.offset[0],o.def.offset[1],-o.drop*Ot)),o.def.offset||x.scale(1,1,Ot),x.rotateZ(o.dir*Math.PI/2),x.translate(o.ox,o.oy,o.level*Ot),x.computeVertexNormals()):x=CS(h,EC(),t.supports&&o.drop&&o.k!=="rocker"?(o.level-o.drop)*Ot:null);const g=new St(x,f);if(g.castShadow=!0,g.receiveShadow=!0,u.add(g),!o.def.mesh&&(o.k==="w6"||o.k==="wr6"||o.def.shape==="w6")&&RC(u,o,f),o.def.cross)for(const v of[[1,0],[1,2]]){const S=en(v,o.dir,[o.ox,o.oy]),w=o.level*Ot+Er,b=new St(new Gn(1.55,.3,.05),f);b.position.set(S[0],S[1],w+.02),b.rotation.z=Math.atan2(yo[o.dir][1],yo[o.dir][0]),u.add(b)}if(o.tunnel){const v=new Ki({color:"#607D8B",roughness:.55});u.add(AC(o,h,m,v))}const p=Math.max(1,Math.floor(h.length/24));for(let v=0;v<h.length;v+=p){const S=h[v].p.clone().addScaledVector(Do,lc),w=s[s.length-1];(!w||w.x!==S.x||w.y!==S.y||w.z!==S.z)&&(s.push(S),a.push(l))}}if(o.k==="start"){const h=new Y(o.bx+o.bw/2,o.by+o.bh/2,o.level*Ot+Er+lc);s.push(h,h.clone().add(new Y(.9*So[o.dir][0],.9*So[o.dir][1],0))),a.push(l,l)}if(o.k==="end"){const h=new Y(o.bx+o.bw/2,o.by+o.bh/2,Er+lc);s.push(h),a.push(l)}i.add(u),r.push(u)}),t.network){const o=t.network.edges[n.routeIndex]||t.network.edges[0],l=t.pieces.findIndex(h=>h.factory||h.def.shape==="network"),c=t.pieces[l],f=[],u=[],d=h=>a.forEach((m,x)=>{h(t.pieces[m])&&(f.push(s[x]),u.push(m))});d(h=>h.inlet===o.inlet),c.factory&&d(h=>h.factory);for(const[h,m,x]of o.path)f.push(new Y(h+c.bx,m+c.by,x/Qe+(c.base||0)*Ot)),u.push(l);return d(h=>{var m;return!h.factory&&(h.outlet===o.outlet||((m=h.goals)==null?void 0:m.includes(o.outlet)))}),{root:i,pieceGroups:r,marblePts:f,marbleIdx:u}}return{root:i,pieceGroups:r,marblePts:s,marbleIdx:a}}function LC(t){const e=[0];for(let i=1;i<t.length;i++)e.push(e[i-1]+t[i].distanceTo(t[i-1]));return{total:e[e.length-1]||1,cum:e,posAt(i){const r=RS(i,0,this.total);let s=1;for(;s<e.length-1&&e[s]<r;)s++;const a=e[s]-e[s-1]||1,o=(r-e[s-1])/a;return new Y().lerpVectors(t[s-1],t[s],o)}}}const Sd=(t,e,n)=>Math.max(e,Math.min(n,t));function IC({plan:t,routeIndex:e=0,az:n=0,el:i=28,zoom:r=1,marble:s=!0,showTowers:a=!0,upto:o,hl:l,mini:c=!1}){const f=_e.useRef(null),u=_e.useRef({}).current;_e.useEffect(()=>{const h=f.current;if(!h)return;const m=new vS({antialias:!0});m.setPixelRatio(Math.min(window.devicePixelRatio,2)),m.shadowMap.enabled=!0,m.shadowMap.type=x_,m.outputColorSpace=bn,h.appendChild(m.domElement);const x=new G_;x.background=new tt("#F2F7FA"),x.fog=new Dp("#F2F7FA",90,220);const g=new $n(42,1,.1,500),p=new iS("#dfeaf5","#cbb9a4",1.05);x.add(p);const v=new xh("#fff4e0",1.5);v.position.set(18,26,12),v.castShadow=!0,v.shadow.mapSize.set(2048,2048),v.shadow.camera.near=1,v.shadow.camera.far=140;const S=34;v.shadow.camera.left=-S,v.shadow.camera.right=S,v.shadow.camera.top=S,v.shadow.camera.bottom=-S,v.shadow.bias=-4e-4,x.add(v);const w=new xh("#cfe3ff",.45);w.position.set(-14,18,-10),x.add(w);const b=new St(new lu(lc,24,18),new Ki({color:"#33424E",roughness:.25,metalness:.15}));b.castShadow=!0,b.visible=!1,x.add(b),Object.assign(u,{renderer:m,scene:x,camera:g,marbleMesh:b,group:null,track:null,dist:0,speed:5.5,center:null,baseDist:40});const E=()=>{const C=h.clientWidth,R=h.clientHeight||400;C&&(m.setSize(C,R),g.aspect=C/R,g.updateProjectionMatrix())},_=new ResizeObserver(E);_.observe(h),E();let M=0;const N=new PE,T=()=>{M=requestAnimationFrame(T);const C=Math.min(N.getDelta(),.05);u.track&&b.visible&&(u.dist=(u.dist+u.speed*C)%Math.max(u.builtDist||u.track.total,.001),b.position.copy(u.track.posAt(u.dist))),m.render(x,g)};return T(),()=>{cancelAnimationFrame(M),_.disconnect(),u.group&&K0(u.group),m.dispose(),h.removeChild(m.domElement),u.group=null,u.center=null}},[u]),_e.useEffect(()=>{if(!t||!t.ok||!u.scene)return;u.group&&(u.scene.remove(u.group),K0(u.group));const h=DC(t,{showTowers:a,routeIndex:e});h.root.rotation.x=-Math.PI/2,u.scene.add(h.root),u.group=h.root,u.pieceGroups=h.pieceGroups;const m=h.marblePts.map(S=>new Y(S.x,S.y,S.z).applyAxisAngle(new Y(1,0,0),-Math.PI/2));u.track=LC(m),u.marbleIdx=h.marbleIdx,u.dist=0,u.builtDist=u.track.total;const[x,g,p,v]=t.bbox;u.center=new Y(x+p/2,t.startLevel*Ot/2,g+v/2).applyAxisAngle(new Y(1,0,0),-Math.PI/2),u.baseDist=Math.max(p,v,t.startLevel*Ot)*1.55+6},[t,a,u,e]);const d=h=>{if(!u.track||!u.marbleIdx)return 1/0;if(h==null)return u.track.total;let m=0;for(let x=0;x<u.marbleIdx.length;x++)u.marbleIdx[x]<=h&&(m=u.track.cum[x]);return m};return _e.useEffect(()=>{if(!u.center||!u.camera)return;const h=u.center,m=u.baseDist*Sd(r,.35,3),x=(n%(2*Math.PI)+2*Math.PI)%(2*Math.PI),g=Sd(i,3,88)*Math.PI/180,p=new Y(Math.sin(x)*Math.cos(g),Math.sin(g),Math.cos(x)*Math.cos(g));u.camera.position.copy(h).addScaledVector(p,m),u.camera.up.set(0,1,0),u.camera.lookAt(h)},[n,i,r,t,u]),_e.useEffect(()=>{const h=o??1/0;if(u.pieceGroups)for(const m of u.pieceGroups){const x=m.userData.index<=h,g=m.userData.mat;g.transparent=!x||l!=null,g.opacity=x?l!=null&&m.userData.index!==l?.35:1:.1,g.depthWrite=x,l!=null&&m.userData.index===l?(g.emissive=new tt("#FF9800"),g.emissiveIntensity=.45):(g.emissive=new tt("#000000"),g.emissiveIntensity=0),g.needsUpdate=!0}u.track&&t&&(u.builtDist=o==null?u.track.total:d(Sd(h,0,t.pieces.length-1)),u.dist=0)},[o,l,t,u]),_e.useEffect(()=>{u.marbleMesh&&(u.marbleMesh.visible=!!s&&t&&t.ok&&(o==null||o>=1))},[s,t,o,u]),y.jsx("div",{ref:f,className:"w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#F2F7FA]",style:c?{height:170}:{height:"min(72vh, 620px)",minHeight:320}})}function K0(t){t.traverse(e=>{e.geometry&&e.geometry.dispose&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose&&i.dispose())})}function kC({plan:t,upto:e,hl:n,mini:i}){const[r,s,a,o]=t.bbox;return y.jsxs("svg",{viewBox:[r-1,s-1,a+2,o+2].join(" "),className:"w-full",style:{maxHeight:i?150:500},role:"img","aria-label":"Bauplan in der Draufsicht",children:[y.jsx("rect",{x:r,y:s,width:a,height:o,fill:"#e2eadf"}),t.pieces.map((l,c)=>y.jsxs("g",{opacity:e!=null&&c>e?.14:1,children:[y.jsx("rect",{x:l.bx,y:l.by,width:l.bw,height:l.bh,rx:".16",stroke:"white",strokeWidth:".08",fill:n===c?"#ea580c":l.def.color||Mo[l.k]||"#475569"}),y.jsx("text",{x:l.bx+l.bw/2,y:l.by+l.bh/2,fontSize:".78",fontWeight:"bold",textAnchor:"middle",dominantBaseline:"central",fill:"#0f172a",stroke:"white",strokeWidth:".16",paintOrder:"stroke",children:c+1})]},c))]})}function yd(t){return y.jsx(g_,{fallback:y.jsx(kC,{...t}),children:y.jsx(IC,{...t})})}const UC=t=>{let e="",n=t+1;for(;n>0;)n--,e=String.fromCharCode(65+n%26)+e,n=Math.floor(n/26);return e},Md=t=>"Spalte "+UC(t[0])+", Reihe "+(t[1]+1),FC=["nach Osten →","nach Süden ↓","nach Westen ←","nach Norden ↑"],wd={anleitung:{label:"🏗️ Anleitung",az:.61,el:28,hint:"Schräge Ansicht wie in der Bauanleitung"},draufsicht:{label:"🗺️ Draufsicht",az:0,el:88,hint:"Von oben, wie ein Bauplan"},vogel:{label:"🦅 Vogelperspektive",az:2.2,el:55,hint:"Steil von oben schräg"},seite:{label:"👀 Seitansicht",az:Math.PI/2,el:8,hint:"Fast auf Augenhöhe"}};function OC({plan:t}){const e=t.profile,n=Math.max(2,t.startLevel),i=o=>8+o/Math.max(1,t.travel)*284,r=o=>82-o/n*70,s=e.map(o=>i(o[0])+","+r(o[1])).join(" "),a="8,84 "+s+" "+i(t.travel)+",84";return y.jsxs("svg",{viewBox:"0 0 300 92",className:"w-full h-auto",children:[y.jsx("rect",{x:0,y:0,width:300,height:92,fill:"transparent"}),y.jsx("polygon",{points:a,fill:"#66BB6A33"}),y.jsx("polyline",{points:s,fill:"none",stroke:"#43A047",strokeWidth:2.2,strokeLinejoin:"round"}),e.filter((o,l)=>l>0&&o[1]<e[l-1][1]).map((o,l)=>y.jsx("circle",{cx:i(o[0]),cy:r(o[1]),r:2.4,fill:"#2E7D32"},l)),[0,...Array(n).keys()].filter((o,l,c)=>c.indexOf(o)===l).map(o=>y.jsx("text",{x:3,y:r(o)+3,fontSize:8,fill:"#78909C",children:o},o)),y.jsxs("text",{x:8,y:10,fontSize:9,fill:"#455A64",fontWeight:"bold",children:["Höhenprofil: Start auf Ebene ",t.startLevel]}),y.jsx("text",{x:292,y:90,fontSize:9,fill:"#455A64",textAnchor:"end",children:"Ziel: Ebene 0"})]})}const Ed=({v:t,label:e})=>y.jsxs("span",{className:"whitespace-nowrap",children:[y.jsx("span",{className:"text-amber-500",children:"★".repeat(Math.round(t))}),y.jsx("span",{className:"text-slate-300",children:"★".repeat(5-Math.round(t))}),e?y.jsx("span",{className:"ml-1 text-xs text-slate-500",children:e}):null]}),Ct=({children:t,tone:e})=>y.jsx("span",{className:"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold "+(e||"bg-slate-100 text-slate-700"),children:t});function BC(){try{const t=localStorage.getItem("hubelino-gen-v1");if(t)return JSON.parse(t)}catch{}return null}function zC(t){try{localStorage.setItem("hubelino-gen-v1",JSON.stringify(t,(e,n)=>e==="mesh"||e==="restoreFailed"?void 0:n))}catch{}}const bd=()=>Math.random().toString(36).slice(2,8);function HC({temporary:t=!1}){var De,ze,I,A,Z,le,$,ue,me;const e=_e.useMemo(()=>t?null:BC(),[t]),[n,i]=_e.useState((e==null?void 0:e.size)||"gross"),[r,s]=_e.useState((e==null?void 0:e.style)||"gemischt"),[{counts:a,extras:o},l]=_e.useState(()=>pg(e)),c=_e.useMemo(()=>yf(a,o),[a,o]);function f(L,W){l({counts:L,extras:W}),Q(null)}const u={counts:a,extras:o,change:f},[d,h]=_e.useState((e==null?void 0:e.parts)||[]),m=_e.useMemo(()=>d.filter(L=>!L.pending&&(!L.dims||L.mesh)),[d]),x=[...Ef,...m.map(L=>L.shape==="network"?d_(L):f_(L))];_e.useEffect(()=>{let L=!0;const W=d.filter(ce=>!ce.mesh&&ce.dims&&!ce.restoreFailed);if(W.length)return Promise.all(W.map(async ce=>{try{const ye=await No(ce.id);if(ye)return sC(ce,ye)}catch{}return{...ce,restoreFailed:!0}})).then(ce=>{L&&h(ye=>ye.map(F=>ce.find(se=>se.id===F.id)||F))}),()=>{L=!1}},[d]);const[g,p]=_e.useState((e==null?void 0:e.limits)||{}),[v,S]=_e.useState(!!(e!=null&&e.multi)),w=Object.entries(a).reduce((L,[W,ce])=>{var ye;return L+ce*(((ye=tn[W])==null?void 0:ye.plates)||0)},0),[b,E]=_e.useState((e==null?void 0:e.seed)||bd()),[_,M]=_e.useState(""),[N,T]=_e.useState("plan"),[C,R]=_e.useState((e==null?void 0:e.marbleOn)!==!1),[D,U]=_e.useState((e==null?void 0:e.persp)||((e==null?void 0:e.view)==="2d"?"draufsicht":"anleitung")),[O,H]=_e.useState(null),[G,B]=_e.useState(null),[k,X]=_e.useState(1),[V,J]=_e.useState(null),[q,K]=_e.useState((e==null?void 0:e.history)||[]),[re,ie]=_e.useState(""),[oe,Q]=_e.useState((e==null?void 0:e.modelId)||null),[pe,$e]=_e.useState(0),[Me,He]=_e.useState(0),fe=wd[D]||wd.anleitung,ke=O??fe.az,ge=G??fe.el,we=L=>{U(L),H(null),B(null)},nt=(L,W)=>{U(null),H(((ke+L)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)),B(Math.max(5,Math.min(88,ge+W)))};_e.useEffect(()=>{t||zC({size:n,style:r,multi:v,counts:a,extras:o,inv:c,parts:d,limits:g,seed:b,marbleOn:C,persp:D,zoom:k,history:q,modelId:oe})},[t,n,r,v,a,o,c,d,g,b,C,D,k,q,oe]),_e.useEffect(()=>{if(!re)return;const L=setTimeout(()=>ie(""),3e3);return()=>clearTimeout(L)},[re]);const[Be,et]=_e.useState(!1),ot=_e.useMemo(()=>({size:n,style:r,inv:c,parts:m,limits:g,multi:v,plates:w,counts:a}),[n,r,c,m,g,v,w,a]),ht=_e.useMemo(()=>{if(d.some(L=>L.dims&&!L.mesh&&!L.restoreFailed))return{error:"Druckteile werden lokal eingelesen …"};if(d.some(L=>{var W;return(L.pending||L.restoreFailed)&&((W=g[L.id])==null?void 0:W.min)>0}))return{error:"Ein Pflichtteil ist noch nicht planbar. Prüfe den Import unter Mein Bestand."};try{return z1(n,r,c,b,{limits:g,parts:m,multi:v,plates:w,counts:a})}catch(L){return{error:"Unerwarteter Fehler: "+L.message}}},[n,r,c,d,g,b,v,w,a]),_t=_e.useMemo(()=>yC.map(L=>{try{return{model:L,plan:MC(L)}}catch(W){return{model:L,plan:{error:"Unerwarteter Fehler: "+W.message}}}}),[]),ut=_t.find(L=>L.model.id===oe)||null,z=ut?ut.model:null,ee=ut?ut.plan:ht;_e.useEffect(()=>{He(0),$e(0)},[ee]);const Fe=z&&tn[z.set]?tn[z.set].inv:c;_e.useEffect(()=>{J(null)},[ee]),_e.useEffect(()=>{N==="check"&&(z||!ee.ok)&&T("plan")},[N,z,ee]);const Ye=L=>{!ee.ok||z||(K([{name:ee.name,seed:b,size:n,style:r,parts:d,limits:g,inv:c,multi:v,counts:a,extras:o,verdict:L,ts:Date.now()},...q].slice(0,30)),ie(L==="ok"?"Toll! Die Bahn ist im Verlauf gespeichert, ihr könnt sie dort wieder öffnen.":"Notiert! Die Bahn ist im Verlauf gespeichert."))},ve=L=>ee.ok&&ee.used[L]||0,lt=[{id:"plan",label:"🗺️ Bauplan"},...!z&&ee.ok?[{id:"check",label:"🔬 Bahn prüfen"}]:[],{id:"physics",label:"⚙️ Physik"},{id:"models",label:"📖 Fertige Anleitungen"},{id:"steps",label:"🧱 Schritt für Schritt"},{id:"parts",label:"📋 Stückliste"},{id:"inv",label:"🧰 Mein Bestand"},{id:"hist",label:"📜 Verlauf"}];return y.jsx("div",{className:"min-h-screen bg-gradient-to-b from-sky-50 via-amber-50 to-emerald-50 text-slate-800",children:y.jsxs("div",{className:"max-w-5xl mx-auto px-4 py-6 space-y-5",children:[y.jsxs("header",{className:"flex flex-wrap items-center gap-3",children:[y.jsx("div",{className:"text-4xl",children:"🎢"}),y.jsxs("div",{className:"flex-1 min-w-[240px]",children:[y.jsx("h1",{className:"text-2xl font-extrabold tracking-tight",children:"Marvelous Marbles"}),y.jsx("p",{className:"text-sm text-slate-500",children:"Zufällige Kugelbahn-Baupläne, die genau in euer Set passen. Nie wieder ohne Anleitung bauen!"})]}),y.jsx("button",{onClick:()=>{E(bd()),ie(""),Q(null)},className:"rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold px-5 py-2.5 shadow transition",children:"🎲 Neue Bahn"})]}),z?y.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-wrap gap-3 items-center",children:[y.jsx("div",{className:"text-3xl",children:"📖"}),y.jsxs("div",{className:"flex-1 min-w-[240px]",children:[y.jsxs("div",{className:"font-extrabold",children:["Fertige Anleitung: „",z.name,"“"]}),y.jsx("div",{className:"text-sm text-slate-500",children:z.desc}),y.jsxs("div",{className:"text-xs text-slate-400 mt-0.5",children:["Passend für: ",(De=tn[z.set])==null?void 0:De.label]})]}),y.jsxs("label",{className:"flex items-center gap-1.5 text-sm text-slate-600 select-none cursor-pointer",children:[y.jsx("input",{type:"checkbox",checked:C,onChange:L=>R(L.target.checked)}),"🟡 Kugel"]}),y.jsx("button",{onClick:()=>T("models"),className:"rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2 text-sm",children:"📖 Übersicht"}),y.jsx("button",{onClick:()=>Q(null),className:"rounded-full bg-slate-800 hover:bg-slate-700 text-white font-bold px-4 py-2 text-sm",children:"✖ Schließen"})]}):y.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-wrap gap-4 items-end",children:[y.jsxs("div",{children:[y.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Größe"}),y.jsx("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",children:Object.entries(wf).map(([L,W])=>y.jsxs("button",{onClick:()=>i(L),className:"px-3.5 py-2 text-sm font-semibold "+(n===L?"bg-slate-800 text-white":"bg-white text-slate-600 hover:bg-slate-50"),children:[W.emoji," ",W.label]},L))})]}),y.jsxs("div",{children:[y.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Stil"}),y.jsxs("select",{value:r,onChange:L=>s(L.target.value),className:"rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold bg-white",children:[v&&y.jsx("option",{value:"langstrecke",children:"Langstrecke"}),Object.entries(I1).map(([L,W])=>y.jsx("option",{value:L,children:W},L))]})]}),y.jsxs("div",{children:[y.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Meine Sets"}),y.jsx(Tg,{...u})]}),y.jsxs("div",{children:[y.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Code der Bahn"}),y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("input",{value:b,onChange:L=>E(L.target.value||"x"),className:"rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono w-28 bg-white"}),y.jsxs("label",{className:"flex items-center gap-1.5 text-sm text-slate-600 select-none cursor-pointer",children:[y.jsx("input",{type:"checkbox",checked:C,onChange:L=>R(L.target.checked)}),"🟡 Kugel"]})]})]}),(v||c.switch>0||m.some(L=>L.shape==="network"))&&y.jsxs("div",{className:"w-full flex items-center flex-wrap gap-3 border-t pt-3",children:[y.jsxs("label",{className:"font-bold text-sm flex gap-2 items-center",children:[y.jsx("input",{type:"checkbox",checked:v,onChange:L=>{S(L.target.checked),!L.target.checked&&r==="langstrecke"&&s("gemischt")}}),"Mehrstöckig"]}),y.jsx("span",{className:"text-xs text-slate-600",children:"Mit einer Weiche oder einem verzweigten Druckteil als Pflichtteil. Im Stil „Langstrecke“ können für längere Wege einzelne Starts entfallen. Klein, Mittel und Groß nutzen bis zu 1, 2 und 3 große Grundplatten."})]})]}),re?y.jsx("div",{className:"rounded-xl bg-emerald-100 text-emerald-800 text-sm font-semibold px-4 py-2.5",children:re}):null,y.jsx("div",{className:"flex flex-wrap gap-2",children:lt.map(L=>y.jsx("button",{onClick:()=>T(L.id),className:"rounded-full px-4 py-2 text-sm font-bold transition "+(N===L.id?"bg-slate-800 text-white shadow":"bg-white text-slate-600 hover:bg-slate-100"),children:L.label},L.id))}),N==="check"&&ee.ok&&!z?y.jsx($R,{plan:ee,seed:b}):!Be&&y.jsx(uC,{active:N==="physics",parts:d,selected:_,select:M}),ee.error&&N!=="physics"?y.jsxs("div",{className:"bg-white rounded-2xl shadow p-6",children:[y.jsx("div",{className:"text-3xl mb-2",children:"🤔"}),y.jsx("h2",{className:"font-bold text-lg mb-1",children:z?"Diese fertige Anleitung ist leider fehlerhaft":"Hier ist der Generator nicht losgefahren"}),y.jsx("p",{className:"text-sm text-slate-600 mb-4",children:ee.error}),y.jsx("div",{className:"flex gap-2",children:z?y.jsx("button",{onClick:()=>{Q(null),T("models")},className:"rounded-full bg-slate-800 text-white font-bold px-4 py-2 text-sm",children:"📖 Zur Übersicht"}):y.jsxs(y.Fragment,{children:[y.jsx("button",{onClick:()=>E(bd()),className:"rounded-full bg-amber-400 hover:bg-amber-300 font-bold px-4 py-2 text-sm",children:"🎲 Neue Bahn"}),y.jsx("button",{onClick:()=>T("inv"),className:"rounded-full bg-slate-800 text-white font-bold px-4 py-2 text-sm",children:"Bestand prüfen"})]})})]}):null,N==="plan"&&ee.ok&&!z&&y.jsx(H1,{settings:ot,seed:b,setSeed:E,onBusy:et}),N==="plan"&&ee.ok?y.jsxs("div",{className:"space-y-5",children:[y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2 mb-3",children:[y.jsxs("h2",{className:"text-xl font-extrabold",children:["„",ee.name,"“"]}),ee.network?y.jsxs(Ct,{children:["Einläufe ",ee.network.inputs," · Ziele ",ee.network.outputs]}):y.jsxs(y.Fragment,{children:[y.jsxs(Ct,{tone:"bg-emerald-100 text-emerald-700",children:[y.jsx(Ed,{v:ee.stats.fun})," Spannung"]}),y.jsxs(Ct,{tone:"bg-sky-100 text-sky-700",children:["Schwierigkeit: ",y.jsx(Ed,{v:ee.stats.diff})]})]}),z?y.jsxs(Ct,{tone:"bg-sky-100 text-sky-700",children:["Set: ",(ze=tn[z.set])==null?void 0:ze.label]}):y.jsxs(Ct,{children:["Code: ",y.jsx("span",{className:"font-mono",children:b})]})]}),y.jsxs("div",{className:"flex flex-wrap gap-2 mb-4 text-xs",children:[((I=ee.network)==null?void 0:I.plates)&&y.jsxs(Ct,{children:[ee.network.plates," × 20 × 28 Noppen"]}),ee.stats.min>0&&y.jsxs(Ct,{children:[ee.stats.min,"–",ee.stats.max," Teile je Fahrt"]}),ee.stats.cmMin>0&&y.jsxs(Ct,{children:[ee.stats.cmMin,"–",ee.stats.cmMax," cm ",ee.network.factory?"ohne zentrale Weiche":"ohne Druckteil"]}),((A=ee.used)==null?void 0:A.rocker)>0&&y.jsxs(Ct,{children:[ee.used.rocker," × Wippe"]}),((Z=ee.used)==null?void 0:Z.switch)>0&&y.jsxs(Ct,{children:[ee.used.switch," × Weiche"]}),ee.stats.structural>0&&y.jsxs(Ct,{children:[ee.stats.structural," × tragendes Tunneldach"]}),y.jsxs(Ct,{tone:"bg-amber-100 text-amber-800",children:[ee.pieces.length," Bauteile"]}),y.jsxs(Ct,{tone:"bg-amber-100 text-amber-800",children:["Start: Ebene ",ee.startLevel," (",ee.startLevel," Bausteine hoch)"]}),y.jsxs(Ct,{tone:"bg-amber-100 text-amber-800",children:[ee.stats.turns," Kurven & Kehren"]}),y.jsxs(Ct,{tone:"bg-amber-100 text-amber-800",children:[ee.stats.slides," Rutschen"]}),ee.stats.crossings>0?y.jsxs(Ct,{tone:"bg-purple-100 text-purple-700",children:[ee.stats.crossings,"× Über-/Unterführung!"]}):null,ee.tun>0?y.jsxs(Ct,{tone:"bg-blue-100 text-blue-700",children:[ee.tun," Tunnel"]}):null,y.jsx(Ct,{tone:"bg-orange-100 text-orange-800",children:ee.supports?ee.bricks+" Stützsteine in "+(ee.supports.blocks.at(-1).z+1)+" Lagen":ee.towers.length+" Stütztürme (ca. "+ee.bricks+" Bausteine)"})]}),y.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-4",children:[y.jsx("div",{className:"flex flex-wrap rounded-xl overflow-hidden border border-slate-200",children:Object.entries(wd).map(([L,W])=>y.jsx("button",{onClick:()=>we(L),title:W.hint,className:"px-3.5 py-2 text-sm font-semibold border-l border-slate-200 first:border-l-0 "+(D===L?"bg-slate-800 text-white":"bg-white text-slate-600 hover:bg-slate-50"),children:W.label},L))}),y.jsxs("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",title:"Ansicht drehen",children:[y.jsx("button",{onClick:()=>nt(-Math.PI/12,0),title:"Nach links drehen",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50",children:"⟲"}),y.jsx("button",{onClick:()=>nt(Math.PI/12,0),title:"Nach rechts drehen",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⟳"}),y.jsx("button",{onClick:()=>nt(0,10),title:"Höher / von oben",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⬆︎"}),y.jsx("button",{onClick:()=>nt(0,-10),title:"Tiefer / auf Augenhöhe",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⬇︎"}),y.jsx("button",{onClick:()=>X(L=>Math.max(.4,L*.85)),title:"Näher ran",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"➕"}),y.jsx("button",{onClick:()=>X(L=>Math.min(3,L*1.18)),title:"Weiter weg",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"➖"})]}),y.jsx("span",{className:"text-xs text-slate-400",children:"Echte 3D-Ansicht (Three.js): Perspektive wählen oder mit den Pfeilen drehen – die Draufsicht ist eine Perspektive davon."})]}),y.jsxs("div",{children:[y.jsx(yd,{plan:ee,az:ke,el:ge,zoom:k,routeIndex:pe,marble:C&&(!ee.network||V==null||V>=ee.pieces.length),showTowers:!0,upto:V}),y.jsxs("div",{className:"mt-3 flex items-center gap-3",children:[y.jsx("span",{className:"text-xs font-semibold text-slate-600 shrink-0",children:"🏗️ Baustand:"}),y.jsx("input",{type:"range",min:0,max:ee.pieces.length,value:V??ee.pieces.length,onChange:L=>J(+L.target.value),className:"w-full max-w-md accent-slate-800"}),y.jsxs("span",{className:"text-xs text-slate-500 shrink-0",children:["Schritt ",V??ee.pieces.length," von ",ee.pieces.length,V!=null&&V<ee.pieces.length?" – Rest als Schatten":""]})]})]}),y.jsxs("div",{className:"mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500",children:[y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#F5C400] align-middle"})," Bahnen & Kreuzung"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#E30613] align-middle"})," Kurven"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#0061A8] align-middle"})," Kehren & Kurvenrutschen"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#008D36] align-middle"})," Rutschen & Wenderutschen"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#607D8B] align-middle"})," Tunneldach"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#90A4AE] align-middle"})," Start/Ziel"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-white border border-slate-300 align-middle"})," Unterkonstruktion aus weißen Steinen"]}),ee.network?y.jsxs("span",{children:[ee.network.factory?"Orange zeigt die Weiche.":"Violett zeigt dein Druckteil."," Die Kugel folgt einem möglichen Weg. Tempo und Ausgang sind nicht vorhergesagt."]}):y.jsx("span",{children:"Die Animation zeigt den geplanten Weg. Im Tab „Physik“ kannst du einzelne Teile prüfen."})]})]}),ee.network?y.jsxs("div",{className:"rounded-2xl bg-violet-50 p-5 text-sm",children:[y.jsxs("label",{className:"block font-bold mb-2",children:["Kugelweg ansehen",y.jsx("select",{className:"ml-2 border rounded p-1",value:pe,onChange:L=>{$e(Number(L.target.value)),J(null),R(!0)},children:ee.network.edges.map((L,W)=>y.jsxs("option",{value:W,children:["Start ",L.inlet," → Ziel ",L.outlet,L.cm?" · ca. "+L.cm+" cm":"",ee.pieces.some(ce=>ce.fork&&ce.goals.includes(L.outlet))?L.via||ee.network.factory&&L.outlet===2?" · rechts":" · links":""]},W))})]}),ee.used.switch>0&&y.jsx("p",{className:"my-2",children:"Orange markiert Weichen. Wähle ein Ziel, um die zugehörige Stellung in 3D zu sehen. Unter „Bahn prüfen“ schaltet jede Weiche nach der Durchfahrt um. Dort kannst du auch eine feste Stellung wählen."}),ee.used.rocker>0&&y.jsx("p",{className:"my-2",children:"Pink markiert Wippen. Nur in der Mitte abstützen und beide Enden beweglich lassen. Die Bewegung siehst du unter „Bahn prüfen“."}),ee.pieces.some(L=>L.openStart)&&y.jsxs("p",{className:"my-2 font-semibold",children:["Offene Starts ",ee.pieces.filter(L=>L.openStart).map(L=>L.inlet).join(", ")," beginnen auf einer kurzen Geraden. Lege die Kugel mittig auf und schiebe sie in Fahrtrichtung an."]}),ee.network.plates?y.jsxs("p",{children:["Lege ",ee.network.plates," große Grundplatten mit den langen Kanten aneinander. Die Fläche misst ",ee.bbox[2]," × ",ee.bbox[3]," Noppen. Wähle einen der markierten Starts. Prüfe die Stützen vor dem Aufbau auf passende Steinform und Stabilität."]}):y.jsxs("p",{children:["Platzbedarf mit Rand: ",ee.bbox[2]," × ",ee.bbox[3]," Noppen. Starte die Kugel an einer Einlaufrutsche."]}),"Die Analyse findet ",ee.network.edges.length," mögliche Verbindungen. Welche die Kugel nimmt, zeigt erst der echte Versuch.",ee.network.factory?"":ee.network.plates?"Für den einfachen Aufbau „Mehrstöckig“ abwählen.":"Zum Ausschließen unter „Mein Bestand“ das Minimum löschen und Maximum 0 setzen."]}):y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-2",children:"Höhenprofil"}),y.jsx(OC,{plan:ee}),y.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"Jeder grüne Punkt ist eine Rutsche: Die Kugel fällt dabei um eine Baustein-Höhe."})]}),y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-3",children:"🔍 Kugel-Check"}),y.jsxs("ul",{className:"space-y-2 text-sm",children:[ee.network?y.jsxs("li",{children:["Entwurf mit ",ee.network.outputs," Ausläufen. Bitte prüfe die Anschlüsse, die Stützen und den Kugellauf am echten Modell."]}):y.jsxs(y.Fragment,{children:[y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsxs("span",{children:["Die Bahn führt stetig abwärts, von Ebene ",ee.startLevel," bis Ebene 0. Die Kugel muss nie bergauf."]})]}),y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsxs("span",{children:["Alle ",ee.stats.trackUsed," Bahnelemente + Start und Ziel ",z?"passen komplett in euer Set ("+(((le=tn[z.set])==null?void 0:le.label)||"")+")":"stammen aus eurem Bestand, nichts fehlt","."]})]}),y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsx("span",{children:"Die belegten Rasterfelder wurden bei der Planung geprüft. Den Kugellauf kannst du bei generierten Bahnen unter „Bahn prüfen“ testen."})]}),ee.stats.crossings>0?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"🤩"}),y.jsxs("span",{children:["Die gesamte Bahn hat ",ee.stats.crossings," Überführungen. Die Anzahl je Fahrt hängt vom gewählten Weg ab."]})]}):null,ee.maxFlat>24?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"⚠️"}),y.jsxs("span",{children:["Längere flache Strecke (",Math.round(ee.maxFlat)," Noppen ohne Gefälle): Die Kugel wird dort sichtbar langsamer. Wenn ihr mehr Schwung wollt, baut an der Stelle eine Extra-Rutsche ein."]})]}):y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsx("span",{children:"Die flachen Zwischenstrecken sind kurz genug, damit die Kugel gut in Schwung bleibt."})]}),($=ee.checks)!=null&&$.ok?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsxs("span",{children:["Automatisch nachgerechnet: Alle ",ee.pieces.length," Teile schließen lückenlos aneinander an, keines kollidiert, und die Kugel kommt genau auf Ebene 0 an."]})]}):null]}),ee.supports?y.jsxs("li",{children:[ee.bricks," Stützsteine sind nach Format eingeplant. Den lagenweisen Aufbau findest du unter „Schritt für Schritt“."]}):Fe.bricks>0&&ee.bricks>Fe.bricks?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"⚠️"}),y.jsxs("span",{children:["Für die Stütztürme braucht ihr ca. ",ee.bricks," Bausteine, im Set sind ",Fe.bricks,". Ergänzt einfach mit euren übrigen Duplo-Steinen."]})]}):Fe.bricks===0?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"ℹ️"}),y.jsxs("span",{children:["Für die ",ee.towers.length," Stütztürme braucht ihr ca. ",ee.bricks," Bausteine: Nutzt dafür eure vorhandenen Klemmbausteine (Duplo)."]})]}):y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsxs("span",{children:["Stütztürme: ca. ",ee.bricks," von ",Fe.bricks," Bausteinen werden gebraucht."]})]})]}),z?null:y.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2",children:[y.jsx("span",{className:"text-sm font-semibold mr-1",children:"Habt ihr sie gebaut? Wie war sie?"}),y.jsx("button",{onClick:()=>Ye("ok"),className:"rounded-full bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-bold px-4 py-2",children:"🏆 Läuft super!"}),y.jsx("button",{onClick:()=>Ye("fix"),className:"rounded-full bg-orange-500 hover:bg-orange-400 text-white text-sm font-bold px-4 py-2",children:"🔧 Muss umgebaut werden"})]})]}),y.jsx("div",{className:"bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 leading-relaxed",children:ee.supports?y.jsx(y.Fragment,{children:"Prüfe beim Aufbau die Verbindung der Platten, die Auflage des Druckteils und die Standfestigkeit hoher Stützen."}):y.jsxs(y.Fragment,{children:[y.jsx("b",{children:"Tipp zum Bauen:"})," Legt zuerst die Grundplatte(n) oder baut frei auf dem Tisch. Die weißen Türme im Plan zeigen, wo Stütztürme stehen (Zahl = Höhe in Bausteinen). Rutscht eine Bahn unter einer anderen hindurch, steht der Turm etwas versetzt daneben. Und: Der Plan ist ein Vorschlag, wenn etwas nicht sofort klappt, darf die Bahn ruhig leicht abweichen, Hauptsache, die Kugel rollt!"]})})]}):null,N==="models"?y.jsxs("div",{className:"space-y-5",children:[y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-1",children:"📖 Fertige Bauanleitungen"}),y.jsx("p",{className:"text-sm text-slate-600 mb-2",children:"Feste Modelle zum Nachbauen – ganz ohne Würfeln. Wählt eine Anleitung aus, seht euch das fertige Bauwerk in der 3D-Ansicht an und baut es Schritt für Schritt nach."}),y.jsxs("p",{className:"text-xs text-slate-500 leading-relaxed",children:["Die ",y.jsx("b",{children:"offiziellen Original-Anleitungen von Hubelino"})," (PDFs zu allen Sets) findet ihr auf"," ",y.jsx("a",{href:"https://www.hubelino.de/anleitungen/",target:"_blank",rel:"noreferrer",className:"text-sky-700 underline",children:"hubelino.de/anleitungen"}),". Sie sind urheberrechtlich geschützt und werden deshalb hier verlinkt statt kopiert. Die Modelle unten sind eigene Entwürfe im Hubelino-Stil mit denselben Teile-Farben wie im Generator."]})]}),y.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:_t.map(({model:L,plan:W})=>{var ce,ye,F,se;return y.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-col",children:[y.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-1",children:[y.jsx("span",{className:"font-bold",children:L.name}),W.ok?y.jsx(Ed,{v:W.stats.diff,label:"Schwierigkeit"}):null,z&&z.id===L.id?y.jsx(Ct,{tone:"bg-emerald-100 text-emerald-700",children:"geöffnet"}):null]}),y.jsx("p",{className:"text-xs text-slate-500 mb-2",children:L.desc}),W.ok?y.jsxs(y.Fragment,{children:[y.jsx(yd,{plan:W,mini:!0,az:.61,el:32,zoom:1.15,marble:!1,showTowers:!0}),y.jsxs("div",{className:"flex flex-wrap gap-1.5 my-2 text-[11px]",children:[y.jsxs(Ct,{tone:"bg-amber-100 text-amber-800",children:[W.pieces.length," Bauteile"]}),y.jsxs(Ct,{tone:"bg-amber-100 text-amber-800",children:["Start: Ebene ",W.startLevel]}),W.stats.crossings>0?y.jsxs(Ct,{tone:"bg-purple-100 text-purple-700",children:[W.stats.crossings,"× Über-/Unterführung"]}):null,W.tun>0?y.jsxs(Ct,{tone:"bg-blue-100 text-blue-700",children:[W.tun," Tunnel"]}):null,(ce=W.checks)!=null&&ce.ok?y.jsx(Ct,{tone:"bg-emerald-100 text-emerald-700",children:"✅ geprüft"}):null]}),(F=(ye=W.checks)==null?void 0:ye.warnings)!=null&&F.length?y.jsxs("p",{className:"text-[11px] text-amber-600 mb-2",children:["⚠ ",W.checks.warnings[0]]}):null,y.jsxs("div",{className:"text-xs text-slate-400 mb-2",children:["Passt in: ",(se=tn[L.set])==null?void 0:se.label]}),y.jsx("button",{onClick:()=>{Q(L.id),T("plan")},className:"mt-auto rounded-full bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold px-4 py-2",children:"▶ Anleitung ansehen"})]}):y.jsxs("p",{className:"text-sm text-red-500",children:["⚠️ ",W.error]})]},L.id)})})]}):null,N==="steps"&&ee.ok?y.jsxs("div",{className:"space-y-5",children:[y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("h3",{className:"font-bold mb-2",children:["So baut ihr die „",ee.name,"“"]}),y.jsxs("ol",{className:"list-decimal ml-5 text-sm space-y-1 text-slate-600",children:[y.jsx("li",{children:"Sucht euch die Teile aus der Stückliste zusammen (Tab Stückliste)."}),y.jsx("li",{children:(ue=ee.network)!=null&&ue.plates?"Baut von unten nach oben. Setzt tragende Tunneldächer vor den darauf stehenden Stützen ein. Verbindet dann die oberen Einläufe. Lasst unter den Brücken Platz für die unteren Rinnen.":ee.network?"Baut die Ausläufe mit Zielen. Setzt das Druckteil dazwischen und stützt die Einlaufrutschen ab.":"Baut zuerst alle Stütztürme. Steckt dann die Bahnelemente der Reihe nach, vom Start zum Ziel."}),y.jsx("li",{children:"Die Positionsangabe zeigt, wo das Teil liegt: Spalte = Buchstabe (von links), Reihe = Zahl (von oben). Klickt eine Schritt-Karte an, dann zeigt die 3D-Ansicht oben das Teil orange hervorgehoben und die bisher gebaute Bahn."}),!ee.network&&y.jsx("li",{children:"Zuletzt Tunneldächer aufstecken, Kugel aufs Startstück, los geht's!"})]})]}),ee.supports&&y.jsx(S1,{plan:ee}),y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-3",children:[y.jsxs("h3",{className:"font-bold",children:["3D-Ansicht – Schritt ",Math.min(Me,ee.pieces.length-1)+1," von ",ee.pieces.length]}),y.jsxs("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",children:[y.jsx("button",{onClick:()=>He(L=>Math.max(0,L-1)),className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50",children:"⟲ Zurück"}),y.jsx("button",{onClick:()=>He(L=>Math.min(ee.pieces.length-1,L+1)),className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"Weiter ⟳"})]})]}),y.jsx(yd,{plan:ee,upto:Math.min(Me,ee.pieces.length-1),hl:Math.min(Me,ee.pieces.length-1),az:.61,el:30,zoom:1,marble:!1,showTowers:!0}),y.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"Orange: das Teil aus dem gewählten Schritt. Halbtransparent: Rest der Bahn, der noch fehlt."})]}),!ee.supports&&y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("h3",{className:"font-bold mb-3",children:["Phase 1: Stütztürme (",ee.towers.length," Stück, ca. ",ee.bricks," Bausteine)"]}),y.jsx("div",{className:"grid sm:grid-cols-2 gap-2",children:ee.towers.map((L,W)=>y.jsxs("div",{className:"flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-sm",children:[y.jsxs("span",{className:"font-bold text-amber-700",children:[W+1,"."]}),y.jsxs("span",{children:["Turm aus ",y.jsx("b",{children:L.h})," Bausteinen bei ",y.jsx("b",{children:Md(L.cell)})]}),L.shifted?y.jsx("span",{className:"text-xs text-red-500 font-semibold",children:"⚠ läuft Bahn drunter: versetzen"}):null]},W))}),y.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"Tipp: Türme aus 2×2 oder 2×4 Steinen, oben eine flache Auflagefläche. Bei langen Bahnen mittig einen Extra-Stein, wenn etwas wackelt."})]}),y.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:ee.pieces.map((L,W)=>{var de,xe;const ce=W+1,ye=L.k==="start"||L.k==="end"?Mo.start:L.def.color||Mo[L.k],F=L.k==="start",se=L.k==="end";return y.jsxs("div",{onClick:()=>He(W),className:"bg-white rounded-2xl shadow p-4 cursor-pointer transition "+(Me===W?"ring-2 ring-orange-400":"hover:shadow-md"),children:[y.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[y.jsx("span",{className:"w-7 h-7 rounded-full bg-slate-800 text-white text-xs font-bold flex items-center justify-center shrink-0",children:ce}),y.jsx("span",{className:"w-3.5 h-3.5 rounded-sm shrink-0",style:{background:ye}}),y.jsxs("span",{className:"font-bold text-sm",children:[L.label&&L.label+" · ",F?"Startstück auf den höchsten Turm":se?"Zielstück: Kugel fängt hier":"1× "+L.def.name+" ("+L.def.size+")"]})]}),y.jsxs("div",{className:"text-xs text-slate-600 space-y-0.5",children:[y.jsxs("div",{children:["📍 Position",(de=ee.network)!=null&&de.plates?" (links oben)":"",": ",y.jsx("b",{children:Md((xe=ee.network)!=null&&xe.plates?[L.bx,L.by]:[L.ox,L.oy])})]}),se?null:y.jsxs("div",{children:["🧭 Ausrichtung: ",y.jsx("b",{children:FC[L.dir]})]}),y.jsxs("div",{children:["📶 Ebene: ",y.jsx("b",{children:L.base&&!L.factory?"Druckteil auf Ebene "+L.base:L.drop?L.level+" → "+(L.level-L.drop):""+L.level})]}),L.k==="rocker"&&y.jsxs("div",{children:["Drehpunkt auf 2×2 bei ",Md([L.bx+L.bw/2-1,L.by+L.bh/2-1]),". Enden freihalten."]}),L.fork&&y.jsxs("div",{children:["Links zu Ziel ",L.goals[0]," · rechts zu Ziel ",L.goals[1]]}),L.tunnel?y.jsxs("div",{className:"text-blue-700 font-semibold",children:[L.bearing?"Tragendes Dach":"Tunneldach",L.shift?" · aus der Mitte "+Math.abs(L.shift)+" Noppen "+(L.shift>0?"in":"gegen")+" Fahrtrichtung":" · mittig"]}):null]})]},W)})})]}):null,N==="parts"&&ee.ok?y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("h3",{className:"font-bold mb-3",children:["Stückliste für die „",ee.name,"“"]}),z?y.jsxs("p",{className:"text-xs text-slate-500 mb-2",children:["Das Modell passt komplett in: ",y.jsx("b",{children:(me=tn[z.set])==null?void 0:me.label})]}):null,y.jsxs("table",{className:"w-full text-sm",children:[y.jsx("thead",{children:y.jsxs("tr",{className:"text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100",children:[y.jsx("th",{className:"py-2",children:"Teil"}),y.jsx("th",{className:"py-2",children:"Größe"}),y.jsx("th",{className:"py-2 text-center",children:"gebraucht"}),y.jsx("th",{className:"py-2 text-center",children:z?"im Set":"im Bestand"}),y.jsx("th",{className:"py-2"})]})}),y.jsx("tbody",{children:(z?Ef:x).map(L=>{const W=L.inv==="bricks",ce=L.inv==="kugeln",ye=W?ee.bricks:ce?1:L.inv==="tunnel"?ee.tun:ve(L.inv),F=W&&ee.supports?Math.min(Fe.bricks,Object.values(ee.supports.stock).reduce((xe,Ee)=>xe+Ee,0)-ee.supports.stock.tiles):Fe[L.inv]||0;if(!(ye>0||!W&&!ce))return null;const de=W&&F===0||F>=ye;return y.jsxs("tr",{className:"border-b border-slate-50",children:[y.jsxs("td",{className:"py-2 flex items-center gap-2",children:[y.jsx("span",{className:"w-3.5 h-3.5 rounded-sm border border-slate-300",style:{background:L.color}}),L.name]}),y.jsx("td",{className:"py-2 text-slate-500",children:L.size}),y.jsx("td",{className:"py-2 text-center font-bold",children:W?"ca. "+ye:ye}),y.jsx("td",{className:"py-2 text-center text-slate-500",children:F===0?W?"0 (Duplo ergänzen)":"0":F}),y.jsx("td",{className:"py-2 text-center",children:de?"✅":"⚠️"})]},L.inv)})})]}),ee.supports&&y.jsx(_1,{supports:ee.supports}),y.jsx("p",{className:"text-xs text-slate-500 mt-3",children:"Legt alle Teile bereit, bevor ihr anfangt: Dann geht das Bauen viel schneller. Die Kugeln sind natürlich nur zum Spielen, nicht zum Verbauen. 😉"})]}):null,N==="inv"?y.jsxs("div",{className:"space-y-4",children:[y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-1",children:"Was habt ihr zu Hause?"}),y.jsx("p",{className:"text-sm text-slate-600 mb-3",children:"Wählt alle vorhandenen Sets aus. Mit Plus und Minus stellt ihr die Anzahl pro Set ein. Eigene Druckteile werden separat gezählt."}),y.jsx(Tg,{...u,inline:!0})]}),y.jsx(dC,{simulate:L=>{M(L),T("physics")},parts:d,update:L=>{h(W=>W.map(ce=>ce.id===L.id?L:ce)),Q(null)},test:L=>{p(W=>({...W,[L]:{min:1,max:1}})),Q(null),T("plan")},save:L=>{h(W=>[...W,L]),M(L.id),f(a,{...o,[L.id]:1}),Q(null)},remove:L=>{const W={...o},ce={...g};delete W[L],delete ce[L],h(d.filter(ye=>ye.id!==L)),f(a,W),p(ce),Q(null)}}),y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx(fC,{rows:x,inv:c,limits:g,plan:ht,onStock:L=>{f(a,l_(a,L,o))},onLimits:L=>{p(L),Q(null)}}),y.jsx("p",{className:"text-xs text-slate-500 mt-3",children:"Hinweis: Die Set-Vorlagen sind die Kugelbahn-Sets von hubelino.de, Stückzahlen aus den Set-Inhaltsangaben des Herstellers. Die kurze, mittlere und lange Bahn entspricht dabei der 4er-, 8er- und 16er-Bahn. Wippen und Weichen stehen in „Mehrstöckig“ zur Verfügung. Originaltrichter, Katapulte, Schwingen und Kugelpumpen sind noch nicht integriert. Wenn euer Set anders aussieht (z.B. das neuere pi-System mit anderen Bahnelementen), stellt die Zahlen einfach um. Bei Bausteinen zählt: Jeder Klemmbaustein zählt, auch Duplo von anderen Marken."})]})]}):null,N==="hist"?y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-1",children:"Eure gebauten Bahnen"}),y.jsx("p",{className:"text-sm text-slate-600 mb-4",children:"Nach dem Bauen könnt ihr im Bauplan-Tab bewerten, dann landet die Bahn hier. Der Code benötigt denselben Bestand und dieselben Vorgaben."}),q.length===0?y.jsx("p",{className:"text-sm text-slate-400",children:"Noch nichts gebaut. Los geht's mit „Neue Bahn“! 🎲"}):y.jsx("div",{className:"space-y-2",children:q.map((L,W)=>{var ce;return y.jsxs("div",{className:"flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 px-4 py-3",children:[y.jsx("span",{className:"text-lg",children:L.verdict==="ok"?"🏆":"🔧"}),y.jsxs("div",{className:"flex-1 min-w-[140px]",children:[y.jsxs("div",{className:"font-bold text-sm",children:["„",L.name,"“"]}),y.jsxs("div",{className:"text-xs text-slate-400",children:[((ce=wf[L.size])==null?void 0:ce.label)||L.size," · Code ",y.jsx("span",{className:"font-mono",children:L.seed})," · ",new Date(L.ts).toLocaleDateString("de-DE")]})]}),y.jsx("button",{onClick:()=>{L.inv&&(h(L.parts||[]),l(pg(L)),p(L.limits||{})),S(!!L.multi),i(L.size),s(L.style||"gemischt"),E(L.seed),Q(null),T("plan")},className:"rounded-full bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-3.5 py-2",children:"Nochmal bauen"})]},W)})})]}):null,y.jsx("footer",{className:"text-center text-xs text-slate-400 pt-2 pb-6",children:"Inoffizielles Fan-Tool für Kugelbahn-Fans. Hubelino ist eine Marke der Hubelino GmbH, dieses Tool steht in keiner Verbindung dazu. Alle Pläne sind Vorschläge: Stütztürme immer so bauen, dass nichts kippen kann."})]})})}class GC extends Rh.Component{constructor(){super(...arguments);Wo(this,"state",{failed:!1,temporary:!1})}static getDerivedStateFromError(){return{failed:!0}}render(){const{failed:n,temporary:i}=this.state;return n?y.jsxs("main",{role:"alert",className:"p-6 max-w-xl mx-auto",children:[y.jsx("h1",{className:"text-xl font-bold",children:"Der Generator konnte nicht starten."}),y.jsx("p",{className:"my-3",children:"Lade die Seite erneut oder teste den Generator ohne deine gespeicherten Einstellungen."}),y.jsx("button",{className:"underline mr-4",onClick:()=>location.reload(),children:"Neu laden"}),!i&&y.jsx("button",{className:"underline",onClick:()=>this.setState({failed:!1,temporary:!0}),children:"Temporär starten"})]}):y.jsxs(y.Fragment,{children:[i&&y.jsx("p",{className:"p-3 bg-amber-100",children:"Temporäre Sitzung. Einstellungen werden nicht gespeichert. Lade die Seite neu, um deinen bisherigen Bestand zu öffnen."}),y.jsx(HC,{temporary:i})]})}}a_(document.getElementById("root")).render(y.jsx(GC,{}));
